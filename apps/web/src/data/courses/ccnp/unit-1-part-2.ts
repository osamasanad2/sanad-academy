import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "ccnp-switchport-security-dhcp-dai",
    titleAr:
      "أمن منافذ التبديل (Switchport Security): تجسس DHCP وفحص ARP الديناميكي",
    titleEn: "Switchport security: DHCP snooping and dynamic ARP inspection",
    summaryAr:
      "أخطر هجمات الشبكة المحلية بسيطة: خادم DHCP مزيف يوزع بوابات خبيثة، وتسميم ARP يعيد توجيه الحركة عبر مهاجم، وفيضان MAC يحول المبدّل إلى موزع. ندرس أمن المنافذ (Port Security) وتجسس DHCP (DHCP Snooping) بمنافذه الموثوقة وقاعدة ربطه، وفحص ARP الديناميكي (DAI)، وحماية مصدر IP (IP Source Guard)، مع مختبر Packet Tracer يزرع خادمًا مزيفًا ويراقب رفضه.",
    summaryEn:
      "The most dangerous LAN attacks are simple: a rogue DHCP server handing out malicious gateways, ARP poisoning redirecting traffic through an attacker, and MAC flooding turning a switch into a hub. We study port security, DHCP snooping with trusted ports and its binding database, dynamic ARP inspection (DAI), and IP source guard, with a Packet Tracer lab planting a rogue server and watching it rejected.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc826",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
    ],
    objectivesAr: [
      "شرح هجمات DHCP المزيف وتسميم ARP وفيضان MAC وآثارها.",
      "تهيئة تجسس DHCP بمنافذ موثوقة وغير موثوقة وقاعدة ربط (Binding Database).",
      "تفعيل فحص ARP الديناميكي معتمدًا على قاعدة ربط DHCP.",
      "تطبيق أمن المنافذ بحد MACs ووضع انتهاك (Violation Mode) مدروس.",
      "زرع خادم DHCP مزيف في Packet Tracer وإثبات رفض عروضه.",
    ],
    objectivesEn: [
      "Explain rogue DHCP, ARP poisoning, and MAC flooding attacks and their impact.",
      "Configure DHCP snooping with trusted/untrusted ports and a binding database.",
      "Enable dynamic ARP inspection relying on the DHCP binding database.",
      "Apply port security with MAC limits and a deliberate violation mode.",
      "Plant a rogue DHCP server in Packet Tracer and prove its offers are rejected.",
    ],
    explanationAr: [
      "الشبكة المحلية بُنيت على ثقة: أي جهاز يرد على طلب DHCP يُصدَّق، وأي رد ARP يُحفظ، وأي MAC جديد يُتعلم. المهاجم داخل المبنى يستغل الثقة نفسها: خادم DHCP مزيف أسرع ردًا يوزع بوابة وخادم DNS خبيثين فيمرر الحركة كلها عبره، وتسميم ARP (ARP Poisoning) يربط عنوان البوابة بـMAC المهاجم، وفيضان MAC يملأ جدول المبدّل فيفيض الحركة إلى كل المنافذ.",
      "تجسس DHCP (DHCP Snooping) يقلب الثقة: منافذ موثوقة (Trusted) نحو خوادم DHCP الشرعية وروابط المبدّلات فقط، وكل منفذ مستخدم غير موثوق (Untrusted) تُرفض منه رسائل الخادم (Offer/ACK) وتُبنى منه قاعدة ربط (Binding) تربط MAC بـIP بالمنفذ بـVLAN من المعاملات الشرعية. هذه القاعدة تصبح مرجع حقيقة لبقية الحمايات.",
      "فحص ARP الديناميكي (Dynamic ARP Inspection) يقارن كل رد ARP بقاعدة الربط ويسقط المزيف، وحماية مصدر IP (IP Source Guard) تسقط حزمًا بعنوان مصدر لا يطابق ربط المنفذ، وأمن المنافذ (Port Security) يحد عدد MACs لكل منفذ ويعاقب الانتهاك. طبقات صغيرة متكاملة عند الحافة أرخص من تحقيق اختراق كامل لاحقًا.",
    ],
    explanationEn: [
      "The LAN was built on trust: any device answering a DHCP request is believed, any ARP reply is cached, any new MAC is learned. An attacker inside the building exploits that same trust: a faster rogue DHCP server hands out malicious gateway and DNS so all traffic passes through it, ARP poisoning binds the gateway address to the attacker's MAC, and MAC flooding fills the switch table so traffic floods to every port.",
      "DHCP snooping inverts trust: trusted ports only toward legitimate DHCP servers and switch links, and every user port untrusted—server messages (Offer/ACK) from it are rejected, and a binding database is built from legitimate transactions tying MAC to IP to port to VLAN. That database becomes the truth reference for the other protections.",
      "Dynamic ARP inspection compares every ARP reply against the binding database and drops forgeries; IP source guard drops packets whose source address does not match the port binding; port security limits MACs per port and punishes violations. Small integrated layers at the edge are cheaper than a full breach investigation later.",
    ],
    sections: [
      {
        title: {
          ar: "ترتيب التفعيل الآمن (Safe Enablement Order)",
          en: "Safe enablement order",
        },
        paragraphs: {
          ar: [
            "فعّل تجسس DHCP أولًا على VLANs المستخدمين، وعلّم منافذ الصعود والخوادم موثوقة، واترك قاعدة الربط تُبنى من إيجارات حقيقية، ثم فعّل DAI وحماية المصدر. تفعيل DAI قبل امتلاء القاعدة يسقط ARP الشرعي للأجهزة ذات العناوين الثابتة ما لم تُدخل ربطات ثابتة (Static Bindings) للخوادم والطابعات.",
            "حدّد معدل رسائل DHCP على المنافذ غير الموثوقة (Rate Limit) ضد إغراق الطلبات، وراقب show ip dhcp snooping binding وshow ip arp inspection statistics بعد كل خطوة.",
          ],
          en: [
            "Enable DHCP snooping first on user VLANs, mark uplinks and server ports trusted, let the binding database fill from real leases, then enable DAI and source guard. Enabling DAI before the database fills drops legitimate ARP for statically addressed devices unless static bindings are entered for servers and printers.",
            "Rate-limit DHCP messages on untrusted ports against request flooding, and watch show ip dhcp snooping binding and show ip arp inspection statistics after each step.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "ip dhcp snooping\nip dhcp snooping vlan 10,20\ninterface GigabitEthernet0/1\n description UPLINK to DIST (trusted)\n ip dhcp snooping trust\ninterface range GigabitEthernet0/5-24\n ip dhcp snooping limit rate 15\nip arp inspection vlan 10,20\n! Verify\nshow ip dhcp snooping binding\nshow ip arp inspection statistics",
          explanation: {
            ar: "ثقة للصعود فقط، وحد معدل للمستخدمين، وفحص ARP فوق قاعدة الربط.",
            en: "Trust only for the uplink, rate limits for users, ARP inspection over the binding database.",
          },
          expectedOutput:
            "MacAddress          IpAddress        Lease  Type           VLAN  Interface\n00:1A:2B:3C:4D:5E   10.10.10.50      86400  dhcp-snooping  10    Gi0/5",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: خادم مزيف مرفوض (Packet Tracer Lab)",
          en: "Packet Tracer lab: rogue server rejected",
        },
        paragraphs: {
          ar: [
            "ابنِ مبدّلًا وخادم DHCP شرعيًا ومستخدمين وجهاز مهاجم يعمل خادم DHCP مزيفًا على منفذ مستخدم. دون حماية لاحظ من يفوز بالعرض، ثم فعّل تجسس DHCP بثقة للمنفذ الشرعي فقط وأعد الطلب وراقب رفض العروض المزيفة في السجلات وحصول المستخدمين على عناوين شرعية.",
            "أضف محاولة تسميم ARP من المهاجم بعد تفعيل DAI وراقب إسقاط الردود المزيفة، ثم وثّق قاعدة الربط وإحصاءات الفحص في تقريرك.",
          ],
          en: [
            "Build a switch, a legitimate DHCP server, users, and an attacker device running a rogue DHCP server on a user port. Without protection observe who wins the offer, then enable DHCP snooping trusting only the legitimate port, repeat the request, and watch rogue offers rejected in logs while users get legitimate addresses.",
            "Add an ARP poisoning attempt from the attacker after enabling DAI and watch forged replies dropped, then document the binding database and inspection statistics in your report.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "المنفذ الموثوق قرار أمني (Trusted Port)",
            en: "A trusted port is a security decision",
          },
          body: {
            ar: "كل منفذ موثوق باب مفتوح لرسائل خادم DHCP؛ علّم أقل عدد ممكن ووثّق سبب كل واحد.",
            en: "Every trusted port is an open door for DHCP server messages; mark as few as possible and document each one's reason.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "DAI قبل قاعدة الربط (DAI Too Early)",
          en: "DAI too early",
        },
        body: {
          ar: "تفعيل فحص ARP قبل بناء الربطات أو إدخال الثابتة يسقط أجهزة شرعية ويبدو عطلًا غامضًا.",
          en: "Enabling ARP inspection before bindings exist or static entries are added drops legitimate devices and looks like a mysterious fault.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ثقة على منافذ مستخدمين (Trusting User Ports)",
          en: "Trusting user ports",
        },
        body: {
          ar: "تعليم منفذ مستخدم موثوقًا لتجاوز مشكلة مؤقتة يفتح باب الخادم المزيف الذي بنيت الحماية لأجله.",
          en: "Marking a user port trusted to bypass a temporary problem opens the rogue-server door the protection was built for.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أمن منافذ بلا خطة انتهاك (No Violation Plan)",
          en: "No violation plan",
        },
        body: {
          ar: "وضع إغلاق (Shutdown) دون مراقبة وتنبيه يعني منافذ ميتة صامتة وشكاوى مستخدمين بلا سبب ظاهر.",
          en: "Shutdown mode without monitoring and alerting means silently dead ports and user complaints with no visible cause.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حماية قسم كامل (Protect a Department)",
          en: "Exercise 1: protect a whole department",
        },
        prompt: {
          ar: "صمّم حماية حافة لقسم 48 مستخدمًا وخادم ملفات ثابت العنوان وطابعات: تجسس DHCP وDAI وأمن منافذ وحدود معدل، وهيّئها في Packet Tracer.",
          en: "Design edge protection for a 48-user department with a statically addressed file server and printers: DHCP snooping, DAI, port security, and rate limits, configured in Packet Tracer.",
        },
        requirements: {
          ar: [
            "خريطة منافذ موثوقة وغير موثوقة مبررة",
            "ربطات ثابتة للأجهزة ثابتة العنوان",
            "اختبار خادم مزيف وتسميم ARP موثق",
          ],
          en: [
            "Justified trusted/untrusted port map",
            "Static bindings for statically addressed devices",
            "Documented rogue-server and ARP-poisoning tests",
          ],
        },
        hint: {
          ar: "الخوادم الثابتة تحتاج ربطًا ثابتًا قبل DAI.",
          en: "Static servers need static bindings before DAI.",
        },
        solution: {
          language: "ios",
          code: "ip dhcp snooping\nip dhcp snooping vlan 10\nip arp inspection vlan 10\narp access-list STATIC-SERVERS\n permit ip host 10.10.10.10 mac host 001a.2b3c.4d5e\nip arp inspection filter STATIC-SERVERS vlan 10 static",
          explanation: {
            ar: "حماية كاملة دون إسقاط الأجهزة ثابتة العنوان.",
            en: "Full protection without dropping statically addressed devices.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص مستخدمين ببوابة غريبة (Strange Gateway)",
          en: "Exercise 2: diagnose users with a strange gateway",
        },
        prompt: {
          ar: "مستخدمون جدد يحصلون على بوابة 192.168.99.1 بدل بوابة الشركة. شخّص واكتب الاحتواء والإصلاح الدائم.",
          en: "New users receive gateway 192.168.99.1 instead of the company gateway. Diagnose and write containment and permanent fix.",
        },
        requirements: {
          ar: [
            "تحديد مصدر العروض المزيفة بمنفذ المبدّل",
            "احتواء فوري دون قطع القسم كله",
            "حماية دائمة وتحقق بقاعدة الربط",
          ],
          en: [
            "Locate the rogue offer source by switch port",
            "Immediate containment without cutting the whole department",
            "Permanent protection verified via binding database",
          ],
        },
        hint: {
          ar: "قارن خادم DHCP في ipconfig بالمشروع، ثم تتبع MACه إلى منفذ.",
          en: "Compare the DHCP server in ipconfig with the legitimate one, then trace its MAC to a port.",
        },
        solution: {
          language: "text",
          code: "1) ipconfig /all -> rogue server IP/MAC\n2) show mac address-table address <rogue-mac> -> port Gi0/17\n3) Shutdown Gi0/17, renew leases, enable DHCP snooping + DAI\n4) Verify bindings show only legitimate server transactions",
          explanation: {
            ar: "الاحتواء بمنفذ واحد والحماية الدائمة بالتجسس والفحص.",
            en: "Contain by one port; permanent protection via snooping and inspection.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثقة الشبكة المحلية هي الثغرة، والحمايات عند الحافة تقلبها تحققًا.",
      "قاعدة ربط DHCP مرجع حقيقة DAI وحماية المصدر.",
      "المنافذ الموثوقة أقل عدد ممكن وموثقة الأسباب.",
      "ترتيب التفعيل يمنع إسقاط الشرعي أثناء بناء الحماية.",
    ],
    takeawaysEn: [
      "LAN trust is the vulnerability; edge protections invert it into verification.",
      "The DHCP binding database is the truth reference for DAI and source guard.",
      "Trusted ports: as few as possible, each documented.",
      "Enablement order prevents dropping legitimate traffic while building protection.",
    ],
    glossary: [
      {
        term: "تجسس DHCP (DHCP Snooping)",
        definition: {
          ar: "رفض رسائل خادم من منافذ غير موثوقة وبناء قاعدة ربط.",
          en: "Rejecting server messages from untrusted ports and building bindings.",
        },
      },
      {
        term: "فحص ARP الديناميكي (DAI)",
        definition: {
          ar: "مقارنة ردود ARP بقاعدة الربط وإسقاط المزيف.",
          en: "Comparing ARP replies to bindings and dropping forgeries.",
        },
      },
      {
        term: "تسميم ARP (ARP Poisoning)",
        definition: {
          ar: "ربط عنوان البوابة بـMAC المهاجم لاعتراض الحركة.",
          en: "Binding the gateway address to the attacker's MAC to intercept traffic.",
        },
      },
      {
        term: "قاعدة الربط (Binding Database)",
        definition: {
          ar: "سجل MAC/IP/منفذ/VLAN من معاملات DHCP الشرعية.",
          en: "MAC/IP/port/VLAN records from legitimate DHCP transactions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Edge protection order: DHCP snooping -> bindings -> DAI -> source guard\n! trust uplinks only; verify: show ip dhcp snooping binding",
    quiz: [
      {
        questionAr:
          "خادم DHCP مزيف على منفذ مستخدم بعد تفعيل التجسس: مصير عروضه؟",
        questionEn:
          "A rogue DHCP server on a user port after snooping is enabled: its offers are:",
        optionsAr: [
          "مرفوضة لأن المنفذ غير موثوق",
          "مقبولة للضيوف فقط",
          "مشفرة تلقائيًا",
          "مقبولة إن كانت أسرع",
        ],
        optionsEn: [
          "Rejected because the port is untrusted",
          "Accepted for guests only",
          "Automatically encrypted",
          "Accepted if faster",
        ],
        answer: 0,
        explanationAr: "رسائل الخادم لا تأتي إلا من منافذ موثوقة.",
        explanationEn: "Server messages only arrive from trusted ports.",
      },
      {
        questionAr: "فحص ARP الديناميكي يعتمد في قراره على:",
        questionEn: "Dynamic ARP inspection bases its decision on:",
        optionsAr: [
          "سرعة المنفذ",
          "قاعدة ربط DHCP snooping",
          "جدول التوجيه",
          "خادم DNS",
        ],
        optionsEn: [
          "Port speed",
          "The DHCP snooping binding database",
          "The routing table",
          "The DNS server",
        ],
        answer: 1,
        explanationAr: "الربط الشرعي مرجع كشف الرد المزيف.",
        explanationEn:
          "The legitimate binding is the reference exposing forged replies.",
      },
      {
        questionAr: "تفعيل DAI قبل إدخال ربطات الخوادم ثابتة العنوان يؤدي إلى:",
        questionEn:
          "Enabling DAI before entering static-server bindings leads to:",
        optionsAr: [
          "إلغاء الحاجة إلى تجسس",
          "حماية أقوى",
          "إسقاط ARP الشرعي لتلك الخوادم",
          "تسريع DHCP",
        ],
        optionsEn: [
          "No need for snooping",
          "Stronger protection",
          "Dropping those servers' legitimate ARP",
          "Faster DHCP",
        ],
        answer: 2,
        explanationAr: "لا ربط يعني لا إثبات شرعية عند الفحص.",
        explanationEn: "No binding means no proof of legitimacy at inspection.",
      },
      {
        questionAr: "فيضان MAC يهدد المبدّل لأنه:",
        questionEn: "MAC flooding threatens the switch because:",
        optionsAr: [
          "يشفر الجدول",
          "يوقف DHCP",
          "يزيد الأولوية",
          "يملأ جدول العناوين فيفيض الحركة لكل المنافذ",
        ],
        optionsEn: [
          "It encrypts the table",
          "It stops DHCP",
          "It raises priority",
          "It fills the address table so traffic floods to all ports",
        ],
        answer: 3,
        explanationAr: "مبدّل بلا جدول يعمل موزعًا يسرّب الحركة.",
        explanationEn:
          "A switch without its table acts as a hub leaking traffic.",
      },
    ],
  },
  {
    slug: "ccnp-8021x-nac",
    titleAr: "التحكم في الوصول للشبكة (NAC) وبروتوكول 802.1X: هوية قبل اتصال",
    titleEn:
      "Network access control (NAC) and 802.1X: identity before connectivity",
    summaryAr:
      "منفذ حائط حي في أي مكتب يعني شبكة مفتوحة لأي جهاز يوصله. ندرس مصادقة 802.1X بأطرافها الثلاثة (طالب ومصدّق وخادم RADIUS)، وشهادات EAP-TLS مقابل كلمات المرور، وVLANs ديناميكية بحسب الهوية، وضيوف وأجهزة بلا طالب (MAB) ومخاطرها، ووضع الفشل المفتوح والمغلق، مع مختبر Packet Tracer يصادق مستخدمًا ويعزل غريبًا.",
    summaryEn:
      "A live wall port in any office means an open network for any device plugged in. We study 802.1X authentication with its three parties (supplicant, authenticator, RADIUS server), EAP-TLS certificates versus passwords, dynamic VLANs by identity, guests and supplicant-less devices (MAB) and their risks, and fail-open versus fail-closed, with a Packet Tracer lab authenticating a user and isolating a stranger.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3748",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
    ],
    objectivesAr: [
      "شرح أطراف 802.1X الثلاثة وتدفق EAP عبر RADIUS.",
      "الاختيار بين EAP-TLS بالشهادات وPEAP بكلمات المرور بوعي بالمخاطر.",
      "تطبيق VLAN ديناميكية وسياسات بحسب هوية المستخدم أو الجهاز.",
      "معالجة الطابعات والهواتف بلا طالب عبر MAB وحدود أمنه.",
      "بناء مصادقة منفذ في Packet Tracer واختبار مستخدم شرعي وغريب.",
    ],
    objectivesEn: [
      "Explain the three 802.1X parties and EAP flow over RADIUS.",
      "Choose between EAP-TLS certificates and PEAP passwords with risk awareness.",
      "Apply dynamic VLANs and policy by user or device identity.",
      "Handle supplicant-less printers and phones via MAB and its security limits.",
      "Build port authentication in Packet Tracer and test a legitimate user and a stranger.",
    ],
    explanationAr: [
      "أمن المنافذ يحد عدد الأجهزة لكنه لا يعرف من صاحبها. بروتوكول 802.1X يقلب المنفذ إلى بوابة هوية: قبل المصادقة لا يمر إلا حركة المصادقة نفسها (EAP)، وبعدها يفتح المنفذ بسياسة هوية صاحبه. الأطراف ثلاثة: الطالب (Supplicant) برنامج على جهاز المستخدم، والمصدّق (Authenticator) المبدّل الذي يغلق ويفتح، وخادم المصادقة RADIUS الذي يقرر ويعيد السياسة.",
      "طريقة EAP تحدد قوة الهوية: EAP-TLS بشهادات رقمية للجهاز أو المستخدم أقوى الخيارات لكنه يحتاج بنية شهادات (PKI) وإدارة دورة حياة، وPEAP بكلمة مرور داخل نفق TLS أسهل نشرًا وأضعف أمام التصيد وسرقة الاعتماد. القرار مؤسسي يوازن الخطر وكفاءة التشغيل، وغالبًا يبدأ بـPEAP ويتدرج إلى شهادات للأجهزة المدارة.",
      "النتيجة ليست فتحًا وإغلاقًا فقط: RADIUS يعيد VLAN ديناميكية وقوائم تحكم بحسب الهوية، فالموظف في شبكة قسمه، والضيف في شبكة إنترنت معزولة، والطابعة بلا طالب تُعرّف بـMAC عبر MAB إلى شبكة طابعات مقيدة — مع وعي أن MAC يُنتحل بسهولة فلا يُبنى عليه ثقة عالية. وسلوك الفشل قرار صريح: مغلق (Fail-Closed) للأمن أو مفتوح محدود (Fail-Open) لاستمرار العمل عند سقوط RADIUS.",
    ],
    explanationEn: [
      "Port security limits device count but does not know their owner. 802.1X turns the port into an identity gate: before authentication only EAP traffic passes; after it, the port opens with the owner's identity policy. Three parties: the supplicant software on the user device, the authenticator switch that closes and opens, and the RADIUS server that decides and returns policy.",
      "The EAP method sets identity strength: EAP-TLS with digital certificates for device or user is strongest but needs PKI and lifecycle management; PEAP with a password inside a TLS tunnel is easier to deploy and weaker against phishing and credential theft. The enterprise decision balances risk and operational capacity, often starting with PEAP and graduating managed devices to certificates.",
      "The result is not just open/closed: RADIUS returns dynamic VLAN and ACLs by identity, so the employee lands in their department network, the guest in an isolated internet network, and the supplicant-less printer is identified by MAC via MAB into a restricted printer network—knowing MACs are easily spoofed, so no high trust rests on them. Failure behavior is an explicit decision: fail-closed for security or limited fail-open for continuity when RADIUS falls.",
    ],
    sections: [
      {
        title: {
          ar: "تدفق مصادقة كامل (Authentication Flow)",
          en: "A complete authentication flow",
        },
        paragraphs: {
          ar: [
            "يصل الجهاز فيرسل المبدّل طلب هوية، يرد الطالب، ويمرر المبدّل الحوار مغلفًا إلى RADIUS، فيتحقق الخادم من الاعتماد أو الشهادة ويعيد قبولًا مع VLAN وسياسة أو رفضًا يضع المنفذ في VLAN ضيوف أو يبقيه مغلقًا. كل خطوة مسجلة: من دخل، ومتى، ومن أي منفذ — تدقيق لم يكن ممكنًا في شبكة مفتوحة.",
            "نشر آمن يبدأ بوضع مراقبة (Monitor Mode) يجمع بيانات دون إغلاق، ثم تحذير، ثم إغلاق كامل قسمًا قسمًا، حتى لا يعزل خطأ إعداد الشركة كلها في صباح واحد.",
          ],
          en: [
            "The device connects, the switch requests identity, the supplicant answers, the switch relays the dialogue encapsulated to RADIUS, and the server verifies credential or certificate and returns accept with VLAN and policy, or reject placing the port in a guest VLAN or keeping it closed. Every step is logged: who entered, when, from which port—auditing impossible on an open network.",
            "Safe rollout starts in monitor mode collecting data without closing, then warning, then full enforcement department by department, so a configuration error cannot isolate the whole company in one morning.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "aaa new-model\naaa authentication dot1x default group radius\ndot1x system-auth-control\nradius server NAC-1\n address ipv4 10.10.200.10 auth-port 1812 acct-port 1813\n key <shared-secret-from-vault>\ninterface GigabitEthernet0/5\n switchport mode access\n authentication port-control auto\n dot1x pae authenticator\n! Verify\nshow authentication sessions interface Gi0/5",
          explanation: {
            ar: "مصادقة منفذ عبر RADIUS، والسر المشترك من خزنة أسرار لا من ملف نصي.",
            en: "Port authentication via RADIUS, shared secret from a vault not a text file.",
          },
          expectedOutput:
            "Interface  MAC Address    Method  Domain  Status\nGi0/5      001a.2b3c.4d5e dot1x   DATA    Authz Success",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: هوية قبل اتصال (Packet Tracer Lab)",
          en: "Packet Tracer lab: identity before connectivity",
        },
        paragraphs: {
          ar: [
            "ابنِ مبدّلًا وخادم RADIUS بمستخدمين (موظف وضيف) ومستخدمين طرفيين. هيّئ مصادقة 802.1X على منافذ الوصول، واختبر دخول الموظف إلى VLAN قسمه والضيف إلى VLAN معزولة، وجهازًا بلا اعتماد يبقى بلا اتصال إنتاجي.",
            "وثّق جلسات المصادقة والسجلات، ثم عطّل خادم RADIUS ولاحظ سلوك الفشل المهيأ، وناقش في تقريرك: مغلق أم مفتوح محدود لشركتك ولماذا؟",
          ],
          en: [
            "Build a switch, a RADIUS server with users (employee and guest), and two endpoints. Configure 802.1X on access ports; test the employee landing in their department VLAN, the guest in an isolated VLAN, and a credential-less device getting no production connectivity.",
            "Document authentication sessions and logs, then disable the RADIUS server and observe the configured failure behavior, and discuss in your report: fail-closed or limited fail-open for your company, and why?",
          ],
        },
        table: {
          title: {
            ar: "طرق الهوية (Identity Methods)",
            en: "Identity methods",
          },
          headers: {
            ar: ["الطريقة (Method)", "الهوية (Identity)", "الملاحظة (Note)"],
            en: ["Method", "Identity", "Note"],
          },
          rows: [
            {
              cellsAr: ["EAP-TLS", "شهادة جهاز/مستخدم", "الأقوى، يحتاج PKI"],
              cellsEn: [
                "EAP-TLS",
                "Device/user certificate",
                "Strongest, needs PKI",
              ],
            },
            {
              cellsAr: [
                "PEAP",
                "كلمة مرور في نفق TLS",
                "أسهل، أضعف أمام التصيد",
              ],
              cellsEn: [
                "PEAP",
                "Password in TLS tunnel",
                "Easier, weaker vs phishing",
              ],
            },
            {
              cellsAr: ["MAB", "عنوان MAC فقط", "للطابعات، يُنتحل بسهولة"],
              cellsEn: [
                "MAB",
                "MAC address only",
                "For printers, easily spoofed",
              ],
            },
            {
              cellsAr: ["ضيف (Guest)", "بوابة ويب", "إنترنت معزول فقط"],
              cellsEn: ["Guest", "Web portal", "Isolated internet only"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إغلاق فوري شامل (Big-Bang Enforcement)",
          en: "Big-bang enforcement",
        },
        body: {
          ar: "تفعيل الإغلاق على الشركة كلها دفعة واحدة دون وضع مراقبة يعزل أجهزة شرعية لم تُهيأ طلابها بعد.",
          en: "Enforcing closure company-wide at once without monitor mode isolates legitimate devices whose supplicants are not ready.",
        },
      },
      {
        kind: "security",
        title: { ar: "ثقة عالية في MAB (Trusting MAB)", en: "Trusting MAB" },
        body: {
          ar: "عنوان MAC يُنسخ من ملصق طابعة في دقيقة؛ شبكة MAB يجب أن تكون مقيدة كأنها شبه ضيوف.",
          en: "A MAC address is copied from a printer label in a minute; the MAB network must be restricted as semi-guest.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خادم RADIUS واحد (Single RADIUS)",
          en: "Single RADIUS server",
        },
        body: {
          ar: "سقوط خادم المصادقة الوحيد مع وضع مغلق يعني لا دخول جديد لأحد؛ التكرار جزء من التصميم.",
          en: "One authentication server falling in fail-closed mode means no new entry for anyone; redundancy is part of the design.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطة نشر NAC مرحلية (NAC Rollout)",
          en: "Exercise 1: phased NAC rollout plan",
        },
        prompt: {
          ar: "اكتب خطة نشر 802.1X لشركة 600 مستخدم وطابعات وهواتف وضيوف، بمراحل مراقبة وتحذير وإغلاق، وسياسات VLAN لكل هوية.",
          en: "Write an 802.1X rollout plan for a 600-user company with printers, phones, and guests, in monitor/warn/enforce phases, with VLAN policy per identity.",
        },
        requirements: {
          ar: [
            "جرد أجهزة وطلابها قبل أي إغلاق",
            "سياسة هوية: موظف/ضيف/طابعة/هاتف",
            "تكرار RADIUS وسلوك فشل مبرر",
          ],
          en: [
            "Device and supplicant inventory before any closure",
            "Identity policy: employee/guest/printer/phone",
            "RADIUS redundancy and justified failure behavior",
          ],
        },
        hint: {
          ar: "ابدأ بقسم تقني صغير متطوع قبل المالية.",
          en: "Start with a small volunteer technical department before finance.",
        },
        solution: {
          language: "text",
          code: "Phase 0 inventory + monitor mode (2 weeks, logs only)\nPhase 1 warn mode IT dept; fix supplicants/certs\nPhase 2 enforce dept by dept; guests -> isolated VLAN\nMAB printers -> restricted VLAN; dual RADIUS; fail-closed + guest fallback",
          explanation: {
            ar: "نشر مرحلي بمراقبة أولًا يحمي العمل أثناء رفع الأمن.",
            en: "Phased rollout with monitoring first protects operations while raising security.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص مستخدم معزول (Isolated User)",
          en: "Exercise 2: diagnose an isolated user",
        },
        prompt: {
          ar: "موظف بعد تغيير كلمة مروره فقد الاتصال وآخرون يعملون. شخّص بمنهج من المنفذ إلى RADIUS واكتب أوامر الفحص.",
          en: "An employee lost connectivity after a password change while others work. Diagnose methodically from port to RADIUS and write inspection commands.",
        },
        requirements: {
          ar: [
            "حالة جلسة المصادقة على المنفذ",
            "سجلات RADIUS وسبب الرفض",
            "إصلاح دون إضعاف السياسة للجميع",
          ],
          en: [
            "Authentication session state on the port",
            "RADIUS logs and rejection reason",
            "Fix without weakening policy for everyone",
          ],
        },
        hint: {
          ar: "ابحث عن سبب رفض محدد لا عن إعادة تشغيل عشوائية.",
          en: "Look for a specific rejection reason, not random reboots.",
        },
        solution: {
          language: "ios",
          code: "show authentication sessions interface Gi0/5\nshow logging | include DOT1X\n! RADIUS log: reject reason = expired credential cache on supplicant\n! Fix: update supplicant credential, re-authenticate port",
          explanation: {
            ar: "التشخيص من سجل الرفض أسرع من تخمين الكابلات.",
            en: "Diagnosis from the rejection log beats guessing cables.",
          },
        },
      },
    ],
    takeawaysAr: [
      "802.1X بوابة هوية: لا اتصال إنتاجي قبل مصادقة.",
      "EAP-TLS بالشهادات أقوى، وPEAP أسهل وأضعف، وMAB أضعفها.",
      "RADIUS يعيد سياسة ديناميكية لا مجرد قبول ورفض.",
      "النشر بمراقبة أولًا وتكرار RADIUS وسلوك فشل صريح.",
    ],
    takeawaysEn: [
      "802.1X is an identity gate: no production connectivity before authentication.",
      "EAP-TLS certificates are strongest, PEAP easier and weaker, MAB weakest.",
      "RADIUS returns dynamic policy, not just accept/reject.",
      "Roll out monitor-first with redundant RADIUS and explicit failure behavior.",
    ],
    glossary: [
      {
        term: "الطالب (Supplicant)",
        definition: {
          ar: "برنامج الهوية على جهاز المستخدم.",
          en: "The identity software on the user device.",
        },
      },
      {
        term: "المصدّق (Authenticator)",
        definition: {
          ar: "المبدّل الذي يغلق المنفذ ويفتحه بالسياسة.",
          en: "The switch closing and opening the port by policy.",
        },
      },
      {
        term: "تجاوز MAC (MAB)",
        definition: {
          ar: "مصادقة بعنوان MAC للأجهزة بلا طالب.",
          en: "MAC-based authentication for supplicant-less devices.",
        },
      },
      {
        term: "الفشل المغلق (Fail-Closed)",
        definition: {
          ar: "بقاء المنفذ مغلقًا عند سقوط خادم المصادقة.",
          en: "Port stays closed when the authentication server falls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! 802.1X: identity before connectivity, RADIUS returns VLAN/policy\n! rollout monitor -> warn -> enforce; verify: show authentication sessions",
    quiz: [
      {
        questionAr: "قبل نجاح مصادقة 802.1X، ما الحركة المسموحة على المنفذ؟",
        questionEn:
          "Before 802.1X authentication succeeds, what traffic is allowed on the port?",
        optionsAr: [
          "حركة المصادقة EAP فقط",
          "DNS فقط",
          "حركة الضيوف",
          "كل حركة IP",
        ],
        optionsEn: [
          "EAP authentication traffic only",
          "DNS only",
          "Guest traffic",
          "All IP traffic",
        ],
        answer: 0,
        explanationAr: "المنفذ مغلق إنتاجيًا حتى تثبت الهوية.",
        explanationEn:
          "The port is production-closed until identity is proven.",
      },
      {
        questionAr: "أقوى طرق الهوية التالية وأكثرها طلبًا للبنية؟",
        questionEn:
          "The strongest identity method below, and most infrastructure-demanding?",
        optionsAr: ["PEAP بكلمة مرور", "EAP-TLS بشهادات", "بوابة ضيوف", "MAB"],
        optionsEn: [
          "PEAP with password",
          "EAP-TLS with certificates",
          "Guest portal",
          "MAB",
        ],
        answer: 1,
        explanationAr: "الشهادات لا تُسرق ككلمات المرور لكنها تحتاج PKI.",
        explanationEn:
          "Certificates are not stolen like passwords but need PKI.",
      },
      {
        questionAr: "طابعة بلا طالب تُدخل بـMAB. السياسة الصحيحة؟",
        questionEn: "A supplicant-less printer enters via MAB. Correct policy?",
        optionsAr: [
          "بلا أي قيد",
          "شبكة المالية كاملة",
          "شبكة طابعات مقيدة لأن MAC يُنتحل",
          "صلاحيات إدارة",
        ],
        optionsEn: [
          "No restriction",
          "Full finance network",
          "Restricted printer network because MACs are spoofed",
          "Admin rights",
        ],
        answer: 2,
        explanationAr: "هوية ضعيفة تعني صلاحيات ضيقة.",
        explanationEn: "Weak identity means narrow privileges.",
      },
      {
        questionAr: "بدء نشر NAC بوضع مراقبة قبل الإغلاق هدفه:",
        questionEn:
          "Starting NAC rollout in monitor mode before enforcement aims to:",
        optionsAr: [
          "إلغاء RADIUS",
          "تسريع الكابلات",
          "إضعاف الأمن دائمًا",
          "اكتشاف الأجهزة غير الجاهزة دون عزل العمل",
        ],
        optionsEn: [
          "Eliminate RADIUS",
          "Speed up cables",
          "Weaken security permanently",
          "Discover unready devices without isolating operations",
        ],
        answer: 3,
        explanationAr: "بيانات المراقبة تمنع عزلًا جماعيًا يوم الإغلاق.",
        explanationEn:
          "Monitor data prevents mass isolation on enforcement day.",
      },
    ],
  },
  {
    slug: "ccnp-multicast-igmp-pim",
    titleAr: "البث المتعدد (Multicast): IGMP وPIM وتوزيع فيديو بلا إغراق",
    titleEn: "Multicast: IGMP and PIM—distributing video without flooding",
    summaryAr:
      "إرسال بث مباشر لآلاف المشاهدين بنسخ فردية يخنق المصدر، وببث عام يغرق غير المهتمين. البث المتعدد يرسل نسخة واحدة تتفرع عند الحاجة فقط. ندرس عناوين المجموعات وIGMP للاشتراك المحلي، وPIM بوضعيه الكثيف والمتفرق ونقطة الالتقاء (Rendezvous Point)، وتجسس IGMP في المبدّلات، مع مختبر Packet Tracer يوزع بثًا على مشتركين فقط.",
    summaryEn:
      "Sending a live stream to thousands of viewers as unicast copies chokes the source; as broadcast it floods the uninterested. Multicast sends one copy branching only where needed. We study group addresses, IGMP local subscription, PIM dense and sparse modes with the rendezvous point, and IGMP snooping in switches, with a Packet Tracer lab distributing a stream to subscribers only.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4601",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
    ],
    objectivesAr: [
      "شرح فرق البث الأحادي والعام والمتعدد في استهلاك الروابط.",
      "استخدام IGMP لاشتراك الأجهزة في مجموعات والانسحاب منها.",
      "التمييز بين PIM الكثيف (Dense) والمتفرق (Sparse) ودور نقطة الالتقاء.",
      "تفعيل تجسس IGMP (IGMP Snooping) لمنع إغراق منافذ غير المشتركين.",
      "توزيع بث فيديو تجريبي في Packet Tracer على مشتركين فقط والتحقق.",
    ],
    objectivesEn: [
      "Explain unicast vs broadcast vs multicast link consumption.",
      "Use IGMP for hosts joining and leaving groups.",
      "Distinguish PIM dense vs sparse mode and the rendezvous point role.",
      "Enable IGMP snooping to avoid flooding non-subscriber ports.",
      "Distribute a test video stream in Packet Tracer to subscribers only and verify.",
    ],
    explanationAr: [
      "بث أحادي (Unicast) لعشرة آلاف مشاهد يعني عشرة آلاف نسخة على رابط المصدر، وبث عام (Broadcast) يعني إغراق كل جهاز ولو لم يطلب. البث المتعدد (Multicast) حل ثالث: المصدر يرسل نسخة واحدة إلى عنوان مجموعة (Group Address) من نطاق 224.0.0.0/4، والشبكة تفرّع النسخ عند نقاط التفرع فقط نحو المشتركين، فتستهلك كل وصلة نسخة واحدة مهما كثر المشاهدون خلفها.",
      "على الشبكة المحلية يعلن الجهاز اهتمامه بمجموعة عبر IGMP، والموجّه أو المبدّل متعدد الطبقات يسجل المشتركين. داخل المبدّل، تجسس IGMP (IGMP Snooping) يراقب الاشتراكات فيرسل البث إلى منافذ المشتركين فقط بدل إغراق VLAN كله — دون تجسس يتحول البث المتعدد عمليًا إلى بث عام مقنّع.",
      "بين الشبكات يبني PIM شجرة توزيع: الوضع الكثيف (Dense Mode) يغرق ثم يقصّ (Flood and Prune) ويناسب شبكات صغيرة كثيفة المشتركين، والوضع المتفرق (Sparse Mode) يبني الشجرة عند الطلب عبر نقطة التقاء (Rendezvous Point) تلتقي عندها المصادر والمشتركون، وهو خيار المؤسسات القابل للتوسع. تصميم RP متكرر وحدود مجموعات (Multicast Boundaries) يمنعان تسرب بث داخلي إلى الخارج.",
    ],
    explanationEn: [
      "Unicast to ten thousand viewers means ten thousand copies on the source link; broadcast floods every device whether it asked or not. Multicast is the third way: the source sends one copy to a group address in 224.0.0.0/4, and the network branches copies only at fork points toward subscribers, so each link carries one copy however many viewers sit behind it.",
      "On the local network a host announces group interest via IGMP, and the router or multilayer switch records subscribers. Inside the switch, IGMP snooping watches subscriptions and sends the stream only to subscriber ports instead of flooding the whole VLAN—without snooping, multicast practically becomes disguised broadcast.",
      "Between networks PIM builds a distribution tree: dense mode floods then prunes, suiting small subscriber-dense networks; sparse mode builds the tree on demand via a rendezvous point where sources and subscribers meet, the scalable enterprise choice. Redundant RP design and multicast boundaries prevent internal streams leaking outside.",
    ],
    sections: [
      {
        title: {
          ar: "شجرة توزيع متفرقة (Sparse-Mode Tree)",
          en: "Sparse-mode distribution tree",
        },
        paragraphs: {
          ar: [
            "المشترك ينضم عبر موجّهه المحلي نحو نقطة الالتقاء، والمصدر يسجل نفسه عندها، فتتكون شجرة مشتركة، وقد تتحول لاحقًا إلى شجرة مصدر مباشرة أقصر (SPT) عند تجاوز عتبة معدل. كل خطوة عند الطلب: لا مشترك يعني لا نسخة على الرابط.",
            "نقطة الالتقاء نقطة حساسة: صمّمها متكررة (Anycast RP أو احتياطي) وراقب جدول البث المتعدد (Multicast Routing Table) بحالات (S,G) و(*,G) لفهم من يستلم ماذا ولماذا.",
          ],
          en: [
            "A subscriber joins via its local router toward the rendezvous point, the source registers there, and a shared tree forms, possibly switching later to a shorter source tree (SPT) past a rate threshold. Every step is on demand: no subscriber means no copy on the link.",
            "The rendezvous point is sensitive: design it redundantly (anycast RP or backup) and read the multicast routing table states (S,G) and (*,G) to understand who receives what and why.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "ip multicast-routing\ninterface GigabitEthernet0/1\n ip pim sparse-mode\ninterface Vlan10\n ip pim sparse-mode\n ip igmp version 3\nip pim rp-address 10.10.255.1\n! Verify\nshow ip mroute\nshow ip igmp groups",
          explanation: {
            ar: "PIM متفرق على الواجهات ونقطة التقاء معلنة وتحقق بالجدول والمجموعات.",
            en: "Sparse-mode PIM on interfaces, declared rendezvous point, verification by table and groups.",
          },
          expectedOutput:
            "(*, 239.1.1.1), 00:03:12/stopped, RP 10.10.255.1, flags: SJC\n  Incoming interface: GigabitEthernet0/1, RPF nbr 10.10.255.2",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: بث للمشتركين فقط (Packet Tracer Lab)",
          en: "Packet Tracer lab: stream to subscribers only",
        },
        paragraphs: {
          ar: [
            "ابنِ مصدر بث ومبدّلين ومستخدمين، بعضهم مشترك في مجموعة 239.1.1.1 وبعضهم لا. فعّل IGMP Snooping وراقب وصول البث للمشتركين فقط، ثم عطّل التجسس وقارن إغراق المنافذ، ثم أعد تفعيله ووثّق الفرق بمخرجات show ip igmp snooping groups.",
            "أضف موجّهًا ثانيًا وPIM متفرقًا ونقطة التقاء، وانقل مشتركًا خلف الموجّه الثاني وتحقق من بناء الشجرة عبره دون نسخ زائدة على روابط بلا مشتركين.",
          ],
          en: [
            "Build a stream source, two switches, and users, some subscribed to group 239.1.1.1 and some not. Enable IGMP snooping and watch the stream reach subscribers only, disable snooping and compare port flooding, then re-enable and document the difference with show ip igmp snooping groups.",
            "Add a second router with sparse-mode PIM and a rendezvous point, move a subscriber behind it, and verify the tree builds across it with no extra copies on subscriber-less links.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "عنوان مجموعة لا عنوان جهاز (Group Address)",
            en: "A group address is not a device address",
          },
          body: {
            ar: "لا جهاز يملك عنوان المجموعة؛ المصدر يرسل إليه والمشتركون يستلمون منه، فلا ARP ولا رد مباشر كالمعتاد.",
            en: "No device owns the group address; the source sends to it and subscribers receive from it—no ARP, no direct reply as usual.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بث متعدد بلا تجسس IGMP (No Snooping)",
          en: "Multicast without IGMP snooping",
        },
        body: {
          ar: "دون تجسس يغرق البث كل منافذ VLAN فيفقد ميزته ويزعج غير المشتركين كالبث العام.",
          en: "Without snooping the stream floods all VLAN ports, losing its advantage and bothering non-subscribers like broadcast.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نقطة التقاء واحدة (Single RP)",
          en: "Single rendezvous point",
        },
        body: {
          ar: "سقوط RP الوحيد يوقف انضمام مشتركين جدد وتسجيل مصادر؛ التكرار تصميم لا ترف.",
          en: "A single RP falling stops new subscribers joining and sources registering; redundancy is design, not luxury.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "بث داخلي بلا حدود (Unbounded Multicast)",
          en: "Unbounded internal multicast",
        },
        body: {
          ar: "غياب حدود المجموعات قد يسرّب بثًا داخليًا حساسًا إلى شبكات شريكة أو الإنترنت.",
          en: "Missing group boundaries can leak sensitive internal streams to partner networks or the internet.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بث مؤتمر شركة (Company Conference Stream)",
          en: "Exercise 1: company conference stream",
        },
        prompt: {
          ar: "مؤتمر داخلي بث مباشر لـ2000 موظف في 5 مبانٍ. صمّم مجموعات وعناوين وRP متكررة وحدودًا، واحسب توفير الروابط مقابل البث الأحادي.",
          en: "An internal live conference for 2000 employees in 5 buildings. Design groups, addresses, redundant RP, and boundaries, and calculate link savings versus unicast.",
        },
        requirements: {
          ar: [
            "حساب نسخ على رابط مبنى واحد في النموذجين",
            "خطة RP متكررة وحدود مجموعات",
            "تحقق IGMP/PIM بأوامر عرض محددة",
          ],
          en: [
            "Copy count on one building link in both models",
            "Redundant RP and group boundary plan",
            "IGMP/PIM verification with specific show commands",
          ],
        },
        hint: {
          ar: "رابط مبنى يحمل نسخة متعددة واحدة مهما كثر المشاهدون خلفه.",
          en: "A building link carries one multicast copy however many viewers behind it.",
        },
        solution: {
          language: "text",
          code: "Unicast: 400 viewers/building x 5Mbps = 2Gbps per building link\nMulticast: 1 copy x 5Mbps = 5Mbps per building link (400x saving)\nGroup 239.10.10.1, sparse PIM, anycast RP pair, TTL/boundary at edge",
          explanation: {
            ar: "التوفير يتضاعف مع عدد المشاهدين خلف كل رابط.",
            en: "Savings multiply with viewer count behind each link.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص بث يغرق الجميع (Flooding Stream)",
          en: "Exercise 2: diagnose a flooding stream",
        },
        prompt: {
          ar: "بث فيديو قسم واحد يصل كل منافذ المبنى ويبطئ أجهزة غير مشتركة. شخّص واكتب الإصلاح والتحقق.",
          en: "One department's video stream reaches every building port and slows non-subscribers. Diagnose and write fix and verification.",
        },
        requirements: {
          ar: [
            "فحص حالة IGMP Snooping والمستعلم (Querier)",
            "تفعيل التجسس والتحقق بالمجموعات",
            "منع التكرار بمعيار تهيئة موحد",
          ],
          en: [
            "Check IGMP snooping and querier state",
            "Enable snooping and verify by groups",
            "Prevent recurrence with a uniform config standard",
          ],
        },
        hint: {
          ar: "تجسس بلا مستعلم IGMP قد لا يتعلم المنافذ جيدًا.",
          en: "Snooping without an IGMP querier may not learn ports well.",
        },
        solution: {
          language: "ios",
          code: "show ip igmp snooping\nip igmp snooping vlan 10\nshow ip igmp snooping groups\n! Ensure an IGMP querier exists on the VLAN (router/SVI with PIM)",
          explanation: {
            ar: "التجسس مع مستعلم يعيد البث إلى المشتركين فقط.",
            en: "Snooping with a querier returns the stream to subscribers only.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البث المتعدد نسخة واحدة تتفرع عند الحاجة فقط.",
      "IGMP اشتراك محلي، وPIM شجرة توزيع بين الشبكات.",
      "المتفرق بنقطة التقاء خيار المؤسسات القابل للتوسع.",
      "تجسس IGMP يمنع تحول البث المتعدد إلى إغراق عام.",
    ],
    takeawaysEn: [
      "Multicast is one copy branching only where needed.",
      "IGMP is local subscription; PIM is the inter-network distribution tree.",
      "Sparse mode with a rendezvous point is the scalable enterprise choice.",
      "IGMP snooping prevents multicast becoming general flooding.",
    ],
    glossary: [
      {
        term: "عنوان المجموعة (Group Address)",
        definition: {
          ar: "عنوان 224/4 يرسل إليه المصدر ويستلم منه المشتركون.",
          en: "A 224/4 address the source sends to and subscribers receive from.",
        },
      },
      {
        term: "نقطة الالتقاء (Rendezvous Point)",
        definition: {
          ar: "ملتقى المصادر والمشتركين في PIM المتفرق.",
          en: "Where sources and subscribers meet in sparse-mode PIM.",
        },
      },
      {
        term: "تجسس IGMP (IGMP Snooping)",
        definition: {
          ar: "مراقبة المبدّل للاشتراكات لتوجيه البث للمشتركين فقط.",
          en: "Switch watching subscriptions to forward streams only to subscribers.",
        },
      },
      {
        term: "المستعلم (Querier)",
        definition: {
          ar: "جهاز يسأل دوريًا عن اهتمام المجموعات في VLAN.",
          en: "Device periodically asking about group interest in a VLAN.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Multicast: IGMP joins, PIM sparse tree via RP, snooping at access\n! verify: show ip mroute / show ip igmp groups",
    quiz: [
      {
        questionAr:
          "رابط مبنى خلفه 400 مشاهد لبث 5Mbps متعدد. الحمل على الرابط؟",
        questionEn:
          "A building link with 400 viewers of a 5Mbps multicast stream carries:",
        optionsAr: ["5Mbps نسخة واحدة", "400Mbps", "صفر", "2Gbps"],
        optionsEn: ["5Mbps, one copy", "400Mbps", "Zero", "2Gbps"],
        answer: 0,
        explanationAr: "التفرع يحدث بعد الرابط نحو المشتركين.",
        explanationEn: "Branching happens after the link toward subscribers.",
      },
      {
        questionAr: "دور IGMP الأساسي؟",
        questionEn: "IGMP's primary role?",
        optionsAr: [
          "توجيه بين الشبكات",
          "إعلان الأجهزة اشتراكها في مجموعات محليًا",
          "تشفير البث",
          "انتخاب جذر STP",
        ],
        optionsEn: [
          "Inter-network routing",
          "Hosts announcing group subscriptions locally",
          "Encrypting streams",
          "Electing STP root",
        ],
        answer: 1,
        explanationAr: "IGMP لغة الاشتراك على الشبكة المحلية.",
        explanationEn:
          "IGMP is the subscription language on the local network.",
      },
      {
        questionAr: "PIM المتفرق يبني الشجرة عبر:",
        questionEn: "Sparse-mode PIM builds the tree via:",
        optionsAr: [
          "خادم DNS",
          "إغراق ثم قص دائمًا",
          "نقطة التقاء عند الطلب",
          "بث عام",
        ],
        optionsEn: [
          "A DNS server",
          "Always flood then prune",
          "A rendezvous point on demand",
          "Broadcast",
        ],
        answer: 2,
        explanationAr: "عند الطلب عبر RP هو جوهر الوضع المتفرق.",
        explanationEn: "On demand via RP is the essence of sparse mode.",
      },
      {
        questionAr: "بث متعدد يغرق منافذ غير المشتركين. الفحص الأول؟",
        questionEn:
          "A multicast stream floods non-subscriber ports. First check?",
        optionsAr: [
          "عنوان البوابة",
          "حجم MTU",
          "سرعة المصدر",
          "تفعيل تجسس IGMP ووجود مستعلم",
        ],
        optionsEn: [
          "Gateway address",
          "MTU size",
          "Source speed",
          "IGMP snooping enabled and a querier present",
        ],
        answer: 3,
        explanationAr: "بلا تجسس يتصرف المبدّل كأنه بث عام.",
        explanationEn: "Without snooping the switch behaves as if broadcast.",
      },
    ],
  },
  {
    slug: "ccnp-campus-design-project",
    titleAr:
      "مشروع تصميم حرم مؤسسي (Campus Design Project): تبديل متكامل من المتطلبات إلى التحقق",
    titleEn:
      "Enterprise campus design project: integrated switching from requirements to verification",
    summaryAr:
      "مشروع الوحدة الأولى الختامي: شركة بثلاثة مبانٍ وأقسام وصوت وضيوف ومركز بيانات. تدمج كل ما سبق: معمارية هرمية، وVLANs وجذوع مقيدة، وSTP/RSTP بجذور محاذاة، وEtherChannel، وبوابات FHRP متقاطعة، وحمايات حافة، وNAC، وبث متعدد للمؤتمرات، في تصميم موثق ونموذج Packet Tracer يعمل ويتحمل سقوط رابط وجهاز، بروبرك تقييم واضح.",
    summaryEn:
      "Unit one's closing project: a company with three buildings, departments, voice, guests, and a data center. You integrate everything so far—hierarchical architecture, VLANs and restricted trunks, STP/RSTP aligned roots, EtherChannel, crossed FHRP gateways, edge protections, NAC, and conference multicast—into a documented design and a working Packet Tracer model surviving link and device failure, with a clear rubric.",
    duration: "150 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3439",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
      "إتمام دروس الوحدة الأولى الثمانية السابقة ومختبراتها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
      "Completion of the previous eight unit-one lessons and their labs.",
    ],
    objectivesAr: [
      "ترجمة متطلبات شركة مكتوبة إلى معمارية وعنونة وسياسات موثقة.",
      "دمج VLAN وSTP وEtherChannel وFHRP بمحاذاة جذور وبوابات.",
      "تطبيق حمايات حافة وNAC وبث متعدد بلا تعارض بينها.",
      "بناء نموذج Packet Tracer لمبنى كامل واختبار سقوط رابط وجهاز.",
      "تقييم التصميم بروبرك 100 نقطة وتوثيق قرارات ومخاطر متبقية.",
    ],
    objectivesEn: [
      "Translate written company requirements into documented architecture, addressing, and policy.",
      "Integrate VLANs, STP, EtherChannel, and FHRP with root/gateway alignment.",
      "Apply edge protections, NAC, and multicast without conflicts.",
      "Build a full-building Packet Tracer model and test link and device failure.",
      "Score the design with a 100-point rubric and document decisions and residual risks.",
    ],
    explanationAr: [
      "المشروع الحقيقي لا يختبر بروتوكولًا واحدًا بل تفاعلها: جذع مقيد يحمل VLANs، وSTP يقرر مساراتها، وحزمة تجمع روابطها، وبوابة افتراضية تستلم عند السقوط، وحماية حافة ترفض المزيف، وهوية تقرر الشبكة. أي تعارض صغير — جذر عكس بوابة، أو DAI قبل ربطات، أو قائمة جذع تنسى VLAN صوت — يظهر عطلًا غامضًا يوم التشغيل.",
      "المتطلبات: ثلاثة مبانٍ، في كل مبنى مبيعات وهندسة ومالية وموارد بشرية وصوت وضيوف، ومركز بيانات بخوادم ثابتة، ومؤتمر بث متعدد شهري، وضيوف إنترنت فقط، ومالية معزولة إلا عن أنظمتها، ولا انقطاع قسم عند سقوط جهاز توزيع واحد. مهمتك تصميم على الورق أولًا: مخطط، وعنونة تلخيصية، وجدول VLAN/بوابة/جذر، وسياسات مرور، ثم نموذج مبنى واحد كامل في Packet Tracer يثبت التصميم قبل تعميمه.",
      "التقييم بروبرك: معمارية وعنونة 20، تبديل وجذوع وSTP وحزم 25، بوابات وتكرار واختبارات سقوط 20، أمن حافة وهوية 20، بث متعدد وتوثيق وقرارات 15. النجاح ليس «يعمل ping» بل يعمل ويتحمل ويُشرح ويُورث.",
    ],
    explanationEn: [
      "A real project tests protocol interaction, not one protocol: a restricted trunk carries VLANs, STP decides their paths, a bundle aggregates their links, a virtual gateway takes over on failure, edge protection rejects forgeries, and identity decides the network. Any small conflict—root opposite gateway, DAI before bindings, a trunk list forgetting the voice VLAN—appears as a mysterious fault on go-live day.",
      "Requirements: three buildings, each with sales, engineering, finance, HR, voice, and guests; a data center with static servers; a monthly multicast conference; guests internet-only; finance isolated except to its systems; and no department outage when one distribution device falls. Your task is paper design first: diagram, summarizable addressing, VLAN/gateway/root table, traffic policy, then a full one-building Packet Tracer model proving the design before generalizing it.",
      "Scoring rubric: architecture and addressing 20, switching/trunks/STP/bundles 25, gateways/redundancy/failure tests 20, edge security and identity 20, multicast/documentation/decisions 15. Success is not ping works, but works, survives, is explainable, and is inheritable.",
    ],
    sections: [
      {
        title: {
          ar: "خطة البناء والتحقق (Build and Verification Plan)",
          en: "Build and verification plan",
        },
        paragraphs: {
          ar: [
            "ابنِ بترتيب آمن: عنونة وVLANs، جذوع مقيدة، STP بجذور مقصودة، حزم LACP، بوابات FHRP متقاطعة، حمايات حافة بترتيبها، NAC بمراقبة ثم إغلاق، بث متعدد أخيرًا. بعد كل طبقة تحقق بأمر عرض موثق قبل الطبقة التالية، حتى يُعرف مصدر أي كسر فورًا.",
            "اختبارات القبول مكتوبة قبل البناء: اتصال أقسام مسموحة، منع ضيوف ومالية، سقوط رابط حزمة، سقوط مبدّل توزيع، خادم DHCP مزيف مرفوض، غريب بلا هوية معزول، بث يصل المشتركين فقط. كل اختبار بنتيجة متوقعة قبل تنفيذه.",
          ],
          en: [
            "Build in safe order: addressing and VLANs, restricted trunks, STP with deliberate roots, LACP bundles, crossed FHRP gateways, edge protections in their order, NAC monitor then enforce, multicast last. After each layer verify with a documented show command before the next, so any break's source is known immediately.",
            "Acceptance tests are written before building: allowed department connectivity, guest/finance denial, bundle link failure, distribution switch failure, rogue DHCP rejected, identity-less stranger isolated, stream to subscribers only. Every test has an expected result before execution.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Acceptance tests (expected result written first)\n1. Sales->Eng allowed; Guest->Finance denied; Guest->Internet allowed\n2. Bundle member down: connectivity survives, capacity reduced\n3. DIST-1 down: gateways move, ping loss < 5 packets\n4. Rogue DHCP on user port: offers rejected, log recorded\n5. No-identity device: guest VLAN only\n6. Conference stream: subscribers only, no flooding",
          explanation: {
            ar: "اختبارات قبول بنتائج متوقعة قبل البناء، لا انطباعات بعده.",
            en: "Acceptance tests with expected results before building, not impressions after.",
          },
          expectedOutput:
            "Acceptance log: 6/6 passed — Guest->Finance denied, bundle and DIST-1 failures survived, rogue DHCP rejected and logged",
        },
        table: {
          title: { ar: "روبرك المشروع (Project Rubric)", en: "Project rubric" },
          headers: {
            ar: [
              "المعيار (Criterion)",
              "النقاط (Points)",
              "دليل الإنجاز (Evidence)",
            ],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وعنونة تلخيصية",
                "20",
                "مخطط وجدول عنونة وسياسات",
              ],
              cellsEn: [
                "Architecture and summarizable addressing",
                "20",
                "Diagram, addressing table, policy",
              ],
            },
            {
              cellsAr: [
                "تبديل وجذوع وSTP وحزم",
                "25",
                "مخرجات تحقق جذوع وجذور وحزم",
              ],
              cellsEn: [
                "Switching, trunks, STP, bundles",
                "25",
                "Trunk/root/bundle verification output",
              ],
            },
            {
              cellsAr: ["بوابات وتكرار وسقوط", "20", "قياسات انتقال موثقة"],
              cellsEn: [
                "Gateways, redundancy, failure",
                "20",
                "Documented failover measurements",
              ],
            },
            {
              cellsAr: ["أمن حافة وهوية", "20", "رفض مزيف وعزل غريب موثقان"],
              cellsEn: [
                "Edge security and identity",
                "20",
                "Documented rogue rejection and stranger isolation",
              ],
            },
            {
              cellsAr: ["بث متعدد وتوثيق", "15", "بث للمشتركين وتقرير قرارات"],
              cellsEn: [
                "Multicast and documentation",
                "15",
                "Subscriber-only stream and decision report",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: نموذج المبنى (Packet Tracer Lab)",
          en: "Packet Tracer lab: the building model",
        },
        paragraphs: {
          ar: [
            "ابنِ نموذج مبنى واحد كامل في Packet Tracer: مبدّلا وصول ومبدّلا توزيع بحزم LACP وبوابات HSRP متقاطعة وأقسام وصوت وضيوف. هيّئ طبقة طبقة مع تحقق موثق بعد كل طبقة، ثم شغّل اختبارات القبول الستة بترتيبها وسجل النتائج مقابل المتوقع.",
            "أي اختبار يفشل يُشخّص من آخر طبقة تغيرت، ويُصلح ويُعاد وحده ثم تُعاد الاختبارات السابقة للتأكد من عدم كسرها. احفظ ملف المحاكاة وسجل الاختبارات مع تقرير المشروع.",
          ],
          en: [
            "Build a full one-building model in Packet Tracer: two access and two distribution switches with LACP bundles, crossed HSRP gateways, departments, voice, and guests. Configure layer by layer with documented verification after each, then run the six acceptance tests in order and record results against expectations.",
            "Any failing test is diagnosed from the last changed layer, fixed, rerun alone, then previous tests rerun to confirm nothing broke. Save the simulation file and test log with the project report.",
          ],
        },
      },
      {
        title: {
          ar: "سيناريو سهل أولًا: تقسيم الشبكة إلى مناطق ثقة (Network Segmentation & Zero Trust)",
          en: "Easy scenario first: segmenting the network into trust zones",
        },
        paragraphs: {
          ar: [
            "قسم ضيوف وقسم مالية على الشبكة نفسها في مختبرك: فصل VLAN وحده لا يمنع الضيف من الوصول إلى المالية عبر البوابة. التقسيم (Segmentation) الحقيقي ثلاث طبقات: تقسيم كبير (Macro-Segmentation) بمناطق/VRF منفصلة — ضيوف، مستخدمون، خوادم، إدارة — وتقسيم دقيق (Micro-Segmentation) بسياسات هوية لكل تطبيق، ومنطقة عازلة DMZ للخدمات المكشوفة للإنترنت بحيث لا يصل اختراقها إلى الداخل. مبدأ الثقة الصفرية (Zero Trust): لا ثقة ضمنية لمجرد أن الجهاز داخل المبنى؛ كل وصول يُتحقق ويُصرّح.",
            "شرح سطرًا سطرًا: (1) ip vrf GUEST يعزل جدول توجيه الضيوف. (2) ip vrf forwarding GUEST على واجهة الضيوف يضعها في عزلها. (3) ACL من الضيوف تسمح بالإنترنت وتمنع الشبكات الداخلية صراحة. (4) show ip route vrf GUEST يثبت أن الضيف لا يرى مسارات المالية أصلًا — غياب المسار أقوى من منع ACL وحده. في مختبرك حاول ping من الضيف إلى المالية ووثّق الفشل كاختبار قبول.",
            "ثم توسّع: اربط السياسة بهوية المستخدم والجهاز عبر 802.1X، وراقب الحركة بين المناطق بـNetFlow، واجعل كل منطقة جديدة قرارًا موثقًا بمالك وسبب. التقسيم الجيد يحوّل اختراق جهاز واحد من كارثة مؤسسة إلى حادث محصور.",
          ],
          en: [
            "A guest department and a finance department on the same lab network: VLAN separation alone does not stop a guest reaching finance through the gateway. Real segmentation has three layers: macro-segmentation with separate zones/VRFs — guests, users, servers, management — micro-segmentation with identity policy per application, and a DMZ for Internet-facing services so breaching them cannot reach inside. Zero trust: no implicit trust just because a device is inside the building; every access is verified and authorized.",
            "Line by line: (1) ip vrf GUEST isolates the guest routing table. (2) ip vrf forwarding GUEST on the guest interface places it in that isolation. (3) A guest ACL allows Internet and explicitly denies internal networks. (4) show ip route vrf GUEST proves guests see no finance routes at all — a missing route is stronger than an ACL deny alone. In your lab, ping finance from a guest and document the failure as an acceptance test.",
            "Then expand: tie policy to user and device identity via 802.1X, monitor inter-zone traffic with NetFlow, and make every new zone a documented decision with an owner and reason. Good segmentation turns one device's compromise from an enterprise disaster into a contained incident.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "ip vrf GUEST\n rd 65001:100\ninterface Vlan99\n description Guest zone\n ip vrf forwarding GUEST\n ip address 10.10.99.1 255.255.255.0\nip access-list extended GUEST-OUT\n deny ip 10.10.99.0 0.0.0.255 10.0.0.0 0.255.255.255\n permit ip 10.10.99.0 0.0.0.255 any\n! Verify: no finance route exists for guests\nshow ip route vrf GUEST",
          explanation: {
            ar: "جدول الضيوف فيه شبكتهم وطريق الإنترنت فقط؛ لا مسار للمالية أصلًا.",
            en: "The guest table holds only their network and the Internet path; no finance route exists.",
          },
          expectedOutput:
            "Gateway of last resort is 198.51.100.1 to network 0.0.0.0\n\nC    10.10.99.0/24 is directly connected, Vlan99\nS*   0.0.0.0/0 [1/0] via 198.51.100.1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "سطح الهجوم والدفاع — مختبر مصرح فقط (Attack Surface & Defense — Authorized Lab Only)",
            en: "Attack surface & defense — authorized lab only",
          },
          body: {
            ar: "سطح الهجوم: حركة جانبية (Lateral Movement) من جهاز مخترق إلى كل المؤسسة. الدفاع: تقسيم مناطق وVRF وDMZ وسياسات هوية ومراقبة بين المناطق. صمّم واختبر في مختبر مصرح فقط.",
            en: "Attack surface: lateral movement from one compromised device to the whole enterprise. Defense: zone segmentation, VRFs, DMZ, identity policy, inter-zone monitoring. Design and test in an authorized lab only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بناء قبل تصميم (Building Before Designing)",
          en: "Building before designing",
        },
        body: {
          ar: "القفز إلى الأوامر دون مخطط وعنونة وسياسات ينتج شبكة تعمل اليوم وتنهار عند أول توسع أو عطل.",
          en: "Jumping to commands without diagram, addressing, and policy produces a network that works today and collapses at first growth or fault.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختبار نجاح فقط (Success-Only Testing)",
          en: "Success-only testing",
        },
        body: {
          ar: "اختبار ping في الظروف السليمة لا يثبت تكرارًا؛ اختبر السقوط والمنع والرفض كما تختبر الاتصال.",
          en: "Ping in healthy conditions proves no redundancy; test failure, denial, and rejection as you test connectivity.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أمن مؤجل لما بعد التشغيل (Security Later)",
          en: "Security later",
        },
        body: {
          ar: "حمايات الحافة والهوية إن أُجلت لا تأتي أبدًا تحت ضغط التشغيل؛ ابنها طبقة في الخطة لا إضافة أخيرة.",
          en: "Edge protection and identity postponed never arrive under operational pressure; build them as a planned layer, not a final add-on.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ نموذج مبنى كامل (Full Building Model)",
          en: "Exercise 1: implement a full building model",
        },
        prompt: {
          ar: "نفّذ في Packet Tracer مبنى واحدًا كاملًا من تصميمك: وصول وتوزيع مزدوج وحزم وبوابات وحمايات، وشغّل اختبارات القبول الستة ووثّق نتائجها.",
          en: "Implement one full building from your design in Packet Tracer: access, dual distribution, bundles, gateways, and protections; run the six acceptance tests and document results.",
        },
        requirements: {
          ar: [
            "نموذج يعمل بمخرجات تحقق لكل طبقة",
            "نتائج اختبارات قبول مقارنة بالمتوقع",
            "قائمة مخاطر متبقية وخطة تعميم للمباني",
          ],
          en: [
            "Working model with verification output per layer",
            "Acceptance results compared with expectations",
            "Residual risk list and building generalization plan",
          ],
        },
        hint: {
          ar: "ابنِ طبقة وتحقق قبل التالية، ولا تصلح خطأين معًا.",
          en: "Build one layer and verify before the next; never fix two errors at once.",
        },
        solution: {
          language: "text",
          code: "Deliverables: diagram, addressing/VLAN/gateway/root table,\nPacket Tracer file, verification outputs, acceptance test log,\ndecision log (model choice, FHRP, NAC failure behavior), risks",
          explanation: {
            ar: "النموذج المثبت بمبنى واحد يعمم بثقة على بقية المباني.",
            en: "A model proven in one building generalizes confidently to the rest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مراجعة تصميم زميل (Peer Design Review)",
          en: "Exercise 2: peer design review",
        },
        prompt: {
          ar: "راجع تصميمًا افتراضيًا فيه: جذر STP عند وصول، جذع مفتوح، بوابة واحدة، DAI بلا ربطات ثابتة. اكتب ملاحظات مرتبة بخطورة وإصلاح كل واحدة.",
          en: "Review a hypothetical design with: STP root at access, open trunk, single gateway, DAI without static bindings. Write severity-ordered findings with a fix for each.",
        },
        requirements: {
          ar: [
            "تصنيف خطورة كل ملاحظة وأثرها",
            "إصلاح محدد قابل للتنفيذ لكل ملاحظة",
            "ترتيب إصلاح آمن دون قطع العمل",
          ],
          en: [
            "Severity and impact per finding",
            "Specific implementable fix per finding",
            "Safe fix order without cutting operations",
          ],
        },
        hint: {
          ar: "ابدأ بما يعزل قسمًا كاملًا عند أول عطل.",
          en: "Start with what isolates a whole department at first failure.",
        },
        solution: {
          language: "text",
          code: "Critical: single gateway -> crossed FHRP pair + tracking\nHigh: root at access -> deliberate roots at distribution, aligned\nHigh: DAI w/o static bindings -> bindings first, then DAI\nMedium: open trunk -> allowed list + native 999 + nonegotiate",
          explanation: {
            ar: "مراجعة مرتبة بالخطورة تحول قائمة عيوب إلى خطة إصلاح.",
            en: "Severity-ordered review turns a defect list into a fix plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشروع يختبر تفاعل البروتوكولات لا كل بروتوكول وحده.",
      "اختبارات قبول بنتائج متوقعة قبل البناء معيار الاحتراف.",
      "التكرار يُثبت بسقوط مخطط وقياس موثق لا بادعاء.",
      "توثيق القرارات والمخاطر جزء من التسليم لا ملحق اختياري.",
    ],
    takeawaysEn: [
      "The project tests protocol interaction, not each protocol alone.",
      "Acceptance tests with expected results before building are the professional standard.",
      "Redundancy is proven by planned failure and documented measurement, not claims.",
      "Documenting decisions and risks is part of delivery, not an optional appendix.",
    ],
    glossary: [
      {
        term: "اختبار القبول (Acceptance Test)",
        definition: {
          ar: "اختبار بنتيجة متوقعة مكتوبة قبل التنفيذ.",
          en: "A test with expected result written before execution.",
        },
      },
      {
        term: "الروبرك (Rubric)",
        definition: {
          ar: "معايير تقييم بنقاط وأدلة إنجاز محددة.",
          en: "Scoring criteria with points and defined evidence.",
        },
      },
      {
        term: "المخاطر المتبقية (Residual Risks)",
        definition: {
          ar: "ما بقي مهددًا بعد التصميم وخطط تخفيفه.",
          en: "What remains threatening after design and its mitigation.",
        },
      },
      {
        term: "سجل القرارات (Decision Log)",
        definition: {
          ar: "توثيق اختيارات التصميم وأسبابها وبدائلها.",
          en: "Documentation of design choices, reasons, and alternatives.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Campus project: design on paper, build layer by layer, verify each\n! prove redundancy by planned failure; document decisions and risks",
    quiz: [
      {
        questionAr: "أول خطوة احترافية في مشروع حرم جديد؟",
        questionEn: "The first professional step in a new campus project?",
        optionsAr: [
          "مخطط وعنونة وسياسات واختبارات قبول مكتوبة",
          "شراء أسرع أجهزة",
          "تفعيل NAC بإغلاق شامل",
          "تهيئة المبدّلات فورًا",
        ],
        optionsEn: [
          "Written diagram, addressing, policy, and acceptance tests",
          "Buy the fastest devices",
          "Enable NAC with full closure",
          "Configure switches immediately",
        ],
        answer: 0,
        explanationAr: "التصميم المكتوب قبل الأوامر يمنع إعادة البناء لاحقًا.",
        explanationEn:
          "Written design before commands prevents rebuilding later.",
      },
      {
        questionAr: "إثبات التكرار الحقيقي يكون بـ:",
        questionEn: "True redundancy is proven by:",
        optionsAr: [
          "وجود جهازين في المخطط",
          "سقوط مخطط وقياس زمن انتقال موثق",
          "سرعة الروابط",
          "عدد VLANs",
        ],
        optionsEn: [
          "Two devices on the diagram",
          "Planned failure with documented failover measurement",
          "Link speed",
          "VLAN count",
        ],
        answer: 1,
        explanationAr: "ما لم يُختبر سقوطه لم يُثبت تكراره.",
        explanationEn:
          "What has not been failure-tested has not proven redundancy.",
      },
      {
        questionAr: "تعارض جذر STP عكس البوابة النشطة أثره؟",
        questionEn: "STP root opposite the active gateway causes:",
        optionsAr: [
          "تسريع البث المتعدد",
          "تشفيرًا إضافيًا",
          "مسارات ملتوية عبر رابط التوزيع البيني",
          "إلغاء الحاجة إلى FHRP",
        ],
        optionsEn: [
          "Faster multicast",
          "Extra encryption",
          "Twisted paths across the inter-distribution link",
          "No need for FHRP",
        ],
        answer: 2,
        explanationAr: "المحاذاة تجعل المسار إلى البوابة مباشرًا.",
        explanationEn: "Alignment makes the path to the gateway direct.",
      },
      {
        questionAr: "روبرك المشروع يخصص أكبر وزن مجمع لـ:",
        questionEn: "The project rubric gives the largest combined weight to:",
        optionsAr: [
          "البث المتعدد وحده",
          "سرعة الأجهزة",
          "التوثيق وحده",
          "التبديل والتكرار وأمن الحافة مجتمعة",
        ],
        optionsEn: [
          "Multicast alone",
          "Device speed",
          "Documentation alone",
          "Switching, redundancy, and edge security combined",
        ],
        answer: 3,
        explanationAr: "قلب الحرم تبديل متكرر آمن، وبقية المعايير تدعمه.",
        explanationEn:
          "The campus core is redundant secure switching; other criteria support it.",
      },
    ],
  },
];
