import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "fhrp-hsrp-gateway-redundancy",
    titleAr:
      "تكرار البوابة الأولى (FHRP): بروتوكول HSRP وبوابة افتراضية لا تسقط",
    titleEn: "First-hop redundancy: HSRP and a gateway that never falls",
    summaryAr:
      "بوابة الأجهزة نقطة فشل وحيدة حتى نكررها: فكرة FHRP وعنوان افتراضي مشترك، HSRP نشط واحتياطي وأولوية واستباق، تتبع واجهة صاعدة، مقارنة VRRP وGLBP، وتهيئة بوابة أقسام الشركة على محوّلي توزيع وتشخيص انقسام نشطين.",
    summaryEn:
      "The host gateway is a single failure point until duplicated: FHRP idea and shared virtual address, HSRP active/standby, priority and preempt, uplink tracking, VRRP and GLBP comparison, configuring company department gateways on two distribution switches, and diagnosing dual-active splits.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["دروس SVI وOSPF والتوجيه السابقة."],
    prerequisitesEn: ["Previous SVI, OSPF, and routing lessons."],
    objectivesAr: [
      "شرح FHRP وعنوان بوابة افتراضي مشترك.",
      "تهيئة HSRP نشط/احتياطي بأولوية واستباق.",
      "تتبع رابط صاعد لخفض أولوية عند سقوطه.",
      "المقارنة بين HSRP وVRRP وGLBP.",
      "تشخيص نشطين معًا وانقسام بوابة.",
    ],
    objectivesEn: [
      "Explain FHRP and shared virtual gateway address.",
      "Configure HSRP active/standby with priority and preempt.",
      "Track an uplink to drop priority on failure.",
      "Compare HSRP, VRRP, and GLBP.",
      "Diagnose dual-active gateway split.",
    ],
    explanationAr: [
      "أجهزة القسم تعرف بوابة واحدة؛ سقوط محوّلها يعزلها ولو بقيت الشبكة حية. FHRP يجعل موجّهين أو محوّلي L3 يتشاركان عنوان IP افتراضيًا واحدًا هو بوابة الأجهزة، وعنوان MAC افتراضيًا، فيعمل أحدهما نشطًا (Active) يمرر الحركة والآخر احتياطيًا (Standby) يراقب بنبضات Hello ويستلم عند صمت النشط، بلا تغيير أي جهاز طرفي.",
      "HSRP خاص بـCisco: أولوية افتراضية 100 والأعلى يفوز نشطًا، واستباق (Preempt) يسمح للأعلى أولوية باستعادة النشاط عند عودته بدل بقاء الاحتياطي. مجموعة HSRP لكل VLAN ببوابتها الافتراضية، ويمكن توزيع نشاط VLANs على المحوّلين موازنة: DSW1 نشط مبيعات/هندسة وDSW2 نشط خوادم/إدارة كجذور STP نفسها تناسقًا.",
      "تتبع الواجهة (Interface Tracking) يخفض أولوية النشط إن سقط رابطه الصاعد نحو القلب/المزوّد، فيستلم الاحتياطي السليم الصعود بدل نشط معزول يبتلع الحركة. بلا تتبع قد تبقى بوابة حية محليًا وميتة خروجًا.",
      "VRRP قياسي مفتوح بمفاهيم Master/Backup مشابهة وعنوان افتراضي قد يكون عنوان واجهة حقيقيًا، وGLBP خاص بـCisco يوزع الحمل فعليًا بين بوابات نشطة متعددة بعناوين MAC افتراضية مختلفة. الامتحان يركز HSRP تهيئة ويقارن الباقي تعرفًا.",
    ],
    explanationEn: [
      "Department hosts know one gateway; losing its switch isolates them though the network lives. FHRP lets two routers/L3 switches share one virtual IP as host gateway and a virtual MAC; one is Active forwarding traffic, the other Standby watching Hellos and taking over on Active silence—no host reconfiguration.",
      "HSRP is Cisco-proprietary: default priority 100, highest wins Active; preempt lets the higher-priority router reclaim Active on return instead of standby keeping it. One HSRP group per VLAN with its virtual gateway; activity can split across switches balancing—DSW1 active Sales/Engineering, DSW2 Servers/Management, mirroring STP roots for coherence.",
      "Interface tracking lowers Active priority if its uplink toward core/provider falls, so the healthy-uplink standby takes over instead of an isolated Active swallowing traffic. Without tracking a gateway can be locally alive and exit-dead.",
      "VRRP is the open standard with similar Master/Backup concepts, virtual address possibly a real interface address; GLBP is Cisco-proprietary truly load-balancing across multiple active gateways with different virtual MACs. The exam configures HSRP and compares the rest for recognition.",
    ],
    sections: [
      {
        title: {
          ar: "بوابات الشركة المكررة",
          en: "Duplicated company gateways",
        },
        paragraphs: {
          ar: [
            "على SVI مبيعات: DSW1 عنوان حقيقي .2 وأولوية 110 واستباق وبوابة افتراضية .1، وDSW2 عنوان .3 وأولوية 100 وبوابة افتراضية .1 نفسها. أجهزة المبيعات بوابتها .1 دائمًا؛ سقوط DSW1 ينقل .1 وMAC الافتراضي إلى DSW2 في ثوانٍ.",
            "كرر لكل قسم بمجموعة HSRP مرقمة برقم VLAN توثيقًا، ووزع النشاط بين المحوّلين، وفعّل مصادقة HSRP بسيطة أو تجزئة حيث تدعم حماية من بوابة غريبة.",
          ],
          en: [
            "On Sales SVI: DSW1 real .2 priority 110 preempt virtual gateway .1; DSW2 real .3 priority 100 same virtual .1. Sales hosts always gateway .1; losing DSW1 moves .1 and virtual MAC to DSW2 in seconds.",
            "Repeat per department with HSRP group numbered as VLAN for documentation, split activity across switches, and enable HSRP authentication where supported against rogue gateways.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1(config)# interface vlan10\nHQ-DSW1(config-if)# ip address 192.168.10.2 255.255.255.192\nHQ-DSW1(config-if)# standby version 2\nHQ-DSW1(config-if)# standby 10 ip 192.168.10.1\nHQ-DSW1(config-if)# standby 10 priority 110\nHQ-DSW1(config-if)# standby 10 preempt\nHQ-DSW1(config-if)# standby 10 track gigabitEthernet0/2 decrement 20\nHQ-DSW2(config)# interface vlan10\nHQ-DSW2(config-if)# ip address 192.168.10.3 255.255.255.192\nHQ-DSW2(config-if)# standby version 2\nHQ-DSW2(config-if)# standby 10 ip 192.168.10.1\nHQ-DSW2(config-if)# standby 10 priority 100\nHQ-DSW2(config-if)# standby 10 preempt\nHQ-DSW1# show standby brief",
          expectedOutput: "show standby brief على HQ-DSW1 ←\nVl10 10 110 P Active local 192.168.10.3 Virtual 192.168.10.1",
          explanation: {
            ar: "HSRP مبيعات بنشط مقصود وتتبع صاعد واستباق.",
            en: "Sales HSRP with deliberate active, uplink tracking, preempt.",
          },
        },
        table: {
          title: { ar: "مقارنة FHRP", en: "FHRP comparison" },
          headers: {
            ar: ["البروتوكول", "الأصل", "التوزيع"],
            en: ["Protocol", "Origin", "Distribution"],
          },
          rows: [
            {
              cellsAr: ["HSRP", "Cisco", "نشط واحد لكل مجموعة"],
              cellsEn: ["HSRP", "Cisco", "One active per group"],
            },
            {
              cellsAr: ["VRRP", "قياسي مفتوح", "Master واحد لكل مجموعة"],
              cellsEn: ["VRRP", "Open standard", "One master per group"],
            },
            {
              cellsAr: ["GLBP", "Cisco", "نشطون متعددون موازنة فعلية"],
              cellsEn: ["GLBP", "Cisco", "Multiple actives, true balancing"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وزّع نشاط VLANs",
            en: "Tip: split VLAN activity",
          },
          body: {
            ar: "نشط أقسام على محوّل ونشط أخرى على الثاني موازنة وتناسق مع جذور STP.",
            en: "Some VLANs active on one switch, others on the second—balancing coherent with STP roots.",
          },
        },
      },
      {
        title: { ar: "قراءة حالة HSRP", en: "Reading HSRP state" },
        paragraphs: {
          ar: [
            "show standby brief يعرض واجهة ومجموعة وأولوية وحالة Active/Standby وعنوانًا افتراضيًا لكل مجموعة في شاشة. نشطان معًا في مجموعة واحدة يعني انقسامًا: Hello لا تعبر بينهما بسبب VLAN أو جذع أو ACL أو إصدار HSRP مختلف، فيظن كل نفسه وحيدًا ويتصارعان على البوابة.",
            "اختبر بسقوط مخطط في مختبر: أغلق واجهة النشط وراقب انتقال الحالة وping بوابة مستمرًا بعدد حزم ضائعة مقبول، ثم أعد واستبق.",
          ],
          en: [
            "show standby brief lists interface, group, priority, Active/Standby state, and virtual address per group on one screen. Two Actives in one group means split: Hellos not crossing due to VLAN, trunk, ACL, or HSRP version mismatch, each thinking itself alone and fighting over the gateway.",
            "Test with planned lab failure: shut the Active interface, watch state transition and continuous gateway ping with acceptable loss count, then restore and preempt.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1# show standby brief\nInterface  Grp  Pri  P  State    Active          Standby         Virtual IP\nVl10       10   110  P  Active   local           192.168.10.3    192.168.10.1\nVl30       30   100  P  Standby  192.168.10.130  local           192.168.10.129",
          expectedOutput: "Vl10: Active محليًا (110) والاحتياطي 192.168.10.3\nVl30: Standby محليًا والنشط 192.168.10.130\nالبوابة الافتراضية للعملاء 192.168.10.1 دائمًا",
          explanation: {
            ar: "نشط مبيعات واحتياطي خوادم توزيعًا مقصودًا.",
            en: "Active Sales, standby Servers—deliberate split.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نشطان معًا انقسام لا تكرار",
            en: "Warning: dual Active is split, not redundancy",
          },
          body: {
            ar: "Hello محجوبة تعني بوابة متنازعة؛ أصلح عبورها فورًا.",
            en: "Blocked Hellos mean a contested gateway; fix their path immediately.",
          },
        },
      },
      {
        title: {
          ar: "تتبع واستباق بلا رفرفة",
          en: "Tracking and preempt without flapping",
        },
        paragraphs: {
          ar: [
            "خفض أولوية بتتبع يجب أن يعبر عتبة الاحتياطي: نشط 110 ينخفض 20 فيصبح 90 تحت احتياطي 100 فيستلم. خفض 5 فقط يبقيه 105 نشطًا معزولًا وعبثًا. احسب العتبة قبل التهيئة.",
            "استباق بتأخير (preempt delay) يمنع رفرفة عند عودة رابط مهتز: انتظر استقرارًا قبل استعادة النشاط. تكرار بلا تهدئة قد يكون أعطل من سقوط واحد نظيف.",
          ],
          en: [
            "Tracking decrement must cross standby threshold: Active 110 minus 20 becomes 90 below standby 100, handing over. Minus 5 leaves 105 still Active and isolated—pointless. Compute the threshold before configuring.",
            "Preempt delay prevents flapping on a shaky returning link: wait for stability before reclaiming Active. Redundancy without damping can out-fault one clean failure.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "! Active 110, standby 100, track decrement 20 -> 90 on uplink loss: handover\nstandby 10 track gigabitEthernet0/2 decrement 20\nstandby 10 preempt delay minimum 30",
          expectedOutput: "عند سقوط الرابط الصاعد: 110 − 20 = 90 < 100\n← ينتقل النشط إلى الاحتياطي، والاستباق مؤجل 30 ثانية ضد الرفرفة",
          explanation: {
            ar: "خفض يعبر العتبة واستباق مؤجل ضد الرفرفة.",
            en: "Threshold-crossing decrement and delayed preempt against flapping.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: HSRPv2 مجموعات أوسع",
            en: "Note: HSRPv2 wider groups",
          },
          body: {
            ar: "إصدار 2 يدعم مجموعات حتى 4095 وIPv6؛ وحّد الإصدار بين الطرفين.",
            en: "Version 2 supports groups to 4095 and IPv6; unify version both ends.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة افتراضية مختلفة بين الطرفين",
          en: "Mistake: differing virtual gateway between ends",
        },
        body: {
          ar: "مجموعة منقسمة بلا تكرار فعلي.",
          en: "Split group with no real redundancy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تتبع بخفض لا يعبر العتبة",
          en: "Mistake: tracking decrement not crossing threshold",
        },
        body: {
          ar: "نشط معزول يبقى نشطًا ويبتلع الحركة.",
          en: "Isolated Active stays Active swallowing traffic.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: بلا استباق وتوقع عودة تلقائية",
          en: "Mistake: no preempt expecting automatic return",
        },
        body: {
          ar: "الاحتياطي يبقى نشطًا بعد عودة الأقوى.",
          en: "Standby remains Active after stronger returns.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: HSRP هندسة", en: "Exercise: Engineering HSRP" },
        prompt: {
          ar: "هيئ HSRP قسم هندسة VLAN 20 شبكة 192.168.10.64/26: بوابة افتراضية .65، DSW2 نشطًا مقصودًا وDSW1 احتياطيًا، استباق وتتبع صاعد بخفض يعبر العتبة. اكتب الطرفين.",
          en: "Configure Engineering VLAN 20, 192.168.10.64/26 HSRP: virtual gateway .65, DSW2 deliberate Active, DSW1 standby, preempt and uplink tracking crossing threshold. Write both ends.",
        },
        requirements: {
          ar: ["عناوين حقيقية داخل الشبكة غير البوابة.", "أولويات وخفض محسوب."],
          en: [
            "Real addresses inside subnet, not the gateway.",
            "Priorities and computed decrement.",
          ],
        },
        hint: {
          ar: "نشط 110 واحتياطي 100 وخفض 20.",
          en: "Active 110, standby 100, decrement 20.",
        },
        solution: {
          language: "text",
          code: "HQ-DSW2 Vlan20: ip .66/26, standby 20 ip .65, priority 110, preempt, track uplink decrement 20\nHQ-DSW1 Vlan20: ip .67/26, standby 20 ip .65, priority 100, preempt\nVerify: show standby brief both ends (one Active, one Standby)",
          explanation: {
            ar: "نشاط هندسة على DSW2 موازنة مع مبيعات DSW1.",
            en: "Engineering active on DSW2 balancing Sales on DSW1.",
          },
        },
      },
      {
        title: { ar: "تمرين: شخّص نشطين", en: "Exercise: diagnose dual Active" },
        prompt: {
          ar: "مجموعة HSRP 10 تظهر Active على المحوّلين معًا بعد تغيير جذع حذف VLAN 10 من قائمته المسموحة. فسّر سلسلة السبب والإصلاح والتحقق.",
          en: "HSRP group 10 shows Active on both switches after a trunk change removed VLAN 10 from its allowed list. Explain cause chain, fix, verification.",
        },
        requirements: {
          ar: ["اذكر Hello المحجوبة.", "تحقق بحالة واحدة نشطة."],
          en: ["Mention blocked Hellos.", "Verify single Active state."],
        },
        hint: {
          ar: "بلا Hello يظن كل نفسه وحيدًا.",
          en: "Without Hellos each thinks itself alone.",
        },
        solution: {
          language: "text",
          code: "Cause: trunk no longer carries VLAN10, HSRP Hellos blocked, both claim Active (split).\nFix: restore VLAN10 to trunk allowed both ends; verify show standby brief: one Active, one Standby.",
          explanation: {
            ar: "انقسام Hello سببه جذع لا HSRP نفسه.",
            en: "Hello split caused by trunk, not HSRP itself.",
          },
        },
      },
    ],
    takeawaysAr: [
      "FHRP بوابة افتراضية مشتركة بلا تغيير أجهزة.",
      "HSRP أعلى أولوية نشط واستباق للعودة.",
      "تتبع صاعد بخفض يعبر عتبة الاحتياطي.",
      "وزع نشاط VLANs بين المحوّلين موازنة.",
      "نشطان معًا انقسام Hello لا تكرار.",
    ],
    takeawaysEn: [
      "FHRP: shared virtual gateway, no host changes.",
      "HSRP highest priority Active; preempt for return.",
      "Uplink tracking decrement crossing standby threshold.",
      "Split VLAN activity across switches for balance.",
      "Dual Active is Hello split, not redundancy.",
    ],
    glossary: [
      {
        term: "FHRP",
        definition: {
          ar: "تكرار قفزة أولى لبوابة الأجهزة.",
          en: "First-hop redundancy for host gateway.",
        },
      },
      {
        term: "HSRP",
        definition: {
          ar: "بروتوكول بوابة احتياطية خاص بـCisco.",
          en: "Cisco hot standby router protocol.",
        },
      },
      {
        term: "Virtual IP",
        definition: {
          ar: "عنوان بوابة افتراضي مشترك بين موجّهين.",
          en: "Shared virtual gateway address between routers.",
        },
      },
      {
        term: "Preempt",
        definition: {
          ar: "استباق استعادة النشاط للأعلى أولوية.",
          en: "Higher priority reclaiming Active.",
        },
      },
      {
        term: "Interface Tracking",
        definition: {
          ar: "تتبع واجهة لخفض أولوية عند سقوطها.",
          en: "Tracking an interface to drop priority on failure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA HSRP gateway redundancy\ninterface vlan10\n ip address 192.168.10.2 255.255.255.192\n standby version 2\n standby 10 ip 192.168.10.1\n standby 10 priority 110\n standby 10 preempt\nshow standby brief",
    quiz: [
      {
        questionAr: "أجهزة قسم بوابتها في HSRP هي:",
        questionEn: "Department hosts' HSRP gateway is:",
        optionsAr: [
          "عنوان النشط الحقيقي",
          "عنوان الاحتياطي",
          "العنوان الافتراضي المشترك",
          "عنوان VLAN 1",
        ],
        optionsEn: [
          "Active's real address",
          "Standby's address",
          "Shared virtual address",
          "VLAN 1 address",
        ],
        answer: 2,
        explanationAr: "افتراضي ثابت مهما تبدل النشط.",
        explanationEn: "Virtual stays constant whoever is Active.",
      },
      {
        questionAr: "نشط 110 واحتياطي 100 وتتبع بخفض 5 عند سقوط صاعد؛ النتيجة:",
        questionEn:
          "Active 110, standby 100, tracking decrement 5 on uplink loss; result:",
        optionsAr: [
          "يستلم الاحتياطي",
          "ينقسم نشطان",
          "تتوقف البوابة",
          "يبقى النشط 105 معزولًا",
        ],
        optionsEn: [
          "Standby takes over",
          "Dual Active split",
          "Gateway stops",
          "Active stays 105 isolated",
        ],
        answer: 3,
        explanationAr: "خفض لا يعبر العتبة عبث.",
        explanationEn: "Non-crossing decrement is pointless.",
      },
      {
        questionAr: "بروتوكول FHRP القياسي المفتوح:",
        questionEn: "Open-standard FHRP protocol:",
        optionsAr: ["VRRP", "HSRP", "GLBP", "DTP"],
        optionsEn: ["VRRP", "HSRP", "GLBP", "DTP"],
        answer: 0,
        explanationAr: "VRRP قياسي وHSRP/GLBP خاصا Cisco.",
        explanationEn: "VRRP standard; HSRP/GLBP Cisco-proprietary.",
      },
      {
        questionAr: "نشطان HSRP معًا يعني غالبًا:",
        questionEn: "Dual HSRP Active usually means:",
        optionsAr: [
          "تكرار مثالي",
          "Hello محجوبة وانقسام مجموعة",
          "موازنة GLBP",
          "أولوية متساوية صحية",
        ],
        optionsEn: [
          "Perfect redundancy",
          "Blocked Hellos, group split",
          "GLBP balancing",
          "Healthy equal priority",
        ],
        answer: 1,
        explanationAr: "كل يظن نفسه وحيدًا لغياب Hello.",
        explanationEn: "Each thinks itself alone without Hellos.",
      },
    ],
  },
  {
    slug: "ipv6-routing-ospfv3",
    titleAr: "توجيه IPv6 وOSPFv3: ثابت وافتراضي وجيران برابط محلي (Link-Local)",
    titleEn:
      "IPv6 routing and OSPFv3: static, default, and link-local neighbors",
    summaryAr:
      "نكمل اتصال IP بالجيل الجديد: تفعيل توجيه IPv6، مسارات ثابتة وافتراضية بلا NAT، OSPFv3 بمعرف موجّه IPv4 الشكل وجيران رابط محلي ومنطقة 0، مقارنة OSPFv2، ازدواج مكدس عملي، وتشخيص توجيه IPv6.",
    summaryEn:
      "Completing IP connectivity with the new generation: enabling IPv6 routing, static and default routes without NAT, OSPFv3 with IPv4-shaped router ID, link-local neighbors and area 0, OSPFv2 comparison, practical dual stack, and IPv6 routing diagnosis.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درس عنونة IPv6 وSLAAC ودرسا OSPF السابقان."],
    prerequisitesEn: ["IPv6 addressing/SLAAC and both OSPF lessons."],
    objectivesAr: [
      "تهيئة مسارات IPv6 ثابتة وافتراضية.",
      "تهيئة OSPFv3 على واجهات بمنطقة 0.",
      "شرح جيران رابط محلي ومعرف موجّه OSPFv3.",
      "المقارنة بين OSPFv2 وOSPFv3.",
      "تشخيص توجيه IPv6 بجدول وping وتتبع.",
    ],
    objectivesEn: [
      "Configure IPv6 static and default routes.",
      "Configure OSPFv3 on interfaces in area 0.",
      "Explain link-local neighbors and OSPFv3 router ID.",
      "Compare OSPFv2 and OSPFv3.",
      "Diagnose IPv6 routing with table, ping, traceroute.",
    ],
    explanationAr: [
      "توجيه IPv6 يبدأ بـipv6 unicast-routing وإلا فالجهاز مضيف لا موجّه. مسار ثابت: ipv6 route وجهة/بادئة قفزة أو واجهة، وافتراضي ::/0 نحو مزوّد. لا NAT في التصميم الأصيل: عناوين عالمية من الطرف إلى الطرف وجدار ناري يقرر السماح، فتعود الشفافية التي كسرها NAT في IPv4.",
      "OSPFv3 نظير v2 لمنطق حالة الرابط لكنه يعمل على الواجهة مباشرة: ipv6 ospf 1 area 0 على كل واجهة مشاركة، بلا أمر network وقناع معكوس. جيرانه بعناوين رابط محلي fe80، ومعرف موجّهه ما زال 32 بتًا بصيغة IPv4 الشكل ويضبط يدويًا. منطقة 0 وتكلفة وDR وHello بمفاهيم مألوفة.",
      "ازدواج المكدس (Dual Stack) يشغّل IPv4 وIPv6 معًا على الواجهات والبروتوكولات نفسها: OSPFv2 لشبكات IPv4 وOSPFv3 لشبكات IPv6 بجدولي توجيه منفصلين. تشغيل أحدهما لا يهيئ الآخر؛ خطأ شائع افتراض أن OSPF واحدًا يغطي الجيلين.",
      "تشخيص IPv6: show ipv6 route للجدول ورموزه، وshow ipv6 ospf neighbor للتجاور، وping لعنوان عالمي ثم رابط محلي بواجهة خارجة، وtraceroute ipv6 للمسار. غياب مسار افتراضي ::/0 بصمة «محلي يعمل وإنترنت لا».",
    ],
    explanationEn: [
      "IPv6 routing starts with ipv6 unicast-routing, else the device is a host not router. Static: ipv6 route destination/prefix next-hop or interface; default ::/0 toward provider. No NAT in native design: global end-to-end addresses with firewall deciding permission, restoring transparency IPv4 NAT broke.",
      "OSPFv3 mirrors v2 link-state logic but runs directly on interfaces: ipv6 ospf 1 area 0 per participating interface, no network/wildcard command. Neighbors use link-local fe80 addresses; router ID remains 32-bit IPv4-shaped, set manually. Area 0, cost, DR, and Hello concepts are familiar.",
      "Dual stack runs IPv4 and IPv6 together on same interfaces/protocols: OSPFv2 for IPv4 networks, OSPFv3 for IPv6, separate routing tables. Running one configures nothing of the other; assuming one OSPF covers both generations is a common error.",
      "IPv6 diagnosis: show ipv6 route table/codes, show ipv6 ospf neighbor adjacency, ping global then link-local with exit interface, traceroute ipv6 for path. Missing ::/0 default fingerprints 'local works, internet does not'.",
    ],
    sections: [
      {
        title: {
          ar: "IPv6 مقر وفرع بـOSPFv3",
          en: "HQ-branch IPv6 with OSPFv3",
        },
        paragraphs: {
          ar: [
            "بادئات شركة 2001:db8:10::/48 مقرًا و2001:db8:40::/48 فرعًا، وشبكات أقسام /64 منها، ورابط بين الموجّهين برابط محلي فقط بلا عالمي حتى. OSPFv3 على واجهات الأقسام سلبية وعلى الرابط نشطًا، وافتراضي IPv6 نحو المزوّد في المقر.",
            "لاحظ أن رابطًا برابط محلي فقط يوجّه عالميًا عبره؛ القفزة التالية fe80 للجار. IPv6 يفصل عنوان الرابط عن عنوان الشبكة بأناقة.",
          ],
          en: [
            "Company prefixes 2001:db8:10::/48 HQ and 2001:db8:40::/48 branch, department /64s carved, inter-router link link-local only, no global needed. OSPFv3 passive on department interfaces, active on link, IPv6 default toward provider at HQ.",
            "Note a link-local-only link routes global traffic across it; next hop is neighbor fe80. IPv6 elegantly separates link addressing from network addressing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# ipv6 unicast-routing\nHQ-R1(config)# ipv6 router ospf 1\nHQ-R1(config-rtr)# router-id 1.1.1.1\nHQ-R1(config-rtr)# passive-interface default\nHQ-R1(config)# interface gigabitEthernet0/0\nHQ-R1(config-if)# ipv6 address 2001:db8:10:1::1/64\nHQ-R1(config-if)# ipv6 ospf 1 area 0\nHQ-R1(config)# interface gigabitEthernet0/2\nHQ-R1(config-if)# ipv6 ospf 1 area 0\nHQ-R1(config-router)# no passive-interface gigabitEthernet0/2\nHQ-R1(config)# ipv6 route ::/0 2001:db8:ffff::1\nHQ-R1# show ipv6 ospf neighbor\nHQ-R1# show ipv6 route",
          expectedOutput: "show ipv6 ospf neighbor ← جار الفرع FULL عبر Gi0/2\nshow ipv6 route ← OI نحو شبكات الفرع وS ::/0 via 2001:db8:ffff::1",
          explanation: {
            ar: "OSPFv3 واجهاتي وافتراضي IPv6 نحو المزوّد.",
            en: "Interface-based OSPFv3 and IPv6 provider default.",
          },
        },
        table: {
          title: { ar: "OSPFv2 مقابل OSPFv3", en: "OSPFv2 versus OSPFv3" },
          headers: {
            ar: ["الجانب", "OSPFv2", "OSPFv3"],
            en: ["Aspect", "OSPFv2", "OSPFv3"],
          },
          rows: [
            {
              cellsAr: ["الجيل", "IPv4", "IPv6 (وIPv4 اختياريًا)"],
              cellsEn: ["Generation", "IPv4", "IPv6 (optionally IPv4)"],
            },
            {
              cellsAr: ["التفعيل", "network بقناع معكوس", "على الواجهة مباشرة"],
              cellsEn: [
                "Enabling",
                "network + wildcard",
                "Directly on interface",
              ],
            },
            {
              cellsAr: ["عنوان الجار", "IPv4 الواجهة", "رابط محلي fe80"],
              cellsEn: [
                "Neighbor address",
                "Interface IPv4",
                "Link-local fe80",
              ],
            },
            {
              cellsAr: ["معرف الموجّه", "32 بتًا", "32 بتًا بصيغة IPv4"],
              cellsEn: ["Router ID", "32-bit", "32-bit IPv4-shaped"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سلبية افتراضية في OSPFv3 أيضًا",
            en: "Tip: default passive in OSPFv3 too",
          },
          body: {
            ar: "نفس انضباط v2: نشاط روابط الموجّهات فقط.",
            en: "Same v2 discipline: activity on router links only.",
          },
        },
      },
      {
        title: {
          ar: "ثابت IPv6 وافتراضي فرع",
          en: "Branch IPv6 static and default",
        },
        paragraphs: {
          ar: [
            "فرع صغير بلا OSPFv3: افتراضي ::/0 نحو مقر بقفزة رابط محلي للجار مع واجهة خارجة مذكورة لأن الرابط المحلي غامض بين الواجهات. صيغة ipv6 route ::/0 واجهة fe80::1 تجمع التحديدين.",
            "المقر يرد بمسار ثابت لبادئة الفرع 2001:db8:40::/48 أو يتعلمها OSPFv3؛ ذهاب وعودة كقاعدة IPv4 نفسها.",
          ],
          en: [
            "Small branch without OSPFv3: default ::/0 toward HQ via neighbor link-local with exit interface stated because link-local is ambiguous across interfaces. Form ipv6 route ::/0 interface fe80::1 combines both specifiers.",
            "HQ replies with a static to branch prefix 2001:db8:40::/48 or learns it via OSPFv3; go-and-return as in IPv4.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Branch-R1(config)# ipv6 unicast-routing\nBranch-R1(config)# ipv6 route ::/0 gigabitEthernet0/2 fe80::1\nHQ-R1(config)# ipv6 route 2001:db8:40::/48 gigabitEthernet0/2 fe80::2\nBranch-R1# show ipv6 route",
          expectedOutput: "Branch: S ::/0 via FE80::1, GigabitEthernet0/2\nHQ: S 2001:DB8:40::/48 via FE80::2, GigabitEthernet0/2",
          explanation: {
            ar: "افتراضي فرع وعودة مقر بقفزات رابط محلي وواجهات.",
            en: "Branch default and HQ return via link-local hops with interfaces.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قفزة رابط محلي تحتاج واجهة",
            en: "Note: link-local next hop needs interface",
          },
          body: {
            ar: "fe80 وحده لا يحدد أي رابط؛ اذكر الواجهة الخارجة دائمًا.",
            en: "fe80 alone does not identify the link; always state exit interface.",
          },
        },
      },
      {
        title: { ar: "تشخيص IPv6 متدرج", en: "Staged IPv6 diagnosis" },
        paragraphs: {
          ar: [
            "تدرج: رابط محلي للجار بواجهة، عنوان عالمي للجار، بوابة قسم، وجهة فرع، وجهة إنترنت. كل نجاح يستبعد طبقة: رابط، تجاور، توجيه داخلي، افتراضي. جدول بلا ::/0 ونجاح محلي يعني افتراضيًا مفقودًا لا عطل DNS أولًا.",
            "DNS في IPv6 بسجلات AAAA وعناوين خادم عبر SLAAC/RDNSS أو DHCPv6؛ نجاح ping بعنوان وفشل اسم بصمة DNS كـIPv4 تمامًا.",
          ],
          en: [
            "Stage it: neighbor link-local with interface, neighbor global, department gateway, branch destination, internet destination. Each success excludes a layer: link, adjacency, internal routing, default. Table without ::/0 plus local success means missing default, not DNS first.",
            "IPv6 DNS uses AAAA records and server addresses via SLAAC/RDNSS or DHCPv6; ping-by-address success with name failure fingerprints DNS exactly as IPv4.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# ping fe80::2%GigabitEthernet0/2\nHQ-R1# ping 2001:db8:40:1::1\nHQ-R1# traceroute ipv6 2001:db8:40:1::1\nHQ-R1# show ipv6 route ::/0",
          expectedOutput: "ping fe80::2%GigabitEthernet0/2 ← !!!!!\nping 2001:db8:40:1::1 ← !!!!!\ntraceroute ipv6 ← قفزات حتى وجهة الفرع",
          explanation: {
            ar: "فحص متدرج رابطًا وتوجيهًا وافتراضيًا.",
            en: "Staged link, routing, and default checks.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسيان ipv6 unicast-routing",
            en: "Warning: forgetting ipv6 unicast-routing",
          },
          body: {
            ar: "عناوين صحيحة ولا تمرير بين الواجهات؛ أول فحص IPv6.",
            en: "Correct addresses, no inter-interface forwarding; first IPv6 check.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: OSPFv2 يغطي IPv6 ظنًا",
          en: "Mistake: assuming OSPFv2 covers IPv6",
        },
        body: {
          ar: "جيلان بعمليتين وجدولين منفصلين.",
          en: "Two generations, two processes and tables.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفزة fe80 بلا واجهة",
          en: "Mistake: fe80 next hop without interface",
        },
        body: {
          ar: "غموض رابط يمنع التثبيت أو يخطئه.",
          en: "Link ambiguity prevents or misdirects installation.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: بحث NAT في IPv6 الأصيل",
          en: "Mistake: hunting NAT in native IPv6",
        },
        body: {
          ar: "عالمي من الطرف لطرف وجدار يقرر السماح.",
          en: "Global end-to-end; firewall decides permission.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: OSPFv3 فرع", en: "Exercise: branch OSPFv3" },
        prompt: {
          ar: "هيئ Branch-R1 OSPFv3: معرف 2.2.2.2، واجهة أقسام 2001:db8:40:1::1/64 سلبية، ورابط Gi0/2 نشط منطقة 0، وتحقق بجار وجدول.",
          en: "Configure Branch-R1 OSPFv3: ID 2.2.2.2, department interface 2001:db8:40:1::1/64 passive, link Gi0/2 active area 0; verify neighbor and table.",
        },
        requirements: {
          ar: ["تفعيل على الواجهات لا network.", "سلبية أقسام صريحة."],
          en: [
            "Interface enabling, no network command.",
            "Explicit department passivity.",
          ],
        },
        hint: {
          ar: "ipv6 ospf 1 area 0 على كل واجهة مشاركة.",
          en: "ipv6 ospf 1 area 0 on each participating interface.",
        },
        solution: {
          language: "text",
          code: "Branch-R1(config)# ipv6 unicast-routing\nBranch-R1(config)# ipv6 router ospf 1\nBranch-R1(config-rtr)# router-id 2.2.2.2\nBranch-R1(config-rtr)# passive-interface default\nBranch-R1(config)# interface gigabitEthernet0/0\nBranch-R1(config-if)# ipv6 address 2001:db8:40:1::1/64\nBranch-R1(config-if)# ipv6 ospf 1 area 0\nBranch-R1(config)# interface gigabitEthernet0/2\nBranch-R1(config-if)# ipv6 ospf 1 area 0\nBranch-R1(config-router)# no passive-interface gigabitEthernet0/2\nBranch-R1# show ipv6 ospf neighbor\nBranch-R1# show ipv6 route",
          explanation: {
            ar: "OSPFv3 فرع مرآة مقر بسلبية ونشاط رابط.",
            en: "Branch OSPFv3 mirroring HQ: passive departments, active link.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص إنترنت IPv6",
          en: "Exercise: diagnose IPv6 internet",
        },
        prompt: {
          ar: "أجهزة تصل أقسامًا وفرعًا IPv6 ولا تصل إنترنت، وجدول المقر بلا ::/0. فسّر وأصلح وتحقق بوجهة خارجية.",
          en: "Hosts reach departments and branch over IPv6 but not internet; HQ table lacks ::/0. Explain, fix, verify with an external destination.",
        },
        requirements: {
          ar: ["اذكر دور الافتراضي.", "تحقق بجدول وping."],
          en: ["State default's role.", "Verify by table and ping."],
        },
        hint: {
          ar: "محلي ناجح ومجهول فاشل يعني افتراضيًا مفقودًا.",
          en: "Local success, unknown failure means missing default.",
        },
        solution: {
          language: "text",
          code: "Cause: no IPv6 default route; unknown destinations have nowhere to go.\nFix: ipv6 route ::/0 toward provider; verify show ipv6 route ::/0 and ping external IPv6.",
          explanation: {
            ar: "افتراضي مفقود لا عطل أقسام.",
            en: "Missing default, not department fault.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ipv6 unicast-routing أول خطوة توجيه.",
      "OSPFv3 على الواجهة وجيران رابط محلي.",
      "معرف موجّه 32 بتًا في الجيلين.",
      "ازدواج مكدس بجدولين وبروتوكولين منفصلين.",
      "بلا ::/0 محلي يعمل وإنترنت لا.",
    ],
    takeawaysEn: [
      "ipv6 unicast-routing is routing step one.",
      "OSPFv3 on interfaces, link-local neighbors.",
      "32-bit router ID in both generations.",
      "Dual stack: separate tables and protocols.",
      "Without ::/0 local works, internet does not.",
    ],
    glossary: [
      {
        term: "OSPFv3",
        definition: {
          ar: "OSPF لجيل IPv6 بتفعيل واجهاتي.",
          en: "OSPF for IPv6 with interface enabling.",
        },
      },
      {
        term: "Dual Stack",
        definition: {
          ar: "ازدواج مكدس IPv4 وIPv6 معًا.",
          en: "IPv4 and IPv6 running together.",
        },
      },
      {
        term: "Link-Local Neighbor",
        definition: {
          ar: "جار بعنوان fe80 على الرابط.",
          en: "Neighbor via fe80 link address.",
        },
      },
      {
        term: "Default Route IPv6",
        definition: {
          ar: "مسار افتراضي ::/0 ملاذ أخير.",
          en: "::/0 last-resort default route.",
        },
      },
      {
        term: "AAAA Record",
        definition: {
          ar: "سجل DNS لعنوان IPv6.",
          en: "DNS record for IPv6 addresses.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA IPv6 routing / OSPFv3\nipv6 unicast-routing\nipv6 router ospf 1\n router-id 1.1.1.1\ninterface gigabitEthernet0/2\n ipv6 ospf 1 area 0\nshow ipv6 ospf neighbor\nshow ipv6 route",
    quiz: [
      {
        questionAr: "أول أمر لتوجيه IPv6 على موجّه:",
        questionEn: "First command for IPv6 routing on a router:",
        optionsAr: [
          "ipv6 ospf 1 area 0",
          "ipv6 route ::/0",
          "router ospf 1",
          "ipv6 unicast-routing",
        ],
        optionsEn: [
          "ipv6 ospf 1 area 0",
          "ipv6 route ::/0",
          "router ospf 1",
          "ipv6 unicast-routing",
        ],
        answer: 3,
        explanationAr: "بلاه الجهاز مضيف لا يمرر بين واجهات.",
        explanationEn: "Without it the device is a host, not forwarding.",
      },
      {
        questionAr: "تفعيل OSPFv3 يكون:",
        questionEn: "OSPFv3 is enabled:",
        optionsAr: [
          "على الواجهة بـipv6 ospf 1 area 0",
          "بأمر network وقناع معكوس",
          "بـVLAN فقط",
          "تلقائيًا مع IPv6",
        ],
        optionsEn: [
          "On interface via ipv6 ospf 1 area 0",
          "network with wildcard",
          "By VLAN only",
          "Automatically with IPv6",
        ],
        answer: 0,
        explanationAr: "واجهاتي بلا network ولا معكوس.",
        explanationEn: "Interface-based, no network/wildcard.",
      },
      {
        questionAr: "جيران OSPFv3 يتواصلون بعناوين:",
        questionEn: "OSPFv3 neighbors communicate via:",
        optionsAr: ["عالمية فقط", "رابط محلي fe80", "بث عام", "MAC فقط"],
        optionsEn: ["Global only", "Link-local fe80", "Broadcast", "MAC only"],
        answer: 1,
        explanationAr: "رابط محلي لكل واجهة جار.",
        explanationEn: "Link-local per neighbor interface.",
      },
      {
        questionAr: "محلي IPv6 يعمل وإنترنت لا وجدول بلا ::/0 يعني:",
        questionEn: "Local IPv6 works, internet fails, table lacks ::/0 means:",
        optionsAr: [
          "DNS حتمًا",
          "OSPFv2 متوقف",
          "افتراضي IPv6 مفقود",
          "MTU صغير",
        ],
        optionsEn: [
          "Certainly DNS",
          "OSPFv2 down",
          "Missing IPv6 default",
          "Small MTU",
        ],
        answer: 2,
        explanationAr: "المجهول بلا ملاذ أخير يضيع.",
        explanationEn: "Unknowns without last resort are lost.",
      },
    ],
  },
];
