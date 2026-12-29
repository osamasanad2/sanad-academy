import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "network-security-foundations-lab",
    titleAr:
      "أمن الشبكات من الصفر (Network Security): أول حزمة ومختبر معزول آمن",
    titleEn:
      "Network security from zero: your first packet and a safe isolated lab",
    summaryAr:
      "مدخل هندسة أمن الشبكات من الصفر المطلق: ما الشبكة والحزمة، بناء مختبر افتراضي معزول مصرح فقط، أول ping تراه بعينك، وخريطة الكورس من الرؤية إلى الجدران والتجزئة والكشف والأنفاق والمشروع الختامي.",
    summaryEn:
      "Entry to network security engineering from absolute zero: what a network and a packet are, building an authorized isolated virtual lab only, your first ping seen with your own eyes, and the course map from visibility to firewalls, segmentation, detection, tunnels, and capstone.",
    duration: "70 دقيقة",
    source: "https://www.cisa.gov/cybersecurity-best-practices",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح الشبكة والحزمة والمنفذ بلغة بسيطة مع المصطلح الإنجليزي.",
      "بناء مختبر افتراضي معزول (Host-Only/Internal) والتحقق من عزله.",
      "تنفيذ أول ping وقراءة مخرجاته سطرًا سطرًا.",
      "التمييز بين المنع والكشف والمراقبة كطبقات دفاع.",
      "رسم خريطة الكورس وربط كل وحدة بسؤال أمني.",
    ],
    objectivesEn: [
      "Explain network, packet, and port simply with English terms.",
      "Build an isolated virtual lab (Host-Only/Internal) and verify isolation.",
      "Run a first ping and read its output line by line.",
      "Distinguish prevention, detection, and monitoring as defense layers.",
      "Map the course and tie each unit to a security question.",
    ],
    explanationAr: [
      "الشبكة طرق رقمية: كل رسالة تُقطّع حزمًا (Packets) تحمل عنوان مصدر ووجهة ومنفذًا (Port: رقم باب الخدمة، مثل 443 لويب آمن). أمن الشبكات يجيب أربعة أسئلة: من يمر؟ من يُمنع؟ ماذا نرى؟ وكيف نستجيب؟ جدار واحد لا يكفي لأن المهاجم قد يدخل من باب شرعي مسروق الهوية.",
      "الدفاع بعمق (Defense in Depth) طبقات: تجزئة تقسم الشبكة، جدار ناري يفلتر، هوية تتحقق، كشف يراقب، وتشفير يحمي المحتوى. فشل طبقة لا يعني سقوط الكل. هذا الكورس يبني الطبقات بالترتيب نفسه الذي يبنيه مهندس شبكات أمني في شركة.",
      "المختبر المعزول شرط أخلاقي وقانوني: آلات افتراضية على شبكة داخلية لا تصل للإنترنت ولا لبيتك، أو شبكة لديك تصريح مكتوب بها. كل أوامر الكورس وأدواته — Wireshark وtcpdump وSnort وSuricata وZeek وpfSense — تُمارَس هناك فقط صراحة.",
      "أول نجاح: ping من العميل إلى الخادم المعملي 10.10.10.20. أربع ردود تعني أن العناوين والطرق تعمل، وأن لديك قاعدة آمنة تجرّب عليها كل درس قادم دون خوف على شبكة حقيقية.",
    ],
    explanationEn: [
      "A network is digital roads: every message is cut into packets carrying source and destination addresses and a port (a service door number, e.g. 443 for secure web). Network security answers four questions: who passes, who is blocked, what do we see, and how do we respond? One wall is not enough because an attacker may enter through a legitimate door with a stolen identity.",
      "Defense in depth means layers: segmentation divides the network, a firewall filters, identity verifies, detection watches, and encryption protects content. One layer failing must not collapse all. This course builds the layers in the same order a network security engineer builds them in a company.",
      "The isolated lab is an ethical and legal condition: virtual machines on an internal network reaching neither internet nor home, or a network you have written permission for. Every command and tool in this course—Wireshark, tcpdump, Snort, Suricata, Zeek, pfSense—is practiced there only, explicitly.",
      "First success: ping from client to lab server 10.10.10.20. Four replies mean addressing and paths work, and you have a safe base to try every coming lesson on without fear for a real network.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية 1: ما أمن الشبكات أصلًا؟",
          en: "From zero, no background 1: what is network security?",
        },
        paragraphs: {
          ar: [
            "الشبكة (Network) أجهزة تتبادل رسائل صغيرة اسمها حزم (Packets) عبر كابلات أو هواء. أمن الشبكات (Network Security) هو حماية هذه الرسائل والطرق والأبواب: من يمر، ومن يُمنع، ومن نراقب، وكيف نكتشف العبث. تشبيه يومي: مدينة بطرق وبوابات وحراس وكاميرات؛ لا يكفي قفل باب واحد.",
            "هذا الكورس من الصفر المطلق: كل مصطلح جديد يُشرح بلغة بسيطة مع اسمه الإنجليزي عند أول ظهور، وكل أداة تُفتح أمامك خطوة بخطوة قبل أي نظرية متقدمة.",
          ],
          en: [
            "A network is devices exchanging small messages called packets over cables or air. Network security protects those messages, roads, and doors: who passes, who is blocked, who is watched, and how tampering is detected. Think of a city with roads, gates, guards, and cameras; one locked door is never enough.",
            "This course starts from absolute zero: every new term is explained simply with its English name at first use, and every tool is opened in front of you step by step before advanced theory.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 2: تجهيز مختبرك المعزول خطوة بخطوة",
          en: "From zero 2: set up your isolated lab step by step",
        },
        paragraphs: {
          ar: [
            "ثبّت VirtualBox أو VMware من موقعه الرسمي، ثم أنشئ ثلاث آلات افتراضية (Virtual Machines): عميل Ubuntu، وخادم Ubuntu، وجدار pfSense لاحقًا. ضعها على شبكة Host-Only أو Internal Network فقط — أي شبكة داخلية لا تصل للإنترنت ولا لشبكة بيتك — فهذا هو العزل (Isolation).",
            "ثبّت المحرر VS Code من code.visualstudio.com لكتابة الملاحظات والقواعد، وافتح الطرفية (Terminal: نافذة الأوامر النصية) داخل آلة Ubuntu. أنشئ مجلدًا لتمارين الكورس. قاعدة لا تُكسر: كل تدريب عملي في هذا الكورس داخل مختبرات مصرحة أو معزولة فقط صراحة.",
          ],
          en: [
            "Install VirtualBox or VMware from its official site, then create three virtual machines: an Ubuntu client, an Ubuntu server, and later a pfSense firewall. Put them on a Host-Only or Internal Network only—an internal network reaching neither the internet nor your home network. That is isolation.",
            "Install the VS Code editor from code.visualstudio.com for notes and rules, and open the terminal (the text-command window) inside the Ubuntu machine. Create a folder for course exercises. Unbreakable rule: all hands-on practice in this course happens only in explicitly authorized or isolated labs.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 3: أول نجاح عملي — أول حزمة تراها بعينك",
          en: "From zero 3: first practical success—your first packet seen with your own eyes",
        },
        paragraphs: {
          ar: [
            "من آلة العميل نفّذ الأمر في القسم التالي: ping يرسل حزم صدى (Echo) لخادمك المعملي وينتظر الرد. رؤية الردود الأربعة تعني أن شبكتك المعزولة تعمل وأن أول حزمة في حياتك سافرت وعادت.",
            "لا تنتقل قبل تنفيذها بنفسك ورؤية النتيجة؛ النجاح الصغير الأول وقود كل ما بعده، والجامعات تبدأ به قبل النظريات.",
          ],
          en: [
            "From the client machine run the command in the next section: ping sends echo packets to your lab server and waits for replies. Seeing four replies means your isolated network works and your first packet traveled and returned.",
            "Do not move on before doing it yourself and seeing the result; the first small success fuels everything after, and universities start with it before theory.",
          ],
        },
      },
      {
        title: {
          ar: "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
          en: "From zero 4: the order through to advanced",
        },
        paragraphs: {
          ar: [
            "الترتيب: رؤية الحزم وفهم الطبقات والعناوين، ثم البوابات والتجزئة والهوية، ثم الكشف والأنفاق المشفرة، ثم الدفاع عن DNS والبريد والهجمات الحجمية والمراقبة والاستجابة ومشروع ختامي يصمم شبكة شركة كاملة ويدققها. المتقدم يُبنى على الأساسي لا قبله.",
          ],
          en: [
            "The order: seeing packets and understanding layers and addresses, then gates, segmentation, and identity, then detection and encrypted tunnels, then DNS/email defense, volumetric attacks, monitoring, response, and a capstone designing and auditing a full company network. Advanced builds on basics, never before them.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أول ping في مختبرك",
          en: "Start here: easy example first—your first lab ping",
        },
        paragraphs: {
          ar: [
            "تأكد أن الآلتين على الشبكة الداخلية نفسها وأن عنوان الخادم 10.10.10.20. الأمر التالي صغير عمدًا: أربعة أسطر مخرجات فقط تقرؤها كلها.",
            "غيّر الرقم 4 إلى 2 ولاحظ الفرق، ثم جرّب عنوانًا غير موجود 10.10.10.99 لترى شكل الفشل الآمن داخل المختبر.",
          ],
          en: [
            "Ensure both machines share the internal network and the server is 10.10.10.20. The next command is deliberately small: only four output lines to read fully.",
            "Change 4 to 2 and notice the difference, then try a nonexistent 10.10.10.99 to see safe failure inside the lab.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ping -c 4 10.10.10.20",
          explanation: {
            ar: "(1) ping أداة ترسل حزم صدى ICMP وتقيس الرد. (2) ‎-c 4‎ تعني أربع حزم فقط ثم توقف. (3) 10.10.10.20 عنوان خادمك المعملي. كل سطر رد يعني حزمة سافرت وعادت، والزمن time هو رحلتها ذهابًا وإيابًا.",
            en: "(1) ping sends ICMP echo packets and measures replies. (2) -c 4 means only four packets then stop. (3) 10.10.10.20 is your lab server. Each reply line means a packet traveled and returned; time is its round trip.",
          },
          expectedOutput:
            "PING 10.10.10.20 (10.10.10.20) 56(84) bytes of data.\n64 bytes from 10.10.10.20: icmp_seq=1 ttl=64 time=0.412 ms\n64 bytes from 10.10.10.20: icmp_seq=2 ttl=64 time=0.388 ms\n64 bytes from 10.10.10.20: icmp_seq=3 ttl=64 time=0.401 ms\n64 bytes from 10.10.10.20: icmp_seq=4 ttl=64 time=0.395 ms\n--- 10.10.10.20 ping statistics ---\n4 packets transmitted, 4 received, 0% packet loss",
        },
        table: {
          title: {
            ar: "قرار: أين يصلح كل تدريب؟",
            en: "Decision: where may each exercise run?",
          },
          headers: {
            ar: ["المكان", "يصلح؟", "السبب"],
            en: ["Place", "Allowed?", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "مختبرك الافتراضي المعزول",
                "نعم دائمًا",
                "تملكه ولا يمس أحدًا",
              ],
              cellsEn: [
                "Your isolated virtual lab",
                "Always yes",
                "You own it; it touches no one",
              ],
            },
            {
              cellsAr: [
                "شبكة عملك بتصريح مكتوب ونطاق محدد",
                "نعم ضمن النطاق",
                "التصريح يحول التجربة لعمل مشروع",
              ],
              cellsEn: [
                "Work network with written scope",
                "Yes, within scope",
                "Authorization makes it legitimate work",
              ],
            },
            {
              cellsAr: [
                "شبكة جار أو مقهى أو شركة غريبة",
                "لا أبدًا",
                "لا ملكية ولا تصريح؛ قد يكون جريمة",
              ],
              cellsEn: [
                "Neighbor, café, or stranger network",
                "Never",
                "No ownership or permission; may be a crime",
              ],
            },
            {
              cellsAr: [
                "شبكة بيتك الإنتاجية",
                "تجنبها للتدريب",
                "أجهزة عائلتك ليست مختبرًا",
              ],
              cellsEn: [
                "Your production home network",
                "Avoid for practice",
                "Family devices are not a lab",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة الكورس الذهبية",
            en: "The course golden rule",
          },
          body: {
            ar: "كل تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة. إن شككت في التصريح، توقف واسأل مالك الشبكة كتابة.",
            en: "All hands-on practice only in explicitly authorized or isolated labs. If permission is doubtful, stop and ask the network owner in writing.",
          },
        },
      },
      {
        title: {
          ar: "طبقات الدفاع: منع وكشف ومراقبة واستجابة",
          en: "Defense layers: prevent, detect, monitor, respond",
        },
        paragraphs: {
          ar: [
            "المنع (Prevention) يوقف الحركة الخطرة قبل وصولها: جدار وتجزئة وهوية. الكشف (Detection) يصرخ عند حدوث شيء مريب: IDS وتنبيهات. المراقبة (Monitoring) تسجل ما حدث لتفهمه لاحقًا: سجلات وتدفقات. الاستجابة (Response) احتواء وإصلاح موثق.",
            "شركة بجدار فقط عمياء: لا تعرف إن اخترقها أحد من باب شرعي. شركة بكشف فقط ترى الحريق ولا تمنعه. النضج جمع الطبقات الأربع، وهو ترتيب وحدات هذا الكورس.",
          ],
          en: [
            "Prevention stops dangerous traffic before arrival: firewall, segmentation, identity. Detection shouts when something suspicious happens: IDS and alerts. Monitoring records what happened for later understanding: logs and flows. Response is documented containment and repair.",
            "A company with only a firewall is blind: it never learns if someone entered through a legitimate door. Detection alone watches the fire without preventing it. Maturity combines all four—this course's unit order.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ip -brief address\nip route",
          explanation: {
            ar: "(1) ip -brief address يعرض عناوين آلاتك باختصار: تحقق أن عنوانك 10.10.10.x معملي. (2) ip route يعرض طرق الحزم وبوابتك الافتراضية. قبل أي تجربة أمنية اعرف أين أنت على الخريطة.",
            en: "(1) ip -brief address briefly shows your addresses: confirm a 10.10.10.x lab address. (2) ip route shows packet paths and your default gateway. Before any security exercise, know where you are on the map.",
          },
          expectedOutput:
            "lo               UNKNOWN        127.0.0.1/8 ::1/128\neth0             UP             10.10.10.10/24\ndefault via 10.10.10.1 dev eth0 proto static\n10.10.10.0/24 dev eth0 proto kernel scope link src 10.10.10.10",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق مختبرك من أول يوم",
            en: "Tip: document your lab from day one",
          },
          body: {
            ar: "ارسم خريطة آلاتك وعناوينها في ملف؛ كل درس قادم يضيف طبقة على الخريطة نفسها.",
            en: "Draw your machines and addresses in a file; every coming lesson adds a layer to the same map.",
          },
        },
      },
      {
        title: {
          ar: "خريطة الكورس: أربع وحدات بأربعة أسئلة",
          en: "Course map: four units, four questions",
        },
        paragraphs: {
          ar: [
            "الوحدة 1 الرؤية: طبقات وعناوين والتقاط حزم Wireshark/tcpdump. الوحدة 2 البوابات: جدار وpfSense وNGFW وتجزئة و802.1X ولاسلكي. الوحدة 3 الكشف والأنفاق: IDS/IPS وSnort وSuricata وZeek وVPN/IPsec. الوحدة 4 الدفاع والتشغيل: DNS وبريد وDDoS ومراقبة وتحصين واستجابة ومشروع ختامي.",
            "في النهاية تصمم شبكة شركة صغيرة كاملة وتدققها بروبرك 100 نقطة، وتخرج بمهارة مهندس أمن شبكات مبتدئ حقيقي لا حافظ أسماء أدوات.",
          ],
          en: [
            "Unit 1 visibility: layers, addressing, Wireshark/tcpdump capture. Unit 2 gates: firewall, pfSense, NGFW, segmentation, 802.1X, wireless. Unit 3 detection and tunnels: IDS/IPS, Snort, Suricata, Zeek, VPN/IPsec. Unit 4 defense and operations: DNS, email, DDoS, monitoring, hardening, response, capstone.",
            "At the end you design and audit a complete small-company network with a 100-point rubric, leaving with real junior network-security engineering skill, not memorized tool names.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: فيديو مقدمة الكورس",
            en: "Note: course intro video",
          },
          body: {
            ar: "يُنتج فيديو مقدمة لهذا الكورس قبل دروسه وفق قاعدة المنصة، ويُوثّق في متتبع الإكمال حتى يجهز.",
            en: "An intro video for this course is produced before its lessons per platform rule and tracked in the completion tracker until ready.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التدرب على شبكة حقيقية «لأنه مجرد ping»",
          en: "Mistake: practicing on a real network 'because it is just ping'",
        },
        body: {
          ar: "حتى الفحص الخفيف بلا تصريح قد يُعد وصولًا غير مصرح؛ المختبر المعزول يغنيك تمامًا.",
          en: "Even light probing without permission can count as unauthorized access; the isolated lab fully suffices.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدار ناري واحد = شبكة آمنة",
          en: "Mistake: one firewall equals a secure network",
        },
        body: {
          ar: "الهوية المسروقة تمر من الباب الشرعي؛ تحتاج تجزئة وكشفًا ومراقبة فوق الجدار.",
          en: "A stolen identity passes the legitimate door; you need segmentation, detection, and monitoring above the firewall.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: مختبر متصل بالإنترنت وبيتك معًا",
          en: "Mistake: lab bridged to internet and home together",
        },
        body: {
          ar: "الجسر (Bridged) يلغي العزل؛ استخدم Host-Only أو Internal وتحقق بالعنوان والطريق.",
          en: "Bridged mode cancels isolation; use Host-Only or Internal and verify by address and route.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة مختبرك",
          en: "Exercise: map your lab",
        },
        prompt: {
          ar: "ارسم جدول آلات مختبرك: الاسم والعنوان والدور، وتحقق أن لا عنوان من شبكة بيتك بينها.",
          en: "Draw a table of lab machines: name, address, role; verify no home-network address appears.",
        },
        requirements: {
          ar: ["ثلاث آلات على الأقل بعناوين 10.10.10.x."],
          en: ["At least three machines with 10.10.10.x addresses."],
        },
        hint: {
          ar: "ابدأ بـ ip -brief address على كل آلة.",
          en: "Start with ip -brief address on each machine.",
        },
        solution: {
          language: "bash",
          code: "cat > lab-map.txt <<'EOF'\nclient  10.10.10.10  Ubuntu workstation\nserver  10.10.10.20  Ubuntu server (web/DNS practice)\ngateway 10.10.10.1   pfSense (added in unit 2)\nEOF\ncat lab-map.txt",
          explanation: {
            ar: "الخريطة مرجع كل درس قادم.",
            en: "The map references every coming lesson.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شكل الفشل الآمن",
          en: "Exercise: the shape of safe failure",
        },
        prompt: {
          ar: "نفّذ ping لعنوان معملي غير موجود وسجل المخرجات وفسّرها.",
          en: "Ping a nonexistent lab address, record and explain the output.",
        },
        requirements: {
          ar: ["تفسير فقدان 100% وسببه."],
          en: ["Explain 100% loss and its cause."],
        },
        hint: {
          ar: "جرّب 10.10.10.99 داخل المختبر فقط.",
          en: "Try 10.10.10.99 inside the lab only.",
        },
        solution: {
          language: "bash",
          code: 'ping -c 2 -W 1 10.10.10.99; echo "exit=$?"',
          explanation: {
            ar: "لا رد لأن لا جهاز يملك العنوان؛ الفشل معلومة أيضًا.",
            en: "No reply because no device owns the address; failure is information too.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أمن الشبكات طبقات: منع وكشف ومراقبة واستجابة.",
      "المختبر المعزول المصرح فقط هو ميدان كل تدريب.",
      "الحزمة تحمل مصدرًا ووجهة ومنفذًا؛ الأمن يقرر مصيرها.",
      "أول ping ناجح يعني قاعدة آمنة لكل الكورس.",
      "وثّق خريطة مختبرك من اليوم الأول.",
    ],
    takeawaysEn: [
      "Network security is layers: prevent, detect, monitor, respond.",
      "The authorized isolated lab only is every exercise's field.",
      "A packet carries source, destination, port; security decides its fate.",
      "A first successful ping means a safe base for the whole course.",
      "Document your lab map from day one.",
    ],
    glossary: [
      {
        term: "الحزمة (Packet)",
        definition: {
          ar: "رسالة صغيرة تحمل بيانات وعناوين مصدر ووجهة.",
          en: "A small message carrying data and source/destination addresses.",
        },
      },
      {
        term: "المنفذ (Port)",
        definition: {
          ar: "رقم باب خدمة على الجهاز، مثل 443 للويب الآمن.",
          en: "A service door number on a device, e.g. 443 for secure web.",
        },
      },
      {
        term: "الدفاع بعمق (Defense in Depth)",
        definition: {
          ar: "طبقات حماية متعددة بحيث لا يسقط الكل بفشل واحدة.",
          en: "Multiple protection layers so one failure collapses nothing.",
        },
      },
      {
        term: "العزل (Isolation)",
        definition: {
          ar: "شبكة مختبر منفصلة عن الإنترنت والإنتاج.",
          en: "A lab network separated from internet and production.",
        },
      },
      {
        term: "التصريح (Authorization)",
        definition: {
          ar: "إذن مكتوب محدد النطاق من مالك الشبكة.",
          en: "Written, scoped permission from the network owner.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ping -c 4 10.10.10.20",
    quiz: [
      {
        questionAr:
          "طالب يريد تجربة tcpdump على شبكة مقهى «للتعلم فقط». الحكم الصحيح؟",
        questionEn:
          "A student wants to try tcpdump on a café network 'just to learn'. Correct judgment?",
        optionsAr: [
          "ممنوع: لا ملكية ولا تصريح؛ يتدرب في مختبره المعزول",
          "مسموح إن لم يغيّر شيئًا",
          "مسموح لأن tcpdump أداة قراءة",
          "مسموح في ساعات الفراغ",
        ],
        optionsEn: [
          "Forbidden: no ownership or permission; practice in the isolated lab",
          "Allowed if nothing is changed",
          "Allowed because tcpdump only reads",
          "Allowed in off-peak hours",
        ],
        answer: 0,
        explanationAr:
          "الالتقاط على شبكة الغير بلا تصريح انتهاك خصوصية وربما قانون.",
        explanationEn:
          "Capturing on others' networks without permission violates privacy and possibly law.",
      },
      {
        questionAr: "شركة لديها جدار قوي ولا سجلات ولا تنبيهات. أكبر فجوة؟",
        questionEn:
          "A company has a strong firewall but no logs or alerts. Biggest gap?",
        optionsAr: [
          "سرعة الإنترنت",
          "عمى كامل: لن تعرف إن دخل مهاجم بهوية مسروقة",
          "عدد المنافذ",
          "لون الجدار",
        ],
        optionsEn: [
          "Internet speed",
          "Total blindness: it will not know if an attacker entered with a stolen identity",
          "Number of ports",
          "Firewall color",
        ],
        answer: 1,
        explanationAr: "المنع وحده بلا كشف ومراقبة لا يخبرك بما مرّ فعلًا.",
        explanationEn:
          "Prevention alone without detection/monitoring never tells you what actually passed.",
      },
      {
        questionAr:
          "آلة افتراضية بوضع Bridged على شبكة البيت للتدريب الأمني. المشكلة؟",
        questionEn:
          "A VM in Bridged mode on the home network for security practice. The problem?",
        optionsAr: [
          "بطء الآلة",
          "نقص الذاكرة",
          "انعدم العزل: تجاربك تمس أجهزة البيت الحقيقية",
          "غياب واجهة رسومية",
        ],
        optionsEn: [
          "VM slowness",
          "Low memory",
          "Isolation is gone: experiments touch real home devices",
          "No GUI",
        ],
        answer: 2,
        explanationAr: "Host-Only أو Internal هو وضع المختبر الآمن.",
        explanationEn: "Host-Only or Internal is the safe lab mode.",
      },
      {
        questionAr: "مخرجات ping أظهرت 0% packet loss. معناها؟",
        questionEn: "Ping output showed 0% packet loss. Meaning?",
        optionsAr: [
          "الشبكة آمنة تمامًا من الاختراق",
          "الخادم بلا ثغرات",
          "الإنترنت متصل",
          "كل الحزم وصلت وعادت؛ الطريق للخادم المعملي يعمل",
        ],
        optionsEn: [
          "Network is fully hack-proof",
          "Server has no vulnerabilities",
          "Internet is connected",
          "All packets arrived and returned; the path to the lab server works",
        ],
        answer: 3,
        explanationAr: "ping يثبت الوصول فقط، لا الأمان.",
        explanationEn: "Ping proves reachability only, not security.",
      },
    ],
  },
  {
    slug: "osi-tcpip-attack-surface",
    titleAr:
      "طبقات الشبكة وسطح الهجوم (OSI/TCP-IP): أين يختبئ الخطر في كل طبقة؟",
    titleEn:
      "Network layers and attack surface (OSI/TCP-IP): where danger hides in each layer",
    summaryAr:
      "نموذج الطبقات من الكابل إلى التطبيق، ولكل طبقة هجومها الشهير ودفاعها: انتحال ARP، تجويع DHCP، تسميم DNS، مسح منافذ، وحقن تطبيقات — كلها فهمًا دفاعيًا داخل المختبر.",
    summaryEn:
      "The layer model from cable to application, each layer's famous attack and defense: ARP spoofing, DHCP starvation, DNS poisoning, port scanning, application injection—all defensive understanding inside the lab.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/products/security/what-is-network-security.html",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "ترتيب طبقات TCP/IP الأربع وربط كل بروتوكول بطبقته.",
      "ربط كل طبقة بسطح هجومها ودفاعها الأساسي.",
      "قراءة تغليف الحزمة (Encapsulation) من التطبيق للكابل.",
      "تفسير لماذا دفاع طبقة لا يغني عن أخرى.",
      "تشخيص مشكلة شبكية بتحديد طبقتها أولًا.",
    ],
    objectivesEn: [
      "Order the four TCP/IP layers and place each protocol.",
      "Tie each layer to its attack surface and core defense.",
      "Read packet encapsulation from application to cable.",
      "Explain why one layer's defense never replaces another's.",
      "Diagnose a network problem by locating its layer first.",
    ],
    explanationAr: [
      "الطبقات تقسيم عمل: التطبيق (HTTP/DNS) يطلب، النقل (TCP/UDP) يسلّم للباب الصحيح، الإنترنت (IP) يوجّه بين الشبكات، والرابط (Ethernet/Wi-Fi) ينقل داخل الشبكة المحلية. كل طبقة تثق بما تحتها — وهذه الثقة هي سطح الهجوم.",
      "أمثلة: ARP بلا مصادقة فيُنتحل، DNS بلا توقيع فيُسمّم، TCP يفتح أبوابًا تُمسح، والتطبيق يقبل مدخلات تُحقن. الدفاع يطابق الطبقة: فحص ARP ديناميكي، DNSSEC، جدار منافذ، وتحقق مدخلات.",
      "التغليف (Encapsulation): بيانات التطبيق تُلفّ بترويسة نقل ثم IP ثم Ethernet كظرف داخل ظرف. عند الالتقاط لاحقًا ستفك الأظرف بالترتيب العكسي وتقرأ كل طبقة.",
    ],
    explanationEn: [
      "Layers divide labor: application (HTTP/DNS) requests, transport (TCP/UDP) delivers to the right door, internet (IP) routes between networks, link (Ethernet/Wi-Fi) moves within the local network. Each layer trusts the one below—and that trust is the attack surface.",
      "Examples: ARP has no authentication so it is spoofed, unsigned DNS is poisoned, TCP opens doors that get scanned, applications accept inputs that get injected. Defense matches the layer: Dynamic ARP Inspection, DNSSEC, port firewalling, input validation.",
      "Encapsulation: application data is wrapped in transport, then IP, then Ethernet headers—envelope in envelope. When capturing later you will unwrap in reverse and read each layer.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — انظر طبقات جهازك",
          en: "Start here: easy example—see your device's layers",
        },
        paragraphs: {
          ar: [
            "أمر واحد يعرض عناوينك وطرقك ومنافذك المفتوحة: ثلاث طبقات في شاشة واحدة داخل مختبرك.",
            "كل منفذ LISTEN باب يستمع؛ اسأل عن كل باب: هل أحتاجه فعلًا؟ هذا سؤال أمن الشبكات الأول.",
          ],
          en: [
            "One command set shows addresses, routes, and open ports: three layers on one screen inside your lab.",
            "Every LISTEN port is a listening door; ask of each: do I truly need it? That is network security's first question.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ip -brief address\nss -tuln",
          explanation: {
            ar: "(1) ip يعرض طبقة الإنترنت: عنوانك المعملي. (2) ss -tuln يعرض أبواب TCP/UDP المستمعة رقميًا. (3) كل سطر خدمة مكشوفة على شبكتك المعزولة؛ ما لا تحتاجه يُغلق.",
            en: "(1) ip shows the internet layer: your lab address. (2) ss -tuln lists listening TCP/UDP doors numerically. (3) Each line is an exposed service on your isolated network; close what you do not need.",
          },
          expectedOutput:
            "eth0  UP  10.10.10.10/24\nNetid State  Local Address:Port\ntcp   LISTEN 0.0.0.0:22\ntcp   LISTEN 127.0.0.1:631\nudp   UNCONN 0.0.0.0:68",
        },
        table: {
          title: {
            ar: "قرار: هجوم كل طبقة ودفاعها",
            en: "Decision: each layer's attack and defense",
          },
          headers: {
            ar: ["الطبقة", "الهجوم الشهير", "الدفاع"],
            en: ["Layer", "Famous attack", "Defense"],
          },
          rows: [
            {
              cellsAr: [
                "الرابط Ethernet/ARP",
                "انتحال ARP وتجويع DHCP",
                "DAI + DHCP Snooping + Port Security",
              ],
              cellsEn: [
                "Link Ethernet/ARP",
                "ARP spoofing, DHCP starvation",
                "DAI + DHCP snooping + port security",
              ],
            },
            {
              cellsAr: [
                "الإنترنت IP",
                "انتحال عنوان وتجزئة خبيثة",
                "Anti-spoofing وuRPF وترشيح حافة",
              ],
              cellsEn: [
                "Internet IP",
                "Address spoofing, malicious fragmentation",
                "Anti-spoofing, uRPF, edge filtering",
              ],
            },
            {
              cellsAr: [
                "النقل TCP/UDP",
                "مسح منافذ وإغراق SYN",
                "جدار حالتي وحدود معدل وSYN cookies",
              ],
              cellsEn: [
                "Transport TCP/UDP",
                "Port scanning, SYN flood",
                "Stateful firewall, rate limits, SYN cookies",
              ],
            },
            {
              cellsAr: [
                "التطبيق HTTP/DNS",
                "حقن وتسميم DNS وتصيد",
                "WAF وتحقق مدخلات وDNSSEC",
              ],
              cellsEn: [
                "Application HTTP/DNS",
                "Injection, DNS poisoning, phishing",
                "WAF, input validation, DNSSEC",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الثقة بين الطبقات",
            en: "Note: trust between layers",
          },
          body: {
            ar: "كل طبقة تصدق ما تحتها؛ تأمين طبقة واحدة يترك أبواب البقية مفتوحة.",
            en: "Each layer believes the one below; securing one leaves the others' doors open.",
          },
        },
      },
      {
        title: {
          ar: "التغليف: ظرف داخل ظرف",
          en: "Encapsulation: envelope in envelope",
        },
        paragraphs: {
          ar: [
            "طلب ويب يبدأ نص HTTP، يضيف TCP رقم منفذ وتسلسلًا، يضيف IP عنواني مصدر ووجهة، يضيف Ethernet عنواني MAC محليين. كل جهاز وسيط يقرأ ظرفه فقط.",
            "أمنيًا: الجدار يقرأ حتى النقل غالبًا، وNGFW يصعد للتطبيق، وIDS يفك الكل. كلما صعدت طبقة رأيت أكثر ودفعت أداءً أكثر.",
          ],
          en: [
            "A web request starts as HTTP text; TCP adds ports and sequence; IP adds source/destination; Ethernet adds local MAC addresses. Each intermediate device reads only its envelope.",
            "Security-wise: a firewall usually reads up to transport, NGFW climbs to application, IDS unwraps all. Higher layer, more visibility, more performance cost.",
          ],
        },
        code: {
          language: "bash",
          snippet: "curl -sI http://10.10.10.20 | head -3",
          explanation: {
            ar: "(1) curl يرسل طلب HTTP لخادمك المعملي. (2) ‎-I‎ يطلب الترويسات فقط. (3) ‎head -3‎ يعرض أول ثلاثة أسطر: حالة الخادم ونوعه. طبقة تطبيق كاملة في أمر واحد.",
            en: "(1) curl sends an HTTP request to your lab server. (2) -I asks headers only. (3) head -3 shows three lines: server status and type. A full application layer in one command.",
          },
          expectedOutput:
            "HTTP/1.1 200 OK\nServer: nginx/1.24.0 (Ubuntu)\nContent-Type: text/html",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شخّص بالطبقة",
            en: "Tip: diagnose by layer",
          },
          body: {
            ar: "لا IP؟ مشكلة رابط/عنونة. IP ولا منفذ؟ نقل/جدار. منفذ ولا محتوى؟ تطبيق. الترتيب يوفر ساعات.",
            en: "No IP? Link/addressing. IP but no port? Transport/firewall. Port but no content? Application. Order saves hours.",
          },
        },
      },
      {
        title: {
          ar: "سطح الهجوم خريطة لا قائمة خوف",
          en: "Attack surface is a map, not a fear list",
        },
        paragraphs: {
          ar: [
            "سطح الهجوم (Attack Surface) كل ما يستطيع مهاجم لمسه: منافذ مفتوحة، بروتوكولات بلا مصادقة، خدمات منسية. تقليصه أول دفاع: أغلق، حدّث، ووثّق ما بقي ولماذا.",
            "في مختبرك: أوقف خدمة لا تحتاجها وأعد ss لتتأكد أن الباب اختفى. هذه الحلقة — رصد، قرار، تحقق — هي عمل مهندس الأمن اليومي.",
          ],
          en: [
            "Attack surface is everything an attacker can touch: open ports, unauthenticated protocols, forgotten services. Shrinking it is the first defense: close, patch, document what remains and why.",
            "In your lab: stop an unneeded service and rerun ss to confirm the door vanished. This loop—observe, decide, verify—is the security engineer's daily work.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه مختبر",
            en: "Lab warning",
          },
          body: {
            ar: "مسح المنافذ والانتحال يُفهمان دفاعيًا ويُمارسان داخل مختبرك المصرح المعزول فقط.",
            en: "Port scanning and spoofing are understood defensively and practiced only inside your authorized isolated lab.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تأمين التطبيق ونسيان الرابط",
          en: "Mistake: securing the app, forgetting the link",
        },
        body: {
          ar: "انتحال ARP داخل الشبكة المحلية يمر تحت تطبيق آمن تمامًا.",
          en: "ARP spoofing inside the LAN passes beneath a perfectly secure app.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منافذ مفتوحة «احتياطًا»",
          en: "Mistake: ports open 'just in case'",
        },
        body: {
          ar: "كل باب مستمع سطح هجوم يحتاج تحديثًا ومراقبة أو إغلاقًا.",
          en: "Every listening door is attack surface needing patching, monitoring, or closure.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خلط MAC وIP",
          en: "Mistake: confusing MAC and IP",
        },
        body: {
          ar: "MAC عنوان محلي للرابط، IP عنوان منطقي بين الشبكات؛ الدفاع يختلف باختلافهما.",
          en: "MAC is the local link address, IP the logical inter-network address; defenses differ accordingly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد أبواب مختبرك",
          en: "Exercise: inventory your lab doors",
        },
        prompt: {
          ar: "شغّل ss -tuln ووثّق كل منفذ: الخدمة، هل تحتاجها، القرار.",
          en: "Run ss -tuln and document each port: service, needed?, decision.",
        },
        requirements: {
          ar: ["قرار مكتوب لكل منفذ."],
          en: ["A written decision per port."],
        },
        hint: {
          ar: "ss -tulpn يضيف اسم العملية بصلاحية sudo داخل مختبرك.",
          en: "ss -tulpn adds process names with sudo in your lab.",
        },
        solution: {
          language: "bash",
          code: "ss -tuln > ports.txt && cat ports.txt",
          explanation: {
            ar: "الجرد قبل الإغلاق يمنع كسر خدمة تحتاجها.",
            en: "Inventory before closing prevents breaking a needed service.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طبقة كل عطل",
          en: "Exercise: layer of each fault",
        },
        prompt: {
          ar: "صنّف: كابل مفصول، عنوان IP خاطئ، منفذ مغلق بجدار، خطأ 500 من التطبيق.",
          en: "Classify: unplugged cable, wrong IP, firewall-closed port, app 500 error.",
        },
        requirements: {
          ar: ["طبقة وسبب لكل حالة."],
          en: ["Layer and reason per case."],
        },
        hint: {
          ar: "اصعد من الأسفل دائمًا.",
          en: "Always climb from the bottom.",
        },
        solution: {
          language: "bash",
          code: "printf 'cable=link\\nwrong-ip=internet\\nclosed-port=transport\\nhttp500=application\\n'",
          explanation: {
            ar: "التشخيص بالطبقة منهج لا تخمين.",
            en: "Layer diagnosis is method, not guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل طبقة تثق بما تحتها؛ الثقة سطح هجوم.",
      "الدفاع يطابق طبقة الهجوم.",
      "تقليص سطح الهجوم أول دفاع وأرخصه.",
      "التغليف ظرف داخل ظرف يُفك بالعكس.",
      "شخّص الأعطال من الطبقة السفلى صعودًا.",
    ],
    takeawaysEn: [
      "Each layer trusts below; trust is attack surface.",
      "Defense matches the attack's layer.",
      "Shrinking attack surface is the first, cheapest defense.",
      "Encapsulation is envelopes unwrapped in reverse.",
      "Diagnose faults from the bottom layer up.",
    ],
    glossary: [
      {
        term: "سطح الهجوم (Attack Surface)",
        definition: {
          ar: "كل ما يستطيع مهاجم الوصول إليه ولمسه.",
          en: "Everything an attacker can reach and touch.",
        },
      },
      {
        term: "التغليف (Encapsulation)",
        definition: {
          ar: "لفّ البيانات بترويسات طبقة فوق طبقة.",
          en: "Wrapping data in layer-by-layer headers.",
        },
      },
      {
        term: "انتحال ARP (ARP Spoofing)",
        definition: {
          ar: "ادعاء عنوان MAC كاذب لاعتراض حركة محلية.",
          en: "Claiming a false MAC to intercept local traffic.",
        },
      },
      {
        term: "مسح المنافذ (Port Scanning)",
        definition: {
          ar: "استكشاف الأبواب المستمعة على جهاز.",
          en: "Probing listening doors on a device.",
        },
      },
      {
        term: "عنوان MAC",
        definition: {
          ar: "معرّف بطاقة الشبكة داخل الشبكة المحلية.",
          en: "Network card identifier inside the local network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ip -brief address\nss -tuln",
    quiz: [
      {
        questionAr: "حركة داخل مكتب تُعترض بادعاء MAC البوابة. الطبقة والدفاع؟",
        questionEn:
          "Office traffic is intercepted by claiming the gateway MAC. Layer and defense?",
        optionsAr: [
          "رابط؛ Dynamic ARP Inspection مع DHCP Snooping",
          "تطبيق؛ WAF",
          "نقل؛ SYN cookies",
          "إنترنت؛ DNSSEC",
        ],
        optionsEn: [
          "Link; Dynamic ARP Inspection with DHCP snooping",
          "Application; WAF",
          "Transport; SYN cookies",
          "Internet; DNSSEC",
        ],
        answer: 0,
        explanationAr: "انتحال ARP هجوم رابط محلي ودفاعه فحص ARP الديناميكي.",
        explanationEn: "ARP spoofing is a local link attack; DAI defends it.",
      },
      {
        questionAr: "خادم يرد ping ولا يفتح منفذ 443. أين تبدأ؟",
        questionEn:
          "Server answers ping but port 443 will not open. Where start?",
        optionsAr: [
          "الكابل مفصول حتمًا",
          "طبقة النقل: خدمة متوقفة أو جدار يغلق المنفذ",
          "DNS مسموم",
          "المتصفح قديم",
        ],
        optionsEn: [
          "Cable surely unplugged",
          "Transport: service down or firewall closing the port",
          "DNS poisoned",
          "Browser old",
        ],
        answer: 1,
        explanationAr: "وصول IP يعمل؛ المشكلة فوقه عند الباب.",
        explanationEn:
          "IP reachability works; the problem is above it at the door.",
      },
      {
        questionAr: "لماذا لا يكفي WAF وحده لحماية شبكة؟",
        questionEn: "Why is a WAF alone insufficient to protect a network?",
        optionsAr: [
          "لأنه بطيء دائمًا",
          "لأنه لا يعمل إلا ليلًا",
          "يحمي طبقة التطبيق فقط ويترك الرابط والنقل والهوية",
          "لأنه يلغي الجدار",
        ],
        optionsEn: [
          "It is always slow",
          "It works only at night",
          "It guards only the application layer, leaving link, transport, identity",
          "It cancels the firewall",
        ],
        answer: 2,
        explanationAr: "دفاع طبقة لا يغني عن بقية الطبقات.",
        explanationEn: "One layer's defense never replaces the rest.",
      },
      {
        questionAr: "أمر ss أظهر LISTEN على 0.0.0.0:22 في مختبرك. معناه؟",
        questionEn: "ss showed LISTEN on 0.0.0.0:22 in your lab. Meaning?",
        optionsAr: [
          "الجهاز مخترق حتمًا",
          "المنفذ مغلق",
          "لا خدمة تعمل",
          "خدمة SSH تستمع على كل الواجهات؛ باب يحتاج قرارًا واعيًا",
        ],
        optionsEn: [
          "Device surely hacked",
          "Port is closed",
          "No service running",
          "SSH listens on all interfaces; a door needing a conscious decision",
        ],
        answer: 3,
        explanationAr: "0.0.0.0 تعني كل الواجهات؛ الجرد والقرار واجبان.",
        explanationEn: "0.0.0.0 means all interfaces; inventory and decide.",
      },
    ],
  },
  {
    slug: "addressing-subnetting-vlan-security",
    titleAr:
      "العنونة والتقسيم وVLAN (Subnetting & VLANs): حدود أمنية تُرسم بالعناوين",
    titleEn:
      "Addressing, subnetting, and VLANs: security boundaries drawn with addresses",
    summaryAr:
      "IPv4 وCIDR وتقسيم الشبكات الفرعية وVLAN كحدود عزل: شبكة موظفين وخوادم وضيوف وإدارة لا تختلط، وحساب عناوين سهل سطرًا سطرًا داخل المختبر.",
    summaryEn:
      "IPv4, CIDR, subnetting, and VLANs as isolation boundaries: staff, servers, guests, and management never mix, with easy line-by-line address math inside the lab.",
    duration: "80 دقيقة",
    source: "https://datatracker.ietf.org/doc/html/rfc1918",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "قراءة CIDR وحساب حجم الشبكة الفرعية ومداها.",
      "تقسيم شبكة شركة إلى فرعيات بأدوار أمنية.",
      "شرح VLAN والجذع 802.1Q وعلاقتهما بالعزل.",
      "التمييز بين عناوين خاصة RFC1918 وعامة.",
      "تصميم خطة عناوين مختبر بأربع مناطق.",
    ],
    objectivesEn: [
      "Read CIDR and compute subnet size and range.",
      "Split a company network into role-based subnets.",
      "Explain VLANs and 802.1Q trunks and their isolation role.",
      "Distinguish RFC1918 private from public addresses.",
      "Design a four-zone lab addressing plan.",
    ],
    explanationAr: [
      "عنوان IPv4 أربع خانات، وقناع CIDR مثل /24 يقول كم بتًا للشبكة وكم للأجهزة: /24 تعني 256 عنوانًا. التقسيم (Subnetting) قطع شبكة كبيرة فرعيات صغيرة لكل دور: موظفون، خوادم، ضيوف، إدارة.",
      "VLAN شبكة محلية افتراضية داخل المحول نفسه: أجهزة VLAN الضيوف لا ترى VLAN الخوادم ولو اشتركت الكابلات، والجذع (Trunk 802.1Q) يحمل عدة VLAN موسومة بين المحولات. العزل بالتصميم قبل أي جدار.",
      "العناوين الخاصة 10/8 و172.16/12 و192.168/16 لا تُوجّه على الإنترنت؛ مختبرك 10.10.10.0/24 منها. الخلط بين خاص وعام سبب كشف خوادم داخلية بالخطأ.",
    ],
    explanationEn: [
      "An IPv4 address has four octets; a CIDR mask like /24 says how many bits are network vs hosts: /24 means 256 addresses. Subnetting cuts a big network into small role subnets: staff, servers, guests, management.",
      "A VLAN is a virtual LAN inside the same switch: guest-VLAN devices cannot see server-VLAN devices despite shared cables, and an 802.1Q trunk carries several tagged VLANs between switches. Isolation by design before any firewall.",
      "Private ranges 10/8, 172.16/12, 192.168/16 never route on the internet; your lab 10.10.10.0/24 is one. Confusing private with public accidentally exposes internal servers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — احسب شبكتك بـPython",
          en: "Start here: easy example—compute your subnet with Python",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسطر تخبرك مدى شبكتك المعملي كاملًا. غيّر /24 إلى /26 ولاحظ كيف يصغر المدى.",
            "الحساب اليدوي: 32-24=8 بتات أجهزة، 2^8=256 عنوانًا، الصالح منها 254 بعد الشبكة والبث.",
          ],
          en: [
            "Three lines tell your whole lab range. Change /24 to /26 and watch the range shrink.",
            "By hand: 32-24=8 host bits, 2^8=256 addresses, 254 usable after network and broadcast.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nnet = ipaddress.ip_network('10.10.10.0/24')\nprint(net, net.num_addresses)\nprint(net.network_address, net.broadcast_address)",
          explanation: {
            ar: "(1) استيراد مكتبة العناوين القياسية. (2) بناء شبكة من نص CIDR. (3) طباعة الشبكة وعدد عناوينها. (4) طباعة أول عنوان (الشبكة) وآخره (البث). جرّب /26 لترى 64 عنوانًا.",
            en: "(1) Import the standard addressing library. (2) Build a network from CIDR text. (3) Print network and address count. (4) Print first (network) and last (broadcast). Try /26 for 64 addresses.",
          },
          expectedOutput: "10.10.10.0/24 256\n10.10.10.0 10.10.10.255",
        },
        table: {
          title: {
            ar: "قرار: حجم الفرعية لكل دور",
            en: "Decision: subnet size per role",
          },
          headers: {
            ar: ["الدور", "الحجم المقترح", "السبب"],
            en: ["Role", "Suggested size", "Reason"],
          },
          rows: [
            {
              cellsAr: ["موظفون 120 جهازًا", "/24 (254)", "نمو مريح بلا إسراف"],
              cellsEn: [
                "Staff, 120 devices",
                "/24 (254)",
                "Comfortable growth, no waste",
              ],
            },
            {
              cellsAr: ["خوادم 12 خادمًا", "/27 (30)", "سطح صغير مضبوط"],
              cellsEn: [
                "Servers, 12 hosts",
                "/27 (30)",
                "Small controlled surface",
              ],
            },
            {
              cellsAr: ["إدارة أجهزة 6", "/29 (6)", "أضيق حد ممكن"],
              cellsEn: [
                "Device management, 6",
                "/29 (6)",
                "Narrowest possible",
              ],
            },
            {
              cellsAr: [
                "ضيوف متغيرون",
                "/23 (510) معزولة",
                "عدد كبير بلا وصول داخلي",
              ],
              cellsEn: [
                "Variable guests",
                "/23 (510) isolated",
                "Many hosts, no internal access",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الحجم أمن",
            en: "Note: size is security",
          },
          body: {
            ar: "فرعية أكبر من الحاجة عناوين فارغة لمهاجم يختبئ فيها؛ صغّر ووثّق.",
            en: "An oversized subnet is empty addresses for an attacker to hide in; shrink and document.",
          },
        },
      },
      {
        title: {
          ar: "VLAN: جدران داخل المحول",
          en: "VLANs: walls inside the switch",
        },
        paragraphs: {
          ar: [
            "كل منفذ محول يُسند VLAN: مكتب الموظفين 10، الخوادم 20، الضيوف 30، الإدارة 99. الحركة بين VLAN تمر بجدار أو موجه يقرر، لا مباشرة.",
            "أخطاء قاتلة: VLAN إدارة هي الافتراضية 1، جذع يسمح بكل VLAN، ومنافذ غير مستخدمة مفعلة. أغلق وقيّد ووثّق.",
          ],
          en: [
            "Each switch port joins a VLAN: staff 10, servers 20, guests 30, management 99. Inter-VLAN traffic passes a deciding firewall/router, never directly.",
            "Fatal mistakes: management on default VLAN 1, trunks allowing all VLANs, unused ports enabled. Shut, restrict, document.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# مثال إعداد محول (مفهومي، داخل مختبرك)\n# vlan 10 staff / vlan 20 servers / vlan 30 guests / vlan 99 mgmt\nprintf 'VLAN10 staff 10.10.10.0/24\\nVLAN20 servers 10.10.20.0/24\\nVLAN30 guests 10.10.30.0/23\\nVLAN99 mgmt 10.10.99.0/29\\n'",
          explanation: {
            ar: "(1) تعليق يوضح أن هذا نموذج مفاهيمي لمختبرك. (2) printf يطبع خطة VLAN والعناوين. الخطة المكتوبة قبل الإعداد تمنع العشوائية.",
            en: "(1) A comment marks this a conceptual lab model. (2) printf prints the VLAN/address plan. A written plan before configuration prevents chaos.",
          },
          expectedOutput:
            "VLAN10 staff 10.10.10.0/24\nVLAN20 servers 10.10.20.0/24\nVLAN30 guests 10.10.30.0/23\nVLAN99 mgmt 10.10.99.0/29",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: VLAN ليست جدارًا كاملًا",
            en: "Warning: a VLAN is not a full firewall",
          },
          body: {
            ar: "VLAN تعزل البث والرابط؛ القرار بين المناطق يحتاج جدارًا بقواعد صريحة.",
            en: "VLANs isolate broadcast/link; inter-zone decisions need a firewall with explicit rules.",
          },
        },
      },
      {
        title: {
          ar: "خطة عناوين تُدقق",
          en: "An auditable addressing plan",
        },
        paragraphs: {
          ar: [
            "خطة جيدة: لكل منطقة اسم ورقم VLAN وفرعية وبوابة ومالك وسبب. عند حادث تعرف من العنوان وحده أين الجهاز وما دوره.",
            "احجز عناوين ثابتة للخوادم والبوابات، ووثّق نطاقات DHCP، ولا تتداخل الفرعيات أبدًا.",
          ],
          en: [
            "A good plan: each zone has name, VLAN id, subnet, gateway, owner, purpose. In an incident the address alone tells where a device is and its role.",
            "Reserve static addresses for servers/gateways, document DHCP ranges, never overlap subnets.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: العنوان هوية",
            en: "Tip: address is identity",
          },
          body: {
            ar: "صمّم العناوين بحيث يقرأ المحقق المنطقة من الرقم الثالث وحده.",
            en: "Design addressing so an investigator reads the zone from the third octet alone.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة واحدة مسطحة للكل",
          en: "Mistake: one flat network for everyone",
        },
        body: {
          ar: "ضيف أو جهاز مصاب يصل لكل شيء؛ التجزئة بالفرعيات وVLAN أول عزل.",
          en: "A guest or infected device reaches everything; subnet/VLAN segmentation is first isolation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تداخل فرعيات",
          en: "Mistake: overlapping subnets",
        },
        body: {
          ar: "التداخل يكسر التوجيه ويخلق مسارات غامضة يستغلها مهاجم.",
          en: "Overlap breaks routing and creates ambiguous paths an attacker exploits.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إدارة على VLAN 1 الافتراضية",
          en: "Mistake: management on default VLAN 1",
        },
        body: {
          ar: "VLAN 1 تحمل حركة تحكم وتُستهدف؛ انقل الإدارة لرقم مخصص مقيد.",
          en: "VLAN 1 carries control traffic and is targeted; move management to a restricted dedicated id.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قسّم /24 أربعًا",
          en: "Exercise: split a /24 into four",
        },
        prompt: {
          ar: "قسّم 10.10.10.0/24 إلى أربع /26 واكتب مدى كل واحدة بـPython.",
          en: "Split 10.10.10.0/24 into four /26s and print each range with Python.",
        },
        requirements: {
          ar: ["أربع فرعيات بلا تداخل."],
          en: ["Four non-overlapping subnets."],
        },
        hint: {
          ar: "ip_network(...).subnets(new_prefix=26)",
          en: "ip_network(...).subnets(new_prefix=26)",
        },
        solution: {
          language: "python",
          code: "import ipaddress\nfor n in ipaddress.ip_network('10.10.10.0/24').subnets(new_prefix=26):\n    print(n, n.network_address, n.broadcast_address)",
          explanation: {
            ar: "كل /26 تحمل 64 عنوانًا.",
            en: "Each /26 holds 64 addresses.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة مناطق شركة",
          en: "Exercise: company zone plan",
        },
        prompt: {
          ar: "صمم خطة موظفين/خوادم/ضيوف/إدارة بـVLAN وفرعية وبوابة لكل منطقة.",
          en: "Design staff/servers/guests/management with VLAN, subnet, gateway each.",
        },
        requirements: {
          ar: ["لا تداخل وإدارة أضيق فرعية."],
          en: ["No overlap; management narrowest."],
        },
        hint: {
          ar: "ابدأ بالإدارة الأصغر.",
          en: "Start with smallest management.",
        },
        solution: {
          language: "bash",
          code: "printf 'staff v10 10.10.10.0/24 gw .1\\nservers v20 10.10.20.0/27 gw .1\\nguests v30 10.10.30.0/23 gw .1\\nmgmt v99 10.10.99.0/29 gw .1\\n'",
          explanation: {
            ar: "خطة قابلة للتدقيق من أول نظرة.",
            en: "A plan auditable at a glance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CIDR يحدد حجم الفرعية ومداها بدقة.",
      "VLAN عزل رابط؛ الجدار يقرر بين المناطق.",
      "العناوين الخاصة لا تُوجّه على الإنترنت.",
      "صغّر الفرعيات ووثّق مالك كل منطقة.",
      "العنوان المصمم جيدًا هوية للتحقيق.",
    ],
    takeawaysEn: [
      "CIDR precisely sets subnet size and range.",
      "VLAN isolates link; firewall decides between zones.",
      "Private addresses never route on the internet.",
      "Shrink subnets and document each zone owner.",
      "A well-designed address is investigative identity.",
    ],
    glossary: [
      {
        term: "CIDR",
        definition: {
          ar: "كتابة القناع بعدد بتات الشبكة مثل /24.",
          en: "Writing the mask as network-bit count, e.g. /24.",
        },
      },
      {
        term: "الشبكة الفرعية (Subnet)",
        definition: {
          ar: "جزء مقسوم من شبكة أكبر بدور محدد.",
          en: "A carved part of a larger network with a role.",
        },
      },
      {
        term: "VLAN",
        definition: {
          ar: "شبكة محلية افتراضية معزولة داخل المحول.",
          en: "An isolated virtual LAN inside the switch.",
        },
      },
      {
        term: "الجذع (Trunk 802.1Q)",
        definition: {
          ar: "رابط يحمل عدة VLAN موسومة بين محولات.",
          en: "A link carrying several tagged VLANs between switches.",
        },
      },
      {
        term: "العناوين الخاصة (RFC1918)",
        definition: {
          ar: "نطاقات داخلية لا تُوجّه على الإنترنت.",
          en: "Internal ranges never routed on the internet.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import ipaddress\nnet = ipaddress.ip_network('10.10.10.0/24')\nprint(net, net.num_addresses)\nprint(net.network_address, net.broadcast_address)",
    quiz: [
      {
        questionAr: "شبكة /27 كم عنوانًا صالحًا للأجهزة؟",
        questionEn: "A /27 network: how many usable host addresses?",
        optionsAr: ["30", "32", "62", "14"],
        optionsEn: ["30", "32", "62", "14"],
        answer: 0,
        explanationAr: "2^5=32 ناقص الشبكة والبث = 30.",
        explanationEn: "2^5=32 minus network/broadcast = 30.",
      },
      {
        questionAr:
          "ضيوف على VLAN منفصلة لكن بلا جدار بينها وبين الخوادم. الحكم؟",
        questionEn:
          "Guests on a separate VLAN but no firewall to servers. Verdict?",
        optionsAr: [
          "عزل كامل يكفي",
          "عزل ناقص: القرار بين المناطق يحتاج جدارًا بقواعد",
          "الضيوف آمنون تلقائيًا",
          "VLAN تشفّر الحركة",
        ],
        optionsEn: [
          "Full isolation suffices",
          "Incomplete isolation: inter-zone decisions need a rule firewall",
          "Guests are automatically safe",
          "VLAN encrypts traffic",
        ],
        answer: 1,
        explanationAr: "VLAN تعزل الرابط لا تقرر السياسة.",
        explanationEn: "VLANs isolate link, not policy.",
      },
      {
        questionAr:
          "عنوان 192.168.1.50 يظهر في سجل إنترنت خارجي كمصدر. دلالته؟",
        questionEn:
          "192.168.1.50 appears as source in external internet logs. Meaning?",
        optionsAr: [
          "خادم عام شرعي",
          "عنوان بث",
          "عنوان خاص لا يُوجّه علنًا؛ غالبًا NAT أو تسريب إعداد",
          "خطأ مطبعي حتمًا",
        ],
        optionsEn: [
          "Legitimate public server",
          "Broadcast address",
          "Private address, not publicly routable; likely NAT or config leak",
          "Surely a typo",
        ],
        answer: 2,
        explanationAr: "RFC1918 خاصة؛ ظهورها خارجًا يستحق التحقق.",
        explanationEn:
          "RFC1918 is private; external appearance deserves checking.",
      },
      {
        questionAr: "لماذا إدارة الأجهزة على أضيق فرعية؟",
        questionEn: "Why put device management on the narrowest subnet?",
        optionsAr: [
          "توفير كابلات",
          "تسريع الإنترنت",
          "إخفاء العناوين عن المحقق",
          "تقليص سطح الوصول لأخطر واجهات التحكم",
        ],
        optionsEn: [
          "Save cables",
          "Speed internet",
          "Hide addresses from investigators",
          "Shrink reachability to the most dangerous control interfaces",
        ],
        answer: 3,
        explanationAr: "واجهات الإدارة مفاتيح الشبكة؛ ضيّق بابها.",
        explanationEn:
          "Management interfaces are network keys; narrow their door.",
      },
    ],
  },
];
