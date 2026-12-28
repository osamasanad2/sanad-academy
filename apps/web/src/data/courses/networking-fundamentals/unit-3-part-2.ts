import type { CourseLesson } from "@/data/course-types";

export const networkingUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "wireshark-packet-analysis",
    titleAr: "Wireshark وتحليل الحزم: قراءة المحادثة على السلك إطارًا إطارًا",
    titleEn:
      "Wireshark and packet analysis: reading the wire conversation frame by frame",
    summaryAr:
      "Wireshark مجهر الشبكات: يلتقط إطارات حقيقية ويفك تغليفها طبقة طبقة فيعرض محادثة كاملة بين جهازين ببروتوكولاتها وأعلامها وأزمنتها. بمرشحات عرض دقيقة وتتبع تيار TCP وقراءة مصافحات DNS وTCP وTLS، يتحول عطل غامض إلى حزمة محددة تقول الحقيقة: طلب لم يُرد، رفض RST، إعادة إرسال متكررة، أو جواب DNS خاطئ. مهارة الالتقاط بأخلاقياته — شبكتك أو بإذن صريح فقط — وقراءة بلا غرق في آلاف الحزم بمرشحات ذكية، هي ذروة تشخيص الكورس كله.",
    summaryEn:
      "Wireshark is the network microscope: capturing real frames and decapsulating them layer by layer to display a full conversation between two devices with protocols, flags, and timings. With precise display filters, TCP stream following, and reading DNS, TCP, and TLS handshakes, a mysterious fault becomes a specific packet telling the truth: an unanswered request, an RST refusal, repeated retransmissions, or a wrong DNS answer. Capture skill with its ethics—your network or explicit permission only—and reading without drowning in thousands of packets via smart filters is the peak of the whole course's diagnosis.",
    duration: "95 دقيقة",
    source: "https://www.wireshark.org/docs/",
    prerequisitesAr: [
      "طبقات وتغليف وأعلام TCP وDNS من دروس سابقة كلها.",
      "أدوات تشخيص ping وdig وss وحدودها التي يتجاوزها الالتقاط.",
      "شبكتك الخاصة للالتقاط الآمن الأخلاقي.",
    ],
    prerequisitesEn: [
      "Layers, encapsulation, TCP flags, and DNS from all prior lessons.",
      "ping, dig, ss tools and limits that capture transcends.",
      "Your own network for safe ethical capture.",
    ],
    objectivesAr: [
      "التقاط حركة على واجهتك بمرشح التقاط وحدود حجم ومدة واعية.",
      "قراءة إطار مفكك الطبقات: Ethernet وIP وTCP/UDP وتطبيق.",
      "استخدام مرشحات عرض لبروتوكول وعنوان ومنفذ وأعلام وعطل.",
      "تتبّع تيار TCP كامل وقراءة مصافحة وإعادة إرسال وإغلاق.",
      "تشخيص عطل من التقاط: صمت ورفض وتكرار وجواب خاطئ بدليل حزمة.",
    ],
    objectivesEn: [
      "Capture traffic on your interface with capture filter and conscious size/duration limits.",
      "Read a decapsulated frame: Ethernet, IP, TCP/UDP, and application.",
      "Use display filters for protocol, address, port, flags, and faults.",
      "Follow a full TCP stream reading handshake, retransmissions, and close.",
      "Diagnose a fault from capture: silence, refusal, repetition, wrong answer with packet evidence.",
    ],
    explanationAr: [
      "الالتقاط ينسخ إطارات تمر واجهتك إلى ملف pcap تحلله لاحقًا بلا ضغط زمن حقيقي. على مبدّل عادي ترى حركة جهازك والبث فقط، ومنفذ مرآة SPAN في مبدّل مدار ينسخ حركة منافذ أخرى لأداة مراقبة مصرحة. مرشح التقاط يحدد ما يُحفظ أصلًا — منفذ أو مضيف بعينه — فيصغر الملف ويحمي خصوصية، ومرشح عرض يخفي ويظهر من المحفوظ أثناء التحليل. خلط المرشحين خطأ مبتدئين: عرض مخفي لا يعني غير ملتقط.",
      "قراءة إطار فك تغليف بصري: Ethernet بعناوين MAC، IP بعنوانين وبروتوكول، TCP بمنفذين وأعلام وتسلسل وإقرار، ثم تطبيق HTTP أو DNS بطلب ورد. ألوان Wireshark تنبيهات لا أحكام: أسود أو أحمر قد يعني إعادة إرسال أو مجموع فحص عند ملتقط بلا تحقق عتادي. زمن كل حزمة وفارقه عن سابقتها قصة تأخير: فجوة ثوانٍ قبل رد خادم بطء تطبيق، وإعادات متتالية فقدان طريق.",
      "مرشحات عرض لغة بحث: dns وtcp.port==443 وip.addr==192.168.1.50 وtcp.flags.reset==1 وhttp.response.code>=400 وdns.flags.rcode!=0. تتبع تيار Follow TCP Stream يعيد بناء محادثة اتصال واحد نصًا مقروءًا بطلب ورد كاملين. إحصاءات محادثات ونقاط نهاية ترسم من يكلم من وكم، فتكشف جهازًا يفيض بثًا أو اتصالًا غريبًا متكررًا بلا قراءة كل حزمة.",
      "أخلاقيات وقانون الالتقاط صارمة: شبكتك أو شبكة بإذن صريح مكتوب من مالكها فقط، وبيانات ملتقطة حساسة تحفظ وتشارك بحدود الحاجة وتمسح بعدها. التقاط حركة آخرين بلا إذن تنصت مهما كانت نية التعلم، ومهارة مهندس لا تبرر تجاوزًا. في مختبرك الخاص التقط بحرية وتعلّم بعمق، وفي عملك بإذن وتوثيق ونطاق محدد.",
    ],
    explanationEn: [
      "Capture copies frames passing your interface into a pcap file analyzed later without real-time pressure. On an ordinary switch you see only your device's traffic and broadcast; a SPAN mirror port on a managed switch copies other ports' traffic to an authorized monitoring tool. A capture filter decides what is saved at all—a specific port or host—shrinking the file and protecting privacy; a display filter hides and shows from the saved during analysis. Confusing the two is a beginner error: display-hidden does not mean uncaptured.",
      "Reading a frame is visual decapsulation: Ethernet with MACs, IP with addresses and protocol, TCP with ports, flags, sequence and acknowledgment, then HTTP or DNS application with request and reply. Wireshark colors are alerts, not verdicts: black or red may mean retransmission or checksum from capture without hardware verification. Each packet's time and delta from previous tell a latency story: a seconds gap before server reply is application slowness; consecutive retransmissions are path loss.",
      "Display filters are a search language: dns, tcp.port==443, ip.addr==192.168.1.50, tcp.flags.reset==1, http.response.code>=400, dns.flags.rcode!=0. Follow TCP Stream rebuilds one connection's conversation as readable text with full request and reply. Conversation and endpoint statistics draw who talks to whom and how much, revealing a device flooding broadcast or a strange repeated connection without reading every packet.",
      "Capture ethics and law are strict: your network or a network with explicit written owner permission only, and captured sensitive data stored and shared within need and deleted after. Capturing others' traffic without permission is eavesdropping whatever the learning intent, and engineer skill justifies no trespass. In your own lab capture freely and learn deeply; at work, with permission, documentation, and defined scope.",
    ],
    sections: [
      {
        title: {
          ar: "التقاط أول آمن على جهازك",
          en: "First safe capture on your device",
        },
        paragraphs: {
          ar: [
            "ابدأ بمرشح التقاط ضيق ومدة قصيرة: التقط DNS فقط أثناء فتح موقع، أو منفذ 443 أثناء طلب curl، ثم أوقف وحلّل ملفًا صغيرًا مفهومًا. التقاط كل شيء ساعة ينتج غرقًا لا تعلمًا. أداة سطر أوامر tcpdump أو tshark تلتقط بلا واجهة رسومية وتناسب خوادم بعيدة، والملف نفسه يفتح في Wireshark لاحقًا.",
            "صلاحية الالتقاط قد تحتاج sudo أو عضوية مجموعة خاصة؛ منحها لجهازك التعليمي واعٍ، وعلى خادم إنتاج بإذن ونطاق ومدة موثقة.",
          ],
          en: [
            "Start with a narrow capture filter and short duration: capture only DNS while opening a site, or port 443 during a curl request, then stop and analyze a small understandable file. Capturing everything for an hour produces drowning, not learning. Command-line tcpdump or tshark captures without GUI, suiting remote servers, and the same file opens in Wireshark later.",
            "Capture permission may need sudo or special group membership; grant it consciously on your learning device, and on production servers with documented permission, scope, and duration.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Capture only DNS for 10 seconds on your interface (sudo)\nsudo timeout 10 tcpdump -i any -w /tmp/dns.pcap port 53\n# Then open /tmp/dns.pcap in Wireshark, or read in terminal:\ntcpdump -r /tmp/dns.pcap -n\n# Trigger traffic meanwhile: dig example.com",
          explanation: {
            ar: "التقاط DNS ضيق قصير ملفًا صغيرًا قابلًا للفهم الكامل.",
            en: "Narrow short DNS capture: a small file fully understandable.",
          },
          expectedOutput:
            "reading from file /tmp/dns.pcap\nIP 192.168.1.37.54321 > 192.168.1.1.53: A? example.com\nIP 192.168.1.1.53 > 192.168.1.37.54321: A 93.184.216.34",
        },
        table: {
          title: { ar: "مرشحات عرض أساسية", en: "Essential display filters" },
          headers: {
            ar: ["المرشح", "يعرض", "استخدام تشخيصي"],
            en: ["Filter", "Shows", "Diagnostic use"],
          },
          rows: [
            {
              cellsAr: [
                "dns",
                "استعلامات وأجوبة أسماء",
                "جواب خاطئ أو صمت محلل",
              ],
              cellsEn: [
                "dns",
                "Name queries and answers",
                "Wrong answer or resolver silence",
              ],
            },
            {
              cellsAr: [
                "tcp.flags.reset==1",
                "رفض RST",
                "منفذ مغلق أو قطع اتصال",
              ],
              cellsEn: [
                "tcp.flags.reset==1",
                "RST refusals",
                "Closed port or aborted connection",
              ],
            },
            {
              cellsAr: [
                "tcp.analysis.retransmission",
                "إعادة إرسال",
                "فقدان طريق أو ازدحام",
              ],
              cellsEn: [
                "tcp.analysis.retransmission",
                "Retransmissions",
                "Path loss or congestion",
              ],
            },
            {
              cellsAr: [
                "http.response.code>=400",
                "أخطاء HTTP",
                "عطل تطبيق برمز حالة",
              ],
              cellsEn: [
                "http.response.code>=400",
                "HTTP errors",
                "Application fault by status code",
              ],
            },
            {
              cellsAr: [
                "ip.addr==192.168.1.50",
                "حركة جهاز بعينه",
                "عزل محادثة خادم مختبر",
              ],
              cellsEn: [
                "ip.addr==192.168.1.50",
                "One device's traffic",
                "Isolate a lab server conversation",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن وأخلاق: التقط شبكتك أو بإذن فقط",
            en: "Security and ethics: capture your network or with permission only",
          },
          body: {
            ar: "التقاط حركة آخرين بلا إذن صريح تنصت مهما حسنت نية التعلم؛ نطاق وإذن وتوثيق قبل أي التقاط عمل.",
            en: "Capturing others' traffic without explicit permission is eavesdropping however good the learning intent; scope, permission, and documentation precede any work capture.",
          },
        },
      },
      {
        title: {
          ar: "قراءة مصافحات في الالتقاط",
          en: "Reading handshakes in the capture",
        },
        paragraphs: {
          ar: [
            "مصافحة TCP ثلاث حزم بأعلام SYN وSYN-ACK وACK وأرقام تسلسل نسبية يعرضها Wireshark مفهومة. طلب DNS وجوابه بمعرف معاملة واحد يربطهما. مصافحة TLS بـClientHello واسم SNI وشهادة خادم ثم بيانات مشفرة لا تقرأ محتواها — وحدّ قراءتك هذا نفسه درس خصوصية عملي. كل مصافحة قصة طرفين يتفقان قبل حديث.",
            "مصافحة ناقصة بصمة عطل: SYN بلا رد يعني منفذًا مرشحًا صامتًا أو طريقًا مقطوعًا، SYN يرد RST يعني منفذًا مغلقًا على جهاز حي، مصافحة تكتمل وطلب تطبيق بلا رد يعني خدمة عالقة فوق شبكة سليمة.",
          ],
          en: [
            "TCP handshake is three packets with SYN, SYN-ACK, ACK flags and relative sequence numbers Wireshark renders understandably. A DNS query and answer share one transaction ID binding them. TLS handshake shows ClientHello, SNI name, and server certificate, then encrypted data whose content you cannot read—and that reading limit itself is a practical privacy lesson. Every handshake is two parties agreeing before speaking.",
            "An incomplete handshake fingerprints faults: SYN with no reply means silently filtered port or cut path; SYN answered RST means closed port on a live device; handshake completes and application request gets no reply means a hung service above a healthy network.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Capture a TCP handshake to a web server (your traffic)\nsudo tcpdump -i any -c 10 -n 'host example.com and tcp port 443'\n# Read flags: [S] SYN, [S.] SYN-ACK, [.] ACK, [P.] data, [F.] FIN\ncurl -s https://example.com -o /dev/null",
          explanation: {
            ar: "أعلام مصافحة وبيانات وإغلاق في عشرة إطارات من حركتك.",
            en: "Handshake, data, and close flags in ten frames of your traffic.",
          },
          expectedOutput:
            "IP 192.168.1.37.54321 > 93.184.216.34.443: Flags [S]\nIP 93.184.216.34.443 > 192.168.1.37.54321: Flags [S.]",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعلام tcpdump اختصار قراءة",
            en: "Tip: tcpdump flags are reading shorthand",
          },
          body: {
            ar: "S بدء و. إقرار وP بيانات وF إغلاق وR رفض؛ خمسة أحرف تقرأ قصة اتصال كاملة.",
            en: "S start, . ack, P data, F close, R reset; five letters read a whole connection story.",
          },
        },
      },
      {
        title: {
          ar: "من التقاط إلى تشخيص مثبت",
          en: "From capture to proven diagnosis",
        },
        paragraphs: {
          ar: [
            "منهج تحليل عطل بالتقاط: عرّف سؤالًا واحدًا — هل يغادر الطلب جهازي؟ هل يرد الطرف؟ بأي علم أو رمز؟ — والتقط بنطاق ضيق حول إعادة إنتاج العطل، ورشّح للجهاز والمنفذ، ورتّب زمنيًا واقرأ المحادثة من أول حزمة. آخر حزمة ناجحة وأول غائبة متوقعة بينهما موضع العطل بدليل لا تخمين.",
            "احفظ ملف الالتقاط مع تقريرك ووقت العطل وخطوات إعادة إنتاجه؛ دليل حزمة يعيد مهندس آخر قراءته ويصل نتيجتك نفسها أو يصححها بموضوعية.",
          ],
          en: [
            "Capture fault-analysis method: define one question—does the request leave my device? Does the peer reply? With what flag or code?—capture narrowly around reproducing the fault, filter to device and port, sort by time, and read the conversation from the first packet. Between the last successful packet and the first expected absent one lies the fault, with evidence not guessing.",
            "Save the capture file with your report, fault time, and reproduction steps; packet evidence another engineer re-reads reaching your conclusion or correcting it objectively.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Narrow capture around reproducing a fault to your lab server\nsudo tcpdump -i any -w /tmp/fault.pcap host 192.168.1.50 and port 8080\n# Reproduce the fault once, stop capture (Ctrl+C), then:\ntcpdump -r /tmp/fault.pcap -n -tttt\n# Last good packet + first missing expected = fault location",
          explanation: {
            ar: "التقاط ضيق حول إعادة إنتاج عطل واحد ثم قراءة زمنية كاملة.",
            en: "Narrow capture around reproducing one fault, then full timed reading.",
          },
          expectedOutput:
            "reading from file /tmp/fault.pcap\n... SYN, SYN-ACK, ACK, GET, then silence = app hung",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ألوان Wireshark تنبيه لا حكم",
            en: "Note: Wireshark colors are alerts, not verdicts",
          },
          body: {
            ar: "إطار أسود قد يكون مجموع فحص عند ملتقط بلا تحقق عتادي؛ اقرأ التحليل ولا تحكم باللون وحده.",
            en: "A black frame may be a checksum artifact of capture without hardware verification; read the analysis, never judge by color alone.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: التقاط شبكة آخرين بلا إذن",
          en: "Mistake: capturing others' network without permission",
        },
        body: {
          ar: "تنصت مهما حسنت النية؛ شبكتك أو إذن صريح مكتوب ونطاق محدد فقط.",
          en: "Eavesdropping however good the intent; your network or explicit written permission and defined scope only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التقاط كل شيء بلا مرشح ومدة",
          en: "Mistake: capturing everything without filter or duration",
        },
        body: {
          ar: "غرق آلاف الحزم وملف ضخم وخصوصية مهددة؛ سؤال واحد ونطاق ضيق ومدة قصيرة.",
          en: "Drowning in thousands of packets, huge file, threatened privacy; one question, narrow scope, short duration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حكم بلون إطار وحده",
          en: "Mistake: judging by frame color alone",
        },
        body: {
          ar: "ألوان تنبيهات تحليل لا أحكام نهائية؛ اقرأ أعلامًا وأزمنة وسياق محادثة.",
          en: "Colors are analysis alerts, not final verdicts; read flags, times, and conversation context.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: التقط DNS واقرأه كاملًا",
          en: "Exercise: capture DNS and read it fully",
        },
        prompt: {
          ar: "التقط استعلام DNS واحدًا على شبكتك بمرشح منفذ 53، وافتحه في Wireshark أو tcpdump، ووثّق طلبًا وجوابًا ومعرف معاملة وTTL وسجلًا معادًا.",
          en: "Capture one DNS query on your network with port 53 filter, open it in Wireshark or tcpdump, and document query, answer, transaction ID, TTL, and returned record.",
        },
        requirements: {
          ar: [
            "التقاط ضيق قصير على شبكتك أنت.",
            "قراءة طبقات إطار الجواب كاملة.",
          ],
          en: [
            "Narrow short capture on your own network.",
            "Full layer reading of the answer frame.",
          ],
        },
        hint: {
          ar: "dig أثناء الالتقاط يولّد استعلامًا نظيفًا معروف التوقيت.",
          en: "dig during capture generates a clean, known-timing query.",
        },
        solution: {
          language: "bash",
          code: "sudo timeout 8 tcpdump -i any -w /tmp/my-dns.pcap port 53 &\nsleep 1; dig example.com A +short; wait\ntcpdump -r /tmp/my-dns.pcap -n -v | head -20",
          explanation: {
            ar: "طلب وجواب DNS ملتقطان ومقروءان بمعرف وTTL وسجل.",
            en: "DNS query and answer captured and read with ID, TTL, and record.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مصافحة ناجحة ورفض في التقاطين",
          en: "Exercise: successful handshake and refusal in two captures",
        },
        prompt: {
          ar: "التقط اتصالًا ناجحًا لمنفذ مفتوح وآخر لمنفذ مغلق على جهازك أو مختبرك، وقارن الأعلام: SYN/SYN-ACK/ACK مقابل SYN/RST، ووثّق بصمة كل حالة.",
          en: "Capture a successful connection to an open port and another to a closed port on your device or lab, comparing flags: SYN/SYN-ACK/ACK versus SYN/RST, documenting each fingerprint.",
        },
        requirements: {
          ar: [
            "التقاطان ضيقان على شبكتك أو مختبرك.",
            "تفسير فرق الرد والصمت والرفض.",
          ],
          en: [
            "Two narrow captures on your network or lab.",
            "Explain reply, silence, and refusal differences.",
          ],
        },
        hint: {
          ar: "منفذ مختبرك 8080 مفتوحًا وخادمه متوقفًا مغلقًا يعطي الحالتين بأمان.",
          en: "Your lab port 8080 with server running vs stopped gives both cases safely.",
        },
        solution: {
          language: "bash",
          code: "# Open port: expect [S] [S.] [.] then data\nsudo tcpdump -i any -c 6 -n 'host 192.168.1.50 and port 8080' &\ncurl -s http://192.168.1.50:8080 -o /dev/null; wait\n# Closed port (server stopped): expect [S] then [R.] refusal",
          explanation: {
            ar: "مصافحة كاملة مقابل رفض فوري: بصمتا منفذ مفتوح ومغلق.",
            en: "Full handshake versus instant refusal: open and closed port fingerprints.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Wireshark مجهر فك تغليف: إطار وطبقاته ومحادثة كاملة بأعلام وأزمنة.",
      "مرشح التقاط يحدد المحفوظ ومرشح عرض يحدد المرئي؛ خلطهما خطأ.",
      "مصافحة ناقصة بصمة: صمت ترشيح أو طريق، RST منفذ مغلق، طلب بلا رد خدمة عالقة.",
      "سؤال واحد ونطاق ضيق وإعادة إنتاج: آخر ناجحة وأول غائبة بينهما العطل.",
      "التقط شبكتك أو بإذن صريح فقط؛ بلا إذن تنصت مهما حسنت النية.",
    ],
    takeawaysEn: [
      "Wireshark is a decapsulation microscope: frame, its layers, and a full conversation with flags and times.",
      "Capture filter decides what is saved; display filter decides what is shown; confusing them is an error.",
      "Incomplete handshake fingerprints: silence is filtering or path, RST closed port, unanswered request hung service.",
      "One question, narrow scope, reproduction: between last success and first absence lies the fault.",
      "Capture your network or with explicit permission only; without it, eavesdropping however good the intent.",
    ],
    glossary: [
      {
        term: "Packet Capture / pcap",
        definition: {
          ar: "نسخ إطارات واجهة إلى ملف لتحليل لاحق بلا زمن حقيقي.",
          en: "Copying interface frames to a file for later analysis without real-time pressure.",
        },
      },
      {
        term: "Display Filter",
        definition: {
          ar: "مرشح إظهار وإخفاء من ملتقط محفوظ أثناء التحليل.",
          en: "Filter showing and hiding from saved capture during analysis.",
        },
      },
      {
        term: "Follow TCP Stream",
        definition: {
          ar: "إعادة بناء محادثة اتصال واحد نصًا بطلب ورد كاملين.",
          en: "Rebuilding one connection's conversation as text with full request and reply.",
        },
      },
      {
        term: "SPAN / Mirror Port",
        definition: {
          ar: "منفذ مبدّل مدار ينسخ حركة منافذ أخرى لأداة مراقبة مصرحة.",
          en: "Managed-switch port copying other ports' traffic to an authorized monitoring tool.",
        },
      },
      {
        term: "Retransmission",
        definition: {
          ar: "إعادة إرسال قطعة TCP لم يُقرّ بها، علامة فقدان أو ازدحام.",
          en: "Resending an unacknowledged TCP segment, sign of loss or congestion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Networking demo: narrow DNS capture (your network)\n# sudo timeout 8 tcpdump -i any -w /tmp/my-dns.pcap port 53\n# dig example.com   (in another terminal during capture)\n# tcpdump -r /tmp/my-dns.pcap -n",
    quiz: [
      {
        questionAr:
          "التقاط يظهر SYN متكررة بلا أي رد لمنفذ خادم. التشخيص الأرجح؟",
        questionEn:
          "Capture shows repeated SYN with no reply at all to a server port. Likely diagnosis?",
        optionsAr: [
          "ترشيح صامت بجدار ناري أو طريق مقطوع؛ منفذ مغلق على حي كان سيرد RST",
          "منفذ مغلق حتمًا",
          "DNS خاطئ حتمًا",
          "شهادة منتهية",
        ],
        optionsEn: [
          "Silent firewall filtering or cut path; a closed port on a live device would reply RST",
          "Certainly a closed port",
          "Certainly wrong DNS",
          "Expired certificate",
        ],
        answer: 0,
        explanationAr:
          "الصمت مقابل الرفض بصمتان مختلفتان: ترشيح/طريق مقابل مغلق حي.",
        explanationEn:
          "Silence versus refusal are different fingerprints: filtering/path versus live closed.",
      },
      {
        questionAr:
          "مرشح عرض dns في Wireshark أخفى بقية الحزم. هل يعني أنها لم تُلتقط؟",
        questionEn:
          "Display filter dns in Wireshark hid other packets. Does it mean they were not captured?",
        optionsAr: [
          "نعم: المخفي غير ملتقط دائمًا",
          "لا: مرشح العرض يخفي من محفوظ؛ مرشح الالتقاط وحده يحدد المحفوظ أصلًا",
          "نعم إن كان الملف صغيرًا",
          "لا يمكن معرفة الفرق",
        ],
        optionsEn: [
          "Yes: hidden always means uncaptured",
          "No: display filter hides from saved; only capture filter decides what is saved at all",
          "Yes if the file is small",
          "The difference is unknowable",
        ],
        answer: 1,
        explanationAr:
          "خلط المرشحين خطأ كلاسيكي؛ العرض عدسة والالتقاط بوابة حفظ.",
        explanationEn:
          "Confusing the filters is classic; display is a lens, capture is the saving gate.",
      },
      {
        questionAr:
          "مصافحة TCP تكتمل وطلب HTTP يغادر ولا رد حتى مهلة طويلة. موضع العطل؟",
        questionEn:
          "TCP handshake completes, HTTP request leaves, no reply until long timeout. Fault location?",
        optionsAr: [
          "كابل مقطوع",
          "DNS ميت",
          "خدمة تطبيق عالقة فوق شبكة ومنفذ سليمين بالدليل",
          "بوابة خاطئة",
        ],
        optionsEn: [
          "Cut cable",
          "Dead DNS",
          "Hung application service above network and port proven healthy",
          "Wrong gateway",
        ],
        answer: 2,
        explanationAr:
          "نجاح طبقات تحت التطبيق يبرّئها؛ الصمت بعد طلب كامل بصمة تطبيق.",
        explanationEn:
          "Success of layers below the application clears them; silence after a full request fingerprints the app.",
      },
      {
        questionAr:
          "زميل يقترح التقاط حركة شبكة مقهى للتعلم دون إذن مالكها. الحكم المهني؟",
        questionEn:
          "A colleague proposes capturing café network traffic to learn, without owner permission. Professional verdict?",
        optionsAr: [
          "مقبول إن لم تنشر البيانات",
          "مقبول للتعلم فقط",
          "مقبول إن كان Wi-Fi مجانيًا",
          "رفض: تنصت بلا إذن مهما حسنت النية؛ التقط شبكتك أو مختبرك",
        ],
        optionsEn: [
          "Acceptable if data is not published",
          "Acceptable for learning only",
          "Acceptable if Wi-Fi is free",
          "Refuse: eavesdropping without permission however good the intent; capture your network or lab",
        ],
        answer: 3,
        explanationAr:
          "إذن مالك الشبكة شرط أخلاقي وقانوني لا تستثنيه نية التعلم.",
        explanationEn:
          "Network-owner permission is an ethical and legal condition learning intent does not exempt.",
      },
    ],
  },
  {
    slug: "cloud-networking-vpc",
    titleAr: "شبكات سحابية: VPC وشبكات فرعية ومجموعات أمن وموازنات أحمال وCDN",
    titleEn:
      "Cloud networking: VPC, subnets, security groups, load balancers, and CDN",
    summaryAr:
      "السحابة شبكات برمجية: VPC شبكتك الخاصة المعزولة داخل مزود، تقسمها شبكات فرعية عامة وخاصة عبر مناطق توافر، وبوابة إنترنت للعام وNAT للخاص الصادر فقط، ومجموعات أمن جدران نارية على مستوى مورد، وموازن أحمال يوزع طلبات على خوادم صحية، وCDN يقرب محتوى من زوار العالم. كل مفاهيم الكورس تعود هنا بثوب برمجي: عنونة وتقسيم وتوجيه وفصل وظيفي وسياسات، لكن تُبنى بكود وواجهات في دقائق وتُخطئ بضغطة تعرض قاعدة بيانات للعالم. فهم النموذج قبل أي مزود بعينه يجعلك تقرأ AWS وAzure وGCP بلغة واحدة.",
    summaryEn:
      "Cloud is software-defined networking: a VPC is your isolated private network inside a provider, split into public and private subnets across availability zones, an internet gateway for public and NAT for private outbound-only, security groups as resource-level firewalls, a load balancer distributing requests over healthy servers, and CDN bringing content near world visitors. Every course concept returns here in software dress: addressing, subnetting, routing, functional separation, and policy—but built by code and consoles in minutes, and mistaken by one click exposing a database to the world. Understanding the model before any specific provider lets you read AWS, Azure, and GCP in one language.",
    duration: "95 دقيقة",
    source:
      "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
    prerequisitesAr: [
      "عنونة وتقسيم وVLAN وسياسات فصل من وحدة أولى.",
      "NAT وجدار ناري وموازن بحدس دروس سابقة.",
      "حساب سحابي أو قراءة نموذج بلا حساب للتمرين الورقي.",
    ],
    prerequisitesEn: [
      "Addressing, subnetting, VLANs, and separation policy from unit one.",
      "NAT, firewall, and balancer intuition from prior lessons.",
      "A cloud account or model reading without one for the paper exercise.",
    ],
    objectivesAr: [
      "تصميم VPC بعناوين وشبكات عامة وخاصة عبر منطقتي توافر بلا تداخل.",
      "شرح بوابة إنترنت وNAT سحابي وجداول توجيه شبكات فرعية.",
      "كتابة مجموعات أمن أقل امتياز: ويب عام وتطبيق وقاعدة بيانات بلا انكشاف.",
      "وصف موازن أحمال وفحوص صحة وCDN وتخزين مؤقت قرب الزائر.",
      "تشخيص أعطال سحابية: شبكة خاصة بلا خروج ومجموعة أمن حاجبة وموازن بلا أهداف صحية.",
    ],
    objectivesEn: [
      "Design a VPC with addressing and public/private subnets across two availability zones, no overlap.",
      "Explain internet gateway, cloud NAT, and subnet route tables.",
      "Write least-privilege security groups: public web, app, and database without exposure.",
      "Describe load balancers, health checks, CDN, and caching near the visitor.",
      "Diagnose cloud faults: private subnet without egress, blocking security group, balancer with no healthy targets.",
    ],
    explanationAr: [
      "VPC كتلة عنونة خاصة تختارها مثل 10.60.0.0/16 تقسمها شبكات فرعية: عامة فيها موازن أحمال وبوابة NAT، وخاصة فيها خوادم تطبيق وقواعد بيانات لا عنوان عام لها. كل شبكة فرعية في منطقة توافر (AZ) واحدة — مركز بيانات مستقل — فتكرر كل طبقة في منطقتين لصمود سقوط واحدة. جدول توجيه كل شبكة فرعية يقرر: عامة افتراضيها لبوابة الإنترنت، وخاصة افتراضيها لبوابة NAT صادرة فقط تحدّث خوادمها ولا تستقبل واردًا من العالم.",
      "مجموعات الأمن (Security Groups) جدران نارية حالة على مستوى مورد: قاعدة سماح فقط، والرد على اتصال مسموح يعود تلقائيًا. تصميم ثلاث طبقات: موازن أحمال يقبل 443 من العالم، خوادم تطبيق تقبل منفذ تطبيقها من مجموعة الموازن فقط لا من العالم، قاعدة بيانات تقبل منفذها من مجموعة التطبيق فقط. مرجعية مجموعة بمجموعة بدل عناوين IP تجعل السياسة تقرأ بنية لا أرقامًا. خطأ 0.0.0.0/0 على منفذ قاعدة بيانات أو إدارة أشهر انكشاف سحابي يمسحه العالم خلال دقائق.",
      "موازن الأحمال واجهة عامة واحدة توزع طلبات على خوادم خلفية بفحوص صحة دورية تستبعد المريض تلقائيًا، وينهي TLS بشهادة مركزية أو يمرره. CDN شبكة خوادم حافة حول العالم تخزن محتوى ثابتًا ونسخًا قابلة للتخزين قرب الزائر فتخفض تأخير المسافة لا عرض النطاق، وتعمل درعًا يمتص هجمات إغراق قبل أصلك. DNS بسياسات توجيه جغرافي وصحي يكمل الصورة: اسم واحد يجيب بأقرب مخرج سليم.",
      "أعطال سحابية بصماتها: خادم خاص لا يحدّث ولا يخرج يعني جدول توجيه بلا NAT أو NAT في منطقة أخرى ساقطة، موازن يرد 502/503 يعني أهدافًا غير صحية أو مجموعة أمن تحجب فحص الصحة أو منفذ التطبيق، قاعدة بيانات لا تصلها التطبيقات يعني مجموعة أمن أو شبكة فرعية أو جدول توجيه، وموقع بطيء عالميًا رغم خادم قوي يعني غياب CDN وتأخير مسافة. المنهج نفسه: طبقات وجداول وسياسات، بثوب واجهات سحابية.",
    ],
    explanationEn: [
      "A VPC is a private addressing block you choose, like 10.60.0.0/16, split into subnets: public holding load balancer and NAT gateway, private holding app servers and databases with no public address. Each subnet lives in one availability zone (AZ)—an independent data center—so you repeat each tier across two zones to survive one falling. Each subnet's route table decides: public default to the internet gateway; private default to a NAT gateway, outbound-only, so servers update but receive no inbound from the world.",
      "Security groups are stateful firewalls at resource level: allow rules only, and replies to an allowed connection return automatically. Three-tier design: load balancer accepts 443 from the world; app servers accept their app port only from the balancer's group, not the world; database accepts its port only from the app group. Referencing group by group instead of IP addresses makes policy read as architecture, not numbers. A 0.0.0.0/0 mistake on a database or management port is the most famous cloud exposure, scanned by the world within minutes.",
      "A load balancer is one public face distributing requests over backend servers with periodic health checks automatically excluding the sick, terminating TLS with a central certificate or passing it through. A CDN is a worldwide edge-server network caching static and cacheable content near the visitor, cutting distance latency, not bandwidth, and acting as a shield absorbing flooding attacks before your origin. DNS with geographic and health routing policies completes the picture: one name answering with the nearest healthy exit.",
      "Cloud faults have fingerprints: a private server that cannot update or egress means a route table without NAT or NAT in a fallen zone; a balancer returning 502/503 means unhealthy targets or a security group blocking health checks or app port; a database unreachable from apps means security group, subnet, or route table; a globally slow site despite a strong server means missing CDN and distance latency. The same method: layers, tables, and policies, in cloud-console dress.",
    ],
    sections: [
      {
        title: { ar: "مخطط VPC ثلاثي الطبقات", en: "Three-tier VPC blueprint" },
        paragraphs: {
          ar: [
            "ارسم قبل أن تبني: VPC ‏10.60.0.0/16، منطقتا توافر أ وب، في كل منهما شبكة عامة /24 وخاصة تطبيق /24 وخاصة بيانات /24، موازن أحمال في العامتين، خوادم تطبيق في خاصتي التطبيق، قاعدة بيانات مكررة في خاصتي البيانات، بوابة NAT في كل منطقة لخروج خاصتها. كل طبقة مكررة وكل شبكة موثقة بجدول توجيهها ومجموعة أمنها قبل إنشاء أي مورد.",
            "كلفة NAT لكل منطقة وحركة بين مناطق بنود فاتورة حقيقية؛ تصميم صمود بلا حساب كلفة يفاجئ ماليًا. وازن صمودًا وكلفة بقرار موثق ككل قرار هندسي في الكورس.",
          ],
          en: [
            "Draw before building: VPC 10.60.0.0/16, availability zones A and B, each with public /24, private app /24, private data /24; load balancer in both publics, app servers in both private apps, replicated database in both private data, a NAT gateway per zone for its private egress. Every tier duplicated and every subnet documented with route table and security group before creating any resource.",
            "Per-zone NAT cost and inter-zone traffic are real bill items; resilience design without cost math surprises financially. Balance resilience and cost by documented decision like every engineering decision in the course.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nvpc = ipaddress.ip_network('10.60.0.0/16')\nplan = {'Public-A':'10.60.1.0/24','Public-B':'10.60.2.0/24',\n        'App-A':'10.60.11.0/24','App-B':'10.60.12.0/24',\n        'Data-A':'10.60.21.0/24','Data-B':'10.60.22.0/24'}\nnets = {k: ipaddress.ip_network(v) for k,v in plan.items()}\nfor name, n in nets.items():\n    print(name, n, 'in VPC:', n.subnet_of(vpc))\nbad = [(a,b) for i,a in enumerate(nets) for b in list(nets)[i+1:]\n       if nets[a].overlaps(nets[b])]\nprint('overlaps:', bad or 'none')",
          explanation: {
            ar: "مخطط VPC سداسي الشبكات متحقق احتواء وتداخلًا آليًا.",
            en: "Six-subnet VPC blueprint mechanically verified for containment and overlap.",
          },
          expectedOutput:
            `Public-A 10.60.1.0/24 in VPC: True
Public-B 10.60.2.0/24 in VPC: True
App-A 10.60.11.0/24 in VPC: True
App-B 10.60.12.0/24 in VPC: True
Data-A 10.60.21.0/24 in VPC: True
Data-B 10.60.22.0/24 in VPC: True
overlaps: none`,
        },
        table: {
          title: {
            ar: "مجموعات أمن ثلاثية الطبقات",
            en: "Three-tier security groups",
          },
          headers: {
            ar: ["المجموعة", "تقبل من", "منفذ"],
            en: ["Group", "Accepts from", "Port"],
          },
          rows: [
            {
              cellsAr: ["موازن أحمال", "العالم 0.0.0.0/0", "443"],
              cellsEn: ["Load balancer", "World 0.0.0.0/0", "443"],
            },
            {
              cellsAr: ["خوادم تطبيق", "مجموعة الموازن فقط", "8080"],
              cellsEn: ["App servers", "Balancer group only", "8080"],
            },
            {
              cellsAr: ["قاعدة بيانات", "مجموعة التطبيق فقط", "5432"],
              cellsEn: ["Database", "App group only", "5432"],
            },
            {
              cellsAr: ["إدارة", "VPN مكتب فقط", "22"],
              cellsEn: ["Management", "Office VPN only", "22"],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: 0.0.0.0/0 على قاعدة بيانات انكشاف عالمي",
            en: "Security: 0.0.0.0/0 on a database is global exposure",
          },
          body: {
            ar: "منفذ بيانات أو إدارة مفتوح للعالم يُمسح ويهاجم خلال دقائق؛ مرجعية مجموعات وأقل امتياز دائمًا.",
            en: "A data or management port open to the world is scanned and attacked within minutes; group references and least privilege always.",
          },
        },
      },
      {
        title: {
          ar: "موازن أحمال وفحوص صحة وCDN",
          en: "Load balancer, health checks, and CDN",
        },
        paragraphs: {
          ar: [
            "فحص صحة الموازن يطلب مسارًا خفيفًا /health كل ثوانٍ؛ خادم يفشل مرات متتالية يخرج من التوزيع حتى يشفى، فلا يصل زائر لخادم ميت. مسار صحة يجب أن يفحص اعتماديات حقيقية بلا إرهاق قاعدة بيانات، ورمز نجاح صادق لا 200 كاذب من صفحة خطأ. موازن بلا أهداف صحية يرد 503 وهي بصمة طبقة توزيع لا تطبيق وحده.",
            "CDN أمام الموازن يخزن ثابتًا وقابل تخزين بترويسات Cache-Control من درس HTTP، فيصل زائر بعيد نسخة حافة قريبة بزمن صغير، وأصلك يرى طلبات أقل. محتوى شخصي no-store لا يخزن حافة أبدًا، وخطأ تخزينه تسريب بين مستخدمين كما عرفت.",
          ],
          en: [
            "Balancer health checks request a light /health path every seconds; a server failing consecutively leaves rotation until healed, so no visitor reaches a dead server. A health path must check real dependencies without exhausting the database, with an honest success code, not a lying 200 from an error page. A balancer with no healthy targets returns 503, a distribution-layer fingerprint, not application alone.",
            "A CDN before the balancer caches static and cacheable content by Cache-Control headers from the HTTP lesson, so a distant visitor gets a near edge copy with small latency and your origin sees fewer requests. Personal no-store content never caches at edge; mistakenly caching it leaks between users as you learned.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Health + CDN evidence from outside\ncurl -sI https://example.com | grep -iE 'HTTP/|cache|age|via|cf-cache'\n# age/cache headers reveal edge serving; repeated requests\n# should show growing age or HIT on cacheable content",
          explanation: {
            ar: "ترويسات تخزين وعمر تكشف خدمة حافة CDN من الخارج.",
            en: "Cache and age headers revealing CDN edge serving from outside.",
          },
          expectedOutput: "HTTP/2 200\ncache-control: max-age=3600\nage: 1234",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مسار صحة صادق وخفيف",
            en: "Tip: an honest, light health path",
          },
          body: {
            ar: "فحص صحة يكذب 200 دائمًا يبقي خادمًا ميتًا في التوزيع؛ افحص اعتماديات حقيقية بكلفة صغيرة.",
            en: "A health check always lying 200 keeps a dead server in rotation; check real dependencies at small cost.",
          },
        },
      },
      {
        title: {
          ar: "أعطال سحابية بمنهج الطبقات",
          en: "Cloud faults by layer method",
        },
        paragraphs: {
          ar: [
            "خادم خاص بلا خروج: جدول توجيه شبكته وNAT منطقته أولًا. موازن 503: صحة أهداف ومجموعة أمن فحص ومنفذ. تطبيق لا يصل قاعدة: مجموعة أمن قاعدة وشبكة واسم DNS داخلي. موقع بطيء بعيدًا: تأخير مسافة وCDN وتخزين. كل عطل سحابي ترجمة عطل شبكي تعرفه إلى أسماء واجهات، والمنهج لا يتغير بتغير الشاشة.",
            "سجلات تدقيق سحابية تخبر من غيّر قاعدة أمن أو جدول توجيه ومتى؛ عطل بعد تغيير بساعة يبدأ بحثه من سجل التغيير لا من الصفر.",
          ],
          en: [
            "Private server without egress: its subnet route table and zone NAT first. Balancer 503: target health and security group for check and port. App cannot reach database: database security group, subnet, and internal DNS name. Distant slow site: distance latency, CDN, and caching. Every cloud fault translates a network fault you know into console names; the method does not change with the screen.",
            "Cloud audit logs tell who changed a security rule or route table and when; a fault an hour after a change starts its search from the change log, not from zero.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Cloud fault triage questions in order:\n# Private server no egress? -> route table default -> NAT GW?\n# Balancer 503? -> target health, SG allows health+app port?\n# App -> DB fail? -> DB SG source = app SG? same VPC routes?\n# Global slowness? -> CDN present? cache headers? origin distance?",
          explanation: {
            ar: "أسئلة فرز أعطال سحابية بترتيب طبقات وجداول وسياسات.",
            en: "Cloud fault triage questions in layer, table, and policy order.",
          },
          expectedOutput: "Triage documented before console clicking begins",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ضغطة انكشاف واحدة تكفي",
            en: "Warning: one exposure click suffices",
          },
          body: {
            ar: "قاعدة أمن واسعة مؤقتة للتجربة تُنسى وتُمسح عالميًا؛ مؤقت بمهلة ومراجعة أو لا يكون.",
            en: "A temporary wide security rule for testing gets forgotten and globally scanned; temporary with expiry and review, or never.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: قاعدة بيانات بمنفذ مفتوح للعالم",
          en: "Mistake: database port open to the world",
        },
        body: {
          ar: "0.0.0.0/0 على بيانات أو إدارة انكشاف يمسح خلال دقائق؛ مجموعة تطبيق فقط مصدرًا.",
          en: "0.0.0.0/0 on data or management is exposure scanned within minutes; app group only as source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل الطبقات في منطقة توافر واحدة",
          en: "Mistake: all tiers in one availability zone",
        },
        body: {
          ar: "سقوط منطقة يسقط الموقع كله رغم تعدد خوادم؛ كرر طبقات عبر منطقتين.",
          en: "One zone falling downs the whole site despite many servers; duplicate tiers across two zones.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة خاصة بلا NAT وتوقع تحديثات",
          en: "Mistake: private subnet without NAT expecting updates",
        },
        body: {
          ar: "خاص يعني لا وارد ولا صادر بلا بوابة NAT أو نقاط نهاية خدمة؛ صمم خروجًا واعيًا.",
          en: "Private means no inbound and no outbound without NAT gateway or service endpoints; design egress consciously.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم VPC موقع تجارة صغير",
          en: "Exercise: design a small commerce site VPC",
        },
        prompt: {
          ar: "صمم VPC موقع تجارة: موازن وخوادم تطبيق وقاعدة بيانات عبر منطقتين، بجدول شبكات وجداول توجيه ومجموعات أمن وقرار CDN، موثقًا ومحققًا من عدم التداخل.",
          en: "Design a commerce site VPC: balancer, app servers, and database across two zones, with subnet table, route tables, security groups, and CDN decision, documented and overlap-verified.",
        },
        requirements: {
          ar: [
            "شبكات عامة وخاصة مكررة عبر منطقتين.",
            "مجموعات أمن مرجعية بلا انكشاف بيانات.",
          ],
          en: [
            "Public and private subnets duplicated across two zones.",
            "Referenced security groups with no data exposure.",
          ],
        },
        hint: {
          ar: "ابدأ مخطط الدرس السداسي وخصّص أسماء وكلفة NAT بوعي.",
          en: "Start from the lesson's six-subnet blueprint, customizing names and NAT cost consciously.",
        },
        solution: {
          language: "python",
          code: "import ipaddress\nvpc = ipaddress.ip_network('10.70.0.0/16')\nsubs = ['10.70.1.0/24','10.70.2.0/24','10.70.11.0/24',\n        '10.70.12.0/24','10.70.21.0/24','10.70.22.0/24']\nnets = [ipaddress.ip_network(s) for s in subs]\nassert all(n.subnet_of(vpc) for n in nets)\nassert not any(a.overlaps(b) for i,a in enumerate(nets) for b in nets[i+1:])\nprint('VPC plan valid: 6 subnets, 2 zones, no overlap')",
          explanation: {
            ar: "خطة VPC محققة احتواء وتداخلًا قبل إنشاء أي مورد سحابي.",
            en: "VPC plan verified for containment and overlap before creating any cloud resource.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص موازن 503",
          en: "Exercise: diagnose a balancer 503",
        },
        prompt: {
          ar: "موازن أحمال يرد 503 وخوادم تطبيق تعمل عند فحصها مباشرة من داخل VPC. اكتب خطة تشخيص مرتبة: صحة أهداف ومسار فحص ومجموعات أمن ومنفذ، بدليل متوقع لكل خطوة.",
          en: "A load balancer returns 503 while app servers work when checked directly inside the VPC. Write an ordered diagnosis plan: target health, check path, security groups, and port, with expected evidence per step.",
        },
        requirements: {
          ar: [
            "ترتيب فحص من موازن إلى هدف لا عشوائي.",
            "تمييز فحص صحة محجوب عن تطبيق ميت.",
          ],
          en: [
            "Check order from balancer to target, not random.",
            "Distinguish blocked health check from dead application.",
          ],
        },
        hint: {
          ar: "مجموعة أمن التطبيق قد تقبل منفذ التطبيق من الموازن وتنسى مسار أو منفذ فحص الصحة.",
          en: "App security group may allow app port from balancer yet forget health-check path or port.",
        },
        solution: {
          language: "bash",
          code: "# 503 diagnosis order:\n# 1 Balancer target group: all unhealthy? since when?\n# 2 Health check path/port: /health on app port, honest 200?\n# 3 App SG: allows balancer SG on health+app port?\n# 4 Direct curl from inside VPC to app /health\n# 5 Audit log: recent SG/route change before 503 started?",
          explanation: {
            ar: "خطة عزل طبقة توزيع بدليل متوقع لكل خطوة قبل تغيير أي قاعدة.",
            en: "Distribution-layer isolation plan with expected evidence per step before changing any rule.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VPC شبكة خاصة برمجية: عامة ببوابة إنترنت وخاصة بـNAT صادر فقط.",
      "طبقات مكررة عبر منطقتي توافر تصمد سقوط منطقة واحدة.",
      "مجموعات أمن مرجعية أقل امتياز: موازن للعالم وتطبيق للموازن وبيانات للتطبيق.",
      "موازن بفحوص صحة صادقة وCDN يخفض تأخير مسافة بتخزين حافة.",
      "أعطال سحابية ترجمة أعطال شبكية تعرفها؛ المنهج طبقات وجداول وسياسات.",
    ],
    takeawaysEn: [
      "VPC is a software private network: public with internet gateway, private with outbound-only NAT.",
      "Tiers duplicated across two availability zones survive one zone falling.",
      "Referenced least-privilege security groups: balancer to world, app to balancer, data to app.",
      "Balancer with honest health checks; CDN cuts distance latency by edge caching.",
      "Cloud faults translate network faults you know; method is layers, tables, and policies.",
    ],
    glossary: [
      {
        term: "VPC",
        definition: {
          ar: "شبكة خاصة معزولة برمجيًا داخل مزود سحابة بعناوين تختارها.",
          en: "Software-isolated private network inside a cloud provider with addresses you choose.",
        },
      },
      {
        term: "Availability Zone",
        definition: {
          ar: "مركز بيانات مستقل داخل منطقة سحابية لتكرار صمود.",
          en: "Independent data center inside a cloud region for resilience duplication.",
        },
      },
      {
        term: "Security Group",
        definition: {
          ar: "جدار ناري حالة على مستوى مورد بقواعد سماح مرجعية.",
          en: "Stateful resource-level firewall with referenced allow rules.",
        },
      },
      {
        term: "Load Balancer",
        definition: {
          ar: "واجهة توزع طلبات على أهداف صحية بفحوص دورية.",
          en: "Face distributing requests over healthy targets with periodic checks.",
        },
      },
      {
        term: "CDN",
        definition: {
          ar: "شبكة حافة عالمية تخزن محتوى قرب الزائر وتخفض تأخير مسافة.",
          en: "Global edge network caching content near visitors, cutting distance latency.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Networking demo: VPC plan verified\npython3 - <<'PY'\nimport ipaddress\nvpc = ipaddress.ip_network('10.60.0.0/16')\nfor s in ('10.60.1.0/24','10.60.11.0/24','10.60.21.0/24'):\n    n = ipaddress.ip_network(s)\n    print(s, 'in VPC', n.subnet_of(vpc))\nPY",
    quiz: [
      {
        questionAr:
          "خادم تطبيق في شبكة خاصة لا يستطيع تنزيل تحديثات ولا عنوان عام له. الناقص تصميميًا؟",
        questionEn:
          "An app server in a private subnet cannot download updates and has no public address. Missing by design?",
        optionsAr: [
          "بوابة NAT وجدول توجيه افتراضي إليها لخروج صادر فقط",
          "بوابة إنترنت مباشرة لشبكته الخاصة",
          "سجل MX",
          "قناة Wi-Fi أخرى",
        ],
        optionsEn: [
          "NAT gateway and default route to it for outbound-only egress",
          "Direct internet gateway to its private subnet",
          "MX record",
          "Another Wi-Fi channel",
        ],
        answer: 0,
        explanationAr:
          "خاص بلا NAT معزول واردًا وصادرًا؛ NAT يمنح خروجًا بلا انكشاف وارد.",
        explanationEn:
          "Private without NAT is isolated both ways; NAT grants egress without inbound exposure.",
      },
      {
        questionAr:
          "قاعدة بيانات تقبل منفذها من مجموعة أمن التطبيق فقط. لماذا مرجعية مجموعة أفضل من عناوين IP؟",
        questionEn:
          "Database accepts its port only from the app security group. Why is group reference better than IPs?",
        optionsAr: [
          "أسرع فيزيائيًا دائمًا",
          "السياسة تتبع بنية التطبيق تلقائيًا مع تغير خوادم وعناوينها",
          "تلغي الحاجة لكلمة سر قاعدة",
          "تخفي قاعدة البيانات عن DNS",
        ],
        optionsEn: [
          "Always physically faster",
          "Policy follows app architecture automatically as servers and addresses change",
          "Abolishes database password need",
          "Hides the database from DNS",
        ],
        answer: 1,
        explanationAr: "مرجعية مجموعة سياسة بنيوية حية لا قائمة عناوين تتقادم.",
        explanationEn:
          "Group reference is living architectural policy, not an aging address list.",
      },
      {
        questionAr:
          "موازن يرد 503 وكل أهدافه غير صحية وتطبيق يعمل مباشرة داخليًا. أول مواضع بحث؟",
        questionEn:
          "Balancer returns 503, all targets unhealthy, app works directly internally. First places to look?",
        optionsAr: [
          "شهادة CDN منتهية حتمًا",
          "قناة Wi-Fi المكتب",
          "مسار ومنفذ فحص الصحة ومجموعة أمن تحجب الموازن عن التطبيق",
          "سجل DNS العام وحده",
        ],
        optionsEn: [
          "Certainly expired CDN certificate",
          "Office Wi-Fi channel",
          "Health-check path/port and security group blocking balancer from app",
          "Public DNS record alone",
        ],
        answer: 2,
        explanationAr:
          "تطبيق حي وفحص فاشل يعني طريق الفحص أو قاعدته لا التطبيق نفسه.",
        explanationEn:
          "Live app with failing checks means the check path or its rule, not the app itself.",
      },
      {
        questionAr:
          "زوار قارة بعيدة بطيئون رغم خادم قوي سريع محليًا. حل شبكي أول؟",
        questionEn:
          "Distant-continent visitors are slow despite a strong, locally fast server. First network fix?",
        optionsAr: [
          "زيادة RAM الخادم فقط",
          "تغيير كلمة Wi-Fi",
          "فتح منافذ أكثر",
          "CDN يخزن محتوى قابلًا قربهم فيخفض تأخير المسافة",
        ],
        optionsEn: [
          "Only more server RAM",
          "Change Wi-Fi password",
          "Forward more ports",
          "CDN caching cacheable content near them, cutting distance latency",
        ],
        answer: 3,
        explanationAr:
          "فيزياء مسافة لا يعالجها خادم أقوى؛ قرب المحتوى من الزائر يعالجها.",
        explanationEn:
          "Distance physics is not cured by a stronger server; bringing content near visitors cures it.",
      },
    ],
  },
  {
    slug: "capstone-network-lab",
    titleAr:
      "المشروع الختامي: مختبر شبكة متكامل من التصميم إلى التشخيص والتوثيق",
    titleEn:
      "Capstone: an integrated network lab from design to diagnosis and documentation",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله في مختبر واحد متكامل: صمّم شبكة مكتب صغير بعنونة موثقة وفصل VLANs وخدمات DHCP وDNS وخادم داخلي ووصول VPN آمن وWi-Fi مضبوط القنوات والأمن، ثم نفّذ أو حاكِ، وازرع أعطالًا وشخّصها بمنهج الطبقات وأدوات ping وdig وss والتقاط حزم، وسلّم وثيقة تشغيل يستطيع مهندس آخر إعادة بناء شبكتك وصيانتها منها. سلّم التقييم 100 نقطة يوزع تصميمًا وتنفيذًا وأمنًا وتشخيصًا وتوثيقًا، وشهادة إتمام عند اجتياز بوابات الوحدات والمشروع — من رحلة حزمة واحدة في الدرس الأول إلى شبكة كاملة بيدك.",
    summaryEn:
      "A capstone gathering the whole course in one integrated lab: design a small-office network with documented addressing, VLAN separation, DHCP and DNS services, an internal server, secure VPN access, and tuned Wi-Fi channels and security; then implement or simulate, plant faults and diagnose them by layer method with ping, dig, ss, and packet capture; and deliver an operations document from which another engineer can rebuild and maintain your network. A 100-point rubric distributes design, implementation, security, diagnosis, and documentation, with a completion certificate on passing unit gates and project—from one packet's journey in lesson one to a complete network by your hand.",
    duration: "120 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc1122",
    prerequisitesAr: [
      "وحدات الكورس الثلاث كلها ومشروعا وحدتين سابقتين.",
      "مختبر منزلي أو محاكاة شبكية أو آلة افتراضية للتنفيذ الآمن.",
      "وقت مختبر مركز وتوثيق أثناء العمل لا بعده من الذاكرة.",
    ],
    prerequisitesEn: [
      "All three course units and both prior unit projects.",
      "Home lab, network simulation, or VM for safe implementation.",
      "Focused lab time and documentation during work, not after from memory.",
    ],
    objectivesAr: [
      "تصميم شبكة متكاملة: عنونة وVLANs وخدمات وWi-Fi وVPN بسياسات موثقة.",
      "تنفيذ أو محاكاة التصميم والتحقق طبقة طبقة بأدلة أوامر.",
      "تأمين الشبكة: فصل وأقل امتياز وMFA وتحديثات ومراجعة أبواب مفتوحة.",
      "زرع أعطال متعددة الطبقات وتشخيصها بمنهج وأدوات والتقاط عند الحاجة.",
      "تسليم وثيقة تشغيل وسلّم التقييم 100 وشهادة إتمام ببوابات وحدات 60%.",
    ],
    objectivesEn: [
      "Design an integrated network: addressing, VLANs, services, Wi-Fi, and VPN with documented policies.",
      "Implement or simulate the design and verify layer by layer with command evidence.",
      "Secure the network: separation, least privilege, MFA, updates, and open-door review.",
      "Plant multi-layer faults and diagnose them by method, tools, and capture when needed.",
      "Deliver an operations document, 100-point rubric, and completion certificate with 60% unit gates.",
    ],
    explanationAr: [
      "السيناريو الختامي: مكتب 30 شخصًا بفريق هندسة ومبيعات وإدارة، خوادم ملفات وتطبيق داخلي، ضيوف وكاميرات، Wi-Fi عمل وضيوف، موظفون عن بُعد، وموقع عام صغير قد يستضيف سحابيًا. تصميمك يدمج كل قرارات الكورس: كتلة عنونة فريدة من 10/8 وخطة IPv6 موازية إن أمكن، VLANs وظيفية بسياسات، DHCP ببرك وحجوزات وDNS محلي، خادم داخلي باسم محجوز، VPN بمفاتيح فردية وMFA وأقل امتياز، Wi-Fi بقنوات مدروسة وWPA3 وشبكة ضيوف معزولة، ولا منفذ مفتوح بلا مبرر موثق وتاريخ مراجعة.",
      "التنفيذ بمراحل تحقق لا دفعة واحدة: عنونة وVLANs واختبر فصلًا، خدمات DHCP/DNS واختبر اسمًا وعنوانًا، خادم واختبر بالاسم من قسم آخر، Wi-Fi واختبر إشارة وقناة وعزل ضيوف، VPN واختبر من خارج فعلي وصلاحيات مقيدة واختبارًا سلبيًا لما لا يجب الوصول إليه. كل مرحلة دليل أمر أو قياس محفوظ في وثيقتك، وكل فشل يشخّص بطبقته قبل الانتقال لمرحلة تالية تبنى عليه.",
      "الأعطال المزروعة الختامية خمسة عبر الطبقات: قناة Wi-Fi متداخلة تخنق قسمًا، سجل DNS محلي خاطئ يوجه اسمًا لعنوان قديم، خيار بوابة DHCP خاطئ لشبكة واحدة، مجموعة أمن أو سياسة VLAN تحجب تطبيقًا عن قاعدته، وشهادة منتهية على خدمة داخلية HTTPS. تشخّص كلًا بمنهج طبقات وأداة مناسبة والتقاط عند غموض، وتوثّق بصمة ودليلًا وسببًا وإصلاحًا واختبار ما بعد الإصلاح — ملف أعطال يثبت مهنة لا حفظًا.",
      "وثيقة التشغيل تسليمك الأخير: مخطط شبكة وجداول عنونة وVLANs وخدمات وسياسات وأبواب مفتوحة بمبرراتها وخطوط أساس ping وtraceroute وإجراءات أعطال شائعة ببصماتها وجدول مراجعة دورية تحديثات وشهادات ومفاتيح VPN. مهندس غريب يعيد بناء شبكتك ويصونها من وثيقتك وحدها، وسلّم تقييمك الذاتي الصادق يحدد ما تتقنه وما تراجعه قبل كورس Linux والأمن التالي في المسار الموجّه.",
    ],
    explanationEn: [
      "Capstone scenario: a 30-person office with engineering, sales, and management teams, file and internal app servers, guests and cameras, work and guest Wi-Fi, remote employees, and a small public site possibly cloud-hosted. Your design integrates every course decision: unique addressing block from 10/8 with parallel IPv6 plan if possible, functional VLANs with policies, DHCP pools and reservations with local DNS, internal server with reserved name, VPN with per-user keys, MFA, and least privilege, Wi-Fi with studied channels, WPA3, and isolated guest network, and no forwarded port without documented justification and review date.",
      "Implementation in verification stages, not one dump: addressing and VLANs, test separation; DHCP/DNS services, test name and address; server, test by name from another department; Wi-Fi, test signal, channel, and guest isolation; VPN, test from truly outside with restricted permissions and a negative test for what must not be reachable. Each stage has command or measurement evidence saved in your document, and each failure is diagnosed by layer before moving to a next stage built upon it.",
      "Five capstone planted faults across layers: an overlapping Wi-Fi channel choking a department, a wrong local DNS record pointing a name to an old address, a wrong DHCP gateway option for one network, a security group or VLAN policy blocking an app from its database, and an expired certificate on an internal HTTPS service. Diagnose each by layer method with apt tool and capture when ambiguous, documenting fingerprint, evidence, cause, fix, and post-fix test—a fault file proving profession, not memorization.",
      "The operations document is your final delivery: network diagram, addressing and VLAN tables, services and policies, open doors with justifications, ping and traceroute baselines, common-fault procedures with fingerprints, and a periodic review schedule for updates, certificates, and VPN keys. A stranger engineer rebuilds and maintains your network from your document alone, and your honest self-rubric identifies what you master and what to review before the next Linux and security courses in the guided path.",
    ],
    sections: [
      {
        title: {
          ar: "سلّم التقييم ختامي من 100 وشهادة",
          en: "Capstone rubric out of 100 and certificate",
        },
        paragraphs: {
          ar: [
            "توزيع السلّم التقييم: تصميم وعنونة وفصل 25، تنفيذ وخدمات وتحقق مرحلي 25، أمن وسياسات وأبواب موثقة 20، تشخيص أعطال خمسة بأدلة 20، وثيقة تشغيل قابلة لإعادة بناء 10. اجتياز بوابات وحدات الكورس الثلاث بحد 60% لكل وحدة شرط شهادة المنصة، والمشروع الختامي دليل إتقان تطبيقي فوقها لا بديل عنها.",
            "قيّم نفسك بصدق قاسٍ: بند بلا دليل أمر أو قياس أو جدول لا يأخذ نقاطه كاملة مهما حسنت نيتك. الإتقان هنا أدلة متراكمة لا انطباع ختامي.",
          ],
          en: [
            "Rubric distribution: design, addressing, and separation 25; implementation, services, and staged verification 25; security, policies, and documented doors 20; five-fault diagnosis with evidence 20; rebuildable operations document 10. Passing all three unit gates at 60% each is the platform certificate condition, and the capstone is applied-mastery evidence above them, not a substitute.",
            "Score yourself with harsh honesty: an item without command, measurement, or table evidence does not take full points however good your intent. Mastery here is accumulated evidence, not a closing impression.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Capstone evidence checklist (attach outputs to your document)\n# [ ] Addressing/VLAN tables + overlap verification script\n# [ ] DHCP lease + DNS name + server-by-name curl evidence\n# [ ] Wi-Fi scan, channel choice, RSSI map, guest isolation test\n# [ ] VPN external test + negative permission test\n# [ ] Five faults: fingerprint, tool, cause, fix, retest each",
          explanation: {
            ar: "قائمة أدلة ختامية تربط كل بند سلّم التقييم بدليل ملموس.",
            en: "Capstone evidence list tying every rubric item to tangible proof.",
          },
          expectedOutput:
            "Evidence attached per rubric item, no claim without output",
        },
        table: {
          title: { ar: "سلّم التقييم المشروع الختامي", en: "Capstone rubric" },
          headers: {
            ar: ["البند", "النقاط", "دليل الإتقان"],
            en: ["Item", "Points", "Mastery evidence"],
          },
          rows: [
            {
              cellsAr: [
                "تصميم وعنونة وفصل",
                "25",
                "جداول بلا تداخل وسياسات مكتوبة",
              ],
              cellsEn: [
                "Design, addressing, separation",
                "25",
                "Overlap-free tables, written policies",
              ],
            },
            {
              cellsAr: ["تنفيذ وخدمات وتحقق", "25", "أدلة أوامر مرحلة مرحلة"],
              cellsEn: [
                "Implementation, services, verification",
                "25",
                "Stage-by-stage command evidence",
              ],
            },
            {
              cellsAr: ["أمن وأبواب موثقة", "20", "MFA وأقل امتياز وجرد منافذ"],
              cellsEn: [
                "Security, documented doors",
                "20",
                "MFA, least privilege, port inventory",
              ],
            },
            {
              cellsAr: [
                "تشخيص خمسة أعطال",
                "20",
                "بصمة وأداة وسبب وإصلاح واختبار",
              ],
              cellsEn: [
                "Five-fault diagnosis",
                "20",
                "Fingerprint, tool, cause, fix, retest",
              ],
            },
            {
              cellsAr: ["وثيقة تشغيل", "10", "مهندس غريب يعيد البناء منها"],
              cellsEn: [
                "Operations document",
                "10",
                "Stranger engineer rebuilds from it",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: محاكاة صادقة خير من تنفيذ مدعى",
            en: "Note: honest simulation beats claimed implementation",
          },
          body: {
            ar: "إن غاب عتاد، محاكاة موثقة بحدودها المعلنة تحقق تعلمًا حقيقيًا؛ ادعاء تنفيذ لم يحدث يهدم قيمة الشهادة.",
            en: "Without hardware, documented simulation with stated limits achieves real learning; claiming unperformed implementation destroys certificate value.",
          },
        },
      },
      {
        title: {
          ar: "وثيقة تشغيل تعيش بعدك",
          en: "An operations document that outlives you",
        },
        paragraphs: {
          ar: [
            "وثيقة التشغيل ليست تقرير مشروع يموت بالتسليم بل دليل حي: كل تغيير شبكي يعدّلها أولًا أو معه، ومراجعة دورية شهرية لأبواب مفتوحة وشهادات ومفاتيح VPN وبرمجيات أجهزة، وخطوط أساس تحدّث بعد تغييرات كبرى. شبكة بلا وثيقة حية تتحول لغزًا عند أول إجازة مهندسها.",
            "اختم وثيقتك بصفحة «أعطال شائعة وبصماتها» من تجربتك الختامية نفسها: عرض وأداة وسبب وإصلاح، فتتحول أعطالك المزروعة ذاكرة مؤسسية تنقذ من يأتي بعدك ساعات.",
          ],
          en: [
            "The operations document is not a project report dying at delivery but a living guide: every network change edits it first or with it, monthly periodic review of open doors, certificates, VPN keys, and device firmware, and baselines refreshed after major changes. A network without a living document becomes a riddle at its engineer's first vacation.",
            "Close your document with a 'common faults and fingerprints' page from your own capstone experience: symptom, tool, cause, fix—turning your planted faults into institutional memory saving whoever follows you hours.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Operations document outline\n# 1 Diagram + addressing/VLAN/service/policy tables\n# 2 Open doors inventory with justification + review dates\n# 3 Baselines: ping/traceroute/DNS/cert expiry dates\n# 4 Common faults: symptom -> fingerprint -> tool -> fix\n# 5 Periodic review: firmware, certs, VPN keys, backups",
          explanation: {
            ar: "هيكل وثيقة تشغيل حية بخمسة أقسام قابلة للصيانة.",
            en: "Living operations document outline in five maintainable sections.",
          },
          expectedOutput:
            "Document versioned and dated with every network change",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق أثناء العمل لا بعده",
            en: "Tip: document during work, not after",
          },
          body: {
            ar: "أدلة الأوامر والقرارات تلتقط لحظتها؛ توثيق من ذاكرة بعد أسبوع رواية لا سجل.",
            en: "Command evidence and decisions are captured in the moment; documenting from memory a week later is storytelling, not record.",
          },
        },
      },
      {
        title: {
          ar: "من الشبكات إلى Linux والأمن: ما التالي",
          en: "From networking to Linux and security: what is next",
        },
        paragraphs: {
          ar: [
            "أتقنت لغة الشبكات التي يقوم عليها كل ما بعدها في المسار الموجّه: Linux وسطر أوامره يدير خوادم شبكية بوعي منافذ وخدمات وجدر نارية، ومدخل الأمن السيبراني يبني على فصل وسياسات وVPN وDNS وTLS التي تعرفها الآن من الداخل، وأمن تطبيقات الويب يعمق HTTP وشهاداته. شبكة فهمتها طبقة طبقة لا تعود صندوقًا أسود في أي كورس قادم.",
            "قبل الانتقال، راجع بنود سلّم تقييمك الأضعف بتمرين مركز واحد لكل منها، وحدّث وثيقة مختبرك بما تعلمته. إتقان متراكم موثق هو رأس مالك المهني الحقيقي من هذا الكورس.",
          ],
          en: [
            "You have mastered the networking language everything after it in the guided path stands on: Linux and its command line administer network servers with conscious ports, services, and firewalls; Introduction to Cybersecurity builds on separation, policies, VPN, DNS, and TLS you now know from inside; Web Application Security deepens HTTP and its certificates. A network understood layer by layer never returns to black box in any coming course.",
            "Before moving on, review your weakest rubric items with one focused exercise each, and update your lab document with what you learned. Documented accumulated mastery is your real professional capital from this course.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Your networking toolkit, now permanent:\n# ip addr/route/link | ping trio | traceroute | dig | ss\n# curl -v stages | tcpdump narrow capture | openssl s_client\n# Method: define fault -> climb layers -> evidence -> one fix\n# Next in the guided path: Linux, then cybersecurity foundations",
          explanation: {
            ar: "عدة شبكاتك الدائمة ومنهجها وخطوتك التالية في المسار.",
            en: "Your permanent networking toolkit, its method, and next path step.",
          },
          expectedOutput: "Toolkit documented in your operations document",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابات الوحدات شرط الشهادة",
            en: "Note: unit gates are the certificate condition",
          },
          body: {
            ar: "اجتياز كل وحدة بحد 60% على الأقل في اختباراتها بوابة انتقال وشهادة، والمشروع الختامي إتقان فوقها.",
            en: "Passing each unit at 60% minimum in its quizzes is the progression and certificate gate; the capstone is mastery above it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع بلا أدلة أوامر وقياسات",
          en: "Mistake: a project without command and measurement evidence",
        },
        body: {
          ar: "ادعاءات بلا مخرجات لا تثبت إتقانًا؛ كل بند سلّم التقييم بدليل ملموس مرفق.",
          en: "Claims without outputs prove no mastery; every rubric item with attached tangible evidence.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أبواب مفتوحة بلا مبرر وتاريخ مراجعة",
          en: "Mistake: open doors without justification and review date",
        },
        body: {
          ar: "منفذ أو قاعدة واسعة منسية ثغرة مؤجلة؛ جرد أبواب موثق جزء تسليمك.",
          en: "A forgotten forwarded port or wide rule is a deferred hole; documented door inventory is part of your delivery.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وثيقة من ذاكرة بعد انتهاء العمل",
          en: "Mistake: a document from memory after work ends",
        },
        body: {
          ar: "رواية لا سجل؛ وثّق قرارات وأدلة أثناء التنفيذ والتشخيص لحظة بلحظة.",
          en: "Storytelling, not record; document decisions and evidence during implementation and diagnosis moment by moment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع الختامي: نفّذ وسلّم",
          en: "Capstone exercise: execute and deliver",
        },
        prompt: {
          ar: "نفّذ المشروع الختامي كاملًا بتصميم وتنفيذ أو محاكاة صادقة وأمن وخمسة أعطال ووثيقة تشغيل، وقيّم نفسك بالسلّم التقييم من 100 بندًا بندًا بدليل لكل نقطة.",
          en: "Execute the full capstone with design, implementation or honest simulation, security, five faults, and operations document; self-score by the 100-point rubric item by item with evidence per point.",
        },
        requirements: {
          ar: [
            "أدلة أوامر وقياسات لكل بند سلّم التقييم.",
            "وثيقة تشغيل يعيد مهندس غريب البناء منها.",
          ],
          en: [
            "Command and measurement evidence per rubric item.",
            "Operations document a stranger engineer rebuilds from.",
          ],
        },
        hint: {
          ar: "مراحل تحقق لا دفعة واحدة، وتوثيق أثناء العمل لا بعده.",
          en: "Verification stages, not one dump; document during work, not after.",
        },
        solution: {
          language: "bash",
          code: "# Capstone delivery structure:\n# 01-design.md      addressing/VLAN/policy tables + diagram\n# 02-evidence/      command outputs per stage\n# 03-faults.md      five faults fingerprint->fix->retest\n# 04-operations.md  doors, baselines, review schedule\n# 05-rubric.md      self-score 100 with evidence links",
          explanation: {
            ar: "هيكل تسليم ختامي بخمس وثائق مترابطة بالأدلة.",
            en: "Capstone delivery structure of five evidence-linked documents.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة أضعف بند سلّم التقييم",
          en: "Exercise: review your weakest rubric item",
        },
        prompt: {
          ar: "حدد أضعف بند في تقييمك الذاتي ونفّذ تمرينًا مركزًا واحدًا يرفعه، وحدّث وثيقتك وسلّم تقييمك بالنتيجة والأدلة الجديدة.",
          en: "Identify your weakest self-rubric item and execute one focused exercise raising it, updating your document and rubric with the result and new evidence.",
        },
        requirements: {
          ar: [
            "تمرين واحد مركز لا إعادة مشروع كامل.",
            "سلّم التقييم محدث بدليل جديد لا انطباع.",
          ],
          en: [
            "One focused exercise, not redoing the whole project.",
            "Updated rubric with new evidence, not impression.",
          ],
        },
        hint: {
          ar: "ضعف تشخيص يعني عطلًا مزروعًا إضافيًا؛ ضعف أمن يعني جرد أبواب وإغلاق منسي.",
          en: "Weak diagnosis means an extra planted fault; weak security means door inventory and closing the forgotten.",
        },
        solution: {
          language: "bash",
          code: "# Weakest-item focused drill examples:\n# Diagnosis weak -> plant 1 fault, layer-log to cause\n# Security weak  -> audit doors, close/document every entry\n# Design weak    -> redraw tables, overlap-verify by script\n# Update rubric only with attached new evidence",
          explanation: {
            ar: "تمرين مركز لكل ضعف محتمل وسلّم التقييم لا يرتفع إلا بدليل.",
            en: "A focused drill per possible weakness; rubric rises only with evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شبكة متكاملة بيدك: تصميم وتنفيذ وأمن وتشخيص وتوثيق في مختبر واحد.",
      "سلّم التقييم 100: تصميم 25 وتنفيذ 25 وأمن 20 وتشخيص 20 ووثيقة 10.",
      "بوابات وحدات 60% شرط شهادة، ومشروع ختامي إتقان تطبيقي فوقها.",
      "وثيقة تشغيل حية يعيد مهندس غريب بناء شبكتك وصيانتها منها.",
      "التالي Linux ثم أمن سيبراني على أساس شبكي لا يعود صندوقًا أسود.",
    ],
    takeawaysEn: [
      "An integrated network by your hand: design, implementation, security, diagnosis, documentation in one lab.",
      "Rubric 100: design 25, implementation 25, security 20, diagnosis 20, document 10.",
      "Unit gates at 60% are the certificate condition; capstone is applied mastery above them.",
      "A living operations document from which a stranger engineer rebuilds and maintains your network.",
      "Next is Linux then cybersecurity on a networking foundation never again a black box.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي جامع يثبت إتقان كورس كامل تطبيقًا وتوثيقًا.",
          en: "Integrating final project proving whole-course mastery in application and documentation.",
        },
      },
      {
        term: "Operations Document",
        definition: {
          ar: "دليل حي لشبكة: مخطط وجداول وسياسات وأعطال ومراجعة دورية.",
          en: "Living network guide: diagram, tables, policies, faults, periodic review.",
        },
      },
      {
        term: "Planted Faults",
        definition: {
          ar: "أعطال مزروعة عبر طبقات لتدريب تشخيص منهجي موثق.",
          en: "Faults planted across layers training documented methodical diagnosis.",
        },
      },
      {
        term: "Evidence-Based Rubric",
        definition: {
          ar: "سلّم تقييم لا نقاط فيه بلا دليل أمر أو قياس أو جدول.",
          en: "Scoring scale with no points without command, measurement, or table evidence.",
        },
      },
      {
        term: "Unit Gate",
        definition: {
          ar: "بوابة اجتياز وحدة بحد 60% شرط انتقال وشهادة منصة.",
          en: "Unit pass gate at 60% minimum, condition for progression and platform certificate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Networking capstone: final evidence chain\nip -brief addr; ip route show default\nping -c 2 1.1.1.1; dig example.com A +short\nss -tuln | head; curl -sI https://example.com | head -3\n# Design, services, security, diagnosis, document: complete",
    quiz: [
      {
        questionAr:
          "بند سلّم التقييم بلا دليل أمر أو قياس أو جدول مرفق. نقاطه المستحقة بمعيار المشروع؟",
        questionEn:
          "A rubric item with no attached command, measurement, or table evidence. Its deserved points by project bar?",
        optionsAr: [
          "لا نقاط كاملة؛ إتقان هنا أدلة متراكمة لا انطباع",
          "كاملة بحسن النية",
          "نصفها تلقائيًا",
          "كاملة إن شرحت شفهيًا",
        ],
        optionsEn: [
          "No full points; mastery here is accumulated evidence, not impression",
          "Full by good intent",
          "Half automatically",
          "Full if explained verbally",
        ],
        answer: 0,
        explanationAr:
          "معيار ختامي صريح: كل نقطة بدليل ملموس قابل لإعادة قراءة.",
        explanationEn:
          "Explicit capstone bar: every point with tangible re-readable evidence.",
      },
      {
        questionAr: "شبكة ختامية تعمل ووثيقتها غائبة. ما الناقص مهنيًا؟",
        questionEn:
          "A capstone network works and its document is absent. What is professionally missing?",
        optionsAr: [
          "لا شيء ما دامت تعمل",
          "قابلية إعادة بناء وصيانة من مهندس آخر؛ بلا وثيقة لغز مؤجل",
          "سرعة أعلى فقط",
          "اسم شبكة أجمل",
        ],
        optionsEn: [
          "Nothing while it works",
          "Rebuildability and maintainability by another engineer; without document, a deferred riddle",
          "Only higher speed",
          "A prettier network name",
        ],
        answer: 1,
        explanationAr: "عمل اليوم بلا وثيقة حية عطل غدًا عند أول غياب مهندسها.",
        explanationEn:
          "Today's working without a living document is tomorrow's fault at its engineer's first absence.",
      },
      {
        questionAr: "خمسة أعطال ختامية عبر طبقات هدفها التدريبي الأعمق؟",
        questionEn:
          "Five capstone faults across layers: their deepest training goal?",
        optionsAr: [
          "حفظ أسماء أدوات",
          "سرعة إعادة تشغيل",
          "منهج عزل طبقات بدليل يتحول عادة مهنية لا حفظ بصمات",
          "شراء عتاد أسرع",
        ],
        optionsEn: [
          "Memorizing tool names",
          "Rebooting speed",
          "Layer-isolation method with evidence becoming professional habit, not fingerprint memorization",
          "Buying faster hardware",
        ],
        answer: 2,
        explanationAr: "الأعطال وسيلة منهج يبقى بعد نسيان تفاصيل كل عطل بعينه.",
        explanationEn:
          "Faults are vehicles for a method remaining after each fault's details are forgotten.",
      },
      {
        questionAr:
          "بعد إتمام الشبكات ببواباتها ومشروعها، ما التالي في المسار الموجّه ولماذا يناسبه أساسك؟",
        questionEn:
          "After completing networking with its gates and project, what is next in the guided path and why does your foundation suit it?",
        optionsAr: [
          "لا شيء، انتهى المسار",
          "تصميم جرافيك بلا علاقة",
          "إعادة الشبكات من الصفر",
          "Linux ثم أمن سيبراني؛ خوادم وسياسات وVPN وTLS تعرفها من الداخل",
        ],
        optionsEn: [
          "Nothing, the path ended",
          "Graphic design, unrelated",
          "Repeat networking from zero",
          "Linux then cybersecurity; servers, policies, VPN, and TLS you know from inside",
        ],
        answer: 3,
        explanationAr:
          "مسار أمن وشبكات متسلسل: شبكات أساس Linux وأمن وتطبيقات ويب بعده.",
        explanationEn:
          "A sequenced security-and-networking path: networking grounds Linux, security, and web-app security after it.",
      },
    ],
  },
];
