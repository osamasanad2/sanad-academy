import type { CourseLesson } from "@/data/course-types";

export const windowsUnit4Lessons: CourseLesson[] = [
  {
    slug: "isolated-ad-lab-build",
    titleAr:
      "بناء مختبر AD معزول خطوة خطوة: شبكة ومتحكم وعميل بلا خطر على شبكتك",
    titleEn:
      "Building an isolated AD lab step by step: network, DC, and client with no risk to your network",
    summaryAr:
      "مختبر افتراضي معزول بصدق تراخيص: شبكة Host-Only أو NAT مقيدة، متحكم مجال تقييمي، عميل منضم، لقطات قبل التجارب، وقواعد عزل لا تُكسر.",
    summaryEn:
      "An honestly-licensed isolated virtual lab: host-only or restricted NAT network, evaluation DC, joined client, snapshots before experiments, and isolation rules never broken.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/deploy/install-active-directory-domain-services--level-100-",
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
      "تصميم شبكة مختبر معزولة وعناوين ثابتة موثقة",
      "تثبيت متحكم مجال تقييمي وترقيته لغابة lab.local",
      "ضم عميل للمجال والتحقق من DNS وKerberos",
      "أخذ لقطات قبل تجارب خطرة وخطة رجوع",
      "تطبيق قواعد عزل وترخيص بصدق كامل",
    ],
    objectivesEn: [
      "Design an isolated lab network with documented static addresses",
      "Install an evaluation DC and promote it to lab.local forest",
      "Join a client to the domain and verify DNS and Kerberos",
      "Take snapshots before risky experiments with a rollback plan",
      "Apply isolation and licensing rules with full honesty",
    ],
    explanationAr: [
      "مختبر AD الآمن يبدأ بالعزل: شبكة افتراضية Host-Only أو شبكة داخلية (Internal) لا تصل شبكتك المنزلية ولا الإنترنت إلا تحديثات مخططة مؤقتة إن لزم. متحكم مجال تجريبي على شبكة حقيقية قد يوزع DHCP أو DNS أو سياسات على أجهزة حقيقية فيكسر بيتًا أو مكتبًا؛ العزل ليس رفاهية بل شرط أخلاقي وتشغيلي.",
      "التراخيص بصدق: Windows Server Evaluation وWindows عميل تقييمي أو مرخص للتعلم بمدد وشروط Microsoft الحالية، لا إنتاج ولا خدمة لآخرين. وثّق تاريخ انتهاء التقييم وخطط إعادة بناء أو ترخيص قبل أن يموت مختبرك فجأة قبل مشروعك الختامي.",
      "خطة عناوين مثال: شبكة 192.168.56.0/24، متحكم DC01 على .10 ثابتًا وDNS لنفسه ثم شريك لاحقًا، عميل على .21 بـDNS يشير للمتحكم. أسماء وعناوين موثقة في ملف مختبر، ولقطة (Snapshot) نظيفة بعد البناء وقبل كل تجربة مدمرة، مع فهم أن لقطة متحكم مجال ليست نسخًا احتياطيًا إنتاجيًا.",
    ],
    explanationEn: [
      "A safe AD lab starts with isolation: a host-only or internal virtual network reaching neither your home network nor the internet except planned temporary updates if needed. A test DC on a real network may distribute DHCP, DNS, or policy to real machines and break a home or office; isolation is not luxury but an ethical and operational condition.",
      "Licensing honestly: Windows Server Evaluation and evaluation or licensed Windows client for learning under current Microsoft terms and durations, never production or serving others. Document evaluation expiry and plan rebuild or licensing before your lab dies suddenly before the capstone.",
      "Example address plan: 192.168.56.0/24 network, DC01 static at .10 with DNS to itself then a partner later, client at .21 with DNS pointing to the DC. Names and addresses documented in a lab file, a clean snapshot after build and before every destructive experiment, understanding a DC snapshot is not a production backup.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: قبل تثبيت أي شيء، تحقق أن عميل مختبرك يرى المتحكم ولا يرى شبكتك الحقيقية: عنوانه وDNS وبوابته.",
            "(1) Get-NetIPConfiguration يعرض عنوان العميل في شبكة المختبر وDNS المتحكم وبلا بوابة افتراضية — عزل مقصود لا عطل. (2) Test-NetConnection لمنفذ LDAP 389 يثبت وصول العميل للمتحكم. إن رأيت عنوان شبكتك المنزلية هنا توقف وأصلح شبكة الافتراضية قبل المتابعة.",
          ],
          en: [
            "Easy scenario first: before installing anything, verify your lab client sees the DC and not your real network: its address, DNS, and gateway.",
            "(1) Get-NetIPConfiguration shows the client on the lab subnet, DC as DNS, and no default gateway — deliberate isolation, not a fault. (2) Test-NetConnection to LDAP 389 proves client-to-DC reachability. If you see your home network address here, stop and fix the virtual network before continuing.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-NetIPConfiguration | Select-Object InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer\nTest-NetConnection 192.168.56.10 -Port 389",
          expectedOutput:
            "InterfaceAlias IPv4Address   IPv4DefaultGateway DNSServer\n-------------- -----------   ------------------ ---------\nEthernet       192.168.56.21                  {192.168.56.10}\n\nComputerName     : 192.168.56.10\nRemotePort       : 389\nTcpTestSucceeded : True",
          explanation: {
            ar: "(1) Get-NetIPConfiguration يعرض عنوان العميل في شبكة المختبر وDNS المتحكم وبلا بوابة افتراضية — عزل مقصود لا عطل. (2) Test-NetConnection لمنفذ LDAP 389 يثبت وصول العميل للمتحكم. إن رأيت عنوان شبكتك المنزلية هنا توقف وأصلح شبكة الافتراضية قبل المتابعة.",
            en: "(1) Get-NetIPConfiguration shows the client on the lab subnet, DC as DNS, and no default gateway — deliberate isolation, not a fault. (2) Test-NetConnection to LDAP 389 proves client-to-DC reachability. If you see your home network address here, stop and fix the virtual network before continuing.",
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
            "ترقية متحكم: تثبيت دور AD DS ثم Install-ADDSForest لغابة lab.local بكلمة مرور وضع استرداد (DSRM) قوية محفوظة بأمان، وإعادة إقلاع، ثم التحقق من DNS وSRV ونسخ وخدمات. كلمة DSRM منسية يوم الاسترداد كارثة؛ عاملها كسر إنتاج حتى في مختبر.",
            "ضم عميل: DNS للمتحكم أولًا، مزامنة وقت، اسم جهاز واضح، ثم Add-Computer لمجال lab.local بحساب مخول، إقلاع، ودخول بحساب مجال تجريبي وفحص gpresult وklist. كل خطوة بدليل مخرجات محفوظ في دفتر مختبرك لمشروعك الختامي.",
          ],
          en: [
            "DC promotion: install the AD DS role, then Install-ADDSForest for lab.local with a strong Directory Services Restore Mode (DSRM) password stored safely, reboot, then verify DNS, SRV, replication, and services. A forgotten DSRM password on recovery day is disaster; treat it as a production secret even in a lab.",
            "Joining a client: DNS to the DC first, time sync, clear machine name, then Add-Computer to lab.local with an authorized account, reboot, log on with a lab domain account, and check gpresult and klist. Each step with output evidence saved in your lab notebook for the capstone.",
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
                "شبكة مختبر",
                "Host-Only/Internal معزولة بلا بوابة حقيقية",
              ],
              cellsEn: [
                "Lab network",
                "Host-only/internal isolated, no real gateway",
              ],
            },
            {
              cellsAr: ["إصدار خادم تعلم", "تقييمي بمدة موثقة لا إنتاج"],
              cellsEn: [
                "Learning server edition",
                "Evaluation with documented duration, not production",
              ],
            },
            {
              cellsAr: ["قبل تجربة مدمرة", "لقطة نظيفة وخطة رجوع مكتوبة"],
              cellsEn: [
                "Before destructive experiment",
                "Clean snapshot and written rollback plan",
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
          ar: "متحكم مختبر على شبكة حقيقية يوزع DHCP/DNS على أجهزة حقيقية.",
          en: "Lab DC on a real network distributing DHCP/DNS to real machines.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "نسيان كلمة DSRM وتاريخ انتهاء التقييم.",
          en: "Forgetting DSRM password and evaluation expiry date.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "اعتبار لقطة افتراضية نسخًا احتياطيًا إنتاجيًا.",
          en: "Treating a VM snapshot as a production backup.",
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
          ar: "وثّق خطة عناوين مختبرك وتحقق من DNS العميل ووقته قبل الضم.",
          en: "Document your lab address plan and verify client DNS and time before joining.",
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
          code: "Resolve-DnsName DC01.lab.local\nw32tm query /status | Select-String 'Source|Phase Offset'",
          explanation: {
            ar: "DNS يحل المتحكم والوقت متزامن ضمن دقائق؛ شرطان صامتان لضم ودخول Kerberos ناجحين.",
            en: "DNS resolves the DC and time is synced within minutes; silent prerequisites for successful join and Kerberos logon.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "بعد الضم، تحقق من علاقة ثقة العميل بالمجال وقناته الآمنة.",
          en: "After joining, verify the client's domain trust and secure channel.",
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
          code: "Test-ComputerSecureChannel -Verbose\nGet-ADComputer $env:COMPUTERNAME | Select-Object Name, Enabled, DistinguishedName",
          explanation: {
            ar: "قناة آمنة True وكائن جهاز في OU متوقعة دليلا ضم سليم؛ فشل القناة يُصلح قبل لوم السياسات.",
            en: "Secure channel True and a computer object in the expected OU prove a healthy join; fix channel failure before blaming policy.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصميم شبكة مختبر معزولة وعناوين ثابتة موثقة",
      "ضم عميل للمجال والتحقق من DNS وKerberos",
      "تطبيق قواعد عزل وترخيص بصدق كامل",
    ],
    takeawaysEn: [
      "Design an isolated lab network with documented static addresses",
      "Join a client to the domain and verify DNS and Kerberos",
      "Apply isolation and licensing rules with full honesty",
    ],
    glossary: [
      {
        term: "Host-Only Network",
        definition: {
          ar: "شبكة افتراضية معزولة بين المضيف والضيوف فقط.",
          en: "Isolated virtual network between host and guests only.",
        },
      },
      {
        term: "DSRM",
        definition: {
          ar: "وضع استرداد خدمات الدليل بكلمة مرور خاصة لمتحكم مجال.",
          en: "Directory Services Restore Mode with its own DC password.",
        },
      },
      {
        term: "Snapshot",
        definition: {
          ar: "لقطة حالة افتراضية للرجوع التجريبي لا نسخ إنتاجي.",
          en: "VM state snapshot for experiment rollback, not production backup.",
        },
      },
      {
        term: "Secure Channel",
        definition: {
          ar: "قناة آمنة بين عميل منضم ومتحكم مجاله.",
          en: "Secure channel between joined client and its DC.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-NetIPConfiguration | Select-Object InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer\nTest-NetConnection 192.168.56.10 -Port 389",
    quiz: [
      {
        questionAr: "شبكة مختبر AD الصحيحة؟",
        questionEn: "Correct AD lab network?",
        optionsAr: [
          "متصلة بمكتب حقيقي",
          "Wi-Fi مقهى",
          "معزولة Host-Only/Internal عن شبكتك الحقيقية",
          "بلا عناوين",
        ],
        optionsEn: [
          "Connected to a real office",
          "Cafe Wi-Fi",
          "Isolated host-only/internal from your real network",
          "No addresses",
        ],
        answer: 2,
        explanationAr: "عزل قبل كل شيء.",
        explanationEn: "Isolation before everything.",
      },
      {
        questionAr: "إصدار Evaluation للمختبر يعني؟",
        questionEn: "Evaluation edition for a lab means?",
        optionsAr: [
          "مجاني إنتاجي دائم",
          "بلا انتهاء",
          "ترخيص عملاء",
          "مدة محدودة بشروط Microsoft لا إنتاج",
        ],
        optionsEn: [
          "Permanent free production",
          "No expiry",
          "Customer licensing",
          "Time-limited under Microsoft terms, not production",
        ],
        answer: 3,
        explanationAr: "وثّق تاريخ الانتهاء.",
        explanationEn: "Document the expiry date.",
      },
      {
        questionAr: "قبل ضم عميل للمجال شرطا صامتان؟",
        questionEn: "Two silent prerequisites before domain join?",
        optionsAr: [
          "DNS للمتحكم ووقت متزامن",
          "خلفية جميلة وطابعة",
          "BitLocker وHello",
          "متصفح حديث",
        ],
        optionsEn: [
          "DNS to DC and synced time",
          "Nice wallpaper and printer",
          "BitLocker and Hello",
          "Modern browser",
        ],
        answer: 0,
        explanationAr: "DNS ووقت قلب Kerberos.",
        explanationEn: "DNS and time are Kerberos' heart.",
      },
      {
        questionAr: "لقطة متحكم افتراضية؟",
        questionEn: "A DC VM snapshot is?",
        optionsAr: [
          "بديل حالة نظام",
          "رجوع تجريبي لا نسخ احتياطي إنتاجي",
          "تشفير قرص",
          "ترخيص",
        ],
        optionsEn: [
          "System State substitute",
          "Experiment rollback, not production backup",
          "Disk encryption",
          "A license",
        ],
        answer: 1,
        explanationAr: "نسخ حقيقي شيء آخر.",
        explanationEn: "Real backup is something else.",
      },
    ],
  },
  {
    slug: "lab-users-ous-gpo-apply-verify",
    titleAr: "مختبر AD عملي: مستخدمون ووحدات وGPO تُطبق وتُتحقق بالأدلة",
    titleEn:
      "Hands-on AD lab: users, OUs, and GPO applied and verified with evidence",
    summaryAr:
      "بناء هيكل مختبرك بيدك: OUs لأجهزة ومستخدمين ومديرين، حسابات ومجموعات دورية، GPO قفل شاشة وتدقيق، ثم تحقق بـgpresult وسجل أحداث لا بالانطباع.",
    summaryEn:
      "Build your lab structure by hand: OUs for computers, users, and admins, accounts and role groups, screen-lock and audit GPOs, then verify with gpresult and event logs, not impressions.",
    duration: "95 دقيقة",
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
      "إنشاء OUs مختبر بتصميم إدارة وسياسة واضح",
      "إنشاء مستخدمين ومجموعات دورية بأقل صلاحية",
      "ربط GPO قفل شاشة وتدقيق بـOU صحيحة",
      "التحقق من التطبيق بـgpresult وحدث وسجل",
      "توثيق أدلة قبل/بعد في دفتر مختبر",
    ],
    objectivesEn: [
      "Create lab OUs with clear admin and policy design",
      "Create users and role groups with least privilege",
      "Link screen-lock and audit GPOs to the correct OU",
      "Verify application with gpresult, events, and registry",
      "Document before/after evidence in a lab notebook",
    ],
    explanationAr: [
      "هيكل مختبر مقترح: OU=Lab تحتها Users وWorkstations وServers وAdmins وServiceAccounts. حسابات يومية في Users، أجهزة عمل في Workstations بسياسة قفل وجدار، مديرون في Admins بسياسة صارمة، حسابات خدمة منفصلة بلا دخول تفاعلي. التصميم يشرح نفسه لمدقق بعد سنة دون حضورك.",
      "مجموعات دورية لا صلاحيات فردية: Lab-Users وLab-Workstation-Admins وLab-Reports-Readers. أشخاص يدخلون ويخرجون، وACL وGPO تصفية تبقى ثابتة. حساب مدير مختبر منفصل عن حسابك اليومي من أول يوم عادة طبقات لا ترف.",
      "GPO بلا تحقق أمنية: بعد الربط والتحديث، gpresult يثبت الوصول، وإعداد فعلي كقفل شاشة أو قيمة سجل يثبت الأثر، وحدث تدقيق يثبت التسجيل. ثلاث أدلة لكل سياسة في دفترك: مطبقة، مؤثرة، مسجلة.",
    ],
    explanationEn: [
      "Proposed lab structure: OU=Lab with Users, Workstations, Servers, Admins, and ServiceAccounts beneath. Daily accounts in Users, workstations in Workstations with lock and firewall policy, admins in Admins with strict policy, service accounts separate with no interactive logon. The design explains itself to an auditor a year later without you present.",
      "Role groups, not individual permissions: Lab-Users, Lab-Workstation-Admins, Lab-Reports-Readers. People join and leave; ACLs and GPO filtering stay constant. A separate lab admin account from your daily account from day one is tiering habit, not luxury.",
      "A GPO without verification is a wish: after linking and refresh, gpresult proves arrival, an actual setting like screen lock or a registry value proves effect, and an audit event proves recording. Three evidences per policy in your notebook: applied, effective, recorded.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: أنشئ OU مختبر ومستخدمًا تجريبيًا واحدًا في مختبرك المعزول، ثم اعرضهما دليلًا. أسماء مثال عدّلها لخطتك.",
            "(1) New-ADOrganizationalUnit ينشئ OU Lab محمية من حذف عرضي. (2) New-ADUser ينشئ student مفعّلًا بكلمة مرور تُقرأ آمنًا دون كتابتها في سكربت أو دفتر. (3) Get-ADUser يثبت الوجود والموضع. في مختبر معزول فقط وبأسماء خطتك، ولا كلمات مرور حقيقية أبدًا في أمثلة.",
          ],
          en: [
            "Easy scenario first: create one lab OU and test user in your isolated lab, then display them as evidence. Example names — adapt to your plan.",
            "(1) New-ADOrganizationalUnit creates OU Lab protected from accidental deletion. (2) New-ADUser creates enabled student with a password read securely, never written in script or notebook. (3) Get-ADUser proves existence and location. Isolated lab only, your plan's names, never real passwords in examples.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "New-ADOrganizationalUnit -Name 'Lab' -Path 'DC=lab,DC=local' -ProtectedFromAccidentalDeletion $true\nNew-ADUser -Name 'student' -SamAccountName student -Path 'OU=Lab,DC=lab,DC=local' -Enabled $true -AccountPassword (Read-Host -AsSecureString 'Lab password')\nGet-ADUser student | Select-Object Name, Enabled, DistinguishedName",
          expectedOutput:
            "Name    Enabled DistinguishedName\n----    ------- -----------------\nstudent    True CN=student,OU=Lab,DC=lab,DC=local",
          explanation: {
            ar: "(1) New-ADOrganizationalUnit ينشئ OU Lab محمية من حذف عرضي. (2) New-ADUser ينشئ student مفعّلًا بكلمة مرور تُقرأ آمنًا دون كتابتها في سكربت أو دفتر. (3) Get-ADUser يثبت الوجود والموضع. في مختبر معزول فقط وبأسماء خطتك، ولا كلمات مرور حقيقية أبدًا في أمثلة.",
            en: "(1) New-ADOrganizationalUnit creates OU Lab protected from accidental deletion. (2) New-ADUser creates enabled student with a password read securely, never written in script or notebook. (3) Get-ADUser proves existence and location. Isolated lab only, your plan's names, never real passwords in examples.",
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
            "ربط GPO: New-GPO ثم Set-GPRegistryValue أو إعدادات سياسة لقفل شاشة، وNew-GPLink لـOU Workstations، ثم gpupdate على عميل وgpresult. سياسة جهاز على OU مستخدمين أو العكس خطأ صامت كلاسيكي يكشفه gpresult فورًا إن قرأته.",
            "تفويض ضيق تجريبي: امنح مجموعة دعم مختبر إعادة تعيين كلمات مرور OU Users فقط، واختبر أنها لا تستطيع مديرين. التفويض الواسع على المجال كله لراحة دعم يصنع مديري مجال مقنّعين.",
          ],
          en: [
            "Linking a GPO: New-GPO, then Set-GPRegistryValue or policy settings for screen lock, New-GPLink to the Workstations OU, then gpupdate on a client and gpresult. A computer policy on a users OU or vice versa is a classic silent error gpresult reveals immediately if you read it.",
            "Narrow delegation experiment: grant a lab support group password reset on the Users OU only, and test it cannot touch admins. Broad domain-wide delegation for support convenience creates disguised domain admins.",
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
              cellsAr: ["حسابات يومية", "OU Users ومجموعة دورية وسياسة مستخدم"],
              cellsEn: ["Daily accounts", "Users OU, role group, user policy"],
            },
            {
              cellsAr: ["أجهزة عمل", "OU Workstations وGPO جهاز قفل وجدار"],
              cellsEn: [
                "Workstations",
                "Workstations OU, computer GPO lock/firewall",
              ],
            },
            {
              cellsAr: ["إثبات سياسة", "gpresult + أثر فعلي + حدث مسجل"],
              cellsEn: [
                "Proving a policy",
                "gpresult + actual effect + recorded event",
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
          ar: "سياسة جهاز مربوطة بـOU مستخدمين وتوقع عملها.",
          en: "Computer policy linked to users OU expecting it to work.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "كلمات مرور مختبر مكتوبة في سكربتات ودفاتر.",
          en: "Lab passwords written in scripts and notebooks.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "تفويض واسع على المجال لراحة دعم.",
          en: "Broad domain delegation for support convenience.",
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
          ar: "أنشئ مجموعة دورية مختبر وأضف student ثم اعرض الأعضاء.",
          en: "Create a lab role group, add student, and list members.",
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
          code: "New-ADGroup -Name 'Lab-Users' -GroupScope Global -Path 'OU=Lab,DC=lab,DC=local'\nAdd-ADGroupMember 'Lab-Users' student\nGet-ADGroupMember 'Lab-Users' | Select-Object Name, SamAccountName",
          explanation: {
            ar: "عضوية مجموعة هي منح؛ وثّق غرض المجموعة في وصفها عند الإنشاء الحقيقي.",
            en: "Group membership is a grant; document the group's purpose in its description in real creation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "تحقق من GPO مطبقة على عميل مختبرك وأثرها الفعلي.",
          en: "Verify a GPO applied on your lab client and its actual effect.",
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
          code: "gpupdate /force\ngpresult /r /scope:computer | Select-String -Pattern 'Applied|Lab-'",
          explanation: {
            ar: "طابق اسم GPO المتوقع؛ غيابه يعني رابطًا أو OU أو تصفية قبل أي استنتاج آخر.",
            en: "Match the expected GPO name; absence means link, OU, or filtering before any other conclusion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إنشاء OUs مختبر بتصميم إدارة وسياسة واضح",
      "ربط GPO قفل شاشة وتدقيق بـOU صحيحة",
      "توثيق أدلة قبل/بعد في دفتر مختبر",
    ],
    takeawaysEn: [
      "Create lab OUs with clear admin and policy design",
      "Link screen-lock and audit GPOs to the correct OU",
      "Document before/after evidence in a lab notebook",
    ],
    glossary: [
      {
        term: "Role Group",
        definition: {
          ar: "مجموعة دورية تمنح صلاحية لأعضائها بحسب وظيفة.",
          en: "A group granting rights by job function.",
        },
      },
      {
        term: "GPLink",
        definition: {
          ar: "رابط GPO بوحدة تنظيمية أو مجال أو موقع.",
          en: "A GPO link to an OU, domain, or site.",
        },
      },
      {
        term: "Delegation",
        definition: {
          ar: "تفويض إدارة محدودة على OU أو كائنات محددة.",
          en: "Limited admin delegation on an OU or specific objects.",
        },
      },
      {
        term: "ProtectedFromAccidentalDeletion",
        definition: {
          ar: "حماية كائن من حذف عرضي بصلاحية إضافية.",
          en: "Protecting an object from accidental deletion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "New-ADOrganizationalUnit -Name 'Lab' -Path 'DC=lab,DC=local' -ProtectedFromAccidentalDeletion $true\nNew-ADUser -Name 'student' -SamAccountName student -Path 'OU=Lab,DC=lab,DC=local' -Enabled $true -AccountPassword (Read-Host -AsSecureString 'Lab password')\nGet-ADUser student | Select-Object Name, Enabled, DistinguishedName",
    quiz: [
      {
        questionAr: "GPO جهاز على OU مستخدمين لا تعمل غالبًا لأن؟",
        questionEn: "Computer GPO on users OU usually fails because?",
        optionsAr: [
          "الشبكة بطيئة",
          "كلمة المرور",
          "الجدار",
          "هدف السياسة لا يطابق كائنات OU",
        ],
        optionsEn: [
          "Slow network",
          "Password",
          "Firewall",
          "Policy target does not match OU objects",
        ],
        answer: 3,
        explanationAr: "جهاز لجهاز ومستخدم لمستخدم.",
        explanationEn: "Computer to computers, user to users.",
      },
      {
        questionAr: "إثبات سياسة كامل؟",
        questionEn: "Complete policy proof?",
        optionsAr: [
          "gpresult وأثر فعلي وحدث مسجل",
          "انطباع أنها تعمل",
          "اسم GPO جميل",
          "إعادة إقلاع فقط",
        ],
        optionsEn: [
          "gpresult, actual effect, recorded event",
          "Impression it works",
          "Nice GPO name",
          "Reboot only",
        ],
        answer: 0,
        explanationAr: "ثلاث أدلة لا أمنية.",
        explanationEn: "Three evidences, not a wish.",
      },
      {
        questionAr: "صلاحيات لأفراد بأسمائهم بدل مجموعات؟",
        questionEn: "Permissions for named individuals instead of groups?",
        optionsAr: [
          "أفضل دائمًا",
          "تتفتت مع التوظيف والمغادرة؛ مجموعات دورية أفضل",
          "أسرع تدقيقًا",
          "مطلوبة في AD",
        ],
        optionsEn: [
          "Always better",
          "Fragments with hiring/leaving; role groups better",
          "Faster to audit",
          "Required in AD",
        ],
        answer: 1,
        explanationAr: "أشخاص يتحركون وصلاحية ثابتة.",
        explanationEn: "People move, permission stays.",
      },
      {
        questionAr: "كلمة مرور مختبر في سكربت؟",
        questionEn: "Lab password in a script?",
        optionsAr: [
          "طبيعية إن مختبر",
          "تُخفى بتعليق",
          "ممنوعة؛ قراءة آمنة أو خزنة أسرار",
          "تُرسل بريدًا",
        ],
        optionsEn: [
          "Normal if lab",
          "Hide in comment",
          "Forbidden; secure read or secrets vault",
          "Email it",
        ],
        answer: 2,
        explanationAr: "عادة آمنة من المختبر للإنتاج.",
        explanationEn: "Safe habit from lab to production.",
      },
    ],
  },
  {
    slug: "lab-hardening-audit-exercise",
    titleAr: "تمرين تحصين وتدقيق مختبر: خط أساس قبل/بعد بأدلة أوامر",
    titleEn:
      "Lab hardening and audit exercise: before/after baseline with command evidence",
    summaryAr:
      "طبّق خط أساسك على مختبرك المعزول: جرد مديرين وخدمات وبروتوكولات، عطّل قديمًا، فعّل تدقيقًا وتسجيل PowerShell، وقارن قبل/بعد بجدول أدلة.",
    summaryEn:
      "Apply your baseline to the isolated lab: inventory admins, services, and protocols, disable legacy, enable auditing and PowerShell logging, and compare before/after in an evidence table.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows/security/threat-protection/windows-security-configuration-framework/windows-security-baselines",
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
      "جرد حالة قبل بأوامر محفوظة المخرجات",
      "تطبيق بنود تحصين مختارة برجوع موثق",
      "التحقق بعد كل بند بأمر دليل لا انطباع",
      "قياس أثر كسر على دخول وخدمات مختبر",
      "كتابة جدول قبل/بعد بمالك وتاريخ مراجعة",
    ],
    objectivesEn: [
      "Inventory before state with saved command output",
      "Apply selected hardening items with documented rollback",
      "Verify each item with evidence command, not impression",
      "Measure breakage impact on lab logon and services",
      "Write a before/after table with owner and review date",
    ],
    explanationAr: [
      "تمرين اليوم ليس قائمة أمنيات بل تجربة مقاسة: لقطة قبل، جرد مديرين محليين ومجال وخدمات تلقائية متوقفة وSMBv1 وNTLM وتدقيق وDefender وجدار، ثم بنود مختارة واحدًا واحدًا بتحقق بعد كل بند. تغيير عشرة أشياء دفعة ثم كسر دخول يعني لا تعرف أيها كسر.",
      "بنود مختبر مقترحة: تعطيل Guest، إخراج حساب يومي من مديرين، تعطيل SMBv1 إن مفعّل، تفعيل تدقيق إنشاء عملية ودخول، تسجيل كتل PowerShell بـGPO، قاعدة جدار RDP مقصورة، واستثناء Defender ضيق أو إزالة واسع. كل بند بسطر جدول: قبل، إجراء، بعد، دليل، رجوع.",
      "الأثر الجانبي جزء النتيجة: دخول مجال يعمل؟ GPO تصل؟ خدمة مختبر تعمل؟ نسخ؟ تحصين كسر العمل بلا خطة سيُزال تحت ضغط ويعود الخطر؛ تحصين مقاس الأثر يبقى.",
    ],
    explanationEn: [
      "Today's exercise is a measured experiment, not a wish list: before snapshot, inventory local/domain admins, stopped automatic services, SMBv1, NTLM, auditing, Defender, and firewall, then selected items one by one verified after each. Changing ten things at once then breaking logon means you do not know which broke it.",
      "Suggested lab items: disable Guest, remove daily account from admins, disable SMBv1 if on, enable process-creation and logon auditing, PowerShell script-block logging via GPO, scoped RDP firewall rule, and narrowing or removing a broad Defender exclusion. Each item one table row: before, action, after, evidence, rollback.",
      "Side effects are part of the result: domain logon works? GPO arrives? Lab service runs? Replication? Hardening that breaks work without a plan gets removed under pressure and risk returns; measured-impact hardening stays.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: ابدأ بجرد قبل في أمر واحد مركب يحفظ أهم الحقائق، قبل لمس أي إعداد.",
            "الجرد كشف بندين للعمل: SMBv1 مفعّل وتدقيق إنشاء عملية معطل، بينما Defender سليم والمديرون معروفون. هذا هو شكل خط أساس: حقائق أوامر لا انطباعات، وبنود عمل مرتبة بالأثر والخطر. احفظ المخرجات ملفًا بتاريخ قبل أي تغيير.",
          ],
          en: [
            "Easy scenario first: start with a before inventory in one compound command capturing key facts, before touching any setting.",
            "Inventory revealed two work items: SMBv1 on and process-creation auditing off, while Defender is healthy and admins known. That is a baseline's shape: command facts, not impressions, with work items ordered by impact and risk. Save output to a dated file before any change.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            'Get-LocalGroupMember Administrators | Select-Object Name\nGet-SmbServerConfiguration | Select-Object EnableSMB1Protocol\nGet-MpComputerStatus | Select-Object RealTimeProtectionEnabled, IsTamperProtected\nauditpol /get /subcategory:"Process Creation"',
          expectedOutput:
            "Name\n----\nLAB-PC\\Administrator\nLAB-PC\\labadmin\n\nEnableSMB1Protocol\n------------------\n              True\n\nRealTimeProtectionEnabled IsTamperProtected\n------------------------- -----------------\n                     True              True\n\nDetailed Tracking\n  Process Creation                        No Auditing",
          explanation: {
            ar: "الجرد كشف بندين للعمل: SMBv1 مفعّل وتدقيق إنشاء عملية معطل، بينما Defender سليم والمديرون معروفون. هذا هو شكل خط أساس: حقائق أوامر لا انطباعات، وبنود عمل مرتبة بالأثر والخطر. احفظ المخرجات ملفًا بتاريخ قبل أي تغيير.",
            en: "Inventory revealed two work items: SMBv1 on and process-creation auditing off, while Defender is healthy and admins known. That is a baseline's shape: command facts, not impressions, with work items ordered by impact and risk. Save output to a dated file before any change.",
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
            "تعطيل SMBv1 في مختبر: Disable-WindowsOptionalFeature لميزة SMB1Protocol أو Set-SmbServerConfiguration، إعادة إقلاع إن طلب، ثم تحقق EnableSMB1Protocol=False واختبار مشاركة مختبر بـSMB2/3. وثّق أي جهاز قديم اعتماد في إنتاج حقيقي قبل تعميم مشابه.",
            "تفعيل تدقيق وتسجيل: GPO لفئات تدقيق وتسجيل كتل PowerShell على OU مختبر، gpupdate، ثم توليد حدث آمن كتشغيل أمر PowerShell عادي والبحث عن 4104 و4688. سياسة بلا حدث مولّد ومرئي لم تُثبت بعد.",
          ],
          en: [
            "Disabling SMBv1 in the lab: Disable-WindowsOptionalFeature for SMB1Protocol or Set-SmbServerConfiguration, reboot if asked, then verify EnableSMB1Protocol=False and test a lab share over SMB2/3. Document any legacy dependency in real production before similar rollout.",
            "Enabling audit and logging: GPO for audit subcategories and PowerShell script-block logging on the lab OU, gpupdate, then generate a safe event like running a normal PowerShell command and search for 4104 and 4688. A policy with no generated visible event is not yet proven.",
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
              cellsAr: ["بند تحصين", "قبل/إجراء/بعد/دليل/رجوع في سطر جدول"],
              cellsEn: [
                "Hardening item",
                "Before/action/after/evidence/rollback in one row",
              ],
            },
            {
              cellsAr: ["كسر بعد تغيير", "رجوع بند واحد وتحليل لا إلغاء الكل"],
              cellsEn: [
                "Breakage after change",
                "Roll back one item and analyze, not cancel all",
              ],
            },
            {
              cellsAr: ["سياسة تدقيق جديدة", "توليد حدث آمن ورؤيته في السجل"],
              cellsEn: [
                "New audit policy",
                "Generate a safe event and see it in the log",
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
          ar: "تغيير كل شيء دفعة فلا يُعرف سبب الكسر.",
          en: "Changing everything at once so breakage cause is unknown.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "جدول تحصين بلا أدلة أوامر قبل/بعد.",
          en: "Hardening table with no before/after command evidence.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "إلغاء تحصين كامل عند أول كسر بدل رجوع بند واحد.",
          en: "Cancelling all hardening at first break instead of one-item rollback.",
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
          ar: "احفظ جرد قبل مختبرك ملفًا مؤرخًا واعرض حجمه وأول أسطره.",
          en: "Save your lab before-inventory to a dated file and show size and first lines.",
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
          code: 'Get-LocalGroupMember Administrators | Out-File "$env:USERPROFILE\\lab-before.txt"\nauditpol /get /category:* | Out-File "$env:USERPROFILE\\lab-before.txt" -Append\nGet-Item "$env:USERPROFILE\\lab-before.txt" | Select-Object Name, Length, LastWriteTime',
          explanation: {
            ar: "ملف مؤرخ بأدلة قبل يجعل مقارنة بعد موضوعية لا ذاكرة انتقائية.",
            en: "A dated before-evidence file makes after comparison objective, not selective memory.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "ولّد حدث PowerShell آمنًا وابحث عنه في 4104 بعد تفعيل التسجيل.",
          en: "Generate a safe PowerShell event and find it in 4104 after enabling logging.",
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
          code: "Write-Host 'lab-audit-test-2026'\nGet-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-PowerShell/Operational'; Id=4104; StartTime=(Get-Date).AddMinutes(-5)} -ErrorAction SilentlyContinue | Select-Object -First 3 TimeCreated, Message",
          explanation: {
            ar: "ظهور نص الاختبار في 4104 دليل تسجيل يعمل؛ غيابه يعني سياسة لم تصل أو لم تُفعّل.",
            en: "Seeing the test text in 4104 proves logging works; absence means policy did not arrive or enable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جرد حالة قبل بأوامر محفوظة المخرجات",
      "التحقق بعد كل بند بأمر دليل لا انطباع",
      "كتابة جدول قبل/بعد بمالك وتاريخ مراجعة",
    ],
    takeawaysEn: [
      "Inventory before state with saved command output",
      "Verify each item with evidence command, not impression",
      "Write a before/after table with owner and review date",
    ],
    glossary: [
      {
        term: "Baseline",
        definition: {
          ar: "خط أساس حالة قبل مقاسة بأدلة أوامر.",
          en: "Measured before state with command evidence.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "رجوع موثق عن تغيير عند كسر أو فشل تحقق.",
          en: "Documented reversal of a change on breakage or failed verification.",
        },
      },
      {
        term: "Evidence Table",
        definition: {
          ar: "جدول قبل/بعد بدليل أمر لكل بند.",
          en: "Before/after table with command evidence per item.",
        },
      },
      {
        term: "Pilot",
        definition: {
          ar: "تجريب محدود قبل تعميم واسع.",
          en: "Limited trial before broad rollout.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'Get-LocalGroupMember Administrators | Select-Object Name\nGet-SmbServerConfiguration | Select-Object EnableSMB1Protocol\nGet-MpComputerStatus | Select-Object RealTimeProtectionEnabled, IsTamperProtected\nauditpol /get /subcategory:"Process Creation"',
    quiz: [
      {
        questionAr: "أفضل إيقاع تحصين مختبر؟",
        questionEn: "Best lab hardening rhythm?",
        optionsAr: [
          "بند واحد وتحقق وأثر ثم التالي",
          "كل شيء دفعة واحدة",
          "بلا جرد قبل",
          "بلا رجوع",
        ],
        optionsEn: [
          "One item, verify and impact, then next",
          "Everything at once",
          "No before inventory",
          "No rollback",
        ],
        answer: 0,
        explanationAr: "عزل سبب أي كسر.",
        explanationEn: "Isolate any breakage cause.",
      },
      {
        questionAr: "سياسة تدقيق مفعّلة بلا حدث مرئي؟",
        questionEn: "Audit policy enabled with no visible event?",
        optionsAr: [
          "مثبتة بالنية",
          "لم تُثبت بعد؛ ولّد حدثًا آمنًا وابحث",
          "احذف السجل",
          "عطّل التدقيق",
        ],
        optionsEn: [
          "Proven by intent",
          "Not yet proven; generate safe event and search",
          "Delete log",
          "Disable auditing",
        ],
        answer: 1,
        explanationAr: "الدليل حدث مرئي.",
        explanationEn: "Evidence is a visible event.",
      },
      {
        questionAr: "كسر خدمة بعد بند تحصين؟",
        questionEn: "Service breaks after a hardening item?",
        optionsAr: [
          "إلغاء كل التحصين",
          "تجاهل الكسر",
          "رجوع ذلك البند وتحليل سبب",
          "حذف النسخ",
        ],
        optionsEn: [
          "Cancel all hardening",
          "Ignore breakage",
          "Roll back that item and analyze cause",
          "Delete backups",
        ],
        answer: 2,
        explanationAr: "جراحة لا هدم.",
        explanationEn: "Surgery, not demolition.",
      },
      {
        questionAr: "جدول قبل/بعد بلا أوامر دليل؟",
        questionEn: "Before/after table without evidence commands?",
        optionsAr: [
          "كافٍ دائمًا",
          "أفضل من أدلة",
          "مطلوب رسميًا",
          "رأي لا خط أساس مقاس",
        ],
        optionsEn: [
          "Always enough",
          "Better than evidence",
          "Officially required",
          "Opinion, not measured baseline",
        ],
        answer: 3,
        explanationAr: "حقائق أوامر لا انطباعات.",
        explanationEn: "Command facts, not impressions.",
      },
    ],
  },
  {
    slug: "lab-detection-hunt-exercise",
    titleAr: "تمرين كشف وصيد في المختبر: من حدث خام إلى قرار موثق",
    titleEn:
      "Lab detection and hunt exercise: from raw event to documented decision",
    summaryAr:
      "سيناريوهات آمنة مولّدة ذاتيًا في مختبرك: دخول فاشل متكرر، عملية ابنة غريبة، خدمة جديدة، وتعديل Run — بحث وربط وخط زمني وقرار بلا أي نشاط خارج مختبرك.",
    summaryEn:
      "Safe self-generated scenarios in your lab: repeated failed logons, a strange child process, a new service, and a Run modification — search, correlate, timeline, and decide, with no activity outside your lab.",
    duration: "95 دقيقة",
    source: "https://attack.mitre.org/",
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
      "بناء فرضية صيد وسؤال كشف قابل للبحث",
      "بحث أحداث دخول وعملية وخدمة وسجل بمرشحات",
      "ربط أحداث بخط زمني وحساب وجهاز وعملية أم",
      "تمييز نشاط مختبر شرعي من شاذ يستحق تصعيدًا",
      "كتابة قرار موثق بدليل وحدود ثقة",
    ],
    objectivesEn: [
      "Build a hunt hypothesis and searchable detection question",
      "Search logon, process, service, and registry events with filters",
      "Correlate events into a timeline with account, device, parent",
      "Distinguish legitimate lab activity from anomaly worth escalating",
      "Write a documented decision with evidence and confidence limits",
    ],
    explanationAr: [
      "الصيد (Hunting) يبدأ فرضية لا تمرير سجلات: «لو أنشأ Office عملية PowerShell في مختبرنا، سنرى Sysmon 1 بأبّ Office وربما اتصال 3». سؤال قابل للبحث بمعرفات وقنوات وزمن، ونتيجة سلبية موثقة قيمة كإيجابية لأنها تثبت تغطية أو تكشف عمى تدقيق.",
      "سيناريوهات هذا التمرين مولّدة ذاتيًا وآمنة في مختبر معزول فقط: محاولات دخول فاشلة بحساب تجريبي، تشغيل PowerShell من محرر، إنشاء خدمة تجريبية ثم حذفها، قيمة Run تجريبية ثم إزالتها. لا أدوات هجوم ولا اعتماد غيرك ولا شبكة حقيقية؛ أنت تصنع إشارة تعليمية وتصطادها.",
      "القرار الموثق يفصل حقائق ومجهولات: ما رأيت بأي حدث ووقت، ما لم تره وسبب غيابه المحتمل، حكمك وثقتك، وخطوة تالية. «لا شيء» بلا بحث تغطية ليس قرارًا؛ و«اختراق مؤكد» من حدث واحد بلا سياق مبالغة خطرة.",
    ],
    explanationEn: [
      "Hunting starts with a hypothesis, not log scrolling: 'If Office spawned PowerShell in our lab, we would see Sysmon 1 with Office parent and maybe connection 3.' A searchable question by IDs, channels, and time; a documented negative result is as valuable as positive because it proves coverage or reveals audit blindness.",
      "This exercise's scenarios are self-generated and safe in an isolated lab only: failed logons with a test account, launching PowerShell from an editor, creating then deleting a test service, a test Run value then removing it. No attack tools, nobody else's credentials, no real network; you create a teaching signal and hunt it.",
      "A documented decision separates facts and unknowns: what you saw in which event and time, what you did not see and likely reason, your judgement and confidence, and next step. 'Nothing' without coverage search is not a decision; 'confirmed compromise' from one context-free event is dangerous exaggeration.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: اصطد محاولات دخول فاشلة اليوم في مختبرك وجمّعها بحساب لترى نمطًا لا أسطرًا متناثرة.",
            "(1) مرشح Security 4625 من بداية اليوم عند المصدر. (2) Group-Object باسم الحساب من Properties[5] يحوّل أسطرًا لنمط: labtest سبع محاولات من تمرينك المولّد، student ثلاث أخطاء عادية. السياق — تمرين موثق بساعة وحساب — هو ما يفصل إشارة تعليمية عن حادثة.",
          ],
          en: [
            "Easy scenario first: hunt today's failed logons in your lab and group by account to see a pattern, not scattered lines.",
            "(1) Filter Security 4625 from start of today at source. (2) Group-Object by account from Properties[5] turns lines into pattern: labtest seven from your generated exercise, student three normal typos. Context — documented exercise time and account — separates teaching signal from incident.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625; StartTime=(Get-Date).Date} -ErrorAction SilentlyContinue |\n  Group-Object { $_.Properties[5].Value } | Select-Object Name, Count",
          expectedOutput:
            "Name    Count\n----    -----\nstudent     3\nlabtest     7",
          explanation: {
            ar: "(1) مرشح Security 4625 من بداية اليوم عند المصدر. (2) Group-Object باسم الحساب من Properties[5] يحوّل أسطرًا لنمط: labtest سبع محاولات من تمرينك المولّد، student ثلاث أخطاء عادية. السياق — تمرين موثق بساعة وحساب — هو ما يفصل إشارة تعليمية عن حادثة.",
            en: "(1) Filter Security 4625 from start of today at source. (2) Group-Object by account from Properties[5] turns lines into pattern: labtest seven from your generated exercise, student three normal typos. Context — documented exercise time and account — separates teaching signal from incident.",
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
            "ربط سلسلة: خدمة جديدة 7045 في System، ثم عملية Sysmon 1 بمسار الخدمة، ثم اتصال 3 لوجهة، ثم قيمة Run 13. خط زمني واحد بوقت موحد UTC وحساب وجهاز يجعل أربع إشارات قصة قابلة لقرار، بدل أربع تنبيهات معزولة تتنافس على انتباهك.",
            "حدود ثقة صريحة: تدقيق غير مفعّل، Sysmon غائب، سجل دار، ساعة جهاز منحرفة — كلها أسباب غياب دليل لا دليل غياب. تقرير صيد ناضج يذكر عماه كما يذكر رؤيته.",
          ],
          en: [
            "Chaining: new service 7045 in System, then Sysmon process 1 with the service path, then connection 3 to a destination, then Run value 13. One timeline in unified UTC with account and device turns four signals into a decidable story, instead of four isolated alerts competing for attention.",
            "Explicit confidence limits: auditing off, Sysmon absent, log rotated, device clock skewed — all reasons for missing evidence, not evidence of absence. A mature hunt report states its blindness as it states its sight.",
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
              cellsAr: ["فرضية صيد", "سؤال بمعرفات وقنوات وزمن ونتيجة متوقعة"],
              cellsEn: [
                "Hunt hypothesis",
                "Question with IDs, channels, time, expected result",
              ],
            },
            {
              cellsAr: [
                "إشارة واحدة غامضة",
                "سياق حساب وجهاز وأبّ ووقت قبل حكم",
              ],
              cellsEn: [
                "One ambiguous signal",
                "Account/device/parent/time context before judgement",
              ],
            },
            {
              cellsAr: ["نتيجة سلبية", "توثيق تغطية وعمى محتمل كقيمة صيد"],
              cellsEn: [
                "Negative result",
                "Document coverage and possible blindness as hunt value",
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
          ar: "حكم اختراق مؤكد من حدث واحد بلا سياق.",
          en: "Declaring confirmed compromise from one context-free event.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "غياب حدث يعني غياب فعل رغم تدقيق معطل.",
          en: "Missing event means no action despite disabled auditing.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "توليد سيناريوهات على شبكة أو حسابات حقيقية بدل مختبر معزول.",
          en: "Generating scenarios on real networks or accounts instead of isolated lab.",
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
          ar: "اصطد خدمات جديدة 7045 آخر يومين في مختبرك وطابقها بتمرينك الموثق.",
          en: "Hunt new services 7045 in last two days in your lab and match to your documented exercise.",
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
          code: "Get-WinEvent -FilterHashtable @{LogName='System'; Id=7045; StartTime=(Get-Date).AddDays(-2)} -ErrorAction SilentlyContinue | Select-Object TimeCreated, Message",
          explanation: {
            ar: "خدمة بلا تمرين أو تذكرة مقابلة سؤال تحقيق؛ خدمة تمرينك المحذوفة دليل تغطية.",
            en: "A service with no matching exercise or ticket is an investigation question; your deleted exercise service proves coverage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "ابنِ خطًا زمنيًا لأحداث حساب تجريبي واحد اليوم من قناتين.",
          en: "Build a timeline for one test account today from two channels.",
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
          code: "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4624,4625,4634; StartTime=(Get-Date).Date} -ErrorAction SilentlyContinue | Where-Object { $_.Properties[5].Value -eq 'labtest' } | Sort-Object TimeCreated | Select-Object TimeCreated, Id",
          explanation: {
            ar: "ترتيب زمني لحساب واحد يحوّل تنبيهات لقصة دخول وفشل وخروج قابلة لقرار.",
            en: "Chronological order for one account turns alerts into a decidable logon/fail/logoff story.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بناء فرضية صيد وسؤال كشف قابل للبحث",
      "ربط أحداث بخط زمني وحساب وجهاز وعملية أم",
      "كتابة قرار موثق بدليل وحدود ثقة",
    ],
    takeawaysEn: [
      "Build a hunt hypothesis and searchable detection question",
      "Correlate events into a timeline with account, device, parent",
      "Write a documented decision with evidence and confidence limits",
    ],
    glossary: [
      {
        term: "Hunting",
        definition: {
          ar: "صيد تهديد بفرضية وبحث استباقي في القياس.",
          en: "Hypothesis-driven proactive search in telemetry.",
        },
      },
      {
        term: "Timeline",
        definition: {
          ar: "خط زمني موحد يربط أحداثًا بحساب وجهاز ووقت.",
          en: "Unified timeline tying events by account, device, time.",
        },
      },
      {
        term: "Confidence Limits",
        definition: {
          ar: "حدود ثقة تصرح بعمى التغطية وأسبابه.",
          en: "Stated coverage blindness and its reasons.",
        },
      },
      {
        term: "Correlation",
        definition: {
          ar: "ربط إشارات متفرقة في سلسلة واحدة قابلة لقرار.",
          en: "Linking scattered signals into one decidable chain.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4625; StartTime=(Get-Date).Date} -ErrorAction SilentlyContinue |\n  Group-Object { $_.Properties[5].Value } | Select-Object Name, Count",
    quiz: [
      {
        questionAr: "صيد ناضج يبدأ بـ؟",
        questionEn: "Mature hunting starts with?",
        optionsAr: [
          "تمرير سجلات عشوائي",
          "فرضية وسؤال قابل للبحث",
          "حذف أحداث",
          "إطفاء تدقيق",
        ],
        optionsEn: [
          "Random log scrolling",
          "Hypothesis and searchable question",
          "Deleting events",
          "Disabling auditing",
        ],
        answer: 1,
        explanationAr: "فرضية ثم بحث ثم قرار.",
        explanationEn: "Hypothesis, search, decision.",
      },
      {
        questionAr: "سبع محاولات فاشلة لحساب تمرين موثق؟",
        questionEn: "Seven failures for a documented exercise account?",
        optionsAr: [
          "اختراق مؤكد حتمًا",
          "تجاهل بلا توثيق",
          "إشارة تعليمية بسياقها لا حادثة تلقائيًا",
          "حذف الحساب فورًا",
        ],
        optionsEn: [
          "Certain confirmed compromise",
          "Ignore undocumented",
          "Teaching signal in context, not automatic incident",
          "Delete account at once",
        ],
        answer: 2,
        explanationAr: "السياق يفصل الإشارة عن الحادثة.",
        explanationEn: "Context separates signal from incident.",
      },
      {
        questionAr: "غياب حدث مع تدقيق معطل يعني؟",
        questionEn: "Missing event with auditing disabled means?",
        optionsAr: [
          "لا فعل حتمًا",
          "جهاز آمن تمامًا",
          "سجل كامل",
          "عمى تغطية لا دليل غياب فعل",
        ],
        optionsEn: [
          "Certainly no action",
          "Fully safe machine",
          "Complete log",
          "Coverage blindness, not evidence of no action",
        ],
        answer: 3,
        explanationAr: "حدود ثقة صريحة.",
        explanationEn: "Explicit confidence limits.",
      },
      {
        questionAr: "سيناريوهات تمرين تولّد أين؟",
        questionEn: "Exercise scenarios are generated where?",
        optionsAr: [
          "مختبر معزول بحسابات تجريبية فقط",
          "شبكة عمل حقيقية",
          "حسابات زملاء",
          "إنترنت عام",
        ],
        optionsEn: [
          "Isolated lab with test accounts only",
          "Real work network",
          "Colleagues' accounts",
          "Public internet",
        ],
        answer: 0,
        explanationAr: "عزل وتصريح دائمًا.",
        explanationEn: "Isolation and authorization always.",
      },
    ],
  },
  {
    slug: "lab-backup-restore-drill-report",
    titleAr: "تمرين نسخ واسترداد وتقرير مختبر: إثبات عودة لا وعد بها",
    titleEn:
      "Lab backup, restore drill, and report: proving recovery, not promising it",
    summaryAr:
      "نسخة حالة نظام مختبر، استرداد ملف وكائن AD تجريبي محذوف، قياس زمن، وتقرير استرداد بفجوات وخطة إصلاح قبل مشروعك الختامي.",
    summaryEn:
      "Lab System State backup, restoring a file and a deleted test AD object, measuring time, and a recovery report with gaps and fixes before your capstone.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/ad-forest-recovery-guide",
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
      "أخذ نسخة حالة نظام مختبر والتحقق من نجاحها",
      "استرداد ملف لمجلد بديل وقياس زمنه",
      "فهم سلة محذوفات AD واسترداد كائن تجريبي",
      "قياس RPO/RTO تجريبيين بأرقام حقيقية",
      "كتابة تقرير استرداد بفجوات وإصلاحات مجدولة",
    ],
    objectivesEn: [
      "Take a lab System State backup and verify success",
      "Restore a file to an alternate folder and time it",
      "Understand AD Recycle Bin and restore a test object",
      "Measure trial RPO/RTO with real numbers",
      "Write a recovery report with gaps and scheduled fixes",
    ],
    explanationAr: [
      "تمرين الاسترداد يحوّل نسخًا من أمل إلى رقم: نسخة حالة نظام متحكم مختبر ناجحة بمخرجات، ملف مسترد لمجلد بديل بزمن مقاس، كائن AD تجريبي محذوف ثم مسترد من سلة المحذوفات إن مفعّلة، وتقرير يقول ما نجح وما فشل وما سيُصلح ومتى.",
      "سلة محذوفات AD (AD Recycle Bin) إن فُعّلت على الغابة تحفظ كائنات محذوفة بخصائصها لفترة، فاسترداد حذف عرضي يصبح دقائق لا استردادًا موثوقًا. تفعيلها قرار غابة لا رجعة سهلة له ويُخطط، وغيابها في مختبرك فجوة تقرير صادقة لا عيب مخفي.",
      "RPO تجريبي من عمر آخر نسخة ناجحة، وRTO من زمن استرداد مقاس فعليًا لا تقدير اجتماع. أرقام مختبر صغير لا تعد إنتاجًا، لكنها تدرب قياسًا وتكشف خطوات مفقودة ككلمة DSRM أو وسيط نسخ أو صلاحية قراءة.",
    ],
    explanationEn: [
      "A restore drill turns backup from hope into a number: successful lab DC System State backup with output, a file restored to an alternate folder with measured time, a deleted test AD object restored from the Recycle Bin if enabled, and a report stating what worked, what failed, and what gets fixed when.",
      "The AD Recycle Bin, if forest-enabled, preserves deleted objects with attributes for a period, making accidental-deletion recovery minutes instead of authoritative restore. Enabling it is a forest decision not easily reversed and is planned; its absence in your lab is an honest report gap, not a hidden flaw.",
      "Trial RPO from the age of the last successful backup; RTO from actually measured restore time, not a meeting estimate. Small-lab numbers do not promise production, but they train measurement and reveal missing steps like DSRM password, backup media, or read permissions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: قبل أي حذف تجريبي، أثبت أن نسخة حديثة ناجحة موجودة وأن سلة محذوفات AD مفعّلة أم لا.",
            "(1) Get-WBSummary يثبت نسخة ناجحة حديثة وعدد نسخ؛ بلا هذا لا حذف تجريبي. (2) Get-ADOptionalFeature يعرض سلة المحذوفات مفعّلة على نطاق الغابة؛ EnabledScopes فارغة تعني غير مفعّلة وفجوة يجب توثيقها قبل الاعتماد عليها.",
          ],
          en: [
            "Easy scenario first: before any test deletion, prove a recent successful backup exists and whether AD Recycle Bin is enabled.",
            "(1) Get-WBSummary proves a recent successful backup and version count; without this, no test deletion. (2) Get-ADOptionalFeature shows Recycle Bin enabled forest-wide; empty EnabledScopes means disabled — a gap to document before relying on it.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-WBSummary | Select-Object LastSuccessfulBackupTime, NumberOfVersions\nGet-ADOptionalFeature -Filter \"Name -eq 'Recycle Bin Feature'\" | Select-Object Name, EnabledScopes",
          expectedOutput:
            "LastSuccessfulBackupTime NumberOfVersions\n------------------------ ----------------\n27/12/2026 23:00:04                   7\n\nName               EnabledScopes\n----               -------------\nRecycle Bin Feature {CN=Partitions,CN=Configuration,DC=lab,DC=local}",
          explanation: {
            ar: "(1) Get-WBSummary يثبت نسخة ناجحة حديثة وعدد نسخ؛ بلا هذا لا حذف تجريبي. (2) Get-ADOptionalFeature يعرض سلة المحذوفات مفعّلة على نطاق الغابة؛ EnabledScopes فارغة تعني غير مفعّلة وفجوة يجب توثيقها قبل الاعتماد عليها.",
            en: "(1) Get-WBSummary proves a recent successful backup and version count; without this, no test deletion. (2) Get-ADOptionalFeature shows Recycle Bin enabled forest-wide; empty EnabledScopes means disabled — a gap to document before relying on it.",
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
            "حذف تجريبي آمن: مستخدم مختبر باسم واضح test-restore-me في OU مختبر، حذف، بحث في كائنات محذوفة بـGet-ADObject -IncludeDeletedObjects، استرداد بـRestore-ADObject، تحقق عضويات وخصائص. كل ذلك معزول وموثق وقابل للرجوع، ولا كائنات حقيقية أبدًا.",
            "تقرير استرداد جيد صفحة واحدة: نطاق ونسخة وتواريخ، خطوات منفذة بأدلة، أزمنة مقاسة، فجوات كغياب عزل نسخة أو DSRM غير مختبر، إصلاحات بمالك وتاريخ. تقرير يخفي فشلًا تمرينًا أخطر من فشل نفسه لأنه يصنع ثقة زائفة.",
          ],
          en: [
            "Safe test deletion: a lab user clearly named test-restore-me in the lab OU, delete, search deleted objects with Get-ADObject -IncludeDeletedObjects, restore with Restore-ADObject, verify memberships and attributes. All isolated, documented, reversible — never real objects.",
            "A good recovery report is one page: scope, backup, dates, executed steps with evidence, measured times, gaps like no isolated copy or untested DSRM, fixes with owner and date. A report hiding a drill failure is more dangerous than the failure because it manufactures false confidence.",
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
                "قبل حذف تجريبي",
                "نسخة ناجحة حديثة وسلة محذوفات متحقق منها",
              ],
              cellsEn: [
                "Before test deletion",
                "Recent successful backup and verified Recycle Bin",
              ],
            },
            {
              cellsAr: ["استرداد ملف", "مجلد بديل وزمن مقاس ومقارنة محتوى"],
              cellsEn: [
                "File restore",
                "Alternate folder, measured time, content comparison",
              ],
            },
            {
              cellsAr: ["فجوة مكتشفة", "إصلاح بمالك وتاريخ في التقرير"],
              cellsEn: ["Discovered gap", "Fix with owner and date in report"],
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
          ar: "حذف تجريبي قبل إثبات نسخة وسلة محذوفات.",
          en: "Test deletion before proving backup and Recycle Bin.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "تقرير يخفي فشل تمرين ويصنع ثقة زائفة.",
          en: "Report hiding drill failure, manufacturing false confidence.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "RTO مقدر في اجتماع بلا قياس استرداد فعلي.",
          en: "RTO estimated in a meeting with no actual restore measurement.",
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
          ar: "ابحث عن كائن مختبر محذوف تجريبيًا واعرضه قبل استرداده.",
          en: "Find a test-deleted lab object and display it before restoring.",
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
          code: "Get-ADObject -Filter \"Name -like '*test-restore*'\" -IncludeDeletedObjects | Select-Object Name, Deleted, DistinguishedName",
          explanation: {
            ar: "Deleted=True وموضع Deleted Objects يؤكدان قابلية استرداد سلة؛ غيابه يعني لا تعتمد عليها.",
            en: "Deleted=True in Deleted Objects confirms Recycle Bin recoverability; absence means do not rely on it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "قارن ملفًا مستردًا بأصله بتجزئة لإثبات سلامة محتوى.",
          en: "Compare a restored file to its original by hash to prove content integrity.",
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
          code: "Get-FileHash C:\\Lab\\report.txt, C:\\Lab\\RestoreTest\\report.txt | Select-Object Path, Hash",
          explanation: {
            ar: "تطابق التجزئة دليل محتوى لا مجرد وجود ملف بنفس الاسم والحجم.",
            en: "Matching hashes prove content, not merely a same-name same-size file.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أخذ نسخة حالة نظام مختبر والتحقق من نجاحها",
      "فهم سلة محذوفات AD واسترداد كائن تجريبي",
      "كتابة تقرير استرداد بفجوات وإصلاحات مجدولة",
    ],
    takeawaysEn: [
      "Take a lab System State backup and verify success",
      "Understand AD Recycle Bin and restore a test object",
      "Write a recovery report with gaps and scheduled fixes",
    ],
    glossary: [
      {
        term: "AD Recycle Bin",
        definition: {
          ar: "سلة محذوفات AD تحفظ كائنات محذوفة بخصائصها فترة.",
          en: "Preserves deleted AD objects with attributes for a period.",
        },
      },
      {
        term: "Restore Drill",
        definition: {
          ar: "تمرين استرداد فعلي مقاس الزمن والفجوات.",
          en: "An actual restore exercise measuring time and gaps.",
        },
      },
      {
        term: "DSRM Password",
        definition: {
          ar: "كلمة مرور وضع استرداد متحكم مجال محفوظة بأمان.",
          en: "DC restore-mode password stored safely.",
        },
      },
      {
        term: "Gap",
        definition: {
          ar: "فجوة مكتشفة بإصلاح ومالك وتاريخ.",
          en: "A discovered gap with fix, owner, and date.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-WBSummary | Select-Object LastSuccessfulBackupTime, NumberOfVersions\nGet-ADOptionalFeature -Filter \"Name -eq 'Recycle Bin Feature'\" | Select-Object Name, EnabledScopes",
    quiz: [
      {
        questionAr: "قبل حذف AD تجريبي؟",
        questionEn: "Before test AD deletion?",
        optionsAr: [
          "حذف فوري",
          "إطفاء نسخ",
          "إثبات نسخة حديثة وسلة محذوفات",
          "حذف OU كاملة",
        ],
        optionsEn: [
          "Delete immediately",
          "Disable backup",
          "Prove recent backup and Recycle Bin",
          "Delete whole OU",
        ],
        answer: 2,
        explanationAr: "شبكة أمان قبل قفز.",
        explanationEn: "Safety net before jumping.",
      },
      {
        questionAr: "RTO صادق يأتي من؟",
        questionEn: "Honest RTO comes from?",
        optionsAr: [
          "تقدير اجتماع",
          "أمنية إدارة",
          "سرعة قرص نظرية",
          "زمن استرداد مقاس فعليًا",
        ],
        optionsEn: [
          "Meeting estimate",
          "Management wish",
          "Theoretical disk speed",
          "Actually measured restore time",
        ],
        answer: 3,
        explanationAr: "قياس لا تخمين.",
        explanationEn: "Measurement, not guessing.",
      },
      {
        questionAr: "تقرير يخفي فشل تمرين؟",
        questionEn: "Report hiding drill failure?",
        optionsAr: [
          "يصنع ثقة زائفة أخطر من الفشل",
          "احترافي",
          "يحمي الفريق",
          "مطلوب",
        ],
        optionsEn: [
          "Manufactures false confidence worse than failure",
          "Professional",
          "Protects team",
          "Required",
        ],
        answer: 0,
        explanationAr: "فجوة موثقة قابلة إصلاح.",
        explanationEn: "Documented gap is fixable.",
      },
      {
        questionAr: "سلة محذوفات AD غير مفعّلة تعني؟",
        questionEn: "AD Recycle Bin disabled means?",
        optionsAr: [
          "لا حذف ممكن",
          "استرداد حذف أصعب وفجوة توثق وتخطط",
          "نسخ تلقائي",
          "تشفير",
        ],
        optionsEn: [
          "No deletion possible",
          "Deletion recovery harder; document and plan the gap",
          "Auto backup",
          "Encryption",
        ],
        answer: 1,
        explanationAr: "لا تعتمد على غائب.",
        explanationEn: "Do not rely on the absent.",
      },
    ],
  },
  {
    slug: "capstone-windows-ad-hardening-project",
    titleAr: "مشروع ختامي: تحصين Windows وAD كامل بسلم تقييم 100 نقطة",
    titleEn:
      "Capstone: complete Windows and AD hardening with a 100-point rubric",
    summaryAr:
      "مشروعك الجامع في مختبر معزول: بناء وتحصين ومراقبة واسترداد وتقرير احترافي، بسلم تقييم 100 نقطة وحدود صدق ترخيص وعتاد، وشهادة إتمام مسار تحضيري.",
    summaryEn:
      "Your integrative project in an isolated lab: build, harden, monitor, recover, and report professionally, with a 100-point rubric, honest licensing/hardware limits, and a preparatory-track completion certificate.",
    duration: "95 دقيقة",
    source: "https://learn.microsoft.com/en-us/windows/security/",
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
      "تنفيذ مشروع تحصين متكامل في مختبر معزول موثق",
      "دمج هوية وسياسة وجدار وDefender وتدقيق ونسخ",
      "إثبات كل بند بدليل أمر قبل/بعد واختبار أثر",
      "كتابة تقرير احترافي بمخاطر متبقية وخطة تحسين",
      "تقييم ذاتي بسلم 100 نقطة بصدق حدود",
    ],
    objectivesEn: [
      "Execute an integrated hardening project in a documented isolated lab",
      "Integrate identity, policy, firewall, Defender, auditing, backup",
      "Prove each item with before/after command evidence and impact test",
      "Write a professional report with residual risks and improvement plan",
      "Self-assess with a 100-point rubric and honest limits",
    ],
    explanationAr: [
      "المشروع الختامي يجمع الكورس كله في مختبرك المعزول: غابة lab.local بمتحكم وعميل، OUs ومجموعات دورية وأقل صلاحية، GPO قفل وتدقيق وتسجيل PowerShell، Defender وASR تدقيق ثم حظر مختار، جدار مقصور، بروتوكولات قديمة معطلة أو موثقة، Sysmon أو أحداث أصلية بصيد واحد، نسخة حالة نظام واسترداد مجرب، وتقرير نهائي.",
      "سلم التقييم 100 نقطة: بناء وعزل وترخيص صادق 15، هوية وأقل صلاحية وطبقات 20، سياسات وجدار وDefender/ASR 20، تدقيق ومراقبة وصيد موثق 20، نسخ واسترداد مجرب 15، تقرير ومخاطر متبقية وخطة تحسين 10. بوابة وحدة 60% ووسام إتقان 85% بحسب نظام المنصة؛ نقطة بلا دليل أمر أو اختبار أثر لا تُحتسب كاملة.",
      "حدود صدق إلزامية في تقريرك: إصدارات تقييمية ومددها، عتاد لا يدعم Credential Guard أو TPM، بنود لم تُنفذ وسببها، ومخاطر متبقية كNTLM لتطبيق قديم أو نسخة بلا عزل. مشروع يدّعي كمالًا بلا حدود أقل احترافًا من مشروع ناقص موثق الفجوات وخطة إغلاقها. شهادة سند إتمام مسار تحضيري لا تحل محل شهادات Microsoft الرسمية ومتطلباتها من جهتها.",
    ],
    explanationEn: [
      "The capstone integrates the whole course in your isolated lab: lab.local forest with DC and client, OUs and role groups with least privilege, lock/audit/PowerShell-logging GPOs, Defender and ASR audit then selected block, scoped firewall, legacy protocols disabled or documented, Sysmon or native events with one hunt, System State backup with tested restore, and a final report.",
      "Rubric 100 points: build, isolation, honest licensing 15; identity, least privilege, tiering 20; policy, firewall, Defender/ASR 20; auditing, monitoring, documented hunt 20; backup and tested restore 15; report, residual risks, improvement plan 10. Unit gate 60% and mastery badge 85% per platform rules; a point without command evidence or impact test does not count in full.",
      "Mandatory honesty limits in your report: evaluation editions and durations, hardware lacking Credential Guard or TPM, unimplemented items and reasons, residual risks like NTLM for a legacy app or non-isolated backup. A project claiming perfection without limits is less professional than an incomplete one with documented gaps and closure plan. A Sanad certificate is preparatory-track completion, not a substitute for official Microsoft certifications and their issuer requirements.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: ابدأ مشروعك بجرد قبول واحد يثبت مختبرك جاهزًا: مجال ومتحكم وعميل ونسخة وDefender، قبل أي تحصين ختامي.",
            "(1) Get-ADDomain يثبت مجال lab.local ومستواه ومتحكمه الأساسي. (2) Get-WBSummary يثبت نسخة حديثة قبل تجارب ختامية. (3) Get-MpComputerStatus يثبت حماية فورية وعبث مفعّلتين. ثلاث حقائق قبول تفتح مشروعًا؛ غياب أي منها إصلاح قبل تحصين لا بعده.",
          ],
          en: [
            "Easy scenario first: start your project with one acceptance inventory proving your lab ready: domain, DC, client, backup, and Defender, before final hardening.",
            "(1) Get-ADDomain proves lab.local, its level, and PDC emulator. (2) Get-WBSummary proves a recent backup before capstone experiments. (3) Get-MpComputerStatus proves real-time and tamper protection on. Three acceptance facts open a project; any missing is a fix before hardening, not after.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-ADDomain | Select-Object DNSRoot, DomainMode, PDCEmulator\nGet-WBSummary | Select-Object LastSuccessfulBackupTime\nGet-MpComputerStatus | Select-Object RealTimeProtectionEnabled, IsTamperProtected",
          expectedOutput:
            "DNSRoot   DomainMode        PDCEmulator\n-------   ----------        -----------\nlab.local Windows2016Domain DC01.lab.local\n\nLastSuccessfulBackupTime\n------------------------\n27/12/2026 23:00:04\n\nRealTimeProtectionEnabled IsTamperProtected\n------------------------- -----------------\n                     True              True",
          explanation: {
            ar: "(1) Get-ADDomain يثبت مجال lab.local ومستواه ومتحكمه الأساسي. (2) Get-WBSummary يثبت نسخة حديثة قبل تجارب ختامية. (3) Get-MpComputerStatus يثبت حماية فورية وعبث مفعّلتين. ثلاث حقائق قبول تفتح مشروعًا؛ غياب أي منها إصلاح قبل تحصين لا بعده.",
            en: "(1) Get-ADDomain proves lab.local, its level, and PDC emulator. (2) Get-WBSummary proves a recent backup before capstone experiments. (3) Get-MpComputerStatus proves real-time and tamper protection on. Three acceptance facts open a project; any missing is a fix before hardening, not after.",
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
            "تقرير ختامي احترافي: ملخص تنفيذي، نطاق وعزل وترخيص، معمارية مختبر، جدول بنود قبل/بعد بأدلة، صيد موثق بقرار وحدود ثقة، استرداد مجرب بأزمنة، مخاطر متبقية مرتبة، خطة تحسين 30/60/90 يومًا، وملحق أوامر قابلة إعادة تنفيذ. قارئ لم يحضر يجب أن يستطيع إعادة بناء حكمك من التقرير وحده.",
            "عرض مشروعك كمحفظة مهنية: لقطات شاشة منزوعة أسرار، مخطط شبكة مختبر، جدول سلم تقييم ذاتي صادق، وروابط وثائق Microsoft الرسمية. لا كلمات مرور ولا مفاتيح استرداد ولا عناوين شبكة حقيقية في أي ملحق منشور.",
          ],
          en: [
            "Professional final report: executive summary, scope/isolation/licensing, lab architecture, before/after item table with evidence, documented hunt with decision and confidence limits, tested restore with times, ranked residual risks, 30/60/90-day improvement plan, and a re-runnable command appendix. A reader who was not present must rebuild your judgement from the report alone.",
            "Presenting as a professional portfolio: secret-free screenshots, lab network diagram, honest self-rubric table, and official Microsoft documentation links. No passwords, recovery keys, or real network addresses in any published appendix.",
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
                "بناء وعزل وترخيص",
                "15 نقطة بدليل شبكة وإصدار ومدة تقييم",
              ],
              cellsEn: [
                "Build/isolation/licensing",
                "15 points with network, edition, evaluation-duration evidence",
              ],
            },
            {
              cellsAr: [
                "هوية وسياسة وحماية",
                "40 نقطة بأدلة قبل/بعد واختبار أثر",
              ],
              cellsEn: [
                "Identity/policy/protection",
                "40 points with before/after evidence and impact tests",
              ],
            },
            {
              cellsAr: [
                "مراقبة واسترداد وتقرير",
                "45 نقطة بصيد موثق واسترداد مجرب ومخاطر متبقية",
              ],
              cellsEn: [
                "Monitoring/recovery/report",
                "45 points with documented hunt, tested restore, residual risks",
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
          ar: "مشروع بلا أدلة أوامر واختبار أثر يدّعي بنودًا كاملة.",
          en: "Project claiming full items with no command evidence or impact test.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "أسرار أو مفاتيح استرداد في تقرير أو لقطات منشورة.",
          en: "Secrets or recovery keys in a published report or screenshots.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "ادعاء كمال بلا حدود ترخيص وعتاد ومخاطر متبقية.",
          en: "Claiming perfection with no licensing/hardware limits or residual risks.",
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
          ar: "املأ سلم تقييمك الذاتي بجدول نقاط ودليل لكل بند قبل تسليم مشروعك.",
          en: "Fill your self-rubric table with points and evidence per item before submitting.",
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
          code: "# Create capstone-rubric.md with columns: Item | Max | Awarded | Evidence command/output | Impact test\n# Total must sum to 100 max; awarded points require evidence",
          explanation: {
            ar: "نقطة بلا دليل تُخفض ذاتيًا بصدق؛ سلم صادق 78 خير من 100 مدعاة.",
            en: "A point without evidence is honestly self-deducted; an honest 78 beats a claimed 100.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "اكتب فقرة مخاطر متبقية وخطة 30/60/90 لمشروعك بثلاثة بنود قابلة قياس.",
          en: "Write residual-risks and 30/60/90 plan paragraph for your project with three measurable items.",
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
          code: "# Example structure: Risk | Impact | Mitigation now | Next step | Owner | Date\n# Items: NTLM legacy app, non-isolated backup, ASR audit-to-block",
          explanation: {
            ar: "كل خطر بمالك وتاريخ وقياس إغلاق، لا قائمة أمنيات عامة.",
            en: "Each risk with owner, date, and closure measure, not a generic wish list.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تنفيذ مشروع تحصين متكامل في مختبر معزول موثق",
      "إثبات كل بند بدليل أمر قبل/بعد واختبار أثر",
      "تقييم ذاتي بسلم 100 نقطة بصدق حدود",
    ],
    takeawaysEn: [
      "Execute an integrated hardening project in a documented isolated lab",
      "Prove each item with before/after command evidence and impact test",
      "Self-assess with a 100-point rubric and honest limits",
    ],
    glossary: [
      {
        term: "Rubric",
        definition: {
          ar: "سلم تقييم بنقاط ومعايير دليل لكل بند.",
          en: "A scoring rubric with points and evidence criteria per item.",
        },
      },
      {
        term: "Residual Risk",
        definition: {
          ar: "خطر متبقٍ بعد ضوابط مطبقة يحتاج خطة ومالكًا.",
          en: "Risk remaining after controls, needing plan and owner.",
        },
      },
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي جامع يدمج مهارات الكورس كلها.",
          en: "Integrative final project combining all course skills.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "محفظة أعمال منزوعة أسرار تعرض مهارة بدليل.",
          en: "Secret-free work portfolio showing skill with evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-ADDomain | Select-Object DNSRoot, DomainMode, PDCEmulator\nGet-WBSummary | Select-Object LastSuccessfulBackupTime\nGet-MpComputerStatus | Select-Object RealTimeProtectionEnabled, IsTamperProtected",
    quiz: [
      {
        questionAr: "نقطة سلم بلا دليل أمر أو اختبار أثر؟",
        questionEn: "Rubric point with no command evidence or impact test?",
        optionsAr: ["كاملة بالنية", "مضاعفة", "سرية", "لا تُحتسب كاملة بصدق"],
        optionsEn: [
          "Full by intent",
          "Doubled",
          "Secret",
          "Not counted in full honestly",
        ],
        answer: 3,
        explanationAr: "الدليل شرط النقطة.",
        explanationEn: "Evidence conditions the point.",
      },
      {
        questionAr: "تقرير ختامي احترافي يجب أن يذكر؟",
        questionEn: "Professional final report must state?",
        optionsAr: [
          "حدود ترخيص وعتاد ومخاطر متبقية وخطة إصلاح",
          "كمالًا بلا فجوات",
          "كلمات مرور مختبر",
          "مفاتيح استرداد",
        ],
        optionsEn: [
          "Licensing/hardware limits, residual risks, fix plan",
          "Perfection with no gaps",
          "Lab passwords",
          "Recovery keys",
        ],
        answer: 0,
        explanationAr: "صدق حدود احتراف.",
        explanationEn: "Honest limits are professionalism.",
      },
      {
        questionAr: "شهادة سند لهذا المسار؟",
        questionEn: "Sanad certificate for this track?",
        optionsAr: [
          "بديل رسمي كامل",
          "إتمام تحضيري لا يحل محل شهادة Microsoft رسمية",
          "ترخيص Windows",
          "ضمان وظيفة",
        ],
        optionsEn: [
          "Full official substitute",
          "Preparatory completion, not official Microsoft certification substitute",
          "Windows license",
          "Job guarantee",
        ],
        answer: 1,
        explanationAr: "متطلبات رسمية من جهتها المانحة.",
        explanationEn: "Official requirements from their issuer.",
      },
      {
        questionAr: "أقوى ختام مشروع؟",
        questionEn: "Strongest project ending?",
        optionsAr: [
          "لقطات جميلة بلا أدلة",
          "قائمة أوامر بلا نتائج",
          "قارئ غائب يعيد بناء حكمك من تقريرك وأدلتك",
          "ادعاء بلا حدود",
        ],
        optionsEn: [
          "Pretty screenshots, no evidence",
          "Command list, no results",
          "Absent reader rebuilds your judgement from report and evidence",
          "Claim without limits",
        ],
        answer: 2,
        explanationAr: "تقرير قابل إعادة بناء.",
        explanationEn: "A reconstructable report.",
      },
    ],
  },
];
