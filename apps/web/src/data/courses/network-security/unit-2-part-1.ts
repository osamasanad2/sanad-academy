import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "firewall-fundamentals-stateful",
    titleAr:
      "الجدار الناري الحالتي (Stateful Firewall): حارس البوابة الذي يتذكر",
    titleEn: "Stateful firewall: the gate guard who remembers",
    summaryAr:
      "كيف يقرر الجدار الناري: قواعد مصدر ووجهة ومنفذ، تتبع حالة الاتصال، رفض افتراضي، ترتيب القواعد، وNAT — بأمثلة سهلة ومخرجات حرفية داخل المختبر.",
    summaryEn:
      "How a firewall decides: source/destination/port rules, connection-state tracking, default deny, rule order, and NAT—with easy examples and literal outputs inside the lab.",
    duration: "80 دقيقة",
    source: "https://csrc.nist.gov/pubs/sp/800/41/r1/upd1/final",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح قرار الجدار: سماح/رفض/إسقاط بمعايير خمسة.",
      "التمييز بين جدار عديم حالة وحالتي.",
      "تطبيق الرفض الافتراضي وأقل امتياز شبكي.",
      "ترتيب القواعد من الأخص للأعم وتدقيقها.",
      "شرح NAT وعلاقته بالجدار دون خلطهما.",
    ],
    objectivesEn: [
      "Explain firewall verdicts by five criteria.",
      "Distinguish stateless from stateful firewalls.",
      "Apply default deny and network least privilege.",
      "Order rules specific-to-general and audit them.",
      "Explain NAT and its relation to the firewall without confusing them.",
    ],
    explanationAr: [
      "الجدار الناري نقطة قرار بين مناطق: يفحص المصدر والوجهة والمنفذ والبروتوكول والاتجاه، ويطابق قواعد مرتبة أول تطابق يفوز، وما لا يطابق يُرفض افتراضيًا. الرفض الافتراضي (Default Deny) قلب التصميم الآمن.",
      "الحالتي (Stateful) يتذكر الاتصالات الشرعية: طلب صادر يفتح بابًا مؤقتًا لرده فقط. عديم الحالة يفحص كل حزمة وحيدة فيحتاج قواعد رد واسعة خطرة. ذاكرة الحالة هي الفرق الجوهري.",
      "NAT يترجم العناوين الخاصة لعامة عند الخروج؛ يخفي الداخل عرضًا لكنه ليس جدارًا: قاعدة سماح خاطئة تمر عبر NAT سعيدة. الحماية قرار قواعد لا ترجمة عناوين.",
    ],
    explanationEn: [
      "A firewall is a decision point between zones: it checks source, destination, port, protocol, direction, matches ordered rules first-match-wins, and default-denies the rest. Default deny is the heart of secure design.",
      "Stateful remembers legitimate connections: an outbound request opens a temporary door for its reply only. Stateless inspects each packet alone, needing wide dangerous reply rules. State memory is the essential difference.",
      "NAT translates private to public addresses on exit; it incidentally hides the inside but is not a firewall: a wrong allow rule passes happily through NAT. Protection is rule decisions, not address translation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — جدار Linux في مختبرك",
          en: "Start here: easy example—Linux firewall in your lab",
        },
        paragraphs: {
          ar: [
            "على آلة مختبرك اعرض قواعد nftables الحالية؛ غالبًا فارغة أو بسيطة. القراءة قبل التعديل عادة المهندس.",
            "لا تعدّل جدار آلة إنتاجية للتعلم؛ مختبرك المعزول ميدان التجربة الآمن.",
          ],
          en: [
            "On your lab machine list current nftables rules; likely empty or simple. Reading before changing is the engineer's habit.",
            "Never edit a production firewall to learn; your isolated lab is the safe experiment field.",
          ],
        },
        code: {
          language: "bash",
          snippet: "sudo nft list ruleset",
          explanation: {
            ar: "(1) sudo لقراءة قواعد الجدار بصلاحية. (2) nft أداة جدار Linux الحديثة. (3) list ruleset يعرض كل القواعد. فراغ يعني لا قواعد مخصصة بعد.",
            en: "(1) sudo to read firewall rules with privilege. (2) nft is modern Linux firewall tooling. (3) list ruleset shows all rules. Empty means no custom rules yet.",
          },
          expectedOutput:
            "table inet filter {\n\tchain input {\n\t\ttype filter hook input priority filter; policy accept;\n\t}\n}",
        },
        table: {
          title: {
            ar: "قرار: سماح أم رفض أم إسقاط؟",
            en: "Decision: allow, reject, or drop?",
          },
          headers: {
            ar: ["الحكم", "المعنى", "متى"],
            en: ["Verdict", "Meaning", "When"],
          },
          rows: [
            {
              cellsAr: ["سماح Allow", "مرور مسجل", "خدمة مقصودة موثقة"],
              cellsEn: ["Allow", "Pass, logged", "Intended documented service"],
            },
            {
              cellsAr: [
                "رفض Reject",
                "منع مع إشعار فوري",
                "داخليًا لتشخيص سريع",
              ],
              cellsEn: [
                "Reject",
                "Block with instant notice",
                "Internally for fast diagnosis",
              ],
            },
            {
              cellsAr: ["إسقاط Drop", "منع صامت", "حافة إنترنت ضد مسح"],
              cellsEn: [
                "Drop",
                "Silent block",
                "Internet edge against scanning",
              ],
            },
            {
              cellsAr: [
                "رفض افتراضي",
                "ما لا قاعدة له يُمنع",
                "دائمًا في الأسفل",
              ],
              cellsEn: [
                "Default deny",
                "No rule means blocked",
                "Always at the bottom",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أول تطابق يفوز",
            en: "Note: first match wins",
          },
          body: {
            ar: "قاعدة سماح واسعة في الأعلى تلغي كل رفض تحتها؛ الترتيب سياسة.",
            en: "A wide allow on top cancels every deny below; order is policy.",
          },
        },
      },
      {
        title: {
          ar: "الحالة: ذاكرة الاتصال",
          en: "State: connection memory",
        },
        paragraphs: {
          ar: [
            "عند طلب ويب صادر يسجل الجدار: مصدري ومنفذي المؤقت ووجهتي و443. الرد المطابق يمر، وأي حزمة غريبة للمنفذ المؤقت تُرفض. الباب يُفتح لضيف متوقع واحد ويُغلق بعد رحيله.",
            "جدول الحالة هدف إغراق أيضًا: ملايين اتصالات نصف مفتوحة تملؤه. حدود معدل ومهلات قصيرة وSYN cookies دفاعات مكملة.",
          ],
          en: [
            "On an outbound web request the firewall records my source, temporary port, destination, 443. The matching reply passes; any strange packet to that temporary port is denied. The door opens for one expected guest and closes after departure.",
            "The state table is also a flood target: millions of half-open connections fill it. Rate limits, short timeouts, and SYN cookies complement.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ss -tn state established | head -5",
          explanation: {
            ar: "(1) ss يعرض محادثات TCP. (2) ‎-tn‎ رقميًا بلا أسماء. (3) state established المكتملة فقط. كل سطر حالة يتذكرها جدارك أيضًا.",
            en: "(1) ss shows TCP conversations. (2) -tn numeric, no names. (3) state established only completed. Each line is state your firewall also remembers.",
          },
          expectedOutput:
            "Recv-Q Send-Q Local Address:Port  Peer Address:Port\n0      0      10.10.10.10:53124    10.10.10.20:80",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق كل سماح",
            en: "Tip: document every allow",
          },
          body: {
            ar: "قاعدة بلا تعليق مالك وسبب وتاريخ مراجعة دين أمني مستقبلي.",
            en: "A rule without owner, reason, and review-date comment is future security debt.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق قواعد بلا كسر عمل",
          en: "Auditing rules without breaking work",
        },
        paragraphs: {
          ar: [
            "ابحث عن: سماح any-any، قواعد منسية لخدمات ميتة، منافذ إدارة للإنترنت، وقواعد لا تُضرب أبدًا (hit count صفر). احذف تدريجيًا مع مراقبة وسجل تغيير.",
            "اختبر من كل منطقة: ضيف لا يصل خوادم، موظف يصل ويب فقط، إدارة تصل أجهزة فقط. الاختبار من منظور المهاجم والموظف معًا.",
          ],
          en: [
            "Hunt: any-any allows, forgotten rules for dead services, management ports to the internet, never-hit rules. Remove gradually with monitoring and a change log.",
            "Test from each zone: guest cannot reach servers, staff reaches web only, management reaches devices only. Test as attacker and employee both.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه: منفذ إدارة للإنترنت",
            en: "Warning: management port to the internet",
          },
          body: {
            ar: "SSH/RDP مكشوفان للعالم دعوة مسح وتخمين؛ VPN أو قائمة سماح ضيقة فقط.",
            en: "World-exposed SSH/RDP invite scanning and guessing; VPN or narrow allowlist only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: NAT يحميني",
          en: "Mistake: NAT protects me",
        },
        body: {
          ar: "NAT ترجمة لا قرار؛ قاعدة سماح خاطئة تمر عبره.",
          en: "NAT is translation, not decision; wrong allows pass through it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سماح any-any مؤقت يبقى للأبد",
          en: "Mistake: temporary any-any stays forever",
        },
        body: {
          ar: "المؤقت بلا تاريخ حذف يصبح معمارية؛ ضع انتهاء ومراجعة.",
          en: "Temporary without expiry becomes architecture; set expiry and review.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قواعد خروج مفتوحة كلها",
          en: "Mistake: all outbound open",
        },
        body: {
          ar: "برمجية خبيثة تخرج لقيادتها بحرية؛ قيّد الخروج كالدخول.",
          en: "Malware exits to its controller freely; restrict egress like ingress.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم قواعد مناطق",
          en: "Exercise: design zone rules",
        },
        prompt: {
          ar: "اكتب قواعد: ضيوف إنترنت فقط، موظفون ويب خوادم، إدارة أجهزة، والباقي رفض.",
          en: "Write rules: guests internet only, staff to server web, management to devices, rest deny.",
        },
        requirements: {
          ar: ["رفض افتراضي أخير."],
          en: ["Default deny last."],
        },
        hint: {
          ar: "الأخص أولًا والأعم أخيرًا.",
          en: "Specific first, general last.",
        },
        solution: {
          language: "bash",
          code: "printf 'allow guests -> internet:443\\nallow staff -> servers:443\\nallow mgmt -> devices:22\\ndeny all -> all (default)\\n'",
          explanation: {
            ar: "أربع قواعد تقرأ كسياسة.",
            en: "Four rules reading as policy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اقرأ حالة",
          en: "Exercise: read state",
        },
        prompt: {
          ar: "اعرض اتصالات established في مختبرك واشرح سطرًا واحدًا.",
          en: "Show established connections in your lab and explain one line.",
        },
        requirements: {
          ar: ["مصدر ووجهة ومنفذان."],
          en: ["Source, destination, two ports."],
        },
        hint: {
          ar: "ss -tn state established",
          en: "ss -tn state established",
        },
        solution: {
          language: "bash",
          code: "ss -tn state established",
          explanation: {
            ar: "كل سطر محادثة يتذكرها الجدار.",
            en: "Each line a conversation the firewall remembers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرفض الافتراضي قلب الجدار الآمن.",
      "الحالة ذاكرة تفتح للرد المتوقع فقط.",
      "أول تطابق يفوز؛ الترتيب سياسة.",
      "NAT ترجمة عناوين لا حماية.",
      "قيّد الخروج كما تقيّد الدخول.",
    ],
    takeawaysEn: [
      "Default deny is the secure firewall's heart.",
      "State memory opens for the expected reply only.",
      "First match wins; order is policy.",
      "NAT is address translation, not protection.",
      "Restrict egress as you restrict ingress.",
    ],
    glossary: [
      {
        term: "الجدار الحالتي (Stateful Firewall)",
        definition: {
          ar: "جدار يتذكر الاتصالات ويمرر الردود المتوقعة.",
          en: "Firewall remembering connections, passing expected replies.",
        },
      },
      {
        term: "الرفض الافتراضي (Default Deny)",
        definition: {
          ar: "منع كل ما لا قاعدة سماح صريحة له.",
          en: "Blocking all without an explicit allow rule.",
        },
      },
      {
        term: "NAT",
        definition: {
          ar: "ترجمة عناوين خاصة لعامة عند الخروج.",
          en: "Translating private to public addresses on exit.",
        },
      },
      {
        term: "جدول الحالة (State Table)",
        definition: {
          ar: "ذاكرة الجدار للاتصالات الجارية.",
          en: "Firewall memory of ongoing connections.",
        },
      },
      {
        term: "الخروج (Egress)",
        definition: {
          ar: "حركة صادرة من شبكتك للخارج.",
          en: "Traffic leaving your network outward.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "sudo nft list ruleset",
    quiz: [
      {
        questionAr: "طلب ويب صادر وردّه يمر بلا قاعدة دخول واسعة. كيف؟",
        questionEn:
          "Outbound web request and its reply pass with no wide inbound rule. How?",
        optionsAr: [
          "الجدار الحالتي يتذكر الاتصال ويمرر الرد المتوقع فقط",
          "NAT يفتح كل شيء",
          "المنفذ 443 سحري",
          "لا جدار أصلًا",
        ],
        optionsEn: [
          "Stateful firewall remembers the connection, passing only the expected reply",
          "NAT opens everything",
          "Port 443 is magic",
          "No firewall at all",
        ],
        answer: 0,
        explanationAr: "ذاكرة الحالة جوهر الجدار الحالتي.",
        explanationEn: "State memory is the stateful core.",
      },
      {
        questionAr: "قاعدة allow any-any أعلى القائمة. أثرها؟",
        questionEn: "An allow any-any rule atop the list. Effect?",
        optionsAr: [
          "لا أثر",
          "تلغي كل رفض تحتها بأول تطابق",
          "تسرّع فقط",
          "تُتجاهل",
        ],
        optionsEn: [
          "No effect",
          "Cancels every deny below by first match",
          "Only speeds up",
          "Ignored",
        ],
        answer: 1,
        explanationAr: "أول تطابق يفوز دائمًا.",
        explanationEn: "First match always wins.",
      },
      {
        questionAr: "NAT وحده حماية كافية؟",
        questionEn: "Is NAT alone sufficient protection?",
        optionsAr: [
          "نعم كاملة",
          "نعم للخوادم",
          "لا؛ ترجمة عناوين لا قرار قواعد",
          "نعم ليلًا",
        ],
        optionsEn: [
          "Yes fully",
          "Yes for servers",
          "No; address translation, not rule decisions",
          "Yes at night",
        ],
        answer: 2,
        explanationAr: "قاعدة سماح خاطئة تمر عبر NAT.",
        explanationEn: "Wrong allows pass through NAT.",
      },
      {
        questionAr: "برمجية خبيثة تتصل بخادم قيادة خارجي. الضابط الناقص غالبًا؟",
        questionEn:
          "Malware connects to an external controller. Likely missing control?",
        optionsAr: [
          "كابل أطول",
          "شاشة أكبر",
          "VLAN إضافية فقط",
          "تقييد الخروج Egress بقواعد صريحة",
        ],
        optionsEn: [
          "Longer cable",
          "Bigger screen",
          "Just another VLAN",
          "Egress restriction with explicit rules",
        ],
        answer: 3,
        explanationAr: "الخروج المفتوح قناة قيادة جاهزة.",
        explanationEn: "Open egress is a ready command channel.",
      },
    ],
  },
  {
    slug: "pfsense-lab-firewall",
    titleAr: "جدار pfSense عمليًا: بوابة مختبرك بمناطق وقواعد وسجلات",
    titleEn: "pfSense hands-on: your lab gateway with zones, rules, and logs",
    summaryAr:
      "تثبيت pfSense آلة افتراضية بواجهتين، مناطق LAN/DMZ/ضيوف، قواعد سماح ورفض موثقة، NAT، وسجلات جدار تُقرأ — كل ذلك داخل مختبرك المعزول.",
    summaryEn:
      "Install pfSense as a VM with two interfaces, LAN/DMZ/guest zones, documented allow/deny rules, NAT, and readable firewall logs—all inside your isolated lab.",
    duration: "90 دقيقة",
    source: "https://docs.netgate.com/pfsense/en/latest/",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تثبيت pfSense بواجهتي WAN معملي وLAN.",
      "إنشاء مناطق وقواعد بينها برفض افتراضي.",
      "ضبط NAT خروج واختباره من العميل.",
      "قراءة سجلات الجدار وربطها بقاعدة.",
      "نسخ إعدادات احتياطيًا واستعادتها في المختبر.",
    ],
    objectivesEn: [
      "Install pfSense with lab WAN and LAN interfaces.",
      "Create zones and inter-zone rules with default deny.",
      "Configure outbound NAT and test from the client.",
      "Read firewall logs and tie them to rules.",
      "Back up and restore configuration in the lab.",
    ],
    explanationAr: [
      "pfSense جدار مفتوح المصدر على FreeBSD بواجهة ويب: بوابة ومناطق وVPN وIDS لاحقًا في جهاز واحد. في المختبر WANه شبكة معملية لا إنترنت حقيقي، وLANه شبكة عميلك.",
      "القواعد تُكتب على واجهة الدخول: حركة ضيوف تدخل واجهة الضيوف فقواعدها هناك. فهم الاتجاه نصف إتقان pfSense، والنصف الآخر توثيق كل قاعدة بتعليق.",
      "سجل الجدار (Firewall Log) يريك ما مُنع ولماذا؛ عند كسر خدمة اقرأ السجل قبل فتح قواعد واسعة. التشخيص بالسجل عادة محترفين.",
    ],
    explanationEn: [
      "pfSense is an open-source FreeBSD firewall with a web UI: gateway, zones, VPN, later IDS in one box. In the lab its WAN is a lab network, not real internet, and its LAN is your client's network.",
      "Rules are written on the ingress interface: guest traffic enters the guest interface so its rules live there. Direction understanding is half of pfSense mastery; documenting each rule is the other half.",
      "The firewall log shows what was blocked and why; when a service breaks, read the log before opening wide rules. Log-driven diagnosis is a professional habit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — أول دخول واجهة",
          en: "Start here: easy example—first UI login",
        },
        paragraphs: {
          ar: [
            "أنشئ آلة pfSense بواجهتين: الأولى شبكة معملية خارجية، الثانية داخلية لعميلك. ثبّت من ISO الرسمي، عيّن LAN ‏10.10.10.1/24، ثم من العميل افتح https://10.10.10.1 وغيّر كلمة المرور الافتراضية فورًا.",
            "تحقق من العميل أن البوابة ترد قبل أي قواعد.",
          ],
          en: [
            "Create a pfSense VM with two interfaces: first an external lab network, second internal for your client. Install from the official ISO, set LAN 10.10.10.1/24, then from the client open https://10.10.10.1 and change the default password immediately.",
            "Verify from the client that the gateway replies before any rules.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ping -c 3 10.10.10.1\ncurl -skI https://10.10.10.1 | head -1",
          explanation: {
            ar: "(1) ping لبوابة pfSense المعملي. (2) curl آمن بلا تحقق شهادة داخل مختبرك فقط لقراءة سطر الحالة. (3) head يعرض أول سطر. واجهة الويب حية.",
            en: "(1) Ping the lab pfSense gateway. (2) curl insecurely inside your lab only to read the status line. (3) head shows line one. The web UI is alive.",
          },
          expectedOutput:
            "64 bytes from 10.10.10.1: icmp_seq=1 ttl=64 time=0.512 ms\nHTTP/1.1 200 OK",
        },
        table: {
          title: {
            ar: "قرار: قاعدة لكل منطقة",
            en: "Decision: a rule per zone",
          },
          headers: {
            ar: ["من", "إلى", "الحكم"],
            en: ["From", "To", "Verdict"],
          },
          rows: [
            {
              cellsAr: ["ضيوف", "إنترنت معملي 443", "سماح مسجل"],
              cellsEn: ["Guests", "Lab internet 443", "Logged allow"],
            },
            {
              cellsAr: ["ضيوف", "LAN/خوادم", "رفض وإسقاط"],
              cellsEn: ["Guests", "LAN/servers", "Deny/drop"],
            },
            {
              cellsAr: ["LAN موظفون", "DMZ ويب 443", "سماح"],
              cellsEn: ["Staff LAN", "DMZ web 443", "Allow"],
            },
            {
              cellsAr: ["إدارة", "pfSense واجهة", "سماح من IP إدارة فقط"],
              cellsEn: ["Management", "pfSense UI", "Allow from mgmt IP only"],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه كلمات افتراضية",
            en: "Default password warning",
          },
          body: {
            ar: "غيّر كلمة مرور pfSense الافتراضية فورًا وقيّد الواجهة بمنطقة إدارة؛ جدار بكلمة افتراضية باب مفتوح.",
            en: "Change the pfSense default password immediately and restrict the UI to management; a firewall with a default password is an open door.",
          },
        },
      },
      {
        title: {
          ar: "قواعد موثقة واختبار مناطق",
          en: "Documented rules and zone testing",
        },
        paragraphs: {
          ar: [
            "كل قاعدة: تعليق مالك وسبب وتاريخ. بعد الحفظ اختبر من كل منطقة: ضيف يفشل لخادم، موظف ينجح لويب DMZ، واقرأ السجل عند كل فشل متوقع.",
            "الفشل المتوقع نجاح تصميم؛ وثّقه كاختبار قبول لا كعطل.",
          ],
          en: [
            "Each rule: owner, reason, date comment. After saving, test from each zone: guest fails to server, staff succeeds to DMZ web, read the log at each expected failure.",
            "Expected failure is design success; document it as an acceptance test, not a fault.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# from guest lab VM (expected to fail)\ncurl -m 3 -s http://10.10.20.20/ || echo BLOCKED-AS-DESIGNED",
          explanation: {
            ar: "(1) تعليق يوضح أن الفشل متوقع من آلة ضيف معملية. (2) curl بمهلة 3 ثوان لخادم منطقة أخرى. (3) عند الفشل طباعة رسالة نجاح التصميم.",
            en: "(1) Comment marks failure expected from a guest lab VM. (2) curl with 3s timeout to another zone's server. (3) On failure print design-success message.",
          },
          expectedOutput: "BLOCKED-AS-DESIGNED",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أسماء مستعارة Aliases",
            en: "Tip: aliases",
          },
          body: {
            ar: "عرّف Aliases للشبكات والمنافذ؛ قاعدة باسم مفهوم تُدقق أسرع من أرقام متناثرة.",
            en: "Define aliases for networks/ports; a named rule audits faster than scattered numbers.",
          },
        },
      },
      {
        title: {
          ar: "نسخ احتياطي واستعادة",
          en: "Backup and restore",
        },
        paragraphs: {
          ar: [
            "حمّل config.xml بعد كل تغيير مهم واحفظه خارج الآلة مع تاريخ. جرّب الاستعادة في المختبر قبل أن تحتاجها في حادث حقيقي.",
            "إعدادات الجدار أصل أمني: حمايتها وتشفير نسخها جزء من عملك.",
          ],
          en: [
            "Download config.xml after each important change and store it off-box with a date. Test restore in the lab before needing it in a real incident.",
            "Firewall configuration is a security asset: protecting and encrypting its backups is part of your job.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: pfSense منصة لاحقة",
            en: "Note: pfSense as later platform",
          },
          body: {
            ar: "نفس الجهاز سيحمل VPN وSuricata في وحدة الكشف؛ استثمر إتقانه الآن.",
            en: "The same box will carry VPN and Suricata in the detection unit; invest in mastering it now.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة على واجهة خاطئة",
          en: "Mistake: rule on the wrong interface",
        },
        body: {
          ar: "قواعد pfSense على دخول الواجهة؛ ضعها حيث تبدأ الحركة.",
          en: "pfSense rules sit on ingress; place them where traffic starts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فتح any-any لتشخيص عطل",
          en: "Mistake: opening any-any to diagnose",
        },
        body: {
          ar: "اقرأ السجل أولًا؛ الفتح الواسع يبقى منسيًا بعد الإصلاح.",
          en: "Read the log first; wide openings stay forgotten after the fix.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: واجهة إدارة للكل",
          en: "Mistake: management UI for everyone",
        },
        body: {
          ar: "قيّد واجهة pfSense بIP إدارة وMFA إن توفرت.",
          en: "Restrict the pfSense UI to management IP and MFA if available.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مناطق ثلاث",
          en: "Exercise: three zones",
        },
        prompt: {
          ar: "أنشئ LAN وDMZ وضيوف بقواعد الجدول واختبر فشل ضيف لخادم ونجاح موظف لويب.",
          en: "Create LAN, DMZ, guests with table rules; test guest failure and staff web success.",
        },
        requirements: {
          ar: ["سجل يوثق المنع."],
          en: ["Log documenting the block."],
        },
        hint: {
          ar: "اختبر من كل منطقة على حدة.",
          en: "Test from each zone separately.",
        },
        solution: {
          language: "bash",
          code: "printf 'guest->server BLOCKED (log seen)\\nstaff->dmz-web OK\\nmgmt->pfsense-ui OK from mgmt IP\\n'",
          explanation: {
            ar: "اختبارات قبول موثقة.",
            en: "Documented acceptance tests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نسخة واستعادة",
          en: "Exercise: backup and restore",
        },
        prompt: {
          ar: "حمّل config.xml، غيّر قاعدة، استعد النسخة، وتحقق عودة القاعدة.",
          en: "Download config.xml, change a rule, restore, verify the rule returns.",
        },
        requirements: {
          ar: ["تاريخ نسخة ونجاح استعادة."],
          en: ["Backup date and restore success."],
        },
        hint: {
          ar: "جرّب في المختبر فقط.",
          en: "Practice in the lab only.",
        },
        solution: {
          language: "bash",
          code: "ls -l config-backup.xml && echo restore-tested-in-lab",
          explanation: {
            ar: "الاستعادة المجربة خطة، غير المجربة أمل.",
            en: "Tested restore is a plan; untested is hope.",
          },
        },
      },
    ],
    takeawaysAr: [
      "pfSense بوابة مناطق بواجهة ويب في مختبرك.",
      "القواعد على واجهة دخول الحركة.",
      "السجل قبل فتح قواعد واسعة دائمًا.",
      "الفشل المتوقع بين المناطق نجاح تصميم.",
      "انسخ الإعدادات وجرّب الاستعادة.",
    ],
    takeawaysEn: [
      "pfSense is a zone gateway with web UI in your lab.",
      "Rules live on the traffic ingress interface.",
      "Log before wide rules, always.",
      "Expected inter-zone failure is design success.",
      "Back up config and test restore.",
    ],
    glossary: [
      {
        term: "pfSense",
        definition: {
          ar: "جدار مفتوح المصدر على FreeBSD بواجهة ويب.",
          en: "Open-source FreeBSD firewall with web UI.",
        },
      },
      {
        term: "DMZ",
        definition: {
          ar: "منطقة وسطى للخدمات المكشوفة بين إنترنت وداخل.",
          en: "Middle zone for exposed services between internet and inside.",
        },
      },
      {
        term: "Alias",
        definition: {
          ar: "اسم مستعار لشبكات أو منافذ في القواعد.",
          en: "Named alias for networks or ports in rules.",
        },
      },
      {
        term: "config.xml",
        definition: {
          ar: "ملف إعدادات pfSense الكامل للنسخ والاستعادة.",
          en: "Full pfSense configuration file for backup/restore.",
        },
      },
      {
        term: "واجهة الدخول (Ingress)",
        definition: {
          ar: "الواجهة التي تبدأ عندها الحركة وتُكتب قواعدها.",
          en: "Interface where traffic starts and rules are written.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ping -c 3 10.10.10.1\ncurl -skI https://10.10.10.1 | head -1",
    quiz: [
      {
        questionAr: "حركة ضيوف لخادم LAN تُمنع أين تُكتب القاعدة؟",
        questionEn:
          "Guest-to-LAN-server traffic is blocked; where is the rule written?",
        optionsAr: [
          "واجهة الضيوف لأنها دخول الحركة",
          "واجهة LAN فقط",
          "WAN دائمًا",
          "لا قاعدة تلزم",
        ],
        optionsEn: [
          "Guest interface, as traffic ingress",
          "LAN interface only",
          "Always WAN",
          "No rule needed",
        ],
        answer: 0,
        explanationAr: "pfSense يقرر عند الدخول.",
        explanationEn: "pfSense decides at ingress.",
      },
      {
        questionAr: "خدمة انكسرت بعد قاعدة جديدة. أول خطوة؟",
        questionEn: "A service broke after a new rule. First step?",
        optionsAr: [
          "فتح any-any",
          "قراءة سجل الجدار لمعرفة ما مُنع ولماذا",
          "إعادة تثبيت pfSense",
          "تجاهلها",
        ],
        optionsEn: [
          "Open any-any",
          "Read the firewall log for what was blocked and why",
          "Reinstall pfSense",
          "Ignore it",
        ],
        answer: 1,
        explanationAr: "السجل يشخص قبل أي فتح واسع.",
        explanationEn: "The log diagnoses before any wide opening.",
      },
      {
        questionAr: "أول إجراء بعد تثبيت pfSense؟",
        questionEn: "First action after installing pfSense?",
        optionsAr: [
          "فتح كل المنافذ",
          "تعطيل السجلات",
          "تغيير كلمة المرور الافتراضية وتقييد الواجهة",
          "نشره للإنترنت",
        ],
        optionsEn: [
          "Open all ports",
          "Disable logs",
          "Change default password and restrict the UI",
          "Publish to internet",
        ],
        answer: 2,
        explanationAr: "جدار بكلمة افتراضية باب مفتوح.",
        explanationEn: "A default-password firewall is an open door.",
      },
      {
        questionAr: "DMZ وظيفتها؟",
        questionEn: "DMZ purpose?",
        optionsAr: [
          "تسريع Wi-Fi",
          "تخزين نسخ",
          "تشفير قرص",
          "عزل خدمات مكشوفة عن الشبكة الداخلية",
        ],
        optionsEn: [
          "Speed Wi-Fi",
          "Store backups",
          "Encrypt disk",
          "Isolate exposed services from the internal network",
        ],
        answer: 3,
        explanationAr: "اختراق DMZ لا يعني الداخل مباشرة.",
        explanationEn: "DMZ compromise does not mean inside directly.",
      },
    ],
  },
  {
    slug: "ngfw-application-identity-inspection",
    titleAr: "الجدار من الجيل التالي NGFW: تطبيق وهوية وفحص TLS بوعي",
    titleEn:
      "Next-generation firewall NGFW: application, identity, and conscious TLS inspection",
    summaryAr:
      "من منفذ إلى تطبيق: App-ID وUser-ID وفحص محتوى وIPS مدمج وفلترة URL، وفحص TLS بمقايضاته القانونية والأدائية — تصميمًا دفاعيًا في المختبر.",
    summaryEn:
      "From port to application: App-ID, User-ID, content inspection, built-in IPS, URL filtering, and TLS inspection with legal/performance trade-offs—defensive design in the lab.",
    duration: "80 دقيقة",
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
      "التمييز بين جدار منافذ وNGFW تطبيقات.",
      "شرح App-ID وUser-ID وسياسة بالهوية.",
      "تقييم فحص TLS: فائدة وكلفة وخصوصية.",
      "دمج IPS وفلترة URL ومكافحة برمجيات في سياسة.",
      "تصميم سياسة NGFW لشركة صغيرة بلا إفراط.",
    ],
    objectivesEn: [
      "Distinguish port firewall from application NGFW.",
      "Explain App-ID, User-ID, identity policy.",
      "Evaluate TLS inspection: benefit, cost, privacy.",
      "Combine IPS, URL filtering, anti-malware in policy.",
      "Design small-company NGFW policy without excess.",
    ],
    explanationAr: [
      "منفذ 443 يحمل ويب وبريدًا وVPN وبرمجيات خبيثة معًا؛ جدار المنافذ أعمى عن الفرق. NGFW يعرّف التطبيق (App-ID) بسلوكه لا منفذه، ويربط السياسة بهوية المستخدم (User-ID) لا عنوانه المتغير.",
      "فحص TLS (TLS Inspection) يفك التشفير عند البوابة بشهادة مؤسسية ليرى المحتوى، ثم يعيد تشفيره. فائدة كشف، وكلفة أداء وخصوصية وقانون: بنوك وصحة تُستثنى غالبًا، والشفافية للموظفين واجبة.",
      "NGFW منصة سياسات: IPS يمنع استغلالًا معروفًا، فلترة URL تحجب فئات خطرة، ومكافحة برمجيات تفحص ملفات. قوتها في ضبط تدريجي ومراقبة إنذارات كاذبة لا تفعيل كل شيء يومًا واحدًا.",
    ],
    explanationEn: [
      "Port 443 carries web, mail, VPN, and malware together; a port firewall is blind to the difference. NGFW identifies the application (App-ID) by behavior not port, and binds policy to user identity (User-ID), not changing address.",
      "TLS inspection decrypts at the gateway with an enterprise certificate to see content, then re-encrypts. Detection benefit; performance, privacy, legal cost: banking/health often exempted, employee transparency required.",
      "NGFW is a policy platform: IPS blocks known exploits, URL filtering blocks dangerous categories, anti-malware scans files. Its strength is gradual tuning and false-positive watching, not enabling everything day one.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — منفذ واحد تطبيقات كثيرة",
          en: "Start here: easy example—one port, many applications",
        },
        paragraphs: {
          ar: [
            "في مختبرك اعرض اتصالات 443 الحالية؛ كلها تبدو متشابهة لجدار منافذ رغم اختلاف تطبيقاتها.",
            "سؤال NGFW: أي تطبيق، أي مستخدم، أي محتوى — لا أي منفذ فقط.",
          ],
          en: [
            "In your lab list current 443 connections; all look alike to a port firewall despite different applications.",
            "NGFW asks: which app, which user, which content—not only which port.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ss -tn dst :443 | head -5",
          explanation: {
            ar: "(1) ss يعرض محادثات TCP. (2) dst :443 وجهتها منفذ الويب الآمن. (3) head خمسة أسطر. تشابه المنفذ يخفي اختلاف التطبيق.",
            en: "(1) ss shows TCP conversations. (2) dst :443 destination secure-web port. (3) head five lines. Same port hides different applications.",
          },
          expectedOutput:
            "Recv-Q Send-Q Local Address:Port  Peer Address:Port\n0      0      10.10.10.10:53124    10.10.10.20:443",
        },
        table: {
          title: {
            ar: "قرار: سياسة NGFW لكل فئة",
            en: "Decision: NGFW policy per category",
          },
          headers: {
            ar: ["الفئة", "السياسة", "السبب"],
            en: ["Category", "Policy", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيقات عمل معتمدة",
                "سماح بهوية وفحص",
                "إنتاجية مراقبة",
              ],
              cellsEn: [
                "Approved work apps",
                "Allow with identity+inspection",
                "Monitored productivity",
              ],
            },
            {
              cellsAr: [
                "مشاركة ملفات مجهولة",
                "رفض أو قراءة فقط",
                "تسريب بيانات",
              ],
              cellsEn: [
                "Anonymous file sharing",
                "Deny or read-only",
                "Data leakage",
              ],
            },
            {
              cellsAr: ["فئات URL خطرة", "حجب وتسجيل", "برمجيات وتصيد"],
              cellsEn: [
                "Dangerous URL categories",
                "Block and log",
                "Malware and phishing",
              ],
            },
            {
              cellsAr: ["بنوك وصحة شخصية", "استثناء فحص TLS", "خصوصية وقانون"],
              cellsEn: [
                "Personal banking/health",
                "Exempt TLS inspection",
                "Privacy and law",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير خصوصية",
            en: "Privacy warning",
          },
          body: {
            ar: "فحص TLS بلا إعلان وسياسة مكتوبة واستثناءات حساسة يكسر ثقة وقانونًا؛ صمّم بشفافية.",
            en: "TLS inspection without notice, written policy, and sensitive exemptions breaks trust and law; design transparently.",
          },
        },
      },
      {
        title: {
          ar: "الهوية سياسة لا عنوان",
          en: "Identity as policy, not address",
        },
        paragraphs: {
          ar: [
            "عنوان IP يتغير وDHCP يعيد توزيعه؛ الهوية ثابتة نسبيًا. سياسة «المحاسبة تصل تطبيق الرواتب» أمتن من «10.10.10.55 يصل». ربط الدليل (AD/LDAP) بـNGFW يجعل القاعدة بشرية.",
            "احذر حسابات مشتركة تكسر الهوية؛ سياسة بلا هوية موثوقة وهم دقة.",
          ],
          en: [
            "IPs change and DHCP redistributes them; identity is relatively stable. 'Accounting reaches payroll app' beats '10.10.10.55 reaches it'. Directory integration (AD/LDAP) makes rules human.",
            "Beware shared accounts breaking identity; policy without trusted identity is false precision.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'policy: group=accounting app=payroll action=allow+inspect\\npolicy: group=guests app=payroll action=deny+log\\n'",
          explanation: {
            ar: "(1) قاعدة سماح لمجموعة المحاسبة لتطبيق الرواتب مع فحص. (2) رفض للضيوف مع تسجيل. الهوية والتطبيق لا العنوان والمنفذ.",
            en: "(1) Allow accounting group to payroll app with inspection. (2) Deny guests with logging. Identity and application, not address and port.",
          },
          expectedOutput:
            "policy: group=accounting app=payroll action=allow+inspect\npolicy: group=guests app=payroll action=deny+log",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ضبط تدريجي",
            en: "Tip: gradual tuning",
          },
          body: {
            ar: "فعّل الرصد أولًا أسبوعًا، راجع الإنذارات، ثم المنع فئة فئة بلا كسر عمل.",
            en: "Monitor-only first for a week, review alerts, then block category by category without breaking work.",
          },
        },
      },
      {
        title: {
          ar: "أداء وإنذارات كاذبة",
          en: "Performance and false positives",
        },
        paragraphs: {
          ar: [
            "كل فحص يكلف زمنًا ومعالجًا؛ NGFW صغير بحركة كبيرة عنق زجاجة. قس الحمل وخطط سعة بهامش نمو، وراقب زمن الاستجابة بعد كل سياسة.",
            "إنذار كاذب يحجب عملًا شرعيًا يعلّم الفريق تجاوز الجدار؛ ضبط دقيق واستثناء موثق مؤقت خير من إطفاء الحماية.",
          ],
          en: [
            "Every inspection costs time and CPU; a small NGFW under big traffic bottlenecks. Measure load, plan capacity with growth margin, watch latency after each policy.",
            "A false positive blocking legitimate work teaches teams to bypass the firewall; precise tuning and documented temporary exemption beat disabling protection.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NGFW لا يلغي التجزئة",
            en: "Note: NGFW does not replace segmentation",
          },
          body: {
            ar: "بوابة ذكية وشبكة مسطحة خلفها ما زالت خطرة؛ الطبقات تتكامل.",
            en: "A smart gate with a flat network behind it stays dangerous; layers complement.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص TLS لكل شيء بلا استثناء",
          en: "Mistake: TLS-inspect everything, no exemptions",
        },
        body: {
          ar: "بنوك وصحة وخصوصية وقانون تفرض استثناءات وشفافية.",
          en: "Banking, health, privacy, law demand exemptions and transparency.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة بعنوان IP لأشخاص",
          en: "Mistake: IP-address policy for people",
        },
        body: {
          ar: "العناوين تتغير وتُشارك؛ الهوية أمتن للسياسة البشرية.",
          en: "Addresses change and are shared; identity is sturdier for human policy.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تفعيل كل الحمايات يومًا واحدًا",
          en: "Mistake: enabling all protections day one",
        },
        body: {
          ar: "إنذارات كاذبة تكسر العمل وتدفع لإطفاء الجدار كله.",
          en: "False positives break work and push disabling the whole firewall.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة تطبيقات",
          en: "Exercise: application policy",
        },
        prompt: {
          ar: "اكتب خمس قواعد App-ID/User-ID لشركة صغيرة مع استثناء TLS حساس.",
          en: "Write five App-ID/User-ID rules for a small company with a sensitive TLS exemption.",
        },
        requirements: {
          ar: ["هوية وتطبيق وحكم لكل قاعدة."],
          en: ["Identity, application, verdict per rule."],
        },
        hint: {
          ar: "ابدأ بتطبيقات العمل المعتمدة.",
          en: "Start with approved work apps.",
        },
        solution: {
          language: "bash",
          code: "printf 'staff+office365 allow inspect\\nstaff+file-share-anon deny log\\nguests+any-app deny\\nall+banking allow no-inspect\\nall+malware-url block\\n'",
          explanation: {
            ar: "سياسة تقرأ كقرار عمل.",
            en: "Policy reading as business decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة ضبط تدريجي",
          en: "Exercise: gradual tuning plan",
        },
        prompt: {
          ar: "صمم أسبوع رصد ثم منع فئتين بقياس إنذارات كاذبة.",
          en: "Design a monitor week then block two categories measuring false positives.",
        },
        requirements: {
          ar: ["مقياس نجاح لكل مرحلة."],
          en: ["Success metric per phase."],
        },
        hint: {
          ar: "الرصد قبل المنع دائمًا.",
          en: "Monitor before block, always.",
        },
        solution: {
          language: "bash",
          code: "printf 'week1 monitor-only, review alerts daily\\nweek2 block malware-url\\nweek3 block anon-file-share\\nmeasure: false positives + latency\\n'",
          explanation: {
            ar: "ضبط بلا كسر عمل.",
            en: "Tuning without breaking work.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنفذ لا يعرّف التطبيق؛ App-ID يفعل.",
      "الهوية أمتن من العنوان للسياسة.",
      "فحص TLS مقايضة كشف وخصوصية وقانون.",
      "ضبط تدريجي يمنع كسر العمل.",
      "NGFW يكمل التجزئة لا يلغيها.",
    ],
    takeawaysEn: [
      "Port does not identify application; App-ID does.",
      "Identity is sturdier than address for policy.",
      "TLS inspection trades detection vs privacy and law.",
      "Gradual tuning prevents breaking work.",
      "NGFW complements segmentation, never replaces it.",
    ],
    glossary: [
      {
        term: "NGFW",
        definition: {
          ar: "جدار جيل تالٍ يعرّف تطبيقًا وهوية ومحتوى.",
          en: "Next-gen firewall identifying app, identity, content.",
        },
      },
      {
        term: "App-ID",
        definition: {
          ar: "تعريف التطبيق بسلوكه لا منفذه.",
          en: "Identifying applications by behavior, not port.",
        },
      },
      {
        term: "User-ID",
        definition: {
          ar: "ربط السياسة بهوية مستخدم أو مجموعة.",
          en: "Binding policy to user/group identity.",
        },
      },
      {
        term: "فحص TLS (TLS Inspection)",
        definition: {
          ar: "فك تشفير بوابي بشهادة مؤسسية لفحص محتوى.",
          en: "Gateway decryption with enterprise cert to inspect content.",
        },
      },
      {
        term: "فلترة URL",
        definition: {
          ar: "حجب فئات مواقع خطرة أو غير مرغوبة.",
          en: "Blocking dangerous or unwanted site categories.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ss -tn dst :443 | head -5",
    quiz: [
      {
        questionAr: "حركة خبيثة على 443 تمر جدار منافذ. لماذا؟",
        questionEn: "Malicious traffic on 443 passes a port firewall. Why?",
        optionsAr: [
          "المنفذ شرعي والمحتوى/التطبيق خبيث لا يراه جدار المنافذ",
          "443 مفتوح دائمًا بلا قواعد",
          "التشفير يلغي الجدار",
          "خطأ كابل",
        ],
        optionsEn: [
          "Port is legitimate; malicious app/content is invisible to port firewall",
          "443 always open rule-free",
          "Encryption cancels firewall",
          "Cable fault",
        ],
        answer: 0,
        explanationAr: "NGFW يرى تطبيقًا ومحتوى فوق المنفذ.",
        explanationEn: "NGFW sees application/content above the port.",
      },
      {
        questionAr: "سياسة رواتب بعنوان IP هشة لأن؟",
        questionEn: "Payroll policy by IP is fragile because?",
        optionsAr: [
          "IP بطيء",
          "العناوين تتغير وتُشارك؛ الهوية أثبت",
          "الرواتب سرية",
          "DHCP ممنوع",
        ],
        optionsEn: [
          "IP is slow",
          "Addresses change and are shared; identity is stabler",
          "Payroll is secret",
          "DHCP forbidden",
        ],
        answer: 1,
        explanationAr: "User-ID يربط بشرًا لا جهازًا عابرًا.",
        explanationEn: "User-ID binds humans, not transient devices.",
      },
      {
        questionAr: "فحص TLS لبنوك الموظفين الشخصية؟",
        questionEn: "TLS-inspect employees' personal banking?",
        optionsAr: [
          "واجب دائمًا",
          "بلا إعلان أفضل",
          "يُستثنى غالبًا لخصوصية وقانون مع سياسة معلنة",
          "يخزن كلمات المرور",
        ],
        optionsEn: [
          "Always required",
          "Better unannounced",
          "Usually exempted for privacy/law with announced policy",
          "Stores passwords",
        ],
        answer: 2,
        explanationAr: "الشفافية والاستثناء الحساس شرطا قبول.",
        explanationEn:
          "Transparency and sensitive exemption are acceptance conditions.",
      },
      {
        questionAr: "تفعيل NGFW آمن يبدأ بـ؟",
        questionEn: "Safe NGFW enablement starts with?",
        optionsAr: [
          "منع كل شيء فورًا",
          "إطفاء السجلات",
          "any-any دائم",
          "رصد فقط ومراجعة إنذارات ثم منع تدريجي",
        ],
        optionsEn: [
          "Block everything instantly",
          "Disable logs",
          "Permanent any-any",
          "Monitor-only, alert review, then gradual blocking",
        ],
        answer: 3,
        explanationAr: "الضبط التدريجي يحمي العمل والحماية معًا.",
        explanationEn: "Gradual tuning protects work and protection together.",
      },
    ],
  },
];
