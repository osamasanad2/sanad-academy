import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "switch-router-hardening",
    titleAr: "تحصين المحولات والموجهات: مفاتيح الشبكة لا تُترك على الطاولة",
    titleEn:
      "Switch and router hardening: network keys are not left on the table",
    summaryAr:
      "إدارة آمنة SSH وAAA وRADIUS/TACACS+، تحديثات ونسخ إعدادات، إغلاق منافذ وخدمات، حمايات طبقة ثانية، وسجلات تغيير — تحصينًا دفاعيًا بمختبر معزول.",
    summaryEn:
      "Secure SSH/AAA/RADIUS/TACACS+ management, updates and config backups, closing ports/services, layer-2 protections, change logs—defensive hardening in an isolated lab.",
    duration: "85 دقيقة",
    source:
      "https://www.cisa.gov/resources-tools/resources/network-device-hardening",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "إدارة أجهزة بشبكة إدارة وSSH وAAA.",
      "تحديث برمجيات ونسخ إعدادات واستعادة مجربة.",
      "إغلاق منافذ وخدمات غير مستخدمة.",
      "تفعيل حمايات طبقة ثانية بترتيب آمن.",
      "تسجيل تغييرات ومراجعة إعدادات دورية.",
    ],
    objectivesEn: [
      "Manage devices via management network, SSH, AAA.",
      "Update firmware, back up config, tested restore.",
      "Shut unused ports and services.",
      "Enable layer-2 protections in safe order.",
      "Log changes and periodically review configuration.",
    ],
    explanationAr: [
      "محول أو موجه مخترق مفتاح شبكة كاملة: يرى ويوجّه ويعزل ويمحو. تحصينه يبدأ إدارة من شبكة إدارة مقيدة بـSSH ومصادقة مركزية AAA، لا Telnet ولا كلمات افتراضية ولا واجهة للكل.",
      "AAA مصادقة من أنت، تفويض ماذا تفعل، محاسبة ماذا فعلت. RADIUS/TACACS+ يمركزان قرارًا وسجلًا؛ حساب محلي طوارئ واحد محمي لانقطاع مركزي.",
      "منفذ غير مستخدم مفعّل باب بهو مفتوح، وخدمة قديمة مكشوفة ثغرة منسية. أغلق وعطّل ووثّق، وحدّث برمجية بجدول ونسخة إعدادات قبل وبعد واستعادة مجربة.",
    ],
    explanationEn: [
      "A compromised switch/router is a whole-network key: sees, routes, isolates, erases. Hardening starts with management from a restricted management network via SSH and central AAA authentication—no Telnet, defaults, or UI for everyone.",
      "AAA is authentication who you are, authorization what you may do, accounting what you did. RADIUS/TACACS+ centralize decision/log; one protected local emergency account for central outage.",
      "An enabled unused port is an open lobby door; an exposed legacy service is a forgotten hole. Shut, disable, document; update firmware on schedule with config backup before/after and tested restore.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — جرد إدارة جهازك المعملي",
          en: "Start here: easy example—inventory lab device management",
        },
        paragraphs: {
          ar: [
            "في مختبرك اعرض منافذ إدارة مستمعة على آلة بوابة؛ اسأل عن كل باب: SSH مقيد أم Telnet مكشوف؟",
            "إدارة من VLAN إدارة فقط قاعدة لا استثناء بلا توثيق.",
          ],
          en: [
            "In your lab list listening management ports on a gateway machine; ask each door: restricted SSH or exposed Telnet?",
            "Management from management VLAN only is a rule, no undocumented exception.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ss -tln | grep -E ':22|:23|:80|:443'",
          explanation: {
            ar: "(1) ss يعرض أبواب TCP مستمعة رقميًا. (2) grep يصفي منافذ إدارة شائعة. SSH ‏22 مقبول مقيدًا، Telnet ‏23 مكشوف مرفوض.",
            en: "(1) ss lists listening TCP doors numerically. (2) grep filters common management ports. SSH 22 restricted acceptable; Telnet 23 exposed rejected.",
          },
          expectedOutput: "LISTEN 0 128 10.10.99.1:22 0.0.0.0:*",
        },
        table: {
          title: {
            ar: "قرار: تحصين لكل باب",
            en: "Decision: hardening per door",
          },
          headers: {
            ar: ["الباب", "التحصين", "السبب"],
            en: ["Door", "Hardening", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "إدارة جهاز",
                "SSH + AAA + VLAN إدارة",
                "هوية وسجل وتقييد",
              ],
              cellsEn: [
                "Device management",
                "SSH + AAA + mgmt VLAN",
                "Identity, log, restriction",
              ],
            },
            {
              cellsAr: [
                "منفذ غير مستخدم",
                "إغلاق shutdown وVLAN عزل",
                "باب بهو مغلق",
              ],
              cellsEn: [
                "Unused port",
                "Shutdown + quarantine VLAN",
                "Closed lobby door",
              ],
            },
            {
              cellsAr: [
                "خدمة قديمة",
                "تعطيل Telnet/HTTP إدارة",
                "نص مكشوف وثغرات",
              ],
              cellsEn: [
                "Legacy service",
                "Disable Telnet/HTTP mgmt",
                "Cleartext and holes",
              ],
            },
            {
              cellsAr: [
                "برمجية جهاز",
                "تحديث مجدول ونسخة إعدادات",
                "ثغرات معروفة تُسد",
              ],
              cellsEn: [
                "Device firmware",
                "Scheduled update + config backup",
                "Known holes closed",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه إدارة مكشوفة",
            en: "Exposed management warning",
          },
          body: {
            ar: "واجهة إدارة جهاز للإنترنت أو كل الشبكة دعوة استيلاء؛ قيدها بشبكة إدارة وAAA.",
            en: "Device management UI to internet or whole network invites takeover; restrict to management network and AAA.",
          },
        },
      },
      {
        title: {
          ar: "حمايات طبقة ثانية بترتيب",
          en: "Layer-2 protections in order",
        },
        paragraphs: {
          ar: [
            "فعّل DHCP Snooping ثم DAI ثم Port Security بمراقبة أولًا في مختبرك؛ ترتيب خاطئ يقطع أجهزة شرعية ويعلم تعطيل حماية.",
            "منافذ موثوقة لخوادم DHCP وبوابات فقط موثقة بخريطة؛ ثقة بلا خريطة عشوائية.",
          ],
          en: [
            "Enable DHCP snooping, then DAI, then port security monitor-first in your lab; wrong order cuts legitimate devices and teaches disabling protection.",
            "Trusted ports only for DHCP servers/gateways, documented by map; trust without map is randomness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf '1 DHCP snooping trusted=uplink/dhcp-server\\n2 DAI on user VLANs\\n3 Port security max-MAC + violation restrict+log\\n4 unused ports shutdown quarantine VLAN\\n'",
          explanation: {
            ar: "(1) تجسس DHCP بمنافذ موثوقة محددة. (2) فحص ARP على VLAN مستخدمين. (3) أمن منفذ بحد MAC وتقييد وتسجيل. (4) إغلاق غير مستخدم لعزل.",
            en: "(1) DHCP snooping with defined trusted ports. (2) ARP inspection on user VLANs. (3) Port security MAC limit, restrict, log. (4) Unused shutdown to quarantine.",
          },
          expectedOutput:
            "1 DHCP snooping trusted=uplink/dhcp-server\n2 DAI on user VLANs\n3 Port security max-MAC + violation restrict+log\n4 unused ports shutdown quarantine VLAN",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نسخة إعدادات قبل تغيير",
            en: "Tip: config backup before change",
          },
          body: {
            ar: "كل تغيير جهاز بلا نسخة قبل وبعد مقامرة استعادة.",
            en: "Every device change without before/after backup is restore gambling.",
          },
        },
      },
      {
        title: {
          ar: "تغيير مسجل ومراجعة دورية",
          en: "Logged change and periodic review",
        },
        paragraphs: {
          ar: [
            "من غيّر ماذا ومتى ولماذا سجل محاسبة AAA ومراجعة إعدادات ربع سنوية: قواعد منسية وحسابات راحلين وخدمات عادت. انحراف إعدادات صامت خطر متراكم.",
            "قارن إعدادات حالية بخط أساس معتمد واشرح كل فرق أو أعده.",
          ],
          en: [
            "Who changed what, when, why in AAA accounting and quarterly config review: forgotten rules, leaver accounts, revived services. Silent config drift is accumulated danger.",
            "Compare current config to approved baseline and explain each diff or revert it.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: جهاز شبكة أصل حساس",
            en: "Note: network device is sensitive asset",
          },
          body: {
            ar: "عامل محولًا كخادم رواتب: جرد وتحديث وسجل ومالك.",
            en: "Treat a switch like a payroll server: inventory, updates, logs, owner.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Telnet أو HTTP إدارة مكشوف",
          en: "Mistake: exposed Telnet/HTTP management",
        },
        body: {
          ar: "نص مكشوف يسرق هوية جهاز؛ SSH/HTTPS مقيد AAA فقط.",
          en: "Cleartext steals device identity; restricted SSH/HTTPS with AAA only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منافذ غير مستخدمة مفعلة",
          en: "Mistake: unused ports enabled",
        },
        body: {
          ar: "باب بهو لأي جهاز مجهول؛ إغلاق وعزل افتراضي.",
          en: "Lobby door for any unknown device; shutdown/quarantine default.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تحديث بلا نسخة واستعادة مجربة",
          en: "Mistake: update without backup/tested restore",
        },
        body: {
          ar: "عطل تحديث بلا عودة انقطاع طويل؛ نسخة قبل وبعد مجربة.",
          en: "Update failure without return is long outage; tested before/after backup.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قائمة تحصين جهاز",
          en: "Exercise: device hardening checklist",
        },
        prompt: {
          ar: "اكتب قائمة إدارة وتحديث ومنافذ وخدمات وحمايات طبقة ثانية وسجلات لجهاز مختبر.",
          en: "Write management/update/ports/services/L2/log checklist for a lab device.",
        },
        requirements: {
          ar: ["AAA ونسخة إعدادات ضمنها."],
          en: ["AAA and config backup included."],
        },
        hint: {
          ar: "ابدأ بإدارة مقيدة.",
          en: "Start restricted management.",
        },
        solution: {
          language: "bash",
          code: "printf 'SSH+AAA mgmt-VLAN only\\nfirmware current config backed up\\nunused ports shutdown\\nDHCP snooping+DAI+port-sec\\nchanges logged reviewed\\n'",
          explanation: {
            ar: "قائمة مفاتيح شبكة محمية.",
            en: "Protected network-key checklist.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جرد أبواب إدارة",
          en: "Exercise: management door inventory",
        },
        prompt: {
          ar: "في مختبرك اعرض أبواب إدارة مستمعة وقرر إبقاء مقيد أو تعطيل لكل باب.",
          en: "In your lab list listening management doors; decide restricted-keep or disable each.",
        },
        requirements: {
          ar: ["قرار لكل منفذ."],
          en: ["Decision per port."],
        },
        hint: {
          ar: "ss ثم grep منافذ إدارة.",
          en: "ss then grep management ports.",
        },
        solution: {
          language: "bash",
          code: "ss -tln | grep -E ':22|:23|:80|:443'",
          explanation: {
            ar: "باب بلا قرار خطر.",
            en: "Door without decision is danger.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جهاز شبكة مفتاح شبكة كاملة.",
      "إدارة SSH وAAA من شبكة إدارة فقط.",
      "أغلق غير مستخدم وعطّل قديمًا مكشوفًا.",
      "حمايات طبقة ثانية بترتيب ومراقبة.",
      "نسخة وتغيير مسجل ومراجعة انحراف.",
    ],
    takeawaysEn: [
      "Network device is whole-network key.",
      "SSH/AAA management from management network only.",
      "Shut unused, disable exposed legacy.",
      "Layer-2 protections in order with monitoring.",
      "Backup, logged change, drift review.",
    ],
    glossary: [
      {
        term: "AAA",
        definition: {
          ar: "مصادقة وتفويض ومحاسبة مركزية إدارة.",
          en: "Central authentication, authorization, accounting.",
        },
      },
      {
        term: "TACACS+",
        definition: {
          ar: "بروتوكول إدارة أجهزة بمصادقة وتفويض ومحاسبة مفصلة.",
          en: "Device-admin protocol with detailed AAA.",
        },
      },
      {
        term: "Port Security",
        definition: {
          ar: "حد MAC لكل منفذ محول ورد انتهاك.",
          en: "Per-switch-port MAC limit and violation response.",
        },
      },
      {
        term: "انحراف إعدادات (Config Drift)",
        definition: {
          ar: "ابتعاد إعدادات حالية عن خط أساس معتمد.",
          en: "Current config departing approved baseline.",
        },
      },
      {
        term: "شبكة إدارة (Management Network)",
        definition: {
          ar: "منطقة مقيدة لواجهات تحكم أجهزة فقط.",
          en: "Restricted zone for device control interfaces only.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ss -tln | grep -E ':22|:23|:80|:443'",
    quiz: [
      {
        questionAr: "Telnet إدارة محول على شبكة موظفين. الحكم؟",
        questionEn: "Switch Telnet management on staff network. Verdict?",
        optionsAr: [
          "مرفوض: نص مكشوف؛ SSH وAAA من شبكة إدارة فقط",
          "مقبول سرعة",
          "مقبول ليلًا",
          "بلا كلمة أفضل",
        ],
        optionsEn: [
          "Rejected: cleartext; SSH/AAA from management network only",
          "Acceptable for speed",
          "Acceptable at night",
          "No password better",
        ],
        answer: 0,
        explanationAr: "هوية جهاز لا تسافر مكشوفة.",
        explanationEn: "Device identity never travels cleartext.",
      },
      {
        questionAr: "منفذ بهو غير مستخدم مفعّل. إجراء؟",
        questionEn: "Unused lobby port enabled. Action?",
        optionsAr: [
          "تركه لضيف",
          "إغلاق وVLAN عزل وتوثيق خريطة منافذ",
          "VLAN خوادم",
          "بلا تسجيل",
        ],
        optionsEn: [
          "Leave for guest",
          "Shutdown, quarantine VLAN, documented port map",
          "Server VLAN",
          "No logging",
        ],
        answer: 1,
        explanationAr: "باب مفتوح لجهاز مجهول.",
        explanationEn: "Open door for unknown device.",
      },
      {
        questionAr: "ترتيب حمايات طبقة ثانية آمن؟",
        questionEn: "Safe layer-2 protection order?",
        optionsAr: [
          "DAI بلا جدول أولًا",
          "إغلاق كل شيء",
          "DHCP Snooping ثم DAI ثم Port Security بمراقبة",
          "بلا اختبار",
        ],
        optionsEn: [
          "DAI without table first",
          "Shut everything",
          "DHCP snooping, then DAI, then port security monitored",
          "No testing",
        ],
        answer: 2,
        explanationAr: "DAI يعتمد جدول ربط موثوقًا.",
        explanationEn: "DAI depends on trusted binding table.",
      },
      {
        questionAr: "تحديث موجه بلا نسخة إعدادات؟",
        questionEn: "Router update without config backup?",
        optionsAr: [
          "أسرع أأمن",
          "لا حاجة",
          "حذف سجلات",
          "مقامرة؛ نسخة قبل وبعد واستعادة مجربة واجبة",
        ],
        optionsEn: [
          "Faster is safer",
          "No need",
          "Delete logs",
          "Gambling; before/after backup and tested restore required",
        ],
        answer: 3,
        explanationAr: "عودة مجربة شرط تغيير.",
        explanationEn: "Tested return conditions change.",
      },
    ],
  },
  {
    slug: "network-incident-response",
    titleAr: "الاستجابة لحوادث الشبكة: احتواء بلا محو دليل",
    titleEn: "Network incident response: containment without erasing evidence",
    summaryAr:
      "دورة استجابة NIST: تحضير وكشف وتحليل واحتواء واستئصال واستعادة ودروس، عزل منطقة وحفظ سجلات وpcap، واتصال صادق — تمرين طاولة ومختبر معزول فقط.",
    summaryEn:
      "NIST response cycle: preparation, detection, analysis, containment, eradication, recovery, lessons; zone isolation, preserving logs/pcap, honest communication—tabletop and isolated lab only.",
    duration: "90 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "ترتيب دورة استجابة NIST بلا قفز لاستعادة.",
      "احتواء شبكي بعزل منطقة وحساب بلا محو دليل.",
      "حفظ سجلات وpcap وسلسلة حيازة أساسية.",
      "اتصال حادث صادق بأدوار ومواعيد تحديث.",
      "دروس مستفادة تتحول ضوابط ومالكين ومواعيد.",
    ],
    objectivesEn: [
      "Order NIST response cycle without jumping to recovery.",
      "Network containment by zone/account isolation without erasing evidence.",
      "Preserve logs/pcap with basic chain of custody.",
      "Honest incident communication with roles/update times.",
      "Lessons becoming controls, owners, dates.",
    ],
    explanationAr: [
      "حادث شبكة سباق ذعر منظم: تحضير قبل، كشف وتحليل، احتواء يوقف انتشارًا، استئصال يزيل سببًا، استعادة نظيفة، ودروس تمنع تكرارًا. قفز لاستعادة قبل احتواء يعيد مهاجمًا لبيت نظيف.",
      "احتواء شبكي أدواته عزل VLAN جهاز، تعطيل حساب/مفتاح، حجب وجهة قيادة بجدار، وتقييد منطقة — بأقل كسر عمل وبقرار موثق قابل عكس عند خطأ تشخيص.",
      "دليل يموت بسرعة: سجلات تُدوّر وpcap يُكتب فوقه وذاكرة تختفي بإعادة تشغيل. احفظ نسخًا محمية بزمن ومصدر وبصمة، وسجل من لمس ماذا ومتى سلسلة حيازة.",
    ],
    explanationEn: [
      "Network incident is organized race against panic: preparation before, detection/analysis, containment stopping spread, eradication removing cause, clean recovery, lessons preventing repeat. Jumping to recovery before containment returns attacker to a clean house.",
      "Network containment tools: isolate device VLAN, disable account/key, block command destination at firewall, restrict zone—least work breakage, documented reversible decision if diagnosis errs.",
      "Evidence dies fast: logs rotate, pcap overwrites, memory vanishes on reboot. Preserve protected copies with time/source/hash; record who touched what when—chain of custody.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — تمرين طاولة حادث",
          en: "Start here: easy example—incident tabletop",
        },
        paragraphs: {
          ar: [
            "سيناريو ورقي: خادم حساس يرسل تدفقًا ضخمًا لوجهة جديدة ليلًا. بلا لمس أنظمة حقيقية رتب قراراتك: تحقق، احتوِ، احفظ، اتصل، استأصل، استعد.",
            "تمرين طاولة يكشف فجوات أدوار واتصال بلا خطر تشغيل.",
          ],
          en: [
            "Paper scenario: sensitive server sends huge flow to new destination at night. Without touching real systems order decisions: verify, contain, preserve, communicate, eradicate, recover.",
            "Tabletop reveals role/communication gaps without operational risk.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'detect: NetFlow anomaly db-server night\\nverify: owner + change log + Zeek uid\\ncontain: isolate server VLAN, block dst, disable key\\npreserve: logs+pcap hash+time\\ncommunicate: lead updates hourly\\n'",
          explanation: {
            ar: "(1) كشف شذوذ تدفق خادم حساس ليلًا. (2) تحقق مالك وسجل تغيير وخيط Zeek. (3) احتواء عزل وحجب وتعطيل مفتاح. (4) حفظ سجلات وpcap ببصمة وزمن. (5) اتصال قائد بتحديثات دورية.",
            en: "(1) Detect sensitive-server flow anomaly at night. (2) Verify owner/change log/Zeek thread. (3) Contain isolate/block/disable key. (4) Preserve logs/pcap with hash/time. (5) Lead communication with periodic updates.",
          },
          expectedOutput:
            "detect: NetFlow anomaly db-server night\nverify: owner + change log + Zeek uid\ncontain: isolate server VLAN, block dst, disable key\npreserve: logs+pcap hash+time\ncommunicate: lead updates hourly",
        },
        table: {
          title: {
            ar: "قرار: احتواء لكل انتشار",
            en: "Decision: containment per spread",
          },
          headers: {
            ar: ["الانتشار", "الاحتواء", "حفظ دليل"],
            en: ["Spread", "Containment", "Preserve evidence"],
          },
          rows: [
            {
              cellsAr: [
                "جهاز واحد مريب",
                "VLAN عزل وتعطيل حساب",
                "سجلات وpcap قبل إعادة تشغيل",
              ],
              cellsEn: [
                "One suspicious device",
                "Quarantine VLAN, disable account",
                "Logs/pcap before reboot",
              ],
            },
            {
              cellsAr: [
                "وجهة قيادة خارجية",
                "حجب جدار وDNS وتسجيل محاولات",
                "تدفقات وسجلات DNS",
              ],
              cellsEn: [
                "External command destination",
                "Firewall/DNS block, log attempts",
                "Flows and DNS logs",
              ],
            },
            {
              cellsAr: [
                "مفتاح VPN مسروق",
                "إلغاء مفتاح وشهادة وجلسات",
                "سجل دخول وربط هوية",
              ],
              cellsEn: [
                "Stolen VPN key",
                "Revoke key/cert/sessions",
                "Login log and identity correlation",
              ],
            },
            {
              cellsAr: [
                "منطقة كاملة",
                "تقييد عبور مناطق بقرار قائد",
                "مصفوفة تغييرات موثقة",
              ],
              cellsEn: [
                "Whole zone",
                "Restrict zone crossing by lead decision",
                "Documented change matrix",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه دليل",
            en: "Evidence warning",
          },
          body: {
            ar: "لا إعادة تشغيل أو مسح جهاز مريب قبل حفظ سجلات وpcap وقرار تحقيق؛ النظافة المتعجلة تمحو قصة.",
            en: "No rebooting/wiping a suspicious device before preserving logs/pcap and investigation decision; hasty cleanliness erases the story.",
          },
        },
      },
      {
        title: {
          ar: "استئصال واستعادة نظيفة",
          en: "Eradication and clean recovery",
        },
        paragraphs: {
          ar: [
            "استئصال يزيل سببًا: حساب مخترق ومفتاح وبرمجية وقاعدة جدار خاطئة وثغرة دخول. استعادة من نسخ نظيفة موثوقة قبل حادث، بمراقبة مشددة وعودة تدريجية مناطق.",
            "إعلان انتهاء بلا مراقبة بعد استعادة دعوة عودة صامتة.",
          ],
          en: [
            "Eradication removes cause: compromised account/key, malware, wrong firewall rule, entry hole. Recovery from trusted clean backups predating incident, heightened monitoring, gradual zone return.",
            "Declaring done without post-recovery monitoring invites silent return.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'eradicate: revoke keys, patch entry, remove persistence\\nrecover: clean backup, staged zone return\\nwatch: heightened logs 14d, alert thresholds lower\\nlessons: controls+owners+dates\\n'",
          explanation: {
            ar: "(1) استئصال مفاتيح وثغرة وبقاء. (2) استعادة نسخة نظيفة وعودة مناطق مرحلية. (3) مراقبة مشددة أسبوعين بعتبات أخفض. (4) دروس بضوابط ومالكين ومواعيد.",
            en: "(1) Eradicate keys/hole/persistence. (2) Recover clean backup, staged zone return. (3) Heightened two-week monitoring, lower thresholds. (4) Lessons with controls/owners/dates.",
          },
          expectedOutput:
            "eradicate: revoke keys, patch entry, remove persistence\nrecover: clean backup, staged zone return\nwatch: heightened logs 14d, alert thresholds lower\nlessons: controls+owners+dates",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بلاي بوك مطبوع",
            en: "Tip: printed playbook",
          },
          body: {
            ar: "أدوار واتصالات وخطوات احتواء متاحة عند سقوط أنظمة توثيق نفسها.",
            en: "Roles/contacts/containment steps available when documentation systems themselves fall.",
          },
        },
      },
      {
        title: {
          ar: "دروس تتحول ضوابط",
          en: "Lessons become controls",
        },
        paragraphs: {
          ar: [
            "مراجعة بلا لوم أشخاص وبحزم أنظمة: ما كشف متأخرًا؟ ما احتواء تأخر؟ أي ضابط بمالك وموعد يمنع تكرارًا؟ درس بلا مالك أمنية.",
            "حدّث نموذج تهديد وبلاي بوك وقواعد كشف بنتائج حادث؛ ذاكرة مؤسسة تتعلم.",
          ],
          en: [
            "Review without blaming people, firmly on systems: what detected late, what containment delayed, which control with owner/date prevents repeat? A lesson without owner is a wish.",
            "Update threat model, playbook, detection rules with incident results; institutional memory learns.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قانون وإبلاغ",
            en: "Note: law and notification",
          },
          body: {
            ar: "حوادث بيانات قد تفرض إبلاغًا قانونيًا بمواعيد؛ مستشار قانوني جزء فريق تحضير لا مفاجأة.",
            en: "Data incidents may impose legal notification deadlines; legal counsel is preparation team, not surprise.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعادة قبل احتواء واستئصال",
          en: "Mistake: recovery before containment/eradication",
        },
        body: {
          ar: "مهاجم يعود لبيت نظيف بنفس باب؛ احتوِ واستأصل أولًا.",
          en: "Attacker returns to clean house via same door; contain/eradicate first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسح جهاز قبل حفظ دليل",
          en: "Mistake: wiping device before preserving evidence",
        },
        body: {
          ar: "قصة دخول وانتشار تموت؛ سجلات وpcap وبصمة أولًا.",
          en: "Entry/spread story dies; logs/pcap/hash first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: صمت اتصال أثناء حادث",
          en: "Mistake: communication silence during incident",
        },
        body: {
          ar: "شائعات تملأ فراغًا؛ حالة صادقة ومواعيد تحديث.",
          en: "Rumors fill vacuum; honest status and update times.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بلاي بوك احتواء",
          en: "Exercise: containment playbook",
        },
        prompt: {
          ar: "اكتب بلاي بوك تدفق ضخم من خادم حساس: تحقق واحتواء وحفظ واتصال واستئصال.",
          en: "Write playbook for huge flow from sensitive server: verify/contain/preserve/communicate/eradicate.",
        },
        requirements: {
          ar: ["أدوار ومواعيد تحديث."],
          en: ["Roles and update times."],
        },
        hint: {
          ar: "تمرين طاولة ورقي فقط.",
          en: "Paper tabletop only.",
        },
        solution: {
          language: "bash",
          code: "printf 'lead, netops, secops, comms\\nverify->contain->preserve->eradicate->recover\\nhourly honest updates\\n'",
          explanation: {
            ar: "بلاي بوك قبل حادث حقيقي.",
            en: "Playbook before real incident.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سلسلة حيازة مصغرة",
          en: "Exercise: mini chain of custody",
        },
        prompt: {
          ar: "وثّق حفظ pcap معملي بزمن ومصدر وبصمة SHA-256 ومن لمسه.",
          en: "Document lab pcap preservation with time/source/SHA-256 hash/who touched.",
        },
        requirements: {
          ar: ["بصمة ومصدر وزمن."],
          en: ["Hash, source, time."],
        },
        hint: {
          ar: "sha256sum على ملف مختبر.",
          en: "sha256sum on lab file.",
        },
        solution: {
          language: "bash",
          code: "sha256sum lab.pcap && date -Is && echo custodian=lab-analyst",
          explanation: {
            ar: "دليل ببصمة وحيازة.",
            en: "Evidence with hash and custody.",
          },
        },
      },
    ],
    takeawaysAr: [
      "احتواء قبل استعادة دائمًا.",
      "حفظ دليل قبل نظافة متعجلة.",
      "عزل منطقة وحساب ومفتاح أدوات احتواء.",
      "اتصال صادق بأدوار ومواعيد تحديث.",
      "درس بمالك وموعد ضابط مستقبلي.",
    ],
    takeawaysEn: [
      "Containment before recovery, always.",
      "Preserve evidence before hasty cleanliness.",
      "Zone/account/key isolation are containment tools.",
      "Honest communication with roles/update times.",
      "Lesson with owner/date is future control.",
    ],
    glossary: [
      {
        term: "الاحتواء (Containment)",
        definition: {
          ar: "وقف انتشار حادث بعزل وحجب وتعطيل.",
          en: "Stopping incident spread by isolation/block/disable.",
        },
      },
      {
        term: "الاستئصال (Eradication)",
        definition: {
          ar: "إزالة سبب وبقاء مهاجم وثغرة دخول.",
          en: "Removing cause, attacker persistence, entry hole.",
        },
      },
      {
        term: "سلسلة حيازة (Chain of Custody)",
        definition: {
          ar: "توثيق من لمس دليلًا ومتى وبصمته.",
          en: "Documenting who touched evidence, when, its hash.",
        },
      },
      {
        term: "بلاي بوك (Playbook)",
        definition: {
          ar: "خطوات أدوار واتصال حادث مجربة مسبقًا.",
          en: "Pre-tested incident steps, roles, communication.",
        },
      },
      {
        term: "تمرين طاولة (Tabletop)",
        definition: {
          ar: "محاكاة ورقية قرارات حادث بلا أنظمة حية.",
          en: "Paper incident-decision simulation without live systems.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "printf 'detect: NetFlow anomaly db-server night\\nverify: owner + change log + Zeek uid\\ncontain: isolate server VLAN, block dst, disable key\\npreserve: logs+pcap hash+time\\ncommunicate: lead updates hourly\\n'",
    quiz: [
      {
        questionAr: "خادم يهرب بيانات الآن. أول قرار بعد تحقق سريع؟",
        questionEn:
          "Server exfiltrating now. First decision after quick verify?",
        optionsAr: [
          "احتواء عزل/حجب مع حفظ سجلات وpcap",
          "استعادة فورية كاملة",
          "مسح قرص",
          "صمت",
        ],
        optionsEn: [
          "Contain isolate/block while preserving logs/pcap",
          "Instant full recovery",
          "Wipe disk",
          "Silence",
        ],
        answer: 0,
        explanationAr: "وقف انتشار وحفظ قصة معًا.",
        explanationEn: "Stop spread and preserve story together.",
      },
      {
        questionAr: "إعادة تشغيل جهاز مريب فورًا خطر لأن؟",
        questionEn:
          "Rebooting suspicious device instantly is dangerous because?",
        optionsAr: [
          "يسرع شبكة",
          "يمحو ذاكرة ودليلًا متطايرًا قبل حفظ",
          "يصلح ثغرة",
          "يشفر قرصًا",
        ],
        optionsEn: [
          "Speeds network",
          "Erases memory/volatile evidence before preservation",
          "Fixes hole",
          "Encrypts disk",
        ],
        answer: 1,
        explanationAr: "حفظ قبل نظافة.",
        explanationEn: "Preserve before cleanliness.",
      },
      {
        questionAr: "استعادة نظيفة تعود تدريجيًا مع؟",
        questionEn: "Clean recovery returns gradually with?",
        optionsAr: [
          "إطفاء سجلات",
          "ثقة كاملة فورية",
          "مراقبة مشددة وعتبات تنبيه أخفض فترة",
          "حذف بلاي بوك",
        ],
        optionsEn: [
          "Disable logs",
          "Instant full trust",
          "Heightened monitoring and lower alert thresholds for a period",
          "Delete playbook",
        ],
        answer: 2,
        explanationAr: "عودة صامتة تُرصد مبكرًا.",
        explanationEn: "Silent return is caught early.",
      },
      {
        questionAr: "درس مستفاد بلا مالك وموعد؟",
        questionEn: "Lesson without owner/date?",
        optionsAr: [
          "مكتمل",
          "قانوني",
          "تشفير",
          "أمنية لا ضابط؛ مالك وموعد وقياس واجبة",
        ],
        optionsEn: [
          "Complete",
          "Legal",
          "Encryption",
          "A wish, not control; owner/date/measure required",
        ],
        answer: 3,
        explanationAr: "ذاكرة مؤسسة بمسؤولية.",
        explanationEn: "Institutional memory with accountability.",
      },
    ],
  },
  {
    slug: "network-security-capstone-architecture-audit",
    titleAr: "المشروع الختامي: تصميم شبكة شركة آمنة وتدقيقها بروبرك 100",
    titleEn:
      "Capstone: design and audit a secure company network with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس: مناطق وVLAN وجدار وNGFW وNAC ولاسلكي وكشف Snort/Suricata/Zeek وVPN وDNS وبريد وDDoS ومراقبة واستجابة، بتصميم وتدقيق واختبارات قبول داخل مختبر معزول وشهادة إتمام.",
    summaryEn:
      "Capstone integrating the course: zones/VLANs, firewall/NGFW, NAC/wireless, Snort/Suricata/Zeek detection, VPN, DNS/email, DDoS, monitoring, response—design, audit, acceptance tests in an isolated lab and completion certificate.",
    duration: "180 دقيقة",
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
      "تصميم معمارية مناطق شركة صغيرة كاملة موثقة.",
      "تطبيق ضوابط كل وحدة بسياسة أقل امتياز.",
      "بناء كشف ومراقبة واستجابة بمالكين وبلاي بوك.",
      "تدقيق تصميم بمصفوفة اختبارات قبول وروبرك 100.",
      "عرض دفاع مقايضات ومخاطر متبقية بصدق.",
    ],
    objectivesEn: [
      "Design complete documented small-company zone architecture.",
      "Apply each unit's controls with least-privilege policy.",
      "Build detection/monitoring/response with owners/playbook.",
      "Audit design with acceptance-test matrix and 100 rubric.",
      "Present trade-off defense and residual risks honestly.",
    ],
    explanationAr: [
      "مشروعك شركة 80 موظفًا: ضيوف وموظفون وخوادم وDMZ وإدارة، فرع بعيد وموظفون متنقلون وبريد ونطاق. تصمم خريطة مناطق وعناوين وVLAN وسياسات عبور قبل أي جهاز.",
      "طبقاتك: pfSense/NGFW بوابة، NAC ‏802.1X منفذًا وهواء WPA3، كشف Suricata/Zeek أو Snort بمواضع مدروسة، VPN موقع ومتنقل MFA/ZTNA، DNSSEC وفلترة وSPF/DKIM/DMARC، حافة DDoS، وSIEM بتنبيهات مالكة.",
      "تدقيقك اختبارات قبول: ضيف لا يصل خادمًا، مجهول يعزل، تنبيه يصل مالكًا، إلغاء راحل يغلق بابًا، واستعادة إعدادات تنجح. روبرك 100 يوزع تصميمًا وضوابط وكشفًا وتشغيلًا وتوثيقًا.",
    ],
    explanationEn: [
      "Your project is an 80-person company: guests, staff, servers, DMZ, management, remote branch, roaming staff, email/domain. Design zone/address/VLAN/crossing-policy map before any device.",
      "Your layers: pfSense/NGFW gateway, NAC 802.1X port and WPA3 air, Suricata/Zeek or Snort detection at considered placements, site/roaming VPN with MFA/ZTNA, DNSSEC/filtering and SPF/DKIM/DMARC, DDoS edge, SIEM with owned alerts.",
      "Your audit is acceptance tests: guest cannot reach server, unknown quarantines, alert reaches owner, leaver revocation closes door, config restore succeeds. A 100 rubric distributes design, controls, detection, operations, documentation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — هيكل مشروعك",
          en: "Start here: easy example—your project skeleton",
        },
        paragraphs: {
          ar: [
            "اكتب هيكل ملف مشروع بعناوين: أصول ومناطق وعناوين وسياسات وكشف وتشغيل واختبارات ومخاطر متبقية. هيكل واضح نصف تصميم.",
            "كل قسم بقرار وسبب ومالك واختبار قبول.",
          ],
          en: [
            "Write project file skeleton: assets, zones, addresses, policies, detection, operations, tests, residual risks. Clear skeleton is half the design.",
            "Each section with decision, reason, owner, acceptance test.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > capstone.md <<'EOF'\n# Secure Company Network Capstone\nAssets / Zones+VLAN+Addressing / Firewall+NGFW policy\nNAC 802.1X + WPA3 / Detection Suricata+Zeek / VPN+ZTNA MFA\nDNSSEC+filter SPF DKIM DMARC / DDoS edge / SIEM+playbook\nAcceptance tests / Residual risks / Rubric 100\nEOF\ncat capstone.md",
          explanation: {
            ar: "(1) إنشاء ملف مشروع ختامي. (2) عنوان وأقسام أصول ومناطق وسياسات. (3) هوية وكشف وVPN. (4) DNS وبريد وDDoS وSIEM. (5) اختبارات ومخاطر وروبرك. (6) عرض الهيكل.",
            en: "(1) Create capstone file. (2) Title and assets/zones/policy sections. (3) Identity/detection/VPN. (4) DNS/email/DDoS/SIEM. (5) Tests/risks/rubric. (6) Display skeleton.",
          },
          expectedOutput:
            "# Secure Company Network Capstone\nAssets / Zones+VLAN+Addressing / Firewall+NGFW policy\nNAC 802.1X + WPA3 / Detection Suricata+Zeek / VPN+ZTNA MFA\nDNSSEC+filter SPF DKIM DMARC / DDoS edge / SIEM+playbook\nAcceptance tests / Residual risks / Rubric 100",
        },
        table: {
          title: {
            ar: "قرار: روبرك 100 نقطة",
            en: "Decision: 100-point rubric",
          },
          headers: {
            ar: ["القسم", "نقاط", "دليل نجاح"],
            en: ["Section", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية مناطق وعناوين",
                "25",
                "خريطة ومصفوفة عبور مختبرة",
              ],
              cellsEn: [
                "Zone/address architecture",
                "25",
                "Tested map and crossing matrix",
              ],
            },
            {
              cellsAr: [
                "بوابات وهوية ولاسلكي",
                "25",
                "جدار وNAC وWPA3 بسياسات موثقة",
              ],
              cellsEn: [
                "Gates, identity, wireless",
                "25",
                "Firewall/NAC/WPA3 documented policies",
              ],
            },
            {
              cellsAr: [
                "كشف ومراقبة واستجابة",
                "25",
                "حساس وSIEM وبلاي بوك بمالكين",
              ],
              cellsEn: [
                "Detection, monitoring, response",
                "25",
                "Sensor/SIEM/playbook with owners",
              ],
            },
            {
              cellsAr: [
                "VPN وDNS وبريد وDDoS وتوثيق",
                "25",
                "أنفاق وهوية بريد وحافة ومخاطر متبقية",
              ],
              cellsEn: [
                "VPN, DNS, email, DDoS, docs",
                "25",
                "Tunnels, mail identity, edge, residual risks",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه مختبر ختامي",
            en: "Capstone lab warning",
          },
          body: {
            ar: "تنفيذ واختبار مشروعك داخل مختبر مصرح معزول فقط وبلا أسرار أو بيانات حقيقية.",
            en: "Implement/test your project inside an authorized isolated lab only, with no real secrets/data.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات قبول لا ادعاءات",
          en: "Acceptance tests, not claims",
        },
        paragraphs: {
          ar: [
            "كل ضابط باختبار: سماح متوقع ورفض متوقع وتنبيه متوقع وإلغاء متوقع واستعادة متوقعة. نتيجة وسجل ودليل لكل اختبار في ملف مشروعك.",
            "اختبار فاشل معلومة تصميم تصلح قبل عرض لا عيب يخفى.",
          ],
          en: [
            "Each control with a test: expected allow, expected deny, expected alert, expected revocation, expected restore. Result, log, evidence per test in your project file.",
            "A failed test is design information fixed before presentation, not a hidden flaw.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'guest->server DENY log OK\\nunknown-port QUARANTINE alert OK\\nleaver VPN revoke DENY OK\\nconfig restore OK\\nSIEM alert owner ack OK\\n'",
          explanation: {
            ar: "(1) ضيف لخادم رفض مسجل. (2) منفذ مجهول عزل وتنبيه. (3) إلغاء راحل يغلق VPN. (4) استعادة إعدادات ناجحة. (5) تنبيه SIEM يصل مالكًا ويؤكد.",
            en: "(1) Guest-to-server deny logged. (2) Unknown port quarantine/alert. (3) Leaver revocation closes VPN. (4) Config restore succeeds. (5) SIEM alert reaches owner and is acknowledged.",
          },
          expectedOutput:
            "guest->server DENY log OK\nunknown-port QUARANTINE alert OK\nleaver VPN revoke DENY OK\nconfig restore OK\nSIEM alert owner ack OK",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مخاطر متبقية بصدق",
            en: "Tip: honest residual risks",
          },
          body: {
            ar: "قائمة مخاطر متبقية بمالك وموعد أقوى من ادعاء أمن كامل مستحيل.",
            en: "Residual-risk list with owner/date beats impossible perfect-security claims.",
          },
        },
      },
      {
        title: {
          ar: "عرض ودفاع وشهادة ومسار مهني",
          en: "Presentation, defense, certificate, career path",
        },
        paragraphs: {
          ar: [
            "اعرض خريطة وسياسات واختبارات ومقايضات: كلفة وأداء وخصوصية وتشغيل. دافع عن قراراتك بتهديدات وبدائل لا بأسماء أدوات.",
            "شهادة سند إتمام تحضيري لا تحل محل شهادات رسمية؛ مسارك التالي SOC وكشف أعمق وسحابة وهوية بحسب هدفك المهني.",
          ],
          en: [
            "Present map, policies, tests, trade-offs: cost, performance, privacy, operations. Defend decisions by threats/alternatives, not tool names.",
            "Sanad certificate is preparatory completion, not a substitute for official certifications; next path SOC, deeper detection, cloud, identity by career goal.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فيديو مقدمة ومشروع",
            en: "Note: intro video and project",
          },
          body: {
            ar: "فيديو مقدمة الكورس يسبق دروسه إنتاجيًا ويوثق بالمتتبع؛ مشروعك دليل مهارة تعرضه بلا أسرار.",
            en: "Course intro video precedes lessons in production and is tracker-documented; your project is skill evidence presented without secrets.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصميم أدوات بلا أصول ومناطق",
          en: "Mistake: tool design without assets/zones",
        },
        body: {
          ar: "أدوات لامعة بلا خريطة ثقة زينة؛ أصول ومناطق وسياسات أولًا.",
          en: "Shiny tools without trust map are decoration; assets/zones/policies first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء ضوابط بلا اختبارات قبول",
          en: "Mistake: claiming controls without acceptance tests",
        },
        body: {
          ar: "سماح ورفض وتنبيه وإلغاء واستعادة تثبت أو تكذب.",
          en: "Allow/deny/alert/revoke/restore prove or refute.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إخفاء مخاطر متبقية",
          en: "Mistake: hiding residual risks",
        },
        body: {
          ar: "صدق مقايضات بمالك وموعد نضج مهندس أمن.",
          en: "Honest trade-offs with owner/date are security-engineer maturity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ملف مشروع كامل",
          en: "Exercise: complete project file",
        },
        prompt: {
          ar: "أكمل capstone.md بأقسام روبرك الأربعة وقرار وسبب ومالك واختبار لكل قسم.",
          en: "Complete capstone.md with four rubric sections, decision/reason/owner/test each.",
        },
        requirements: {
          ar: ["روبرك 100 موزع بدليل."],
          en: ["100 rubric distributed with evidence."],
        },
        hint: {
          ar: "هيكل أولًا ثم تفاصيل.",
          en: "Skeleton first, then details.",
        },
        solution: {
          language: "bash",
          code: "cat capstone.md",
          explanation: {
            ar: "مشروع قابل تدقيق وعرض.",
            en: "Auditable presentable project.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دفاع مقايضة",
          en: "Exercise: trade-off defense",
        },
        prompt: {
          ar: "اختر قرارين متنازعين كفحص TLS ونفق مقسم ودافع بتهديد وكلفة وخصوصية وبديل.",
          en: "Choose two contested decisions like TLS inspection/split tunnel; defend by threat/cost/privacy/alternative.",
        },
        requirements: {
          ar: ["بديل مرفوض بسبب."],
          en: ["Rejected alternative with reason."],
        },
        hint: {
          ar: "تهديد قبل أداة.",
          en: "Threat before tool.",
        },
        solution: {
          language: "bash",
          code: "printf 'TLS inspect: detect vs privacy -> exempt banking/health, announce policy\\nSplit tunnel: performance vs inspection -> risk-based by app\\n'",
          explanation: {
            ar: "دفاع مهندس لا بائع أدوات.",
            en: "Engineer defense, not tool sales.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معمارية مناطق وسياسات قبل أدوات.",
      "كل ضابط باختبار قبول ودليل.",
      "كشف ومراقبة واستجابة بمالكين.",
      "مخاطر متبقية بصدق ومالك وموعد.",
      "مشروعك دليل مهارة مهندس أمن شبكات.",
    ],
    takeawaysEn: [
      "Zone architecture/policies before tools.",
      "Each control with acceptance test/evidence.",
      "Detection/monitoring/response with owners.",
      "Residual risks honestly with owner/date.",
      "Your project is network-security engineer skill evidence.",
    ],
    glossary: [
      {
        term: "مشروع ختامي (Capstone)",
        definition: {
          ar: "مشروع جامع يثبت مهارة كورس كاملة.",
          en: "Integrating project proving full course skill.",
        },
      },
      {
        term: "اختبار قبول (Acceptance Test)",
        definition: {
          ar: "سماح/رفض/تنبيه متوقع بدليل نجاح.",
          en: "Expected allow/deny/alert with success evidence.",
        },
      },
      {
        term: "روبرك (Rubric)",
        definition: {
          ar: "سلّم تقييم نقاط بأقسام ودليل.",
          en: "Point grading scale with sections/evidence.",
        },
      },
      {
        term: "مخاطر متبقية (Residual Risks)",
        definition: {
          ar: "خطر باق بعد ضوابط بمالك وموعد معالجة.",
          en: "Risk remaining after controls with owner/date.",
        },
      },
      {
        term: "مقايضة (Trade-off)",
        definition: {
          ar: "اختيار بفائدة وكلفة وبديل مرفوض مبرر.",
          en: "Choice with benefit/cost/justified rejected alternative.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "cat > capstone.md <<'EOF'\n# Secure Company Network Capstone\nAssets / Zones+VLAN+Addressing / Firewall+NGFW policy\nNAC 802.1X + WPA3 / Detection Suricata+Zeek / VPN+ZTNA MFA\nDNSSEC+filter SPF DKIM DMARC / DDoS edge / SIEM+playbook\nAcceptance tests / Residual risks / Rubric 100\nEOF\ncat capstone.md",
    quiz: [
      {
        questionAr: "تصميم يبدأ بأسماء أدوات بلا مناطق. العيب؟",
        questionEn: "Design starts with tool names, no zones. Flaw?",
        optionsAr: [
          "لا خريطة ثقة وأصول تقود سياسات وأدوات",
          "أدوات رخيصة",
          "خريطة ملونة",
          "روبرك كبير",
        ],
        optionsEn: [
          "No trust/asset map driving policies/tools",
          "Cheap tools",
          "Colorful map",
          "Big rubric",
        ],
        answer: 0,
        explanationAr: "معمارية وتهديد قبل أداة.",
        explanationEn: "Architecture/threat before tool.",
      },
      {
        questionAr: "ضابط بلا اختبار قبول حكمه؟",
        questionEn: "Control without acceptance test verdict?",
        optionsAr: [
          "مكتمل",
          "ادعاء غير مثبت؛ سماح ورفض وتنبيه بدليل واجبة",
          "قانوني",
          "مشفر",
        ],
        optionsEn: [
          "Complete",
          "Unproven claim; allow/deny/alert evidence required",
          "Legal",
          "Encrypted",
        ],
        answer: 1,
        explanationAr: "اختبار يثبت أو يكذب.",
        explanationEn: "Test proves or refutes.",
      },
      {
        questionAr: "مخاطر متبقية تُعرض كيف؟",
        questionEn: "Residual risks presented how?",
        optionsAr: [
          "إخفاء كامل",
          "ادعاء صفر خطر",
          "بصدق ومالك وموعد ومقايضة بدائل",
          "بلا مالك",
        ],
        optionsEn: [
          "Hide fully",
          "Claim zero risk",
          "Honestly with owner/date and alternative trade-offs",
          "Ownerless",
        ],
        answer: 2,
        explanationAr: "نضج مهندس أمن صدق مقايضات.",
        explanationEn: "Security maturity is honest trade-offs.",
      },
      {
        questionAr: "شهادة سند الختامية تعني؟",
        questionEn: "Sanad capstone certificate means?",
        optionsAr: [
          "رخصة اختراق عالمية",
          "شهادة Cisco",
          "ضمان وظيفة",
          "إتمام تحضيري ومهارة مشروع لا بديل شهادة رسمية",
        ],
        optionsEn: [
          "Global hacking license",
          "Cisco certificate",
          "Job guarantee",
          "Preparatory completion/project skill, not official-cert substitute",
        ],
        answer: 3,
        explanationAr: "صدق حدود شهادة واجب.",
        explanationEn: "Honest certificate limits required.",
      },
    ],
  },
];
