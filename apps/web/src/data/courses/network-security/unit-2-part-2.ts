import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "segmentation-dmz-microsegmentation",
    titleAr:
      "التجزئة وDMZ والتجزئة الدقيقة (Microsegmentation): لا حركة جانبية حرة",
    titleEn:
      "Segmentation, DMZ, and microsegmentation: no free lateral movement",
    summaryAr:
      "من شبكة مسطحة إلى مناطق ثقة وDMZ وحركة شرق-غرب مضبوطة وتجزئة دقيقة حول كل عبء عمل، بتصميم شركة صغيرة قابل للاختبار في المختبر.",
    summaryEn:
      "From flat network to trust zones, DMZ, controlled east-west traffic, and microsegmentation around each workload, with a testable small-company design in the lab.",
    duration: "85 دقيقة",
    source:
      "https://www.cisa.gov/resources-tools/resources/network-segmentation",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح خطر الشبكة المسطحة والحركة الجانبية.",
      "تصميم مناطق: إنترنت وDMZ وداخلي وإدارة.",
      "التمييز بين حركة شمال-جنوب وشرق-غرب.",
      "تطبيق تجزئة دقيقة حول خادم حساس.",
      "اختبار مصفوفة سماح/رفض بين المناطق.",
    ],
    objectivesEn: [
      "Explain flat-network danger and lateral movement.",
      "Design zones: internet, DMZ, internal, management.",
      "Distinguish north-south from east-west traffic.",
      "Apply microsegmentation around a sensitive server.",
      "Test an allow/deny matrix between zones.",
    ],
    explanationAr: [
      "الشبكة المسطحة مدينة بلا أحياء: جهاز ضيف مصاب يطرق باب خادم الرواتب مباشرة. التجزئة (Segmentation) أحياء ببوابات: كل منطقة ثقة وسياسة عبور صريحة، والحركة الجانبية (Lateral Movement) تصبح رحلة مراقبة لا نزهة.",
      "DMZ منطقة وسطى للخدمات المكشوفة كويب وبريد: الإنترنت يصلها، وهي لا تصل للداخل إلا بقنوات ضيقة محددة. اختراق خادم ويب DMZ لا يفتح شبكة الموظفين.",
      "التجزئة الدقيقة (Microsegmentation) جدار حول كل عبء عمل: خادم قاعدة بيانات لا يقبل إلا من خادم التطبيق على منفذه، حتى داخل المنطقة نفسها. شرق-غرب (بين الخوادم) يُضبط كشمال-جنوب (دخول وخروج).",
    ],
    explanationEn: [
      "A flat network is a city without districts: an infected guest device knocks directly on the payroll server. Segmentation is districts with gates: each zone has trust and explicit crossing policy; lateral movement becomes a watched journey, not a stroll.",
      "The DMZ is a middle zone for exposed services like web/mail: internet reaches it; it reaches inside only through narrow defined channels. Compromising a DMZ web server does not open the staff network.",
      "Microsegmentation is a firewall around each workload: a database server accepts only from the app server on its port, even within the same zone. East-west (server-to-server) is controlled like north-south (in/out).",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — مصفوفة مناطق",
          en: "Start here: easy example—zone matrix",
        },
        paragraphs: {
          ar: [
            "ارسم جدول من يصل لمن قبل أي إعداد: ضيوف وموظفون وDMZ وخوادم وإدارة. المصفوفة سياسة، والجدار تنفيذها.",
            "كل خلية فارغة رفض افتراضي؛ السماح استثناء مبرر.",
          ],
          en: [
            "Draw who reaches whom before any configuration: guests, staff, DMZ, servers, management. The matrix is policy; the firewall implements it.",
            "Every empty cell is default deny; allow is a justified exception.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'guests -> internet:443 ALLOW\\nguests -> servers DENY\\nstaff -> dmz-web:443 ALLOW\\ndmz-web -> db:5432 ALLOW (app only)\\nmgmt -> devices:22 ALLOW\\n* -> * DENY default\\n'",
          explanation: {
            ar: "(1) ضيوف لإنترنت فقط. (2) ضيوف للخوادم ممنوعون. (3) موظفون لويب DMZ. (4) ويب لقاعدة بيانات بمنفذها فقط. (5) إدارة لأجهزة. (6) الباقي رفض افتراضي.",
            en: "(1) Guests to internet only. (2) Guests to servers denied. (3) Staff to DMZ web. (4) Web to database on its port only. (5) Management to devices. (6) Rest default deny.",
          },
          expectedOutput:
            "guests -> internet:443 ALLOW\nguests -> servers DENY\nstaff -> dmz-web:443 ALLOW\ndmz-web -> db:5432 ALLOW (app only)\nmgmt -> devices:22 ALLOW\n* -> * DENY default",
        },
        table: {
          title: {
            ar: "قرار: منطقة لكل دور",
            en: "Decision: a zone per role",
          },
          headers: {
            ar: ["المنطقة", "فيها", "تثق بمن"],
            en: ["Zone", "Contains", "Trusts whom"],
          },
          rows: [
            {
              cellsAr: ["ضيوف", "هواتف زوار", "لا أحد داخليًا"],
              cellsEn: ["Guests", "Visitor phones", "No one internal"],
            },
            {
              cellsAr: ["DMZ", "ويب وبريد مكشوف", "قنوات ضيقة للداخل"],
              cellsEn: ["DMZ", "Exposed web/mail", "Narrow channels inside"],
            },
            {
              cellsAr: ["موظفون", "محطات عمل", "DMZ وخدمات محددة"],
              cellsEn: ["Staff", "Workstations", "DMZ and defined services"],
            },
            {
              cellsAr: ["إدارة", "واجهات أجهزة", "أشخاص إدارة فقط"],
              cellsEn: ["Management", "Device interfaces", "Admin people only"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التجزئة تقلل الانفجار",
            en: "Note: segmentation shrinks blast radius",
          },
          body: {
            ar: "هدفها أن يكون الاختراق حادث منطقة لا كارثة شركة.",
            en: "Its goal: a breach is a zone incident, not a company catastrophe.",
          },
        },
      },
      {
        title: {
          ar: "شرق-غرب: الخطر الصامت",
          en: "East-west: the silent danger",
        },
        paragraphs: {
          ar: [
            "أغلب الجدران تراقب الباب الأمامي وتترك الخوادم تتكلم بحرية خلفه. مهاجم دخل خادم ويب يقفز لقاعدة بيانات وملفات بلا بوابة. ضبط شرق-غرب يغلق القفز.",
            "ابدأ بأخطر خادم: قاعدة البيانات تقبل من التطبيق فقط، والنسخ الاحتياطي يقبل من خادم النسخ فقط.",
          ],
          en: [
            "Most firewalls watch the front door and let servers talk freely behind it. An attacker in a web server hops to database and files gateless. East-west control closes the hop.",
            "Start with the most dangerous server: database accepts app only; backup accepts backup server only.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# on lab db server: allow app server only (concept)\nsudo ufw allow from 10.10.20.10 to any port 5432\nsudo ufw status numbered | head -5",
          explanation: {
            ar: "(1) تعليق مفاهيمي داخل مختبرك. (2) سماح من خادم التطبيق فقط لمنفذ قاعدة البيانات. (3) عرض القواعد مرقمة للتدقيق. جدار حول عبء واحد.",
            en: "(1) Conceptual comment inside your lab. (2) Allow only the app server to the database port. (3) List numbered rules to audit. A firewall around one workload.",
          },
          expectedOutput: "Status: active\n[ 1] 5432 ALLOW IN 10.10.20.10",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجزئة بلا خريطة حركة",
            en: "Warning: segmentation without a traffic map",
          },
          body: {
            ar: "قطع قنوات شرعية مجهولة يكسر عملًا؛ ارسم الحركة الحالية وراقب قبل المنع.",
            en: "Cutting unknown legitimate channels breaks work; map current traffic and monitor before denying.",
          },
        },
      },
      {
        title: {
          ar: "اختبار المصفوفة قبولًا",
          en: "Testing the matrix as acceptance",
        },
        paragraphs: {
          ar: [
            "من كل منطقة جرّب سماحًا متوقعًا ورفضًا متوقعًا وسجل النتيجة والسجل. مصفوفة بلا اختبار أمنية ورقية.",
            "كرر الاختبار بعد كل تغيير منطقة أو قاعدة؛ الانحدار الأمني صامت.",
          ],
          en: [
            "From each zone test an expected allow and expected deny; record result and log. An untested matrix is paper security.",
            "Repeat after every zone/rule change; security regression is silent.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بالضيوف والإدارة",
            en: "Tip: start with guests and management",
          },
          body: {
            ar: "أعلى عائد بأقل كسر: عزل ضيوف وتقييد إدارة أولًا.",
            en: "Highest return, least breakage: isolate guests and restrict management first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: DMZ تصل للداخل بحرية",
          en: "Mistake: DMZ freely reaches inside",
        },
        body: {
          ar: "DMZ مكشوفة؛ قنواتها للداخل أضيق ما يمكن وموثقة.",
          en: "DMZ is exposed; its inside channels must be narrowest and documented.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجزئة مناطق وشرق-غرب حر",
          en: "Mistake: zone segmentation with free east-west",
        },
        body: {
          ar: "القفز بين الخوادم يلغي فائدة المناطق من الداخل.",
          en: "Server hopping cancels zone benefit from inside.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: منع بلا خريطة حركة",
          en: "Mistake: denying without a traffic map",
        },
        body: {
          ar: "قنوات شرعية مجهولة تنكسر وتدفع لفتح واسع مرتجع.",
          en: "Unknown legitimate channels break, pushing panicked wide opening.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة شركة",
          en: "Exercise: company matrix",
        },
        prompt: {
          ar: "ارسم مصفوفة خمس مناطق بسماحات مبررة ورفض افتراضي.",
          en: "Draw a five-zone matrix with justified allows and default deny.",
        },
        requirements: {
          ar: ["كل سماح بسبب."],
          en: ["Every allow with a reason."],
        },
        hint: {
          ar: "ابدأ بالضيوف والإدارة.",
          en: "Start with guests and management.",
        },
        solution: {
          language: "bash",
          code: "printf 'guests->internet ALLOW\\nstaff->dmz ALLOW\\ndmz->db narrow ALLOW\\nmgmt->devices ALLOW\\nelse DENY\\n'",
          explanation: {
            ar: "مصفوفة سياسة قبل تنفيذ.",
            en: "Policy matrix before implementation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجزئة دقيقة لقاعدة",
          en: "Exercise: microsegment a database",
        },
        prompt: {
          ar: "في مختبرك قيّد منفذ قاعدة بمصدر تطبيق واحد واختبر رفض غيره.",
          en: "In your lab restrict a database port to one app source and test others denied.",
        },
        requirements: {
          ar: ["سماح ورفض موثقان."],
          en: ["Documented allow and deny."],
        },
        hint: {
          ar: "ufw أو nft داخل المختبر.",
          en: "ufw or nft inside the lab.",
        },
        solution: {
          language: "bash",
          code: "sudo ufw allow from 10.10.20.10 to any port 5432 && sudo ufw status",
          explanation: {
            ar: "جدار حول عبء حساس.",
            en: "A firewall around a sensitive workload.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشبكة المسطحة دعوة حركة جانبية.",
      "DMZ تعزل المكشوف عن الداخل.",
      "شرق-غرب يُضبط كشمال-جنوب.",
      "التجزئة الدقيقة جدار حول كل عبء.",
      "المصفوفة تُختبر قبولًا لا تُرسم فقط.",
    ],
    takeawaysEn: [
      "Flat networks invite lateral movement.",
      "DMZ isolates exposed from internal.",
      "East-west is controlled like north-south.",
      "Microsegmentation is a firewall per workload.",
      "The matrix is acceptance-tested, not just drawn.",
    ],
    glossary: [
      {
        term: "التجزئة (Segmentation)",
        definition: {
          ar: "تقسيم الشبكة مناطق ثقة ببوابات سياسة.",
          en: "Dividing network into trust zones with policy gates.",
        },
      },
      {
        term: "الحركة الجانبية (Lateral Movement)",
        definition: {
          ar: "قفز مهاجم بين أجهزة داخل الشبكة.",
          en: "Attacker hopping between internal devices.",
        },
      },
      {
        term: "شرق-غرب (East-West)",
        definition: {
          ar: "حركة بين خوادم داخل الشبكة.",
          en: "Traffic between servers inside the network.",
        },
      },
      {
        term: "التجزئة الدقيقة (Microsegmentation)",
        definition: {
          ar: "سياسة جدار حول كل عبء عمل منفرد.",
          en: "Firewall policy around each single workload.",
        },
      },
      {
        term: "نطاق الانفجار (Blast Radius)",
        definition: {
          ar: "حجم الضرر عند اختراق نقطة واحدة.",
          en: "Damage scope when one point is compromised.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "printf 'guests -> internet:443 ALLOW\\nguests -> servers DENY\\nstaff -> dmz-web:443 ALLOW\\ndmz-web -> db:5432 ALLOW (app only)\\nmgmt -> devices:22 ALLOW\\n* -> * DENY default\\n'",
    quiz: [
      {
        questionAr: "جهاز ضيف مصاب يصل خادم رواتب مباشرة. العيب؟",
        questionEn:
          "Infected guest device reaches payroll server directly. The flaw?",
        optionsAr: [
          "شبكة مسطحة بلا تجزئة مناطق",
          "كابل قصير",
          "DNS سريع",
          "شاشة صغيرة",
        ],
        optionsEn: [
          "Flat network without zone segmentation",
          "Short cable",
          "Fast DNS",
          "Small screen",
        ],
        answer: 0,
        explanationAr: "الضيوف منطقة لا تثق بالخوادم أبدًا.",
        explanationEn: "Guests are a zone never trusting servers.",
      },
      {
        questionAr: "خادم ويب DMZ مخترق لا يصل ملفات الموظفين. لماذا؟",
        questionEn: "Compromised DMZ web server cannot reach staff files. Why?",
        optionsAr: [
          "الويب بطيء",
          "قنوات DMZ للداخل ضيقة ومحددة مسبقًا",
          "الملفات مشفرة قرصيًا فقط",
          "صدفة",
        ],
        optionsEn: [
          "Web is slow",
          "DMZ-to-inside channels are narrow and predefined",
          "Files only disk-encrypted",
          "Luck",
        ],
        answer: 1,
        explanationAr: "DMZ تعزل المكشوف بقنوات ضيقة.",
        explanationEn: "DMZ isolates exposed with narrow channels.",
      },
      {
        questionAr: "قاعدة بيانات تقبل من أي خادم داخلي. الإصلاح؟",
        questionEn: "Database accepts from any internal server. Fix?",
        optionsAr: [
          "منفذ جديد",
          "اسم أطول",
          "تجزئة دقيقة: من خادم التطبيق فقط على منفذها",
          "إعادة تشغيل",
        ],
        optionsEn: [
          "New port",
          "Longer name",
          "Microsegmentation: app server only on its port",
          "Reboot",
        ],
        answer: 2,
        explanationAr: "شرق-غرب مضبوط حول العبء الحساس.",
        explanationEn: "East-west controlled around the sensitive workload.",
      },
      {
        questionAr: "قبل منع قنوات شرق-غرب؟",
        questionEn: "Before denying east-west channels?",
        optionsAr: [
          "منع فوري شامل",
          "إطفاء سجلات",
          "فتح any-any",
          "خريطة حركة حالية ومراقبة حتى لا تنكسر شرعية",
        ],
        optionsEn: [
          "Instant total deny",
          "Disable logs",
          "Open any-any",
          "Current traffic map and monitoring so legitimate flows survive",
        ],
        answer: 3,
        explanationAr: "الخريطة قبل القطع دائمًا.",
        explanationEn: "Map before cutting, always.",
      },
    ],
  },
  {
    slug: "nac-8021x-identity-access",
    titleAr: "التحكم بالوصول للشبكة NAC و802.1X: لا هوية لا شبكة",
    titleEn: "Network access control NAC and 802.1X: no identity, no network",
    summaryAr:
      "مصادقة منفذ 802.1X مع RADIUS وشهادات EAP-TLS، VLAN ديناميكية بحسب الهوية، أجهزة بلا وكيل MAB، وسياسة ضيوف وBYOD — تصميمًا ومختبرًا مصرحًا.",
    summaryEn:
      "802.1X port authentication with RADIUS and EAP-TLS certificates, identity-based dynamic VLANs, agentless MAB devices, and guest/BYOD policy—design and authorized lab.",
    duration: "85 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/124/r2/final",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح مثلث 802.1X: طالب ومصدّق وخادم RADIUS.",
      "التمييز بين EAP-TLS بشهادات وكلمة مرور PEAP.",
      "تصميم VLAN ديناميكية بهوية ومجموعة.",
      "معالجة طابعات وأجهزة بلا وكيل بـMAB مقيد.",
      "سياسة ضيوف وBYOD بلا ثقة داخلية.",
    ],
    objectivesEn: [
      "Explain the 802.1X triangle: supplicant, authenticator, RADIUS.",
      "Distinguish certificate EAP-TLS from password PEAP.",
      "Design identity/group dynamic VLANs.",
      "Handle printers/agentless devices with restricted MAB.",
      "Guest/BYOD policy with no internal trust.",
    ],
    explanationAr: [
      "منفذ شبكة مفتوح في بهو شركة دعوة: أي جهاز يُوصل يصبح داخليًا. 802.1X يقلب المعادلة: المنفذ مقفل حتى يثبت الجهاز/المستخدم هويته لخادم RADIUS، ثم يُفتح في VLAN تناسب هويته.",
      "المثلث: طالب (Supplicant برنامج الجهاز)، مصدّق (Authenticator المحول/نقطة الوصول)، خادم مصادقة (RADIUS يقرر). EAP-TLS بشهادات أقوى من كلمات مرور تُسرق وتُعاد، وكلفته إدارة شهادات.",
      "أجهزة بلا وكيل كطابعات تُعرّف بـMAC ‏(MAB) وهو أضعف لأنه قابل للانتحال؛ تُعزل في VLAN ضيقة بلا وصول حساس. NAC كامل يضيف فحص وضعية جهاز: تحديثات ومضاد فيروسات قبل الثقة.",
    ],
    explanationEn: [
      "An open network port in a company lobby is an invitation: any plugged device becomes internal. 802.1X flips it: the port stays locked until device/user proves identity to a RADIUS server, then opens into a VLAN fitting that identity.",
      "The triangle: supplicant (device software), authenticator (switch/access point), authentication server (RADIUS decides). Certificate EAP-TLS beats stealable/replayable passwords; its cost is certificate management.",
      "Agentless devices like printers identify by MAC (MAB), weaker because spoofable; isolate them in a narrow VLAN with no sensitive access. Full NAC adds device posture checks: patching and antivirus before trust.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — من أنت على الشبكة؟",
          en: "Start here: easy example—who are you on the network?",
        },
        paragraphs: {
          ar: [
            "في مختبرك اعرض عنوان جهازك وMAC؛ هذان ما يراه المحول قبل أي هوية. NAC يسأل فوقهما: أي مستخدم وأي جهاز وأي وضعية؟",
            "MAC وحده هوية ضعيفة تُنتحل؛ الشهادة هوية قوية تُتحقق.",
          ],
          en: [
            "In your lab show your device address and MAC; that is what the switch sees before identity. NAC asks beyond: which user, which device, what posture?",
            "MAC alone is weak spoofable identity; a certificate is strong verifiable identity.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ip -brief link show eth0\nip -brief address show eth0",
          explanation: {
            ar: "(1) عرض رابط الواجهة وعنوان MAC. (2) عرض عنوان IP. المحول يرى MAC أولًا، و802.1X يضيف هوية مستخدم/شهادة فوقه.",
            en: "(1) Show interface link and MAC. (2) Show IP address. The switch sees MAC first; 802.1X adds user/certificate identity above it.",
          },
          expectedOutput:
            "eth0  UP  52:54:00:12:34:56 <BROADCAST,MULTICAST,UP,LOWER_UP>\neth0  UP  10.10.10.10/24",
        },
        table: {
          title: {
            ar: "قرار: هوية إلى VLAN",
            en: "Decision: identity to VLAN",
          },
          headers: {
            ar: ["الهوية", "VLAN", "الوصول"],
            en: ["Identity", "VLAN", "Access"],
          },
          rows: [
            {
              cellsAr: ["موظف بشهادة جهاز", "10 موظفون", "خدمات عمل محددة"],
              cellsEn: [
                "Employee with device cert",
                "10 staff",
                "Defined work services",
              ],
            },
            {
              cellsAr: ["ضيف ببوابة تسجيل", "30 ضيوف", "إنترنت فقط"],
              cellsEn: ["Guest via portal", "30 guests", "Internet only"],
            },
            {
              cellsAr: ["طابعة MAB", "40 طابعات", "خادم طباعة فقط"],
              cellsEn: ["Printer MAB", "40 printers", "Print server only"],
            },
            {
              cellsAr: ["مجهول فشل مصادقة", "99 عزل", "لا وصول وتنبيه"],
              cellsEn: [
                "Unknown, auth failed",
                "99 quarantine",
                "No access, alert",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير MAB",
            en: "MAB warning",
          },
          body: {
            ar: "MAC قابل للانتحال؛ أجهزة MAB في أضيق VLAN ومراقبة تغيّر سلوكها.",
            en: "MAC is spoofable; MAB devices belong in the narrowest VLAN with behavior monitoring.",
          },
        },
      },
      {
        title: {
          ar: "RADIUS يقرر والمحول ينفذ",
          en: "RADIUS decides, switch enforces",
        },
        paragraphs: {
          ar: [
            "المحول لا يعرف كلمات المرور؛ يمرر EAP إلى RADIUS الذي يتحقق من الشهادة/الدليل ويرد: قبول مع VLAN وسياسة، أو رفض لعزل. فصل قرار عن تنفيذ يسهل التدقيق.",
            "سر RADIUS المشترك بين محول وخادم يجب أن يكون طويلًا وفريدًا ومحميًا؛ تسريبه يهدم البوابة.",
          ],
          en: [
            "The switch knows no passwords; it passes EAP to RADIUS, which checks certificate/directory and replies accept with VLAN/policy, or reject to quarantine. Separating decision from enforcement eases audit.",
            "The RADIUS shared secret between switch and server must be long, unique, protected; leaking it demolishes the gate.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'supplicant -> switch: EAP identity+cert\\nswitch -> RADIUS: access-request\\nRADIUS -> switch: accept VLAN10 policy=staff\\nswitch: port open in VLAN10, logged\\n'",
          explanation: {
            ar: "(1) الجهاز يقدم هوية وشهادة. (2) المحول يسأل RADIUS. (3) قبول مع VLAN وسياسة. (4) المنفذ يفتح في VLAN الموظفين مع تسجيل.",
            en: "(1) Device presents identity/certificate. (2) Switch asks RADIUS. (3) Accept with VLAN/policy. (4) Port opens in staff VLAN, logged.",
          },
          expectedOutput:
            "supplicant -> switch: EAP identity+cert\nswitch -> RADIUS: access-request\nRADIUS -> switch: accept VLAN10 policy=staff\nswitch: port open in VLAN10, logged",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وضع مراقبة أولًا",
            en: "Tip: monitor mode first",
          },
          body: {
            ar: "شغّل 802.1X رصدًا بلا رفض أسبوعًا لاكتشاف أجهزة منسية قبل القفل.",
            en: "Run 802.1X monitor-only without rejects for a week to find forgotten devices before locking.",
          },
        },
      },
      {
        title: {
          ar: "BYOD وضيوف بلا ثقة",
          en: "BYOD and guests without trust",
        },
        paragraphs: {
          ar: [
            "هاتف موظف شخصي ليس جهاز شركة؛ BYOD في منطقة مقيدة لخدمات محددة بمصادقة مستخدم وفحص وضعية أساسي، والضيوف إنترنت فقط ببوابة تسجيل ومدة محدودة.",
            "الثقة تُمنح للهوية والجهاز والوضعية معًا، لا لمجرد كلمة مرور صحيحة.",
          ],
          en: [
            "An employee's personal phone is not a company device; BYOD sits in a restricted zone for defined services with user auth and basic posture, guests internet-only via portal with limited duration.",
            "Trust is granted to identity plus device plus posture, not merely a correct password.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NAC يغذي الثقة المعدومة",
            en: "Note: NAC feeds zero trust",
          },
          body: {
            ar: "هوية جهاز ومستخدم ووضعية مدخلات قرار ثقة معدومة لكل وصول.",
            en: "Device/user identity and posture are zero-trust decision inputs for every access.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفل 802.1X بلا وضع مراقبة",
          en: "Mistake: locking 802.1X without monitor mode",
        },
        body: {
          ar: "أجهزة منسية تنقطع فجأة وتدفع لتعطيل الحماية كلها.",
          en: "Forgotten devices drop suddenly, pushing total protection disablement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: MAB بصلاحيات موظف",
          en: "Mistake: MAB with staff privileges",
        },
        body: {
          ar: "MAC منتحل يصبح موظفًا؛ MAB لأضيق VLAN فقط.",
          en: "A spoofed MAC becomes staff; MAB only to narrowest VLAN.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: سر RADIUS ضعيف مشترك",
          en: "Mistake: weak shared RADIUS secret",
        },
        body: {
          ar: "تسريبه أو تخمينه يهدم قرار البوابة كلها.",
          en: "Leak or guess demolishes the whole gate decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة هوية-VLAN",
          en: "Exercise: identity-VLAN matrix",
        },
        prompt: {
          ar: "صمم خمس هويات بVLAN ووصول وفشل مصادقة لعزل.",
          en: "Design five identities with VLAN, access, auth-failure quarantine.",
        },
        requirements: {
          ar: ["عزل للمجهول."],
          en: ["Quarantine for unknown."],
        },
        hint: {
          ar: "ابدأ بالضيوف والطابعات.",
          en: "Start with guests and printers.",
        },
        solution: {
          language: "bash",
          code: "printf 'staff-cert -> VLAN10\\nguest-portal -> VLAN30 internet\\nprinter-mab -> VLAN40 print-only\\nunknown -> VLAN99 quarantine+alert\\n'",
          explanation: {
            ar: "هوية تقرر منطقة.",
            en: "Identity decides zone.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة إطلاق آمن",
          en: "Exercise: safe rollout plan",
        },
        prompt: {
          ar: "اكتب خطة مراقبة ثم قفل تدريجي بمقياس أجهزة مكتشفة.",
          en: "Write monitor-then-gradual-lock plan with discovered-device metric.",
        },
        requirements: {
          ar: ["مرحلة رصد قبل رفض."],
          en: ["Monitor phase before rejects."],
        },
        hint: {
          ar: "أسبوع رصد على الأقل.",
          en: "At least a monitor week.",
        },
        solution: {
          language: "bash",
          code: "printf 'week1 monitor-only inventory\\nweek2 lock guest ports\\nweek3 lock staff with certs\\nmeasure: unknown devices -> 0\\n'",
          explanation: {
            ar: "قفل بلا مفاجآت.",
            en: "Locking without surprises.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا هوية لا شبكة: المنفذ مقفل افتراضيًا.",
      "EAP-TLS بشهادات أقوى من كلمات مرور.",
      "VLAN ديناميكية بحسب هوية ومجموعة.",
      "MAB ضعيف يعزل في أضيق منطقة.",
      "رصد قبل قفل يمنع كسر الأجهزة المنسية.",
    ],
    takeawaysEn: [
      "No identity, no network: port locked by default.",
      "Certificate EAP-TLS beats passwords.",
      "Dynamic VLAN by identity and group.",
      "Weak MAB isolates to the narrowest zone.",
      "Monitor before lock prevents breaking forgotten devices.",
    ],
    glossary: [
      {
        term: "802.1X",
        definition: {
          ar: "مصادقة منفذ شبكة قبل فتح الوصول.",
          en: "Network port authentication before opening access.",
        },
      },
      {
        term: "RADIUS",
        definition: {
          ar: "خادم قرار مصادقة وتفويض مركزي.",
          en: "Central authentication/authorization decision server.",
        },
      },
      {
        term: "EAP-TLS",
        definition: {
          ar: "مصادقة بشهادات رقمية للجهاز/المستخدم.",
          en: "Certificate-based device/user authentication.",
        },
      },
      {
        term: "MAB",
        definition: {
          ar: "تعريف جهاز بعنوان MAC عند غياب وكيل.",
          en: "Identifying a device by MAC without an agent.",
        },
      },
      {
        term: "NAC",
        definition: {
          ar: "تحكم وصول شبكة بهوية ووضعية جهاز.",
          en: "Network access control by identity and device posture.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ip -brief link show eth0\nip -brief address show eth0",
    quiz: [
      {
        questionAr: "جهاز مجهول يُوصل بمنفذ بهو مع 802.1X. النتيجة؟",
        questionEn:
          "Unknown device plugs into a lobby port with 802.1X. Result?",
        optionsAr: [
          "منفذ مقفل أو VLAN عزل مع تنبيه حتى إثبات هوية",
          "داخلي كامل فورًا",
          "إنترنت وخوادم",
          "لا تسجيل",
        ],
        optionsEn: [
          "Port locked or quarantine VLAN with alert until identity proven",
          "Full internal instantly",
          "Internet and servers",
          "No logging",
        ],
        answer: 0,
        explanationAr: "لا هوية لا شبكة هو المبدأ.",
        explanationEn: "No identity, no network is the principle.",
      },
      {
        questionAr: "أقوى مصادقة جهاز؟",
        questionEn: "Strongest device authentication?",
        optionsAr: [
          "MAC وحده",
          "EAP-TLS بشهادة جهاز",
          "اسم الجهاز",
          "كلمة مرور مشتركة",
        ],
        optionsEn: [
          "MAC alone",
          "EAP-TLS with device certificate",
          "Device name",
          "Shared password",
        ],
        answer: 1,
        explanationAr: "الشهادة لا تُسرق وتُعاد ككلمة مرور.",
        explanationEn: "Certificates are not stolen/replayed like passwords.",
      },
      {
        questionAr: "طابعة بلا وكيل أين توضع؟",
        questionEn: "Agentless printer goes where?",
        optionsAr: [
          "VLAN موظفين",
          "VLAN إدارة",
          "VLAN طابعات ضيقة بخادم طباعة فقط عبر MAB مراقب",
          "بلا VLAN",
        ],
        optionsEn: [
          "Staff VLAN",
          "Management VLAN",
          "Narrow printer VLAN, print server only, monitored MAB",
          "No VLAN",
        ],
        answer: 2,
        explanationAr: "MAB ضعيف يعزل ضيقًا.",
        explanationEn: "Weak MAB isolates narrowly.",
      },
      {
        questionAr: "إطلاق 802.1X آمن يبدأ؟",
        questionEn: "Safe 802.1X rollout starts?",
        optionsAr: [
          "قفل شامل فوري",
          "إطفاء RADIUS",
          "فتح ضيوف للداخل",
          "وضع مراقبة وجرد أجهزة قبل أي رفض",
        ],
        optionsEn: [
          "Instant total lock",
          "Disable RADIUS",
          "Open guests inside",
          "Monitor mode and device inventory before any rejects",
        ],
        answer: 3,
        explanationAr: "الرصد يكشف المنسي قبل القفل.",
        explanationEn: "Monitoring finds the forgotten before locking.",
      },
    ],
  },
  {
    slug: "wireless-security-wpa3-enterprise",
    titleAr: "أمن اللاسلكي WPA3 والمؤسسات: هواء لا يثق بأحد",
    titleEn: "Wireless security WPA3 and enterprise: air that trusts no one",
    summaryAr:
      "WPA3-Personal وSAE، WPA2/WPA3-Enterprise مع 802.1X، فصل ضيوف، نقاط وصول مارقة، وإعدادات راوتر/نقطة وصول آمنة — فهمًا دفاعيًا ومختبرًا معزولًا فقط.",
    summaryEn:
      "WPA3-Personal and SAE, WPA2/WPA3-Enterprise with 802.1X, guest separation, rogue access points, and secure router/AP settings—defensive understanding and isolated lab only.",
    duration: "80 دقيقة",
    source: "https://www.wi-fi.org/discover-wi-fi/security",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "التمييز بين WPA2 وWPA3 وSAE.",
      "اختيار Personal مقابل Enterprise بحسب الحجم.",
      "فصل شبكة ضيوف عن داخلية لاسلكيًا.",
      "كشف نقطة وصول مارقة والتعامل معها إداريًا.",
      "تحصين نقطة وصول: تحديث وإدارة وكلمة قوية.",
    ],
    objectivesEn: [
      "Distinguish WPA2, WPA3, and SAE.",
      "Choose Personal vs Enterprise by scale.",
      "Separate guest from internal wirelessly.",
      "Detect a rogue access point and handle it administratively.",
      "Harden an access point: updates, management, strong passphrase.",
    ],
    explanationAr: [
      "الهواء وسط مشترك: أي شخص قريب يسمع الإشارة، فالتشفير والمصادقة هما الجدار. WPA3-Personal يستخدم SAE مقاومًا لتخمين كلمة المرور خارج الخط، وWPA3-Enterprise يربط كل مستخدم بهويته عبر 802.1X/RADIUS.",
      "كلمة مرور Wi-Fi مشتركة بين كل الموظفين سرٌّ يعرفه الجميع ويبقى بعد رحيلهم؛ Enterprise يلغي حساب الراحل وحده. الحجم والهوية يقرران لا الموضة.",
      "نقطة وصول مارقة (Rogue AP) جهاز غير مصرح موصول بشبكتك أو ينتحل اسمك. كشفها بمسح لاسلكي ومقارنة BSSID المعروفة، والتعامل إداري وقانوني لا هجوم مضاد على هواء الغير.",
    ],
    explanationEn: [
      "Air is a shared medium: anyone nearby hears the signal, so encryption and authentication are the wall. WPA3-Personal uses SAE resisting offline password guessing; WPA3-Enterprise binds each user to identity via 802.1X/RADIUS.",
      "A shared Wi-Fi password among all staff is a secret everyone knows that survives departures; Enterprise disables only the leaver's account. Scale and identity decide, not fashion.",
      "A rogue AP is an unauthorized device plugged into your network or impersonating your name. Detect via wireless survey comparing known BSSIDs; handle administratively/legally, never counter-attack others' airspace.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — ماذا يرى جهازك لاسلكيًا؟",
          en: "Start here: easy example—what does your device see wirelessly?",
        },
        paragraphs: {
          ar: [
            "في مختبرك أو على جهازك اعرض اتصال Wi-Fi الحالي وبروتوكوله؛ القراءة فقط بلا لمس شبكات الغير.",
            "ابحث عن WPA3 أو WPA2 في المخرجات واسأل: مشتركة أم هوية فردية؟",
          ],
          en: [
            "In your lab or on your device show current Wi-Fi connection and protocol; read-only, never touching others' networks.",
            "Look for WPA3/WPA2 in output and ask: shared or individual identity?",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "nmcli -t -f ACTIVE,SSID,SECURITY device wifi list | head -5",
          explanation: {
            ar: "(1) nmcli يعرض شبكات Wi-Fi المرئية. (2) حقول نشط واسم وأمن. (3) خمسة أسطر. قراءة فقط لبيئتك أنت.",
            en: "(1) nmcli lists visible Wi-Fi networks. (2) Active, SSID, security fields. (3) Five lines. Read-only for your own environment.",
          },
          expectedOutput: "yes:LabNet:WPA3\nno:LabGuest:WPA2",
        },
        table: {
          title: {
            ar: "قرار: Personal أم Enterprise؟",
            en: "Decision: Personal or Enterprise?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "السبب"],
            en: ["Case", "Choice", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "بيت أو مكتب صغير جدًا",
                "WPA3-Personal كلمة قوية",
                "بساطة بلا RADIUS",
              ],
              cellsEn: [
                "Home or tiny office",
                "WPA3-Personal strong passphrase",
                "Simplicity, no RADIUS",
              ],
            },
            {
              cellsAr: [
                "شركة بموظفين وراحلين",
                "WPA3-Enterprise 802.1X",
                "هوية فردية وإلغاء فوري",
              ],
              cellsEn: [
                "Company with joiners/leavers",
                "WPA3-Enterprise 802.1X",
                "Individual identity, instant revoke",
              ],
            },
            {
              cellsAr: ["ضيوف", "SSID منفصل معزول", "إنترنت فقط ومدة محدودة"],
              cellsEn: [
                "Guests",
                "Separate isolated SSID",
                "Internet only, limited duration",
              ],
            },
            {
              cellsAr: [
                "أجهزة قديمة WPA2 فقط",
                "انتقالي مؤقت معزول",
                "خطة استبدال موثقة",
              ],
              cellsEn: [
                "Legacy WPA2-only devices",
                "Temporary isolated transition",
                "Documented replacement plan",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه هواء الغير",
            en: "Others' airspace warning",
          },
          body: {
            ar: "لا فحص ولا هجوم على شبكات لاسلكية لا تملكها؛ فهمك دفاعي ومختبرك معزول فقط.",
            en: "No probing or attacking wireless networks you do not own; understanding is defensive and lab isolated only.",
          },
        },
      },
      {
        title: {
          ar: "فصل ضيوف وتحصين نقطة وصول",
          en: "Guest separation and AP hardening",
        },
        paragraphs: {
          ar: [
            "SSID ضيوف على VLAN ضيوف بجدار إنترنت فقط وعزل عملاء (Client Isolation) حتى لا يرى ضيف ضيفًا. SSID موظفين على VLAN داخلية بمصادقة هوية.",
            "حصّن نقطة الوصول: تحديث برمجية، كلمة إدارة فريدة، إدارة من VLAN إدارة فقط، تعطيل WPS، وقوة إرسال لا تتجاوز الحاجة.",
          ],
          en: [
            "Guest SSID on guest VLAN, internet-only firewall, client isolation so guests cannot see each other. Staff SSID on internal VLAN with identity authentication.",
            "Harden the AP: firmware updates, unique admin password, management from management VLAN only, disable WPS, transmit power no more than needed.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'SSID Staff -> VLAN10 WPA3-Enterprise\\nSSID Guest -> VLAN30 WPA3-Personal client-isolation\\nAP mgmt -> VLAN99 only, WPS off, firmware current\\n'",
          explanation: {
            ar: "(1) موظفون بهوية مؤسسية. (2) ضيوف معزولون عن بعضهم والداخل. (3) إدارة نقطة الوصول مقيدة ومحصنة.",
            en: "(1) Staff with enterprise identity. (2) Guests isolated from each other and inside. (3) AP management restricted and hardened.",
          },
          expectedOutput:
            "SSID Staff -> VLAN10 WPA3-Enterprise\nSSID Guest -> VLAN30 WPA3-Personal client-isolation\nAP mgmt -> VLAN99 only, WPS off, firmware current",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إخفاء SSID ليس أمنًا",
            en: "Tip: hiding SSID is not security",
          },
          body: {
            ar: "الاسم المخفي يُكتشف بسهولة؛ التشفير والمصادقة والتجزئة هي الأمن الحقيقي.",
            en: "Hidden names are easily discovered; encryption, authentication, segmentation are real security.",
          },
        },
      },
      {
        title: {
          ar: "نقطة مارقة: كشف إداري",
          en: "Rogue AP: administrative detection",
        },
        paragraphs: {
          ar: [
            "امسح بيئتك دوريًا وقارن BSSID بقائمة نقاطك المعروفة؛ اسم شبكتك من BSSID غريب إنذار انتحال أو جهاز موظف موصول بلا تصريح.",
            "الاستجابة: تحديد موقع، فصل من شبكتك إن كان موصولًا بها، توثيق وتوعية — لا تشويش ولا هجوم على هواء لا تملكه.",
          ],
          en: [
            "Survey your environment periodically and compare BSSIDs to known APs; your network name from a strange BSSID warns of impersonation or an unauthorized plugged employee device.",
            "Response: locate, disconnect from your network if plugged into it, document and educate—no jamming or attacking airspace you do not own.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لاسلكي يغذي NAC",
            en: "Note: wireless feeds NAC",
          },
          body: {
            ar: "هوية 802.1X نفسها تحرس منفذًا سلكيًا وهواءً لاسلكيًا بسياسة واحدة.",
            en: "The same 802.1X identity guards wired ports and wireless air with one policy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كلمة Wi-Fi مشتركة لشركة متنامية",
          en: "Mistake: shared Wi-Fi password for a growing company",
        },
        body: {
          ar: "الراحل يحتفظ بالسر؛ Enterprise يلغي فردًا واحدًا.",
          en: "Leavers keep the secret; Enterprise revokes one person.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضيوف على شبكة موظفين",
          en: "Mistake: guests on staff network",
        },
        body: {
          ar: "ضيف واحد مصاب يصبح داخليًا؛ SSID/VLAN ضيوف منفصل.",
          en: "One infected guest becomes internal; separate guest SSID/VLAN.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: WPS مفعّل وإدارة افتراضية",
          en: "Mistake: WPS on and default management",
        },
        body: {
          ar: "أبواب جانبية تلغي تشفيرًا قويًا؛ عطّل وغيّر وقيّد.",
          en: "Side doors cancel strong encryption; disable, change, restrict.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم SSIDين",
          en: "Exercise: design two SSIDs",
        },
        prompt: {
          ar: "صمم موظفين وضيوفًا بVLAN ومصادقة وعزل وإدارة نقطة وصول.",
          en: "Design staff/guest with VLAN, authentication, isolation, AP management.",
        },
        requirements: {
          ar: ["ضيوف إنترنت فقط."],
          en: ["Guests internet only."],
        },
        hint: {
          ar: "ابدأ بفصل الضيوف.",
          en: "Start with guest separation.",
        },
        solution: {
          language: "bash",
          code: "printf 'Staff WPA3-Ent VLAN10\\nGuest WPA3 VLAN30 isolation\\nAP-mgmt VLAN99 WPS-off\\n'",
          explanation: {
            ar: "هواء مقسم بهوية.",
            en: "Air divided by identity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جرد نقاطك",
          en: "Exercise: inventory your APs",
        },
        prompt: {
          ar: "وثّق SSID وBSSID وموقع كل نقطة وصول تملكها لكشف مارقة لاحقًا.",
          en: "Document SSID, BSSID, location of each AP you own to detect rogues later.",
        },
        requirements: {
          ar: ["قائمة BSSID معروفة."],
          en: ["Known BSSID list."],
        },
        hint: {
          ar: "قراءة بيئتك أنت فقط.",
          en: "Read your own environment only.",
        },
        solution: {
          language: "bash",
          code: "nmcli -t -f SSID,BSSID,SECURITY device wifi list | head -5",
          explanation: {
            ar: "المعروف أساس كشف الغريب.",
            en: "Known inventory baselines stranger detection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهواء مشترك؛ التشفير والمصادقة جداره.",
      "WPA3-SAE يقاوم تخمين كلمة المرور.",
      "Enterprise هوية فردية تلغي الراحل وحده.",
      "ضيوف معزولون SSID وVLAN وعملاء.",
      "مارقة تُكشف بجرد وتعالج إداريًا.",
    ],
    takeawaysEn: [
      "Air is shared; encryption/authentication are its wall.",
      "WPA3-SAE resists password guessing.",
      "Enterprise individual identity revokes only the leaver.",
      "Guests isolated by SSID, VLAN, clients.",
      "Rogues are detected by inventory, handled administratively.",
    ],
    glossary: [
      {
        term: "WPA3",
        definition: {
          ar: "جيل أمن Wi-Fi الحالي بتشفير ومصادقة أقوى.",
          en: "Current Wi-Fi security generation, stronger encryption/auth.",
        },
      },
      {
        term: "SAE",
        definition: {
          ar: "تبادل مصادقة متزامن يقاوم تخمين كلمة المرور.",
          en: "Simultaneous Authentication of Equals resisting guessing.",
        },
      },
      {
        term: "SSID",
        definition: {
          ar: "اسم شبكة Wi-Fi المعلن.",
          en: "Advertised Wi-Fi network name.",
        },
      },
      {
        term: "BSSID",
        definition: {
          ar: "معرّف نقطة الوصول الراديوي MAC.",
          en: "AP radio identifier MAC.",
        },
      },
      {
        term: "نقطة مارقة (Rogue AP)",
        definition: {
          ar: "نقطة وصول غير مصرحة أو منتحلة اسمك.",
          en: "Unauthorized AP or one impersonating your name.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "nmcli -t -f ACTIVE,SSID,SECURITY device wifi list | head -5",
    quiz: [
      {
        questionAr: "موظف راحل يعرف كلمة Wi-Fi المشتركة. الحل الجذري؟",
        questionEn: "Leaver knows shared Wi-Fi password. Root fix?",
        optionsAr: [
          "WPA3-Enterprise بهوية فردية تُلغى وحدها",
          "إخفاء SSID",
          "قناة جديدة",
          "اسم أطول",
        ],
        optionsEn: [
          "WPA3-Enterprise individual identity revoked alone",
          "Hide SSID",
          "New channel",
          "Longer name",
        ],
        answer: 0,
        explanationAr: "المشترك لا يُلغى فرديًا.",
        explanationEn: "Shared secrets cannot be individually revoked.",
      },
      {
        questionAr: "ضيف يرى أجهزة ضيوف آخرين. الضابط الناقص؟",
        questionEn: "Guest sees other guests' devices. Missing control?",
        optionsAr: [
          "WPA3 وحده",
          "عزل عملاء Client Isolation مع VLAN ضيوف",
          "قوة إشارة",
          "SSID مخفي",
        ],
        optionsEn: [
          "WPA3 alone",
          "Client isolation with guest VLAN",
          "Signal strength",
          "Hidden SSID",
        ],
        answer: 1,
        explanationAr: "العزل يمنع ضيفًا من ضيف.",
        explanationEn: "Isolation blocks guest-to-guest.",
      },
      {
        questionAr: "اسم شبكتك يبث من BSSID غريب. إجراء صحيح؟",
        questionEn:
          "Your network name broadcasts from a strange BSSID. Correct action?",
        optionsAr: [
          "تشويش فوري",
          "هجوم مضاد",
          "تحقيق إداري وتحديد وفصل إن موصول بشبكتك وتوثيق",
          "تجاهل",
        ],
        optionsEn: [
          "Instant jamming",
          "Counter-attack",
          "Administrative investigation, locate, disconnect if on your network, document",
          "Ignore",
        ],
        answer: 2,
        explanationAr: "لا هجوم على هواء الغير؛ إدارة وقانون.",
        explanationEn: "No attacking others' air; administration and law.",
      },
      {
        questionAr: "WPS مفعّل على نقطة وصول شركة. الحكم؟",
        questionEn: "WPS enabled on a company AP. Verdict?",
        optionsAr: [
          "ميزة أمنية",
          "لا أثر",
          "يسرّع التشفير",
          "باب جانبي يُعطّل مع إدارة مقيدة وتحديث",
        ],
        optionsEn: [
          "Security feature",
          "No effect",
          "Speeds encryption",
          "Side door to disable with restricted management and updates",
        ],
        answer: 3,
        explanationAr: "WPS يضعف مصادقة قوية.",
        explanationEn: "WPS weakens strong authentication.",
      },
    ],
  },
];
