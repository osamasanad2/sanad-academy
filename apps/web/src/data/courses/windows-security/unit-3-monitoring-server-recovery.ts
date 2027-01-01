import type { CourseLesson } from "@/data/course-types";

export const windowsUnit3Lessons: CourseLesson[] = [
  {
    slug: "audit-policy-event-forwarding",
    titleAr:
      "سياسة التدقيق المتقدمة وإعادة توجيه الأحداث (Audit Policy & Event Forwarding)",
    titleEn: "Advanced audit policy and Windows Event Forwarding",
    summaryAr:
      "ما الذي يُسجل أصلًا قرارك: فئات تدقيق متقدمة، أحداث عملية ووصول وسياسة، وإعادة توجيه أحداث Windows (WEF) إلى مجمّع مركزي بلا وكيل ثقيل.",
    summaryEn:
      "What gets recorded is your decision: advanced audit subcategories, process/object/policy events, and Windows Event Forwarding (WEF) to a central collector without a heavy agent.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/advanced-security-auditing-faq",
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
      "قراءة سياسة التدقيق الحالية بـauditpol وتفسيرها",
      "اختيار فئات فرعية عالية القيمة بلا إغراق السجل",
      "ربط كل فئة بأحداثها وسؤال كشف تجيب عنه",
      "شرح WEF مصدرًا ومجمّعًا واشتراكًا وWinRM",
      "قياس حجم أحداث يومي قبل تعميم سياسة",
    ],
    objectivesEn: [
      "Read current audit policy with auditpol and interpret it",
      "Choose high-value subcategories without flooding the log",
      "Map each subcategory to its events and detection question",
      "Explain WEF source, collector, subscription, and WinRM",
      "Measure daily event volume before broad rollout",
    ],
    explanationAr: [
      "سياسة التدقيق المتقدمة تقسم التدقيق لفئات فرعية دقيقة: دخول/خروج، وصول كائنات، استخدام صلاحيات، تتبع تفصيلي كإنشاء عملية 4688، تغيير سياسة، إدارة حسابات. كل فئة نجاحًا وفشلًا أو كليهما. تفعيل كل شيء يغرق السجل ويدوّره في ساعات فيضيع المهم؛ تفعيل لا شيء عمى. الحرفة اختيار ما يجيب أسئلة كشف حقيقية بحجم محتمل.",
      "أحداث ذهبية بعد تفعيلها: 4688 إنشاء عملية بسطر أوامر إن فُعّل تضمينه، 4720 حساب جديد و4728/4732/4756 عضوية مجموعة مميزة، 4719 تغيير سياسة تدقيق، 4663 وصول ملف مراقب بـSACL. كل حدث بلا مراجعة أو تنبيه مجرد أرشيف؛ القيمة في قاعدة كشف أو بحث صيد دوري.",
      "إعادة توجيه أحداث Windows (WEF) مدمجة: مصادر ترسل أحداثًا مختارة باشتراك (Subscription) إلى مجمّع (Collector) عبر WinRM، بلا وكيل طرف ثالث. مجمّع واحد منظم خير من ألف سجل محلي يدور ويموت مع الجهاز المخترق؛ لكن المجمّع نفسه أصل حساس يحتاج تحصينًا وحجمًا ونسخًا.",
    ],
    explanationEn: [
      "Advanced audit policy splits auditing into precise subcategories: logon/logoff, object access, privilege use, detailed tracking such as process creation 4688, policy change, account management. Each for success, failure, or both. Enabling everything floods and rotates the log in hours, losing what matters; enabling nothing is blindness. Craft is choosing what answers real detection questions at bearable volume.",
      "Golden events once enabled: 4688 process creation with command line if inclusion is on, 4720 new account and 4728/4732/4756 privileged group membership, 4719 audit policy change, 4663 access to a SACL-watched file. An event with no review or alert is mere archive; value lies in a detection rule or periodic hunt.",
      "Windows Event Forwarding (WEF) is built in: sources send selected events by subscription to a collector over WinRM, no third-party agent. One organized collector beats a thousand local logs rotating and dying with the compromised machine; but the collector itself is a sensitive asset needing hardening, capacity, and backup.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: هل تدقيق إنشاء العمليات مفعّل على مختبرك أصلًا؟ اسأل auditpol قراءة فقط قبل افتراض وجود 4688.",
            "(1) auditpol /get يسأل عن فئة إنشاء العملية؛ Success يعني 4688 يُسجل. (2) فئة إدارة الحسابات تعرض إعداداتها الفرعية. إن رأيت No Auditing فالحدث غائب مهما بحثت — السياسة قبل البحث دائمًا.",
          ],
          en: [
            "Easy scenario first: is process-creation auditing even enabled on your lab? Ask auditpol read-only before assuming 4688 exists.",
            "(1) auditpol /get asks the Process Creation subcategory; Success means 4688 records. (2) Account Management shows its subcategories. No Auditing means the event is absent however you search — policy before search, always.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            'auditpol /get /subcategory:"Process Creation"\nauditpol /get /category:"Account Management"',
          expectedOutput:
            "System audit policy\nCategory/Subcategory                      Setting\nDetailed Tracking\n  Process Creation                        Success\n\nSystem audit policy\nCategory/Subcategory                      Setting\nAccount Management\n  User Account Management                 Success and Failure\n  Security Group Management               Success",
          explanation: {
            ar: "(1) auditpol /get يسأل عن فئة إنشاء العملية؛ Success يعني 4688 يُسجل. (2) فئة إدارة الحسابات تعرض إعداداتها الفرعية. إن رأيت No Auditing فالحدث غائب مهما بحثت — السياسة قبل البحث دائمًا.",
            en: "(1) auditpol /get asks the Process Creation subcategory; Success means 4688 records. (2) Account Management shows its subcategories. No Auditing means the event is absent however you search — policy before search, always.",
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
            "تضمين سطر الأوامر في 4688 قرار خصوصية وحجم: يكشف أسرارًا قد تمرر كوسائط، لكنه قلب كشف PowerShell وLOLBins. في بيئات منظمة يُفعَّل مع حوكمة وصول للسجلات واحتفاظ محدد، لا يُترك بلا قرار.",
            "اشتراك WEF جيد يصفّي عند المصدر بمعرفات وقنوات محددة، ويستخدم حساب خدمة شبكة مقيدًا وHTTPS أو توقيعًا بحسب التصميم، ويراقب صمت المصادر: جهاز توقف عن الإرسال إشارة بذاتها. حجم المجمّع يُحسب من قياس تجريبي لا تخمين.",
          ],
          en: [
            "Including command line in 4688 is a privacy and volume decision: it may reveal secrets passed as arguments, but it is core to PowerShell and LOLBin detection. In governed environments it is enabled with log-access governance and defined retention, not left undecided.",
            "A good WEF subscription filters at source by IDs and channels, uses a constrained network service account and HTTPS or signing by design, and monitors source silence: a machine that stops sending is itself a signal. Collector capacity is calculated from pilot measurement, not guessing.",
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
                "كشف عمليات مشبوهة",
                "تدقيق إنشاء عملية + سطر أوامر + قاعدة تنبيه",
              ],
              cellsEn: [
                "Detect suspicious processes",
                "Process-creation audit + command line + alert rule",
              ],
            },
            {
              cellsAr: [
                "مراقبة حسابات مميزة",
                "إدارة حسابات/مجموعات نجاحًا وفشلًا وتنبيه فوري",
              ],
              cellsEn: [
                "Watch privileged accounts",
                "Account/group management success+failure, immediate alert",
              ],
            },
            {
              cellsAr: ["سجلات أجهزة كثيرة", "WEF باشتراك مصفى إلى مجمّع محصن"],
              cellsEn: [
                "Many machines' logs",
                "WEF filtered subscription to hardened collector",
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
          ar: "تفعيل كل الفئات فتدور السجلات وتضيع الأحداث المهمة.",
          en: "Enabling every subcategory so logs rotate and key events vanish.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "جمع أحداث بلا تنبيه أو صيد أو احتفاظ محدد.",
          en: "Collecting events with no alert, hunt, or retention defined.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "مجمّع WEF بلا تحصين يصبح خريطة ذهبية للمهاجم.",
          en: "An unhardened WEF collector becomes a golden map for attackers.",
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
          ar: "اعرض كل سياسة تدقيق مختبرك واحفظها ملفًا للمقارنة لاحقًا.",
          en: "Show your lab's full audit policy and save it for later comparison.",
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
          code: 'auditpol /get /category:* | Out-File "$env:USERPROFILE\\auditpol-baseline.txt"\nGet-Content "$env:USERPROFILE\\auditpol-baseline.txt" -TotalCount 8',
          explanation: {
            ar: "خط أساس محفوظ يجعل تغيير سياسة لاحقًا قابلًا للاكتشاف والمقارنة.",
            en: "A saved baseline makes later policy change detectable and comparable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "عدّ أحداث 4688 آخر ساعة في مختبرك لتقدير الحجم.",
          en: "Count 4688 events in the last hour on your lab to estimate volume.",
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
          code: "(Get-WinEvent -FilterHashtable @{LogName='Security'; Id=4688; StartTime=(Get-Date).AddHours(-1)} -ErrorAction SilentlyContinue).Count",
          explanation: {
            ar: "اضرب بساعات وأجهزة وحجم حدث لتقدير مجمّع واقعي قبل الشراء أو التعميم.",
            en: "Multiply by hours, machines, and event size for a realistic collector estimate before buying or rolling out.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قراءة سياسة التدقيق الحالية بـauditpol وتفسيرها",
      "ربط كل فئة بأحداثها وسؤال كشف تجيب عنه",
      "قياس حجم أحداث يومي قبل تعميم سياسة",
    ],
    takeawaysEn: [
      "Read current audit policy with auditpol and interpret it",
      "Map each subcategory to its events and detection question",
      "Measure daily event volume before broad rollout",
    ],
    glossary: [
      {
        term: "Audit Subcategory",
        definition: {
          ar: "فئة تدقيق فرعية دقيقة كإنشاء عملية أو إدارة حسابات.",
          en: "A precise audit subcategory like process creation.",
        },
      },
      {
        term: "WEF",
        definition: {
          ar: "إعادة توجيه أحداث Windows لمجمّع مركزي باشتراك.",
          en: "Windows Event Forwarding to a central collector by subscription.",
        },
      },
      {
        term: "SACL",
        definition: {
          ar: "قائمة تدقيق على كائن تحدد وصولًا يُسجل.",
          en: "An audit list on an object defining recorded access.",
        },
      },
      {
        term: "Collector",
        definition: {
          ar: "مجمّع مركزي يستقبل أحداث المصادر ويحفظها.",
          en: "Central receiver storing source events.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'auditpol /get /subcategory:"Process Creation"\nauditpol /get /category:"Account Management"',
    quiz: [
      {
        questionAr: "لا أحداث 4688 رغم نشاط الجهاز. أول فحص؟",
        questionEn: "No 4688 despite activity. First check?",
        optionsAr: [
          "سياسة تدقيق إنشاء العملية بـauditpol",
          "حذف السجل",
          "إعادة تثبيت Windows",
          "تغيير الخلفية",
        ],
        optionsEn: [
          "Process-creation audit policy via auditpol",
          "Delete the log",
          "Reinstall Windows",
          "Change wallpaper",
        ],
        answer: 0,
        explanationAr: "لا تسجيل بلا سياسة.",
        explanationEn: "No recording without policy.",
      },
      {
        questionAr: "تفعيل كل فئات التدقيق خطر لأنه؟",
        questionEn: "Enabling all audit subcategories risks?",
        optionsAr: [
          "تشفير الجهاز",
          "إغراق السجل ودورانه وضياع المهم",
          "بطء الشبكة فقط",
          "لا خطر",
        ],
        optionsEn: [
          "Encrypting the PC",
          "Flooding/rotating log and losing key events",
          "Only slow network",
          "No risk",
        ],
        answer: 1,
        explanationAr: "اختيار دقيق لا إغراق.",
        explanationEn: "Precise choice, not flood.",
      },
      {
        questionAr: "WEF ينقل الأحداث عبر؟",
        questionEn: "WEF transports events via?",
        optionsAr: [
          "بريد إلكتروني",
          "USB",
          "WinRM باشتراك من المصادر لمجمّع",
          "طابعة",
        ],
        optionsEn: [
          "Email",
          "USB",
          "WinRM subscription from sources to collector",
          "Printer",
        ],
        answer: 2,
        explanationAr: "مدمج بلا وكيل ثقيل.",
        explanationEn: "Built in, no heavy agent.",
      },
      {
        questionAr: "جهاز توقف عن إرسال أحداثه للمجمّع؟",
        questionEn: "A machine stops sending events to collector?",
        optionsAr: [
          "طبيعي دائمًا",
          "يُحذف من الجرد فورًا",
          "لا يُلاحظ",
          "إشارة تحقيق بذاتها",
        ],
        optionsEn: [
          "Always normal",
          "Delete from inventory at once",
          "Unnoticeable",
          "An investigation signal itself",
        ],
        answer: 3,
        explanationAr: "الصمت حدث أيضًا.",
        explanationEn: "Silence is also an event.",
      },
    ],
  },
  {
    slug: "sysmon-monitoring-detection-intro",
    titleAr: "مراقبة وكشف Windows بـSysmon: مدخل إلى قياس عن بُعد أعمق",
    titleEn:
      "Windows monitoring and detection with Sysmon: an introduction to deeper telemetry",
    summaryAr:
      "أداة Sysinternals المجانية التي ترى ما لا تراه السجلات الأصلية: إنشاء عملية بأبّ وسطر أوامر وتجزئات، اتصالات شبكة، تحميل DLL، إنشاء ملفات تنفيذية — بتهيئة مدروسة لا إغراق.",
    summaryEn:
      "The free Sysinternals tool seeing what native logs miss: process creation with parent, command line, and hashes, network connections, DLL loads, executable file creation — with thoughtful configuration, not flooding.",
    duration: "90 دقيقة",
    source: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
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
      "شرح ما يضيفه Sysmon فوق أحداث Windows الأصلية",
      "قراءة أحداث Sysmon الأساسية 1 و3 و11 و13",
      "فهم التهيئة XML وقواعد شمول واستبعاد",
      "ربط حدث عملية بأبّها وتجزئتها واتصالها الشبكي",
      "نشر تجريبي مقاس الحجم قبل التعميم",
    ],
    objectivesEn: [
      "Explain what Sysmon adds over native Windows events",
      "Read core Sysmon events 1, 3, 11, and 13",
      "Understand XML config and include/exclude rules",
      "Tie a process event to parent, hash, and network connection",
      "Pilot deployment with measured volume before rollout",
    ],
    explanationAr: [
      "Sysmon خدمة وبرنامج تشغيل من Sysinternals (Microsoft) يسجل قياسًا أمنيًا غنيًا في قناة Microsoft-Windows-Sysmon/Operational: حدث 1 إنشاء عملية بصورة وأبّ وسطر أوامر وتجزئات ملف، 3 اتصال شبكة بعملية ووجهة، 7 تحميل صورة DLL، 11 إنشاء ملف، 12/13 سجل، 22 استعلام DNS. هو عين المدافع التي تجعل سلسلة هجوم قابلة لإعادة البناء.",
      "قوته وخطره التهيئة: ملف XML بقواعد شمول واستبعاد لكل نوع حدث. تهيئة «سجل كل شيء» تغرق قرصًا ومجمّعًا؛ تهيئة مجتمعية ناضجة كنقطة بداية تُضبط على بيئتك وقياس حجمك. تحديث التهيئة عن بُعد وإصداراتها جزء تشغيل لا تفصيل.",
      "Sysmon لا يحظر ولا يعزل؛ يسجل فقط. قيمته تكتمل بقواعد كشف وتنبيه وصيد فوق أحداثه محليًا أو في SIEM. تثبيته بلا مراجعة أرشفة صامتة، ومراجعته بلا تهيئة مضبوطة غرق ضجيج.",
    ],
    explanationEn: [
      "Sysmon is a Sysinternals (Microsoft) service and driver logging rich security telemetry to Microsoft-Windows-Sysmon/Operational: event 1 process creation with image, parent, command line, and file hashes; 3 network connection with process and destination; 7 image/DLL load; 11 file creation; 12/13 registry; 22 DNS query. It is the defender's eye making an attack chain reconstructable.",
      "Its power and danger is configuration: an XML file with include/exclude rules per event type. A 'log everything' config floods disk and collector; a mature community config as a starting point is tuned to your environment and measured volume. Remote config updates and versioning are operations, not detail.",
      "Sysmon does not block or isolate; it only logs. Its value completes with detection rules, alerting, and hunting over its events locally or in a SIEM. Installed without review it is silent archive; reviewed without tuned config it is noise drowning.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: Sysmon مثبّت في مختبرك بتهيئة تجريبية. ما آخر عملية أنشأها متصفحك أو محررك، ومن أبوها؟",
            "(1) مرشح قناة Sysmon ومعرف 1 إنشاء عملية، أحدث ثلاث. (2) استخراج الصورة والأبّ من خصائص الحدث بمواضع مخططه؛ سلسلة Code ثم cmd ثم conhost قصة شرعية مفهومة. سلسلة Office ثم PowerShell ثم اتصال خارجي قصة تحقيق مختلفة تمامًا.",
          ],
          en: [
            "Easy scenario first: Sysmon is installed in your lab with a pilot config. What was the last process your browser or editor created, and who was its parent?",
            "(1) Filter Sysmon channel ID 1 process creation, latest three. (2) Extract image and parent from event properties by schema position; Code to cmd to conhost is an understandable legitimate chain. Office to PowerShell to external connection is a wholly different investigation story.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Sysmon/Operational'; Id=1} -MaxEvents 3 |\n  Select-Object TimeCreated, @{n='Image';e={$_.Properties[4].Value}}, @{n='Parent';e={$_.Properties[20].Value}}",
          expectedOutput:
            "TimeCreated          Image                                      Parent\n-----------          -----                                      ------\n28/12/2026 10:02:14  C:\\Windows\\System32\\conhost.exe          C:\\Windows\\System32\\cmd.exe\n28/12/2026 10:02:13  C:\\Windows\\System32\\cmd.exe              C:\\Program Files\\Microsoft VS Code\\Code.exe",
          explanation: {
            ar: "(1) مرشح قناة Sysmon ومعرف 1 إنشاء عملية، أحدث ثلاث. (2) استخراج الصورة والأبّ من خصائص الحدث بمواضع مخططه؛ سلسلة Code ثم cmd ثم conhost قصة شرعية مفهومة. سلسلة Office ثم PowerShell ثم اتصال خارجي قصة تحقيق مختلفة تمامًا.",
            en: "(1) Filter Sysmon channel ID 1 process creation, latest three. (2) Extract image and parent from event properties by schema position; Code to cmd to conhost is an understandable legitimate chain. Office to PowerShell to external connection is a wholly different investigation story.",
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
            "أسئلة صيد Sysmon كلاسيكية: عملية ابنة لOffice، PowerShell بأبّ غريب، ملف تنفيذي أُنشئ في مجلدات مؤقتة (11) ثم عُمل، اتصال شبكة من عملية نظامية مقلدة (3)، تعديل مفاتيح Run (13). كل سؤال قاعدة كشف قابلة للاختبار بسيناريو مختبر آمن.",
            "تشغيل Sysmon: تثبيت وتهيئة عبر GPO أو إدارة أجهزة، مراقبة خدمته وتوقفها كإشارة عبث، وحجم قناته وسياسة دورانها، وإعادة توجيه أحداثه لمجمّع. مهاجم يعطل Sysmon أولًا إن استطاع؛ صمته يجب أن ينبّه.",
          ],
          en: [
            "Classic Sysmon hunt questions: child process of Office, PowerShell with a strange parent, executable created in temp folders (11) then run, network connection from an impersonated system process (3), Run key modification (13). Each question is a detection rule testable with a safe lab scenario.",
            "Operating Sysmon: install and configure via GPO or device management, monitor its service and stopping as a tamper signal, channel size and rotation, and forward its events to a collector. Attackers disable Sysmon first if they can; its silence must alert.",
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
                "بدء Sysmon في بيئة",
                "تهيئة مجتمعية ناضجة، تجريبي، قياس حجم، ضبط",
              ],
              cellsEn: [
                "Starting Sysmon",
                "Mature community config, pilot, measure volume, tune",
              ],
            },
            {
              cellsAr: [
                "ضجيج أحداث هائل",
                "استبعادات ضيقة موثقة لا إطفاء أنواع كاملة",
              ],
              cellsEn: [
                "Huge event noise",
                "Narrow documented exclusions, not disabling whole types",
              ],
            },
            {
              cellsAr: ["خدمة Sysmon توقفت", "تنبيه وتحقيق عبث محتمل"],
              cellsEn: [
                "Sysmon service stopped",
                "Alert and investigate possible tampering",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: حدث Sysmon واحد يكشف برنامجًا يتصل بالخارج",
          "en": "Hands-on: one Sysmon event revealing a program connecting outward"
        },
        "paragraphs": {
          "ar": [
            "سيسمون (Sysmon) أداة مجانية من مايكروسوفت تسجّل أحداثًا أمنية غنية لا يسجلها ويندوز افتراضيًا: إنشاء العمليات مع سطر أوامرها الكامل، والاتصالات الشبكية لكل برنامج، وتعديلات ملفات حساسة. كل حدث له رقم نوع؛ حدث الاتصال الشبكي رقمه 3، وحدث إنشاء العملية رقمه 1. بهذين الرقمين وحدهما تبني كشفًا محترمًا.",
            "تخيّل محرر نصوص على جهاز موظف يفتح اتصالًا شبكيًا إلى عنوان خارجي غريب؛ محرر النصوص لا يحتاج شبكة أصلًا، فهذا شذوذ يستحق التحقيق. الاستعلام التالي يجلب أحداث النوع 3 من سجل Sysmon ويعرض اسم البرنامج والعنوان المقصود. في مختبرك جرّب فتح متصفح ثم شغّل الاستعلام لترى اتصالاته الشرعية، وقارنها باتصال برنامج لا تتوقعه. القاعدة الذهبية في الكشف: اعرف الطبيعي على أجهزتك أولًا، فالشاذ يبرز وحده."
          ],
          "en": [
            "Sysmon is a free Microsoft tool logging rich security events Windows does not record by default: process creation with full command lines, network connections per program, and sensitive file modifications. Each event has a type number; network connection is type 3 and process creation is type 1. With just these two numbers you build respectable detection.",
            "Imagine a text editor on an employee's machine opening a network connection to a strange external address; a text editor needs no network at all, so this anomaly deserves investigation. The query below fetches type 3 events from the Sysmon log and shows the program name and destination address. In your lab, open a browser then run the query to see its legitimate connections, and compare with a program you do not expect. The golden rule of detection: know the normal on your machines first, and the abnormal stands out by itself."
          ]
        },
        "code": {
          "language": "powershell",
          "snippet": "# جلب أحداث الاتصال الشبكي (النوع 3) من سجل Sysmon\nGet-WinEvent -LogName \"Microsoft-Windows-Sysmon/Operational\" |\n  Where-Object { $_.Id -eq 3 } |\n  Select-Object -First 5 TimeCreated, Message",
          "explanation": {
            "ar": "استعلام واحد يعرض أحدث الاتصالات الشبكية لكل برنامج، فتبرز البرامج التي لا تحتاج شبكة أصلًا.",
            "en": "One query shows the latest network connections per program, exposing programs that need no network at all."
          },
          "expectedOutput": "TimeCreated        Message\n-----------        -------\n2026-12-31 10:15   Network connection detected:\n                   Image: C:\\...\\notepad.exe\n                   DestinationIp: 203.0.113.45  DestinationPort: 4444"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ شائع 1", en: "Common mistake 1" },
        body: {
          ar: "تثبيت Sysmon بلا تهيئة مضبوطة فيغرق السجل ويدور.",
          en: "Installing Sysmon untuned so the log floods and rotates.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "اعتبار Sysmon حماية حظر؛ هو تسجيل فقط.",
          en: "Treating Sysmon as blocking protection; it only logs.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "أحداث بلا إعادة توجيه أو تنبيه أو صيد.",
          en: "Events with no forwarding, alerting, or hunting.",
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
          ar: "اعرض آخر خمسة اتصالات شبكة Sysmon حدث 3 في مختبرك.",
          en: "Show last five Sysmon network connections (event 3) in your lab.",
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
          code: "Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Sysmon/Operational'; Id=3} -MaxEvents 5 | Select-Object TimeCreated, Message",
          explanation: {
            ar: "اقرأ العملية والوجهة والمنفذ؛ وجهة غريبة من عملية مألوفة سؤال صيد.",
            en: "Read process, destination, port; a strange destination from a familiar process is a hunt question.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "تحقق من خدمة Sysmon وتهيئتها الحالية دون تعديل.",
          en: "Check Sysmon service and current config without modifying.",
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
          code: "Get-Service Sysmon* | Select-Object Name, Status, StartType\nsysmon -c",
          explanation: {
            ar: "sysmon -c يعرض التهيئة المحملة؛ وثّق إصدارها قبل أي تحديث مخطط.",
            en: "sysmon -c shows loaded config; document its version before any planned update.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح ما يضيفه Sysmon فوق أحداث Windows الأصلية",
      "فهم التهيئة XML وقواعد شمول واستبعاد",
      "نشر تجريبي مقاس الحجم قبل التعميم",
    ],
    takeawaysEn: [
      "Explain what Sysmon adds over native Windows events",
      "Understand XML config and include/exclude rules",
      "Pilot deployment with measured volume before rollout",
    ],
    glossary: [
      {
        term: "Sysmon",
        definition: {
          ar: "خدمة Sysinternals تسجل قياسًا أمنيًا غنيًا للعمليات والشبكة والملفات.",
          en: "Sysinternals service logging rich process/network/file telemetry.",
        },
      },
      {
        term: "Parent Process",
        definition: {
          ar: "العملية الأم التي أنشأت العملية الحالية.",
          en: "The process that created the current one.",
        },
      },
      {
        term: "Hash",
        definition: {
          ar: "تجزئة ملف بصمة محتواه للتعرف والمقارنة.",
          en: "File fingerprint for identification and comparison.",
        },
      },
      {
        term: "LOLBin",
        definition: {
          ar: "أداة نظام شرعية تُساء وظيفتها دفاعيًا في الكشف.",
          en: "A legitimate system tool abused; a detection focus.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-WinEvent -FilterHashtable @{LogName='Microsoft-Windows-Sysmon/Operational'; Id=1} -MaxEvents 3 |\n  Select-Object TimeCreated, @{n='Image';e={$_.Properties[4].Value}}, @{n='Parent';e={$_.Properties[20].Value}}",
    quiz: [
      {
        questionAr: "Sysmon أساسًا؟",
        questionEn: "Sysmon primarily?",
        optionsAr: [
          "يحظر الفيروسات",
          "يسجل قياسًا أمنيًا غنيًا ولا يحظر",
          "جدار ناري",
          "مدير كلمات مرور",
        ],
        optionsEn: [
          "Blocks viruses",
          "Logs rich security telemetry; does not block",
          "Firewall",
          "Password manager",
        ],
        answer: 1,
        explanationAr: "عين لا يد.",
        explanationEn: "An eye, not a hand.",
      },
      {
        questionAr: "حدث Sysmon 1 يعني؟",
        questionEn: "Sysmon event 1 means?",
        optionsAr: [
          "اتصال شبكة",
          "حذف ملف",
          "إنشاء عملية بأبّ وسطر أوامر وتجزئات",
          "دخول فاشل",
        ],
        optionsEn: [
          "Network connection",
          "File deletion",
          "Process creation with parent, command line, hashes",
          "Failed logon",
        ],
        answer: 2,
        explanationAr: "قلب إعادة بناء السلسلة.",
        explanationEn: "Core of chain reconstruction.",
      },
      {
        questionAr: "Office أنشأ PowerShell اتصل خارجيًا. الحكم؟",
        questionEn: "Office spawned PowerShell that connected out. Judgement?",
        optionsAr: [
          "طبيعي دائمًا",
          "خطأ طابعة",
          "يُتجاهل",
          "سلسلة تحقيق عاجلة بأحداث 1 و3",
        ],
        optionsEn: [
          "Always normal",
          "Printer error",
          "Ignore",
          "Urgent investigation chain via events 1 and 3",
        ],
        answer: 3,
        explanationAr: "أبّ غريب واتصال خارجي.",
        explanationEn: "Strange parent plus external connection.",
      },
      {
        questionAr: "تهيئة Sysmon «كل شيء» خطرها؟",
        questionEn: "Log-everything Sysmon config risk?",
        optionsAr: [
          "إغراق ودوران وضياع المهم",
          "تشفير تلقائي",
          "لا خطر",
          "تسريع الجهاز",
        ],
        optionsEn: [
          "Flooding, rotation, losing key events",
          "Auto-encryption",
          "No risk",
          "Speeds PC",
        ],
        answer: 0,
        explanationAr: "ضبط وقياس قبل تعميم.",
        explanationEn: "Tune and measure before rollout.",
      },
    ],
  },
  {
    slug: "windows-server-administration-roles",
    titleAr: "إدارة Windows Server وأدواره: تثبيت آمن وأدوار وخدمات بلا فوضى",
    titleEn:
      "Windows Server administration and roles: safe installation, roles, and services without chaos",
    summaryAr:
      "إصدارات Windows Server وتراخيصها بصدق، Server Core مقابل سطح مكتب، أدوار AD DS وDNS وDHCP وملفات، وإدارة عن بُعد آمنة بـServer Manager وPowerShell وWindows Admin Center.",
    summaryEn:
      "Windows Server editions and licensing honestly, Server Core vs Desktop Experience, AD DS/DNS/DHCP/file roles, and secure remote administration with Server Manager, PowerShell, and Windows Admin Center.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/get-started/windows-server-release-info",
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
      "تمييز إصدارات Server ومتطلبات ترخيصها بصدق",
      "اختيار Server Core أو سطح مكتب بحسب الدور",
      "جرد أدوار وميزات خادم مختبر بـPowerShell",
      "إدارة عن بُعد آمنة بأقل تعرض وواجهة",
      "فصل أدوار حساسة عن أدوار عامة على خوادم مختلفة",
    ],
    objectivesEn: [
      "Distinguish Server editions and licensing honestly",
      "Choose Server Core or Desktop Experience by role",
      "Inventory lab server roles and features with PowerShell",
      "Secure remote administration with least exposure",
      "Separate sensitive roles from general roles on different servers",
    ],
    explanationAr: [
      "Windows Server نظام خوادم بإصدارات Standard وDatacenter وEssentials لصغير الأعمال، وترخيص غالبًا بعدد الأنوية (Cores) وتراخيص وصول عميل (CAL) بحسب الإصدار والاستخدام، ونسخ تقييمية (Evaluation) مجانية لمدة محدودة للمختبر والتعلم لا للإنتاج. الأرقام والشروط تتغير؛ تحقق من وثائق Microsoft الحالية لنسختك ولا تبنِ ميزانية على ذاكرة درس.",
      "Server Core بلا سطح مكتب كامل: سطح هجوم أصغر، تحديثات وإعادة إقلاع أقل، إدارة بـPowerShell وعن بُعد. سطح المكتب (Desktop Experience) أسهل لبعض الأدوار والتطبيقات القديمة بكلفة تعرض أكبر. الاختيار بحسب الدور وفريق التشغيل لا العادة.",
      "الأدوار (Roles) وظائف الخادم: AD DS وDNS وDHCP وخادم ملفات وIIS وHyper-V. قاعدة فصل: متحكم مجال لا يجمع ملفات عامة وتصفحًا وتطبيقات؛ خادم واحد لكل شيء في مختبر صغير مقبول تعليميًا، وفي إنتاج مخاطرة توفر وأمان. كل دور سطح تحديث ومراقبة ونسخ احتياطي خاص.",
    ],
    explanationEn: [
      "Windows Server comes in Standard, Datacenter, and Essentials for small business, licensed usually by cores plus Client Access Licenses (CALs) depending on edition and use, with free time-limited Evaluation editions for lab and learning, not production. Numbers and terms change; verify current Microsoft docs for your version and never budget from a lesson's memory.",
      "Server Core has no full desktop: smaller attack surface, fewer updates and reboots, managed by PowerShell and remotely. Desktop Experience is easier for some roles and legacy apps at greater exposure cost. Choose by role and operations team, not habit.",
      "Roles are server functions: AD DS, DNS, DHCP, file server, IIS, Hyper-V. Separation rule: a DC does not combine general files, browsing, and apps; one-server-for-everything is acceptable in a small learning lab, an availability and security risk in production. Each role has its own patching, monitoring, and backup surface.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: خادم مختبرك التقييمي، ما إصداره وأدواره المثبتة فعلًا؟ جرد قراءة فقط.",
            "(1) Get-ComputerInfo يعرض الإصدار وكونه تقييميًا ورقم البناء؛ كلمة Evaluation تعني مدة محدودة لا إنتاج. (2) Get-WindowsFeature يصفي الأدوار المثبتة؛ هنا AD وDNS وDHCP وملفات على خادم مختبر واحد تعليميًا. في إنتاج اسأل عن فصل كل دور ومالكه.",
          ],
          en: [
            "Easy scenario first: your evaluation lab server — what edition and roles are actually installed? Read-only inventory.",
            "(1) Get-ComputerInfo shows edition, evaluation status, build; Evaluation means time-limited, not production. (2) Get-WindowsFeature filters installed roles; here AD, DNS, DHCP, files on one teaching lab server. In production ask about separating each role and its owner.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber\nGet-WindowsFeature | Where-Object Installed | Select-Object Name, DisplayName",
          expectedOutput:
            "WindowsProductName                  WindowsVersion OsBuildNumber\n------------------                  -------------- -------------\nWindows Server 2022 Standard Evaluation 21H2        20348\n\nName            DisplayName\n----            -----------\nAD-Domain-Services Active Directory Domain Services\nDNS                DNS Server\nDHCP               DHCP Server\nFS-FileServer      File Server",
          explanation: {
            ar: "(1) Get-ComputerInfo يعرض الإصدار وكونه تقييميًا ورقم البناء؛ كلمة Evaluation تعني مدة محدودة لا إنتاج. (2) Get-WindowsFeature يصفي الأدوار المثبتة؛ هنا AD وDNS وDHCP وملفات على خادم مختبر واحد تعليميًا. في إنتاج اسأل عن فصل كل دور ومالكه.",
            en: "(1) Get-ComputerInfo shows edition, evaluation status, build; Evaluation means time-limited, not production. (2) Get-WindowsFeature filters installed roles; here AD, DNS, DHCP, files on one teaching lab server. In production ask about separating each role and its owner.",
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
            "إدارة عن بُعد: Server Manager وWindows Admin Center وPowerShell Remoting عبر WinRM مقصور على شبكة إدارة وحسابات طبقة مناسبة وHTTPS حيث أمكن. سطح مكتب بعيد RDP لخادم حساس عبر بوابة وMFA لا تعرض إنترنت مباشر أبدًا.",
            "دورة حياة خادم: بناء من صورة ذهبية محصنة، تسمية وOU وسياسات، تحديث مجدول بنافذة واختبار، مراقبة أدوار وخدمات، نسخ احتياطي مجرب استرداد، وإيقاف تشغيل موثق يزيل حسابات وDNS وشهادات. خادم منسي بلا مالك ثغرة مستقبلية مؤكدة.",
          ],
          en: [
            "Remote administration: Server Manager, Windows Admin Center, and PowerShell Remoting over WinRM scoped to a management network, appropriate tier accounts, and HTTPS where possible. RDP to a sensitive server via gateway and MFA, never direct internet exposure.",
            "Server lifecycle: build from a hardened golden image, naming/OU/policy, scheduled patching with window and testing, role/service monitoring, backup with tested restore, and documented decommission removing accounts, DNS, and certificates. A forgotten ownerless server is a certain future vulnerability.",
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
              cellsAr: ["متحكم مجال إنتاج", "خادم مخصص محصن بلا أدوار عامة"],
              cellsEn: [
                "Production DC",
                "Dedicated hardened server, no general roles",
              ],
            },
            {
              cellsAr: ["دور بلا واجهة رسومية", "Server Core بسطح هجوم أصغر"],
              cellsEn: [
                "Role needing no GUI",
                "Server Core, smaller attack surface",
              ],
            },
            {
              cellsAr: ["تعلم ومختبر", "إصدار تقييمي بمدة محدودة معزول"],
              cellsEn: [
                "Learning and lab",
                "Time-limited evaluation edition, isolated",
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
          ar: "تشغيل إنتاج على إصدار تقييمي منتهٍ أو بلا ترخيص.",
          en: "Running production on expired evaluation or unlicensed editions.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "خادم واحد لكل الأدوار الحساسة والعامة في إنتاج.",
          en: "One server for all sensitive and general roles in production.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "RDP خادم معرض للإنترنت مباشرة.",
          en: "Server RDP directly exposed to the internet.",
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
          ar: "اعرض خدمات خادم مختبرك التلقائية المتوقفة واحكم عليها.",
          en: "List your lab server's stopped automatic services and judge them.",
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
          code: "Get-Service | Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' } | Select-Object Name, DisplayName",
          explanation: {
            ar: "خدمة دور متوقفة قد تعني دورًا معطلًا صامتًا؛ راجع سجل System قبل التشغيل.",
            en: "A stopped role service may mean a silently broken role; check System log before starting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "تحقق من حالة تفعيل/تقييم خادم مختبرك ومدته المتبقية إن ظهرت.",
          en: "Check your lab server activation/evaluation state and remaining time if shown.",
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
          code: "slmgr /dli",
          explanation: {
            ar: "المخرجات تعرض قناة الترخيص والحالة؛ وثّق تاريخ انتهاء التقييم في خطة المختبر.",
            en: "Output shows license channel and state; document evaluation expiry in the lab plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تمييز إصدارات Server ومتطلبات ترخيصها بصدق",
      "جرد أدوار وميزات خادم مختبر بـPowerShell",
      "فصل أدوار حساسة عن أدوار عامة على خوادم مختلفة",
    ],
    takeawaysEn: [
      "Distinguish Server editions and licensing honestly",
      "Inventory lab server roles and features with PowerShell",
      "Separate sensitive roles from general roles on different servers",
    ],
    glossary: [
      {
        term: "Server Core",
        definition: {
          ar: "تثبيت خادم بلا سطح مكتب كامل بسطح هجوم أصغر.",
          en: "Server install without full desktop, smaller attack surface.",
        },
      },
      {
        term: "Role",
        definition: {
          ar: "دور خادم كـAD DS أو DNS أو DHCP.",
          en: "A server function like AD DS, DNS, DHCP.",
        },
      },
      {
        term: "CAL",
        definition: {
          ar: "ترخيص وصول عميل لخدمات الخادم بحسب النموذج.",
          en: "Client Access License for server services by model.",
        },
      },
      {
        term: "Evaluation Edition",
        definition: {
          ar: "إصدار تقييمي مجاني بمدة محدودة للمختبر لا الإنتاج.",
          en: "Free time-limited edition for lab, not production.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-ComputerInfo | Select-Object WindowsProductName, WindowsVersion, OsBuildNumber\nGet-WindowsFeature | Where-Object Installed | Select-Object Name, DisplayName",
    quiz: [
      {
        questionAr: "إصدار Evaluation مناسب لـ؟",
        questionEn: "Evaluation edition suits?",
        optionsAr: [
          "إنتاج دائم مجانًا",
          "بديل ترخيص",
          "مختبر وتعلم بمدة محدودة لا إنتاج",
          "خوادم عملاء",
        ],
        optionsEn: [
          "Permanent free production",
          "License substitute",
          "Lab and learning, time-limited, not production",
          "Customer servers",
        ],
        answer: 2,
        explanationAr: "تحقق دائمًا من شروط Microsoft الحالية.",
        explanationEn: "Always verify current Microsoft terms.",
      },
      {
        questionAr: "Server Core ميزته الأمنية؟",
        questionEn: "Server Core security advantage?",
        optionsAr: [
          "لا تحديثات أبدًا",
          "لا كلمات مرور",
          "تشفير تلقائي لكل شيء",
          "سطح هجوم أصغر بلا سطح مكتب كامل",
        ],
        optionsEn: [
          "No updates ever",
          "No passwords",
          "Auto-encrypt everything",
          "Smaller attack surface without full desktop",
        ],
        answer: 3,
        explanationAr: "أقل مكونات أقل تعرض.",
        explanationEn: "Fewer components, less exposure.",
      },
      {
        questionAr: "متحكم مجال يجمع ملفات عامة وتصفحًا؟",
        questionEn: "DC combining general files and browsing?",
        optionsAr: [
          "فصل أدوار: مرفوض في إنتاج",
          "مستحسن توفيرًا",
          "مطلوب",
          "لا أثر",
        ],
        optionsEn: [
          "Role separation: rejected in production",
          "Good saving",
          "Required",
          "No effect",
        ],
        answer: 0,
        explanationAr: "أعلى أصل لا يجمع العامة.",
        explanationEn: "Top asset does not combine general roles.",
      },
      {
        questionAr: "إدارة خادم حساس عن بُعد؟",
        questionEn: "Remote admin of a sensitive server?",
        optionsAr: [
          "RDP إنترنت مباشر",
          "شبكة إدارة وحساب طبقة وبوابة/MFA لـRDP",
          "حساب مشترك للفريق",
          "بلا تسجيل",
        ],
        optionsEn: [
          "Direct internet RDP",
          "Management network, tier account, gateway/MFA for RDP",
          "Shared team account",
          "No logging",
        ],
        answer: 1,
        explanationAr: "أقل تعرض وأقل صلاحية.",
        explanationEn: "Least exposure, least privilege.",
      },
    ],
  },
  {
    slug: "dns-dhcp-security-intro",
    titleAr: "DNS وDHCP على Windows Server: مدخل أمني للخدمتين الصامتتين",
    titleEn:
      "DNS and DHCP on Windows Server: a security introduction to the quiet services",
    summaryAr:
      "DNS قلب اكتشاف AD، وDHCP توزيع عناوين وبوابات: تحديثات ديناميكية آمنة، تجزئة نطاقات، حماية من خوادم مارقة دفاعيًا، ومراقبة تغييرات لا تُرى حتى تنكسر الهوية.",
    summaryEn:
      "DNS as AD discovery's heart and DHCP distributing addresses and gateways: secure dynamic updates, scope design, rogue-server defense, and monitoring changes invisible until identity breaks.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-top",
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
      "شرح دور DNS في اكتشاف متحكمات المجال وخدمات AD",
      "تمييز سجلات A وSRV وCNAME وPTR ووظيفة كل",
      "ضبط تحديث ديناميكي آمن وربط DNS بـAD",
      "تصميم نطاقات DHCP وحجوزات وخيارات بوابة وDNS",
      "مراقبة تغييرات DNS/DHCP وخوادم مارقة دفاعيًا",
    ],
    objectivesEn: [
      "Explain DNS in DC and AD service discovery",
      "Distinguish A, SRV, CNAME, PTR records and roles",
      "Configure secure dynamic updates and AD-integrated DNS",
      "Design DHCP scopes, reservations, gateway/DNS options",
      "Monitor DNS/DHCP changes and rogue servers defensively",
    ],
    explanationAr: [
      "DNS في بيئة AD ليس ترجمة أسماء فقط؛ سجلات SRV تعلن أين متحكمات المجال وKerberos وLDAP، فإذا انكسر DNS انكسر الدخول والسياسات والنسخ برسائل مضللة. DNS مدمج بـAD ينسخ المناطق مع الدليل ويحمي التحديثات الديناميكية الآمنة بحيث يعدّل الجهاز سجله هو لا سجلات غيره.",
      "DHCP يوزع عنوان IP وقناعًا وبوابة وخادم DNS وخيارات أخرى بعقد إيجار (Lease). خادم DHCP مارق أو خيارات خاطئة توجه أجهزة لبوابة أو DNS مهاجم دفاعيًا أو تكسر شبكة كاملة بصمت. تفويض DHCP في AD وحماية المنافذ شبكيًا ومراقبة عقود جديدة دفاعات متكاملة.",
      "تجزئة نطاقات DHCP بحسب شبكات VLAN وأدوار أجهزة، وحجوزات للخوادم والطابعات، واستبعادات للعناوين الثابتة، وتوثيق خيارات كل نطاق. تغيير خيار DNS في نطاق واحد قد يعيد توجيه قسم كامل؛ عامل تغييرات DHCP كتغييرات شبكة حساسة بتذكرة ومراجعة.",
    ],
    explanationEn: [
      "DNS in AD is not mere name translation; SRV records advertise where DCs, Kerberos, and LDAP live, so broken DNS breaks logon, policy, and replication with misleading errors. AD-integrated DNS replicates zones with the directory and secures dynamic updates so a machine updates its own record, not others'.",
      "DHCP distributes IP address, mask, gateway, DNS server, and options by lease. A rogue DHCP server or wrong options can point machines to an attacker gateway or DNS defensively, or silently break a whole network. AD DHCP authorization, network port protections, and new-lease monitoring are complementary defenses.",
      "Scope design by VLANs and device roles, reservations for servers and printers, exclusions for static addresses, documented options per scope. Changing a DNS option in one scope can redirect a whole department; treat DHCP changes as sensitive network changes with ticket and review.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: جهاز مختبر لا يدخل المجال. قبل لوم كلمة المرور، اسأل DNS: أين متحكم المجال؟ وما إعدادات DHCP التي أخذها الجهاز؟",
            "(1) Resolve-DnsName SRV يسأل عن خدمة LDAP لمتحكمات المجال فيعيد DC01 ومنفذ 389؛ غياب الجواب يعني DNS أو تسجيل متحكم مكسور. (2) Get-NetIPConfiguration يعرض عنوان الجهاز وبوابته وخادم DNS من DHCP؛ هنا DNS هو المتحكم 192.168.56.10 كما يجب في مختبر AD.",
          ],
          en: [
            "Easy scenario first: a lab PC cannot log into the domain. Before blaming the password, ask DNS where the DC is and what DHCP settings the PC received.",
            "(1) Resolve-DnsName SRV asks for DC LDAP service, returning DC01 port 389; no answer means DNS or DC registration broken. (2) Get-NetIPConfiguration shows the PC address, gateway, and DNS from DHCP; here DNS is the DC 192.168.56.10 as an AD lab requires.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.lab.local\nGet-NetIPConfiguration | Select-Object InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer",
          expectedOutput:
            "Name                                   Type TTL Section NameTarget        Port\n----                                   ---- --- ------- ----------        ----\n_ldap._tcp.dc._msdcs.lab.local         SRV  600 Answer  DC01.lab.local    389\n\nInterfaceAlias IPv4Address   IPv4DefaultGateway DNSServer\n-------------- -----------   ------------------ ---------\nEthernet       192.168.56.21 192.168.56.1       {192.168.56.10}",
          explanation: {
            ar: "(1) Resolve-DnsName SRV يسأل عن خدمة LDAP لمتحكمات المجال فيعيد DC01 ومنفذ 389؛ غياب الجواب يعني DNS أو تسجيل متحكم مكسور. (2) Get-NetIPConfiguration يعرض عنوان الجهاز وبوابته وخادم DNS من DHCP؛ هنا DNS هو المتحكم 192.168.56.10 كما يجب في مختبر AD.",
            en: "(1) Resolve-DnsName SRV asks for DC LDAP service, returning DC01 port 389; no answer means DNS or DC registration broken. (2) Get-NetIPConfiguration shows the PC address, gateway, and DNS from DHCP; here DNS is the DC 192.168.56.10 as an AD lab requires.",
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
            "حمايات DNS: تحديثات ديناميكية آمنة فقط في مناطق AD، قفل ذاكرة تخزين (Cache Locking)، حدود معدل استجابة ضد تضخيم دفاعيًا، وفصل DNS داخلي عن خارجي بحيث لا تُنشر سجلات داخلية للإنترنت. DNSSEC توقيع مناطق حيث يناسب بتعقيد تشغيل يجب اختباره.",
            "مراقبة: أحداث تغيير منطقة وسجل، عقود DHCP جديدة لأجهزة مجهولة، وخيارات نطاق تغيرت خارج نافذة. نسخ احتياطي لمناطق DNS ونطاقات DHCP جزء استرداد؛ إعادة بناء يدويا تحت ضغط حادثة بطيئة وخطرة.",
          ],
          en: [
            "DNS protections: secure dynamic updates only in AD zones, cache locking, response rate limiting against amplification defensively, and internal/external DNS separation so internal records never publish to the internet. DNSSEC zone signing where suitable, with operational complexity to test.",
            "Monitoring: zone/record change events, new DHCP leases for unknown devices, scope options changed outside windows. Backing up DNS zones and DHCP scopes is part of recovery; manual rebuild under incident pressure is slow and error-prone.",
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
                "جهاز مجال لا يدخل",
                "فحص DNS SRV وخادم DNS من DHCP أولًا",
              ],
              cellsEn: [
                "Domain PC cannot log on",
                "Check DNS SRV and DHCP-provided DNS first",
              ],
            },
            {
              cellsAr: ["تحديثات سجلات أجهزة", "ديناميكية آمنة مدمجة بـAD فقط"],
              cellsEn: [
                "Device record updates",
                "Secure AD-integrated dynamic updates only",
              ],
            },
            {
              cellsAr: ["خيارات نطاق DHCP", "تذكرة ومراجعة ومراقبة تغيير"],
              cellsEn: [
                "DHCP scope options",
                "Ticket, review, change monitoring",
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
          ar: "أجهزة مجال تشير DNS عامًا بدل متحكمات المجال.",
          en: "Domain PCs pointing to public DNS instead of DCs.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "تحديثات ديناميكية غير آمنة تسمح باختطاف سجلات.",
          en: "Non-secure dynamic updates allowing record hijack.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "خادم DHCP تجريبي منسي على شبكة إنتاج.",
          en: "Forgotten test DHCP server on a production network.",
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
          ar: "اعرض نطاقات DHCP على خادم مختبرك وخيارات DNS لكل نطاق.",
          en: "List DHCP scopes on your lab server and DNS options per scope.",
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
          code: "Get-DhcpServerv4Scope | Select-Object ScopeId, Name, StartRange, EndRange, State\nGet-DhcpServerv4OptionValue -ScopeId 192.168.56.0 | Select-Object OptionId, Name, Value",
          explanation: {
            ar: "عدّل ScopeId لشبكة مختبرك؛ خيار DNS يجب أن يشير لمتحكمات مجالك داخليًا.",
            en: "Adapt ScopeId to your lab subnet; the DNS option must point to your DCs internally.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "تحقق من سجل A وPTR لمتحكم مختبرك ذهابًا وإيابًا.",
          en: "Verify A and PTR records for your lab DC forward and reverse.",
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
          code: "Resolve-DnsName DC01.lab.local -Type A\nResolve-DnsName 192.168.56.10 -Type PTR",
          explanation: {
            ar: "تطابق الاتجاهين علامة تسجيل سليم؛ اختلافهما يكسر أدوات تشخيص وخدمات حساسة للاسم.",
            en: "Matching both directions signals healthy registration; mismatch breaks diagnostics and name-sensitive services.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح دور DNS في اكتشاف متحكمات المجال وخدمات AD",
      "ضبط تحديث ديناميكي آمن وربط DNS بـAD",
      "مراقبة تغييرات DNS/DHCP وخوادم مارقة دفاعيًا",
    ],
    takeawaysEn: [
      "Explain DNS in DC and AD service discovery",
      "Configure secure dynamic updates and AD-integrated DNS",
      "Monitor DNS/DHCP changes and rogue servers defensively",
    ],
    glossary: [
      {
        term: "SRV Record",
        definition: {
          ar: "سجل خدمة يعلن خادم خدمة ومنفذها كـLDAP وKerberos.",
          en: "Service record advertising a service host and port.",
        },
      },
      {
        term: "Lease",
        definition: {
          ar: "عقد إيجار عنوان DHCP لمدة محددة.",
          en: "A DHCP address lease for a defined period.",
        },
      },
      {
        term: "Secure Dynamic Update",
        definition: {
          ar: "تحديث DNS ديناميكي مصادق يعدّل سجل صاحبه فقط.",
          en: "Authenticated DNS update modifying only one's own record.",
        },
      },
      {
        term: "Rogue DHCP",
        definition: {
          ar: "خادم DHCP غير مصرح يوزع إعدادات خاطئة أو ضارة دفاعيًا.",
          en: "Unauthorized DHCP distributing wrong or harmful settings.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Resolve-DnsName -Type SRV _ldap._tcp.dc._msdcs.lab.local\nGet-NetIPConfiguration | Select-Object InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer",
    quiz: [
      {
        questionAr: "دخول مجال ينكسر ورسائل غامضة. فحص أول؟",
        questionEn: "Domain logon breaks cryptically. First check?",
        optionsAr: [
          "كلمة المرور فقط",
          "الطابعة",
          "الخلفية",
          "DNS وسجلات SRV وخادم DNS للجهاز",
        ],
        optionsEn: [
          "Password only",
          "Printer",
          "Wallpaper",
          "DNS, SRV records, and PC's DNS server",
        ],
        answer: 3,
        explanationAr: "AD يكتشف نفسه عبر DNS.",
        explanationEn: "AD discovers itself via DNS.",
      },
      {
        questionAr: "تحديث ديناميكي آمن يعني؟",
        questionEn: "Secure dynamic update means?",
        optionsAr: [
          "الجهاز يعدّل سجله هو بمصادقة",
          "أي أحد يعدّل أي سجل",
          "لا سجلات",
          "تشفير كل الشبكة",
        ],
        optionsEn: [
          "Machine updates its own record authenticated",
          "Anyone edits any record",
          "No records",
          "Encrypt whole network",
        ],
        answer: 0,
        explanationAr: "ملكية سجل محمية.",
        explanationEn: "Record ownership protected.",
      },
      {
        questionAr: "خادم DHCP مارق خطر لأنه؟",
        questionEn: "Rogue DHCP is dangerous because?",
        optionsAr: [
          "يبطئ الطباعة",
          "يوزع بوابة/DNS خاطئين أو ضارين",
          "يغير الخلفية",
          "يحذف AD",
        ],
        optionsEn: [
          "Slows printing",
          "Distributes wrong/harmful gateway/DNS",
          "Changes wallpaper",
          "Deletes AD",
        ],
        answer: 1,
        explanationAr: "إعدادات شبكة من مصدر غريب.",
        explanationEn: "Network settings from a stranger.",
      },
      {
        questionAr: "سجل SRV يعلن؟",
        questionEn: "An SRV record advertises?",
        optionsAr: [
          "عنوان بريد فقط",
          "كلمة مرور",
          "خادم خدمة ومنفذها كـLDAP 389",
          "قاعدة جدار",
        ],
        optionsEn: [
          "Mail address only",
          "Password",
          "Service host and port, e.g. LDAP 389",
          "Firewall rule",
        ],
        answer: 2,
        explanationAr: "اكتشاف خدمات AD.",
        explanationEn: "AD service discovery.",
      },
    ],
  },
  {
    slug: "backup-recovery-windows-ad",
    titleAr:
      "النسخ الاحتياطي والاسترداد في Windows وAD: نسخة لا تُسترد ليست نسخة",
    titleEn:
      "Backup and recovery in Windows and AD: a backup that cannot restore is not a backup",
    summaryAr:
      "نسخ نظام وحالة نظام (System State) لمتحكم مجال، استرداد موثوق وغير موثوق بمدخل، نسخ ظلية وBitLocker مفاتيح استرداد، وقاعدة اختبار الاسترداد و3-2-1 ضد الفدية.",
    summaryEn:
      "System and System State backup for a DC, authoritative vs non-authoritative restore intro, shadow copies and BitLocker recovery keys, and tested-restore plus 3-2-1 against ransomware.",
    duration: "90 دقيقة",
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
      "تمييز نسخ ملفات ونظام وحالة نظام لمتحكم مجال",
      "شرح استرداد AD موثوق وغير موثوق ومتى كل منهما",
      "تطبيق قاعدة 3-2-1 ونسخة معزولة عن الفدية",
      "حفظ مفاتيح استرداد BitLocker بصلاحية ضيقة",
      "اختبار استرداد مجدول وقياس زمنه RTO/RPO",
    ],
    objectivesEn: [
      "Distinguish file, system, and DC System State backup",
      "Explain authoritative vs non-authoritative AD restore and when",
      "Apply 3-2-1 and a ransomware-isolated copy",
      "Store BitLocker recovery keys with narrow access",
      "Schedule restore tests and measure RTO/RPO",
    ],
    explanationAr: [
      "نسخ احتياطي ناجح بلا استرداد مجرب ادعاء لا حقيقة. لمتحكم مجال، نسخة حالة النظام (System State) تشمل قاعدة AD والسجل وSYSVOL ومكونات إقلاع؛ نسخ ملفات وحده لا يعيد مجالًا. جدولة نسخ متحكمات منتظمة ونسخة قبل تغييرات مخطط أو ترقية كبرى قاعدة لا استثناء.",
      "استرداد AD: غير موثوق (Non-Authoritative) يعيد متحكمًا ثم ينسخ الأحدث من زملائه — الحالة العادية لفقد متحكم واحد. موثوق (Authoritative) يفرض كائنات مستردة على المجال كله لحذف جماعي كارثي، وهو جراحة خطرة بتخطيط ووثائق Microsoft لاسترداد غابة. استرداد غابة كاملة بعد فدية أو فساد شامل مشروع أيام لا زر.",
      "قاعدة 3-2-1: ثلاث نسخ على وسيطين مختلفين ونسخة خارج الموقع أو معزولة غير قابلة للتعديل (Immutable/Offline) بحيث لا تصلها فدية بصلاحيات مجال مخترقة. حسابات نسخ احتياطي منفصلة بأقل صلاحية وMFA، ومفاتيح BitLocker محفوظة في AD/Entra بقراءة ضيقة مدققة لا في ملف نصي على مكتب.",
    ],
    explanationEn: [
      "A successful backup with no tested restore is a claim, not a fact. For a DC, System State backup includes the AD database, registry, SYSVOL, and boot components; file backup alone does not restore a domain. Regular DC backups and one before schema changes or major upgrades are a rule, not an exception.",
      "AD restore: non-authoritative restores a DC then replicates newest data from peers — the normal case for losing one DC. Authoritative forces restored objects domain-wide after catastrophic mass deletion, dangerous surgery following Microsoft forest-recovery guidance. Full forest recovery after ransomware or total corruption is a days-long project, not a button.",
      "3-2-1 rule: three copies, two media types, one offsite or isolated immutable/offline copy ransomware cannot reach with compromised domain rights. Separate least-privilege backup accounts with MFA, and BitLocker keys escrowed in AD/Entra with narrow audited read — not a text file on a desk.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: متى آخر نسخة حالة نظام لمتحكم مختبرك، وهل نجحت؟ اسأل Windows Server Backup قراءة فقط.",
            "(1) Get-WBSummary يعرض آخر نسخة ناجحة ونتيجتها وعدد النسخ؛ HR=0 نجاح. (2) wbadmin get versions يسرد نسخ هدف E: وما يمكن استرداده ومنه System State. نسخة قديمة أو فاشلة صامتة اكتشاف يجب أن ينبّه قبل الحادثة لا أثناءها.",
          ],
          en: [
            "Easy scenario first: when was your lab DC's last System State backup, and did it succeed? Ask Windows Server Backup read-only.",
            "(1) Get-WBSummary shows last successful backup, result, version count; HR=0 is success. (2) wbadmin get versions lists versions on E: and recoverable items including System State. An old or silently failed backup must alert before the incident, not during it.",
          ],
        },
        code: {
          language: "powershell",
          snippet: "Get-WBSummary\nwbadmin get versions -backupTarget:E:",
          expectedOutput:
            "LastSuccessfulBackupTime : 27/12/2026 23:00:04\nLastBackupResultHR       : 0\nNumberOfVersions         : 7\n\nBackup time: 27/12/2026 23:00\nBackup location: E:\nVersion identifier: 12/27/2026-23:00\nCan recover: Volume(s), File(s), Application(s), System State",
          explanation: {
            ar: "(1) Get-WBSummary يعرض آخر نسخة ناجحة ونتيجتها وعدد النسخ؛ HR=0 نجاح. (2) wbadmin get versions يسرد نسخ هدف E: وما يمكن استرداده ومنه System State. نسخة قديمة أو فاشلة صامتة اكتشاف يجب أن ينبّه قبل الحادثة لا أثناءها.",
            en: "(1) Get-WBSummary shows last successful backup, result, version count; HR=0 is success. (2) wbadmin get versions lists versions on E: and recoverable items including System State. An old or silently failed backup must alert before the incident, not during it.",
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
            "نسخ ظلية (Shadow Copies / Previous Versions) لملفات مشتركة تنقذ حذفًا عرضيًا سريعًا، لكنها على نفس الخادم والحجم غالبًا فلا تحمي من فدية أو فقد خادم. طبقة راحة لا استراتيجية نسخ.",
            "قياس الاسترداد: RPO أقصى بيانات مفقودة مقبولة زمنيًا، RTO أقصى زمن عودة خدمة. اختبار استرداد ربع سنوي على الأقل لملف وخادم وحالة نظام في مختبر معزول، بزمن مقاس وخطوات محدثة؛ خطة لم تُجرب خطة خيالية.",
          ],
          en: [
            "Shadow Copies / Previous Versions on file shares rescue accidental deletion quickly, but usually live on the same server and volume, so they do not protect against ransomware or server loss. A convenience layer, not a backup strategy.",
            "Recovery metrics: RPO is maximum acceptable data loss in time; RTO is maximum service restoration time. At least quarterly restore tests for a file, a server, and System State in an isolated lab, with measured time and updated steps; an untested plan is a fictional plan.",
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
                "فقد متحكم مجال واحد",
                "استرداد غير موثوق ثم نسخ من الزملاء",
              ],
              cellsEn: [
                "Lost one DC",
                "Non-authoritative restore, then replicate from peers",
              ],
            },
            {
              cellsAr: [
                "حذف جماعي كارثي في AD",
                "استرداد موثوق مخطط بوثائق Microsoft",
              ],
              cellsEn: [
                "Catastrophic AD mass deletion",
                "Planned authoritative restore per Microsoft guidance",
              ],
            },
            {
              cellsAr: [
                "فدية بصلاحيات مجال",
                "نسخة معزولة/غير قابلة تعديل وحساب نسخ منفصل",
              ],
              cellsEn: [
                "Ransomware with domain rights",
                "Isolated/immutable copy, separate backup account",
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
          ar: "نسخ على نفس الخادم ونفس صلاحيات المجال المخترقة.",
          en: "Backups on the same server under compromised domain rights.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "لم يُختبر استرداد قط وادعاء جاهزية.",
          en: "Never testing restore while claiming readiness.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "مفاتيح BitLocker في ملف نصي مشترك واسع القراءة.",
          en: "BitLocker keys in a broadly readable shared text file.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: النسخ الاحتياطية هدف أول لبرامج الفدية",
          "en": "Security and privacy: backups are ransomware's first target"
        },
        "body": {
          "ar": "مهاجم الفدية يبحث عن نسخك الاحتياطية أولًا ويمسحها أو يشفّرها قبل تشفير الأصل، فنسخة على نفس الشبكة بنفس الصلاحيات ليست حماية. القاعدة نسخ متعددة إحداها غير متصلة أو غير قابلة للتعديل لفترة، وصلاحيات وصول منفصلة عن حسابات الإدارة اليومية، واختبار استعادة فعلي دوري؛ نسخة لم تُستعد يومًا مجرد أمل.",
          "en": "A ransomware attacker hunts your backups first and deletes or encrypts them before encrypting the original, so a copy on the same network with the same privileges is no protection. The rule is multiple copies, one offline or immutable for a period, access credentials separate from daily admin accounts, and periodic real restore tests; a backup never restored is merely hope."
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
          ar: "اعرض سياسة نسخ مختبرك الحالية وجدولها وهدفها دون تغيير.",
          en: "Show your lab backup policy, schedule, and target without changing.",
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
          code: "Get-WBPolicy | Select-Object Schedule, BackupTargets, VolumesToBackup",
          explanation: {
            ar: "سياسة بلا جدول أو هدف معزول ثغرة خطة لا تفصيل؛ وثّق الفجوة.",
            en: "A policy with no schedule or isolated target is a plan gap, not a detail; document it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "خطط اختبار استرداد ملف واحد من نسخة مختبر إلى مجلد بديل وقس زمنه.",
          en: "Plan a single-file restore test from lab backup to an alternate folder and time it.",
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
          code: "# Use Windows Server Backup GUI or wbadmin start recovery to an alternate location in the lab only\nwbadmin get items -version:12/27/2026-23:00 -backupTarget:E:",
          explanation: {
            ar: "استرداد لمجلد بديل يختبر النسخة دون الكتابة فوق الإنتاج؛ قس الزمن وسجله RTO تجريبيًا.",
            en: "Alternate-folder restore tests the backup without overwriting production; measure and record the time as a trial RTO.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تمييز نسخ ملفات ونظام وحالة نظام لمتحكم مجال",
      "تطبيق قاعدة 3-2-1 ونسخة معزولة عن الفدية",
      "اختبار استرداد مجدول وقياس زمنه RTO/RPO",
    ],
    takeawaysEn: [
      "Distinguish file, system, and DC System State backup",
      "Apply 3-2-1 and a ransomware-isolated copy",
      "Schedule restore tests and measure RTO/RPO",
    ],
    glossary: [
      {
        term: "System State",
        definition: {
          ar: "حالة نظام تشمل AD والسجل وSYSVOL ومكونات إقلاع لمتحكم.",
          en: "AD, registry, SYSVOL, and boot components for a DC.",
        },
      },
      {
        term: "Authoritative Restore",
        definition: {
          ar: "استرداد موثوق يفرض كائنات على المجال كله.",
          en: "Restore forcing objects domain-wide.",
        },
      },
      {
        term: "RPO / RTO",
        definition: {
          ar: "أقصى فقد بيانات وأقصى زمن عودة مقبولان.",
          en: "Maximum acceptable data loss and restoration time.",
        },
      },
      {
        term: "Immutable Backup",
        definition: {
          ar: "نسخة غير قابلة تعديل أو حذف لفترة محددة.",
          en: "A copy that cannot be altered or deleted for a period.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-WBSummary\nwbadmin get versions -backupTarget:E:",
    quiz: [
      {
        questionAr: "نسخ ملفات وحده لمتحكم مجال؟",
        questionEn: "File backup alone for a DC?",
        optionsAr: [
          "لا يعيد مجالًا؛ حالة النظام مطلوبة",
          "يكفي دائمًا",
          "أفضل من حالة نظام",
          "يغني عن نسخ",
        ],
        optionsEn: [
          "Does not restore a domain; System State needed",
          "Always enough",
          "Better than System State",
          "Replaces replication",
        ],
        answer: 0,
        explanationAr: "AD وSYSVOL والسجل معًا.",
        explanationEn: "AD, SYSVOL, registry together.",
      },
      {
        questionAr: "فقد متحكم واحد وزملاؤه سليمون. الاسترداد؟",
        questionEn: "One DC lost, peers healthy. Restore type?",
        optionsAr: [
          "موثوق يفرض القديم",
          "غير موثوق ثم نسخ الأحدث",
          "حذف المجال",
          "لا نسخ",
        ],
        optionsEn: [
          "Authoritative forcing old data",
          "Non-authoritative, then replicate newest",
          "Delete domain",
          "No replication",
        ],
        answer: 1,
        explanationAr: "الحالة العادية.",
        explanationEn: "The normal case.",
      },
      {
        questionAr: "نسخة ضد فدية بصلاحيات مجال تحتاج؟",
        questionEn: "Anti-ransomware copy under domain compromise needs?",
        optionsAr: [
          "مجلدًا مشتركًا واسعًا",
          "نفس كلمة مدير المجال",
          "عزلًا/عدم قابلية تعديل وحسابًا منفصلًا",
          "نسخًا ظلية فقط",
        ],
        optionsEn: [
          "Broad shared folder",
          "Same domain admin password",
          "Isolation/immutability and separate account",
          "Shadow copies only",
        ],
        answer: 2,
        explanationAr: "3-2-1 بعزل حقيقي.",
        explanationEn: "3-2-1 with real isolation.",
      },
      {
        questionAr: "نسخة لم تُسترد تجريبيًا قط؟",
        questionEn: "Backup never restore-tested?",
        optionsAr: [
          "جاهزة حتمًا",
          "أسرع استردادًا",
          "محمية قانونيًا",
          "ادعاء جاهزية لا حقيقة مثبتة",
        ],
        optionsEn: [
          "Certainly ready",
          "Faster to restore",
          "Legally protected",
          "A readiness claim, not proven fact",
        ],
        answer: 3,
        explanationAr: "الاختبار هو الدليل.",
        explanationEn: "Testing is the evidence.",
      },
    ],
  },
  {
    slug: "patching-bitlocker-credential-protection",
    titleAr: "التحديثات وBitLocker وحماية الاعتماد: إغلاق أبواب لا تُرى",
    titleEn:
      "Patching, BitLocker, and credential protection: closing unseen doors",
    summaryAr:
      "إدارة تحديثات Windows بلا كسر، تشفير قرص BitLocker ومفاتيح استرداده، Credential Guard وWindows Hello، وحدود العتاد والترخيص بصدق قبل الوعد.",
    summaryEn:
      "Windows update management without breakage, BitLocker disk encryption and recovery keys, Credential Guard and Windows Hello, with hardware and licensing limits stated honestly before promising.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/",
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
      "بناء دورة تحديث: تجريبي وجدولة وقياس امتثال",
      "التحقق من حالة BitLocker وحفظ مفتاح الاسترداد",
      "شرح Credential Guard وWindows Hello وفروقهما",
      "تمييز متطلبات عتاد وإصدار وترخيص بصدق",
      "التعامل مع تحديث كسر خدمة برجوع موثق",
    ],
    objectivesEn: [
      "Build a patch cycle: pilot, schedule, compliance measurement",
      "Verify BitLocker state and recovery-key escrow",
      "Explain Credential Guard and Windows Hello and their differences",
      "State hardware, edition, and licensing prerequisites honestly",
      "Handle a breaking update with documented rollback",
    ],
    explanationAr: [
      "التحديثات تسد ثغرات معروفة يستغلها المهاجم بأدوات جاهزة؛ جهاز غير محدث باب مفتوح بعنوان منشور. دورة ناضجة: حلقة تجريبية صغيرة، ثم تعميم مجدول بنوافذ صيانة للخوادم وإعادة إقلاع مخططة، وقياس امتثال (Compliance) بأجهزة متأخرة مسماة لا نسبة مريحة، واستثناء موثق بتاريخ انتهاء لا تأجيل أبدي.",
      "BitLocker تشفير قرص كامل يحمي بيانات جهاز مسروق أو قرص منزوع، بمفتاح محمي بـTPM غالبًا وPIN اختياري. مفتاح الاسترداد (Recovery Key) طوق نجاة عند تغيير عتاد أو نسيان PIN؛ يحفظ في AD أو Entra ID بقراءة ضيقة مدققة ويُختبر وجوده قبل الحاجة. تشفير بلا مفتاح محفوظ قفل على بياناتك أنت.",
      "Credential Guard يعزل أسرار اعتماد الدخول في بيئة افتراضية آمنة على عتاد وإصدارات مدعومة، وWindows Hello مصادقة محلية ببصمة أو وجه أو PIN مربوط بالجهاز لا كلمة مرور تسافر. كلاهما بمتطلبات TPM وإصدار Windows وترخيص تختلف؛ تحقق من وثائق نسختك ولا تعد بما لا يملكه عتادك.",
    ],
    explanationEn: [
      "Updates close known holes attackers exploit with ready tools; an unpatched machine is an open door with a published address. A mature cycle: small pilot ring, then scheduled rollout with server maintenance windows and planned reboots, compliance measured by named overdue machines not a comforting percentage, and documented exceptions with expiry dates, not eternal deferral.",
      "BitLocker full-disk encryption protects data on a stolen machine or removed disk, key usually TPM-protected with optional PIN. The recovery key is the lifeline on hardware change or forgotten PIN; escrow it in AD or Entra ID with narrow audited read and verify it exists before needing it. Encryption without an escrowed key locks your own data.",
      "Credential Guard isolates logon credential secrets in a secure virtualized environment on supported hardware and editions; Windows Hello is local biometric or device-bound PIN authentication, not a travelling password. Both have TPM, Windows edition, and licensing prerequisites that vary; verify your version's docs and never promise what your hardware lacks.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: سيناريو سهل أولًا خطوة خطوة",
          en: "Start here: an easy scenario first, step by step",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: قرص مختبرك مشفر فعلًا أم تظن؟ ومتى آخر تحديث ناجح؟ فحص قراءة فقط.",
            "(1) Get-BitLockerVolume يعرض حالة قرص C: مشفر كاملًا والحماية مفعّلة؛ FullyDecrypted أو Protection Off نتيجة يجب تفسيرها فورًا. (2) Get-HotFix يسرد تحديثات مثبتة بأحدثها أولًا؛ فجوة أسابيع طويلة سؤال امتثال. أرقام KB مثال مختبر تتغير بتاريخك ونسختك.",
          ],
          en: [
            "Easy scenario first: is your lab disk actually encrypted or do you assume? When was the last successful update? Read-only check.",
            "(1) Get-BitLockerVolume shows C: fully encrypted, protection on; FullyDecrypted or Protection Off must be explained immediately. (2) Get-HotFix lists installed updates newest first; a long weeks gap is a compliance question. KB numbers are lab examples varying by date and version.",
          ],
        },
        code: {
          language: "powershell",
          snippet:
            "Get-BitLockerVolume -MountPoint C: | Select-Object MountPoint, VolumeStatus, EncryptionPercentage, ProtectionStatus\nGet-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 3 HotFixID, InstalledOn",
          expectedOutput:
            "MountPoint VolumeStatus      EncryptionPercentage ProtectionStatus\n---------- ------------      -------------------- ----------------\nC:         FullyEncrypted                     100               On\n\nHotFixID  InstalledOn\n--------  ----------\nKB5034441 20/12/2026 03:12:44\nKB5034123 13/12/2026 03:08:10",
          explanation: {
            ar: "(1) Get-BitLockerVolume يعرض حالة قرص C: مشفر كاملًا والحماية مفعّلة؛ FullyDecrypted أو Protection Off نتيجة يجب تفسيرها فورًا. (2) Get-HotFix يسرد تحديثات مثبتة بأحدثها أولًا؛ فجوة أسابيع طويلة سؤال امتثال. أرقام KB مثال مختبر تتغير بتاريخك ونسختك.",
            en: "(1) Get-BitLockerVolume shows C: fully encrypted, protection on; FullyDecrypted or Protection Off must be explained immediately. (2) Get-HotFix lists installed updates newest first; a long weeks gap is a compliance question. KB numbers are lab examples varying by date and version.",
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
            "تحديث كسر خدمة: رجوع بإلغاء تحديث موثق أو استرداد لقطة في مختبر، وتذكرة تحليل سبب، وحلقة تجريبية أوسع قبل إعادة تعميم. إيقاف التحديثات كلها خوفًا من كسر واحد يبدل خطرًا نادرًا بخطر مؤكد متراكم.",
            "تشفير واعتماد بلا إدارة مفاتيح فوضى: جرد أجهزة بلا BitLocker، مفاتيح بلا حفظ مركزي، TPM معطل، وHello غير مهيأ. لوحة امتثال واحدة بأسماء أجهزة ومالكين وإصلاحات مجدولة خير من سياسة مكتوبة لا تُقاس.",
          ],
          en: [
            "An update breaks a service: documented uninstall rollback or lab snapshot restore, root-cause ticket, wider pilot before re-rollout. Stopping all updates fearing one break trades a rare risk for a certain accumulating one.",
            "Encryption and credentials without key management is chaos: inventory machines without BitLocker, keys without central escrow, disabled TPMs, unconfigured Hello. One compliance board with machine names, owners, and scheduled fixes beats a written policy never measured.",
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
                "تحديثات أجهزة عمل",
                "حلقة تجريبية ثم تعميم وقياس متأخرين بالاسم",
              ],
              cellsEn: [
                "Workstation updates",
                "Pilot ring, rollout, overdue named",
              ],
            },
            {
              cellsAr: [
                "جهاز محمول حساس",
                "BitLocker بـTPM+PIN ومفتاح محفوظ مركزيًا",
              ],
              cellsEn: [
                "Sensitive laptop",
                "BitLocker TPM+PIN, centrally escrowed key",
              ],
            },
            {
              cellsAr: [
                "عتاد/إصدار لا يدعم Credential Guard",
                "وثّق الحد وعوّض بطبقات أخرى بصدق",
              ],
              cellsEn: [
                "Hardware/edition lacks Credential Guard",
                "Document limit, compensate with other layers honestly",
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
          ar: "BitLocker مفعّل ومفتاح الاسترداد غير محفوظ مركزيًا.",
          en: "BitLocker on with recovery key not centrally escrowed.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 2", en: "Common mistake 2" },
        body: {
          ar: "تأجيل تحديثات أبدي بعد كسر واحد.",
          en: "Eternal update deferral after one break.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ شائع 3", en: "Common mistake 3" },
        body: {
          ar: "وعد بحماية عتاد/ترخيص لا يملكه الجهاز.",
          en: "Promising hardware/licensing protection the machine lacks.",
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
          ar: "اعرض حماة مفتاح BitLocker على قرص مختبرك دون كشف المفتاح نفسه.",
          en: "Show BitLocker key protectors on your lab disk without revealing the key itself.",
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
          code: "(Get-BitLockerVolume -MountPoint C:).KeyProtector | Select-Object KeyProtectorType, KeyProtectorId",
          explanation: {
            ar: "وجود RecoveryPassword وTpm معًا شكل صحي؛ لا تطبع RecoveryPassword نفسه في تقرير أو محادثة.",
            en: "RecoveryPassword plus Tpm protectors is the healthy shape; never print the recovery password itself in a report or chat.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2 في مختبرك المعزول",
          en: "Exercise 2 in your isolated lab",
        },
        prompt: {
          ar: "ابحث عن تحديثات معلقة إعادة إقلاع على مختبرك.",
          en: "Check for pending-reboot updates on your lab.",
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
          code: "Test-Path 'HKLM:\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update\\RebootRequired'",
          explanation: {
            ar: "True تعني إقلاعًا معلقًا يترك إصلاحًا غير مكتمل؛ جدوله بدل تركه أسابيع.",
            en: "True means a pending reboot leaving a fix incomplete; schedule it instead of leaving weeks.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بناء دورة تحديث: تجريبي وجدولة وقياس امتثال",
      "شرح Credential Guard وWindows Hello وفروقهما",
      "التعامل مع تحديث كسر خدمة برجوع موثق",
    ],
    takeawaysEn: [
      "Build a patch cycle: pilot, schedule, compliance measurement",
      "Explain Credential Guard and Windows Hello and their differences",
      "Handle a breaking update with documented rollback",
    ],
    glossary: [
      {
        term: "BitLocker",
        definition: {
          ar: "تشفير قرص كامل يحمي جهازًا مسروقًا أو قرصًا منزوعًا.",
          en: "Full-disk encryption protecting stolen machine or removed disk.",
        },
      },
      {
        term: "Recovery Key",
        definition: {
          ar: "مفتاح استرداد BitLocker يحفظ مركزيًا بقراءة ضيقة.",
          en: "BitLocker recovery key escrowed centrally with narrow read.",
        },
      },
      {
        term: "Credential Guard",
        definition: {
          ar: "عزل أسرار اعتماد في بيئة افتراضية آمنة مدعومة.",
          en: "Isolating credential secrets in a supported secure virtualized environment.",
        },
      },
      {
        term: "Compliance",
        definition: {
          ar: "امتثال مقاس بأجهزة محدثة ومتأخرة مسماة.",
          en: "Measured compliance with named updated and overdue machines.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Get-BitLockerVolume -MountPoint C: | Select-Object MountPoint, VolumeStatus, EncryptionPercentage, ProtectionStatus\nGet-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 3 HotFixID, InstalledOn",
    quiz: [
      {
        questionAr: "BitLocker بلا مفتاح استرداد محفوظ؟",
        questionEn: "BitLocker without escrowed recovery key?",
        optionsAr: [
          "أكثر أمانًا دائمًا",
          "قفل محتمل على بياناتك عند تغيير عتاد",
          "لا أثر",
          "يُسترد من الإنترنت",
        ],
        optionsEn: [
          "Always safer",
          "Potential lockout of your own data on hardware change",
          "No effect",
          "Recovered from internet",
        ],
        answer: 1,
        explanationAr: "المفتاح المحفوظ طوق نجاة.",
        explanationEn: "Escrowed key is the lifeline.",
      },
      {
        questionAr: "دورة تحديث ناضجة تبدأ؟",
        questionEn: "Mature patch cycle starts with?",
        optionsAr: [
          "تعميم فوري للكل ليلًا",
          "تأجيل أبدي",
          "حلقة تجريبية صغيرة ثم تعميم مقاس",
          "تحديث خوادم بلا نافذة",
        ],
        optionsEn: [
          "Immediate everyone at night",
          "Eternal deferral",
          "Small pilot ring then measured rollout",
          "Servers with no window",
        ],
        answer: 2,
        explanationAr: "تجريب وقياس وجدولة.",
        explanationEn: "Pilot, measure, schedule.",
      },
      {
        questionAr: "Windows Hello PIN يختلف عن كلمة مرور لأنه؟",
        questionEn: "Windows Hello PIN differs from a password because?",
        optionsAr: [
          "أطول دائمًا",
          "يُشارك بين الأجهزة",
          "لا يحتاج TPM أبدًا",
          "مربوط بالجهاز محليًا لا يسافر للخادم",
        ],
        optionsEn: [
          "Always longer",
          "Shared across devices",
          "Never needs TPM",
          "Device-bound locally, does not travel to server",
        ],
        answer: 3,
        explanationAr: "محلي مربوط بالعتاد.",
        explanationEn: "Local and hardware-bound.",
      },
      {
        questionAr: "جهاز لا يدعم Credential Guard. التصرف الصادق؟",
        questionEn: "Machine lacks Credential Guard support. Honest action?",
        optionsAr: [
          "توثيق الحد وتعويض بطبقات أخرى",
          "ادعاء تفعيله",
          "إطفاء Defender",
          "حذف الحسابات",
        ],
        optionsEn: [
          "Document limit and compensate with other layers",
          "Claim it enabled",
          "Turn off Defender",
          "Delete accounts",
        ],
        answer: 0,
        explanationAr: "صدق حدود قبل وعود.",
        explanationEn: "Honest limits before promises.",
      },
    ],
  },
];
