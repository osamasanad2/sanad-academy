import type { CourseLesson } from "@/data/course-types";

/** Blue Team Unit 2 part 3: EDR and detection pack project. */
export const blueTeamDetectionUnit2Part3Lessons: CourseLesson[] = [
  {
    slug: "edr-velociraptor-endpoint-hunting",
    titleAr:
      "كشف النقطة الطرفية (EDR): مفاهيم EDR وVelociraptor والتحقيق عن بُعد",
    titleEn:
      "Endpoint Detection: EDR Concepts, Velociraptor, and Remote Investigation",
    summaryAr:
      "وكيل على كل جهاز يرى العمليات والملفات والذاكرة والشبكة معًا ويستطيع العزل والتحقيق. تتعلم مفاهيم EDR وXDR، وأداة Velociraptor مفتوحة المصدر للصيد والتحقيق عن بُعد، وحدود الخصوصية والأداء.",
    summaryEn:
      "An agent on every device sees processes, files, memory, and network together and can isolate and investigate. Learn EDR and XDR concepts, the open-source Velociraptor for remote hunting and investigation, and privacy and performance limits.",
    duration: "85 دقيقة",
    source: "https://docs.velociraptor.app/",
    prerequisitesAr: [
      "Sysmon وأحداث العمليات وكشف الشبكة من الدروس السابقة.",
      "مفهوم الوكيل والخادم المركزي.",
    ],
    prerequisitesEn: [
      "Sysmon, process events, and network detection from earlier lessons.",
      "Agent and central server concepts.",
    ],
    objectivesAr: [
      "شرح EDR: رصد واستجابة على النقطة الطرفية بقدراتها الأربع.",
      "تمييز مضاد فيروسات تقليدي وEDR وXDR بنطاق الرؤية.",
      "استخدام Velociraptor مفاهيميًا: استعلام VQL وصيد عبر أجهزة.",
      "موازنة قدرات الوكيل مع الخصوصية والأداء وصلاحيات التحقيق.",
    ],
    objectivesEn: [
      "Explain EDR: endpoint detection and response with its four capabilities.",
      "Distinguish traditional antivirus, EDR, and XDR by visibility scope.",
      "Use Velociraptor conceptually: VQL queries and fleet-wide hunting.",
      "Balance agent capability with privacy, performance, and investigation authority.",
    ],
    explanationAr: [
      "النقطة الطرفية (Endpoint) جهاز مستخدم أو خادم. كشفها والاستجابة عليها EDR واسمها الكامل Endpoint Detection and Response وكيل برمجي على كل جهاز يجمع سلوك العمليات والملفات والشبكة والسجل، ويحلل محليًا ومركزيًا، ويمنح المحلل أربع قدرات: رؤية تاريخ الجهاز كقصة مترابطة لا أحداث مبعثرة، وتنبيه سلوكي لا توقيع ملف فقط، وتحقيق عن بُعد بأسئلة على أجهزة كثيرة، واستجابة كعزل جهاز عن الشبكة أو قتل عملية أو حجر ملف. مضاد الفيروسات التقليدي يسأل: هل هذا الملف معروف ضار؟ وEDR يسأل: هل سلوك هذا الجهاز يشبه هجومًا ولو بأدوات شرعية؟ وXDR يوسع الرؤية عبر بريد وهوية وسحابة وشبكة في منصة واحدة.",
      "أداة Velociraptor مفتوحة المصدر من Velocidex منصة تحقيق وصيد على النقاط الطرفية: وكيل على الأجهزة وخادم مركزي، ولغة استعلام VQL تسأل بها أسئلة مثل: أي أجهزة شغّلت هذا الملف؟ أي حسابات محلية جديدة ظهرت؟ ما العمليات المتصلة بعنوان غريب الآن؟ قوتها صيد عبر أسطول كامل بسؤال واحد بدل جهاز جهاز، وهي مهارة صيد تهديدات ستستخدمها في الوحدة الثالثة. في مختبرك تثبتها على جهازين افتراضيين وتسأل أسئلة بريئة موثقة.",
      "قدرة وكيل يرى كل شيء ويعزل جهازًا مسؤولية ثقيلة: صلاحيات تحقيق مقيدة بأدوار وموافقات، وتسجيل كل إجراء محلل، وسياسة خصوصية واضحة للموظفين عما يُجمع ولماذا، وقياس أثر أداء على أجهزة حقيقية قبل تعميم. عزل جهاز خادم إنتاجي خطأ قد يوقف عمل شركة؛ الاستجابة الآلية تُضبط بثقة عالية وحدود واضحة وزر تراجع مجرّب.",
    ],
    explanationEn: [
      "An endpoint is a user device or server. Endpoint Detection and Response (EDR) is a software agent on every device collecting process, file, network, and registry behaviour, analysing locally and centrally, granting analysts four capabilities: device history as a connected story not scattered events; behavioural alerting not only file signatures; remote investigation with questions across many devices; and response such as isolating a device, killing a process, or quarantining a file. Traditional antivirus asks: is this file known-bad? EDR asks: does this device's behaviour resemble an attack even with legitimate tools? XDR widens visibility across email, identity, cloud, and network in one platform.",
      "Velociraptor, open source from Velocidex, is an endpoint investigation and hunting platform: agent on devices, central server, and VQL query language asking questions like: which devices ran this file, what new local accounts appeared, what processes connect to a strange address now? Its power is hunting across a whole fleet with one question instead of device by device — a threat-hunting skill for Unit 3. In your lab you install it on two virtual machines and ask documented benign questions.",
      "An agent that sees everything and can isolate a device is heavy responsibility: investigation permissions restricted by roles and approvals, every analyst action logged, a clear employee privacy policy on what is collected and why, and measured performance impact on real devices before rollout. Wrongly isolating a production server can stop a company; automated response is tuned with high confidence, clear limits, and a tested rollback button.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: سؤال صيد عبر أسطول بمحاكاة محلية",
          en: "From zero: a fleet hunt question in local simulation",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل: نتائج أجهزة تجريبية بعملياتها. (1) نعرّف قائمة أجهزة وعمليات. (2) سؤال الصيد: أي جهاز شغّل أداة اسمها lab-tool.exe؟ (3) نطبع الأجهزة المطابقة وعددها من الأسطول. غيّر اسم الأداة وشغّل مجددًا. هذا منطق VQL نفسه: مصدر بيانات وشرط ونتيجة، على أسطول حقيقي بدل قائمة تجريبية.",
            "استعلام VQL مفاهيمي مكافئ يقرأ: SELECT Name, Pid FROM pslist() WHERE Name =~ 'lab-tool' أي اختر الاسم ومعرّف العملية من قائمة العمليات حيث الاسم يطابق. لا تحفظ الصيغة الآن؛ افهم أن سؤالًا واحدًا يمسح أسطولًا كاملًا في دقائق.",
          ],
          en: [
            "A small working example: sample device results with processes. (1) Define devices and processes. (2) Hunt question: which device ran a tool named lab-tool.exe? (3) Print matching devices and their count of the fleet. Change the tool name and rerun. This is VQL logic itself: data source, condition, result — over a real fleet instead of a sample list.",
            "An equivalent conceptual VQL query reads: SELECT Name, Pid FROM pslist() WHERE Name =~ 'lab-tool' — select name and process ID from the process list where name matches. Do not memorize syntax now; grasp that one question sweeps a whole fleet in minutes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# محاكاة صيد أسطول: أي جهاز شغّل أداة محددة؟\nfleet = {\n    "WS-114": ["chrome.exe", "lab-tool.exe", "outlook.exe"],\n    "WS-120": ["chrome.exe", "word.exe"],\n    "SRV-01": ["sqlservr.exe", "lab-tool.exe"],\n    "WS-131": ["teams.exe", "excel.exe"],\n}\ntarget = "lab-tool.exe"\nhits = [device for device, procs in fleet.items() if target in procs]\nprint(f"hunt target={target}")\nprint("hits:", hits)\nprint(f"coverage: {len(hits)}/{len(fleet)} devices")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أسطول تجريبي أربعة أجهزة بعملياتها. (2) سؤال الصيد باسم أداة. (3) جهازان مطابقان من أربعة. في تحقيق حقيقي تضيف سؤالًا تاليًا فورًا: من شغّلها ومتى ومن أين جاءت؟",
            en: "Line by line: (1) a sample fleet of four devices with processes. (2) hunt question by tool name. (3) two matching devices of four. In a real investigation you immediately ask next: who ran it, when, and where from?",
          },
          expectedOutput:
            "hunt target=lab-tool.exe\nhits: ['WS-114', 'SRV-01']\ncoverage: 2/4 devices",
        },
      },
      {
        title: {
          ar: "استجابة على النقطة الطرفية بحدود آمنة",
          en: "Endpoint response with safe limits",
        },
        paragraphs: {
          ar: [
            "أفعال استجابة مرتبة بأثرها: حجر ملف مشبوه أخفها، وقتل عملية أشد، وعزل جهاز عن الشبكة مع إبقاء قناة إدارة الوكيل أشدها وأقواها ضد انتشار. كل فعل يحتاج ثقة متناسبة وسلطة موثقة وخطة تراجع: عزل محطة عمل مستخدم واحد بقرار محلل ثانٍ، وعزل خادم إنتاجي بموافقة قيادة حادث. أتمتة بلا حدود ثقة قد توقف شركة أسرع من مهاجم.",
            "وثّق كل فعل استجابة بوقت وفاعل وسبب ودليل قبل التنفيذ؛ تحقيق لاحق أو قضية قانونية ستسأل من فعل ماذا ومتى ولماذا.",
          ],
          en: [
            "Response actions ordered by impact: quarantining a suspicious file is lightest, killing a process stronger, isolating a device from the network while keeping the agent management channel strongest against spread. Each needs proportionate confidence, documented authority, and a rollback plan: isolating one user's workstation by Tier 2 decision, isolating a production server by incident-lead approval. Automation without confidence limits can stop a company faster than an attacker.",
            "Document every response action with time, actor, reason, and evidence before execution; a later investigation or legal case will ask who did what, when, and why.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي أداة نقطة طرفية لحاجتك؟",
            en: "Decision: which endpoint tool for your need?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منع ملفات ضارة معروفة ببساطة وكلفة قليلة",
                "مضاد فيروسات حديث",
                "توقيع وسلوك أساسي بلا فريق تحقيق كبير",
              ],
              cellsEn: [
                "Block known-bad files simply and cheaply",
                "Modern antivirus",
                "Signature and basic behaviour without a large investigation team",
              ],
            },
            {
              cellsAr: [
                "قصة جهاز مترابطة وتحقيق وعزل عن بُعد",
                "EDR تجاري أو مفتوح",
                "رؤية سلوكية واستجابة على النقطة الطرفية",
              ],
              cellsEn: [
                "Connected device story, investigation, remote isolation",
                "Commercial or open EDR",
                "Behavioural visibility and endpoint response",
              ],
            },
            {
              cellsAr: [
                "صيد بأسئلة مخصصة عبر أسطول مختبرك",
                "Velociraptor وVQL",
                "استعلام حر عبر أجهزة كثيرة بسؤال واحد",
              ],
              cellsEn: [
                "Custom-question hunting across your lab fleet",
                "Velociraptor and VQL",
                "Free-form query across many devices in one question",
              ],
            },
            {
              cellsAr: [
                "رؤية بريد وهوية وسحابة وشبكة موحدة",
                "XDR",
                "نطاق أوسع من النقطة الطرفية وحدها",
              ],
              cellsEn: [
                "Unified email, identity, cloud, network visibility",
                "XDR",
                "Wider scope than the endpoint alone",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خصوصية وأداء وصلاحيات",
          en: "Privacy, performance, and permissions",
        },
        paragraphs: {
          ar: [
            "وكيل EDR يرى أسماء ملفات ومواقع وبرامج موظفين؛ سياسة مكتوبة بلغة واضحة وغرض أمني محدد ومدة احتفاظ ووصول مقيد بأدوار تحمي الموظفين والشركة قانونيًا وأخلاقيًا. بيانات أمنية تُستخدم لمراقبة إنتاجية خفية تدمر ثقة لا تُستعاد.",
            "قس أثر الوكيل على معالج وذاكرة أجهزة تمثيلية أسبوعًا قبل تعميم، وابدأ بمجموعة تجريبية صغيرة. وكيل يبطئ عمل الناس يُعطَّل أو يُستثنى حتى يموت الكشف بصمت.",
          ],
          en: [
            "An EDR agent sees employees' filenames, sites, and programs; a written plain-language policy, defined security purpose, retention period, and role-restricted access protect employees and company legally and ethically. Security data secretly used for productivity surveillance destroys unrecoverable trust.",
            "Measure agent impact on representative devices' CPU and memory for a week before rollout, starting with a small pilot group. An agent slowing people's work gets disabled or excepted until detection dies silently.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "عزل جهاز فعل عالي الأثر",
            en: "Device isolation is a high-impact action",
          },
          body: {
            ar: "عزل خادم إنتاجي خطأ يوقف عملًا حقيقيًا؛ سلطة وموافقة وخطة تراجع مجرّبة قبل أي أتمتة عزل.",
            en: "Wrongly isolating a production server stops real work; authority, approval, and a tested rollback plan precede any isolation automation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أتمتة استجابة بلا حدود ثقة",
          en: "Response automation without confidence limits",
        },
        body: {
          ar: "قاعدة ضعيفة تعزل أجهزة بريئة جماعيًا أسرع من أي مهاجم؛ ثقة عالية ونطاق ضيق وتراجع مجرّب.",
          en: "A weak rule mass-isolates innocent devices faster than any attacker; high confidence, narrow scope, tested rollback.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "وكيل بلا سياسة خصوصية",
          en: "Agent without a privacy policy",
        },
        body: {
          ar: "غموض الجمع والغرض يدمر ثقة الموظفين ويعرض الشركة لمساءلة؛ سياسة واضحة ووصول مقيد شرط نشر.",
          en: "Vague collection and purpose destroy employee trust and invite accountability; clear policy and restricted access gate deployment.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "اسأل سؤال صيد ثانيًا", en: "Ask a second hunt question" },
        prompt: {
          ar: "عدّل محاكاة الأسطول لعرض الأجهزة التي تشغّل متصفحًا وأداة مختبر معًا، واشرح قيمة الاجتماع.",
          en: "Modify the fleet simulation to show devices running both a browser and the lab tool, and explain the conjunction's value.",
        },
        solution: {
          language: "python",
          code: '# صيد باجتماع شرطين: متصفح وأداة مختبر معًا\nfleet = {\n    "WS-114": ["chrome.exe", "lab-tool.exe"],\n    "SRV-01": ["sqlservr.exe", "lab-tool.exe"],\n    "WS-120": ["chrome.exe", "word.exe"],\n}\nhits = [d for d, p in fleet.items() if "chrome.exe" in p and "lab-tool.exe" in p]\nprint("browser+lab-tool:", hits)',
          explanation: {
            ar: "جهاز واحد يجمع الشرطين؛ الاجتماع يضيّق الصيد من أداة منتشرة إلى سياق مستخدم متصفح محتمل.",
            en: "One device meets both; conjunction narrows hunting from a spread tool to a likely browser-user context.",
          },
        },
      },
      {
        title: { ar: "رتّب أفعال استجابة", en: "Order response actions" },
        prompt: {
          ar: "رتّب بأثر متصاعد واذكر سلطة كل فعل: عزل خادم إنتاجي، حجر ملف، قتل عملية محطة عمل.",
          en: "Order by rising impact with each action's authority: isolate production server, quarantine file, kill workstation process.",
        },
        solution: {
          language: "text",
          code: "1) حجر ملف مشبوه: محلل أول بتوثيق، أثر خفيف قابل للتراجع.\n2) قتل عملية محطة عمل: محلل ثانٍ بعد تحقق، أثر على مستخدم واحد.\n3) عزل خادم إنتاجي: قيادة حادث وموافقة عمل، أثر شركة محتمل وخطة تراجع مجرّبة.\nQuarantine file, kill workstation process, isolate production server.",
          explanation: {
            ar: "تناسب السلطة مع الأثر قاعدة استجابة ناضجة؛ كلما كبر الأثر علت الموافقة والتوثيق.",
            en: "Authority proportional to impact is the mature response rule; bigger impact, higher approval and documentation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "EDR وكيل يرى سلوك الجهاز ويحقق ويستجيب بعزل وحجر وقتل عملية.",
      "مضاد فيروسات للمعروف، وEDR للسلوك، وXDR لرؤية أوسع عبر منصات.",
      "Velociraptor صيد أسطول بأسئلة VQL حرة عبر أجهزة كثيرة.",
      "خصوصية وأداء وصلاحيات وحدود أتمتة شروط نشر وكيل مسؤول.",
    ],
    takeawaysEn: [
      "EDR agent sees device behaviour, investigates, and responds by isolation, quarantine, process kill.",
      "Antivirus for the known, EDR for behaviour, XDR for wider cross-platform visibility.",
      "Velociraptor hunts a fleet with free-form VQL questions across many devices.",
      "Privacy, performance, permissions, and automation limits gate responsible agent deployment.",
    ],
    glossary: [
      {
        term: "EDR",
        termAr: "كشف النقطة الطرفية والاستجابة",
        definition: {
          ar: "وكيل جهاز يرصد السلوك ويحقق عن بُعد ويستجيب بعزل وحجر.",
          en: "Device agent monitoring behaviour, investigating remotely, responding by isolation and quarantine.",
        },
      },
      {
        term: "XDR",
        termAr: "الكشف والاستجابة الموسعة",
        definition: {
          ar: "رؤية موحدة عبر نقطة طرفية وبريد وهوية وسحابة وشبكة.",
          en: "Unified visibility across endpoint, email, identity, cloud, and network.",
        },
      },
      {
        term: "Velociraptor",
        termAr: "فيلوسيرابتور",
        definition: {
          ar: "منصة مفتوحة المصدر لصيد وتحقيق النقاط الطرفية بلغة VQL.",
          en: "Open-source endpoint hunting and investigation platform with VQL.",
        },
      },
      {
        term: "VQL",
        termAr: "لغة استعلام فيلوسيرابتور",
        definition: {
          ar: "لغة أسئلة تسأل بها أجهزة كثيرة عن عمليات وملفات وحسابات.",
          en: "Query language asking many devices about processes, files, and accounts.",
        },
      },
      {
        term: "Isolation",
        termAr: "عزل الجهاز",
        definition: {
          ar: "قطع جهاز عن الشبكة مع إبقاء قناة إدارة وكيل الأمن.",
          en: "Cutting a device from the network while keeping the security agent channel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر الدرس: صيد أسطول مبسط بأسئلة متتابعة (بيانات تجريبية)\n# python3 fleet_hunt.py\nfleet = {\n    "WS-114": {"procs": ["chrome.exe", "lab-tool.exe"], "user": "sara"},\n    "WS-120": {"procs": ["chrome.exe", "word.exe"], "user": "omar"},\n    "SRV-01": {"procs": ["sqlservr.exe", "lab-tool.exe"], "user": "svc-db"},\n}\ntarget = "lab-tool.exe"\nfor device, info in fleet.items():\n    if target in info["procs"]:\n        print(f"HIT {device} user={info[\'user\']} next: who ran it, when, from where?")\nprint("hunt complete: 2 hits of 3 devices")',
    quiz: [
      {
        questionAr: "ما سؤال EDR المميز عن مضاد الفيروسات التقليدي؟",
        questionEn:
          "What question distinguishes EDR from traditional antivirus?",
        optionsAr: [
          "هل سلوك الجهاز يشبه هجومًا ولو بأدوات شرعية؟",
          "هل هذا الملف معروف ضار بتوقيعه الثابت؟",
          "هل قرص الجهاز ممتلئ ويحتاج تنظيفًا دوريًا؟ في بيئة العمل المعتادة دون تحقق إضافي",
          "هل كلمة مرور المستخدم طويلة بما يكفي؟",
        ],
        optionsEn: [
          "Does device behaviour resemble an attack even with legitimate tools?",
          "Is this file known-bad by its fixed signature?",
          "Is the device disk full and needing periodic cleaning? in the usual work environment without extra checking",
          "Is the user's password long enough?",
        ],
        answer: 0,
        explanationAr: "EDR سلوكي: قصة جهاز مترابطة لا توقيع ملف فقط.",
        explanationEn:
          "EDR is behavioural: a connected device story, not only file signatures.",
      },
      {
        questionAr: "ما قوة Velociraptor الأساسية؟",
        questionEn: "What is Velociraptor's core power?",
        optionsAr: [
          "تشفير أقراص الأجهزة تلقائيًا عن بُعد",
          "صيد بأسئلة حرة عبر أسطول أجهزة كامل",
          "إدارة كلمات مرور الموظفين مركزيًا بأمان",
          "رسم خرائط شبكة ملونة للإدارة العليا",
        ],
        optionsEn: [
          "Automatically encrypting device disks remotely",
          "Free-question hunting across a whole device fleet",
          "Centrally managing employee passwords securely",
          "Drawing coloured network maps for senior management",
        ],
        answer: 1,
        explanationAr: "سؤال VQL واحد يمسح أجهزة كثيرة في دقائق.",
        explanationEn: "One VQL question sweeps many devices in minutes.",
      },
      {
        questionAr: "عزل خادم إنتاجي يحتاج؟",
        questionEn: "Isolating a production server requires?",
        optionsAr: [
          "قرار محلل أول وحده دون توثيق أو إخبار",
          "أتمتة فورية عند أي تنبيه مهما ضعف",
          "قيادة حادث وموافقة وخطة تراجع مجرّبة",
          "إطفاء وكيل الأمن أولًا لتجنب الإزعاج",
        ],
        optionsEn: [
          "A lone Tier 1 decision with no documentation or notice",
          "Immediate automation on any alert however weak",
          "Incident lead, approval, and a tested rollback plan",
          "Turning off the security agent first to avoid disturbance",
        ],
        answer: 2,
        explanationAr: "أثر عالٍ يستوجب سلطة عالية وتراجعًا مجرّبًا.",
        explanationEn:
          "High impact demands high authority and tested rollback.",
      },
      {
        questionAr: "لماذا سياسة خصوصية لوكيل EDR؟",
        questionEn: "Why a privacy policy for an EDR agent?",
        optionsAr: [
          "لإخفاء وجود الوكيل عن الموظفين تمامًا",
          "لتقليل سرعة الوكيل على أجهزة الموظفين",
          "لأن القانون يمنع أي جمع أمني مطلقًا دائمًا في أغلب أيام العمل العادية دون مراجعة",
          "لأن الوكيل يرى سلوك أشخاص فيحتاج غرضًا وحدودًا",
        ],
        optionsEn: [
          "To hide the agent's existence from employees completely",
          "To slow the agent on employee devices",
          "Because law always forbids any security collection absolutely on most ordinary working days without review",
          "Because the agent sees people's behaviour, needing purpose and limits",
        ],
        answer: 3,
        explanationAr: "غرض واضح وحدود ووصول مقيد يحمي الأشخاص والشركة.",
        explanationEn:
          "Clear purpose, limits, and restricted access protect people and company.",
      },
    ],
  },
  {
    slug: "unit2-project-detection-pack-v1",
    titleAr:
      "مشروع الوحدة الثانية (Unit 2 Project): حزمة كشف أولى بست قواعد مختبَرة",
    titleEn: "Unit 2 Project: First Detection Pack with Six Tested Rules",
    summaryAr:
      "تجمع الوحدة في حزمة كشف (Detection Pack) حقيقية: ست قواعد Sigma أو استعلامات منصتك عبر هوية وتنفيذ وثبات وشبكة، كل قاعدة بوثيقة حالة استخدام واختبار مختبري وقياس ضجيج تاريخي وخطة ضبط، وتقرير قبول رقمي.",
    summaryEn:
      "Combine the unit into a real detection pack: six Sigma rules or platform queries across identity, execution, persistence, and network, each with a use-case document, lab test, historical noise measurement, and tuning plan, plus a numeric acceptance report.",
    duration: "240 دقيقة",
    source: "https://sigmahq.io/",
    prerequisitesAr: [
      "دروس الوحدة الثانية: Sigma والاستعلامات والضبط والهوية والشبكة وEDR.",
      "مختبر الوحدة الأولى المعزول ومصادره الموثقة.",
    ],
    prerequisitesEn: [
      "Unit 2 lessons: Sigma, queries, tuning, identity, network, EDR.",
      "Unit 1 isolated lab and its documented sources.",
    ],
    objectivesAr: [
      "بناء ست قواعد كشف عبر أربعة تكتيكات ATT&CK على الأقل.",
      "توثيق كل قاعدة بحالة استخدام واختبار وضجيج متوقع.",
      "قياس ضجيج تاريخي لكل قاعدة واقتراح ضبط موثق.",
      "إنتاج تقرير قبول حزمة بمعايير رقمية وحدود صادقة.",
    ],
    objectivesEn: [
      "Build six detection rules across at least four ATT&CK tactics.",
      "Document each rule with use case, test, and expected noise.",
      "Measure historical noise per rule and propose documented tuning.",
      "Produce a pack acceptance report with numeric criteria and honest limits.",
    ],
    explanationAr: [
      "حزمة الكشف (Detection Pack) مجموعة قواعد منظمة بإصدار ووثائق واختبارات تُنشر كمنتج واحد، لا ملفات مبعثرة في مجلد شخصي. حزمتك الأولى ست قواعد مقترحة: تخمين دخول مركز T1110، ورش كلمات مرور T1110.003، وPowerShell مرمّز T1059.001، وإنشاء حساب مدير خارج الدوام T1136، ومفتاح تشغيل تلقائي T1547.001، وحجم صادر خارجي ضخم أو دورية قيادة وتحكم T1048/T1071. تغطي هوية وتنفيذًا وثباتًا وشبكة، وكلها من دروس الوحدة بمصادر عندك في المختبر.",
      "لكل قاعدة ملفان: القاعدة نفسها بصيغة Sigma أو استعلام منصة، ووثيقة حالة استخدام صفحة. ولكل قاعدة اختباران: إيجابي يولّد الحدث بأمان في المختبر فيُنبَّه، وسلبي بحدث بريء مشابه لا يُنبَّه أو يُنبَّه بضجيج مقاس ومفهوم. اختبار إيجابي فقط نصف إثبات؛ السلبي يكشف اتساع القاعدة المفرط قبل أن يكشفه المحللون غضبًا.",
      "قياس الضجيج التاريخي على بيانات مختبرك أو بيانات تجريبية موثقة المصدر أسبوعين مكافئين: عدد تنبيهات متوقع أسبوعيًا لكل قاعدة ودقة تقديرية وخطة ضبط أولى. معايير قبول الحزمة: ست قواعد محققة الصيغة، واثنا عشر اختبارًا ناجحًا موثقًا بالمخرجات، وأربعة تكتيكات مغطاة، وضجيج أسبوعي متوقع مكتوب لكل قاعدة، وتقرير حدود يذكر ما لم يُختبر على بيئة حقيقية.",
    ],
    explanationEn: [
      "A detection pack is an organized rule set with version, documents, and tests deployed as one product, not scattered files in a personal folder. Your first pack: six suggested rules — focused logon brute force T1110, password spraying T1110.003, encoded PowerShell T1059.001, off-hours admin account creation T1136, registry Run key T1547.001, and huge external outbound volume or C2 periodicity T1048/T1071. They cover identity, execution, persistence, and network, all from unit lessons with sources in your lab.",
      "Each rule has two files: the rule itself in Sigma or platform query form, and a one-page use-case document. Each rule has two tests: positive, safely generating the event in the lab and alerting; negative, a similar benign event not alerting, or alerting with measured understood noise. A positive test alone is half proof; the negative reveals over-breadth before analysts reveal it angrily.",
      "Historical noise measurement on lab data or documented sample data equivalent to two weeks: expected weekly alerts per rule, estimated precision, and a first tuning plan. Pack acceptance criteria: six syntax-validated rules, twelve passing tests evidenced by output, four tactics covered, expected weekly noise written per rule, and a limits report stating what was not tested on a real environment.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: هيكل الحزمة وجدول تتبعها",
          en: "From zero: pack structure and tracking table",
        },
        paragraphs: {
          ar: [
            "نظّم مجلد الحزمة: rules للقواعد، وdocs لوثائق حالات الاستخدام، وtests لنتائج الاختبارات، وملف README يصف الحزمة وإصدارها ومعايير قبولها. جدول تتبع واحد بستة صفوف: القاعدة والتقنية والمصدر وحالة الاختبارين والضجيج المتوقع والمالك. جدول يراه قارئ في دقيقة خير من ست وثائق بلا خريطة.",
            "ابدأ بقاعدة تعرفها جيدًا من درس Sigma وحققها واختبرها إيجابيًا وسلبيًا، ثم كرر النمط؛ أول قاعدة كاملة الدورة تعلّمك قالب الباقي كله.",
          ],
          en: [
            "Organize the pack folder: rules, docs for use cases, tests for test results, and a README describing the pack, version, and acceptance criteria. One tracking table with six rows: rule, technique, source, both test states, expected noise, owner. A table readable in a minute beats six documents with no map.",
            "Start with a rule you know well from the Sigma lesson, validate and test it positive and negative, then repeat the pattern; the first full-cycle rule teaches you the template for all the rest.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جدول تتبع حزمة كشف: حالة اختبار كل قاعدة\npack = [\n    {"rule": "brute-force", "technique": "T1110", "pos": True, "neg": True},\n    {"rule": "password-spraying", "technique": "T1110.003", "pos": True, "neg": False},\n    {"rule": "powershell-encoded", "technique": "T1059.001", "pos": True, "neg": True},\n    {"rule": "admin-created-offhours", "technique": "T1136", "pos": True, "neg": True},\n    {"rule": "run-key-persistence", "technique": "T1547.001", "pos": True, "neg": True},\n    {"rule": "exfiltration-volume", "technique": "T1048", "pos": False, "neg": False},\n]\nfor r in pack:\n    state = "READY" if r["pos"] and r["neg"] else "INCOMPLETE"\n    print(f"{r[\'rule\']:24s} {r[\'technique\']:10s} {state}")\nready = sum(1 for r in pack if r["pos"] and r["neg"])\nprint(f"pack readiness: {ready}/{len(pack)} rules fully tested")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) ست قواعد بحالتي اختبار كل منها. (2) جاهزية القاعدة باجتماع الإيجابي والسلبي. (3) أربع من ست جاهزة في المثال؛ قاعدتان ناقصتان تمنعان إعلان قبول الحزمة حتى تكتملا.",
            en: "Line by line: (1) six rules with both test states. (2) readiness requires positive and negative together. (3) four of six ready in the example; two incomplete rules block pack acceptance until finished.",
          },
          expectedOutput:
            "brute-force              T1110      READY\npassword-spraying        T1110.003  INCOMPLETE\npowershell-encoded       T1059.001  READY\nadmin-created-offhours   T1136      READY\nrun-key-persistence      T1547.001  READY\nexfiltration-volume      T1048      INCOMPLETE\npack readiness: 4/6 rules fully tested",
        },
      },
      {
        title: {
          ar: "اختبار إيجابي وسلبي بأمان",
          en: "Safe positive and negative testing",
        },
        paragraphs: {
          ar: [
            "توليد أحداث الاختبار بريء ومقصود: محاولات دخول فاشلة بحساب تجريبي، وإنشاء حساب تجريبي ثم حذفه، وتشغيل PowerShell بأمر مرمّز بريء يطبع تحية، وحجم صادر لخادم مختبرك الداخلي. كل توليد في شبكة معزولة وبلقطة وبتوثيق وقت ومخرجات. لا أدوات هجوم حقيقية ولا بيانات حقيقية ولا أهداف خارج مختبرك في هذا المشروع.",
            "الاختبار السلبي حدث بريء مشابه: دخول ناجح عادي، وإنشاء حساب بلا صلاحية مدير ظهرًا، وPowerShell بلا ترميز. إن نبّهت القاعدة على السلبي فهي أوسع من فرضيتها وتحتاج سياقًا قبل القبول.",
          ],
          en: [
            "Test event generation is benign and deliberate: failed logons with a test account, creating then deleting a test account, running PowerShell with a benign encoded command printing a greeting, outbound volume to your internal lab server. All generation in an isolated network, with snapshot, documented time and output. No real attack tools, real data, or targets outside your lab in this project.",
            "The negative test is a similar benign event: ordinary successful logon, non-admin account created at midday, PowerShell without encoding. If the rule alerts on the negative, it is broader than its hypothesis and needs context before acceptance.",
          ],
        },
        table: {
          title: {
            ar: "قرار: معايير قبول الحزمة",
            en: "Decision: pack acceptance criteria",
          },
          headers: {
            ar: ["العنصر", "معيار القبول", "الدليل"],
            en: ["Element", "Acceptance criterion", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "القواعد الست",
                "صيغة محققة ووثيقة لكل قاعدة",
                "ملفات قواعد ووثائق ونتائج تحقق",
              ],
              cellsEn: [
                "Six rules",
                "Validated syntax and document per rule",
                "Rule files, documents, validation results",
              ],
            },
            {
              cellsAr: [
                "الاختبارات",
                "12 اختبارًا إيجابيًا وسلبيًا ناجحًا",
                "مخرجات حرفية ووقت كل اختبار",
              ],
              cellsEn: [
                "Tests",
                "12 passing positive and negative tests",
                "Literal output and time per test",
              ],
            },
            {
              cellsAr: [
                "التغطية",
                "4 تكتيكات ATT&CK على الأقل",
                "جدول تتبع بتقنية كل قاعدة",
              ],
              cellsEn: [
                "Coverage",
                "At least 4 ATT&CK tactics",
                "Tracking table with each rule's technique",
              ],
            },
            {
              cellsAr: [
                "الضجيج",
                "متوقع أسبوعي مكتوب لكل قاعدة",
                "قياس تاريخي وخطة ضبط أولى",
              ],
              cellsEn: [
                "Noise",
                "Written weekly expectation per rule",
                "Historical measurement and first tuning plan",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إصدار الحزمة وتقرير الحدود",
          en: "Pack versioning and limits report",
        },
        paragraphs: {
          ar: [
            "سمِّ إصدارك الأول v1.0.0 واكتب سجل تغييرات: ما أُضيف وما اختُبر وما عُرف ضجيجه. تقرير حدودك يذكر بصدق: بيانات مختبر لا بيئة حقيقية، وضجيج تقديري لا مقاس إنتاجيًا، وتقنيات لم تُغطَّ بعد وأولويتها التالية. حزمة بحدود معلنة منتج مهني؛ حزمة تدعي الكمال عرض بيعي.",
            "احفظ الحزمة في Git محليًا على الأقل بتاريخ تغييرات؛ درس الكشف كشيفرة في الوحدة الثالثة سيبني خط أنابيب آليًا فوق هذا الأساس مباشرة.",
          ],
          en: [
            "Name your first version v1.0.0 and write a changelog: what was added, tested, and known-noise. Your limits report honestly states: lab data not a real environment, estimated not production-measured noise, techniques not yet covered and their next priority. A pack with declared limits is a professional product; a pack claiming perfection is a sales pitch.",
            "Keep the pack in local Git at least with change history; the detection-as-code lesson in Unit 3 builds an automated pipeline directly on this foundation.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "توليد اختبار بريء في مختبر معزول فقط",
            en: "Benign test generation in an isolated lab only",
          },
          body: {
            ar: "أحداث تجريبية بحسابات مخترعة وشبكة معزولة ولقطة استرجاع؛ لا أهداف خارج مختبرك ولا بيانات حقيقية في أي اختبار.",
            en: "Test events with invented accounts, isolated network, and snapshot; no targets outside your lab and no real data in any test.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "اختبار إيجابي فقط", en: "Positive test only" },
        body: {
          ar: "قاعدة تصيد كل شيء تنجح إيجابيًا وتغرق إنتاجيًا؛ السلبي يكشف اتساعها قبل المحللين.",
          en: "A rule catching everything passes positively and floods production; the negative reveals breadth before analysts do.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "حزمة بلا إصدار وسجل تغييرات",
          en: "Pack without version and changelog",
        },
        body: {
          ar: "لا تعرف أي نسخة تعمل أين ولا متى تغير منطق؛ إصدار وتاريخ شرط صيانة.",
          en: "You cannot know which version runs where or when logic changed; version and history gate maintenance.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب جاهزية حزمتك", en: "Compute your pack readiness" },
        prompt: {
          ar: "ست قواعد: خمس كاملة الاختبارين وواحدة إيجابية فقط. احسب نسبة الجاهزية واذكر قرار القبول.",
          en: "Six rules: five fully tested, one positive-only. Compute readiness ratio and state the acceptance decision.",
        },
        solution: {
          language: "python",
          code: '# جاهزية حزمة: قواعد كاملة الاختبارين من الكل\nready, total = 5, 6\nprint(f"readiness={ready/total:.0%}")\nprint("decision: not accepted until the sixth rule passes its negative test")',
          explanation: {
            ar: "جاهزية 83% لا تعني قبولًا؛ معيار الحزمة ست كاملة، والناقصة تمنع الإعلان حتى تكتمل.",
            en: "83% readiness is not acceptance; the pack criterion is six complete, and the incomplete one blocks declaration.",
          },
        },
      },
      {
        title: { ar: "اكتب اختبارًا سلبيًا", en: "Write a negative test" },
        prompt: {
          ar: "لقاعدة PowerShell مرمّز اكتب حدثًا سلبيًا بريئًا مشابهًا والنتيجة المتوقعة وسببها.",
          en: "For the encoded-PowerShell rule write a similar benign negative event, expected result, and reason.",
        },
        solution: {
          language: "text",
          code: 'الحدث: powershell.exe -Command "Get-Date" من حساب مدير على خادم إدارة ظهرًا.\nالمتوقع: لا تنبيه، لأن سطر الأوامر بلا علامة ترميز -enc فلا يطابق اختيار القاعدة.\nإن نبّهت القاعدة فمنطقها أوسع من فرضيتها ويحتاج إصلاحًا.\nEvent without -enc must not alert; if it does, logic is over-broad.',
          explanation: {
            ar: "سلبي جيد مشابه بما يكفي ليختبر حدود القاعدة فعلًا، لا حدث بعيد لا يطابق شيئًا أصلًا.",
            en: "A good negative is similar enough to truly test rule boundaries, not a distant event matching nothing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حزمة كشف منتج بإصدار ووثائق واختبارات لا ملفات مبعثرة.",
      "ست قواعد عبر هوية وتنفيذ وثبات وشبكة بأربعة تكتيكات.",
      "اختبار إيجابي وسلبي لكل قاعدة وضجيج أسبوعي متوقع مكتوب.",
      "حدود معلنة بصدق وإصدار وسجل تغييرات أساس الوحدة الثالثة.",
    ],
    takeawaysEn: [
      "A detection pack is a versioned product with documents and tests, not scattered files.",
      "Six rules across identity, execution, persistence, and network in four tactics.",
      "Positive and negative test per rule with written expected weekly noise.",
      "Honestly declared limits, version, and changelog ground Unit 3.",
    ],
    glossary: [
      {
        term: "Detection Pack",
        termAr: "حزمة الكشف",
        definition: {
          ar: "مجموعة قواعد منظمة بإصدار ووثائق واختبارات تنشر كمنتج واحد.",
          en: "Organized rule set with version, documents, and tests deployed as one product.",
        },
      },
      {
        term: "Positive Test",
        termAr: "الاختبار الإيجابي",
        definition: {
          ar: "توليد حدث مستهدف بأمان والتأكد أن القاعدة تنبّه عليه.",
          en: "Safely generating the target event and confirming the rule alerts.",
        },
      },
      {
        term: "Negative Test",
        termAr: "الاختبار السلبي",
        definition: {
          ar: "حدث بريء مشابه يجب ألا تنبّه عليه القاعدة أو بضجيج مقاس.",
          en: "A similar benign event the rule must not alert on, or only with measured noise.",
        },
      },
      {
        term: "Changelog",
        termAr: "سجل التغييرات",
        definition: {
          ar: "توثيق ما أضيف وتغير في كل إصدار من الحزمة وتاريخه.",
          en: "Documentation of what was added and changed in each pack version.",
        },
      },
      {
        term: "Readiness",
        termAr: "الجاهزية",
        definition: {
          ar: "نسبة قواعد كاملة الاختبار والتوثيق من كل قواعد الحزمة.",
          en: "Ratio of fully tested and documented rules among all pack rules.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# مختبر المشروع: فحص قبول حزمة كشف آلي مبسط\n# python3 pack_acceptance.py  (عدّل بنتائجك الحقيقية)\npack = {"rules": 6, "tests_passed": 12, "tactics": 4,\n        "noise_documented": 6, "limits_stated": True}\naccepted = (pack["rules"] == 6 and pack["tests_passed"] == 12\n            and pack["tactics"] >= 4 and pack["noise_documented"] == 6\n            and pack["limits_stated"])\nprint("PACK v1.0.0 ACCEPTED" if accepted else "PACK INCOMPLETE")',
    quiz: [
      {
        questionAr: "لماذا اختبار سلبي لكل قاعدة؟",
        questionEn: "Why a negative test for every rule?",
        optionsAr: [
          "ليكشف اتساع القاعدة المفرط قبل إغراق المحللين",
          "ليطول تقرير المشروع ويبدو أكثر احترافية",
          "لأن الاختبار الإيجابي ممنوع في المختبرات",
          "لاستبدال وثيقة حالة الاستخدام بالكامل نهائيًا بحسب ما تقوله الواجهة في لحظتها الأولى",
        ],
        optionsEn: [
          "To reveal rule over-breadth before flooding analysts",
          "To lengthen the project report and look more professional",
          "Because positive testing is forbidden in labs",
          "To replace the use-case document completely forever according to what the interface says at first glance",
        ],
        answer: 0,
        explanationAr: "السلبي يختبر حدود القاعدة ضد بريء مشابه.",
        explanationEn:
          "The negative tests rule boundaries against similar benign events.",
      },
      {
        questionAr: "حزمة الكشف المهنية تتميز بـ؟",
        questionEn: "A professional detection pack is distinguished by?",
        optionsAr: [
          "ملفات مبعثرة في مجلد شخصي بلا أسماء واضحة",
          "إصدار ووثائق واختبارات وسجل تغييرات وحدود معلنة",
          "قواعد كثيرة جدًا بلا وثائق أو اختبارات أبدًا دون حاجة لفحص بيانات أو سياق إضافي أبدًا",
          "سرية كاملة حتى عن محللي الفريق أنفسهم",
        ],
        optionsEn: [
          "Scattered files in a personal folder with unclear names",
          "Version, documents, tests, changelog, and declared limits",
          "Very many rules with no documents or tests ever with no need to check extra data or context ever",
          "Complete secrecy even from the team's own analysts",
        ],
        answer: 1,
        explanationAr: "منتج منظم بإصدار ودليل وحدود، لا كومة ملفات.",
        explanationEn:
          "An organized product with version, evidence, and limits, not a file pile.",
      },
      {
        questionAr: "جاهزية حزمة خمس من ست قواعد كاملة. قرار القبول؟",
        questionEn:
          "Pack readiness five of six rules complete. Acceptance decision?",
        optionsAr: [
          "مقبولة لأن الأغلبية كافية دائمًا بلا نقاش",
          "مرفوضة نهائيًا وتحذف الحزمة كلها فورًا",
          "غير مقبولة حتى تكتمل القاعدة السادسة اختبارًا",
          "مقبولة بشرط إخفاء القاعدة الناقصة من التقرير في بيئة العمل المعتادة دون تحقق إضافي",
        ],
        optionsEn: [
          "Accepted, because majority always suffices without debate",
          "Rejected forever and the whole pack deleted immediately",
          "Not accepted until the sixth rule completes testing",
          "Accepted if the incomplete rule is hidden from the report in the usual work environment without extra checking",
        ],
        answer: 2,
        explanationAr: "معيار القبول ست كاملة؛ الناقصة تمنع الإعلان حتى تكتمل.",
        explanationEn:
          "Acceptance criterion is six complete; the incomplete blocks declaration.",
      },
      {
        questionAr: "توليد أحداث اختبار المشروع يكون؟",
        questionEn: "Project test event generation is?",
        optionsAr: [
          "على شبكة صاحب العمل لإثبات الواقعية الكاملة كما يبدو من أول نظرة سريعة على التنبيه",
          "بأدوات هجوم حقيقية على أهداف خارجية مفتوحة",
          "ببيانات عملاء حقيقية لقياس ضجيج دقيق",
          "بريئًا بحسابات مخترعة في مختبر معزول موثق",
        ],
        optionsEn: [
          "On the employer's network to prove full realism as it appears from a first quick look at the alert",
          "With real attack tools on open external targets",
          "With real customer data to measure precise noise",
          "Benign, with invented accounts in a documented isolated lab",
        ],
        answer: 3,
        explanationAr: "بريء ومخترع ومعزول وموثق، بلا استثناءات.",
        explanationEn:
          "Benign, invented, isolated, documented — no exceptions.",
      },
    ],
  },
];
