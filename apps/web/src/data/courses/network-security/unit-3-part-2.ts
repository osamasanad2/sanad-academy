import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "zeek-network-monitoring-logs",
    titleAr: "Zeek لمراقبة الشبكة: سجلات بروتوكول تحكي القصة",
    titleEn: "Zeek network monitoring: protocol logs that tell the story",
    summaryAr:
      "Zeek إطار مراقبة شبكة ينتج سجلات conn وdns وhttp وssl وnotice، أسئلة تحقيق بسطر أوامر، وفرق الكشف بالتوقيع عن المراقبة السلوكية — في مختبر معزول.",
    summaryEn:
      "Zeek network monitoring framework producing conn/dns/http/ssl/notice logs, command-line investigation questions, and signature vs behavioral monitoring— in an isolated lab.",
    duration: "85 دقيقة",
    source: "https://docs.zeek.org/en/master/",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح Zeek مراقبة لا مجرد IDS توقيعات.",
      "قراءة سجلات conn وdns وhttp وssl.",
      "إجابة أسئلة تحقيق بفرز سجلات Zeek.",
      "ربط معرف اتصال uid عبر سجلات متعددة.",
      "تصميم احتفاظ سجلات وخصوصية بوعي.",
    ],
    objectivesEn: [
      "Explain Zeek as monitoring, not just signature IDS.",
      "Read conn, dns, http, ssl logs.",
      "Answer investigation questions by filtering Zeek logs.",
      "Correlate connection uid across multiple logs.",
      "Design log retention and privacy consciously.",
    ],
    explanationAr: [
      "Zeek لا يصرخ بتوقيعات فقط؛ يراقب ويفهم بروتوكولات وينتج سجلات منظمة: conn لكل محادثة، dns لكل استعلام، http وssl وfiles وnotice. عند حادث تسأل السجلات: من كلم من ومتى وبكم؟",
      "معرف uid يربط سطور المحادثة الواحدة عبر سجلات: conn يفتح القصة وdns يسمي الوجهة وssl يصف التشفير وhttp يكشف الطلب. خيط واحد عبر ملفات كثيرة.",
      "سجلات Zeek ذاكرة شبكة؛ قيمتها في أسئلة لم تعرفها وقت الحدث. احتفاظ مدروس وحماية وصول وخصوصية شروط استعمالها بلا إساءة.",
    ],
    explanationEn: [
      "Zeek does not only shout signatures; it monitors, understands protocols, and produces structured logs: conn per conversation, dns per query, http, ssl, files, notice. In an incident you ask logs: who talked to whom, when, how much?",
      "The uid ties one conversation's lines across logs: conn opens the story, dns names destination, ssl describes encryption, http reveals request. One thread through many files.",
      "Zeek logs are network memory; their value is questions you did not know at event time. Thoughtful retention, access protection, and privacy condition non-abusive use.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — من كلم من؟",
          en: "Start here: easy example—who talked to whom?",
        },
        paragraphs: {
          ar: [
            "بعد تشغيل Zeek على pcap مختبرك اعرض أعمدة conn الأساسية: زمن ومصدر ووجهة ومنفذ وبروتوكول وخدمة وأحجام.",
            "كل سطر محادثة كاملة ملخصة؛ ابدأ تحقيقك من هنا دائمًا.",
          ],
          en: [
            "After running Zeek on your lab pcap show core conn columns: time, source, destination, port, protocol, service, sizes.",
            "Each line is a summarized full conversation; always start investigation here.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "zeek -r lab.pcap\nzeek-cut ts id.orig_h id.resp_h id.resp_p proto service orig_bytes resp_bytes < conn.log | head -5",
          explanation: {
            ar: "(1) تشغيل Zeek على pcap معملي ينتج سجلات. (2) zeek-cut يختار أعمدة محادثة. (3) خمسة أسطر. قصة من كلم من بكم في شاشة.",
            en: "(1) Run Zeek on lab pcap producing logs. (2) zeek-cut selects conversation columns. (3) Five lines. Who talked to whom, how much, on one screen.",
          },
          expectedOutput:
            "1700000000.1 10.10.10.10 10.10.10.20 53 udp dns 64 128\n1700000001.2 10.10.10.10 10.10.10.20 80 tcp http 512 4096",
        },
        table: {
          title: {
            ar: "قرار: سجل لكل سؤال",
            en: "Decision: a log per question",
          },
          headers: {
            ar: ["السؤال", "السجل", "يجيب"],
            en: ["Question", "Log", "Answers"],
          },
          rows: [
            {
              cellsAr: ["من كلم من وبكم؟", "conn.log", "محادثات وأحجام ومدة"],
              cellsEn: [
                "Who talked, how much?",
                "conn.log",
                "Conversations, sizes, duration",
              ],
            },
            {
              cellsAr: ["أي أسماء سُئلت؟", "dns.log", "استعلامات وردود"],
              cellsEn: ["Which names asked?", "dns.log", "Queries and answers"],
            },
            {
              cellsAr: ["أي طلبات ويب؟", "http.log", "طريقة ومسار وحالة"],
              cellsEn: [
                "Which web requests?",
                "http.log",
                "Method, path, status",
              ],
            },
            {
              cellsAr: ["أي TLS وبأي اسم؟", "ssl.log", "SNI وشهادة وإصدار"],
              cellsEn: [
                "Which TLS, what name?",
                "ssl.log",
                "SNI, certificate, version",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه سجلات وخصوصية",
            en: "Logs and privacy warning",
          },
          body: {
            ar: "سجلات Zeek في مختبرك المصرح فقط؛ في إنتاج حماية وصول واحتفاظ وخصوصية بسياسة معلنة.",
            en: "Zeek logs in your authorized lab only; in production, access protection, retention, and privacy by announced policy.",
          },
        },
      },
      {
        title: {
          ar: "uid خيط القصة",
          en: "uid, the story thread",
        },
        paragraphs: {
          ar: [
            "خذ uid محادثة مريبة وابحث عنه في كل سجلات Zeek؛ تتجمع DNS وTLS وHTTP والملفات حول حدث واحد بدل جزر منفصلة.",
            "التحقيق الجيد يربط خيوطًا لا يجمع تنبيهات متناثرة.",
          ],
          en: [
            "Take a suspicious conversation uid and search all Zeek logs; DNS, TLS, HTTP, files gather around one event instead of separate islands.",
            "Good investigation ties threads, not scattered alerts.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "grep -h 'CAbCdEf123456' conn.log dns.log ssl.log http.log | cut -c1-120",
          explanation: {
            ar: "(1) grep يبحث معرف اتصال عبر أربعة سجلات. (2) cut يقص كل سطر لعرض مقروء. خيط محادثة واحدة عبر ملفات.",
            en: "(1) grep searches a connection id across four logs. (2) cut trims lines for readable display. One conversation thread across files.",
          },
          expectedOutput:
            "1700000001.2 CAbCdEf123456 10.10.10.10 53124 10.10.10.20 443 tcp ssl",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أسئلة قبل أدوات",
            en: "Tip: questions before tools",
          },
          body: {
            ar: "اكتب سؤال تحقيقك بجملة ثم اختر سجلًا وأعمدة؛ العكس يغرقك بيانات.",
            en: "Write your investigation question in a sentence, then choose log/columns; reverse drowns you.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة سلوكية تكمل توقيعًا",
          en: "Behavioral monitoring complements signatures",
        },
        paragraphs: {
          ar: [
            "توقيع يعرف هجوم أمس؛ سجل Zeek يريك سلوك اليوم الشاذ: DNS ضخم لاسم واحد، تدفقات ليلية منتظمة كمنارة، أو وجهة جديدة كليًا لخادم حساس.",
            "خط أساس سلوك يجعل الشاذ مرئيًا؛ بلا أساس كل شيء ضجيج.",
          ],
          en: [
            "Signatures know yesterday's attack; Zeek logs show today's odd behavior: huge DNS to one name, regular nightly beacon-like flows, or a wholly new destination for a sensitive server.",
            "Behavior baseline makes anomaly visible; without baseline everything is noise.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Zeek وSuricata معًا",
            en: "Note: Zeek and Suricata together",
          },
          body: {
            ar: "Suricata ينبه بتوقيع وEVE، وZeek يحكي قصة بروتوكول؛ حساس واحد بذاكرتين.",
            en: "Suricata alerts by signature/EVE; Zeek narrates protocol story; one sensor, two memories.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Zeek بلا احتفاظ مدروس",
          en: "Mistake: Zeek without thoughtful retention",
        },
        body: {
          ar: "ذاكرة قصيرة تمحو دليل حادث اكتُشف متأخرًا؛ احتفظ بمدة مخاطر مدروسة.",
          en: "Short memory erases evidence of late-discovered incidents; retain by considered risk period.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات بلا حماية وصول",
          en: "Mistake: logs without access protection",
        },
        body: {
          ar: "سجلات الشبكة خريطة بنية وسلوك؛ قيّد وراقب من يقرؤها.",
          en: "Network logs map structure/behavior; restrict and audit readers.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: غرق أعمدة بلا سؤال",
          en: "Mistake: drowning in columns without a question",
        },
        body: {
          ar: "سؤال تحقيق مكتوب يختار سجلًا وأعمدة؛ بلا سؤال ضجيج.",
          en: "A written investigation question chooses log/columns; without it, noise.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: من كلم من؟",
          en: "Exercise: who talked to whom?",
        },
        prompt: {
          ar: "شغّل Zeek على pcap معملي واعرض conn بأعمدة أساسية واشرح سطرًا.",
          en: "Run Zeek on lab pcap, show conn core columns, explain one line.",
        },
        requirements: {
          ar: ["مصدر ووجهة وخدمة وأحجام."],
          en: ["Source, destination, service, sizes."],
        },
        hint: {
          ar: "zeek-cut يختار أعمدة.",
          en: "zeek-cut selects columns.",
        },
        solution: {
          language: "bash",
          code: "zeek -r lab.pcap && zeek-cut id.orig_h id.resp_h service orig_bytes resp_bytes < conn.log | head",
          explanation: {
            ar: "محادثات ملخصة قابلة تحقيق.",
            en: "Summarized investigable conversations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خيط uid",
          en: "Exercise: uid thread",
        },
        prompt: {
          ar: "ابحث uid واحدًا عبر سجلات Zeek واجمع قصة محادثة.",
          en: "Search one uid across Zeek logs and assemble a conversation story.",
        },
        requirements: {
          ar: ["ثلاثة سجلات على الأقل."],
          en: ["At least three logs."],
        },
        hint: {
          ar: "grep عبر ملفات log.",
          en: "grep across log files.",
        },
        solution: {
          language: "bash",
          code: "grep -h 'UID_HERE' conn.log dns.log ssl.log http.log",
          explanation: {
            ar: "خيط واحد عبر جزر.",
            en: "One thread across islands.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Zeek ذاكرة شبكة منظمة لا صراخ توقيع فقط.",
      "conn بداية كل تحقيق: من كلم من وبكم.",
      "uid يربط قصة محادثة عبر سجلات.",
      "سلوك شاذ يرى ما لا يعرفه توقيع.",
      "احتفاظ وحماية وخصوصية شروط سجلات.",
    ],
    takeawaysEn: [
      "Zeek is structured network memory, not only signature shouting.",
      "conn starts every investigation: who, whom, how much.",
      "uid ties a conversation story across logs.",
      "Odd behavior sees what signatures do not know.",
      "Retention, protection, privacy condition logs.",
    ],
    glossary: [
      {
        term: "Zeek",
        definition: {
          ar: "إطار مراقبة شبكة بسجلات بروتوكول منظمة.",
          en: "Network monitoring framework with structured protocol logs.",
        },
      },
      {
        term: "conn.log",
        definition: {
          ar: "سجل محادثات مجمعة بأحجام ومدة.",
          en: "Aggregated conversation log with sizes/duration.",
        },
      },
      {
        term: "uid",
        definition: {
          ar: "معرف يربط سطور محادثة عبر سجلات.",
          en: "Id tying conversation lines across logs.",
        },
      },
      {
        term: "notice.log",
        definition: {
          ar: "تنبيهات سلوكية عالية المستوى من Zeek.",
          en: "High-level behavioral notices from Zeek.",
        },
      },
      {
        term: "خط أساس (Baseline)",
        definition: {
          ar: "سلوك طبيعي معروف يقاس عليه الشذوذ.",
          en: "Known normal behavior anomaly is measured against.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "zeek -r lab.pcap\nzeek-cut ts id.orig_h id.resp_h id.resp_p proto service orig_bytes resp_bytes < conn.log | head -5",
    quiz: [
      {
        questionAr: "سؤال من كلم من وبكم يبدأ بسجل؟",
        questionEn: "Who talked to whom, how much, starts with which log?",
        optionsAr: ["conn.log", "ssl.log فقط", "notice فقط", "ملف قواعد"],
        optionsEn: ["conn.log", "ssl.log only", "notice only", "rules file"],
        answer: 0,
        explanationAr: "conn ملخص كل محادثة.",
        explanationEn: "conn summarizes every conversation.",
      },
      {
        questionAr: "uid وظيفته؟",
        questionEn: "uid purpose?",
        optionsAr: [
          "تشفير سجل",
          "ربط سطور محادثة واحدة عبر سجلات متعددة",
          "حذف تنبيه",
          "عنوان IP جديد",
        ],
        optionsEn: [
          "Encrypt log",
          "Tie one conversation's lines across multiple logs",
          "Delete alert",
          "New IP address",
        ],
        answer: 1,
        explanationAr: "خيط قصة عبر ملفات.",
        explanationEn: "Story thread across files.",
      },
      {
        questionAr: "تدفقات ليلية منتظمة من خادم حساس لوجهة جديدة. دلالة؟",
        questionEn:
          "Regular nightly flows from sensitive server to new destination. Meaning?",
        optionsAr: [
          "طبيعي حتمًا",
          "خطأ ساعة",
          "سلوك شاذ يستحق تحقيقًا ولو بلا توقيع",
          "تجاهل",
        ],
        optionsEn: [
          "Surely normal",
          "Clock error",
          "Odd behavior deserving investigation even without signature",
          "Ignore",
        ],
        answer: 2,
        explanationAr: "المراقبة السلوكية ترى ما لا يعرفه توقيع.",
        explanationEn: "Behavioral monitoring sees what signatures miss.",
      },
      {
        questionAr: "سجلات Zeek تُحمى لأنها؟",
        questionEn: "Zeek logs are protected because they?",
        optionsAr: [
          "ملونة",
          "كبيرة فقط",
          "مؤقتة دائمًا",
          "خريطة بنية وسلوك شبكة حساسة",
        ],
        optionsEn: [
          "Colorful",
          "Only large",
          "Always temporary",
          "Map sensitive network structure and behavior",
        ],
        answer: 3,
        explanationAr: "ذاكرة الشبكة أصل حساس.",
        explanationEn: "Network memory is a sensitive asset.",
      },
    ],
  },
  {
    slug: "vpn-ipsec-site-to-site",
    titleAr: "الشبكات الخاصة الافتراضية VPN وIPsec: نفق مشفر بين موقعين",
    titleEn: "VPN and IPsec: an encrypted tunnel between two sites",
    summaryAr:
      "مفهوم النفق والتشفير والمصادقة، IPsec بمفاوضة IKE وESP، موقع-لموقع مقابل وصول عن بعد، وتصميم نفق مختبر بين شبكتين معزولتين بلا أسرار حقيقية.",
    summaryEn:
      "Tunnel, encryption, authentication concepts; IPsec with IKE negotiation and ESP; site-to-site vs remote access; designing a lab tunnel between two isolated networks with no real secrets.",
    duration: "85 دقيقة",
    source: "https://datatracker.ietf.org/doc/html/rfc7296",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح نفق VPN: تغليف وتشفير ومصادقة.",
      "تمييز IKE مفاوضة وESP نقلًا مشفرًا.",
      "اختيار موقع-لموقع مقابل وصول عن بعد.",
      "تصميم نفق مختبر بعناوين وسياسات ضيقة.",
      "تشخيص فشل نفق بمراحل مفاوضة.",
    ],
    objectivesEn: [
      "Explain VPN tunnel: encapsulation, encryption, authentication.",
      "Distinguish IKE negotiation from ESP encrypted transport.",
      "Choose site-to-site vs remote access.",
      "Design a lab tunnel with narrow addresses/policies.",
      "Diagnose tunnel failure by negotiation phases.",
    ],
    explanationAr: [
      "VPN نفق منطقي داخل شبكة غير موثوقة: حزمة داخلية تُغلف وتُشفر وتُصادق فتسافر كأنها على كابل خاص. الثقة من تشفير ومفاتيح لا من إخفاء عنوان.",
      "IPsec بروتوكول أنفاق قياسي: IKE يفاوض هوية ومفاتيح وخوارزميات، وESP يحمل بيانات مشفرة بمصادقة سلامة. فشل مرحلة مفاوضة يخبرك أين العطل: هوية، خوارزمية، أو سياسة عناوين.",
      "موقع-لموقع يربط شبكتي فرعين ببوابتين دائمتين؛ وصول عن بعد يربط فردًا متنقلًا. سياسة نفق ضيقة: شبكات محددة وخدمات محددة، لا كل شيء لكل شيء عبر نفق مشفر.",
    ],
    explanationEn: [
      "A VPN is a logical tunnel inside an untrusted network: an inner packet is encapsulated, encrypted, authenticated, traveling as if on a private cable. Trust comes from encryption/keys, not hidden addresses.",
      "IPsec is the standard tunnel protocol: IKE negotiates identity, keys, algorithms; ESP carries encrypted data with integrity authentication. Negotiation-phase failure tells where the fault is: identity, algorithm, or address policy.",
      "Site-to-site links two branch networks via permanent gateways; remote access links a roaming individual. Narrow tunnel policy: defined networks and services, not everything-to-everything through an encrypted tunnel.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — خريطة نفق مختبر",
          en: "Start here: easy example—lab tunnel map",
        },
        paragraphs: {
          ar: [
            "ارسم شبكتي مختبر معزولتين وبوابتيهما وشبكاتهما الداخلية قبل أي إعداد؛ النفق يربط عناوين محددة لا عوالم مجهولة.",
            "أسرار مختبر مولدة للتعلم فقط ولا تُعاد لاستعمال حقيقي أبدًا.",
          ],
          en: [
            "Draw two isolated lab networks, their gateways, and inner subnets before any configuration; a tunnel links defined addresses, not unknown worlds.",
            "Lab secrets are generated for learning only, never reused for real use.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'SiteA LAN 10.10.10.0/24 gw-A\\nSiteB LAN 10.10.20.0/24 gw-B\\nTunnel policy: A-LAN <-> B-LAN only, ESP encrypted\\nNo other networks through tunnel\\n'",
          explanation: {
            ar: "(1) شبكة موقع أ وبوابته. (2) شبكة موقع ب وبوابته. (3) سياسة نفق بين الشبكتين فقط مشفرة ESP. (4) لا شبكات أخرى عبر النفق.",
            en: "(1) Site A network/gateway. (2) Site B network/gateway. (3) Tunnel policy between the two subnets only, ESP encrypted. (4) No other networks through tunnel.",
          },
          expectedOutput:
            "SiteA LAN 10.10.10.0/24 gw-A\nSiteB LAN 10.10.20.0/24 gw-B\nTunnel policy: A-LAN <-> B-LAN only, ESP encrypted\nNo other networks through tunnel",
        },
        table: {
          title: {
            ar: "قرار: نوع VPN لكل حاجة",
            en: "Decision: VPN type per need",
          },
          headers: {
            ar: ["الحاجة", "النوع", "السبب"],
            en: ["Need", "Type", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "فرعان دائمان",
                "موقع-لموقع IPsec",
                "بوابتان وسياسة شبكات",
              ],
              cellsEn: [
                "Two permanent branches",
                "Site-to-site IPsec",
                "Gateways and subnet policy",
              ],
            },
            {
              cellsAr: ["موظف متنقل", "وصول عن بعد", "هوية فرد وMFA"],
              cellsEn: [
                "Roaming employee",
                "Remote access",
                "Individual identity and MFA",
              ],
            },
            {
              cellsAr: ["تطبيق واحد خارجي", "ZTNA لاحقًا", "وصول تطبيق لا شبكة"],
              cellsEn: [
                "One external app",
                "ZTNA later",
                "App access, not network",
              ],
            },
            {
              cellsAr: [
                "مختبر تعلم",
                "نفق معزول بأسرار مولدة",
                "بلا بيانات حقيقية",
              ],
              cellsEn: [
                "Learning lab",
                "Isolated tunnel, generated secrets",
                "No real data",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أسرار",
            en: "Secrets warning",
          },
          body: {
            ar: "مفاتيح وأسرار VPN أصول حساسة: توليد قوي وحفظ محمي وتدوير، ولا أسرار حقيقية في تمارين.",
            en: "VPN keys/secrets are sensitive assets: strong generation, protected storage, rotation; no real secrets in exercises.",
          },
        },
      },
      {
        title: {
          ar: "IKE يفاوض وESP يحمل",
          en: "IKE negotiates, ESP carries",
        },
        paragraphs: {
          ar: [
            "مفاوضة IKE تثبت هوية البوابتين بشهادات أو سر مشترك قوي، وتتفق خوارزميات ومفاتيح جلسة. بعدها ESP يشفر كل حزمة داخلية ويحمي سلامتها من عبث.",
            "شهادات أقوى إدارة من سر مشترك واحد يتسرب فيسقط النفق كله؛ اختر بحسب حجم وقدرة إدارة مفاتيح.",
          ],
          en: [
            "IKE negotiation proves gateway identities via certificates or strong shared secret, agreeing algorithms/session keys. Then ESP encrypts each inner packet and protects integrity from tampering.",
            "Certificates manage stronger than one shared secret whose leak fells the whole tunnel; choose by scale/key-management ability.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'IKE: identity + algorithms + session keys\\nESP: encrypted inner packets + integrity\\nPolicy: 10.10.10.0/24 <-> 10.10.20.0/24 only\\n'",
          explanation: {
            ar: "(1) IKE هوية وخوارزميات ومفاتيح جلسة. (2) ESP حزم داخلية مشفرة بسلامة. (3) سياسة عناوين ضيقة بين شبكتي مختبر.",
            en: "(1) IKE identity/algorithms/session keys. (2) ESP encrypted inner packets with integrity. (3) Narrow address policy between lab subnets.",
          },
          expectedOutput:
            "IKE: identity + algorithms + session keys\nESP: encrypted inner packets + integrity\nPolicy: 10.10.10.0/24 <-> 10.10.20.0/24 only",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خوارزميات حديثة فقط",
            en: "Tip: modern algorithms only",
          },
          body: {
            ar: "عطّل خوارزميات ضعيفة قديمة في مفاوضة IKE؛ توافق واسع ثمنه أمن منخفض.",
            en: "Disable weak legacy algorithms in IKE negotiation; wide compatibility costs low security.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص فشل نفق بالمراحل",
          en: "Diagnosing tunnel failure by phases",
        },
        paragraphs: {
          ar: [
            "لا مفاوضة؟ وصول بوابات ومنافذ IKE/NAT-T. هوية فاشلة؟ شهادة/سر ووقت نظام. مفاوضة بلا بيانات؟ سياسة عناوين أو توجيه أو جدار ESP. المرحلة تختصر البحث.",
            "سجلات بوابتي النفق معًا بتوقيت متزامن؛ سجل واحد نصف قصة.",
          ],
          en: [
            "No negotiation? Gateway reachability and IKE/NAT-T ports. Identity failing? Certificate/secret and system time. Negotiated but no data? Address policy, routing, or ESP firewall. Phase shortens search.",
            "Both tunnel gateways' logs together with synced time; one log is half a story.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نفق مشفر لا يعني موثوقًا",
            en: "Note: encrypted tunnel is not trusted",
          },
          body: {
            ar: "فرع مخترق عبر نفق شرعي يصل داخلك؛ جدار وتجزئة بعد النفق أيضًا.",
            en: "A compromised branch over a legitimate tunnel reaches inside; firewall/segmentation after tunnel too.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة نفق كل شيء لكل شيء",
          en: "Mistake: everything-to-everything tunnel policy",
        },
        body: {
          ar: "نفق مشفر واسع طريق جانبي واسع؛ ضيّق شبكات وخدمات.",
          en: "Wide encrypted tunnel is a wide lateral road; narrow subnets/services.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر مشترك ضعيف أو معاد",
          en: "Mistake: weak or reused shared secret",
        },
        body: {
          ar: "تسريبه يسقط هوية بوابة؛ شهادات أو سر طويل فريد محمي.",
          en: "Leak fells gateway identity; certificates or long unique protected secret.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ثقة كاملة بعد النفق",
          en: "Mistake: full trust after tunnel",
        },
        body: {
          ar: "فرع مخترق يعبر شرعيًا؛ تجزئة وجدار داخل النفق.",
          en: "Compromised branch crosses legitimately; segmentation/firewall inside tunnel.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة نفقين",
          en: "Exercise: two-tunnel map",
        },
        prompt: {
          ar: "صمم نفق موقعين بعناوين وسياسة ضيقة وخوارزميات حديثة وبلا أسرار حقيقية.",
          en: "Design a two-site tunnel with addresses, narrow policy, modern algorithms, no real secrets.",
        },
        requirements: {
          ar: ["شبكتان فقط عبر النفق."],
          en: ["Only two subnets through tunnel."],
        },
        hint: {
          ar: "ارسم قبل إعداد.",
          en: "Draw before configuring.",
        },
        solution: {
          language: "bash",
          code: "printf 'A 10.10.10.0/24 <-> B 10.10.20.0/24\\nIKE cert identity, ESP encrypt+integrity\\nelse DENY\\n'",
          explanation: {
            ar: "خريطة تقود إعدادًا.",
            en: "Map drives configuration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص مرحلة",
          en: "Exercise: phase diagnosis",
        },
        prompt: {
          ar: "لثلاثة أعطال نفق حدد مرحلة IKE/هوية/سياسة وفحصًا أول.",
          en: "For three tunnel faults name IKE/identity/policy phase and first check.",
        },
        requirements: {
          ar: ["مرحلة وفحص لكل عطل."],
          en: ["Phase and check per fault."],
        },
        hint: {
          ar: "لا مفاوضة، هوية، بلا بيانات.",
          en: "No negotiation, identity, no data.",
        },
        solution: {
          language: "bash",
          code: "printf 'no-negotiation -> reachability/ports\\nidentity-fail -> cert/secret/time\\nno-data -> policy/routing/firewall\\n'",
          explanation: {
            ar: "مرحلة تختصر بحثًا.",
            en: "Phase shortens search.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VPN تغليف وتشفير ومصادقة لا إخفاء فقط.",
      "IKE يفاوض هوية ومفاتيح؛ ESP يحمل مشفرًا.",
      "سياسة نفق ضيقة شبكات وخدمات محددة.",
      "شهادات أمتن إدارة من سر واحد.",
      "جدار وتجزئة بعد النفق أيضًا.",
    ],
    takeawaysEn: [
      "VPN is encapsulation/encryption/authentication, not mere hiding.",
      "IKE negotiates identity/keys; ESP carries encrypted.",
      "Narrow tunnel policy: defined subnets/services.",
      "Certificates manage sturdier than one secret.",
      "Firewall/segmentation after the tunnel too.",
    ],
    glossary: [
      {
        term: "VPN",
        definition: {
          ar: "نفق منطقي مشفر داخل شبكة غير موثوقة.",
          en: "Encrypted logical tunnel inside untrusted network.",
        },
      },
      {
        term: "IPsec",
        definition: {
          ar: "بروتوكول أنفاق قياسي بمفاوضة وحمل مشفر.",
          en: "Standard tunnel protocol with negotiation/encrypted payload.",
        },
      },
      {
        term: "IKE",
        definition: {
          ar: "مفاوضة هوية وخوارزميات ومفاتيح جلسة.",
          en: "Negotiation of identity, algorithms, session keys.",
        },
      },
      {
        term: "ESP",
        definition: {
          ar: "حمل IPsec المشفر مع سلامة بيانات.",
          en: "IPsec encrypted payload with data integrity.",
        },
      },
      {
        term: "موقع-لموقع (Site-to-Site)",
        definition: {
          ar: "نفق دائم بين شبكتي فرعين ببوابتين.",
          en: "Permanent tunnel between branch networks via gateways.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "printf 'SiteA LAN 10.10.10.0/24 gw-A\\nSiteB LAN 10.10.20.0/24 gw-B\\nTunnel policy: A-LAN <-> B-LAN only, ESP encrypted\\nNo other networks through tunnel\\n'",
    quiz: [
      {
        questionAr: "IKE نجح ولا بيانات تعبر. أين تبحث؟",
        questionEn: "IKE succeeded, no data crosses. Where look?",
        optionsAr: [
          "سياسة عناوين أو توجيه أو جدار ESP",
          "كلمة Wi-Fi",
          "SSID",
          "طابعة",
        ],
        optionsEn: [
          "Address policy, routing, or ESP firewall",
          "Wi-Fi password",
          "SSID",
          "Printer",
        ],
        answer: 0,
        explanationAr: "المفاوضة سليمة؛ الحمل أو طريقه عالق.",
        explanationEn: "Negotiation is fine; payload or its path is stuck.",
      },
      {
        questionAr: "سياسة نفق any-any مشفرة آمنة؟",
        questionEn: "Encrypted any-any tunnel policy safe?",
        optionsAr: [
          "نعم بالتشفير",
          "لا؛ طريق جانبي واسع رغم التشفير",
          "نعم ليلًا",
          "نعم للفروع",
        ],
        optionsEn: [
          "Yes by encryption",
          "No; wide lateral road despite encryption",
          "Yes at night",
          "Yes for branches",
        ],
        answer: 1,
        explanationAr: "التشفير يحمي عبورًا لا يبرر اتساعه.",
        explanationEn: "Encryption protects crossing, never justifies width.",
      },
      {
        questionAr: "ESP وظيفته؟",
        questionEn: "ESP function?",
        optionsAr: [
          "مفاوضة هوية فقط",
          "توزيع DHCP",
          "حمل حزم داخلية مشفرة مع سلامة",
          "ترجمة DNS",
        ],
        optionsEn: [
          "Identity negotiation only",
          "DHCP distribution",
          "Carry encrypted inner packets with integrity",
          "DNS translation",
        ],
        answer: 2,
        explanationAr: "IKE يفاوض وESP يحمل.",
        explanationEn: "IKE negotiates, ESP carries.",
      },
      {
        questionAr: "سر مشترك واحد لكل الأنفاق خطر لأن؟",
        questionEn: "One shared secret for all tunnels is dangerous because?",
        optionsAr: [
          "بطيء",
          "طويل",
          "مشفر",
          "تسريبه يسقط هوية كل بوابة دفعة واحدة",
        ],
        optionsEn: [
          "Slow",
          "Long",
          "Encrypted",
          "Leak fells every gateway identity at once",
        ],
        answer: 3,
        explanationAr: "فريد لكل نفق أو شهادات.",
        explanationEn: "Unique per tunnel or certificates.",
      },
    ],
  },
  {
    slug: "remote-access-wireguard-openvpn-ztna",
    titleAr: "الوصول عن بعد الآمن: WireGuard وOpenVPN وZTNA وMFA",
    titleEn: "Secure remote access: WireGuard, OpenVPN, ZTNA, and MFA",
    summaryAr:
      "وصول فرد متنقل بهوية وMFA وجهاز موثوق، WireGuard بمفاتيح بسيطة وOpenVPN بمرونة، نفق مقسم مقابل كامل، وZTNA وصول تطبيق لا شبكة — تصميم دفاعي ومختبر.",
    summaryEn:
      "Roaming individual access with identity, MFA, trusted device; WireGuard simple keys and OpenVPN flexibility; split vs full tunnel; ZTNA app access not network—defensive design and lab.",
    duration: "85 دقيقة",
    source: "https://www.wireguard.com/",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تصميم وصول عن بعد بهوية وMFA وجهاز.",
      "مقارنة WireGuard وOpenVPN بوعي مقايضة.",
      "اختيار نفق مقسم مقابل كامل بسياسة.",
      "شرح ZTNA وصول تطبيق بدل شبكة كاملة.",
      "إلغاء وصول راحل وجهاز مفقود فورًا.",
    ],
    objectivesEn: [
      "Design remote access with identity, MFA, device.",
      "Compare WireGuard and OpenVPN with trade-off awareness.",
      "Choose split vs full tunnel by policy.",
      "Explain ZTNA app access instead of whole network.",
      "Revoke leaver/lost-device access immediately.",
    ],
    explanationAr: [
      "وصول عن بعد باب من الإنترنت لداخلك؛ هويته يجب أن تكون أقوى من كلمة مرور: MFA عامل ثانٍ، شهادة جهاز، ووضعية جهاز محدث. باب بلا MFA دعوة تخمين وتصيد.",
      "WireGuard بروتوكول حديث بسيط بمفاتيح عامة/خاصة لكل نظير وأداء عالٍ؛ OpenVPN أقدم مرن ب TLS وخيارات واسعة. البساطة أمن قابل تدقيق، والمرونة توافق أوسع.",
      "نفق كامل يمرر كل حركة الفرد عبر شركتك فحصًا وكلفة؛ مقسم يمرر عملًا فقط وإنترنت مباشرة. ZTNA يذهب أبعد: وصول لتطبيق واحد بهوية ووضعية، لا شبكة كاملة أبدًا.",
    ],
    explanationEn: [
      "Remote access is a door from internet to inside; its identity must beat a password: MFA second factor, device certificate, patched device posture. A door without MFA invites guessing and phishing.",
      "WireGuard is a modern simple protocol with public/private keys per peer and high performance; OpenVPN is older, flexible, TLS-based with wide options. Simplicity is auditable security; flexibility is wider compatibility.",
      "Full tunnel passes all individual traffic through your company for inspection at cost; split passes work only, internet direct. ZTNA goes further: access to one app by identity/posture, never whole network.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — مفاتيح WireGuard مختبر",
          en: "Start here: easy example—lab WireGuard keys",
        },
        paragraphs: {
          ar: [
            "في مختبرك ولّد زوج مفاتيح تعلميًا واعرض العام فقط؛ الخاص لا يغادر جهازه ولا يُلصق في تقارير أو محادثات.",
            "مفتاح عام يُشارك، خاص يُحمى ككلمة مرور رئيسية.",
          ],
          en: [
            "In your lab generate a learning key pair and show only the public key; the private never leaves its device nor gets pasted into reports/chats.",
            "Public key is shared; private is guarded like a master password.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "wg genkey | tee lab-private.key | wg pubkey > lab-public.key\ncat lab-public.key",
          explanation: {
            ar: "(1) توليد مفتاح خاص معملي وحفظه محليًا وتمريره لاشتقاق عام. (2) عرض العام فقط للمشاركة مع نظير مختبر. الخاص لا يُعرض.",
            en: "(1) Generate lab private key, save locally, pipe to derive public. (2) Show public only to share with lab peer. Private is never displayed.",
          },
          expectedOutput: "xTIBA5rboUvnH4htodjb6e697QjLERt1NAB4mZqp8Dg=",
        },
        table: {
          title: {
            ar: "قرار: نفق كامل أم مقسم أم ZTNA؟",
            en: "Decision: full, split, or ZTNA?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "المقايضة"],
            en: ["Case", "Choice", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "عمل حساس من مقهى",
                "نفق كامل + MFA",
                "فحص كامل وكلفة أداء",
              ],
              cellsEn: [
                "Sensitive work from café",
                "Full tunnel + MFA",
                "Full inspection, performance cost",
              ],
            },
            {
              cellsAr: [
                "عمل عام وإنترنت شخصي",
                "نفق مقسم مضبوط",
                "أداء وفحص عمل فقط",
              ],
              cellsEn: [
                "General work, personal internet",
                "Controlled split tunnel",
                "Performance, work-only inspection",
              ],
            },
            {
              cellsAr: [
                "تطبيق واحد لمقاول",
                "ZTNA تطبيق واحد",
                "لا شبكة كاملة أبدًا",
              ],
              cellsEn: [
                "One app for contractor",
                "ZTNA single app",
                "Never whole network",
              ],
            },
            {
              cellsAr: [
                "جهاز مفقود",
                "إلغاء شهادة ومفتاح فورًا",
                "باب يغلق قبل استغلال",
              ],
              cellsEn: [
                "Lost device",
                "Revoke cert/key immediately",
                "Door closes before abuse",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه مفاتيح خاصة",
            en: "Private key warning",
          },
          body: {
            ar: "مفتاح خاص لا يُرسل ولا يُلصق ولا يُحفظ في كود؛ تسريبه هوية جهاز كاملة.",
            en: "Private keys are never sent, pasted, or stored in code; leak is full device identity.",
          },
        },
      },
      {
        title: {
          ar: "هوية وجهاز ووضعية",
          en: "Identity, device, posture",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسئلة قبل فتح باب عن بعد: من أنت MFA؟ أي جهاز شهادة؟ هل هو محدث ومشفر قرص؟ نقص واحد يخفض وصولًا أو يرفضه لعزل إصلاح.",
            "مقاول لتطبيق واحد لا يحتاج شبكة شركة؛ أقل امتياز وصول يقلل انفجار أي سرقة جلسة.",
          ],
          en: [
            "Three questions before opening remote door: who are you (MFA)? Which device (certificate)? Patched and disk-encrypted? Missing one lowers access or rejects to remediation quarantine.",
            "A one-app contractor needs no company network; least-privilege access shrinks any session-theft blast.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "printf 'user: MFA verified\\ndevice: cert valid, disk encrypted, patched\\naccess: app=payroll only (ZTNA), expires 8h\\n'",
          explanation: {
            ar: "(1) مستخدم تحقق MFA. (2) جهاز بشهادة وتشفير وتحديث. (3) وصول تطبيق رواتب فقط منتهي بثماني ساعات. أقل امتياز مؤقت.",
            en: "(1) User MFA-verified. (2) Device certificated, encrypted, patched. (3) Payroll-app-only access expiring in eight hours. Temporary least privilege.",
          },
          expectedOutput:
            "user: MFA verified\ndevice: cert valid, disk encrypted, patched\naccess: app=payroll only (ZTNA), expires 8h",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: انتهاء جلسة قصير",
            en: "Tip: short session expiry",
          },
          body: {
            ar: "وصول عن بعد ينتهي بساعات ويُجدد بهوية؛ جلسة أبدية سرقة أبدية.",
            en: "Remote access expires in hours, renewed by identity; eternal session is eternal theft.",
          },
        },
      },
      {
        title: {
          ar: "إلغاء فوري عند رحيل أو فقدان",
          en: "Instant revocation on leaving or loss",
        },
        paragraphs: {
          ar: [
            "عملية رحيل موظف تلغي حسابًا وشهادة جهاز ومفاتيح VPN وZTNA في قائمة واحدة مجربة؛ جهاز مفقود يعامل كاختراق محتمل حتى إثبات عكس.",
            "اختبر إلغاء بحساب مختبر دوريًا؛ باب لا يُغلق عند الحاجة ليس بابًا آمنًا.",
          ],
          en: [
            "Leaver process revokes account, device certificate, VPN/ZTNA keys in one tested checklist; a lost device is treated as possible compromise until proven otherwise.",
            "Test revocation with a lab account periodically; a door that will not close when needed is not a safe door.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: VPN لا يصلح هوية ضعيفة",
            en: "Note: VPN does not fix weak identity",
          },
          body: {
            ar: "نفق قوي بهوية مسروقة طريق سريع لمهاجم؛ MFA وجهاز ووضعية أولًا.",
            en: "Strong tunnel with stolen identity is an attacker expressway; MFA/device/posture first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: VPN بكلمة مرور فقط",
          en: "Mistake: password-only VPN",
        },
        body: {
          ar: "تصيد واحد يفتح شبكة؛ MFA وشهادة جهاز واجبان.",
          en: "One phish opens network; MFA and device certificate required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقاول بشبكة كاملة",
          en: "Mistake: contractor with whole network",
        },
        body: {
          ar: "تطبيق واحد يكفيه ZTNA؛ شبكة كاملة انفجار واسع.",
          en: "One app needs ZTNA; whole network is wide blast.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مفتاح خاص في محادثة أو كود",
          en: "Mistake: private key in chat or code",
        },
        body: {
          ar: "تسريب هوية جهاز كاملة؛ خاص لا يغادر جهازه.",
          en: "Full device identity leak; private never leaves device.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة وصول عن بعد",
          en: "Exercise: remote-access policy",
        },
        prompt: {
          ar: "اكتب سياسة موظف ومقاول وجهاز مفقود بهوية وMFA وانتهاء وإلغاء.",
          en: "Write staff/contractor/lost-device policy with identity, MFA, expiry, revocation.",
        },
        requirements: {
          ar: ["أقل امتياز لكل فئة."],
          en: ["Least privilege per category."],
        },
        hint: {
          ar: "ابدأ بمقاول تطبيق واحد.",
          en: "Start with one-app contractor.",
        },
        solution: {
          language: "bash",
          code: "printf 'staff: MFA+cert full/split by risk\\ncontractor: ZTNA one app 8h\\nlost: revoke cert+key now\\n'",
          explanation: {
            ar: "سياسة أبواب لا شعارات.",
            en: "Door policy, not slogans.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مفاتيح مختبر آمنة",
          en: "Exercise: safe lab keys",
        },
        prompt: {
          ar: "ولّد زوج WireGuard معمليًا وشارك العام فقط ووثّق حماية الخاص.",
          en: "Generate lab WireGuard pair, share public only, document private protection.",
        },
        requirements: {
          ar: ["عام فقط في التقرير."],
          en: ["Public only in report."],
        },
        hint: {
          ar: "خاص لا يُعرض أبدًا.",
          en: "Private never displayed.",
        },
        solution: {
          language: "bash",
          code: "wg genkey | tee lab-private.key | wg pubkey",
          explanation: {
            ar: "عام يشارك وخاص يحمى.",
            en: "Public shared, private guarded.",
          },
        },
      },
    ],
    takeawaysAr: [
      "باب عن بعد بهوية MFA وجهاز ووضعية.",
      "WireGuard بساطة مفاتيح؛ OpenVPN مرونة TLS.",
      "نفق كامل فحص وكلفة؛ مقسم أداء وسياسة.",
      "ZTNA تطبيق واحد لا شبكة كاملة.",
      "إلغاء فوري عند رحيل أو فقدان مجرب.",
    ],
    takeawaysEn: [
      "Remote door by MFA identity, device, posture.",
      "WireGuard key simplicity; OpenVPN TLS flexibility.",
      "Full tunnel inspection/cost; split performance/policy.",
      "ZTNA one app, never whole network.",
      "Instant tested revocation on leaving/loss.",
    ],
    glossary: [
      {
        term: "WireGuard",
        definition: {
          ar: "بروتوكول VPN حديث بسيط بمفاتيح نظير.",
          en: "Modern simple VPN protocol with peer keys.",
        },
      },
      {
        term: "OpenVPN",
        definition: {
          ar: "VPN مرن قائم على TLS بخيارات واسعة.",
          en: "Flexible TLS-based VPN with wide options.",
        },
      },
      {
        term: "ZTNA",
        definition: {
          ar: "وصول ثقة معدومة لتطبيق محدد بهوية ووضعية.",
          en: "Zero-trust access to a defined app by identity/posture.",
        },
      },
      {
        term: "MFA",
        definition: {
          ar: "مصادقة متعددة العوامل فوق كلمة مرور.",
          en: "Multi-factor authentication beyond password.",
        },
      },
      {
        term: "نفق مقسم (Split Tunnel)",
        definition: {
          ar: "عمل عبر VPN وإنترنت مباشرة بسياسة.",
          en: "Work via VPN, internet direct, by policy.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "wg genkey | tee lab-private.key | wg pubkey > lab-public.key\ncat lab-public.key",
    quiz: [
      {
        questionAr: "VPN موظف بكلمة مرور مسروقة بلا MFA. الخطر؟",
        questionEn: "Employee VPN with stolen password, no MFA. Danger?",
        optionsAr: [
          "مهاجم يدخل كباب شرعي لشبكة داخلية",
          "لا خطر بنفق مشفر",
          "بطء فقط",
          "DNS فقط",
        ],
        optionsEn: [
          "Attacker enters as legitimate door to internal network",
          "No danger, encrypted tunnel",
          "Only slowness",
          "DNS only",
        ],
        answer: 0,
        explanationAr: "نفق قوي بهوية ضعيفة طريق مهاجم.",
        explanationEn: "Strong tunnel, weak identity: attacker road.",
      },
      {
        questionAr: "مقاول يحتاج تطبيقًا واحدًا. أفضل وصول؟",
        questionEn: "Contractor needs one app. Best access?",
        optionsAr: [
          "VPN شبكة كاملة دائم",
          "ZTNA لتطبيق واحد بهوية وانتهاء قصير",
          "حساب مدير",
          "كلمة Wi-Fi",
        ],
        optionsEn: [
          "Permanent full-network VPN",
          "ZTNA to one app with identity and short expiry",
          "Admin account",
          "Wi-Fi password",
        ],
        answer: 1,
        explanationAr: "أقل امتياز وصول يقلل انفجارًا.",
        explanationEn: "Least-privilege access shrinks blast.",
      },
      {
        questionAr: "مفتاح WireGuard الخاص يُشارك مع؟",
        questionEn: "WireGuard private key is shared with?",
        optionsAr: [
          "كل نظير",
          "مدير شبكة بمحادثة",
          "لا أحد؛ العام فقط يشارك",
          "مستودع كود",
        ],
        optionsEn: [
          "Every peer",
          "Network admin by chat",
          "No one; only public is shared",
          "Code repository",
        ],
        answer: 2,
        explanationAr: "خاص هوية جهاز كاملة.",
        explanationEn: "Private is full device identity.",
      },
      {
        questionAr: "جهاز موظف مفقود. أول إجراء وصول؟",
        questionEn: "Employee device lost. First access action?",
        optionsAr: [
          "انتظار أسبوع",
          "تغيير SSID",
          "تجاهل",
          "إلغاء شهادة ومفاتيح وجلسات فورًا",
        ],
        optionsEn: [
          "Wait a week",
          "Change SSID",
          "Ignore",
          "Revoke certificate, keys, sessions immediately",
        ],
        answer: 3,
        explanationAr: "باب يغلق قبل استغلال.",
        explanationEn: "Door closes before abuse.",
      },
    ],
  },
];
