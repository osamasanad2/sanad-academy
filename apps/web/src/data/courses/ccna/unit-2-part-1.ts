import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "vlans-segmentation",
    titleAr:
      "الشبكات المحلية الافتراضية (VLANs): تجزئة منطقية (Segmentation) ومنافذ وصول (Access Ports)",
    titleEn: "VLANs: logical segmentation and access ports",
    summaryAr:
      "نحوّل محوّلًا واحدًا إلى شبكات منطقية منفصلة: لماذا VLAN أمنيًا وأدائيًا، نطاقات البث (Broadcast Domains)، إنشاء VLAN وتسميتها وإسناد منافذ الوصول، VLAN الصوتية (Voice VLAN)، والتحقق بجداول VLAN وMAC، مع خطة VLANs لأقسام الشركة.",
    summaryEn:
      "Turning one switch into separate logical networks: why VLANs for security and performance, broadcast domains, creating and naming VLANs and assigning access ports, voice VLANs, verifying with VLAN and MAC tables, and a VLAN plan for company departments.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["وحدة أساسيات الشبكات كاملة، خصوصًا العنونة وCLI."],
    prerequisitesEn: [
      "Full Network Fundamentals unit, especially addressing and CLI.",
    ],
    objectivesAr: [
      "شرح VLAN ونطاق البث وعلاقتها بالشبكة الفرعية.",
      "إنشاء VLANs وتسميتها وإسناد منافذ وصول.",
      "تهيئة VLAN صوتية لهاتف وحاسوب على منفذ واحد.",
      "التحقق بـshow vlan brief وجدول MAC.",
      "تصميم خطة VLANs مرقمة موثقة للشركة.",
    ],
    objectivesEn: [
      "Explain VLANs, broadcast domains, and subnet relation.",
      "Create/name VLANs and assign access ports.",
      "Configure a voice VLAN for phone plus PC on one port.",
      "Verify with show vlan brief and the MAC table.",
      "Design a documented numbered VLAN plan for the company.",
    ],
    explanationAr: [
      "الشبكة المحلية الافتراضية (VLAN) تجزئة منطقية داخل المحوّل: منافذ VLAN واحدة ترى بث بعضها فقط، ومنافذ VLAN أخرى معزولة كأنها محوّل آخر. كل VLAN نطاق بث (Broadcast Domain) مستقل وشبكة فرعية IP خاصة غالبًا. الفوائد: أمن بعزل الأقسام والضيوف، أداء بتقليل البث، ومرونة بنقل مستخدم منطقيًا دون إعادة تمديد.",
      "أرقام VLAN من 1 إلى 4094: العادية 1-1005 والموسعة 1006-4094. VLAN 1 افتراضية لكل المنافذ ولا تُحذف، ويُنصح بعدم استعمالها للمستخدمين. إنشاء VLAN وتسميتها باسم ذي معنى ثم إسناد منفذ وصول (Access Port) لها بثلاثة أوامر، والمنفذ يحمل VLAN بيانات واحدة إضافة لصوتية اختيارية.",
      "VLAN الصوتية (Voice VLAN) تفصل حركة الهواتف IP عن بيانات الحاسوب المتصل عبر الهاتف نفسه بمنفذ واحد: الهاتف يعلّم إطاراته بوسم VLAN الصوتية والحاسوب بلا وسم في VLAN البيانات. الفصل يتيح جودة خدمة QoS وأمنًا مختلفين للصوت الحساس للتأخير.",
      "بين VLANs لا حركة بلا توجيه: جهازان في VLANين مختلفتين يحتاجان موجّهًا أو محوّل L3 حتى لو على المحوّل نفسه ومتجاورين فيزيائيًا. هذه الجملة تحل نصف أسئلة VLAN السيناريوية.",
    ],
    explanationEn: [
      "A VLAN is logical segmentation inside a switch: ports in one VLAN see only each other's broadcast; another VLAN's ports are isolated as if on another switch. Each VLAN is its own broadcast domain and usually its own IP subnet. Benefits: security by isolating departments/guests, performance by shrinking broadcast, flexibility by moving users logically without recabling.",
      "VLAN IDs run 1-4094: normal 1-1005, extended 1006-4094. VLAN 1 is the default for all ports, undeletable, and best unused for users. Create and meaningfully name a VLAN, then assign an access port in three commands; the port carries one data VLAN plus an optional voice VLAN.",
      "A voice VLAN separates IP phone traffic from the PC connected through the phone on one port: the phone tags its frames with the voice VLAN, the PC stays untagged in the data VLAN. Separation enables distinct QoS and security for delay-sensitive voice.",
      "Between VLANs there is no traffic without routing: hosts in different VLANs need a router or L3 switch even on the same switch, physically adjacent. This sentence solves half of VLAN scenario questions.",
    ],
    sections: [
      {
        title: {
          ar: "خطة VLANs الشركة وتنفيذها",
          en: "Company VLAN plan and implementation",
        },
        paragraphs: {
          ar: [
            "خطة موثقة: VLAN 10 مبيعات 192.168.10.0/26، و20 هندسة 192.168.10.64/26، و30 خوادم 192.168.10.128/26، و40 إدارة 192.168.10.192/26، و50 صوت 10.50.0.0/24، و99 إدارة أجهزة، و999 غير مستعملة للمنافذ المغلقة. ترقيم متباعد يترك نموًا بين الأقسام.",
            "ننشئ VLANs على محوّل الوصول ونسميها ونسند منافذ الأقسام، ونغلق المنافذ غير المستعملة ونضعها في VLAN 999 عزلًا أمنيًا بسيطًا وفعالًا.",
          ],
          en: [
            "Documented plan: VLAN 10 Sales 192.168.10.0/26, 20 Engineering 192.168.10.64/26, 30 Servers 192.168.10.128/26, 40 Management 192.168.10.192/26, 50 Voice 10.50.0.0/24, 99 device management, 999 unused for shut ports. Spaced numbering leaves growth room.",
            "We create/name VLANs on the access switch, assign department ports, and shut unused ports into VLAN 999—simple effective security isolation.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1(config)# vlan 10\nHQ-ASW1(config-vlan)# name SALES\nHQ-ASW1(config-vlan)# vlan 20\nHQ-ASW1(config-vlan)# name ENGINEERING\nHQ-ASW1(config-vlan)# vlan 50\nHQ-ASW1(config-vlan)# name VOICE\nHQ-ASW1(config)# interface gigabitEthernet0/1\nHQ-ASW1(config-if)# switchport mode access\nHQ-ASW1(config-if)# switchport access vlan 10\nHQ-ASW1(config-if)# switchport voice vlan 50\nHQ-ASW1(config-if)# description PC-Sales-1 + Phone\nHQ-ASW1(config)# interface range gigabitEthernet0/20-24\nHQ-ASW1(config-if-range)# switchport mode access\nHQ-ASW1(config-if-range)# switchport access vlan 999\nHQ-ASW1(config-if-range)# shutdown",
          expectedOutput: "show vlan brief ← 10 SALES و20 ENGINEERING و50 VOICE (active)\nGi0/1 في VLAN 10 وصوت 50\nالمنافذ Gi0/20-24 في VLAN 999 ومغلقة shutdown",
          explanation: {
            ar: "إنشاء VLANs وإسناد وصول وصوت وعزل منافذ خاملة.",
            en: "Creating VLANs, access/voice assignment, isolating idle ports.",
          },
        },
        table: {
          title: { ar: "خطة VLANs الشركة", en: "Company VLAN plan" },
          headers: {
            ar: ["VLAN", "الغرض", "الشبكة الفرعية"],
            en: ["VLAN", "Purpose", "Subnet"],
          },
          rows: [
            {
              cellsAr: ["10", "مبيعات", "192.168.10.0/26"],
              cellsEn: ["10", "Sales", "192.168.10.0/26"],
            },
            {
              cellsAr: ["20", "هندسة", "192.168.10.64/26"],
              cellsEn: ["20", "Engineering", "192.168.10.64/26"],
            },
            {
              cellsAr: ["30", "خوادم", "192.168.10.128/26"],
              cellsEn: ["30", "Servers", "192.168.10.128/26"],
            },
            {
              cellsAr: ["50", "صوت", "10.50.0.0/24"],
              cellsEn: ["50", "Voice", "10.50.0.0/24"],
            },
            {
              cellsAr: ["999", "منافذ مغلقة", "بلا شبكة"],
              cellsEn: ["999", "Shut ports", "No subnet"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: سمِّ كل VLAN", en: "Tip: name every VLAN" },
          body: {
            ar: "اسم ذو معنى في show vlan brief يختصر التشخيص ويمنع إسنادًا خاطئًا.",
            en: "A meaningful name in show vlan brief speeds diagnosis and prevents misassignment.",
          },
        },
      },
      {
        title: { ar: "التحقق وجدول MAC", en: "Verification and the MAC table" },
        paragraphs: {
          ar: [
            "show vlan brief يعرض كل VLAN ومنافذها، وshow interfaces switchport يفصّل منفذًا بعينه، وshow mac address-table يعرض MACs المتعلمة وVLAN كل منها ومنفذه. جهاز لا يظهر في جدول MAC يعني غالبًا منفذًا مغلقًا أو VLAN خاطئة أو كابلًا.",
            "المحوّل يتعلم MAC المصدر من كل إطار ويشيخ الإدخال بعد 300 ثانية خمول افتراضيًا؛ إطار لوجهة مجهولة يُغمر (Flood) داخل VLAN فقط لا الشبكة كلها، وهنا قيمة التجزئة.",
          ],
          en: [
            "show vlan brief lists each VLAN and its ports, show interfaces switchport details one port, and show mac address-table shows learned MACs with VLAN and port. A host missing from the MAC table usually means shut port, wrong VLAN, or cable.",
            "The switch learns source MACs from frames, aging entries after 300 idle seconds by default; frames to unknown destinations flood only inside the VLAN, not the whole network—the value of segmentation.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1# show vlan brief\nVLAN Name        Status  Ports\n10   SALES       active  Gi0/1, Gi0/2\n20   ENGINEERING active  Gi0/3, Gi0/4\n50   VOICE       active  Gi0/1, Gi0/2\nHQ-ASW1# show mac address-table vlan 10",
          expectedOutput: "10 SALES active Gi0/1, Gi0/2\n20 ENGINEERING active Gi0/3, Gi0/4\n50 VOICE active Gi0/1, Gi0/2\nجدول MAC لـVLAN 10 يظهر عناوين أجهزتها ومنافذها",
          explanation: {
            ar: "VLANs ومنافذها وجدول MAC مقيد بـVLAN.",
            en: "VLANs, ports, and VLAN-scoped MAC table.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: VLAN 1 لا للمستخدمين",
            en: "Note: VLAN 1 not for users",
          },
          body: {
            ar: "اترك VLAN 1 فارغة وانقل الإدارة والمستخدمين لـVLANs مخصصة.",
            en: "Leave VLAN 1 empty; move management and users to dedicated VLANs.",
          },
        },
      },
      {
        title: { ar: "أخطاء VLAN الشائعة", en: "Common VLAN mistakes" },
        paragraphs: {
          ar: [
            "حاسوب في VLAN خاطئة يأخذ عنوانًا من شبكة أخرى أو لا يأخذ شيئًا، ويبدو العطل «إنترنت مقطوع» بينما هو إسناد منفذ. منفذ بلا switchport mode access قد يتفاوض Trunk مع جهاز غريب فيسرب VLANs. حذف VLAN ومنافذها مسندة يترك المنافذ يتيمة غير فعالة حتى يعاد إسنادها.",
            "قاعدة أمنية: كل منفذ وصول مضبوط صراحة mode access وVLAN مقصودة، وكل منفذ خامل مغلق في VLAN عزل. الافتراضي عدو الأمن.",
          ],
          en: [
            "A PC in the wrong VLAN gets another network's address or nothing, looking like 'internet down' while it is port assignment. A port without switchport mode access may negotiate trunk with a rogue device, leaking VLANs. Deleting a VLAN with assigned ports orphans them inactive until reassigned.",
            "Security rule: every access port explicitly mode access with intended VLAN; every idle port shut in an isolation VLAN. Defaults are security's enemy.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1# show interfaces gigabitEthernet0/1 switchport\nAdministrative Mode: static access\nAccess Mode VLAN: 10 (SALES)\nVoice VLAN: 50 (VOICE)",
          expectedOutput: "Administrative Mode: static access\nAccess Mode VLAN: 10 (SALES)\nVoice VLAN: 50 (VOICE)",
          explanation: {
            ar: "تفاصيل منفذ وصول مضبوط صراحة.",
            en: "Explicitly configured access port details.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بين VLANs توجيه إلزامي",
            en: "Warning: inter-VLAN needs routing",
          },
          body: {
            ar: "تجاور فيزيائي على محوّل واحد لا يعني اتصالًا منطقيًا بين VLANين.",
            en: "Physical adjacency on one switch is not logical connectivity between VLANs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل الشركة في VLAN واحدة",
          en: "Mistake: whole company in one VLAN",
        },
        body: {
          ar: "بث واحد عملاق وعزل معدوم؛ جزّئ بالأقسام والثقة.",
          en: "One giant broadcast, zero isolation; segment by department and trust.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منافذ خاملة مفتوحة في VLAN 1",
          en: "Mistake: idle ports open in VLAN 1",
        },
        body: {
          ar: "دعوة مفتوحة لأي جهاز يُوصل بالحائط.",
          en: "An open invitation to any device plugged into the wall.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: شبكة فرعية واحدة لـVLANين",
          en: "Mistake: one subnet for two VLANs",
        },
        body: {
          ar: "كل VLAN نطاق بث وشبكة فرعية مستقلة غالبًا.",
          en: "Each VLAN is a broadcast domain and usually its own subnet.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف قسم تسويق",
          en: "Exercise: add a marketing department",
        },
        prompt: {
          ar: "أضف VLAN 15 باسم MARKETING بشبكة 192.168.10.0/26؟ انتبه للتداخل: اختر شبكة حرة من خطة الشركة أو وثّق الحاجة لشبكة جديدة، وأسند منفذين وصوتًا، وتحقق.",
          en: "Add VLAN 15 MARKETING—watch overlap: pick a free subnet from the company plan or document needing a new one, assign two ports plus voice, and verify.",
        },
        requirements: {
          ar: ["لا تداخل مع شبكات الأقسام القائمة.", "أمر تحقق بعرض VLAN."],
          en: [
            "No overlap with existing department subnets.",
            "Verification showing the VLAN.",
          ],
        },
        hint: {
          ar: "أرباع /24 الأربعة مشغولة؛ شبكة جديدة أو إعادة تقسيم.",
          en: "All four /24 quarters are taken; new network or re-carve.",
        },
        solution: {
          language: "text",
          code: "! 192.168.10.0/24 quarters are full; allocate 192.168.11.0/26 documented\nHQ-ASW1(config)# vlan 15\nHQ-ASW1(config-vlan)# name MARKETING\nHQ-ASW1(config)# interface range gigabitEthernet0/5-6\nHQ-ASW1(config-if-range)# switchport mode access\nHQ-ASW1(config-if-range)# switchport access vlan 15\nHQ-ASW1(config-if-range)# switchport voice vlan 50\nHQ-ASW1# show vlan brief",
          explanation: {
            ar: "كشف امتلاء الخطة وتوثيق شبكة جديدة بدل تداخل صامت.",
            en: "Spotting a full plan and documenting a new network instead of silent overlap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص عزل VLAN",
          en: "Exercise: diagnose VLAN isolation",
        },
        prompt: {
          ar: "حاسوبا مبيعات وهندسة على المحوّل نفسه بعناوين صحيحة لا يتواصلان، وكل منهما يصل لبوابته. فسّر واذكر ما ينقص للتواصل بينهما.",
          en: "Sales and engineering PCs on the same switch with correct addresses cannot talk, yet each reaches its gateway. Explain and state what intercommunication needs.",
        },
        requirements: {
          ar: ["اذكر نطاقات البث.", "اذكر الحل بدرس لاحق."],
          en: ["Mention broadcast domains.", "Name the later-lesson solution."],
        },
        hint: {
          ar: "VLANان مختلفتان يعني توجيهًا بينهما.",
          en: "Different VLANs means routing between them.",
        },
        solution: {
          language: "text",
          code: "Different VLANs = different broadcast domains/subnets; L2 isolation is correct behavior.\nNeed inter-VLAN routing (router-on-a-stick or L3 SVIs) - next lessons.",
          explanation: {
            ar: "العزل سلوك صحيح لا عطل؛ التوجيه بين VLANs هو الجسر.",
            en: "Isolation is correct behavior, not a fault; inter-VLAN routing is the bridge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل VLAN نطاق بث وشبكة فرعية مستقلة.",
      "منفذ وصول صريح وVLAN مقصودة وصوت منفصل.",
      "منافذ خاملة مغلقة في VLAN عزل.",
      "بين VLANs لا حركة بلا توجيه.",
      "خطة مرقمة موثقة قبل التنفيذ.",
    ],
    takeawaysEn: [
      "Each VLAN is its own broadcast domain and subnet.",
      "Explicit access port, intended VLAN, separate voice.",
      "Idle ports shut in an isolation VLAN.",
      "No inter-VLAN traffic without routing.",
      "Documented numbered plan before implementation.",
    ],
    glossary: [
      {
        term: "VLAN",
        definition: {
          ar: "شبكة محلية افتراضية تجزئ المحوّل منطقيًا.",
          en: "Virtual LAN logically segmenting a switch.",
        },
      },
      {
        term: "Broadcast Domain",
        definition: {
          ar: "نطاق بث يصل إليه بث الجهاز.",
          en: "Range a host's broadcast reaches.",
        },
      },
      {
        term: "Access Port",
        definition: {
          ar: "منفذ وصول يحمل VLAN بيانات واحدة.",
          en: "Port carrying one data VLAN.",
        },
      },
      {
        term: "Voice VLAN",
        definition: {
          ar: "VLAN صوتية منفصلة لهواتف IP.",
          en: "Separate VLAN for IP phones.",
        },
      },
      {
        term: "Flooding",
        definition: {
          ar: "إغمار إطار مجهول الوجهة داخل VLAN.",
          en: "Flooding unknown-destination frames within the VLAN.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA VLANs\nvlan 10\n name SALES\ninterface gigabitEthernet0/1\n switchport mode access\n switchport access vlan 10\n switchport voice vlan 50\nshow vlan brief",
    quiz: [
      {
        questionAr: "جهازان في VLANين مختلفتين على محوّل واحد يتواصلان عبر:",
        questionEn: "Hosts in different VLANs on one switch communicate via:",
        optionsAr: [
          "موجّه أو محوّل L3",
          "المحوّل مباشرة",
          "كابل متقاطع",
          "VLAN 1 تلقائيًا",
        ],
        optionsEn: [
          "Router or L3 switch",
          "The switch directly",
          "Crossover cable",
          "VLAN 1 automatically",
        ],
        answer: 0,
        explanationAr: "بين نطاقات البث توجيه إلزامي.",
        explanationEn: "Between broadcast domains, routing is mandatory.",
      },
      {
        questionAr: "منفذ وصول يحمل عادة:",
        questionEn: "An access port typically carries:",
        optionsAr: [
          "كل VLANs",
          "VLAN بيانات واحدة وصوتية اختيارية",
          "VLAN صوتية فقط",
          "لا VLAN",
        ],
        optionsEn: [
          "All VLANs",
          "One data VLAN plus optional voice",
          "Voice VLAN only",
          "No VLAN",
        ],
        answer: 1,
        explanationAr: "بيانات واحدة + صوت منفصل اختياري.",
        explanationEn: "One data plus optional separate voice.",
      },
      {
        questionAr: "إطار لوجهة MAC مجهولة يُغمر إلى:",
        questionEn: "Frame to unknown MAC floods to:",
        optionsAr: [
          "الشبكة كلها",
          "الموجّه فقط",
          "منافذ VLAN نفسها فقط",
          "لا أحد",
        ],
        optionsEn: [
          "Whole network",
          "Router only",
          "Same-VLAN ports only",
          "Nobody",
        ],
        answer: 2,
        explanationAr: "الإغمار محصور بنطاق بث VLAN.",
        explanationEn: "Flooding is confined to the VLAN broadcast domain.",
      },
      {
        questionAr: "أفضل معاملة لمنفذ خامل:",
        questionEn: "Best treatment of an idle port:",
        optionsAr: [
          "تركه في VLAN 1 مفتوحًا",
          "جعله Trunk",
          "حذف VLANه",
          "إغلاقه ووضعه في VLAN عزل",
        ],
        optionsEn: [
          "Leave open in VLAN 1",
          "Make it a trunk",
          "Delete its VLAN",
          "Shut it into an isolation VLAN",
        ],
        answer: 3,
        explanationAr: "إغلاق وعزل يمنعان توصيلًا غير مصرح.",
        explanationEn: "Shutdown plus isolation blocks unauthorized plug-ins.",
      },
    ],
  },
  {
    slug: "trunking-8021q",
    titleAr:
      "روابط الجذع (Trunking) وبروتوكول 802.1Q: وسم الإطارات (Tagging) وVLAN الأصلية (Native VLAN) وDTP",
    titleEn: "Trunking and 802.1Q: frame tagging, native VLAN, and DTP",
    summaryAr:
      "نحمل VLANs كثيرة على رابط واحد بين المحوّلات: وسم 802.1Q وبنية الوسم، VLAN الأصلية غير الموسومة ومخاطر عدم تطابقها، التفاوض DTP ولماذا نعطّله، قائمة VLANs المسموحة تقليمًا وأمنًا، والتحقق من الجذوع وتشخيص أعطالها.",
    summaryEn:
      "Carrying many VLANs on one inter-switch link: 802.1Q tagging and tag structure, the untagged native VLAN and mismatch risks, DTP negotiation and why we disable it, allowed-VLAN lists for pruning and security, and verifying and troubleshooting trunks.",
    duration: "80 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درس VLANs السابق إلزامي."],
    prerequisitesEn: ["Previous VLANs lesson is mandatory."],
    objectivesAr: [
      "شرح وسم 802.1Q وحقول الوسم.",
      "تهيئة جذع بقائمة VLANs مسموحة وVLAN أصلية مقصودة.",
      "تعطيل DTP وتثبيت الأوضاع صراحة.",
      "تشخيص عدم تطابق VLAN الأصلية وتسربها.",
      "التحقق بـshow interfaces trunk.",
    ],
    objectivesEn: [
      "Explain 802.1Q tagging and tag fields.",
      "Configure a trunk with allowed list and deliberate native VLAN.",
      "Disable DTP and hard-set modes.",
      "Diagnose native VLAN mismatch and leakage.",
      "Verify with show interfaces trunk.",
    ],
    explanationAr: [
      "رابط الجذع (Trunk) يحمل إطارات VLANs كثيرة بين محوّلين أو محوّل وموجّه، ووسم 802.1Q يضيف 4 بايت للإطار فيها معرف VLAN من 12 بتًا (لذلك حد 4094) وأولوية QoS من 3 بتات. المحوّل المستقبِل يقرأ الوسم فيعرف VLAN الإطار ويمرره لمنافذها فقط. بلا جذع احتجنا رابطًا فيزيائيًا لكل VLAN بين كل محوّلين.",
      "VLAN الأصلية (Native VLAN) تمر إطاراتها بلا وسم على الجذع، افتراضيًا VLAN 1. عدم تطابقها بين الطرفين يسرّب حركة VLAN إلى أخرى صامتًا ويطلق تحذيرات CDP. الممارسة الآمنة: VLAN أصلية مخصصة غير مستعملة للمستخدمين (مثل 999) ومتطابقة في الطرفين، أو وسم الأصلية أيضًا حيث يدعم.",
      "بروتوكول DTP يتفاوض تلقائيًا على تحويل منفذ إلى جذع، وهو خطر أمني: جهاز غريب يتفاوض جذعًا فيصل لكل VLANs (هجوم Switch Spoofing). القاعدة: منافذ وصول mode access مع switchport nonegotiate، وجذوع mode trunk صريحة مع nonegotiate وقائمة مسموحة مقصودة. لا تفاوض في شبكة محترفة.",
      "قائمة VLANs المسموحة (Allowed List) تقصّر الجذع على ما يحتاجه الطرف الآخر فعلًا: أمنًا لا تصل VLAN خوادم لمحوّل طابق لا يحتاجها، وأداءً لا بث مهدرًا. نسيان إضافة VLAN جديدة للقائمة أشهر سبب «VLAN تعمل محليًا ولا تعبر».",
    ],
    explanationEn: [
      "A trunk carries many VLANs' frames between switches or switch-router; 802.1Q tagging adds 4 bytes with a 12-bit VLAN ID (hence the 4094 limit) and 3-bit QoS priority. The receiving switch reads the tag and forwards only to that VLAN's ports. Without trunks we would need a physical link per VLAN between every switch pair.",
      "The native VLAN crosses the trunk untagged, default VLAN 1. Mismatch between ends silently leaks one VLAN's traffic into another and triggers CDP warnings. Safe practice: a dedicated unused native VLAN (like 999), identical both ends, or tag native too where supported.",
      "DTP auto-negotiates ports into trunks—a security risk: a rogue device negotiates a trunk and reaches every VLAN (switch spoofing). Rule: access ports mode access with switchport nonegotiate; trunks explicit mode trunk with nonegotiate and a deliberate allowed list. No negotiation in a professional network.",
      "The allowed-VLAN list trims a trunk to what the far side actually needs: security keeps server VLANs off floor switches that do not need them; performance avoids wasted broadcast. Forgetting to add a new VLAN to the list is the classic 'VLAN works locally but does not cross'.",
    ],
    sections: [
      {
        title: {
          ar: "جذع بين محوّلي الشركة",
          en: "Trunk between company switches",
        },
        paragraphs: {
          ar: [
            "نربط HQ-ASW1 بمحوّل التوزيع HQ-DSW1 بجذع يحمل VLANs الأقسام والصوت فقط، أصلية 999، بلا تفاوض، في الطرفين بصيغة متطابقة. التوثيق في وصف المنفذ يذكر الطرف الآخر وVLANs المحمولة.",
            "قبل التحويل لجذع على رابط حي خطط لنافذة: تحويل وضع منفذ يقطع الحركة لحظيًا وقد يعزل محوّلًا إن أخطأت الطرف البعيد؛ هيئ الطرف البعيد أولًا أو اعمل من وحدة تحكم محلية.",
          ],
          en: [
            "We link HQ-ASW1 to distribution HQ-DSW1 with a trunk carrying only department and voice VLANs, native 999, no negotiation, identical both ends. Port description documents the far end and carried VLANs.",
            "Before converting a live link to trunk, plan a window: mode change drops traffic momentarily and can isolate a switch if you misconfigure the far end; configure far end first or work from local console.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1(config)# interface gigabitEthernet0/24\nHQ-ASW1(config-if)# description Trunk to HQ-DSW1 Gi0/1\nHQ-ASW1(config-if)# switchport trunk encapsulation dot1q\nHQ-ASW1(config-if)# switchport mode trunk\nHQ-ASW1(config-if)# switchport trunk native vlan 999\nHQ-ASW1(config-if)# switchport trunk allowed vlan 10,20,30,40,50\nHQ-ASW1(config-if)# switchport nonegotiate\nHQ-ASW1# show interfaces trunk",
          expectedOutput: "show interfaces trunk ←\nGi0/24 on 802.1q trunking Native 999\nVLANs المسموحة: 10,20,30,40,50",
          explanation: {
            ar: "جذع صريح مقصود بقائمة مسموحة وأصلية مخصصة وبلا تفاوض.",
            en: "Explicit deliberate trunk: allowed list, dedicated native, no negotiation.",
          },
        },
        table: {
          title: { ar: "قرار: وصول أم جذع؟", en: "Decision: access or trunk?" },
          headers: {
            ar: ["الطرف الآخر", "الوضع", "VLANs"],
            en: ["Far end", "Mode", "VLANs"],
          },
          rows: [
            {
              cellsAr: ["حاسوب أو هاتف", "وصول Access", "بيانات واحدة + صوت"],
              cellsEn: ["PC or phone", "Access", "One data + voice"],
            },
            {
              cellsAr: ["محوّل آخر", "جذع Trunk", "قائمة مسموحة مقصودة"],
              cellsEn: ["Another switch", "Trunk", "Deliberate allowed list"],
            },
            {
              cellsAr: [
                "موجّه (Router-on-a-Stick)",
                "جذع Trunk",
                "VLANs الموجّهة فقط",
              ],
              cellsEn: [
                "Router (router-on-a-stick)",
                "Trunk",
                "Routed VLANs only",
              ],
            },
            {
              cellsAr: ["منفذ خامل", "مغلق معزول", "VLAN 999"],
              cellsEn: ["Idle port", "Shut, isolated", "VLAN 999"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: طابق الطرفين حرفيًا",
            en: "Tip: match both ends literally",
          },
          body: {
            ar: "وضع وأصلية وقائمة مسموحة متطابقة في الطرفين؛ الاختلاف الصامت عطل مؤجل.",
            en: "Mode, native, and allowed list identical both ends; silent difference is a deferred fault.",
          },
        },
      },
      {
        title: { ar: "قراءة حالة الجذع", en: "Reading trunk state" },
        paragraphs: {
          ar: [
            "show interfaces trunk يعرض المنفذ والوضع والتغليف والحالة وVLAN الأصلية وثلاث قوائم: المسموحة، والمسموحة والنشطة، وفي حالة تمرير STP. VLAN في المسموحة وغير النشطة تعني غير موجودة على المحوّل أو مقصوصة؛ وفي النشطة وغير الممررة تعني STP يحجبها.",
            "تشخيص «VLAN لا تعبر»: هل هي منشأة في المحوّلين؟ في قائمة المسموحة في الطرفين؟ الجذع trunking فعلًا لا وصول؟ الأصلية متطابقة؟ أربعة أسئلة تحل أغلب الحالات.",
          ],
          en: [
            "show interfaces trunk shows port, mode, encapsulation, status, native VLAN, and three lists: allowed, allowed-and-active, and in STP forwarding state. Allowed but not active means VLAN missing or pruned; active but not forwarding means STP blocks it.",
            "Diagnosing 'VLAN does not cross': created on both switches? In both allowed lists? Truly trunking, not access? Native matched? Four questions solve most cases.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1# show interfaces trunk\nPort    Mode  Encapsulation  Status   Native vlan\nGi0/24  on    802.1q         trunking 999\nPort    Vlans allowed on trunk\nGi0/24  10,20,30,40,50\nPort    Vlans allowed and active in management domain\nGi0/24  10,20,30,40,50\nPort    Vlans in spanning tree forwarding state and not pruned\nGi0/24  10,20,30,40,50",
          expectedOutput: "Gi0/24 trunking بـ802.1q وأصلية 999\nالقوائم الثلاث (مسموحة/نشطة/مُمرَّرة) كلها 10,20,30,40,50",
          explanation: {
            ar: "قوائم الجذع الثلاث متطابقة يعني VLANs تعبر فعلًا.",
            en: "Three matching trunk lists mean VLANs truly cross.",
          },
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: ISL تاريخي", en: "Note: ISL is historical" },
          body: {
            ar: "تغليف ISL الخاص بـCisco منقرض عمليًا؛ 802.1Q هو القياس في كل مكان.",
            en: "Cisco-proprietary ISL is effectively extinct; 802.1Q is the universal standard.",
          },
        },
      },
      {
        title: { ar: "أمن الجذع", en: "Trunk security" },
        paragraphs: {
          ar: [
            "هجوم التظاهر بمحوّل (Switch Spoofing) يستغل DTP ليصبح جذعًا، وهجوم الوسم المزدوج (Double Tagging) يستغل أصلية مطابقة لـVLAN المهاجم ليتسلل لأخرى. الدفاع: nonegotiate في كل مكان، أصلية مخصصة غير مستعملة، منافذ وصول صريحة، وقوائم مسموحة ضيقة.",
            "VTP لبث تعريفات VLAN بين المحوّلات سلاح ذو حدين: محوّل غريب برقم مراجعة أعلى قد يمسح VLANs الشبكة. كثير من الشبكات تعطّله (transparent) وتدير VLANs يدويًا أو بالأتمتة؛ اعرف وضعه قبل وصل أي محوّل مستعمل.",
          ],
          en: [
            "Switch spoofing exploits DTP to become a trunk; double tagging exploits a native VLAN matching the attacker's to slip into another. Defense: nonegotiate everywhere, dedicated unused native, explicit access ports, tight allowed lists.",
            "VTP propagating VLAN definitions is double-edged: a foreign switch with higher revision can wipe network VLANs. Many networks disable it (transparent) managing VLANs manually or by automation; know its mode before connecting any used switch.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "! Harden every port\ninterface range gigabitEthernet0/1-23\n switchport mode access\n switchport nonegotiate\n! Trunks explicit + native 999 + tight allowed list (previous section)",
          expectedOutput: "كل منافذ الوصول static access بلا تفاوض DTP\nجهاز يطلب جذعًا لا يحصل عليه؛ الجذوع المعلنة فقط تعمل",
          explanation: {
            ar: "تصليب منافذ ضد تفاوض جذع غير مصرح.",
            en: "Hardening ports against unauthorized trunk negotiation.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محوّل مستعمل قد يمسح VLANs",
            en: "Warning: a used switch can wipe VLANs",
          },
          body: {
            ar: "افحص وضع VTP ورقم مراجعته قبل وصل محوّل منقول لشبكة حية.",
            en: "Check VTP mode and revision before connecting a moved switch to a live network.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أصلية غير متطابقة",
          en: "Mistake: native VLAN mismatch",
        },
        body: {
          ar: "تسرب صامت بين VLANين وتحذيرات CDP؛ طابقها مخصصة.",
          en: "Silent leak between VLANs plus CDP warnings; match a dedicated native.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترك DTP يتفاوض",
          en: "Mistake: leaving DTP negotiating",
        },
        body: {
          ar: "منفذ حائط قد يصبح جذعًا لجهاز غريب.",
          en: "A wall port can become a trunk for a rogue device.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: VLAN جديدة خارج القائمة المسموحة",
          en: "Mistake: new VLAN outside allowed list",
        },
        body: {
          ar: "تعمل محليًا ولا تعبر الجذع؛ حدّث الطرفين.",
          en: "Works locally, never crosses; update both ends.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف VLAN للجذع",
          en: "Exercise: add a VLAN to the trunk",
        },
        prompt: {
          ar: "أضف VLAN 15 تسويق لجذع HQ-ASW1 دون حذف القائمة الحالية، واذكر ما يجب فعله في الطرف الآخر وكيف تتحقق.",
          en: "Add VLAN 15 Marketing to HQ-ASW1's trunk without deleting the current list; state the far-end action and verification.",
        },
        requirements: {
          ar: ["استخدم add لا إعادة كتابة كاملة.", "تحقق بقوائم الجذع."],
          en: ["Use add, not full rewrite.", "Verify with trunk lists."],
        },
        hint: {
          ar: "switchport trunk allowed vlan add 15",
          en: "switchport trunk allowed vlan add 15",
        },
        solution: {
          language: "text",
          code: "HQ-ASW1(config-if)# switchport trunk allowed vlan add 15\n! Repeat on HQ-DSW1 side; ensure VLAN 15 exists on both switches\nHQ-ASW1# show interfaces trunk",
          explanation: {
            ar: "إضافة آمنة للقائمة وتطابق الطرفين والتحقق.",
            en: "Safe list addition, both-ends match, verification.",
          },
        },
      },
      {
        title: { ar: "تمرين: شخّص تسربًا", en: "Exercise: diagnose a leak" },
        prompt: {
          ar: "مستخدمو VLAN 10 يرون بث VLAN 20 أحيانًا وتحذيرات CDP عن Native VLAN mismatch. فسّر السبب والإصلاح الآمن بخطوات.",
          en: "VLAN 10 users sometimes see VLAN 20 broadcast with CDP native-VLAN-mismatch warnings. Explain cause and safe fix steps.",
        },
        requirements: {
          ar: ["اذكر آلية التسرب بلا وسم.", "اختر أصلية مخصصة."],
          en: [
            "State the untagged leak mechanism.",
            "Choose a dedicated native.",
          ],
        },
        hint: {
          ar: "إطارات الأصلية بلا وسم تُنسب لأصلية الطرف المستقبِل.",
          en: "Untagged native frames join the receiver's native VLAN.",
        },
        solution: {
          language: "text",
          code: "Cause: trunk native VLAN differs per end; untagged frames land in the other VLAN.\nFix: set native 999 (unused) on BOTH ends in a window, verify show interfaces trunk, CDP warnings stop.",
          explanation: {
            ar: "عدم تطابق أصلية؛ إصلاح متطابق مخصص في نافذة صيانة.",
            en: "Native mismatch; matched dedicated fix in a window.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وسم 802.1Q يحمل معرف VLAN على الجذع.",
      "الأصلية بلا وسم ومتطابقة مخصصة دائمًا.",
      "لا DTP: أوضاع صريحة وnonegotiate.",
      "قائمة مسموحة ضيقة أمنًا وأداءً.",
      "قوائم الجذع الثلاث تشخص العبور.",
    ],
    takeawaysEn: [
      "802.1Q tags carry VLAN ID on trunks.",
      "Native untagged, always matched and dedicated.",
      "No DTP: explicit modes plus nonegotiate.",
      "Tight allowed list for security and performance.",
      "Three trunk lists diagnose crossing.",
    ],
    glossary: [
      {
        term: "Trunk",
        definition: {
          ar: "رابط جذع يحمل VLANs كثيرة موسومة.",
          en: "Link carrying many tagged VLANs.",
        },
      },
      {
        term: "802.1Q Tag",
        definition: {
          ar: "وسم 4 بايت بمعرف VLAN وأولوية.",
          en: "4-byte tag with VLAN ID and priority.",
        },
      },
      {
        term: "Native VLAN",
        definition: {
          ar: "VLAN أصلية تمر بلا وسم على الجذع.",
          en: "VLAN crossing the trunk untagged.",
        },
      },
      {
        term: "DTP",
        definition: {
          ar: "بروتوكول تفاوض جذع يُعطّل أمنيًا.",
          en: "Trunk negotiation protocol, disabled for security.",
        },
      },
      {
        term: "Allowed List",
        definition: {
          ar: "قائمة VLANs المسموحة على الجذع.",
          en: "VLANs permitted on a trunk.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA trunking\ninterface gigabitEthernet0/24\n switchport mode trunk\n switchport trunk native vlan 999\n switchport trunk allowed vlan 10,20,30,40,50\n switchport nonegotiate\nshow interfaces trunk",
    quiz: [
      {
        questionAr: "إطارات أي VLAN تمر بلا وسم على الجذع؟",
        questionEn: "Which VLAN's frames cross a trunk untagged?",
        optionsAr: [
          "VLAN 1 دائمًا حتمًا",
          "VLAN الأصلية Native",
          "أصغر VLAN",
          "VLAN الصوت",
        ],
        optionsEn: [
          "Always VLAN 1 inevitably",
          "The native VLAN",
          "Smallest VLAN",
          "Voice VLAN",
        ],
        answer: 1,
        explanationAr: "الأصلية بلا وسم وقابلة للتغيير عن الافتراضي.",
        explanationEn: "Native is untagged and changeable from default.",
      },
      {
        questionAr: "دفاع Switch Spoofing الأساسي:",
        questionEn: "Primary switch-spoofing defense:",
        optionsAr: [
          "VLANs أكثر",
          "كابلات أطول",
          "تعطيل DTP بـnonegotiate وأوضاع صريحة",
          "إلغاء الجذوع",
        ],
        optionsEn: [
          "More VLANs",
          "Longer cables",
          "Disable DTP with nonegotiate, explicit modes",
          "Abolish trunks",
        ],
        answer: 2,
        explanationAr: "لا تفاوض يعني لا جذع غير مصرح.",
        explanationEn: "No negotiation means no unauthorized trunk.",
      },
      {
        questionAr: "VLAN تعمل على محوّل ولا تصل للآخر عبر جذع. أول فحص؟",
        questionEn:
          "VLAN works on one switch, never reaches the other over a trunk. First check?",
        optionsAr: [
          "لون الكابل",
          "اسم VLAN",
          "سرعة المنفذ فقط",
          "قائمة المسموحة ووجود VLAN في الطرفين",
        ],
        optionsEn: [
          "Cable color",
          "VLAN name",
          "Port speed only",
          "Allowed list and VLAN existence both ends",
        ],
        answer: 3,
        explanationAr: "غياب من القائمة أو من محوّل أشهر سبب.",
        explanationEn: "Missing from list or switch is the classic cause.",
      },
      {
        questionAr: "معرف VLAN في وسم 802.1Q حجمه:",
        questionEn: "VLAN ID size in the 802.1Q tag:",
        optionsAr: ["12 بت", "8 بت", "16 بت", "32 بت"],
        optionsEn: ["12 bits", "8 bits", "16 bits", "32 bits"],
        answer: 0,
        explanationAr: "12 بتًا تعطي 4094 VLAN صالحة.",
        explanationEn: "12 bits yield 4094 usable VLANs.",
      },
    ],
  },
  {
    slug: "inter-vlan-routing",
    titleAr:
      "التوجيه بين VLANs (Inter-VLAN Routing): موجّه على عصا (Router-on-a-Stick) وواجهات SVI",
    titleEn: "Inter-VLAN routing: router-on-a-stick and SVIs",
    summaryAr:
      "نصل الأقسام ببعضها بتحكم: ثلاث طرق تاريخية وحديثة، واجهات فرعية 802.1Q على الموجّه، وواجهات SVI على محوّل L3 مع ip routing، مقارنة أداء وتكلفة، وبوابات افتراضية لكل قسم، وتشخيص توجيه بين VLANs خطوة بخطوة.",
    summaryEn:
      "Connecting departments with control: three historical and modern methods, 802.1Q subinterfaces on a router, SVIs on an L3 switch with ip routing, performance/cost comparison, per-department gateways, and step-by-step inter-VLAN troubleshooting.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درسا VLANs والجذوع السابقان إلزاميان."],
    prerequisitesEn: ["Previous VLANs and trunking lessons are mandatory."],
    objectivesAr: [
      "تهيئة Router-on-a-Stick بواجهات فرعية موسومة.",
      "تهيئة SVIs على محوّل L3 وتفعيل التوجيه.",
      "المقارنة بين الطرق واختيار المناسبة للحجم.",
      "ضبط بوابات الأقسام والتحقق من التواصل.",
      "تشخيص أعطال بين VLANs بمنهج طبقات.",
    ],
    objectivesEn: [
      "Configure router-on-a-stick with tagged subinterfaces.",
      "Configure SVIs on an L3 switch and enable routing.",
      "Compare methods and choose by scale.",
      "Set department gateways and verify communication.",
      "Troubleshoot inter-VLAN faults by layer method.",
    ],
    explanationAr: [
      "ثلاث طرق للتوجيه بين VLANs: واجهة فيزيائية لكل VLAN (منقرضة لهدر المنافذ)، وموجّه على عصا (Router-on-a-Stick) بجذع واحد وواجهات فرعية (Subinterfaces) لكل VLAN، ومحوّل طبقة ثالثة بواجهات SVI لكل VLAN وتوجيه بالعتاد. الحديثة المفضلة SVI لسرعتها، والعصا مناسبة لشبكات صغيرة ومختبرات ومواقع بلا محوّل L3.",
      "في العصا: منفذ الموجّه جذع، وكل واجهة فرعية Gi0/0.10 تحمل encapsulation dot1Q 10 وعنوان بوابة القسم. الإطار يصعد موسومًا للموجّه، يُوجَّه، وينزل موسومًا بـVLAN الوجهة على الرابط نفسه — عنق زجاجة محتمل عند حركة كثيفة بين الأقسام.",
      "في محوّل L3: أنشئ VLAN، ثم interface vlan10 بعنوان البوابة وno shutdown، وفعّل ip routing عالميًا — نسيانه يجعل SVIs عناوين إدارة فقط بلا توجيه بينها. التوجيه بالعتاد بسرعة خط كاملة، والجذوع للوصول فقط.",
      "بوابة كل قسم هي عنوان SVI أو الواجهة الفرعية في شبكته: مبيعات .1 في /26 الأولى وهندسة .65 في الثانية وهكذا. DHCP يوزع البوابة الصحيحة لكل VLAN، وخطأ بوابة قسم بعنوان قسم آخر عطل صامت كلاسيكي.",
    ],
    explanationEn: [
      "Three inter-VLAN methods: physical interface per VLAN (extinct, wastes ports), router-on-a-stick with one trunk and a subinterface per VLAN, and Layer 3 switch SVIs per VLAN routing in hardware. SVIs are the modern preference for speed; the stick suits small networks, labs, and sites without an L3 switch.",
      "On the stick: the router port is a trunk; each subinterface Gi0/0.10 carries encapsulation dot1Q 10 and the department gateway address. Frames rise tagged to the router, get routed, and descend tagged with the destination VLAN on the same link—a potential bottleneck under heavy inter-department traffic.",
      "On an L3 switch: create the VLAN, then interface vlan10 with gateway address and no shutdown, and enable ip routing globally—forgetting it leaves SVIs as management addresses only, routing nothing. Hardware routing runs at wire speed; trunks serve access only.",
      "Each department's gateway is its SVI/subinterface address in its subnet: sales .1 in the first /26, engineering .65 in the second, and so on. DHCP hands the correct gateway per VLAN; a gateway from another department is a classic silent fault.",
    ],
    sections: [
      {
        title: {
          ar: "Router-on-a-Stick للفرع الصغير",
          en: "Router-on-a-stick for the small branch",
        },
        paragraphs: {
          ar: [
            "فرع بلا محوّل L3: جذع من محوّله إلى Branch-R1 وواجهات فرعية لأقسامه. لاحظ أن الواجهة الفيزيائية تُفتح بـno shutdown بلا عنوان غالبًا، والعناوين على الفرعيات، وVLAN الأصلية إن استعملت تكون على الفيزيائية أو فرعية بـnative.",
            "تحقق: show ip interface brief يعرض الفرعيات، وshow ip route يعرض شبكات الأقسام متصلة مباشرة، وping من قسم لقسم يثبت الرحلة كاملة.",
          ],
          en: [
            "A branch without an L3 switch: trunk from its switch to Branch-R1 with subinterfaces per department. The physical interface opens with no shutdown, usually addressless; addresses live on subinterfaces; native VLAN if used sits on physical or a native subinterface.",
            "Verify: show ip interface brief lists subinterfaces, show ip route shows department networks directly connected, and cross-department ping proves the full journey.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Branch-R1(config)# interface gigabitEthernet0/0\nBranch-R1(config-if)# no shutdown\nBranch-R1(config)# interface gigabitEthernet0/0.10\nBranch-R1(config-subif)# encapsulation dot1Q 10\nBranch-R1(config-subif)# ip address 192.168.10.1 255.255.255.192\nBranch-R1(config)# interface gigabitEthernet0/0.20\nBranch-R1(config-subif)# encapsulation dot1Q 20\nBranch-R1(config-subif)# ip address 192.168.10.65 255.255.255.192\nBranch-R1# show ip route connected",
          expectedOutput: "C 192.168.10.0/26 is directly connected, GigabitEthernet0/0.10\nC 192.168.10.64/26 is directly connected, GigabitEthernet0/0.20\nجهاز Sales يصل لبوابة Engineering عبر الموجّه",
          explanation: {
            ar: "واجهات فرعية موسومة ببوابات الأقسام.",
            en: "Tagged subinterfaces with department gateways.",
          },
        },
        table: {
          title: { ar: "قرار: عصا أم SVI؟", en: "Decision: stick or SVI?" },
          headers: {
            ar: ["المعيار", "Router-on-a-Stick", "SVI على L3"],
            en: ["Criterion", "Router-on-a-stick", "L3 SVI"],
          },
          rows: [
            {
              cellsAr: ["الأداء", "رابط واحد مشترك", "سرعة عتاد كاملة"],
              cellsEn: [
                "Performance",
                "One shared link",
                "Full hardware speed",
              ],
            },
            {
              cellsAr: ["التكلفة", "موجّه موجود يكفي", "محتاج محوّل L3"],
              cellsEn: ["Cost", "Existing router suffices", "Needs L3 switch"],
            },
            {
              cellsAr: ["الحجم المناسب", "فرع صغير/مختبر", "مقر وشبكات كبيرة"],
              cellsEn: ["Fit", "Small branch/lab", "HQ and large networks"],
            },
            {
              cellsAr: ["نقطة فشل", "الموجّه ورابطه", "المحوّل (يُكرر لاحقًا)"],
              cellsEn: [
                "Failure point",
                "Router and its link",
                "Switch (redundancy later)",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رقم الفرعية يطابق VLAN",
            en: "Tip: subinterface number matches VLAN",
          },
          body: {
            ar: "Gi0/0.10 لـVLAN 10 اصطلاح يمنع أخطاء قراءة وتشخيص.",
            en: "Gi0/0.10 for VLAN 10 is a convention preventing reading/diagnosis errors.",
          },
        },
      },
      {
        title: { ar: "SVIs في المقر الرئيسي", en: "SVIs at headquarters" },
        paragraphs: {
          ar: [
            "محوّل التوزيع HQ-DSW1 يوجّه بين أقسام المقر بـSVIs وبواباتها، مع ip routing مفعّل. SVI لا تصعد إلا بوجود منفذ نشط في VLANها أو جذع يحملها؛ SVI هابطة رغم عنوان صحيح تعني لا منفذ حي في تلك VLAN.",
            "أضف وصفًا لكل SVI بقسمه، وراقب بـshow ip interface brief وshow ip route؛ شبكات الأقسام تظهر متصلة مباشرة عبر Vlan10 وVlan20.",
          ],
          en: [
            "Distribution HQ-DSW1 routes HQ departments via SVIs and gateways with ip routing enabled. An SVI rises only with an active port in its VLAN or a trunk carrying it; a down SVI despite correct address means no live port in that VLAN.",
            "Describe each SVI with its department; watch show ip interface brief and show ip route—department networks appear directly connected via Vlan10 and Vlan20.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1(config)# ip routing\nHQ-DSW1(config)# interface vlan10\nHQ-DSW1(config-if)# description Gateway SALES\nHQ-DSW1(config-if)# ip address 192.168.10.1 255.255.255.192\nHQ-DSW1(config-if)# no shutdown\nHQ-DSW1(config)# interface vlan20\nHQ-DSW1(config-if)# description Gateway ENGINEERING\nHQ-DSW1(config-if)# ip address 192.168.10.65 255.255.255.192\nHQ-DSW1(config-if)# no shutdown\nHQ-DSW1# show ip route",
          expectedOutput: "Vlan10 192.168.10.1 up/up وVlan20 192.168.10.65 up/up\nshow ip route يعرض الشبكتين متصلتين مباشرة (C)",
          explanation: {
            ar: "بوابات أقسام SVI مع تفعيل التوجيه العالمي.",
            en: "Department SVI gateways with global routing enabled.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسيان ip routing",
            en: "Warning: forgetting ip routing",
          },
          body: {
            ar: "SVIs بعناوين صحيحة وبلا ip routing لا توجّه بين VLANs؛ أول فحص في محوّل L3.",
            en: "Correctly addressed SVIs without ip routing route nothing between VLANs; first L3-switch check.",
          },
        },
      },
      {
        title: { ar: "تشخيص بين VLANs", en: "Inter-VLAN troubleshooting" },
        paragraphs: {
          ar: [
            "منهج: (1) هل الجهاز في VLAN الصحيحة وبعنوان وبوابة قسمه؟ (2) هل يصل لبوابته ping؟ (3) هل SVI/الفرعية صاعدة وعنوانها صحيح؟ (4) هل الجذع يحمل VLANين بقائمته؟ (5) هل ip routing مفعّل أو encapsulation الفرعية يطابق VLAN؟ كل خطوة تستبعد طبقة.",
            "عدم تطابق encapsulation dot1Q مع VLAN الفعلية يجعل البوابة في عالم آخر صامتًا؛ قارن الأرقام حرفيًا في show running-config.",
          ],
          en: [
            "Method: (1) host in correct VLAN with its subnet address/gateway? (2) ping its gateway? (3) SVI/subinterface up with correct address? (4) trunk carrying both VLANs in its allowed list? (5) ip routing on, or subinterface encapsulation matching VLAN? Each step excludes a layer.",
            "Encapsulation dot1Q mismatching the actual VLAN puts the gateway in another silent world; compare numbers literally in show running-config.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "PC-Sales> ping 192.168.10.1     ! gateway (SVI Vlan10)\nPC-Sales> ping 192.168.10.65    ! engineering gateway\nPC-Sales> ping 192.168.10.70    ! engineering host\nHQ-DSW1# show ip interface brief | include Vlan",
          expectedOutput: "ping 192.168.10.1 ← !!!!! | ping 192.168.10.65 ← !!!!!\nping 192.168.10.70 ← !!!!! (نجاح 100% في الثلاثة)",
          explanation: {
            ar: "ping متدرج: بوابتي ثم بوابة القسم ثم جهازه.",
            en: "Staged ping: my gateway, their gateway, their host.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ACL لاحقًا للتحكم",
            en: "Note: ACLs later for control",
          },
          body: {
            ar: "التوجيه بين VLANs يفتح الاتصال؛ قوائم ACL في وحدة الأمن تقرر المسموح منه.",
            en: "Inter-VLAN routing opens connectivity; ACLs in the security unit decide what is allowed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: SVIs بلا ip routing",
          en: "Mistake: SVIs without ip routing",
        },
        body: {
          ar: "عناوين إدارة لا بوابات موجّهة.",
          en: "Management addresses, not routing gateways.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: encapsulation لا يطابق VLAN",
          en: "Mistake: encapsulation mismatching VLAN",
        },
        body: {
          ar: "بوابة صامتة في VLAN خاطئة.",
          en: "Silent gateway in the wrong VLAN.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: بوابة قسم من شبكة قسم آخر",
          en: "Mistake: gateway from another department's subnet",
        },
        body: {
          ar: "DHCP أو يدوي خاطئ يقطع الخروج.",
          en: "Wrong DHCP/manual gateway cuts exit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أضف قسم خوادم للعصا",
          en: "Exercise: add servers to the stick",
        },
        prompt: {
          ar: "أضف واجهة فرعية لقسم الخوادم VLAN 30 شبكة 192.168.10.128/26 على Branch-R1، واذكر تحديث جذع المحوّل اللازم والتحقق.",
          en: "Add a subinterface for Servers VLAN 30, 192.168.10.128/26, on Branch-R1; state the needed switch-trunk update and verification.",
        },
        requirements: {
          ar: ["بوابة أول عنوان صالح.", "قائمة مسموحة محدثة."],
          en: ["Gateway as first usable address.", "Updated allowed list."],
        },
        hint: {
          ar: "البوابة .129 والفرعية .30.",
          en: "Gateway .129, subinterface .30.",
        },
        solution: {
          language: "text",
          code: "Branch-R1(config)# interface gigabitEthernet0/0.30\nBranch-R1(config-subif)# encapsulation dot1Q 30\nBranch-R1(config-subif)# ip address 192.168.10.129 255.255.255.192\n! Switch trunk: switchport trunk allowed vlan add 30 (both ends as needed)\nBranch-R1# show ip route connected",
          explanation: {
            ar: "فرعية خوادم وجذع محدث وتحقق مسارات.",
            en: "Server subinterface, updated trunk, route verification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص SVI هابطة",
          en: "Exercise: diagnose a down SVI",
        },
        prompt: {
          ar: "SVI Vlan40 بعنوان صحيح وحالة down/down رغم ip routing، ولا أجهزة إدارة موصولة حاليًا. فسّر واذكر شرط صعودها وحلًا مؤقتًا للاختبار.",
          en: "SVI Vlan40 correctly addressed but down/down despite ip routing, with no management hosts currently connected. Explain, give its up condition and a temporary test fix.",
        },
        requirements: {
          ar: ["اذكر شرط المنفذ النشط.", "حل اختبار لا إنتاج."],
          en: ["State the active-port condition.", "Test fix, not production."],
        },
        hint: {
          ar: "SVI تحتاج منفذًا حيًا في VLANها أو جذعًا يحملها نشطًا.",
          en: "An SVI needs a live port in its VLAN or an active trunk carrying it.",
        },
        solution: {
          language: "text",
          code: "SVI needs an active port in VLAN 40 (access up or trunk carrying it up).\nTest: connect a host / bring trunk up; autostate ignore only as lab workaround.",
          explanation: {
            ar: "لا منفذ حي يعني SVI هابطة بسلوك صحيح.",
            en: "No live port means a correctly down SVI.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بين VLANs توجيه: عصا للصغير وSVI للكبير.",
      "فرعية موسومة لكل VLAN وبوابة قسمها.",
      "ip routing شرط توجيه محوّل L3.",
      "SVI تصعد بمنفذ حي في VLANها.",
      "شخّص بping متدرج عبر البوابات.",
    ],
    takeawaysEn: [
      "Inter-VLAN routing: stick for small, SVI for large.",
      "Tagged subinterface per VLAN with its gateway.",
      "ip routing is the L3-switch routing switch.",
      "SVI rises with a live port in its VLAN.",
      "Diagnose with staged ping across gateways.",
    ],
    glossary: [
      {
        term: "Router-on-a-Stick",
        definition: {
          ar: "موجّه بجذع وواجهات فرعية لكل VLAN.",
          en: "Router with trunk and per-VLAN subinterfaces.",
        },
      },
      {
        term: "Subinterface",
        definition: {
          ar: "واجهة فرعية منطقية على منفذ فيزيائي.",
          en: "Logical subinterface on a physical port.",
        },
      },
      {
        term: "SVI",
        definition: {
          ar: "واجهة VLAN افتراضية بوابة وتوجيه في L3.",
          en: "VLAN interface acting as gateway/routing in L3.",
        },
      },
      {
        term: "ip routing",
        definition: {
          ar: "تفعيل التوجيه في محوّل الطبقة الثالثة.",
          en: "Enabling routing on a Layer 3 switch.",
        },
      },
      {
        term: "Encapsulation dot1Q",
        definition: {
          ar: "ربط فرعية بـVLAN عبر وسم 802.1Q.",
          en: "Binding a subinterface to a VLAN via 802.1Q.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA inter-VLAN routing (SVI)\nip routing\ninterface vlan10\n ip address 192.168.10.1 255.255.255.192\n no shutdown\ninterface vlan20\n ip address 192.168.10.65 255.255.255.192\n no shutdown\nshow ip route",
    quiz: [
      {
        questionAr: "محوّل L3 بـSVIs صحيحة لا يوجّه بين VLANs. أول فحص؟",
        questionEn:
          "L3 switch with correct SVIs routes nothing between VLANs. First check?",
        optionsAr: [
          "لون الكابلات",
          "اسم VLANs",
          "تفعيل ip routing",
          "سرعة المنافذ",
        ],
        optionsEn: [
          "Cable colors",
          "VLAN names",
          "ip routing enabled",
          "Port speeds",
        ],
        answer: 2,
        explanationAr: "بلا ip routing الـSVIs إدارة فقط.",
        explanationEn: "Without ip routing SVIs are management only.",
      },
      {
        questionAr: "في Router-on-a-Stick عنوان بوابة VLAN 10 يكون على:",
        questionEn: "In router-on-a-stick, VLAN 10's gateway address sits on:",
        optionsAr: [
          "الواجهة الفيزيائية دائمًا",
          "منفذ المحوّل",
          "VLAN 1",
          "واجهة فرعية بـencapsulation dot1Q 10",
        ],
        optionsEn: [
          "Always the physical interface",
          "Switch port",
          "VLAN 1",
          "Subinterface with encapsulation dot1Q 10",
        ],
        answer: 3,
        explanationAr: "كل VLAN فرعية موسومة ببوابتها.",
        explanationEn: "Each VLAN gets a tagged subinterface with its gateway.",
      },
      {
        questionAr: "SVI هابطة رغم عنوان صحيح تعني غالبًا:",
        questionEn: "Down SVI despite correct address usually means:",
        optionsAr: [
          "لا منفذ نشط في VLANها",
          "عطل عتاد",
          "قناع خاطئ حتمًا",
          "DHCP متوقف",
        ],
        optionsEn: [
          "No active port in its VLAN",
          "Hardware failure",
          "Certainly wrong mask",
          "DHCP stopped",
        ],
        answer: 0,
        explanationAr: "شرط صعود SVI منفذ حي في VLAN.",
        explanationEn: "SVI up condition is a live VLAN port.",
      },
      {
        questionAr: "أفضلية SVI على العصا في المقر:",
        questionEn: "SVI advantage over the stick at HQ:",
        optionsAr: [
          "أرخص دائمًا",
          "توجيه عتاد بسرعة كاملة بلا عنق رابط واحد",
          "بلا VLANs",
          "بلا بوابات",
        ],
        optionsEn: [
          "Always cheaper",
          "Hardware routing at full speed, no single-link bottleneck",
          "No VLANs",
          "No gateways",
        ],
        answer: 1,
        explanationAr: "العتاد يوجّه بسرعة الخط.",
        explanationEn: "Hardware routes at wire speed.",
      },
    ],
  },
  {
    slug: "etherchannel-lacp",
    titleAr:
      "تجميع الروابط (EtherChannel): بروتوكولا LACP وPAgP وتوزيع الحمل (Load Balancing)",
    titleEn: "EtherChannel: LACP, PAgP, and load balancing",
    summaryAr:
      "روابط متوازية تعمل كرابط منطقي واحد: لماذا EtherChannel بدل روابط يحجبها STP، LACP القياسي وPAgP الخاص، أوضاع active/passive وdesirable/auto وon، توزيع الحمل بالتجزئة، شروط تطابق الأعضاء، والتحقق والتشخيص.",
    summaryEn:
      "Parallel links acting as one logical link: why EtherChannel instead of STP-blocked links, standard LACP versus proprietary PAgP, active/passive and desirable/auto/on modes, hash-based load balancing, member matching rules, verification, and troubleshooting.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درسا VLANs والجذوع؛ STP التالي يكمل الصورة."],
    prerequisitesEn: [
      "VLANs and trunking; next STP lesson completes the picture.",
    ],
    objectivesAr: [
      "شرح EtherChannel وعلاقته بـSTP.",
      "التمييز بين LACP وPAgP وأوضاعهما.",
      "تهيئة قناة جذع بين محوّلي توزيع.",
      "شرح توزيع الحمل بالتجزئة وحدوده.",
      "تشخيص عضو معلّق أو مستبعد من القناة.",
    ],
    objectivesEn: [
      "Explain EtherChannel and its STP relation.",
      "Distinguish LACP/PAgP and their modes.",
      "Configure a trunk channel between distribution switches.",
      "Explain hash load balancing and its limits.",
      "Diagnose a suspended/excluded channel member.",
    ],
    explanationAr: [
      "رابطان متوازيان بين محوّلين يخلقان حلقة يحجب STP أحدها، فتضيع سعة رابط كامل. EtherChannel يجمع حتى 8 روابط فيزيائية نشطة (حسب المنصة) في رابط منطقي واحد (Port-Channel) يراه STP رابطًا واحدًا، فتعمل كلها معًا سعةً وتكرارًا: سقوط عضو يبقي القناة حية بسعة أقل.",
      "LACP ‏(802.3ad) قياسي يعمل مع كل المصنعين بأوضاع active يبادر وpassive ينتظر؛ قناة تتكون إن كان طرف active على الأقل. PAgP خاص بـCisco بأوضاع desirable وauto. وضع on يفرض القناة بلا تفاوض وخطر إن أخطأت الطرف الآخر. القاعدة الحديثة: LACP active في الطرفين.",
      "توزيع الحمل بالتجزئة (Hash) على عناوين MAC أو IP أو منافذ حسب المنصة: تدفق واحد يلزم عضوًا واحدًا دائمًا فلا يتجاوز سرعة رابط واحد، وتدفقات كثيرة تتوزع. قناة برابطين 1G لا تعطي نقل ملف واحد 2G؛ توقعات خاطئة هنا أشهر شكوى أداء.",
      "شروط الأعضاء: سرعة وازدواج ووضع (وصول/جذع) وVLANs مسموحة وأصلية متطابقة في كل الأعضاء والطرفين. عضو مختلف يُعلَّق (Suspended) خارج القناة حماية من حلقات وتسرب. هيئ القناة على واجهة Port-Channel المنطقية لا الأعضاء فرادى بعد التجميع.",
    ],
    explanationEn: [
      "Two parallel inter-switch links form a loop STP blocks one of, wasting a full link's capacity. EtherChannel bundles up to 8 active physical links (platform-dependent) into one logical Port-Channel STP sees as a single link, so all work together for capacity and redundancy: losing a member keeps the channel alive at reduced capacity.",
      "LACP (802.3ad) is the multi-vendor standard: active initiates, passive waits; a channel forms if at least one side is active. PAgP is Cisco-proprietary: desirable/auto. Mode on forces the channel without negotiation—risky if the far end is wrong. Modern rule: LACP active both ends.",
      "Load balancing hashes MAC/IP/port fields by platform: one flow always rides one member, never exceeding single-link speed; many flows spread. A 2x1G channel never gives one file transfer 2G—wrong expectations are the classic performance complaint.",
      "Member rules: identical speed, duplex, mode (access/trunk), allowed/native VLANs across members and both ends. A differing member is suspended outside the channel, protecting from loops/leaks. Configure the logical Port-Channel interface, not individual members, after bundling.",
    ],
    sections: [
      {
        title: { ar: "قناة توزيع المقر", en: "HQ distribution channel" },
        paragraphs: {
          ar: [
            "نربط HQ-DSW1 وHQ-DSW2 برابطين 10G في Port-Channel 1 جذعًا يحمل VLANs الشركة، LACP active في الطرفين. التهيئة على الأعضاء channel-group ثم ضبط الجذع على الواجهة المنطقية Po1 فيرثه الأعضاء.",
            "تحقق بـshow etherchannel summary: أعلام P للأعضاء المجمعة وSU للقناة العاملة؛ عضو بعلم s معلّق أو I مستقل يعني مشكلة تطابق أو تفاوض.",
          ],
          en: [
            "We link HQ-DSW1 and HQ-DSW2 with two 10G links in Port-Channel 1, a trunk carrying company VLANs, LACP active both ends. Configure channel-group on members, then trunk settings on logical Po1 inherited by members.",
            "Verify with show etherchannel summary: P flags bundled members, SU a working channel; a member flagged s (suspended) or I (individual) signals mismatch or negotiation trouble.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1(config)# interface range tengigabitEthernet0/1-2\nHQ-DSW1(config-if-range)# channel-group 1 mode active\nHQ-DSW1(config)# interface port-channel 1\nHQ-DSW1(config-if)# description EtherChannel to HQ-DSW2\nHQ-DSW1(config-if)# switchport mode trunk\nHQ-DSW1(config-if)# switchport trunk native vlan 999\nHQ-DSW1(config-if)# switchport trunk allowed vlan 10,20,30,40,50\nHQ-DSW1(config-if)# switchport nonegotiate\nHQ-DSW1# show etherchannel summary",
          expectedOutput: "show etherchannel summary ←\n1 Po1(SU) LACP Te0/1(P) Te0/2(P)",
          explanation: {
            ar: "قناة LACP جذع بين محوّلي توزيع بتهيئة على المنطقية.",
            en: "LACP trunk channel between distribution switches, configured on the logical interface.",
          },
        },
        table: {
          title: {
            ar: "أوضاع التجميع ونتائجها",
            en: "Bundling modes and outcomes",
          },
          headers: {
            ar: ["الطرفان", "البروتوكول", "النتيجة"],
            en: ["Both ends", "Protocol", "Result"],
          },
          rows: [
            {
              cellsAr: ["active + active", "LACP", "قناة تتكون"],
              cellsEn: ["active + active", "LACP", "Channel forms"],
            },
            {
              cellsAr: ["active + passive", "LACP", "قناة تتكون"],
              cellsEn: ["active + passive", "LACP", "Channel forms"],
            },
            {
              cellsAr: ["passive + passive", "LACP", "لا قناة: لا مبادر"],
              cellsEn: [
                "passive + passive",
                "LACP",
                "No channel: no initiator",
              ],
            },
            {
              cellsAr: ["desirable + auto", "PAgP", "قناة تتكون"],
              cellsEn: ["desirable + auto", "PAgP", "Channel forms"],
            },
            {
              cellsAr: ["on + on", "بلا تفاوض", "قناة مفروضة خطرة"],
              cellsEn: ["on + on", "None", "Forced risky channel"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: LACP active في الطرفين",
            en: "Tip: LACP active both ends",
          },
          body: {
            ar: "قياسي ومبادر ومكشوف الأعطال؛ لا on إلا لسبب موثق.",
            en: "Standard, initiating, fault-revealing; on only with documented reason.",
          },
        },
      },
      {
        title: { ar: "توزيع الحمل بوعي", en: "Load balancing with awareness" },
        paragraphs: {
          ar: [
            "اختر حقل التجزئة حسب نمط الحركة: خوادم كثيرة لعملاء كثيرين يناسبها IP مصدر/وجهة، وبوابة واحدة لخوادم كثيرة قد تخنقها تجزئة مصدر واحد. show etherchannel load-balance يعرض الطريقة الحالية، وتغييرها قرار منصة وحركة لا عبث.",
            "قناة بأعضاء فردية العدد (3) توزيعها أقل توازنًا رياضيًا من 2 أو 4 أو 8؛ فضّل قوى الاثنين عند التخطيط.",
          ],
          en: [
            "Choose hash fields by traffic pattern: many servers to many clients suits source/destination IP; one gateway to many servers can choke on single-source hashing. show etherchannel load-balance shows the current method; changing it is a platform/traffic decision, not tinkering.",
            "Odd member counts (3) balance less evenly mathematically than 2, 4, or 8; prefer powers of two when planning.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1# show etherchannel load-balance\nEtherChannel Load-Balancing Configuration:\n        src-dst-ip\n! One flow = one member; many flows spread across members",
          expectedOutput: "EtherChannel Load-Balancing Configuration: src-dst-ip\nتدفق واحد يسلك عضوًا واحدًا، وتدفقات كثيرة تتوزع",
          explanation: {
            ar: "تجزئة IP مصدر/وجهة لتوزيع تدفقات كثيرة.",
            en: "Source-destination IP hashing spreading many flows.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تدفق واحد رابط واحد",
            en: "Note: one flow, one link",
          },
          body: {
            ar: "نقل ملف واحد لا يتجاوز سرعة عضو واحد مهما كبرت القناة.",
            en: "One file transfer never exceeds one member's speed however big the channel.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص قناة مكسورة",
          en: "Troubleshooting a broken channel",
        },
        paragraphs: {
          ar: [
            "أسباب العضو المعلّق: اختلاف سرعة أو وضع جذع/وصول أو VLANs مسموحة أو أصلية بين الأعضاء أو الطرفين، أو بروتوكول مختلف (LACP مقابل PAgP)، أو passive في الطرفين. قارن show running-config للواجهات الأعضاء والمنطقية في الطرفين سطرًا بسطر.",
            "إصلاح آمن: أغلق الأعضاء، وحّد التهيئة على المنطقية، افتح وراقب الأعلام حتى P للجميع. تغيير عضو حي في قناة عاملة قد يهز الحركة.",
          ],
          en: [
            "Suspended-member causes: differing speed, trunk/access mode, allowed/native VLANs across members or ends, protocol mismatch (LACP vs PAgP), or passive both ends. Compare member and logical running-configs on both ends line by line.",
            "Safe fix: shut members, unify configuration on the logical interface, reopen and watch flags until all P. Changing a live member in a working channel can shake traffic.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1# show etherchannel summary\nGroup  Port-channel  Protocol    Ports\n1      Po1(SU)       LACP        Te0/1(P) Te0/2(P)\n! P = bundled, SU = in use; s/I flags mean trouble",
          expectedOutput: "1 Po1(SU) LACP Te0/1(P) Te0/2(P)\nP = مجمّع سليم، SU = قيد الاستخدام\nأي s أو I تعني مشكلة في العضو",
          explanation: {
            ar: "قناة سليمة بأعضاء مجمعة P.",
            en: "Healthy channel with P-bundled members.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وضع on بلا تفاوض",
            en: "Warning: mode on without negotiation",
          },
          body: {
            ar: "طرف خاطئ مع on قد يخلق حلقة فورية؛ التفاوض حماية لا رفاهية.",
            en: "A wrong far end with on can loop instantly; negotiation is protection, not luxury.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: passive في الطرفين",
          en: "Mistake: passive both ends",
        },
        body: {
          ar: "لا مبادر فلا قناة أبدًا.",
          en: "No initiator, never a channel.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع 2G لملف واحد",
          en: "Mistake: expecting 2G for one file",
        },
        body: {
          ar: "تدفق واحد يلزم عضوًا واحدًا بالتجزئة.",
          en: "One flow rides one member by hash.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تهيئة الأعضاء فرادى بعد التجميع",
          en: "Mistake: configuring members individually after bundling",
        },
        body: {
          ar: "المنطقية Po هي مرجع التهيئة الموحد.",
          en: "Logical Po is the unified config reference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قناة وصول لخادم",
          en: "Exercise: server access channel",
        },
        prompt: {
          ar: "خادم ببطاقتي شبكة يحتاج قناة LACP لمنفذين على HQ-ASW1 في VLAN 30 خوادم. اكتب التهيئة والتحقق وشرط تطابق الخادم.",
          en: "A dual-NIC server needs an LACP channel to two HQ-ASW1 ports in VLAN 30 Servers. Write configuration, verification, and the server-side matching condition.",
        },
        requirements: {
          ar: ["وضع وصول لا جذع.", "LACP active من جهة المحوّل."],
          en: ["Access mode, not trunk.", "LACP active switch-side."],
        },
        hint: {
          ar: "الخادم يجب أن يهيئ LACP أيضًا لا تجميعًا ساكنًا مختلفًا.",
          en: "Server must also run LACP, not a different static teaming.",
        },
        solution: {
          language: "text",
          code: "HQ-ASW1(config)# interface range gigabitEthernet0/10-11\nHQ-ASW1(config-if-range)# channel-group 2 mode active\nHQ-ASW1(config)# interface port-channel 2\nHQ-ASW1(config-if)# switchport mode access\nHQ-ASW1(config-if)# switchport access vlan 30\nHQ-ASW1(config-if)# switchport nonegotiate\nHQ-ASW1# show etherchannel summary",
          explanation: {
            ar: "قناة وصول خوادم LACP بتهيئة منطقية موحدة.",
            en: "Server access LACP channel with unified logical config.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص عضوًا معلقًا",
          en: "Exercise: diagnose a suspended member",
        },
        prompt: {
          ar: "قناة Po1 بعضو P وعضو s معلّق، والعضو المعلّق جذعه يسمح VLANs إضافية عن أخيه. فسّر والإصلاح الآمن.",
          en: "Po1 has one P member and one s suspended; the suspended member's trunk allows extra VLANs versus its sibling. Explain and give the safe fix.",
        },
        requirements: {
          ar: ["اذكر قاعدة التطابق المنتهكة.", "خطوات إصلاح بلا هز حركة."],
          en: [
            "Name the violated matching rule.",
            "Fix steps without shaking traffic.",
          ],
        },
        hint: {
          ar: "الأعضاء يجب أن تتطابق VLANs مسموحتها.",
          en: "Members must match allowed VLANs.",
        },
        solution: {
          language: "text",
          code: "Cause: member config mismatch (allowed VLANs differ) -> suspended for safety.\nFix: shut member, align via Po1 logical config, reopen, verify both P in summary.",
          explanation: {
            ar: "اختلاف أعضاء يعلّق المختلف حماية؛ توحيد عبر المنطقية.",
            en: "Member mismatch suspends the odd one for safety; unify via logical interface.",
          },
        },
      },
    ],
    takeawaysAr: [
      "EtherChannel روابط كثيرة برابط منطقي واحد يراه STP.",
      "LACP قياسي active في الطرفين هو القاعدة.",
      "تجزئة توزع التدفقات لا التدفق الواحد.",
      "تطابق أعضاء كامل أو تعليق حماية.",
      "هيئ المنطقية Po وتحقق بالأعلام.",
    ],
    takeawaysEn: [
      "EtherChannel: many links, one logical link to STP.",
      "LACP standard, active both ends, is the rule.",
      "Hashing spreads flows, not one flow.",
      "Full member match or protective suspension.",
      "Configure logical Po; verify by flags.",
    ],
    glossary: [
      {
        term: "EtherChannel",
        definition: {
          ar: "تجميع روابط فيزيائية في رابط منطقي واحد.",
          en: "Bundling physical links into one logical link.",
        },
      },
      {
        term: "LACP",
        definition: {
          ar: "بروتوكول تجميع قياسي 802.3ad.",
          en: "Standard 802.3ad aggregation protocol.",
        },
      },
      {
        term: "PAgP",
        definition: {
          ar: "بروتوكول تجميع خاص بـCisco.",
          en: "Cisco-proprietary aggregation protocol.",
        },
      },
      {
        term: "Port-Channel",
        definition: {
          ar: "واجهة منطقية للقناة المجمعة.",
          en: "Logical interface of the bundled channel.",
        },
      },
      {
        term: "Load Balancing Hash",
        definition: {
          ar: "تجزئة توزع التدفقات على الأعضاء.",
          en: "Hash spreading flows across members.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA EtherChannel LACP\ninterface range tengigabitEthernet0/1-2\n channel-group 1 mode active\ninterface port-channel 1\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30,40,50\nshow etherchannel summary",
    quiz: [
      {
        questionAr: "LACP passive في الطرفين ينتج:",
        questionEn: "LACP passive on both ends yields:",
        optionsAr: ["قناة بطيئة", "قناة PAgP", "حلقة", "لا قناة"],
        optionsEn: ["Slow channel", "PAgP channel", "Loop", "No channel"],
        answer: 3,
        explanationAr: "لا مبادر فلا تفاوض ولا قناة.",
        explanationEn: "No initiator means no negotiation, no channel.",
      },
      {
        questionAr: "نقل ملف واحد عبر قناة 2x1G سرعته القصوى:",
        questionEn: "One file transfer over a 2x1G channel maxes at:",
        optionsAr: ["1Gbps", "2Gbps", "500Mbps", "غير محدودة"],
        optionsEn: ["1Gbps", "2Gbps", "500Mbps", "Unlimited"],
        answer: 0,
        explanationAr: "تدفق واحد يلزم عضوًا واحدًا.",
        explanationEn: "One flow rides one member.",
      },
      {
        questionAr: "عضو معلّق s في ملخص القناة يعني غالبًا:",
        questionEn: "An s suspended member in the summary usually means:",
        optionsAr: [
          "قناة مثالية",
          "اختلاف تهيئة عضو عن إخوته",
          "سرعة زائدة",
          "VLAN صوتية",
        ],
        optionsEn: [
          "Perfect channel",
          "Member config differs from siblings",
          "Excess speed",
          "Voice VLAN",
        ],
        answer: 1,
        explanationAr: "التطابق شرط عضوية القناة.",
        explanationEn: "Matching is the channel membership condition.",
      },
      {
        questionAr: "البروتوكول القياسي متعدد المصنعين للتجميع:",
        questionEn: "Multi-vendor standard aggregation protocol:",
        optionsAr: ["PAgP", "DTP", "LACP", "VTP"],
        optionsEn: ["PAgP", "DTP", "LACP", "VTP"],
        answer: 2,
        explanationAr: "LACP ‏802.3ad قياسي وPAgP خاص بـCisco.",
        explanationEn: "LACP 802.3ad is standard; PAgP is Cisco-proprietary.",
      },
    ],
  },
];
