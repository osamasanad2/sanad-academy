import type { CourseLesson } from "@/data/course-types";

export const networkSecurityUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "wireshark-packet-analysis",
    titleAr: "تحليل الحزم بـWireshark: عينك على الشبكة داخل المختبر",
    titleEn:
      "Packet analysis with Wireshark: your eyes on the network inside the lab",
    summaryAr:
      "تثبيت Wireshark والتقاط حركة مختبرك المعزول، فلاتر عرض أساسية، تتبع محادثة TCP، وقراءة DNS وHTTP وTLS من الخارج دون فك تشفير — مهارة الرؤية الأولى.",
    summaryEn:
      "Install Wireshark and capture your isolated lab traffic, essential display filters, follow a TCP conversation, and read DNS, HTTP, and TLS from outside without decrypting—the first visibility skill.",
    duration: "85 دقيقة",
    source: "https://www.wireshark.org/docs/wsug_html_chunked/",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تثبيت Wireshark والالتقاط على واجهة المختبر فقط.",
      "استخدام فلاتر عرض: ip.addr وtcp.port وdns وhttp.",
      "تتبع محادثة TCP وقراءة المصافحة الثلاثية.",
      "التمييز بين ما يظهر في HTTP وما يخفيه TLS.",
      "حفظ التقاط pcap وتوثيق ملاحظات تحليل.",
    ],
    objectivesEn: [
      "Install Wireshark and capture only on the lab interface.",
      "Use display filters: ip.addr, tcp.port, dns, http.",
      "Follow a TCP conversation and read the three-way handshake.",
      "Distinguish what HTTP shows from what TLS hides.",
      "Save a pcap capture and document analysis notes.",
    ],
    explanationAr: [
      "Wireshark محلل حزم (Packet Analyzer) يعرض كل حزمة على الواجهة بطبقاتها مفكوكة. الالتقاط على شبكة الغير تنصت؛ في مختبرك المعزول المصرح هو مختبر رؤية شرعي كامل.",
      "فلتر الالتقاط يقرر ما يُحفظ، وفلتر العرض يقرر ما تراه من المحفوظ. ابدأ بلا فلتر التقاط في مختبر صغير، ثم ضيّق العرض: dns، http، tcp.port==443، ip.addr==10.10.10.20.",
      "المصافحة الثلاثية SYN ثم SYN-ACK ثم ACK تفتح TCP؛ بعدها بيانات ثم FIN للإغلاق. رؤية التسلسل بعينك تحول النظرية لمهارة تشخيص: SYN بلا رد يعني بابًا مغلقًا أو جدارًا صامتًا.",
    ],
    explanationEn: [
      "Wireshark is a packet analyzer showing every packet on an interface with layers unwrapped. Capturing on others' networks is eavesdropping; in your authorized isolated lab it is a fully legitimate visibility lab.",
      "Capture filters decide what is saved; display filters decide what you see of the saved. Start unfiltered in a small lab, then narrow display: dns, http, tcp.port==443, ip.addr==10.10.10.20.",
      "The three-way handshake SYN, SYN-ACK, ACK opens TCP; then data, then FIN to close. Seeing the sequence turns theory into diagnosis: SYN with no reply means a closed door or silent firewall.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — التقط ping واحدًا",
          en: "Start here: easy example—capture one ping",
        },
        paragraphs: {
          ar: [
            "ثبّت Wireshark من wireshark.org، اختر واجهة المختبر، ابدأ الالتقاط، نفّذ ping للخادم المعملي، أوقف، واكتب فلتر العرض icmp. سترى طلبًا وردًا لكل حزمة.",
            "انقر حزمة وافتح طبقاتها: Ethernet ثم IP ثم ICMP — التغليف الذي درسته يظهر حيًا.",
          ],
          en: [
            "Install Wireshark from wireshark.org, pick the lab interface, start capture, ping the lab server, stop, and filter icmp. You will see request and reply per packet.",
            "Click a packet and open its layers: Ethernet, IP, ICMP—the encapsulation you studied appears live.",
          ],
        },
        code: {
          language: "bash",
          snippet: "ping -c 2 10.10.10.20\n# Wireshark display filter: icmp",
          explanation: {
            ar: "(1) ping يولّد حزم صدى داخل المختبر. (2) تعليق يذكر فلتر العرض في Wireshark: icmp يعرض الصدى فقط. قارن عدد الحزم الملتقطة بعدد الردود.",
            en: "(1) ping generates echo packets inside the lab. (2) The comment gives the Wireshark display filter: icmp shows echo only. Compare captured count with replies.",
          },
          expectedOutput:
            "64 bytes from 10.10.10.20: icmp_seq=1 ttl=64 time=0.401 ms\n64 bytes from 10.10.10.20: icmp_seq=2 ttl=64 time=0.389 ms",
        },
        table: {
          title: {
            ar: "قرار: فلتر العرض لكل سؤال",
            en: "Decision: display filter per question",
          },
          headers: {
            ar: ["السؤال", "الفلتر", "ماذا ترى"],
            en: ["Question", "Filter", "What you see"],
          },
          rows: [
            {
              cellsAr: ["ماذا طلب DNS؟", "dns", "استعلامات وردود أسماء"],
              cellsEn: ["What did DNS ask?", "dns", "Name queries and answers"],
            },
            {
              cellsAr: [
                "حركة خادمي فقط؟",
                "ip.addr==10.10.10.20",
                "كل حزم الخادم ذهابًا وإيابًا",
              ],
              cellsEn: [
                "Only my server?",
                "ip.addr==10.10.10.20",
                "All server packets both ways",
              ],
            },
            {
              cellsAr: ["ويب آمن؟", "tcp.port==443", "مصافحات TLS بلا محتوى"],
              cellsEn: [
                "Secure web?",
                "tcp.port==443",
                "TLS handshakes, no content",
              ],
            },
            {
              cellsAr: [
                "إعادة إرسال؟",
                "tcp.analysis.retransmission",
                "حزم ضائعة أو مزدحمة",
              ],
              cellsEn: [
                "Retransmissions?",
                "tcp.analysis.retransmission",
                "Lost or congested packets",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه خصوصية",
            en: "Privacy warning",
          },
          body: {
            ar: "الالتقاط داخل مختبرك المصرح المعزول فقط؛ التقاط حركة الغير تنصت محظور أخلاقيًا وقانونيًا.",
            en: "Capture only inside your authorized isolated lab; capturing others' traffic is forbidden eavesdropping, ethically and legally.",
          },
        },
      },
      {
        title: {
          ar: "تتبع محادثة TCP والمصافحة",
          en: "Follow a TCP conversation and the handshake",
        },
        paragraphs: {
          ar: [
            "زر أيمن على حزمة ثم Follow ثم TCP Stream يعرض المحادثة كاملة مرتبة. في HTTP ترى الطلب والرد نصًا؛ في TLS ترى مصافحة ومحتوى مشفرًا لا يُقرأ — وهذا هو المقصود.",
            "ولّد حركة معملية بـcurl لخادمك ثم تتبعها؛ لاحظ SYN وSYN-ACK وACK قبل أي بيانات.",
          ],
          en: [
            "Right-click a packet, Follow, TCP Stream shows the whole ordered conversation. In HTTP you read request/response text; in TLS you see handshake and unreadable encrypted content—as intended.",
            "Generate lab traffic with curl to your server and follow it; notice SYN, SYN-ACK, ACK before any data.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "curl -s http://10.10.10.20/ > /dev/null && echo done\n# Wireshark: http  then Follow > TCP Stream",
          explanation: {
            ar: "(1) curl يطلب صفحة خادمك المعملي ويرمي المحتوى. (2) echo يؤكد الإتمام. (3) في Wireshark فلتر http ثم تتبع المحادثة لقراءة الطلب والرد.",
            en: "(1) curl requests your lab server page and discards content. (2) echo confirms completion. (3) In Wireshark filter http then follow the stream to read request and reply.",
          },
          expectedOutput: "done",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إحصاءات قبل التفاصيل",
            en: "Tip: statistics before details",
          },
          body: {
            ar: "قائمة Statistics ثم Protocol Hierarchy تخبرك بتركيب الحركة قبل الغوص في حزمة واحدة.",
            en: "Statistics then Protocol Hierarchy tells traffic composition before diving into one packet.",
          },
        },
      },
      {
        title: {
          ar: "من الالتقاط إلى قرار أمني",
          en: "From capture to security decision",
        },
        paragraphs: {
          ar: [
            "أسئلة المحلل: من يتكلم مع من؟ على أي منفذ؟ هل البروتوكول متوقع؟ هل الحجم طبيعي؟ حركة DNS ضخمة لاسم غريب أو منفذ غير معتاد ليلًا علامات تستحق التحقيق.",
            "احفظ pcap مع ملاحظة: التاريخ، الواجهة، الفلتر، والاستنتاج. الالتقاط بلا توثيق ذاكرة قصيرة.",
          ],
          en: [
            "Analyst questions: who talks to whom, on which port, is the protocol expected, is volume normal? Huge DNS to a strange name or an unusual port at night deserve investigation.",
            "Save the pcap with a note: date, interface, filter, conclusion. Undocumented capture is short memory.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: TLS يخفي المحتوى لا الوجود",
            en: "Note: TLS hides content, not existence",
          },
          body: {
            ar: "حتى مشفرًا ترى الأطراف والأحجام والتوقيت؛ البيانات الوصفية قصة أيضًا.",
            en: "Even encrypted, you see endpoints, sizes, timing; metadata tells a story too.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الالتقاط على واجهة خاطئة",
          en: "Mistake: capturing on the wrong interface",
        },
        body: {
          ar: "واجهة بيتك ليست مختبرك؛ تحقق من الاسم والعنوان قبل البدء.",
          en: "Your home interface is not your lab; verify name and address first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فلتر عرض بصيغة فلتر التقاط",
          en: "Mistake: display filter in capture syntax",
        },
        body: {
          ar: "للعرض dns وtcp.port==443؛ للالتقاط port 53. خلطهما يفرغ الشاشة.",
          en: "Display uses dns and tcp.port==443; capture uses port 53. Mixing empties the screen.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اعتبار المشفر آمنًا تلقائيًا",
          en: "Mistake: assuming encrypted means safe",
        },
        body: {
          ar: "TLS لخادم مهاجم مشفر أيضًا؛ الوجهة والسلوك يهمان لا التشفير وحده.",
          en: "TLS to an attacker server is also encrypted; destination and behavior matter, not encryption alone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: التقط DNS معمليًا",
          en: "Exercise: capture lab DNS",
        },
        prompt: {
          ar: "التقط أثناء dig لاسم داخل مختبرك ووثّق الاستعلام والرد والزمن.",
          en: "Capture during dig for a lab name; document query, answer, time.",
        },
        requirements: {
          ar: ["فلتر dns وملاحظة مكتوبة."],
          en: ["dns filter and a written note."],
        },
        hint: {
          ar: "dig @10.10.10.20 server.lab داخل المختبر.",
          en: "dig @10.10.10.20 server.lab inside the lab.",
        },
        solution: {
          language: "bash",
          code: "dig @10.10.10.20 server.lab +short",
          explanation: {
            ar: "الرد عنوان خادمك المعملي.",
            en: "The answer is your lab server address.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: HTTP مقابل TLS",
          en: "Exercise: HTTP vs TLS",
        },
        prompt: {
          ar: "قارن ما يظهر في تتبع محادثة HTTP معملية وما يظهر في TLS.",
          en: "Compare a lab HTTP stream with what TLS shows.",
        },
        requirements: {
          ar: ["ثلاثة فروق موثقة."],
          en: ["Three documented differences."],
        },
        hint: {
          ar: "المحتوى، الترويسات، اسم الخادم SNI.",
          en: "Content, headers, SNI server name.",
        },
        solution: {
          language: "bash",
          code: "printf 'HTTP: method+path+body visible\\nTLS: endpoints+SNI+sizes only\\n'",
          explanation: {
            ar: "التشفير يحمي المحتوى لا الوجود.",
            en: "Encryption protects content, not existence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Wireshark رؤية شرعية داخل المختبر المصرح فقط.",
      "فلتر العرض غير فلتر الالتقاط.",
      "المصافحة الثلاثية مفتاح تشخيص TCP.",
      "TLS يخفي المحتوى ويُظهر الوجود والوجهة.",
      "وثّق كل pcap بسؤال واستنتاج.",
    ],
    takeawaysEn: [
      "Wireshark is legitimate visibility inside the authorized lab only.",
      "Display filters differ from capture filters.",
      "The three-way handshake is the TCP diagnosis key.",
      "TLS hides content, shows existence and destination.",
      "Document every pcap with question and conclusion.",
    ],
    glossary: [
      {
        term: "الالتقاط (Capture)",
        definition: {
          ar: "تسجيل الحزم المارة على واجهة لتحليلها.",
          en: "Recording packets passing an interface for analysis.",
        },
      },
      {
        term: "فلتر العرض (Display Filter)",
        definition: {
          ar: "تضييق ما تراه من التقاط محفوظ.",
          en: "Narrowing what you see of a saved capture.",
        },
      },
      {
        term: "المصافحة الثلاثية (Three-Way Handshake)",
        definition: {
          ar: "SYN وSYN-ACK وACK لفتح TCP.",
          en: "SYN, SYN-ACK, ACK opening TCP.",
        },
      },
      {
        term: "pcap",
        definition: {
          ar: "صيغة ملف حفظ الالتقاطات القياسية.",
          en: "Standard capture file format.",
        },
      },
      {
        term: "SNI",
        definition: {
          ar: "اسم الخادم الظاهر في مصافحة TLS.",
          en: "Server name visible in the TLS handshake.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ping -c 2 10.10.10.20\n# Wireshark display filter: icmp",
    quiz: [
      {
        questionAr: "SYN متكرر بلا SYN-ACK لخادم معملي. التفسير الأرجح؟",
        questionEn:
          "Repeated SYN with no SYN-ACK to a lab server. Likeliest reading?",
        optionsAr: [
          "المنفذ مغلق أو جدار يسقط الحزم صامتًا",
          "الخادم سريع جدًا",
          "DNS مسموم",
          "الكابل مثالي",
        ],
        optionsEn: [
          "Port closed or firewall silently dropping",
          "Server too fast",
          "DNS poisoned",
          "Cable perfect",
        ],
        answer: 0,
        explanationAr: "غياب الرد على SYN علامة باب مغلق/ترشيح.",
        explanationEn: "No SYN reply signals closed door/filtering.",
      },
      {
        questionAr: "فلتر عرض حركة خادمك فقط؟",
        questionEn: "Display filter for only your server traffic?",
        optionsAr: [
          "host 10.10.10.20",
          "ip.addr==10.10.10.20",
          "port server",
          "dns only",
        ],
        optionsEn: [
          "host 10.10.10.20",
          "ip.addr==10.10.10.20",
          "port server",
          "dns only",
        ],
        answer: 1,
        explanationAr: "host صيغة فلتر التقاط لا عرض.",
        explanationEn: "host is capture-filter syntax, not display.",
      },
      {
        questionAr: "في TLS ملتقط ترى المحتوى؟",
        questionEn: "In captured TLS do you see content?",
        optionsAr: [
          "نعم كاملًا",
          "كلمات المرور فقط",
          "لا؛ ترى الأطراف وSNI والأحجام والتوقيت",
          "الصور فقط",
        ],
        optionsEn: [
          "Yes fully",
          "Only passwords",
          "No; you see endpoints, SNI, sizes, timing",
          "Only images",
        ],
        answer: 2,
        explanationAr: "التشفير يخفي المحتوى لا البيانات الوصفية.",
        explanationEn: "Encryption hides content, not metadata.",
      },
      {
        questionAr: "أين يصلح الالتقاط تدريبًا؟",
        questionEn: "Where may capture practice run?",
        optionsAr: [
          "شبكة مقهى",
          "شبكة جار",
          "أي شبكة عامة",
          "مختبرك المصرح المعزول فقط",
        ],
        optionsEn: [
          "Café network",
          "Neighbor network",
          "Any public network",
          "Your authorized isolated lab only",
        ],
        answer: 3,
        explanationAr: "التقاط الغير تنصت محظور.",
        explanationEn: "Capturing others is forbidden eavesdropping.",
      },
    ],
  },
  {
    slug: "tcpdump-cli-capture",
    titleAr: "الالتقاط بسطر الأوامر tcpdump: رؤية خفيفة على الخوادم",
    titleEn:
      "Command-line capture with tcpdump: lightweight visibility on servers",
    summaryAr:
      "tcpdump على خادم Linux معملي: فلاتر BPF، حفظ pcap، قراءة مخرجات سطرًا سطرًا، ومتى تختاره بدل Wireshark — داخل المختبر المصرح المعزول فقط.",
    summaryEn:
      "tcpdump on a lab Linux server: BPF filters, saving pcap, reading output line by line, and when to choose it over Wireshark—inside the authorized isolated lab only.",
    duration: "75 دقيقة",
    source: "https://www.tcpdump.org/manpages/tcpdump.1.html",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "تشغيل tcpdump على واجهة المختبر بعدّ محدود.",
      "كتابة فلاتر BPF: host وport وnet وتركيبها.",
      "حفظ pcap وقراءته لاحقًا بـtcpdump وWireshark.",
      "قراءة سطر مخرجات: زمن وعناوين وأعلام TCP.",
      "اختيار tcpdump مقابل Wireshark بوعي.",
    ],
    objectivesEn: [
      "Run tcpdump on the lab interface with a limited count.",
      "Write BPF filters: host, port, net, combined.",
      "Save pcap and read it later with tcpdump and Wireshark.",
      "Read an output line: time, addresses, TCP flags.",
      "Choose tcpdump vs Wireshark consciously.",
    ],
    explanationAr: [
      "الخوادم بلا واجهة رسومية تحتاج عينًا خفيفة: tcpdump يلتقط من الطرفية ويحفظ pcap تحلله لاحقًا في Wireshark. الأداة نفسها على شبكة الغير تنصت؛ مكانها مختبرك المصرح المعزول فقط.",
      "فلاتر BPF لغة صغيرة: host 10.10.10.20، port 53، net 10.10.10.0/24، وتركيب and/or/not. الفلتر الجيد يحفظ ما تحتاجه فقط ويحمي القرص والخصوصية.",
      "سطر المخرجات قصة مضغوطة: زمن، مصدر.منفذ > وجهة.منفذ، أعلام [S] للمصافحة و[P.] للبيانات و[F.] للإغلاق، وأرقام تسلسل وطول. قراءته مهارة تشخيص يومية.",
    ],
    explanationEn: [
      "Headless servers need a light eye: tcpdump captures from the terminal and saves pcap to analyze later in Wireshark. The same tool on others' networks is eavesdropping; its place is your authorized isolated lab only.",
      "BPF filters are a small language: host 10.10.10.20, port 53, net 10.10.10.0/24, combined with and/or/not. A good filter saves only what you need, protecting disk and privacy.",
      "An output line is a compressed story: time, source.port > destination.port, flags [S] handshake, [P.] data, [F.] close, sequence numbers and length. Reading it is a daily diagnosis skill.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — خمس حزم فقط",
          en: "Start here: easy example—only five packets",
        },
        paragraphs: {
          ar: [
            "على خادمك المعملي التقط خمس حزم ICMP فقط ثم توقف تلقائيًا. العدّ المحدود عادة آمنة ضد إغراق الشاشة والقرص.",
            "ولّد ping من العميل أثناء الالتقاط وطابق الأسطر مع الردود.",
          ],
          en: [
            "On your lab server capture only five ICMP packets then stop automatically. A limited count is a safe habit against flooding screen and disk.",
            "Generate ping from the client during capture and match lines to replies.",
          ],
        },
        code: {
          language: "bash",
          snippet: "sudo tcpdump -i eth0 -c 5 icmp",
          explanation: {
            ar: "(1) sudo لأن الالتقاط يحتاج صلاحية داخل مختبرك. (2) ‎-i eth0‎ واجهة المختبر. (3) ‎-c 5‎ خمس حزم ثم توقف. (4) icmp فلتر BPF للصدى فقط.",
            en: "(1) sudo because capture needs privilege inside your lab. (2) -i eth0 the lab interface. (3) -c 5 five packets then stop. (4) icmp BPF filter for echo only.",
          },
          expectedOutput:
            "tcpdump: verbose output suppressed, use -v[v]... for full protocol decode\nlistening on eth0, link-type EN10MB (Ethernet), snapshot length 262144 bytes\n10:15:01.123456 IP 10.10.10.10 > 10.10.10.20: ICMP echo request, id 42, seq 1, length 64\n10:15:01.123890 IP 10.10.10.20 > 10.10.10.10: ICMP echo reply, id 42, seq 1, length 64\n5 packets captured\n5 packets received by filter\n0 packets dropped by kernel",
        },
        table: {
          title: {
            ar: "قرار: فلتر BPF لكل مهمة",
            en: "Decision: BPF filter per task",
          },
          headers: {
            ar: ["المهمة", "الفلتر", "ملاحظة"],
            en: ["Task", "Filter", "Note"],
          },
          rows: [
            {
              cellsAr: ["DNS فقط", "port 53", "استعلامات وردود"],
              cellsEn: ["DNS only", "port 53", "Queries and answers"],
            },
            {
              cellsAr: ["خادمي فقط", "host 10.10.10.20", "ذهابًا وإيابًا"],
              cellsEn: [
                "My server only",
                "host 10.10.10.20",
                "Both directions",
              ],
            },
            {
              cellsAr: [
                "ويب بلا SSH",
                "tcp port 443 and not port 22",
                "تقليل ضجيج الإدارة",
              ],
              cellsEn: [
                "Web without SSH",
                "tcp port 443 and not port 22",
                "Cut management noise",
              ],
            },
            {
              cellsAr: [
                "شبكة المختبر",
                "net 10.10.10.0/24",
                "كل المنطقة المعزولة",
              ],
              cellsEn: [
                "Lab network",
                "net 10.10.10.0/24",
                "Whole isolated zone",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه صلاحية وخصوصية",
            en: "Privilege and privacy warning",
          },
          body: {
            ar: "tcpdump بصلاحية عالية داخل مختبرك المصرح المعزول فقط؛ احفظ أقل ما تحتاج واحذف الالتقاطات القديمة.",
            en: "tcpdump runs privileged inside your authorized isolated lab only; save the minimum and delete old captures.",
          },
        },
      },
      {
        title: {
          ar: "حفظ pcap وقراءته لاحقًا",
          en: "Save pcap and read it later",
        },
        paragraphs: {
          ar: [
            "‎-w file.pcap‎ يحفظ خامًا، و‎-r file.pcap‎ يقرأ لاحقًا بلا شبكة. الملف نفسه يفتح في Wireshark بواجهته الغنية: التقط خفيفًا وحلّل غنيًا.",
            "حدّد حجمًا وعدد ملفات عند الالتقاط الطويل حتى لا يمتلئ قرص خادم إنتاجي أبدًا — وفي المختبر تعلّم العادة.",
          ],
          en: [
            "-w file.pcap saves raw; -r file.pcap reads later offline. The same file opens in Wireshark's rich UI: capture light, analyze rich.",
            "Cap size and file count on long captures so a production disk never fills—and learn the habit in the lab.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "sudo tcpdump -i eth0 -c 20 -w lab-dns.pcap port 53\ntcpdump -r lab-dns.pcap -n | head -4",
          explanation: {
            ar: "(1) التقاط 20 حزمة DNS وحفظها pcap. (2) قراءة الملف دون صلاحية. (3) ‎-n‎ بلا تحليل أسماء حتى لا تولّد حركة جديدة. (4) head يعرض أربعة أسطر.",
            en: "(1) Capture 20 DNS packets to pcap. (2) Read the file unprivileged. (3) -n skips name resolution so no new traffic is generated. (4) head shows four lines.",
          },
          expectedOutput:
            "reading from file lab-dns.pcap, link-type EN10MB (Ethernet)\n10:16:02.111 IP 10.10.10.10.53124 > 10.10.10.20.53: 12345+ A? server.lab. (28)\n10:16:02.112 IP 10.10.10.20.53 > 10.10.10.10.53124: 12345* 1/0/0 A 10.10.10.20 (44)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ‎-n‎ دائمًا أولًا",
            en: "Tip: -n first, always",
          },
          body: {
            ar: "تحليل الأسماء أثناء الالتقاط يولّد DNS ويشوّش القياس؛ الأرقام أولًا والأسماء لاحقًا.",
            en: "Name resolution during capture generates DNS and pollutes measurement; numbers first, names later.",
          },
        },
      },
      {
        title: {
          ar: "قراءة أعلام TCP في سطر",
          en: "Reading TCP flags in one line",
        },
        paragraphs: {
          ar: [
            "‎[S]‎ بداية مصافحة، ‎[S.]‎ ردها، ‎[.]‎ تأكيد، ‎[P.]‎ بيانات مدفوعة، ‎[F.]‎ إغلاق، ‎[R]‎ إعادة تعيين قسرية. تسلسل الأعلام يحكي صحة المحادثة أو موتها.",
            "SYN بلا رد ثم إعادة محاولات متباعدة: جدار صامت أو خادم غائب. RST فوري: باب مغلق يرفض بأدب.",
          ],
          en: [
            "[S] handshake start, [S.] its reply, [.] acknowledgment, [P.] pushed data, [F.] close, [R] forced reset. Flag sequences narrate a conversation's health or death.",
            "SYN unanswered with spaced retries: silent firewall or absent server. Instant RST: a closed door refusing politely.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أداة لكل مكان",
            en: "Note: a tool per place",
          },
          body: {
            ar: "tcpdump على الخادم البعيد، Wireshark على مكتب التحليل، والملف pcap جسر بينهما.",
            en: "tcpdump on the remote server, Wireshark at the analysis desk, pcap bridging them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التقاط بلا عدّ ولا فلتر على خادم مشغول",
          en: "Mistake: unfiltered unlimited capture on a busy server",
        },
        body: {
          ar: "يمتلئ القرص وتضيع الإشارة في الضجيج؛ عدّ وفلتر وحجم دائمًا.",
          en: "Disk fills and signal drowns in noise; always count, filter, cap.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان ‎-n‎ فيتولد DNS",
          en: "Mistake: forgetting -n so DNS is generated",
        },
        body: {
          ar: "تحليل الأسماء يضيف حركة لم تكن في المشكلة الأصلية.",
          en: "Name resolution adds traffic absent from the original problem.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حفظ pcap حساس بلا حماية",
          en: "Mistake: storing sensitive pcap unprotected",
        },
        body: {
          ar: "الالتقاط قد يحمل أسرارًا؛ قيّد الوصول واحذف بعد الحاجة.",
          en: "Captures may carry secrets; restrict access and delete after need.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: التقط DNS واحفظه",
          en: "Exercise: capture and save DNS",
        },
        prompt: {
          ar: "التقط 10 حزم DNS معملية في pcap واقرأها بـ‎-r‎ ووثّق استعلامًا وردًا.",
          en: "Capture 10 lab DNS packets to pcap, read with -r, document a query/answer.",
        },
        requirements: {
          ar: ["ملف pcap وملاحظة."],
          en: ["pcap file and a note."],
        },
        hint: {
          ar: "ولّد dig من العميل أثناء الالتقاط.",
          en: "Generate dig from the client during capture.",
        },
        solution: {
          language: "bash",
          code: "sudo tcpdump -i eth0 -c 10 -w lab.pcap port 53 && tcpdump -r lab.pcap -n",
          explanation: {
            ar: "حفظ وقراءة بلا شبكة حية.",
            en: "Saved and read offline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فك سطر أعلام",
          en: "Exercise: decode a flag line",
        },
        prompt: {
          ar: "اشرح سطرًا فيه [S] ثم [S.] ثم [.] بترتيب المصافحة.",
          en: "Explain lines with [S], [S.], [.] in handshake order.",
        },
        requirements: {
          ar: ["دور كل علم."],
          en: ["Each flag's role."],
        },
        hint: {
          ar: "SYN ثم SYN-ACK ثم ACK.",
          en: "SYN, SYN-ACK, ACK.",
        },
        solution: {
          language: "bash",
          code: "printf '[S] SYN client->server\\n[S.] SYN-ACK server->client\\n[.] ACK client->server\\n'",
          explanation: {
            ar: "المصافحة في ثلاثة أسطر.",
            en: "The handshake in three lines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "tcpdump عين خفيفة على الخوادم بلا واجهة.",
      "فلاتر BPF تحفظ الحاجة فقط.",
      "pcap جسر بين الالتقاط والتحليل الغني.",
      "أعلام TCP تحكي صحة المحادثة.",
      "عدّ وفلتر وحجم في كل التقاط.",
    ],
    takeawaysEn: [
      "tcpdump is a light eye on headless servers.",
      "BPF filters save only the need.",
      "pcap bridges capture and rich analysis.",
      "TCP flags narrate conversation health.",
      "Count, filter, and cap every capture.",
    ],
    glossary: [
      {
        term: "BPF",
        definition: {
          ar: "لغة فلاتر الالتقاط: host وport وnet.",
          en: "Capture filter language: host, port, net.",
        },
      },
      {
        term: "علم TCP (Flag)",
        definition: {
          ar: "بت تحكم مثل SYN وACK وFIN وRST.",
          en: "Control bit like SYN, ACK, FIN, RST.",
        },
      },
      {
        term: "واجهة الالتقاط (Interface)",
        definition: {
          ar: "بطاقة الشبكة التي تسمع عليها الأداة.",
          en: "Network card the tool listens on.",
        },
      },
      {
        term: "snapshot length",
        definition: {
          ar: "أقصى بايتات محفوظة من كل حزمة.",
          en: "Maximum bytes saved per packet.",
        },
      },
      {
        term: "RST",
        definition: {
          ar: "إعادة تعيين قسرية تنهي محادثة TCP.",
          en: "Forced reset ending a TCP conversation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "sudo tcpdump -i eth0 -c 5 icmp",
    quiz: [
      {
        questionAr: "أمر التقاط 5 حزم DNS فقط على eth0؟",
        questionEn: "Command to capture only 5 DNS packets on eth0?",
        optionsAr: [
          "sudo tcpdump -i eth0 -c 5 port 53",
          "tcpdump dns 5",
          "wireshark -c 5",
          "ping -c 5 port 53",
        ],
        optionsEn: [
          "sudo tcpdump -i eth0 -c 5 port 53",
          "tcpdump dns 5",
          "wireshark -c 5",
          "ping -c 5 port 53",
        ],
        answer: 0,
        explanationAr: "‎-c‎ للعدّ وport 53 فلتر BPF.",
        explanationEn: "-c counts; port 53 is the BPF filter.",
      },
      {
        questionAr: "سطر [R] فورًا بعد SYN يعني؟",
        questionEn: "An [R] line immediately after SYN means?",
        optionsAr: [
          "اتصال ناجح",
          "باب مغلق يرفض الاتصال",
          "تشفير بدأ",
          "DNS رد",
        ],
        optionsEn: [
          "Successful connection",
          "Closed door refusing the connection",
          "Encryption started",
          "DNS answered",
        ],
        answer: 1,
        explanationAr: "RST رفض قسري من منفذ مغلق غالبًا.",
        explanationEn: "RST is a forced refusal, usually a closed port.",
      },
      {
        questionAr: "لماذا ‎-n‎ عند القراءة؟",
        questionEn: "Why -n when reading?",
        optionsAr: [
          "تسريع الشاشة فقط",
          "إخفاء العناوين",
          "منع تحليل أسماء يولّد حركة ويشوّش",
          "تشفير الملف",
        ],
        optionsEn: [
          "Only screen speed",
          "Hide addresses",
          "Prevent name resolution generating polluting traffic",
          "Encrypt the file",
        ],
        answer: 2,
        explanationAr: "الأرقام أولًا بلا حركة جانبية.",
        explanationEn: "Numbers first, no side traffic.",
      },
      {
        questionAr: "أين يعمل tcpdump تدريبًا؟",
        questionEn: "Where may tcpdump practice run?",
        optionsAr: [
          "أي خادم عام",
          "شبكة العمل بلا تصريح",
          "شبكة مقهى",
          "خادم مختبرك المصرح المعزول فقط",
        ],
        optionsEn: [
          "Any public server",
          "Work network without permission",
          "Café network",
          "Your authorized isolated lab server only",
        ],
        answer: 3,
        explanationAr: "الالتقاط بلا تصريح تنصت.",
        explanationEn: "Unauthorized capture is eavesdropping.",
      },
    ],
  },
  {
    slug: "protocol-attacks-defense-threat-modeling",
    titleAr:
      "هجمات البروتوكولات ودفاعها ونمذجة التهديد (Threat Modeling): ARP وDHCP وDNS",
    titleEn: "Protocol attacks, defenses, and threat modeling: ARP, DHCP, DNS",
    summaryAr:
      "لماذا تُنتحل ARP ويُجوّع DHCP ويُسمّم DNS دفاعيًا، وحمايات المحول DAI وDHCP Snooping وPort Security، ونمذجة تهديد STRIDE لشبكة صغيرة — فهمًا وحماية داخل المختبر فقط.",
    summaryEn:
      "Why ARP is spoofed, DHCP starved, and DNS poisoned, defensively; switch protections DAI, DHCP snooping, port security; and STRIDE threat modeling for a small network—understanding and protection inside the lab only.",
    duration: "85 دقيقة",
    source: "https://www.cisa.gov/resources-tools/resources/threat-modeling",
    prerequisitesAr: [
      "تدريب عملي في مختبرات مصرحة أو معزولة فقط صراحة: شبكة افتراضية تملكها أو لديك تصريح مكتوب بها، منفصلة عن شبكتك المنزلية والإنتاجية؛ لا تجربة على شبكات الغير أبدًا.",
      "من الصفر: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا؛ يُنصح بأساسيات الشبكات وLinux لكن لا تُفترض معرفة سابقة بأمن الشبكات.",
    ],
    prerequisitesEn: [
      "Hands-on practice only in explicitly authorized or isolated labs: a virtual network you own or have written permission for, separated from home and production networks; never experiment on others' networks.",
      "From zero: every term is explained at first use in Arabic and English; Networking Fundamentals and Linux help but no prior network-security knowledge is assumed.",
    ],
    objectivesAr: [
      "شرح ثقة ARP/DHCP/DNS العمياء وخطرها.",
      "ربط كل هجوم بروتوكولي بحماية محول محددة.",
      "تطبيق STRIDE على شبكة شركة صغيرة.",
      "رسم حدود ثقة ومسارات هجوم محتملة.",
      "أولوية الدفاعات بالمخاطر لا بالضجيج.",
    ],
    objectivesEn: [
      "Explain blind trust in ARP/DHCP/DNS and its danger.",
      "Map each protocol attack to a specific switch protection.",
      "Apply STRIDE to a small company network.",
      "Draw trust boundaries and plausible attack paths.",
      "Prioritize defenses by risk, not noise.",
    ],
    explanationAr: [
      "بروتوكولات محلية قديمة صُممت لشبكات صغيرة ودودة: ARP يصدق أي ادعاء MAC، DHCP يصدق أي خادم يرد أولًا، وDNS التقليدي يصدق ردًا بلا توقيع. المهاجم داخل الشبكة يستغل الثقة لا ثغرة برمجية.",
      "حمايات المحول تعيد التحقق: DHCP Snooping يبني جدول ربط موثوق، Dynamic ARP Inspection يقارن ARP بالجدول، Port Security يحدد MAC لكل منفذ، وIP Source Guard يمنع انتحال العنوان. طبقات صغيرة تسد أبوابًا كبيرة.",
      "نمذجة التهديد (Threat Modeling) سؤال منظم قبل الشراء: ما الأصول؟ من المهاجم؟ أين حدود الثقة؟ ما مسارات الهجوم؟ STRIDE يصنف: انتحال، عبث، إنكار، إفشاء، حرمان خدمة، رفع صلاحية.",
    ],
    explanationEn: [
      "Old local protocols were designed for small friendly networks: ARP believes any MAC claim, DHCP believes the first answering server, classic DNS believes unsigned replies. An insider attacker exploits trust, not a software bug.",
      "Switch protections restore verification: DHCP snooping builds a trusted binding table, Dynamic ARP Inspection checks ARP against it, port security limits MACs per port, IP Source Guard blocks address spoofing. Small layers close big doors.",
      "Threat modeling is an organized question before buying: what assets, which attacker, where are trust boundaries, what attack paths? STRIDE classifies: spoofing, tampering, repudiation, disclosure, denial of service, elevation of privilege.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل — انظر جدول ARP",
          en: "Start here: easy example—see the ARP table",
        },
        paragraphs: {
          ar: [
            "جدول ARP ذاكرة جهازك: أي MAC يقابل أي IP محليًا. في مختبرك اعرضه قبل ping وبعده ولاحظ دخول الخادم.",
            "لو تغيّر MAC البوابة فجأة بلا سبب مشروع، فهذا إنذار تحقيق لا فضول عابر.",
          ],
          en: [
            "The ARP table is your device's memory: which MAC matches which local IP. In your lab show it before and after ping and notice the server appear.",
            "If the gateway MAC suddenly changes without legitimate reason, that is an investigation alarm, not passing curiosity.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ip neigh show\nping -c 1 10.10.10.20 > /dev/null\nip neigh show",
          explanation: {
            ar: "(1) عرض جيران ARP الحاليين. (2) ping واحد لخادمك المعملي يوقظ ARP. (3) العرض ثانية يظهر سطر الخادم بـMAC. قارن قبل وبعد.",
            en: "(1) Show current ARP neighbors. (2) One ping to your lab server wakes ARP. (3) Showing again reveals the server line with MAC. Compare before/after.",
          },
          expectedOutput:
            "10.10.10.1 dev eth0 lladdr 52:54:00:12:34:56 REACHABLE\n10.10.10.20 dev eth0 lladdr 52:54:00:ab:cd:ef REACHABLE",
        },
        table: {
          title: {
            ar: "قرار: هجوم وحمايته",
            en: "Decision: attack and its protection",
          },
          headers: {
            ar: ["الهجوم", "الحماية", "كيف تعمل"],
            en: ["Attack", "Protection", "How it works"],
          },
          rows: [
            {
              cellsAr: [
                "انتحال ARP",
                "Dynamic ARP Inspection",
                "مقارنة ARP بجدول DHCP الموثوق",
              ],
              cellsEn: [
                "ARP spoofing",
                "Dynamic ARP Inspection",
                "Check ARP against trusted DHCP table",
              ],
            },
            {
              cellsAr: [
                "خادم DHCP مارق",
                "DHCP Snooping",
                "منافذ موثوقة للخوادم فقط",
              ],
              cellsEn: [
                "Rogue DHCP server",
                "DHCP snooping",
                "Trusted ports for servers only",
              ],
            },
            {
              cellsAr: [
                "تجويع DHCP",
                "Port Security + حد معدل",
                "MAC محدود لكل منفذ",
              ],
              cellsEn: [
                "DHCP starvation",
                "Port security + rate limit",
                "Limited MACs per port",
              ],
            },
            {
              cellsAr: ["انتحال IP", "IP Source Guard", "ربط IP بالمنفذ وMAC"],
              cellsEn: [
                "IP spoofing",
                "IP Source Guard",
                "Bind IP to port and MAC",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه مختبر",
            en: "Lab warning",
          },
          body: {
            ar: "فهم الهجمات دفاعيًا فقط؛ أي محاكاة داخل مختبرك المصرح المعزول حصرًا ولا على شبكة حقيقية.",
            en: "Understand attacks defensively only; any simulation strictly inside your authorized isolated lab, never a real network.",
          },
        },
      },
      {
        title: {
          ar: "STRIDE على شبكة صغيرة",
          en: "STRIDE on a small network",
        },
        paragraphs: {
          ar: [
            "أصول: بيانات عملاء وخادم ملفات وبريد. حدود ثقة: إنترنت/DMZ/داخلي/إدارة. مهاجمون: خارجي، جهاز ضيف مصاب، موظف فضولي. لكل حد اسأل STRIDE الستة.",
            "النتيجة قائمة مخاطر مرتبة تقود شراء الدفاعات: تجزئة ضيوف أولًا، ثم DAI، ثم MFA للإدارة — لا العكس بالضجيج.",
          ],
          en: [
            "Assets: customer data, file server, mail. Trust boundaries: internet/DMZ/internal/management. Attackers: external, infected guest device, curious employee. Ask STRIDE's six at each boundary.",
            "The result is a ranked risk list driving defense purchases: guest segmentation first, then DAI, then management MFA—not noise-first.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat > threats.txt <<'EOF'\nAsset: file server (VLAN20)\nBoundary: guests(VLAN30) -> servers: must be DENY all\nSpoofing: ARP gateway claim -> DAI + snooping\nDoS: DHCP starvation -> port security + rate limit\nEOF\ncat threats.txt",
          explanation: {
            ar: "(1) إنشاء ملف نموذج تهديد. (2) أصل وحد ثقة وقرار منع. (3) تهديدان وحمايتاهما. (4) عرض الملف للمراجعة. وثيقة صغيرة تقود قرارات كبيرة.",
            en: "(1) Create a threat-model file. (2) Asset, boundary, deny decision. (3) Two threats with protections. (4) Display for review. A small document drives big decisions.",
          },
          expectedOutput:
            "Asset: file server (VLAN20)\nBoundary: guests(VLAN30) -> servers: must be DENY all\nSpoofing: ARP gateway claim -> DAI + snooping\nDoS: DHCP starvation -> port security + rate limit",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حدود الثقة أولًا",
            en: "Tip: trust boundaries first",
          },
          body: {
            ar: "ارسم الحدود قبل الأدوات؛ كل أداة بلا حد تحميه زينة مكلفة.",
            en: "Draw boundaries before tools; a tool without a boundary to guard is costly decoration.",
          },
        },
      },
      {
        title: {
          ar: "من النموذج إلى خطة دفاع",
          en: "From model to defense plan",
        },
        paragraphs: {
          ar: [
            "كل خطر في النموذج يقابله ضابط ومالك وموعد تحقق. خطر بلا ضابط قرار قبول واعٍ يوقّعه مالك العمل لا المهندس وحده.",
            "راجع النموذج عند كل تغيير: خدمة جديدة، منطقة جديدة، عمل عن بعد. النموذج الحي وثيقة قصيرة محدثة لا مجلد منسي.",
          ],
          en: [
            "Each modeled risk gets a control, owner, and verification date. A risk without a control is a conscious acceptance signed by the business owner, not the engineer alone.",
            "Review the model at every change: new service, new zone, remote work. A living model is a short updated document, not a forgotten folder.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الثقة المعدومة لاحقًا",
            en: "Note: zero trust ahead",
          },
          body: {
            ar: "نمذجة التهديد تمهد للثقة المعدومة: لا تثق بالموقع، تحقق دائمًا — درس قادم في الوحدة الثانية والثالثة.",
            en: "Threat modeling paves zero trust: never trust location, always verify—a coming lesson in units two and three.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حماية المحول بلا جدول DHCP موثوق",
          en: "Mistake: switch protection without trusted DHCP table",
        },
        body: {
          ar: "DAI يعتمد جدول الربط؛ فعّل Snooping أولًا واختبر في المختبر.",
          en: "DAI depends on the binding table; enable snooping first and test in the lab.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نموذج تهديد بلا أصول",
          en: "Mistake: threat model without assets",
        },
        body: {
          ar: "بلا أصول وحدود ثقة تصبح STRIDE قائمة كلمات لا قرارات.",
          en: "Without assets and boundaries STRIDE becomes word lists, not decisions.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: محاكاة انتحال على شبكة حقيقية",
          en: "Mistake: simulating spoofing on a real network",
        },
        body: {
          ar: "حتى بنية التعلم قد تعطل عملًا وتُعد اعتداء؛ المختبر المعزول فقط.",
          en: "Even to learn it can disrupt work and count as attack; isolated lab only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نموذج STRIDE مصغر",
          en: "Exercise: mini STRIDE model",
        },
        prompt: {
          ar: "لخادم ملفات معملي اكتب تهديدًا واحدًا لكل حرف STRIDE وضابطه.",
          en: "For a lab file server write one threat per STRIDE letter with its control.",
        },
        requirements: {
          ar: ["ستة تهديدات بضوابط."],
          en: ["Six threats with controls."],
        },
        hint: {
          ar: "ابدأ بحدود الثقة الثلاثة.",
          en: "Start with three trust boundaries.",
        },
        solution: {
          language: "bash",
          code: "printf 'S spoof ARP -> DAI\\nT tamper files -> ACL+backup\\nR deny action -> audit log\\nI leak share -> segmentation\\nD flood -> rate limit\\nE admin abuse -> MFA+least privilege\\n'",
          explanation: {
            ar: "ستة أسطر تقود خطة دفاع.",
            en: "Six lines drive a defense plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راقب ARP مختبرك",
          en: "Exercise: watch lab ARP",
        },
        prompt: {
          ar: "سجل ip neigh قبل ping وبعده واشرح السطر الجديد.",
          en: "Record ip neigh before/after ping and explain the new line.",
        },
        requirements: {
          ar: ["تفسير MAC والحالة."],
          en: ["Explain MAC and state."],
        },
        hint: {
          ar: "REACHABLE تعني ردًا حديثًا.",
          en: "REACHABLE means a recent reply.",
        },
        solution: {
          language: "bash",
          code: "ip neigh show; ping -c1 10.10.10.20 >/dev/null; ip neigh show",
          explanation: {
            ar: "الذاكرة المحلية تُبنى بالحاجة.",
            en: "Local memory builds on demand.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ARP/DHCP/DNS ثقة عمياء تحتاج تحققًا.",
      "حمايات المحول طبقات صغيرة بأثر كبير.",
      "STRIDE ينظم الخوف إلى قرارات مرتبة.",
      "حدود الثقة تُرسم قبل شراء الأدوات.",
      "كل خطر بضابط ومالك وتاريخ تحقق.",
    ],
    takeawaysEn: [
      "ARP/DHCP/DNS blind trust needs verification.",
      "Switch protections are small layers with big effect.",
      "STRIDE organizes fear into ranked decisions.",
      "Trust boundaries are drawn before buying tools.",
      "Every risk gets control, owner, verification date.",
    ],
    glossary: [
      {
        term: "نمذجة التهديد (Threat Modeling)",
        definition: {
          ar: "تحليل منظم للأصول والمهاجمين ومسارات الهجوم.",
          en: "Structured analysis of assets, attackers, attack paths.",
        },
      },
      {
        term: "حد الثقة (Trust Boundary)",
        definition: {
          ar: "خط تتغير عنده الثقة وتُفرض ضوابط.",
          en: "Line where trust changes and controls apply.",
        },
      },
      {
        term: "DHCP Snooping",
        definition: {
          ar: "بناء جدول ربط موثوق ومنع خوادم مارقة.",
          en: "Building a trusted binding table, blocking rogue servers.",
        },
      },
      {
        term: "DAI",
        definition: {
          ar: "فحص ARP ديناميكي ضد جدول الربط.",
          en: "Dynamic ARP Inspection against the binding table.",
        },
      },
      {
        term: "STRIDE",
        definition: {
          ar: "تصنيف تهديدات سداسي من Microsoft.",
          en: "Microsoft's six-category threat classification.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "ip neigh show\nping -c 1 10.10.10.20 > /dev/null\nip neigh show",
    quiz: [
      {
        questionAr: "MAC البوابة يتغير كل دقائق في مكتب. أول اشتباه وإجراء؟",
        questionEn:
          "Gateway MAC changes every few minutes in an office. First suspicion/action?",
        optionsAr: [
          "انتحال ARP محتمل؛ تحقيق وتفعيل DAI مع Snooping",
          "كابل طويل",
          "DNS بطيء",
          "تجاهل الأمر",
        ],
        optionsEn: [
          "Possible ARP spoofing; investigate and enable DAI with snooping",
          "Long cable",
          "Slow DNS",
          "Ignore it",
        ],
        answer: 0,
        explanationAr: "تذبذب MAC البوابة علامة انتحال كلاسيكية.",
        explanationEn: "Flapping gateway MAC is a classic spoofing sign.",
      },
      {
        questionAr: "أجهزة تستلم عناوين من خادم غريب. الحماية؟",
        questionEn:
          "Devices receive addresses from a strange server. Protection?",
        optionsAr: [
          "WAF",
          "DHCP Snooping بمنافذ موثوقة للخادم الشرعي فقط",
          "VPN",
          "تشفير قرص",
        ],
        optionsEn: [
          "WAF",
          "DHCP snooping with trusted ports for the legitimate server only",
          "VPN",
          "Disk encryption",
        ],
        answer: 1,
        explanationAr: "الخادم المارق يُسكت بتقييد من يرد DHCP.",
        explanationEn:
          "Rogue servers are silenced by restricting who may answer DHCP.",
      },
      {
        questionAr: "بداية نموذج تهديد صحيحة؟",
        questionEn: "Correct threat-model start?",
        optionsAr: [
          "شراء أغلى جدار",
          "قائمة أدوات رائجة",
          "أصول وحدود ثقة ومهاجمون محتملون",
          "إغلاق كل شيء",
        ],
        optionsEn: [
          "Buy the priciest firewall",
          "Trendy tool list",
          "Assets, trust boundaries, plausible attackers",
          "Shut everything",
        ],
        answer: 2,
        explanationAr: "النموذج يسبق الأدوات دائمًا.",
        explanationEn: "The model always precedes tools.",
      },
      {
        questionAr: "حرف D في STRIDE؟",
        questionEn: "The D in STRIDE?",
        optionsAr: [
          "حذف البيانات",
          "توزيع DNS",
          "دخول مباشر",
          "حرمان الخدمة Denial of Service",
        ],
        optionsEn: [
          "Data deletion",
          "DNS distribution",
          "Direct entry",
          "Denial of Service",
        ],
        answer: 3,
        explanationAr: "STRIDE: انتحال عبث إنكار إفشاء حرمان رفع.",
        explanationEn:
          "Spoofing, Tampering, Repudiation, Disclosure, DoS, Elevation.",
      },
    ],
  },
];
