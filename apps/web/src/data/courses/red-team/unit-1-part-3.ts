import type { CourseLesson } from "@/data/course-types";

export const redTeamUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "building-isolated-lab",
    titleAr:
      "بناء مختبر معزول آمن (Building an Isolated Lab): بيئتك الخاصة للتدريب المشروع",
    titleEn:
      "Building a Safe Isolated Lab: Your Own Environment for Legitimate Practice",
    summaryAr:
      "كل تدريب هذا الكورس في مختبر تملكه: أجهزة افتراضية (Virtual Machines) على شبكة معزولة، لقطات (Snapshots)، مختبر دليل نشط (Active Directory) محلي بمفهوم GOAD، وقواعد سلامة تمنع تسرب أي نشاط لشبكتك المنزلية أو الإنترنت.",
    summaryEn:
      "All practice in this course happens in a lab you own: virtual machines on an isolated network, snapshots, a local Active Directory lab in the GOAD spirit, and safety rules preventing any activity leaking to your home network or the internet.",
    duration: "75 دقيقة",
    source: "https://github.com/Orange-Cyberdefense/GOAD",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "تصميم مختبر افتراضي معزول: مضيف، شبكة داخلية، أجهزة أدوار منفصلة.",
      "شرح اللقطات والنسخ الاحتياطي وإعادة البناء كعادة سلامة.",
      "وصف مختبر Active Directory محلي بمفهوم GOAD دون أي هدف خارجي.",
      "تطبيق قواعد سلامة: لا جسر لشبكة المنزل، لا بيانات حقيقية، تحديث مضبوط.",
      "جرد مختبرك برمجيًا والتحقق من عزلته وقواعده.",
    ],
    objectivesEn: [
      "Design an isolated virtual lab: host, internal network, separated role machines.",
      "Explain snapshots, backup, and rebuild as a safety habit.",
      "Describe a local Active Directory lab in the GOAD spirit with no external target.",
      "Apply safety rules: no bridge to home network, no real data, controlled updates.",
      "Inventory your lab in code and verify its isolation rules.",
    ],
    explanationAr: [
      "الجهاز الافتراضي (Virtual Machine - VM) حاسوب كامل يعمل برمجيًا داخل حاسوبك الحقيقي (المضيف Host)، يديره برنامج مشرف افتراضي (Hypervisor) مثل VirtualBox أو VMware Workstation أو Hyper-V. تبني به مختبرًا: جهاز مدافع بسجلات وأدوات مراقبة، وجهاز أو جهازان يمثلان بيئة شركة وهمية، وكلها على شبكة افتراضية داخلية (Internal Network) لا ترى شبكة منزلك ولا الإنترنت. العزل هو ما يجعل التجربة مشروعة وآمنة: ما يحدث في المختبر يبقى في المختبر، ولا يمس أجهزة أسرتك أو جيرانك أو أي خدمة خارجية.",
      "اللقطة (Snapshot) صورة لحالة الجهاز الافتراضي في لحظة، تعود إليها بعد أي تجربة لحالة نظيفة معروفة. عادة المحترف: لقطة نظيفة بعد البناء، لقطة قبل كل تجربة، وتوثيق إصدارات الأنظمة والأدوات. مختبر دليل نشط (Active Directory - AD) محلي — خدمة مايكروسوفت لإدارة هويات وصلاحيات شبكات الشركات — يبنيه كثيرون بمفهوم مشروع GOAD مفتوح المصدر الذي ينشئ بيئة AD وهمية متعمدة الضعف للتدريب داخل مختبرك فقط. القيمة تعليمية: تفهم كيف ترتبط الحسابات والمجموعات والصلاحيات، وكيف يراها المدافع في السجلات، دون لمس شبكة شركة حقيقية أبدًا.",
      "قواعد سلامة لا تُكسر: (1) شبكة المختبر داخلية معزولة، لا وضع جسر (Bridged) على شبكة المنزل. (2) لا بيانات حقيقية ولا حساباتك الشخصية داخل المختبر؛ حسابات وهمية بأسماء واضحة. (3) تحديثات وتنزيل أدوات في أوقات مضبوطة ثم عودة للعزل، ومن مصادر رسمية فقط. (4) كلمات مرور مختبر فريدة لا تشبه كلماتك الحقيقية. (5) إيقاف المختبر عند عدم الاستخدام ونسخ احتياطي لوصفات البناء لا لبيانات حساسة. مختبر منضبط بهذه القواعد هو ما يميز متدربًا مهنيًا عن عبث خطير، وهو شرط أخلاقي وقانوني لكل ما يأتي في الكورس.",
    ],
    explanationEn: [
      "A virtual machine (VM) is a complete computer running in software inside your real computer (the host), managed by a hypervisor such as VirtualBox, VMware Workstation, or Hyper-V. With it you build a lab: a defender machine with logs and monitoring tools, and one or two machines representing a fictional company environment, all on an internal virtual network that sees neither your home network nor the internet. Isolation makes practice legitimate and safe: what happens in the lab stays in the lab, touching neither family devices, neighbors, nor any external service.",
      "A snapshot is an image of a VM's state at a moment, restored after any experiment to a known clean state. Professional habit: a clean snapshot after building, one before each experiment, and documented system and tool versions. A local Active Directory (AD) lab — Microsoft's service managing identities and permissions in corporate networks — is often built in the spirit of the open-source GOAD project, creating a deliberately vulnerable fictional AD environment for training inside your lab only. The value is educational: understanding how accounts, groups, and permissions connect, and how defenders see them in logs, without ever touching a real company network.",
      "Safety rules never broken: (1) lab network internal and isolated, never bridged to the home network. (2) No real data or personal accounts inside the lab; fictional accounts with clear names. (3) Updates and tool downloads at controlled times, then back to isolation, from official sources only. (4) Unique lab passwords unlike your real ones. (5) Power the lab off when unused and back up build recipes, not sensitive data. A lab disciplined by these rules distinguishes a professional trainee from dangerous tinkering, and is an ethical and legal condition for everything later in this course.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم مختبر بداية بثلاثة أجهزة",
          en: "Designing a starter lab with three machines",
        },
        paragraphs: {
          ar: [
            "ابدأ صغيرًا: (1) جهاز مدافع Linux بسجلات وأدوات تحليل. (2) خادم وهمي يمثل خدمة شركة. (3) محطة عمل وهمية لمستخدم تجريبي. كلها على شبكة داخلية واحدة بعناوين ثابتة موثقة في جدول مختبرك، وذاكرة وقرص بحسب قدرة مضيفك؛ مختبر صغير يعمل خير من كبير لا يقلع. وثّق كل جهاز: الاسم، الدور، النظام وإصداره، العنوان، تاريخ اللقطة النظيفة.",
            "إن ضعفت إمكانيات جهازك، ابدأ بجهاز واحد ومختبرات حسابية كدروس هذا الكورس، وأضف أجهزة تدريجيًا. لا تستأجر خوادم سحابية للتدريب الهجومي المفاهيمي دون قراءة شروط المزود وتصريحه؛ المختبر المحلي المعزول أبسط قانونيًا وأرخص.",
          ],
          en: [
            "Start small: (1) a Linux defender machine with logs and analysis tools. (2) a fictional server representing a company service. (3) a fictional workstation for a test user. All on one internal network with documented static addresses in your lab table, memory and disk sized to your host; a small lab that runs beats a large one that will not boot. Document each machine: name, role, OS and version, address, clean-snapshot date.",
            "If your hardware is modest, start with one machine and computational labs like this course's, adding machines gradually. Do not rent cloud servers for conceptual offensive practice without reading the provider's terms and authorization; a local isolated lab is legally simpler and cheaper.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "مختبر AD محلي بمفهوم GOAD: لماذا وكيف بأمان",
          en: "A local AD lab in the GOAD spirit: why and how safely",
        },
        paragraphs: {
          ar: [
            "بيئات الشركات تعتمد Active Directory للهويات، وفهمه دفاعيًا ضروري: كيف تُنشأ الحسابات والمجموعات، كيف تُمنح الصلاحيات، ما السجلات التي تظهر عند تسجيل الدخول وتغيير الصلاحيات. مشروع GOAD يبني بيئة AD وهمية متعددة الأجهزة بإعدادات ضعيفة متعمدة للتدريب، داخل مختبرك المعزول حصرًا. تتعلم قراءة العلاقات والصلاحيات كما يقرأها المدافع، وتصمم كشفًا لشذوذها، دون أي اتصال بشبكة حقيقية.",
            "تحذير صريح: إعدادات ضعيفة متعمدة مكانها المختبر المعزول فقط؛ نسخها لشبكة حقيقية أو تعريض مختبرك للإنترنت يحوله هدفًا فعليًا. اعزل، لقطة نظيفة، حسابات وهمية، وإيقاف عند الانتهاء.",
          ],
          en: [
            "Corporate environments rely on Active Directory for identities, and understanding it defensively is essential: how accounts and groups are created, how permissions are granted, what logs appear at logon and permission change. The GOAD project builds a fictional multi-machine AD environment with deliberately weak settings for training, inside your isolated lab exclusively. You learn to read relationships and permissions as a defender reads them and design detection for their anomalies, with no connection to any real network.",
            "Explicit warning: deliberately weak settings belong only in the isolated lab; copying them to a real network or exposing your lab to the internet turns it into a real target. Isolate, clean snapshot, fictional accounts, power off when done.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: جرد مختبر والتحقق من قواعد عزلته",
          en: "Safe hands-on lab: lab inventory and isolation-rule verification",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# جرد مختبر معزول: أجهزة وأدوار وفحص قواعد السلامة قبل أي تجربة\nlab = [\n    {"name": "defender-01", "role": "logs-and-analysis", "network": "internal"},\n    {"name": "lab-server-01", "role": "fictional-service", "network": "internal"},\n    {"name": "lab-ws-01", "role": "fictional-workstation", "network": "internal"},\n]\nfor vm in lab:\n    print(f"{vm[\'name\']}: {vm[\'role\']} on {vm[\'network\']}")\nisolated = all(vm["network"] == "internal" for vm in lab)\nprint("machines=", len(lab), "fully_isolated=", isolated)\nprint("ready_for_practice=", isolated and len(lab) >= 2)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قائمة أجهزة المختبر بأسماء وأدوار وشبكة كل منها. (2-3) طباعة الجرد. (4) فحص أن كل جهاز على شبكة داخلية معزولة؛ جهاز واحد بوضع جسر يبطل العزل كله. (5) عدد الأجهزة وحالة العزل. (6) الجاهزية للتدريب مشروطة بالعزل الكامل. جرّب تغيير شبكة جهاز إلى bridged ولاحظ إغلاق بوابة الجاهزية: هكذا تُترجم قواعد السلامة لفحص لا يُنسى.",
            en: "Line by line: (1) lab machines with names, roles, networks. (2-3) print the inventory. (4) check every machine is on an internal isolated network; one bridged machine voids all isolation. (5) machine count and isolation state. (6) practice readiness conditioned on full isolation. Try changing one network to bridged and watch the readiness gate close: that is how safety rules become an unforgettable check.",
          },
          expectedOutput:
            "defender-01: logs-and-analysis on internal\nlab-server-01: fictional-service on internal\nlab-ws-01: fictional-workstation on internal\nmachines= 3 fully_isolated= True\nready_for_practice= True",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: قرارات بناء مختبر آمن",
          en: "Decision table: safe lab-building decisions",
        },
        headers: {
          ar: ["القرار", "الاختيار الآمن", "لماذا"],
          en: ["Decision", "Safe choice", "Why"],
        },
        rows: [
          {
            cellsAr: [
              "وضع الشبكة",
              "داخلية معزولة (Internal)",
              "لا تسرب لشبكة المنزل أو الإنترنت",
            ],
            cellsEn: [
              "Network mode",
              "Internal isolated",
              "No leak to home network or internet",
            ],
          },
          {
            cellsAr: [
              "الحسابات والبيانات",
              "وهمية بأسماء واضحة",
              "لا تعريض لبيانات أو حسابات حقيقية",
            ],
            cellsEn: [
              "Accounts and data",
              "Fictional, clearly named",
              "No exposure of real data or accounts",
            ],
          },
          {
            cellsAr: [
              "قبل كل تجربة",
              "لقطة نظيفة موثقة",
              "عودة مضمونة لحالة معروفة",
            ],
            cellsEn: [
              "Before each experiment",
              "Documented clean snapshot",
              "Guaranteed return to a known state",
            ],
          },
          {
            cellsAr: [
              "تنزيل الأدوات",
              "مصادر رسمية ووقت مضبوط",
              "تقليل مخاطر سلسلة الإمداد والتعرض",
            ],
            cellsEn: [
              "Tool downloads",
              "Official sources, controlled time",
              "Reduce supply-chain and exposure risk",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع جسر على شبكة المنزل",
          en: "Bridging to the home network",
        },
        body: {
          ar: "جسر واحد يجعل مختبرك الضعيف متعمدًا جزءًا من شبكة أسرتك وهدفًا محتملًا. شبكة داخلية معزولة دائمًا، وتحقق قبل كل تشغيل.",
          en: "One bridge makes your deliberately weak lab part of your family network and a potential target. Internal isolated network always, verified before each run.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حسابات وبيانات حقيقية في المختبر",
          en: "Real accounts and data in the lab",
        },
        body: {
          ar: "بريدك أو كلمات مرورك الحقيقية داخل بيئة ضعيفة متعمدة مخاطرة بلا أي فائدة تعليمية. وهمي فقط، وكلمات فريدة للمختبر.",
          en: "Your real mail or passwords inside a deliberately weak environment is risk with no learning benefit. Fictional only, unique lab passwords.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "جدول مختبرك على الورق",
          en: "Your lab table on paper",
        },
        prompt: {
          ar: "صمم مختبر بداية: ثلاثة أجهزة بأدوار وعناوين داخلية وإصدارات ولقطات، وقواعد سلامة خمسًا موقعة منك لنفسك.",
          en: "Design a starter lab: three machines with roles, internal addresses, versions, snapshots, and five safety rules signed by you to yourself.",
        },
        requirements: {
          ar: ["ثلاثة أجهزة موثقة", "خمس قواعد سلامة صريحة"],
          en: ["Three documented machines", "Five explicit safety rules"],
        },
        hint: {
          ar: "استخدم تصميم قسم الدرس الأول نقطة بداية وعدّله لقدرة جهازك.",
          en: "Use the first section's design as a start and adapt to your hardware.",
        },
        solution: {
          language: "text",
          code: "defender-01 | Linux | 10.10.10.10 | لقطة نظيفة بعد البناء\nlab-server-01 | خدمة وهمية | 10.10.10.20 | لقطة نظيفة\nlab-ws-01 | محطة وهمية | 10.10.10.30 | لقطة نظيفة\nالقواعد: شبكة داخلية فقط، بيانات وهمية، لقطة قبل تجربة، مصادر رسمية، إيقاف عند الانتهاء.",
          explanation: {
            ar: "جدول موثق يجعل إعادة بناء مختبرك بعد أي عطل عمل دقائق لا أيامًا.",
            en: "A documented table makes rebuilding your lab after any failure minutes, not days.",
          },
        },
      },
      {
        title: {
          ar: "فحص عزل موسع",
          en: "Extended isolation check",
        },
        prompt: {
          ar: "وسّع شيفرة المختبر لفحص غياب بيانات حقيقية ووجود لقطة لكل جهاز.",
          en: "Extend the lab code to check no real data and a snapshot per machine.",
        },
        requirements: {
          ar: ["فحصان إضافيان مطبوعان", "جاهزية مشروطة بالكل"],
          en: ["Two extra checks printed", "Readiness conditioned on all"],
        },
        hint: {
          ar: "أضف حقلين لكل جهاز وافحصهما بـall.",
          en: "Add two fields per machine and check with all().",
        },
        solution: {
          language: "python",
          code: "# فحص سلامة موسع للمختبر\nlab = [\n {'name':'defender-01','network':'internal','snapshot':True,'real_data':False},\n {'name':'lab-ws-01','network':'internal','snapshot':True,'real_data':False},\n]\nisolated = all(v['network']=='internal' for v in lab)\nsnaps = all(v['snapshot'] for v in lab)\nclean = all(not v['real_data'] for v in lab)\nprint(f'isolated={isolated} snapshots={snaps} no_real_data={clean}')\nprint('ready=', isolated and snaps and clean)",
          explanation: {
            ar: "المخرجات كلها True وجاهزية True؛ أي شرط ناقص يغلق البوابة.",
            en: "All outputs True and ready True; any missing condition closes the gate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المختبر المعزول شرط مشروعية وسلامة لكل تدريب، لا رفاهية.",
      "شبكة داخلية، بيانات وهمية، لقطات نظيفة، مصادر رسمية، إيقاف عند الانتهاء.",
      "مختبر AD محلي بمفهوم GOAD يعلم قراءة الهويات والصلاحيات دفاعيًا داخل عزلك فقط.",
      "وثّق أجهزتك وإصداراتك؛ إعادة البناء السريعة جزء من الاحتراف.",
    ],
    takeawaysEn: [
      "An isolated lab is a legitimacy and safety condition for all practice, not a luxury.",
      "Internal network, fictional data, clean snapshots, official sources, power off when done.",
      "A local AD lab in the GOAD spirit teaches reading identities and permissions defensively, inside your isolation only.",
      "Document machines and versions; fast rebuild is part of professionalism.",
    ],
    glossary: [
      {
        term: "Virtual Machine (VM)",
        termAr: "الجهاز الافتراضي",
        definition: {
          ar: "حاسوب كامل يعمل برمجيًا داخل مضيف يديره مشرف افتراضي.",
          en: "A complete computer running in software inside a host managed by a hypervisor.",
        },
      },
      {
        term: "Hypervisor",
        termAr: "المشرف الافتراضي",
        definition: {
          ar: "برنامج ينشئ الأجهزة الافتراضية ويدير مواردها وشبكاتها.",
          en: "Software creating virtual machines and managing their resources and networks.",
        },
      },
      {
        term: "Snapshot",
        termAr: "اللقطة",
        definition: {
          ar: "صورة حالة جهاز افتراضي تعود إليها لحالة نظيفة معروفة.",
          en: "An image of VM state you restore to a known clean state.",
        },
      },
      {
        term: "Active Directory (AD)",
        termAr: "الدليل النشط",
        definition: {
          ar: "خدمة مايكروسوفت لإدارة هويات وصلاحيات شبكات الشركات.",
          en: "Microsoft's service managing identities and permissions in corporate networks.",
        },
      },
      {
        term: "GOAD",
        termAr: "مشروع GOAD",
        definition: {
          ar: "بيئة AD وهمية مفتوحة المصدر ضعيفة متعمدة للتدريب في مختبر معزول.",
          en: "An open-source fictional, deliberately weak AD environment for isolated-lab training.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# جرد مختبر معزول: أجهزة وأدوار وفحص قواعد السلامة قبل أي تجربة\nlab = [\n    {"name": "defender-01", "role": "logs-and-analysis", "network": "internal"},\n    {"name": "lab-server-01", "role": "fictional-service", "network": "internal"},\n    {"name": "lab-ws-01", "role": "fictional-workstation", "network": "internal"},\n]\nfor vm in lab:\n    print(f"{vm[\'name\']}: {vm[\'role\']} on {vm[\'network\']}")\nisolated = all(vm["network"] == "internal" for vm in lab)\nprint("machines=", len(lab), "fully_isolated=", isolated)\nprint("ready_for_practice=", isolated and len(lab) >= 2)',
    quiz: [
      {
        questionAr: "وضع شبكة المختبر الصحيح:",
        questionEn: "The correct lab network mode:",
        optionsAr: [
          "داخلية معزولة",
          "جسر على شبكة المنزل",
          "مفتوحة للإنترنت دائمًا",
          "شبكة الجيران، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Internal isolated",
          "Bridged to home network",
          "Always open to internet",
          "Neighbor's network, regardless of data source, detection state, or current response time",
        ],
        answer: 0,
        explanationAr: "العزل الداخلي يمنع تسرب النشاط أو التعرض خارج المختبر.",
        explanationEn:
          "Internal isolation prevents activity leaking or exposure outside the lab.",
      },
      {
        questionAr: "فائدة اللقطة النظيفة:",
        questionEn: "The benefit of a clean snapshot:",
        optionsAr: [
          "زيادة ذاكرة المضيف، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "عودة لحالة معروفة بعد تجربة",
          "إخفاء المختبر، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "تسريع الإنترنت، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "More host memory, regardless of data source, detection state, or current response time",
          "Return to a known state after an experiment",
          "Hiding the lab, in all cases without any exception or later verification",
          "Faster internet, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 1,
        explanationAr: "اللقطة قبل التجربة تضمن استعادة نظيفة موثقة.",
        explanationEn:
          "A pre-experiment snapshot guarantees a documented clean restore.",
      },
      {
        questionAr: "بيانات المختبر يجب أن تكون:",
        questionEn: "Lab data must be:",
        optionsAr: [
          "كلمات مرورك الحقيقية",
          "بيانات عملاء حقيقية",
          "وهمية بأسماء واضحة",
          "بريدك الشخصي، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Your real passwords",
          "Real customer data",
          "Fictional, clearly named",
          "Your personal mail, regardless of data source, detection state, or current response time",
        ],
        answer: 2,
        explanationAr: "لا حقيقي داخل بيئة ضعيفة متعمدة أبدًا.",
        explanationEn:
          "Nothing real inside a deliberately weak environment, ever.",
      },
      {
        questionAr: "مختبر GOAD مكانه:",
        questionEn: "A GOAD lab belongs:",
        optionsAr: [
          "على خادم شركة حقيقي",
          "منشورًا على الإنترنت",
          "على شبكة مقهى",
          "في مختبرك المعزول فقط",
        ],
        optionsEn: [
          "On a real company server",
          "Published on the internet",
          "On cafe Wi-Fi",
          "In your isolated lab only",
        ],
        answer: 3,
        explanationAr: "إعدادات ضعيفة متعمدة لا تخرج من العزل أبدًا.",
        explanationEn: "Deliberately weak settings never leave isolation.",
      },
    ],
  },
  {
    slug: "emulation-planning-unit-project",
    titleAr:
      "تخطيط محاكاة الخصم ومشروع الوحدة (Emulation Planning & Unit Project): من ملف خصم إلى خطة قابلة للتنفيذ",
    titleEn:
      "Adversary Emulation Planning and Unit Project: From Profile to Executable Plan",
    summaryAr:
      "تجميع الوحدة الأولى: تحويل ملف خصم وتقنيات ATT&CK ونطاق مصرح إلى خطة محاكاة مكتوبة بخطوات وقياسات كشف وسلامة وإيقاف، ثم مشروع وحدة كامل بخطة اشتباك وهمية تُقيَّم بمعايير واضحة.",
    summaryEn:
      "Unit one synthesis: turning an adversary profile, ATT&CK techniques, and authorized scope into a written emulation plan with steps, detection measures, safety, and stop conditions, then a full unit project: a fictional engagement plan graded by clear criteria.",
    duration: "75 دقيقة",
    source: "https://attack.mitre.org/resources/adversary-emulation-plans/",
    prerequisitesAr: [
      "الدرس السابق في هذا الكورس، وكل مصطلح جديد يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "حاسوب بمحرر نصوص وطرفية (Terminal) وPython 3 للمختبرات الحسابية الآمنة.",
    ],
    prerequisitesEn: [
      "The previous lesson in this course; every new term is explained in Arabic and English at first use.",
      "A computer with a text editor, a terminal, and Python 3 for the safe computational labs.",
    ],
    objectivesAr: [
      "كتابة خطة محاكاة: هدف، خصم، سلسلة تقنيات، قياس كشف، سلامة، إيقاف.",
      "ربط كل خطوة بمصدر بيانات متوقع وتنبيه أو فجوة محتملة.",
      "تقدير زمن وموارد ومخاطر كل خطوة وتوثيق الافتراضات.",
      "مراجعة خطة بمعايير جودة واكتشاف ثغرات تخطيط قبل التنفيذ.",
      "إنجاز مشروع الوحدة: خطة اشتباك وهمية كاملة وتقييمها ذاتيًا.",
    ],
    objectivesEn: [
      "Write an emulation plan: objective, adversary, technique chain, detection measures, safety, stop.",
      "Tie each step to an expected data source and likely alert or gap.",
      "Estimate time, resources, and risk per step and document assumptions.",
      "Review a plan against quality criteria and find planning gaps before execution.",
      "Complete the unit project: a full fictional engagement plan, self-graded.",
    ],
    explanationAr: [
      "خطة محاكاة الخصم (Adversary Emulation Plan) وثيقة تنفيذية تربط كل ما سبق: تصريح ونطاق وقواعد اشتباك، ملف خصم واقعي، هدف قابل للقياس، سلسلة تقنيات ATT&CK موثقة مرتبة منطقيًا، ولكل خطوة: الغرض، مصدر البيانات الذي يجب أن يراها المدافع، التنبيه المتوقع أو الفجوة المحتملة، حد السلامة، وما يُوثق كدليل. تنشر MITRE خطط محاكاة مرجعية لمجموعات موثقة يمكن دراستها كنموذج صياغة. الخطة الجيدة يستطيع فريق آخر تنفيذها وقياسها دون تخمين نية كاتبها.",
      "التخطيط يشمل ما لا يراه الجمهور: جدول زمني بنوافذ نشاط مصرحة، أدوار فريق (قائد، منفذ، موثق، نقطة اتصال تنسيق)، خطة اتصال وإيقاف طارئ، إدارة بيانات الاختبار وحذفها، ومعايير نجاح وفشل معلنة قبل التنفيذ حتى لا تُعاد كتابة النتيجة بعدها. كما يشمل بدائل: إن أُغلق مسار مخطط، ما البديل داخل النطاق؟ وإن ظهر اكتشاف حرج، كيف يُبلَّغ فورًا دون انتظار التقرير؟ هذه الأسئلة في التخطيط أرخص بكثير من ارتجالها أثناء الاشتباك.",
      "مشروع هذه الوحدة تدريب تخطيطي كامل بلا أي نشاط على أنظمة حقيقية: اختر منظمة وهمية، اكتب تصريحًا وقواعد اشتباك مختصرة، ملف خصم من مصدرين، هدفًا قابلًا للقياس، سلسلة ست تقنيات مرقمة بمصادر كشفها، جدول قياس، وقواعد سلامة وإيقاف، ثم قيّم نفسك بمعايير الدرس. هذا المشروع هو قالبك الذي ستعيد استخدامه في الكابستون النهائي بصورة أوسع، فاحتفظ به في دفتر مختبرك وراجعه كلما تعلمت تقنية أو كشفًا جديدًا.",
    ],
    explanationEn: [
      "An adversary emulation plan is an executable document tying everything together: authorization, scope, and rules of engagement; a realistic adversary profile; a measurable objective; a logically ordered chain of documented ATT&CK techniques; and per step: purpose, the data source defenders should see, expected alert or likely gap, safety limit, and evidence to document. MITRE publishes reference emulation plans for documented groups, studyable as formatting models. A good plan can be executed and measured by another team without guessing its author's intent.",
      "Planning includes what audiences never see: a schedule with authorized activity windows, team roles (lead, operator, documenter, deconfliction contact), communication and emergency-stop plans, test-data management and deletion, and success/failure criteria declared before execution so results are not rewritten afterward. It also includes alternatives: if a planned path closes, what is the in-scope alternative? If a critical finding appears, how is it reported immediately without awaiting the report? These questions in planning are far cheaper than improvising them mid-engagement.",
      "This unit's project is a complete planning exercise with no activity on real systems: choose a fictional organization, write miniature authorization and rules of engagement, an adversary profile from two sources, a measurable objective, a chain of six numbered techniques with detection sources, a measurement table, and safety and stop rules, then grade yourself by the lesson's criteria. This project is the template you will reuse more broadly in the final capstone, so keep it in your lab notebook and revisit it whenever you learn a new technique or detection.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل خطة محاكاة قابلة للتنفيذ",
          en: "Structure of an executable emulation plan",
        },
        paragraphs: {
          ar: [
            "اكتب بالترتيب: (1) ملخص تنفيذي بسطرين: من الخصم وما الهدف. (2) تصريح ونطاق وممنوعات وإيقاف. (3) ملف خصم ومصادره. (4) سلسلة خطوات مرقمة بتقنيات ومصادر كشف وحدود سلامة. (5) قياس: ما النجاح، ما الفشل، زمن اكتشاف واحتواء مستهدفان. (6) أدوار وجدول واتصال وتنسيق. (7) بيانات اختبار وحذفها. (8) افتراضات ومخاطر وبدائل. وثيقة بهذا الهيكل تُراجع وتُعتمد قبل أي تنفيذ.",
            "لكل خطوة اسأل سؤال المدافع: أين يجب أن تظهر هذه الخطوة في سجلاتنا؟ إن لم تعرف مصدر البيانات، فالخطوة غير جاهزة للقياس بعد؛ ابحث في صفحة التقنية أو اسأل فريق الكشف في تمرين بنفسجي تحضيري.",
          ],
          en: [
            "Write in order: (1) two-line executive summary: which adversary, what objective. (2) Authorization, scope, prohibitions, stop. (3) Adversary profile and sources. (4) Numbered step chain with techniques, detection sources, safety limits. (5) Measurement: success, failure, target detection and containment times. (6) Roles, schedule, communication, deconfliction. (7) Test data and its deletion. (8) Assumptions, risks, alternatives. A document with this structure is reviewed and approved before any execution.",
            "For each step ask the defender's question: where should this step appear in our logs? If you do not know the data source, the step is not ready to measure yet; research the technique page or ask the detection team in a preparatory purple exercise.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تصريح مكتوب قبل أي خطوة (Authorization First)",
            en: "Written authorization before any step",
          },
          body: {
            ar: "قاعدة ثابتة في هذا الدرس وكل الكورس: لا نشاط إلا بتصريح مكتوب (Written Authorization) ونطاق محدد (Scope) وقواعد اشتباك (Rules of Engagement - RoE) موقعة قبل أي خطوة، وكل تدريب عملي داخل مختبر معزول تملكه أو صُرّح لك به صراحة. خارج ذلك لا يوجد «اختبار» بل فعل غير مصرح قد يكون جريمة، مهما حسنت النية.",
            en: "A fixed rule in this lesson and the whole course: no activity without written authorization, a defined scope, and signed rules of engagement (RoE) before any step, and all hands-on practice inside an isolated lab you own or are explicitly authorized to use. Outside that there is no 'testing', only an unauthorized act that may be a crime, however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: خطة اشتباك وهمية كاملة",
          en: "Unit project: a complete fictional engagement plan",
        },
        paragraphs: {
          ar: [
            "المهمة: منظمة وهمية تختارها (مستشفى صغير، شركة لوجستيات، متجر إلكتروني). سلّم وثيقة من صفحتين إلى ثلاث تضم أقسام الهيكل الثمانية، وسلسلة ست تقنيات على الأقل، وجدول قياس، وتقييمًا ذاتيًا من مئة: تصريح ونطاق 20، ملف خصم ومصادر 20، سلسلة تقنيات منطقية 20، قياس كشف 20، سلامة وإيقاف وتوثيق 20. لا تنفيذ على أي نظام؛ تخطيط ودراسة فقط في هذه المرحلة.",
            "راجع مشروعك بأسئلة قاسية: هل يستطيع فريق آخر تنفيذه دون سؤالك؟ هل كل تقنية موثقة لملف خصمك؟ هل الهدف أثر عمل ببيانات وهمية؟ هل الإيقاف والتنسيق قابلان للتنفيذ فعلًا؟ أصلح أضعف قسم قبل الانتقال للوحدة الثانية، فالتخطيط الضعيف لا تنقذه مهارة تنفيذ.",
          ],
          en: [
            "Task: a fictional organization you choose (small hospital, logistics firm, online store). Deliver a two-to-three-page document with the eight structure sections, a chain of at least six techniques, a measurement table, and a self-grade out of 100: authorization and scope 20, adversary profile and sources 20, logical technique chain 20, detection measurement 20, safety, stop, and documentation 20. No execution on any system; planning and study only at this stage.",
            "Review your project with hard questions: could another team execute it without asking you? Is every technique documented for your profile? Is the objective business impact with dummy data? Are stop and deconfliction actually executable? Fix the weakest section before unit two; weak planning is not rescued by execution skill.",
          ],
        },
      },
      {
        title: {
          ar: "مختبر عملي آمن: التحقق من اكتمال خطة محاكاة قبل اعتمادها",
          en: "Safe hands-on lab: verifying an emulation plan's completeness before approval",
        },
        paragraphs: {
          ar: [
            "جهّز بيئتك أولًا: ثبّت Python 3 من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. أنشئ مجلدًا للمختبر مثل red-team-lab وضع فيه ملف الدرس، ولا تتصل بأي نظام لا تملكه؛ هذا المختبر حسابي بحت على جهازك، يعالج بيانات تخطيط وكشف كتبتها بنفسك.",
            "خطوات التنفيذ: (1) انسخ الشيفرة التالية إلى ملف lab.py داخل مجلد المختبر. (2) شغّلها بالأمر python3 lab.py. (3) قارن مخرجاتك حرفيًا بالمخرجات المتوقعة أسفل الشيفرة. (4) غيّر قيمة واحدة فقط — مثل حالة كشف أو تقنية — وأعد التشغيل ولاحظ ما تغير وما لم يتغير، ودوّن ملاحظتك في دفتر المختبر؛ هذه عادة التوثيق التي تميز المحترف. (5) احفظ النتيجة مع تاريخها لأنها ستصبح دليلًا في تقريرك لاحقًا.",
          ],
          en: [
            "Prepare your environment first: install Python 3 from python.org and VS Code, open a terminal and run python3 --version; a version number means you are ready. Create a lab folder such as red-team-lab and put the lesson file in it; do not connect to any system you do not own — this lab is purely computational on your machine, processing planning and detection data you wrote yourself.",
            "Steps: (1) Copy the code below into lab.py inside the lab folder. (2) Run it with python3 lab.py. (3) Compare your output literally with the expected output under the code. (4) Change exactly one value — a detection status or a technique — rerun, and note what changed and what did not in your lab notebook; this documentation habit marks a professional. (5) Save the result with its date, because it becomes evidence in your later report.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# فحص اكتمال خطة محاكاة: أقسام إلزامية وخطوات بمصادر كشف\nplan = {\n    "authorization": True, "scope": True, "adversary_profile": True,\n    "objective": True, "safety_stop": True, "measurement": True,\n}\nsteps = [\n    ("T1566", "mail-gateway-logs"),\n    ("T1059", "endpoint-process-logs"),\n    ("T1021", "authentication-logs"),\n    ("T1041", ""),  # خطوة بلا مصدر كشف: غير جاهزة للقياس\n]\nmissing_sections = [k for k, v in plan.items() if not v]\nunmeasured = [t for t, src in steps if not src]\nprint("missing_sections=", missing_sections)\nprint("steps_without_detection_source=", unmeasured)\nprint("plan_ready=", not missing_sections and not unmeasured)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أقسام الخطة الإلزامية وحالتها. (2) خطوات بتقنية ومصدر كشف لكل منها، وآخرها بلا مصدر عمدًا. (3) استخراج الأقسام الناقصة. (4) استخراج الخطوات غير القابلة للقياس. (5-7) طباعة النتيجتين وحكم الجاهزية: هنا غير جاهزة لوجود خطوة بلا مصدر كشف. أضف مصدرًا لـT1041 وأعد التشغيل حتى تصبح الجاهزية True؛ هكذا تراجع خطة مشروعك قبل اعتمادها.",
            en: "Line by line: (1) mandatory plan sections and status. (2) steps with technique and detection source, the last deliberately without one. (3) extract missing sections. (4) extract unmeasurable steps. (5-7) print both and the readiness verdict: here not ready due to a step without a detection source. Add a source for T1041 and rerun until readiness is True; that is how you review your project plan before approval.",
          },
          expectedOutput:
            "missing_sections= []\nsteps_without_detection_source= ['T1041']\nplan_ready= False",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "سلامة المختبر (Lab Safety)",
            en: "Lab safety",
          },
          body: {
            ar: "لا تشغّل أي أداة محاكاة أو اختبار على شبكة منزلك المشتركة أو أجهزة الآخرين أو أي خدمة سحابية دون تصريح مكتوب يغطيها بالاسم. المختبر المعزول يعني شبكة افتراضية منفصلة بلا اتصال بالإنترنت إلا للتحديثات المضبوطة، ولقطات (Snapshots) قبل كل تجربة لتعود لحالة نظيفة.",
            en: "Never run any emulation or testing tool on your shared home network, other people's devices, or any cloud service without written authorization naming it. An isolated lab means a separate virtual network with no internet except controlled updates, and snapshots before each experiment so you can return to a clean state.",
          },
        },
      },
    ],
    tables: [
      {
        title: {
          ar: "جدول قرار: معايير جودة خطة محاكاة",
          en: "Decision table: emulation plan quality criteria",
        },
        headers: {
          ar: ["المعيار", "علامة الجودة", "علامة الخطر"],
          en: ["Criterion", "Quality sign", "Danger sign"],
        },
        rows: [
          {
            cellsAr: [
              "التصريح والنطاق",
              "موقع وصريح داخل/خارج",
              "شفهي أو فضفاض",
            ],
            cellsEn: [
              "Authorization and scope",
              "Signed, explicit in/out",
              "Verbal or vague",
            ],
          },
          {
            cellsAr: ["ملف الخصم", "مصدران موثوقان وموثق", "انطباع بلا مصادر"],
            cellsEn: [
              "Adversary profile",
              "Two trusted documented sources",
              "Impression without sources",
            ],
          },
          {
            cellsAr: [
              "سلسلة التقنيات",
              "مرقمة ومنطقية وموثقة للخصم",
              "مشهورة عشوائية بلا رابط",
            ],
            cellsEn: [
              "Technique chain",
              "Numbered, logical, documented for profile",
              "Famous and random, unlinked",
            ],
          },
          {
            cellsAr: [
              "القياس",
              "نجاح وفشل معلنان قبل التنفيذ",
              "نتيجة تُفسَّر بعد الحدث",
            ],
            cellsEn: [
              "Measurement",
              "Success/failure declared pre-execution",
              "Results interpreted after the fact",
            ],
          },
        ],
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطة بلا معايير نجاح معلنة مسبقًا",
          en: "A plan without pre-declared success criteria",
        },
        body: {
          ar: "تفسير النتيجة بعد الحدث يحوّل أي نتيجة لانتصار. اكتب النجاح والفشل وزمني الاكتشاف والاحتواء المستهدفين قبل التنفيذ واعتمدها مع العميل.",
          en: "Interpreting results after the fact turns any outcome into victory. Write success, failure, and target detection/containment times before execution and agree them with the client.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطوات بلا مصدر بيانات كشف",
          en: "Steps without a detection data source",
        },
        body: {
          ar: "خطوة لا يعرف أحد أين تظهر في السجلات لا يمكن قياس كشفها. ابحث في صفحة التقنية أو حضّر بنفسجيًا قبل اعتماد الخطة.",
          en: "A step nobody knows where it appears in logs cannot have its detection measured. Research the technique page or prepare purple before approving the plan.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مشروع الوحدة كاملًا",
          en: "The full unit project",
        },
        prompt: {
          ar: "نفذ مشروع الوحدة كما في قسمه: وثيقة صفحتين لثلاث بثمانية أقسام وست تقنيات وجدول قياس وتقييم ذاتي من مئة.",
          en: "Execute the unit project as in its section: a two-to-three-page document, eight sections, six techniques, measurement table, self-grade out of 100.",
        },
        requirements: {
          ar: ["ثمانية أقسام كاملة", "تقييم ذاتي بمبررات لا أرقام فقط"],
          en: [
            "Eight complete sections",
            "Self-grade with justifications, not numbers only",
          ],
        },
        hint: {
          ar: "استخدم هيكل الدرس قائمة تحقق وافحصه بشيفرة المختبر.",
          en: "Use the lesson structure as a checklist and verify with the lab code.",
        },
        solution: {
          language: "text",
          code: "منظمة وهمية: شركة لوجستيات. خصم: ابتزاز إجرامي موثق بمصدرين.\nهدف: بلوغ خادم تتبع وهمي وقياس الاكتشاف والاحتواء.\nسلسلة: T1566, T1059, T1547, T1021, T1005, T1041 بمصدر كشف لكل خطوة.\nسلامة: مختبر/نطاق مصرح، بيانات وهمية، إيقاف فوري، تنسيق مسؤول أمن.\nتقييم ذاتي: 82/100 — أضعف قسم قياس زمن الاحتواء، يحتاج تعريفًا أدق.",
          explanation: {
            ar: "تقييم ذاتي صادق بمبرر أثمن من درجة كاملة وهمية؛ أصلح الأضعف أولًا.",
            en: "An honest justified self-grade beats a fictional perfect score; fix the weakest first.",
          },
        },
      },
      {
        title: {
          ar: "أصلح خطة ناقصة",
          en: "Fix an incomplete plan",
        },
        prompt: {
          ar: "عدّل شيفرة المختبر بإضافة مصدر كشف للخطوة الناقصة وقسم افتراضات، واطبع الجاهزية.",
          en: "Modify the lab code adding a detection source to the missing step and an assumptions section; print readiness.",
        },
        requirements: {
          ar: ["جاهزية True بعد الإصلاح", "طباعة الأقسام والخطوات"],
          en: ["Readiness True after fix", "Sections and steps printed"],
        },
        hint: {
          ar: "غيّر القيمة الفارغة لمصدر شبكي مناسب.",
          en: "Replace the empty value with a fitting network source.",
        },
        solution: {
          language: "python",
          code: "# خطة مكتملة بعد إصلاح مصدر الكشف\nplan = {'authorization':True,'scope':True,'profile':True,'objective':True,'safety_stop':True,'measurement':True,'assumptions':True}\nsteps = [('T1566','mail-logs'),('T1041','egress-dns-logs')]\nready = all(plan.values()) and all(src for _,src in steps)\nprint('sections=', len(plan), 'steps=', len(steps), 'ready=', ready)",
          explanation: {
            ar: "المخرجات ready=True؛ فحص بسيط يمنع اعتماد خطة ناقصة.",
            en: "Output ready=True; a simple check prevents approving an incomplete plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خطة المحاكاة وثيقة تنفيذية: تصريح، خصم، هدف، سلسلة مرقمة، قياس، سلامة.",
      "كل خطوة بمصدر بيانات كشف متوقع وإلا فهي غير جاهزة للقياس.",
      "معايير نجاح وفشل تعلن قبل التنفيذ لا تُفسَّر بعده.",
      "مشروع الوحدة قالبك للكابستون؛ احتفظ به وراجعه باستمرار.",
    ],
    takeawaysEn: [
      "An emulation plan is an executable document: authorization, adversary, objective, numbered chain, measurement, safety.",
      "Every step needs an expected detection data source or it is not ready to measure.",
      "Success and failure criteria are declared before execution, not interpreted after.",
      "The unit project is your capstone template; keep and revisit it.",
    ],
    glossary: [
      {
        term: "Adversary Emulation Plan",
        termAr: "خطة محاكاة الخصم",
        definition: {
          ar: "وثيقة تنفيذية بسلسلة تقنيات موثقة وقياس وسلامة لخصم محدد.",
          en: "An executable document with a documented technique chain, measurement, and safety for a defined adversary.",
        },
      },
      {
        term: "Success Criteria",
        termAr: "معايير النجاح",
        definition: {
          ar: "تعريف معلن قبل التنفيذ لما يعد نجاحًا أو فشلًا قابلًا للقياس.",
          en: "A pre-execution definition of measurable success or failure.",
        },
      },
      {
        term: "Assumptions",
        termAr: "الافتراضات",
        definition: {
          ar: "ما يفترضه النموذج أو الخطة صراحة ويجب مراجعته عند تغير الواقع.",
          en: "What a model or plan explicitly assumes, revisited when reality changes.",
        },
      },
      {
        term: "Test Data",
        termAr: "بيانات الاختبار",
        definition: {
          ar: "بيانات وهمية مزروعة لقياس الأثر دون تعريض بيانات حقيقية، تُحذف بعد الاشتباك.",
          en: "Planted dummy data measuring impact without exposing real data, deleted after the engagement.",
        },
      },
      {
        term: "Roles",
        termAr: "أدوار الفريق",
        definition: {
          ar: "قائد ومنفذ وموثق ونقطة تنسيق، بمسؤوليات معلنة قبل التنفيذ.",
          en: "Lead, operator, documenter, and deconfliction contact, with responsibilities declared pre-execution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# فحص اكتمال خطة محاكاة: أقسام إلزامية وخطوات بمصادر كشف\nplan = {\n    "authorization": True, "scope": True, "adversary_profile": True,\n    "objective": True, "safety_stop": True, "measurement": True,\n}\nsteps = [\n    ("T1566", "mail-gateway-logs"),\n    ("T1059", "endpoint-process-logs"),\n    ("T1021", "authentication-logs"),\n    ("T1041", ""),  # خطوة بلا مصدر كشف: غير جاهزة للقياس\n]\nmissing_sections = [k for k, v in plan.items() if not v]\nunmeasured = [t for t, src in steps if not src]\nprint("missing_sections=", missing_sections)\nprint("steps_without_detection_source=", unmeasured)\nprint("plan_ready=", not missing_sections and not unmeasured)',
    quiz: [
      {
        questionAr: "خطة محاكاة جيدة يستطيع تنفيذها:",
        questionEn: "A good emulation plan can be executed by:",
        optionsAr: [
          "فريق آخر دون تخمين النية",
          "أي شخص بلا تصريح",
          "الإدارة وحدها",
          "كاتبها فقط من ذاكرته",
        ],
        optionsEn: [
          "Another team without guessing intent",
          "Anyone without authorization",
          "Management alone",
          "Only its author from memory",
        ],
        answer: 0,
        explanationAr:
          "الوثيقة التنفيذية الكاملة تنقل النية والقياس والسلامة بوضوح.",
        explanationEn:
          "A complete executable document conveys intent, measurement, and safety clearly.",
      },
      {
        questionAr: "معايير النجاح تُكتب:",
        questionEn: "Success criteria are written:",
        optionsAr: [
          "لا تُكتب أبدًا، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "قبل التنفيذ وتُعتمد مع العميل",
          "بعد رؤية النتيجة، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "في التقرير فقط إن نجحنا، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
        ],
        optionsEn: [
          "Never, in all cases without any exception or later verification",
          "Before execution, agreed with the client",
          "After seeing the result, whatever the context, scope, or potential risk level to the organization",
          "In the report only if we succeeded, regardless of data source, detection state, or current response time",
        ],
        answer: 1,
        explanationAr: "الإعلان المسبق يمنع إعادة تفسير أي نتيجة كانتصار.",
        explanationEn:
          "Pre-declaration prevents reinterpreting any outcome as victory.",
      },
      {
        questionAr: "خطوة بلا مصدر بيانات كشف:",
        questionEn: "A step without a detection data source:",
        optionsAr: [
          "جاهزة للقياس، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "أسرع تنفيذًا، وذلك في جميع الحالات دون أي استثناء أو تحقق إضافي لاحق",
          "غير جاهزة للقياس بعد",
          "أكثر سرية، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
        ],
        optionsEn: [
          "Is ready to measure, with no need for documentation, review, measurement, or follow-up at all",
          "Executes faster, in all cases without any exception or later verification",
          "Is not ready to measure yet",
          "Is more secret, whatever the context, scope, or potential risk level to the organization",
        ],
        answer: 2,
        explanationAr: "لا قياس كشف دون معرفة أين تظهر الخطوة في السجلات.",
        explanationEn:
          "No detection measurement without knowing where the step appears in logs.",
      },
      {
        questionAr: "مشروع الوحدة في هذه المرحلة:",
        questionEn: "The unit project at this stage is:",
        optionsAr: [
          "شراء أدوات تجارية، مهما كان السياق أو النطاق أو مستوى الخطر المحتمل على المنظمة",
          "نشر تقرير علني، دون حاجة إلى توثيق أو مراجعة أو قياس أو متابعة لاحقة إطلاقًا",
          "نشاط على أنظمة حقيقية، بصرف النظر عن مصدر البيانات أو حالة الكشف أو زمن الاستجابة الحالي",
          "تخطيط ودراسة بلا تنفيذ خارجي",
        ],
        optionsEn: [
          "Buying commercial tools, whatever the context, scope, or potential risk level to the organization",
          "Publishing a public report, with no need for documentation, review, measurement, or follow-up at all",
          "Activity on real systems, regardless of data source, detection state, or current response time",
          "Planning and study, no external execution",
        ],
        answer: 3,
        explanationAr:
          "تخطيط كامل على منظمة وهمية؛ التنفيذ لاحقًا في مختبر أو نطاق مصرح فقط.",
        explanationEn:
          "Complete planning on a fictional organization; execution later only in a lab or authorized scope.",
      },
    ],
  },
];
