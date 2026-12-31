import type { CourseLesson } from "@/data/course-types";

export const networkingUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "tcp-udp-ports-sockets",
    titleAr: "TCP وUDP والمنافذ والمقابس: كيف تصل البيانات إلى التطبيق الصحيح",
    titleEn:
      "TCP, UDP, ports, and sockets: how data reaches the right application",
    summaryAr:
      "عنوان IP يوصل الحزمة إلى الجهاز، لكن الجهاز يشغّل عشرات التطبيقات معًا؛ المنفذ (Port) هو رقم الشقة داخل المبنى، والمقبس (Socket) هو عنوان الاتصال الكامل: IP ومنفذ وبروتوكول. TCP بروتوكول نقل موثوق: مصافحة ثلاثية، أرقام تسلسل، إقرارات، إعادة إرسال عند الفقدان، وتحكم بالازدحام — يسلّم تيار بايتات مرتبًا كاملًا أو يعلن الفشل. UDP عكسه الواعي: رسائل مستقلة بلا مصافحة ولا ضمان، سريعة وخفيفة، تصلح حيث التأخير أعدى من الفقدان. اختيار أحدهما قرار هندسي لكل تطبيق، وفهم المصافحة والأعلام أساس قراءة أي التقاط حزم.",
    summaryEn:
      "An IP address delivers the packet to the device, but the device runs dozens of applications at once; the port is the apartment number inside the building, and the socket is the full connection address: IP, port, protocol. TCP is reliable transport: three-way handshake, sequence numbers, acknowledgments, retransmission on loss, congestion control—delivering an ordered complete byte stream or declaring failure. UDP is its conscious opposite: independent messages, no handshake, no guarantee, fast and light, fit where delay is worse than loss. Choosing between them is an engineering decision per application, and understanding the handshake and flags is the basis of reading any packet capture.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9293",
    prerequisitesAr: [
      "الوحدة الأولى: عنونة IP والتسليم المحلي وطبقات OSI حتى طبقة النقل.",
      "فكرة عميل وخادم: تطبيق يستمع وآخر يتصل.",
      "طرفية لفحص المنافذ المستمعة على جهازك.",
    ],
    prerequisitesEn: [
      "Unit one: IP addressing, local delivery, and OSI layers up to transport.",
      "Client/server idea: one application listens, another connects.",
      "A terminal to inspect listening ports on your device.",
    ],
    objectivesAr: [
      "شرح المنفذ والمقبس والفرق بين منافذ معروفة ومسجلة ومؤقتة Ephemeral.",
      "تتبّع مصافحة TCP الثلاثية وأعلام SYN وSYN-ACK وACK وإغلاق الاتصال.",
      "شرح كيف تضمن أرقام التسلسل والإقرارات الترتيب واكتشاف الفقدان وإعادة الإرسال.",
      "اختيار TCP أو UDP لتطبيق معين بمبرر: ويب ومكالمات وألعاب وDNS وبث.",
      "قراءة منافذ جهازك المستمعة واتصالاته القائمة بأداة ss وربطها بعملياتها.",
    ],
    objectivesEn: [
      "Explain port and socket, and well-known vs registered vs ephemeral ports.",
      "Trace TCP's three-way handshake, SYN/SYN-ACK/ACK flags, and connection close.",
      "Explain how sequence numbers and ACKs guarantee order, loss detection, and retransmission.",
      "Choose TCP or UDP for a given application with justification: web, calls, games, DNS, streaming.",
      "Read your device's listening ports and established connections with ss, tied to processes.",
    ],
    explanationAr: [
      "المنفذ رقم 16 بت من 0 إلى 65535 يحدد التطبيق داخل الجهاز. المنافذ المعروفة 0–1023 محجوزة لخدمات قياسية: HTTP على 80 وHTTPS على 443 وDNS على 53 وSSH على 22. المسجلة 1024–49151 لتطبيقات الشركات، والمؤقتة Ephemeral من نحو 32768 أو 49152 فأعلى يختارها نظام التشغيل عشوائيًا لطرف العميل في كل اتصال صادر. المقبس (Socket) ثلاثي: عنوان IP ومنفذ وبروتوكول، والاتصال الكامل زوج مقبسَين: مقبس العميل ومقبس الخادم، ولهذا يستطيع خادم واحد بمنفذ 443 خدمة آلاف العملاء معًا لأن مقبس كل عميل مختلف.",
      "TCP يبدأ كل اتصال بمصافحة ثلاثية: العميل يرسل SYN برقم تسلسل ابتدائي عشوائي، الخادم يرد SYN-ACK برقمه ويقرّ برقم العميل زائد واحد، العميل يرد ACK. بعدها يتدفق تيار بايتات مرقّم: كل بايت له موضع في التسلسل، والمستقبل يقرّ بآخر بايت متصل وصله، فإذا ضاعت قطعة أعاد المرسل إرسالها بعد مهلة أو إقرارات مكررة، وإذا وصلت خارج الترتيب رتّبها المستقبل قبل التسليم للتطبيق. النتيجة عقد صارم: البيانات تصل كاملة مرتبة بلا تكرار، أو ينهار الاتصال معلنًا — لا صمت ولا نقص خفي.",
      "TCP أيضًا مواطن صالح على شبكة مشتركة: نافذة انزلاقية (Sliding Window) تحدّ كم بايتًا غير مقرّ يرسل دفعة واحدة حتى لا يغرق مستقبلًا بطيئًا، وتحكم بالازدحام يبطئ الإرسال عند إشارات فقدان حتى لا يخنق روابط مشتركة، وبداية بطيئة تتحسس سعة الطريق تدريجيًا. لهذا نسخة ملف كبيرة عبر TCP تتسارع ثم تستقر قرب سعة الرابط، ولهذا اتصالان TCP يتقاسمان رابطًا بعدل تقريبي دون منسق مركزي.",
      "UDP يرفض هذا كله بوعي: كل رسالة (Datagram) مستقلة بمنفذي مصدر ووجهة وطول ومجموع فحص، بلا مصافحة ولا تسلسل ولا إعادة. ما يصل يصل، وما يضيع يضيع، والتطبيق يقرر: مكالمة صوتية تفضل فقدان 20ms صوت على انتظار إعادة إرساله متأخرًا، ولعبة تفضل أحدث موضع على موضع قديم مضمون، وDNS سؤال صغير جوابه صغير فلا يستحق مصافحة. وحين يحتاج تطبيق UDP موثوقية جزئية يبنيها بنفسه فوقه كما فعل QUIC أساس HTTP/3: موثوقية بلا جمود رأس الخط في TCP.",
    ],
    explanationEn: [
      "A port is a 16-bit number 0–65535 identifying the application inside the device. Well-known ports 0–1023 are reserved for standard services: HTTP 80, HTTPS 443, DNS 53, SSH 22. Registered 1024–49151 for vendor applications, and ephemeral ports from about 32768 or 49152 upward are chosen randomly by the OS for the client side of each outbound connection. A socket is a triple—IP, port, protocol—and a full connection is a socket pair: client socket and server socket, which is how one server on port 443 serves thousands of clients at once, each client socket differing.",
      "TCP opens every connection with a three-way handshake: client sends SYN with a random initial sequence number, server replies SYN-ACK with its own number acknowledging the client's plus one, client answers ACK. Then a numbered byte stream flows: every byte has a sequence position, the receiver ACKs the last contiguous byte received; a lost segment is retransmitted after timeout or duplicate ACKs, and out-of-order arrivals are reordered before delivery to the application. The result is a strict contract: data arrives complete, ordered, unduplicated, or the connection fails loudly—no silence, no hidden gaps.",
      "TCP is also a good citizen on a shared network: a sliding window limits unacknowledged bytes in flight so a slow receiver is not drowned, congestion control slows sending at loss signals so shared links are not choked, and slow start probes path capacity gradually. Hence a large TCP transfer accelerates then settles near link capacity, and two TCP connections share a link roughly fairly with no central coordinator.",
      "UDP refuses all of it consciously: each datagram is independent with source/destination ports, length, and checksum—no handshake, sequencing, or retransmission. What arrives arrives; what is lost is lost; the application decides: a voice call prefers losing 20 ms of audio to waiting for its late retransmission, a game prefers the newest position over a guaranteed old one, and DNS is a small question with a small answer not worth a handshake. When a UDP application needs partial reliability it builds it itself, as QUIC—HTTP/3's base—did: reliability without TCP's head-of-line blocking.",
    ],
    sections: [
      {
        title: {
          ar: "المنافذ على جهازك الآن",
          en: "Ports on your device right now",
        },
        paragraphs: {
          ar: [
            "كل خدمة تستمع على جهازك منفذ مفتوح ينتظر اتصالًا، وكل اتصال قائم زوج مقبسَين. قراءة هذه القائمة مهارة أمنية وتشخيصية: منفذ مستمع لا تعرفه سؤال يجب إجابته، واتصال قائم لعنوان غريب في وقت خمول علامة تستحق النظر. أداة ss على لينكس وnetstat على ويندوز تعرضان الصورة كاملة مع العملية المالكة عند الصلاحية.",
            "لاحظ عنوان الاستماع: 127.0.0.1 يعني الخدمة محلية فقط لا تصلها الشبكة، و0.0.0.0 تعني كل الواجهات أي الشبكة كلها تستطيع الوصول. الفرق بينهما قرار أمني يتخذه المطور أحيانًا بلا انتباه فيعرض خدمة تطوير للعالم.",
          ],
          en: [
            "Every listening service on your device is an open port awaiting connection; every established connection is a socket pair. Reading this list is a security and diagnostic skill: an unknown listening port is a question demanding an answer, and an established connection to a strange address while idle deserves a look. ss on Linux and netstat on Windows show the full picture with owning process when privileged.",
            "Note the listen address: 127.0.0.1 means local-only, unreachable from the network; 0.0.0.0 means all interfaces, the whole network can reach it. The difference is a security decision developers sometimes make unthinkingly, exposing a dev service to the world.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ss -tuln            # منافذ TCP/UDP مستمعة، رقمية\nss -tn state established   # اتصالات TCP حية\n# Windows: netstat -ano | findstr LISTENING",
          explanation: {
            ar: "قائمتا الاستماع والاتصالات الحية: سطح جهازك الشبكي كاملًا.",
            en: "Listening and live-connection lists: your device's full network surface.",
          },
          expectedOutput:
            "tcp LISTEN 0 4096 127.0.0.1:631 0.0.0.0:*\nudp UNCONN 0 0 0.0.0.0:5353 0.0.0.0:*",
        },
        table: {
          title: { ar: "قرار: TCP أم UDP؟", en: "Decision: TCP or UDP?" },
          headers: {
            ar: ["التطبيق", "الاختيار", "المبرر"],
            en: ["Application", "Choice", "Justification"],
          },
          rows: [
            {
              cellsAr: ["ويب وملفات وبريد", "TCP", "اكتمال وترتيب إلزاميان"],
              cellsEn: [
                "Web, files, mail",
                "TCP",
                "Completeness and order mandatory",
              ],
            },
            {
              cellsAr: [
                "مكالمات صوت/فيديو حية",
                "UDP",
                "التأخير أعدى من فقدان لحظي",
              ],
              cellsEn: [
                "Live voice/video calls",
                "UDP",
                "Delay worse than momentary loss",
              ],
            },
            {
              cellsAr: [
                "DNS استعلام صغير",
                "UDP غالبًا",
                "سؤال وجواب بلا مصافحة",
              ],
              cellsEn: [
                "Small DNS query",
                "Mostly UDP",
                "Question/answer, no handshake",
              ],
            },
            {
              cellsAr: [
                "ألعاب تنافسية",
                "UDP",
                "أحدث حالة أهم من حالة قديمة مضمونة",
              ],
              cellsEn: [
                "Competitive games",
                "UDP",
                "Newest state beats guaranteed old state",
              ],
            },
            {
              cellsAr: [
                "HTTP/3 عبر QUIC",
                "UDP + موثوقية مبنية",
                "موثوقية بلا جمود رأس الخط",
              ],
              cellsEn: [
                "HTTP/3 via QUIC",
                "UDP + built reliability",
                "Reliability without head-of-line blocking",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: كل منفذ مستمع باب",
            en: "Security: every listening port is a door",
          },
          body: {
            ar: "راجع منافذ جهازك وخوادمك دوريًا؛ خدمة منسية تستمع على 0.0.0.0 ثغرة تنتظر ماسحًا.",
            en: "Review your device and server ports periodically; a forgotten service listening on 0.0.0.0 is a hole awaiting a scanner.",
          },
        },
      },
      {
        title: {
          ar: "المصافحة والأعلام في التقاط حقيقي",
          en: "Handshake and flags in a real capture",
        },
        paragraphs: {
          ar: [
            "الأعلام (Flags) بتات في ترويسة TCP تحمل معنى القطعة: SYN بدء، ACK إقرار، FIN إغلاق رشيق، RST قطع فوري، PSH ادفع البيانات للتطبيق الآن. مصافحة ناجحة SYN ثم SYN-ACK ثم ACK، وإغلاق رشيق FIN وACK من الطرفين، وRST ردًا على منفذ مغلق أو اتصال ميت. قراءة هذه الأعلام في Wireshark لاحقًا ستخبرك قصة أي اتصال في ثلاث حزم.",
            "منفذ مغلق يرد RST فورًا فيعرف العميل سريعًا، بينما جدار ناري صامت يسقط الحزمة بلا رد فينتظر العميل مهلات طويلة. الفرق بين «رفض سريع» و«صمت طويل» تشخيصي: الأول خدمة ميتة على جهاز حي، والثاني ترشيح أو طريق مقطوع.",
          ],
          en: [
            "Flags are bits in the TCP header carrying the segment's meaning: SYN start, ACK acknowledgment, FIN graceful close, RST immediate abort, PSH push data to the application now. A successful handshake is SYN, SYN-ACK, ACK; graceful close is FIN and ACK from both sides; RST answers a closed port or dead connection. Reading these flags in Wireshark later tells any connection's story in three packets.",
            "A closed port replies RST immediately so the client knows fast, while a silent firewall drops the packet with no reply and the client waits through long timeouts. 'Fast refusal' versus 'long silence' is diagnostic: the first is a dead service on a live device, the second filtering or a cut path.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# وقّت محاولة اتصال TCP لمنفذ حي ومغلق\ntime curl -s -o /dev/null https://example.com\ntime curl -s --connect-timeout 3 http://127.0.0.1:9 || echo 'refused/closed'\n# Port 9 (discard) is almost always closed: instant RST",
          explanation: {
            ar: "اتصال ناجح مقابل رفض فوري: إحساس عملي بفرق الرد والصمت.",
            en: "Successful connect versus instant refusal: a practical feel for reply vs silence.",
          },
          expectedOutput:
            "real 0.4s (HTTPS page fetched)\ncurl: (7) Failed to connect ... Connection refused",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رفض فوري معلومة، صمت معلومة أخرى",
            en: "Tip: fast refusal is information, silence is other information",
          },
          body: {
            ar: "Connection refused تعني وصلت الجهاز والمنفذ مغلق؛ Timeout تعني الحزمة ضاعت أو رُشّحت في الطريق.",
            en: "Connection refused means you reached the device and the port is closed; timeout means the packet was lost or filtered en route.",
          },
        },
      },
      {
        title: {
          ar: "مقبس عميل وخادم بيدك",
          en: "Client and server sockets by hand",
        },
        paragraphs: {
          ar: [
            "اكتب خادمًا يستمع وعميلًا يتصل على جهازك نفسه عبر loopback، ولاحظ المنفذ المؤقت الذي اختاره النظام للعميل وزوج المقبسَين كاملًا. هذا هو نموذج كل خدمة شبكية مهما كبرت: استمع، اقبل، اقرأ واكتب، أغلق. أطر الويب تخفيه لكنها لا تلغيه؛ فهمه يجعل أخطاء «المنفذ مشغول» و«رفض الاتصال» بديهية.",
            "خطأ «العنوان قيد الاستخدام» يعني خادمًا آخر يستمع على المنفذ نفسه؛ الحل إيقافه أو تغيير المنفذ، لا إعادة المحاولة عشوائيًا. وSO_REUSEADDR يعالج بقايا حالة TIME_WAIT بعد إغلاق سريع، تفصيل يقابل كل مطور خوادم.",
          ],
          en: [
            "Write a server that listens and a client that connects on your own device over loopback, noting the ephemeral port the OS chose for the client and the full socket pair. This is every network service's model however large: listen, accept, read/write, close. Web frameworks hide it but never abolish it; understanding it makes 'port in use' and 'connection refused' errors obvious.",
            "'Address already in use' means another server listens on the same port; the fix is stopping it or changing port, not random retrying. SO_REUSEADDR handles TIME_WAIT leftovers after quick close, a detail every server developer meets.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import socket, threading\nsrv = socket.socket(); srv.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nsrv.bind(('127.0.0.1', 0))  # منفذ 0 = نظام تشغيل يختار منفذًا حرًا\nsrv.listen(1); port = srv.getsockname()[1]\ndef serve():\n    conn, addr = srv.accept()\n    print('server sees client socket:', addr)\n    conn.sendall(b'hello from server'); conn.close(); srv.close()\nthreading.Thread(target=serve).start()\ncli = socket.create_connection(('127.0.0.1', port))\nprint('client socket:', cli.getsockname(), '-> server port', port)\nprint('received:', cli.recv(100).decode()); cli.close()",
          explanation: {
            ar: "خادم وعميل حقيقيان على loopback يطبعان زوج المقبسَين.",
            en: "Real server and client on loopback printing the socket pair.",
          },
          expectedOutput:
            "server sees client socket: ('127.0.0.1', 54321)\nclient socket: ('127.0.0.1', 54321) -> server port 40001\nreceived: hello from server",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المنفذ 0 طلب منفذ حر",
            en: "Note: port 0 requests a free port",
          },
          body: {
            ar: "ربط الخادم على منفذ 0 يجعل النظام يختار منفذًا حرًا — حيلة اختبارات نظيفة بلا تصادم.",
            en: "Binding a server to port 0 lets the OS choose a free port—a clean testing trick without collisions.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: سطح هجوم TCP وUDP — إغراق SYN والتضخيم بالانعكاس ودفاعهما",
          en: "2026 review: the TCP and UDP attack surface—SYN floods, reflection amplification, and their defenses",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل: خادم مختبرك يستمع على المنفذ 80. (1) عميل يرسل SYN فيحجز الخادم خانة اتصال نصف مفتوح ويرسل SYN-ACK. (2) العميل الشرعي يكمل بـACK فيُفتح الاتصال. (3) في إغراق SYN (SYN Flood) تأتي آلاف SYN بعناوين مصدر مزيفة لا تكمل المصافحة أبدًا، فتمتلئ خانات نصف المفتوح ويُرفض العملاء الشرعيون. الدفاع الكلاسيكي كعكات SYN ‏(SYN Cookies): لا يحجز الخادم خانة أصلًا، بل يشفّر حالة الاتصال في رقم التسلسل نفسه ويتحقق منها عند وصول ACK، مع حدود معدل وطابور انتظار أكبر وخدمة توزيع عند الحافة.",
            "UDP سطحه مختلف: بلا مصافحة، فيستطيع مهاجم تزوير عنوان مصدر الضحية في طلب صغير إلى خادم DNS أو NTP مفتوح، فيرد الخادم برد أكبر بكثير إلى الضحية — تضخيم بالانعكاس (Reflection Amplification). الدفاع ثلاثي: ترشيح الدخول BCP38 عند مزودي الخدمة يمنع خروج حزم بعناوين مصدر مزيفة، وإغلاق الخدمات المفتوحة أو تقييدها بعملائها، وتحديد معدل الردود المتشابهة (Response Rate Limiting) عند الخادم. لاحظ أن كلا الهجومين يستغل غياب التحقق من المصدر في تصميم البروتوكول، لا ثغرة في برنامج بعينه.",
            "التدريب دفاعي فقط داخل مختبر معزول تملكه: راقب حالات الاتصال والتقاط المصافحة على خادمك، وفعّل SYN Cookies وتحقق من قيمتها، ولا تولّد حركة إغراق أو تزوير عناوين نحو أي شبكة لا تملكها أو بلا تصريح صريح — فهذا خارج نطاق هذا الكورس وخارج القانون في أغلب البلدان.",
          ],
          en: [
            "An easy scenario: your lab server listens on port 80. (1) A client sends SYN; the server reserves a half-open slot and replies SYN-ACK. (2) A legitimate client completes with ACK and the connection opens. (3) In a SYN flood, thousands of SYNs arrive with spoofed sources that never complete the handshake, filling the half-open slots so legitimate clients are refused. The classic defense is SYN cookies: the server reserves no slot, encoding connection state into the sequence number itself and verifying it when the ACK returns—plus rate limits, a larger backlog, and edge distribution.",
            "UDP's surface differs: with no handshake, an attacker spoofs the victim's source address in a small request to an open DNS or NTP server, which replies with a much larger response to the victim—reflection amplification. Defense is threefold: BCP38 ingress filtering at providers blocks packets leaving with spoofed sources, open services get closed or restricted to their clients, and servers apply response rate limiting to similar replies. Notice both attacks exploit the protocol's lack of source verification, not a bug in one program.",
            "Practice is defensive only, inside an isolated lab you own: watch connection states and capture the handshake on your own server, enable SYN cookies and verify the setting, and never generate flood traffic or spoofed addresses toward any network you do not own or lack explicit authorization for—that is outside this course and unlawful in most countries.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) حالات الاتصال على خادم مختبرك  (2) هل SYN Cookies مفعّلة؟  (3) مصافحة واحدة في التقاط\nss -tan | head\nsysctl net.ipv4.tcp_syncookies\nsudo tcpdump -i any -nn 'tcp port 80 and tcp[tcpflags] & (tcp-syn|tcp-ack) != 0' -c 3",
          explanation: {
            ar: "(1) يعرض اتصالات TCP وحالاتها؛ راقب SYN-RECV لترى نصف المفتوح. (2) القيمة 1 تعني أن الكعكات تعمل عند امتلاء الطابور. (3) يلتقط ثلاث حزم مصافحة فقط على المنفذ 80: ‏[S] ثم [S.] ثم [.] — غيّر المنفذ إلى خدمة مختبر أخرى ولاحظ أن الالتقاط يصمت إن لم توجد حركة.",
            en: "(1) Shows TCP connections and states; watch SYN-RECV for half-open ones. (2) Value 1 means cookies engage when the backlog fills. (3) Captures just three handshake packets on port 80: [S], then [S.], then [.]—change the port to another lab service and notice the capture stays silent with no traffic.",
          },
          expectedOutput:
            "State      Recv-Q Send-Q Local Address:Port  Peer Address:Port\nLISTEN     0      511    0.0.0.0:80          0.0.0.0:*\nSYN-RECV   0      0      192.168.10.20:80    192.168.10.5:51024\nESTABLISHED 0     0      192.168.10.20:80    192.168.10.5:51025\nnet.ipv4.tcp_syncookies = 1\n14:02:11.101 IP 192.168.10.5.51024 > 192.168.10.20.80: Flags [S], seq 1000\n14:02:11.102 IP 192.168.10.20.80 > 192.168.10.5.51024: Flags [S.], seq 5000, ack 1001\n14:02:11.102 IP 192.168.10.5.51024 > 192.168.10.20.80: Flags [.], ack 5001",
        },
        table: {
          title: {
            ar: "قرار: أي دفاع لأي إغراق؟",
            en: "Decision: which defense for which flood?",
          },
          headers: {
            ar: ["الهجوم", "يستغل", "الدفاع الأول"],
            en: ["Attack", "Exploits", "First defense"],
          },
          rows: [
            {
              cellsAr: [
                "إغراق SYN",
                "حجز خانة قبل التحقق من العميل",
                "SYN Cookies + حدود معدل عند الحافة",
              ],
              cellsEn: [
                "SYN flood",
                "Slot reserved before client is verified",
                "SYN cookies + edge rate limits",
              ],
            },
            {
              cellsAr: [
                "تضخيم UDP بالانعكاس",
                "تزوير مصدر + رد أكبر من الطلب",
                "BCP38 + إغلاق الخدمات المفتوحة + RRL",
              ],
              cellsEn: [
                "UDP reflection amplification",
                "Spoofed source + reply larger than request",
                "BCP38 + close open services + RRL",
              ],
            },
            {
              cellsAr: [
                "إغراق تطبيق HTTP",
                "طلبات شرعية الشكل مكلفة",
                "حدود معدل لكل عميل وتخزين مؤقت وWAF",
              ],
              cellsEn: [
                "HTTP application flood",
                "Well-formed but expensive requests",
                "Per-client rate limits, caching, WAF",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: راقب ودافع، لا تهاجم",
            en: "Security: observe and defend, do not attack",
          },
          body: {
            ar: "فهم آلية الإغراق يكفي لبناء الدفاع وقياسه في مختبرك؛ توليد إغراق أو تزوير عناوين خارج مختبر مصرح ليس تدريبًا بل إضرار بالغير. وثّق في تقريرك الحالة قبل تفعيل الدفاع وبعده بأوامر المراقبة أعلاه.",
            en: "Understanding the flood mechanism is enough to build and measure the defense in your lab; generating floods or spoofed addresses outside an authorized lab is harm, not training. Document before/after state in your report with the monitoring commands above.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن TCP يرسل رسائل منفصلة",
          en: "Mistake: thinking TCP sends separate messages",
        },
        body: {
          ar: "TCP تيار بايتات بلا حدود رسائل؛ تطبيقك يحتاج تأطيرًا (طول أو فاصل) ليعرف أين تنتهي رسالة.",
          en: "TCP is a byte stream without message boundaries; your app needs framing (length or delimiter) to know where a message ends.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: UDP يعني غير موثوق فلا يصلح لشيء",
          en: "Mistake: UDP is unreliable so useless",
        },
        body: {
          ar: "UDP اختيار واعٍ حيث التأخير أعدى من الفقدان؛ مكالمات وألعاب وDNS وQUIC تقوم عليه.",
          en: "UDP is a conscious choice where delay beats loss; calls, games, DNS, and QUIC stand on it.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: خدمة تطوير على 0.0.0.0",
          en: "Mistake: a dev service on 0.0.0.0",
        },
        body: {
          ar: "خادم تطوير بلا مصادقة يستمع على كل الواجهات يعرضه لشبكتك كلها؛ اربطه بـ127.0.0.1.",
          en: "An unauthenticated dev server on all interfaces exposes it to your whole network; bind 127.0.0.1.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة منافذ جهازك",
          en: "Exercise: map your device's ports",
        },
        prompt: {
          ar: "اعرض المنافذ المستمعة على جهازك، وحدد كل خدمة وعنوان استماعها (محلي أم كل الواجهات)، وعلّم أي منفذ لا تعرفه للتحقيق.",
          en: "List listening ports on your device, identify each service and its listen address (local vs all interfaces), and flag any unknown port for investigation.",
        },
        requirements: {
          ar: [
            "مخرجات حقيقية من ss أو netstat.",
            "تصنيف كل منفذ: معروف/مجهول ومحلي/مكشوف.",
          ],
          en: [
            "Real ss or netstat output.",
            "Classify each port: known/unknown and local/exposed.",
          ],
        },
        hint: {
          ar: "ss -tulnp على لينكس يظهر العملية المالكة مع sudo.",
          en: "ss -tulnp on Linux shows the owning process with sudo.",
        },
        solution: {
          language: "bash",
          code: "ss -tuln\n# صنّف كل سطر:\n# 127.0.0.1:PORT  -> local only, lower risk\n# 0.0.0.0:PORT    -> network-exposed, must be known\n# [::]:PORT       -> IPv6 all interfaces, same check",
          explanation: {
            ar: "ثلاثة أنماط استماع وثلاثة مستويات انكشاف تراجعها كل مرة.",
            en: "Three listen patterns, three exposure levels to review every time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خادم صدى TCP وUDP",
          en: "Exercise: TCP and UDP echo servers",
        },
        prompt: {
          ar: "اكتب خادم صدى TCP وخادم صدى UDP على loopback وعميلًا لكل منهما، وقارن: ماذا يحدث عند إرسال لخادم متوقف في كل بروتوكول؟",
          en: "Write TCP and UDP echo servers on loopback with a client each, and compare: what happens sending to a stopped server in each protocol?",
        },
        requirements: {
          ar: ["صدى ناجح في البروتوكولين.", "ملاحظة فرق الرفض الفوري والصمت."],
          en: [
            "Successful echo in both protocols.",
            "Observe instant refusal vs silence difference.",
          ],
        },
        hint: {
          ar: "TCP المغلق يرد RST فيفشل الاتصال فورًا؛ UDP المغلق صامت غالبًا فينتظر العميل مهلته.",
          en: "Closed TCP replies RST failing connect instantly; closed UDP is usually silent, client waits its timeout.",
        },
        solution: {
          language: "python",
          code: "import socket\n# ذهاب وعودة صدى UDP على loopback\nsrv = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\nsrv.bind(('127.0.0.1', 0)); port = srv.getsockname()[1]\ncli = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\ncli.settimeout(2); cli.sendto(b'ping', ('127.0.0.1', port))\ndata, addr = srv.recvfrom(100); srv.sendto(data.upper(), addr)\nprint('UDP echo:', cli.recvfrom(100)[0].decode())",
          explanation: {
            ar: "صدى UDP بلا مصافحة: رسالة واحدة ذهابًا وعودة.",
            en: "UDP echo with no handshake: one datagram each way.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المنفذ يحدد التطبيق داخل الجهاز، والمقبس IP+منفذ+بروتوكول، والاتصال زوج مقبسَين.",
      "TCP: مصافحة ثلاثية وتسلسل وإقرارات وإعادة إرسال — تيار مرتب كامل أو فشل معلن.",
      "UDP: رسائل مستقلة بلا ضمان، اختيار واعٍ حيث التأخير أعدى من الفقدان.",
      "رفض فوري يعني منفذًا مغلقًا على جهاز حي؛ صمت طويل يعني ترشيحًا أو طريقًا مقطوعًا.",
      "كل منفذ مستمع على 0.0.0.0 باب مكشوف للشبكة؛ راجعه واعرف مالكه.",
    ],
    takeawaysEn: [
      "Port identifies the application in the device; socket is IP+port+protocol; a connection is a socket pair.",
      "TCP: three-way handshake, sequencing, ACKs, retransmission—an ordered complete stream or loud failure.",
      "UDP: independent unguaranteed datagrams, a conscious choice where delay beats loss.",
      "Fast refusal means closed port on a live device; long silence means filtering or a cut path.",
      "Every port listening on 0.0.0.0 is a network-exposed door; review it and know its owner.",
    ],
    glossary: [
      {
        term: "Port",
        definition: {
          ar: "رقم 16 بت يحدد التطبيق داخل الجهاز.",
          en: "16-bit number identifying the application inside the device.",
        },
      },
      {
        term: "Socket",
        definition: {
          ar: "ثلاثي IP ومنفذ وبروتوكول يعرّف طرف اتصال.",
          en: "IP, port, protocol triple defining a connection endpoint.",
        },
      },
      {
        term: "Three-Way Handshake",
        definition: {
          ar: "مصافحة TCP: SYN ثم SYN-ACK ثم ACK لفتح اتصال.",
          en: "TCP opening: SYN, SYN-ACK, ACK.",
        },
      },
      {
        term: "Ephemeral Port",
        definition: {
          ar: "منفذ مؤقت يختاره النظام لطرف العميل في اتصال صادر.",
          en: "Temporary port the OS picks for the client side of an outbound connection.",
        },
      },
      {
        term: "Datagram",
        definition: {
          ar: "رسالة UDP مستقلة بلا اتصال ولا ضمان وصول.",
          en: "An independent UDP message with no connection or delivery guarantee.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: منافذ واتصالات\nss -tuln                       # منافذ مستمعة\nss -tn state established       # اتصالات TCP حية\ncurl -sI https://example.com | head -1   # TCP+TLS+HTTP in one line",
    quiz: [
      {
        questionAr:
          "خادم ويب بمنفذ 443 يخدم 5000 عميل معًا. كيف يميّز اتصالاتهم؟",
        questionEn:
          "A web server on port 443 serves 5000 clients at once. How does it tell connections apart?",
        optionsAr: [
          "بزوج المقبسَين: مقبس كل عميل (IP ومنفذ مؤقت) مختلف",
          "بمنفذ خادم مختلف لكل عميل",
          "بعنوان MAC فقط",
          "لا يميز، يخدمهم بالتناوب واحدًا واحدًا",
        ],
        optionsEn: [
          "By socket pair: each client's socket (IP and ephemeral port) differs",
          "By a different server port per client",
          "By MAC address only",
          "It cannot; it serves them one by one in turn",
        ],
        answer: 0,
        explanationAr:
          "الاتصال يُعرَّف بطرفيه معًا، فمنفذ خادم واحد يستضيف آلاف الاتصالات.",
        explanationEn:
          "A connection is defined by both endpoints, so one server port hosts thousands of connections.",
      },
      {
        questionAr:
          "مكالمة فيديو حية تفقد 2% من الحزم. لماذا لا يعيد TCP إرسالها حلًا؟",
        questionEn:
          "A live video call loses 2% of packets. Why is TCP retransmission not the fix?",
        optionsAr: [
          "لأن TCP لا يعيد الإرسال أبدًا",
          "لأن الإطار المعاد يصل متأخرًا عن لحظة عرضه فيضر أكثر مما ينفع",
          "لأن الفيديو لا يستخدم حزمًا",
          "لأن المنافذ تنفد",
        ],
        optionsEn: [
          "Because TCP never retransmits",
          "Because the retransmitted frame arrives after its display moment, harming more than helping",
          "Because video uses no packets",
          "Because ports run out",
        ],
        answer: 1,
        explanationAr:
          "في الزمن الحقيقي البيانات القديمة المضمونة أسوأ من فجوة لحظية؛ UDP اختيار واعٍ.",
        explanationEn:
          "In real time, guaranteed old data is worse than a momentary gap; UDP is the conscious choice.",
      },
      {
        questionAr:
          "اتصال بمنفذ يرد Connection refused فورًا، وآخر ينتظر Timeout طويلًا. التفسير؟",
        questionEn:
          "One port replies Connection refused instantly; another waits a long timeout. Interpretation?",
        optionsAr: [
          "كلاهما الخدمة ميتة بالمعنى نفسه",
          "الأول جدار ناري والثاني منفذ مغلق",
          "الأول جهاز حي ومنفذ مغلق (RST)، والثاني ترشيح صامت أو طريق مقطوع",
          "لا فرق تشخيصي بينهما",
        ],
        optionsEn: [
          "Both mean the service is dead identically",
          "First is firewall, second closed port",
          "First: live device, closed port (RST); second: silent filtering or cut path",
          "No diagnostic difference",
        ],
        answer: 2,
        explanationAr:
          "الرفض الفوري معلومة وصول؛ الصمت معلومة غياب طريق أو ترشيح.",
        explanationEn:
          "Fast refusal is reachability information; silence signals missing path or filtering.",
      },
      {
        questionAr:
          "تطبيق TCP يرسل رسالتين «HELLO» و«WORLD» فيصلان «HELLOWORLD» دفعة واحدة. هل هذا خطأ شبكة؟",
        questionEn:
          "A TCP app sends 'HELLO' and 'WORLD'; they arrive as 'HELLOWORLD' at once. Network error?",
        optionsAr: [
          "نعم: ضاعت حزمة الفاصل",
          "نعم: المنفذ خاطئ",
          "لا: لأن UDP دمج الرسالتين",
          "لا: TCP تيار بايتات بلا حدود رسائل، والتأطير مسؤولية التطبيق",
        ],
        optionsEn: [
          "Yes: the separator packet was lost",
          "Yes: wrong port",
          "No: because UDP merged the messages",
          "No: TCP is a byte stream without message boundaries; framing is the app's job",
        ],
        answer: 3,
        explanationAr:
          "حدود الرسائل لا توجد في TCP؛ طول أو فاصل في بروتوكول تطبيقك يحلها.",
        explanationEn:
          "Message boundaries do not exist in TCP; length or delimiter in your app protocol solves it.",
      },
    ],
  },
  {
    slug: "dns-deep-dive",
    titleAr:
      "DNS بعمق: من الاسم إلى العنوان عبر التسلسل الهرمي والسجلات والتخزين المؤقت",
    titleEn:
      "DNS in depth: from name to address through hierarchy, records, and caching",
    summaryAr:
      "DNS دفتر عناوين الإنترنت الموزع: يترجم أسماء بشرية مثل example.com إلى عناوين IP وسجلات أخرى، عبر تسلسل هرمي من خوادم جذر ونطاقات عليا وخوادم موثوقة، مع تخزين مؤقت في كل مرحلة يجعل النظام سريعًا رغم حجمه العالمي. فهم أنواع السجلات A وAAAA وCNAME وMX وTXT وNS، وTTL الذي يحكم عمر التخزين، والفرق بين محلل تكراري وخادم موثوق، يحول أعطال «الموقع لا يفتح» الغامضة إلى تشخيص دقيق، ويحميك من أخطاء نشر تغيّر DNS فينتظر العالم كله انتهاء TTL.",
    summaryEn:
      "DNS is the internet's distributed address book: translating human names like example.com to IP addresses and other records, through a hierarchy of root, top-level, and authoritative servers, with caching at every stage making the system fast despite global scale. Understanding record types A, AAAA, CNAME, MX, TXT, NS, the TTL governing cache lifetime, and recursive resolver versus authoritative server turns mysterious 'site won't open' faults into precise diagnosis, and protects you from deployment mistakes where you change DNS and the whole world waits for TTL expiry.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc1035",
    prerequisitesAr: [
      "درس TCP/UDP: DNS يعمل غالبًا على UDP منفذ 53.",
      "فكرة اسم نطاق وعنوان IP والفرق بينهما.",
      "طرفية لأوامر dig وnslookup.",
    ],
    prerequisitesEn: [
      "TCP/UDP lesson: DNS mostly runs on UDP port 53.",
      "Domain name versus IP address idea.",
      "Terminal for dig and nslookup commands.",
    ],
    objectivesAr: [
      "تتبّع استعلام DNS كاملًا: ذاكرة محلية، محلل تكراري، جذر، نطاق أعلى، موثوق.",
      "استخدام سجلات A وAAAA وCNAME وMX وTXT وNS كلٌّ في غرضه الصحيح.",
      "شرح TTL وأثره على سرعة انتشار تغييرات DNS وتخطيط النشر.",
      "تشخيص أعطال DNS بأدوات dig: NXDOMAIN وSERVFAIL وسجل خاطئ وتخزين قديم.",
      "وصف أمن DNS: انتحال وتسميم ذاكرة وDNSSEC وDoH/DoT بحدود كل منها.",
    ],
    objectivesEn: [
      "Trace a full DNS query: local cache, recursive resolver, root, TLD, authoritative.",
      "Use A, AAAA, CNAME, MX, TXT, and NS records each for its correct purpose.",
      "Explain TTL and its effect on DNS change propagation and deployment planning.",
      "Diagnose DNS faults with dig: NXDOMAIN, SERVFAIL, wrong record, stale cache.",
      "Describe DNS security: spoofing, cache poisoning, DNSSEC, and DoH/DoT with each one's limits.",
    ],
    explanationAr: [
      "الاسم يُقرأ من اليمين هرميًا: example.com يعني نطاق example داخل النطاق الأعلى com داخل الجذر. حين يطلب متصفحك العنوان، يسأل أولًا ذاكرته المحلية وملف hosts، ثم محللًا تكراريًا (Recursive Resolver) عند مزودك أو خدمة عامة مثل 1.1.1.1 أو 8.8.8.8، وهذا المحلل يقوم بالرحلة نيابة عنك: يسأل خادم جذر عن خوادم com، ثم خادم com عن خوادم example.com الموثوقة، ثم الخادم الموثوق عن سجل A المطلوب، ويعيد الجواب مخزنًا إياه مؤقتًا لغيرك. رحلة كاملة تحدث مرة ثم تخدم الذاكرة آلاف الطلبات.",
      "السجلات أنواع لكل منها وظيفة: A عنوان IPv4، وAAAA عنوان IPv6، وCNAME اسم مستعار يشير لاسم آخر (لا يصلح لجذر النطاق نفسه)، وMX خوادم بريد النطاق بأولويات، وTXT نصوص تحقق وسياسات بريد SPF/DKIM/DMARC، وNS خوادم النطاق الموثوقة، وSOA بيانات إدارة المنطقة. خطأ سجل واحد يكسر خدمة واحدة بدقة: MX خاطئ يوقف البريد والموقع يعمل، وA خاطئ يوجه الزوار لخادم آخر والموقع «يعمل» عند غيرك من ذاكرة قديمة.",
      "TTL (Time To Live) عدد ثوانٍ يحق للذاكرة الاحتفاظ بالجواب: TTL ‏3600 يعني تغييرك قد لا يراه العالم حتى ساعة. تخطيط النشر المهني: اخفض TTL إلى 300 قبل تغيير مخطط بيوم، نفّذ التغيير، تأكد، ثم ارفعه. وTTL قصير دائمًا يسرّع التغيير لكنه يزيد استعلامات وبطئًا عند أعطال DNS، وطويل يسرّع ويصمد لكنه يبطئ التغيير — مقايضة واعية لا رقم عشوائي. لاحظ أن ذواكر متعددة الطبقات (متصفح ونظام ومحلل) قد تحتفظ بأجوبة مختلفة مؤقتًا، فـ«يعمل عندي ولا يعمل عندك» بعد تغيير DNS طبيعي حتى انتهاء TTL.",
      "DNS الكلاسيكي بلا تشفير ولا مصادقة قوية: مزودك يرى كل أسماء تزورها، ومهاجم على الطريق قد يزور جوابًا يرسلك لخادم مزيف، وتسميم ذاكرة محلل يضلل كل مستخدميه. الدفاعات بحدودها: DNSSEC يوقّع السجلات فيتحقق المحلل من صحتها لكنه لا يشفر الاستعلام، وDoH/DoT يشفران الطريق إلى المحلل فيخفيان الأسماء عن الشبكة المحلية لكن المحلل نفسه ما زال يراها. اختيار محلل موثوق قرار خصوصية، وHTTPS بشهاداته خط الدفاع الأخير حتى لو كُذب عليك في DNS.",
    ],
    explanationEn: [
      "A name reads hierarchically right-to-left: example.com means domain example inside top-level com inside the root. When your browser needs the address it asks its local cache and hosts file first, then a recursive resolver at your ISP or a public service like 1.1.1.1 or 8.8.8.8, and that resolver journeys for you: asks a root server for com's servers, then com's server for example.com's authoritative servers, then the authoritative server for the A record, returning the answer and caching it for others. The full journey happens once; cache then serves thousands of requests.",
      "Record types each have a job: A is an IPv4 address, AAAA IPv6, CNAME an alias pointing to another name (invalid at the zone root itself), MX the domain's mail servers with priorities, TXT verification texts and mail policies SPF/DKIM/DMARC, NS the domain's authoritative servers, SOA zone management data. One wrong record breaks exactly one service: wrong MX stops mail while the site works; wrong A sends visitors to another server while the site 'works' for others from stale cache.",
      "TTL (Time To Live) is seconds a cache may keep the answer: TTL 3600 means your change may be invisible to the world for an hour. Professional deployment planning: lower TTL to 300 a day before a planned change, make the change, verify, then raise it. Permanently short TTL speeds changes but adds queries and slowness during DNS outages; long TTL is fast and resilient but slows change—a conscious tradeoff, not a random number. Note layered caches (browser, OS, resolver) may temporarily hold different answers, so 'works for me, not for you' after a DNS change is normal until TTL expiry.",
      "Classic DNS has no encryption and weak authentication: your ISP sees every name you visit, an on-path attacker can forge an answer sending you to a fake server, and poisoning a resolver's cache misleads all its users. Defenses with limits: DNSSEC signs records so the resolver verifies authenticity but does not encrypt the query; DoH/DoT encrypt the path to the resolver, hiding names from the local network, but the resolver itself still sees them. Choosing a trustworthy resolver is a privacy decision, and HTTPS with its certificates is the last line even if DNS lies to you.",
    ],
    sections: [
      {
        title: { ar: "استعلام حقيقي بأداة dig", en: "A real query with dig" },
        paragraphs: {
          ar: [
            "dig يعرض الجواب وTTL والخادم الذي رد وزمن الاستعلام. اسأل عن أنواع مختلفة وقارن: A وMX وNS وTXT للنطاق نفسه، ولاحظ أن كل سؤال مستقل بذاكرته وTTL الخاص. واسأل محللًا عامًا محددًا @1.1.1.1 لتجاوز ذاكرة مزودك عند الشك في قدمها.",
            "رموز الحالة تشخيصية: NOERROR جواب طبيعي، NXDOMAIN الاسم غير موجود أصلًا، SERVFAIL المحلل فشل في الوصول لجواب موثوق، وجواب فارغ بلا خطأ يعني الاسم موجود لكن لا سجل من النوع المطلوب. أربعة معانٍ مختلفة لأربعة أعطال مختلفة.",
          ],
          en: [
            "dig shows the answer, TTL, answering server, and query time. Ask different types and compare: A, MX, NS, TXT for the same domain, noting each question is independent with its own cache and TTL. Query a specific public resolver @1.1.1.1 to bypass your ISP's cache when suspecting staleness.",
            "Status codes are diagnostic: NOERROR normal answer, NXDOMAIN the name does not exist at all, SERVFAIL the resolver failed to get an authoritative answer, and an empty answer without error means the name exists but has no record of that type. Four meanings for four different faults.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "dig example.com A +short\ndig example.com MX +short\ndig example.com NS +short\ndig @1.1.1.1 example.com A   # اسأل محللًا محددًا، انظر TTL\ndig nonexistent-xyz.example.com  # observe NXDOMAIN status",
          explanation: {
            ar: "خمسة استعلامات ترسم خريطة سجلات نطاق وحالات خطأ DNS.",
            en: "Five queries mapping a domain's records and DNS error states.",
          },
          expectedOutput:
            "93.184.216.34\n0 .\na.iana-servers.net.\nb.iana-servers.net.\n;; ->>HEADER<<- opcode: QUERY, status: NOERROR\n;; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN",
        },
        table: {
          title: {
            ar: "أنواع سجلات DNS ووظائفها",
            en: "DNS record types and jobs",
          },
          headers: {
            ar: ["السجل", "الوظيفة", "مثال"],
            en: ["Record", "Job", "Example"],
          },
          rows: [
            {
              cellsAr: ["A", "اسم ← IPv4", "example.com ← 93.184.216.34"],
              cellsEn: ["A", "Name → IPv4", "example.com → 93.184.216.34"],
            },
            {
              cellsAr: ["AAAA", "اسم ← IPv6", "example.com ← 2606:2800:..."],
              cellsEn: ["AAAA", "Name → IPv6", "example.com → 2606:2800:..."],
            },
            {
              cellsAr: ["CNAME", "اسم مستعار لاسم آخر", "www ← example.com"],
              cellsEn: ["CNAME", "Alias to another name", "www → example.com"],
            },
            {
              cellsAr: ["MX", "خوادم بريد بأولوية", "10 mail.example.com"],
              cellsEn: [
                "MX",
                "Mail servers with priority",
                "10 mail.example.com",
              ],
            },
            {
              cellsAr: ["TXT", "تحقق وسياسات بريد", "SPF/DKIM/DMARC"],
              cellsEn: ["TXT", "Verification, mail policy", "SPF/DKIM/DMARC"],
            },
            {
              cellsAr: ["NS", "الخوادم الموثوقة للنطاق", "ns1.provider.net"],
              cellsEn: [
                "NS",
                "Domain's authoritative servers",
                "ns1.provider.net",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: CNAME لا يصلح للجذر",
            en: "Note: CNAME is invalid at the root",
          },
          body: {
            ar: "نطاقك نفسه example.com لا يكون CNAME لاسم آخر؛ استخدم A/AAAA أو خاصية ALIAS عند مزودك.",
            en: "Your bare domain example.com cannot be a CNAME to another name; use A/AAAA or your provider's ALIAS feature.",
          },
        },
      },
      {
        title: {
          ar: "TTL وتخطيط تغيير بلا مفاجآت",
          en: "TTL and planning a change without surprises",
        },
        paragraphs: {
          ar: [
            "سيناريو نشر: ستنقل موقعك لخادم جديد غدًا. اليوم اخفض TTL سجل A من 3600 إلى 300 وانتظر ساعة حتى تنتهي الذواكر القديمة، غدًا غيّر العنوان فينتشر خلال خمس دقائق، راقب الخادمين معًا حتى يخلو القديم من الحركة، ثم ارفع TTL. من يغيّر العنوان مباشرة بـTTL يوم كامل يعيش يومًا من «يعمل عند نصف الزوار» بلا قدرة إصلاح.",
            "تحقق الانتشار بسؤال محللات عامة متعددة ومقارنة الأجوبة، لا بفتح الموقع من جهازك وحده فذاكرتك المحلية تخدعك. وأبقِ الخادم القديم يعمل فترة تداخل حتى آخر TTL، فإطفاؤه فورًا يقطع من لم تحدّث ذاكرته بعد.",
          ],
          en: [
            "Deployment scenario: moving your site to a new server tomorrow. Today lower the A record TTL from 3600 to 300 and wait an hour for old caches to expire; tomorrow change the address and it spreads within five minutes; watch both servers until the old empties of traffic, then raise TTL. Whoever changes the address directly with a day-long TTL lives a day of 'works for half the visitors' with no ability to fix.",
            "Verify propagation by asking several public resolvers and comparing answers, not by opening the site from your device alone—your local cache deceives you. Keep the old server running through an overlap period until the last TTL; switching it off immediately cuts whoever has not refreshed yet.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# قارن إجابات عبر محللات أثناء تغيير\ndig @1.1.1.1 example.com A +short\ndig @8.8.8.8 example.com A +short\ndig @9.9.9.9 example.com A +short\n# All three equal = propagation effectively complete",
          explanation: {
            ar: "ثلاثة محللات متفقة تعني انتشارًا مكتملًا عمليًا.",
            en: "Three agreeing resolvers mean propagation effectively complete.",
          },
          expectedOutput: "93.184.216.34\n93.184.216.34\n93.184.216.34",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اخفض TTL قبل التغيير لا بعده",
            en: "Tip: lower TTL before the change, not after",
          },
          body: {
            ar: "خفض TTL بعد تغيير العنوان لا يسرّع شيئًا؛ الذواكر تحتفظ بالجواب القديم بـTTL القديم.",
            en: "Lowering TTL after changing the address speeds nothing; caches hold the old answer under the old TTL.",
          },
        },
      },
      {
        title: {
          ar: "أعطال DNS وتشخيصها المنهجي",
          en: "DNS faults and systematic diagnosis",
        },
        paragraphs: {
          ar: [
            "منهج الفحص: هل ينجح ping لعنوان رقمي؟ إن نعم فالشبكة حية والعطل DNS أو أعلى. اسأل dig: NXDOMAIN يعني اسمًا خاطئًا أو سجلًا محذوفًا، SERVFAIL يعني محللًا أو خوادم موثوقة ميتة، جواب بعنوان قديم يعني ذاكرة لم تنتهِ أو سجلًا لم يتغير عند المصدر — قارن بسؤال الخادم الموثوق مباشرة. وملف hosts المحلي يتجاوز DNS كله، فسطر قديم منسي فيه يفسر «جهاز واحد فقط يرى الموقع القديم».",
            "أمنيًا، راقب سجلات نطاقك كأصول: نطاق فرعي منسي يشير لخدمة سحابية محذوفة (Dangling DNS) يستطيع مهاجم ادعاءها فيسيطر على اسمك الفرعي. جرد دوري للسجلات وحذف ما لا مالك له صيانة أمنية لا تجميل.",
          ],
          en: [
            "Check method: does ping to a numeric address succeed? If yes, the network lives and the fault is DNS or above. Ask dig: NXDOMAIN means wrong name or deleted record; SERVFAIL means resolver or authoritative servers dead; an old-address answer means unexpired cache or the record unchanged at source—compare by asking the authoritative server directly. The local hosts file overrides all DNS, so a forgotten old line explains 'only one device sees the old site'.",
            "Security-wise, watch your domain's records as assets: a forgotten subdomain pointing to a deleted cloud service (dangling DNS) can be claimed by an attacker who then controls your subdomain. Periodic record inventory deleting ownerless entries is security maintenance, not cosmetics.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ping -c 2 1.1.1.1                 # رقمي: شبكة حية؟\ndig example.com A +short          # عبر محللك\ndig @a.iana-servers.net example.com A +short  # موثوق مباشر\ngrep -i example /etc/hosts        # local override check",
          explanation: {
            ar: "أربع خطوات تعزل: شبكة، محلل، مصدر موثوق، تجاوز محلي.",
            en: "Four steps isolating: network, resolver, authoritative source, local override.",
          },
          expectedOutput:
            "2 packets transmitted, 2 received\n93.184.216.34\n93.184.216.34\n(no hosts override)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سجلات DNS أصول لا زينة",
            en: "Security: DNS records are assets, not decoration",
          },
          body: {
            ar: "نطاق فرعي منسي لخدمة محذوفة باب استيلاء على اسمك؛ اجرد سجلاتك واحذف ما لا مالك له.",
            en: "A forgotten subdomain to a deleted service is a takeover door to your name; inventory records and delete the ownerless.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير DNS وتوقع انتشار فوري",
          en: "Mistake: changing DNS expecting instant propagation",
        },
        body: {
          ar: "TTL يحكم الذواكر؛ اخفضه قبل التغيير المخطط بيوم وانتظر انتهاء القديم.",
          en: "TTL governs caches; lower it a day before a planned change and wait out the old.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CNAME على جذر النطاق",
          en: "Mistake: CNAME at the domain root",
        },
        body: {
          ar: "الجذر يحتاج سجلات أخرى إلزامية فلا يكون مستعارًا؛ استخدم A أو ALIAS المزود.",
          en: "The root needs other mandatory records so cannot be an alias; use A or provider ALIAS.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نطاقات فرعية منسية لخدمات محذوفة",
          en: "Mistake: forgotten subdomains to deleted services",
        },
        body: {
          ar: "Dangling DNS يتيح لمهاجم ادعاء الخدمة والسيطرة على اسمك الفرعي.",
          en: "Dangling DNS lets an attacker claim the service and control your subdomain.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة DNS لنطاق حقيقي",
          en: "Exercise: DNS map of a real domain",
        },
        prompt: {
          ar: "اختر نطاقًا عامًا واجمع سجلات A وAAAA وMX وNS وTXT بأداة dig مع TTL كل سجل، واشرح وظيفة كل سجل وجدته أو غيابه.",
          en: "Pick a public domain and collect A, AAAA, MX, NS, and TXT records with dig including each TTL, explaining every record found or its absence.",
        },
        requirements: {
          ar: ["مخرجات dig حقيقية مع TTL.", "تفسير غياب أي نوع سجل."],
          en: [
            "Real dig output with TTLs.",
            "Explain any missing record type.",
          ],
        },
        hint: {
          ar: "dig domain TYPE لكل نوع، ولاحظ TTL المتبقي في الجواب.",
          en: "dig domain TYPE per type; note remaining TTL in the answer.",
        },
        solution: {
          language: "bash",
          code: 'for t in A AAAA MX NS TXT; do echo "== $t"; dig example.com $t +noall +answer; done',
          explanation: {
            ar: "خمسة استعلامات ترسم سطح DNS الكامل لنطاق في ثوانٍ.",
            en: "Five queries drawing a domain's full DNS surface in seconds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة نقل موقع بلا انقطاع",
          en: "Exercise: zero-downtime site move plan",
        },
        prompt: {
          ar: "موقع TTL سجله 86400 سينتقل لخادم جديد بعد 3 أيام. اكتب خطة يومًا بيوم: خفض TTL ومتى، تغيير العنوان، تحقق انتشار، إطفاء القديم — مع مبرر كل توقيت.",
          en: "A site with record TTL 86400 moves to a new server in 3 days. Write a day-by-day plan: TTL lowering and when, address change, propagation verification, old server shutdown—justifying each timing.",
        },
        requirements: {
          ar: [
            "توقيتات مبنية على TTL الحالي والجديد عدديًا.",
            "فترة تداخل يعمل فيها الخادمان معًا.",
          ],
          en: [
            "Timings based numerically on current and new TTL.",
            "Overlap period with both servers running.",
          ],
        },
        hint: {
          ar: "خفض TTL اليوم لا يسري إلا بعد انتهاء TTL القديم 86400 في الذواكر.",
          en: "Lowering TTL today takes effect only after the old 86400 TTL expires in caches.",
        },
        solution: {
          language: "bash",
          code: "# يوم -3: اخفض TTL 86400 -> 300 (ذواكر قديمة ما زالت تحمل 86400)\n# يوم -2: كل ذواكر الآن تحمل إجابات TTL 300\n# يوم 0: غيّر سجل A؛ انتشار <= 5 دقائق\n#         تحقق عبر @1.1.1.1 @8.8.8.8 @9.9.9.9\n# Day +1: old server traffic ~0; raise TTL to 3600; retire old",
          explanation: {
            ar: "خطة تحترم فيزياء الذواكر: لا انتشار أسرع من TTL المحفوظ.",
            en: "A plan respecting cache physics: no propagation faster than the stored TTL.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DNS هرمي موزع: جذر ونطاق أعلى وموثوق، ومحلل تكراري يرحل نيابة عنك ويخزن.",
      "كل سجل وظيفة: A وAAAA للعناوين، CNAME مستعار، MX بريد، TXT تحقق، NS موثوقون.",
      "TTL يحكم انتشار التغيير؛ اخفضه قبل النشر المخطط وانتظر انتهاء القديم.",
      "NXDOMAIN وSERVFAIL وجواب قديم ثلاثة أعطال مختلفة بتشخيص مختلف.",
      "DNSSEC يصادق ولا يشفر، وDoH/DoT يشفر الطريق والمحلل ما زال يرى.",
    ],
    takeawaysEn: [
      "DNS is distributed hierarchy: root, TLD, authoritative, and a recursive resolver journeying and caching for you.",
      "Each record a job: A/AAAA addresses, CNAME alias, MX mail, TXT verification, NS authoritative.",
      "TTL governs change propagation; lower it before planned deployment and wait out the old.",
      "NXDOMAIN, SERVFAIL, and stale answer are three different faults with different diagnoses.",
      "DNSSEC authenticates without encrypting; DoH/DoT encrypt the path while the resolver still sees.",
    ],
    glossary: [
      {
        term: "Recursive Resolver",
        definition: {
          ar: "محلل يقوم برحلة الاستعلام كاملة نيابة عنك ويخزن الأجوبة.",
          en: "Resolver performing the full query journey for you and caching answers.",
        },
      },
      {
        term: "Authoritative Server",
        definition: {
          ar: "الخادم صاحب الحقيقة الرسمية لسجلات نطاق ما.",
          en: "Server holding the official truth for a domain's records.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "ثواني احتفاظ الذاكرة بجواب DNS قبل إعادة السؤال.",
          en: "Seconds a cache keeps a DNS answer before re-asking.",
        },
      },
      {
        term: "NXDOMAIN",
        definition: {
          ar: "رد يعني الاسم المطلوب غير موجود أصلًا.",
          en: "Reply meaning the queried name does not exist at all.",
        },
      },
      {
        term: "Dangling DNS",
        definition: {
          ar: "سجل منسي يشير لخدمة محذوفة قابلة لادعاء مهاجم.",
          en: "Forgotten record pointing to a deleted service an attacker can claim.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: DNS في أربعة استعلامات\ndig example.com A +short\ndig example.com MX +short\ndig example.com NS +short\ndig @1.1.1.1 example.com A +noall +answer   # note the TTL",
    quiz: [
      {
        questionAr:
          "غيّرت سجل A قبل ساعة وTTL القديم 86400، ونصف الزوار يصل الخادم القديم. التفسير والدرس؟",
        questionEn:
          "You changed the A record an hour ago with old TTL 86400; half the visitors reach the old server. Explanation and lesson?",
        optionsAr: [
          "ذواكر تحتفظ بالجواب القديم حتى يوم؛ اخفض TTL قبل التغيير المخطط",
          "الخادم الجديد مكسور",
          "DNS يحتاج إعادة تشغيل عالمية",
          "الزوار يكتبون الاسم خطأ",
        ],
        optionsEn: [
          "Caches hold the old answer up to a day; lower TTL before planned changes",
          "The new server is broken",
          "DNS needs a global restart",
          "Visitors type the name wrong",
        ],
        answer: 0,
        explanationAr:
          "فيزياء الذواكر: لا انتشار أسرع من TTL المحفوظ عند كل محلل.",
        explanationEn:
          "Cache physics: no propagation faster than the TTL stored at each resolver.",
      },
      {
        questionAr: "الموقع يعمل والبريد متوقف بعد تعديل DNS. أول سجل تفحصه؟",
        questionEn:
          "Site works, mail stopped after a DNS edit. First record to check?",
        optionsAr: [
          "A عنوان الموقع",
          "MX خوادم البريد وأولوياتها",
          "NS الخوادم الموثوقة",
          "AAAA عنوان IPv6",
        ],
        optionsEn: [
          "A site address",
          "MX mail servers and priorities",
          "NS authoritative servers",
          "AAAA IPv6 address",
        ],
        answer: 1,
        explanationAr: "كل سجل خدمة مستقلة؛ عطل البريد وحده يشير إلى MX.",
        explanationEn:
          "Each record is an independent service; mail-only failure points to MX.",
      },
      {
        questionAr: "dig يرد NXDOMAIN لاسم تتوقع وجوده. المعنى الدقيق؟",
        questionEn:
          "dig replies NXDOMAIN for a name you expect to exist. Precise meaning?",
        optionsAr: [
          "الخادم مشغول مؤقتًا",
          "الاسم موجود بلا سجل A فقط",
          "الاسم غير موجود أصلًا في DNS: خطأ كتابة أو سجل محذوف",
          "الذاكرة قديمة",
        ],
        optionsEn: [
          "Server temporarily busy",
          "Name exists but merely lacks an A record",
          "The name does not exist in DNS at all: typo or deleted record",
          "Cache is stale",
        ],
        answer: 2,
        explanationAr: "NXDOMAIN حكم وجود، لا حكم نوع سجل ولا ازدحام.",
        explanationEn:
          "NXDOMAIN is an existence verdict, not record-type or congestion.",
      },
      {
        questionAr: "DoH يشفر استعلامات DNS. ما الذي يبقى مكشوفًا رغم ذلك؟",
        questionEn:
          "DoH encrypts DNS queries. What remains exposed despite it?",
        optionsAr: [
          "لا شيء إطلاقًا",
          "محتوى صفحات HTTPS",
          "كلمات سرك",
          "المحلل نفسه يرى أسماءك، وعناوين IP الوجهات مرئية للشبكة",
        ],
        optionsEn: [
          "Nothing at all",
          "HTTPS page contents",
          "Your passwords",
          "The resolver itself sees your names, and destination IPs remain visible to the network",
        ],
        answer: 3,
        explanationAr:
          "DoH يخفي الأسماء عن الشبكة المحلية لا عن المحلل، وIP الوجهة يبقى في كل حزمة.",
        explanationEn:
          "DoH hides names from the local network, not the resolver, and destination IP stays in every packet.",
      },
    ],
  },
  {
    slug: "dhcp-address-assignment",
    titleAr: "DHCP: كيف يحصل جهازك على عنوانه وبوابته وDNS تلقائيًا",
    titleEn:
      "DHCP: how your device automatically gets its address, gateway, and DNS",
    summaryAr:
      "حين يتصل جهازك بشبكة جديدة لا يعرف عنوانه ولا بوابته ولا خادم أسمائه؛ DHCP هو الموظف الذي يسلّمه كل ذلك في ثوانٍ عبر رقصة DORA الرباعية: اكتشاف وعرّض وطلب وإقرار، كلها بثًا في البداية لأن العميل بلا عنوان بعد. العنوان إيجار (Lease) بمهلة تجديد، لا ملكية أبدية، وبركة العناوين وخيارات البوابة وDNS وحجوزات الأجهزة الثابتة كلها قرارات تصميم في خادم DHCP. فهم DHCP يفسر نصف أعطال «متصل بلا إنترنت» ويحمي شبكتك من خادم DHCP دخيل يوزع عناوين مسمومة.",
    summaryEn:
      "When your device joins a new network it knows neither its address, gateway, nor name server; DHCP is the clerk handing it all over in seconds through the four-step DORA dance: Discover, Offer, Request, Acknowledge—all broadcast at first because the client has no address yet. The address is a lease with renewal timing, not eternal ownership, and the address pool, gateway/DNS options, and static reservations are all design decisions on the DHCP server. Understanding DHCP explains half of 'connected but no internet' faults and protects your network from a rogue DHCP server handing out poisoned settings.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2131",
    prerequisitesAr: [
      "دروس العنونة وVLSM: برك وثوابت وحجوزات وبوابات.",
      "البث العام Broadcast من درس Ethernet وARP.",
      "UDP منفذا 67 و68 سيظهران في الرقصة.",
    ],
    prerequisitesEn: [
      "Addressing and VLSM lessons: pools, statics, reservations, gateways.",
      "Broadcast from the Ethernet and ARP lesson.",
      "UDP ports 67 and 68 will appear in the dance.",
    ],
    objectivesAr: [
      "تتبّع رقصة DORA كاملة بمنافذ UDP 67/68 ولماذا تبدأ بالبث.",
      "شرح الإيجار والتجديد عند نصف المهلة وإعادة الربط وإطلاق العنوان.",
      "تصميم بركة DHCP وخيارات بوابة وDNS وحجوزات بلا تعارض مع الثوابت.",
      "تشخيص أعطال DHCP: عنوان 169.254 وبركة ممتلئة وخيارات خاطئة وخادم دخيل.",
      "وصف مرحّل DHCP Relay لخدمة شبكات متعددة من خادم واحد.",
    ],
    objectivesEn: [
      "Trace the full DORA dance with UDP ports 67/68 and why it starts with broadcast.",
      "Explain leasing, renewal at half-life, rebinding, and address release.",
      "Design a DHCP pool with gateway/DNS options and reservations conflict-free with statics.",
      "Diagnose DHCP faults: 169.254 address, exhausted pool, wrong options, rogue server.",
      "Describe DHCP relay serving multiple networks from one server.",
    ],
    explanationAr: [
      "رقصة DORA: جهازك بلا عنوان فيبث Discover من 0.0.0.0 إلى كل الشبكة على UDP منفذ 67: «أي خادم DHCP هنا؟» فيرد الخادم Offer بعنوان مقترح وخياراته، فيبث جهازك Request: «أقبل عرض هذا الخادم» — بثًا ليعلم بقية الخوادم أن عروضهم رُفضت — فيختم الخادم بـACK مؤكدًا الإيجار ومهلته. أربع رسائل في أجزاء ثانية، وبعدها جهازك يعرف عنوانه وقناعه وبوابته وDNS واسم نطاقه المحلي، جاهزًا لكل دروس الكورس السابقة دفعة واحدة.",
      "العنوان إيجار لا ملكية: مهلة مثل 12 أو 24 ساعة، وعند نصفها يطلب العميل التجديد من خادمه مباشرة، فإن صمت الخادم أعاد البث عند 87.5% بحثًا عن أي خادم، فإن انتهت المهلة بلا تجديد أطلق العنوان وعاد بلا هوية شبكية. الإيجار القصير يناسب شبكات ضيوف متقلبة يحرر العناوين سريعًا، والطويل يناسب مكاتب مستقرة يقلل حركة التجديد ويصمد أمام عطل خادم مؤقت. جهاز يغادر الشبكة قد يطلق عنوانه بأدب، لكن أغلب الأجهزة تختفي فجأة فيبقى العنوان محجوزًا حتى انتهاء إيجاره — سبب امتلاء برك صغيرة بأجهزة راحلة.",
      "خادم DHCP يوزع أكثر من عنوان: خيارات (Options) فيها البوابة الافتراضية وخوادم DNS واسم النطاق وخادم وقت NTP وأحيانًا ملف إقلاع شبكي. خيار واحد خاطئ يصنع عطلًا جماعيًا أنيقًا: بوابة خاطئة في الخيارات تعني كل جهاز جديد بلا إنترنت بينما القديمة تعمل من إيجاراتها السابقة — بصمة تشخيصية كلاسيكية. والحجوزات تربط MAC بعنوان ثابت داخل نظام الخادم، فتأخذ الطابعة والخادم العنوان نفسه دائمًا بلا إعداد يدوي على الجهاز نفسه.",
      "DHCP بلا مصادقة كأقرانه القدامى: أي جهاز على الشبكة يستطيع تشغيل خادم DHCP دخيل (Rogue) يسبق الشرعي في الرد فيوزع بوابة هي جهاز المهاجم وDNS مزيفًا، فيمر كل جديد عبره. الدفاع في المبدّلات المدارة: DHCP Snooping يثق بمنافذ الخادم الشرعي فقط ويرفض عروض DHCP من منافذ المستخدمين. وفي البيت: موجّه ثانٍ وصله قريب بلا انتباه فيوزع عناوين شبكة أخرى هو النسخة المنزلية من العطل نفسه.",
    ],
    explanationEn: [
      "The DORA dance: your device, addressless, broadcasts Discover from 0.0.0.0 to the whole network on UDP port 67: 'any DHCP server here?' The server replies Offer with a proposed address and options; your device broadcasts Request: 'I accept this server's offer'—broadcast so other servers know their offers were declined—and the server seals with ACK confirming the lease and its duration. Four messages in fractions of a second, after which your device knows its address, mask, gateway, DNS, and local domain name, ready for all the course's previous lessons at once.",
      "The address is a lease, not ownership: a duration like 12 or 24 hours; at half-life the client renews directly with its server; if the server is silent it re-broadcasts at 87.5% seeking any server; if the lease expires unrenewed it releases the address and returns to network anonymity. Short leases suit churning guest networks, freeing addresses quickly; long leases suit stable offices, reducing renewal traffic and surviving temporary server outage. A departing device may politely release, but most vanish suddenly, the address staying reserved until lease expiry—why small pools fill with departed devices.",
      "A DHCP server distributes more than an address: options carrying default gateway, DNS servers, domain name, NTP time server, sometimes a network boot file. One wrong option makes an elegant mass fault: a wrong gateway in options means every new device has no internet while old ones work from previous leases—a classic diagnostic fingerprint. Reservations bind a MAC to a fixed address inside the server's system, so printer and server always get the same address with no manual device configuration.",
      "DHCP is unauthenticated like its old peers: any device on the network can run a rogue DHCP server answering faster than the legitimate one, distributing itself as gateway and a fake DNS, so every newcomer passes through it. Defense on managed switches: DHCP snooping trusts only legitimate server ports and rejects DHCP offers from user ports. At home, a second router plugged in carelessly distributing another network's addresses is the domestic version of the same fault.",
    ],
    sections: [
      {
        title: { ar: "DORA في التقاط حقيقي", en: "DORA in a real capture" },
        paragraphs: {
          ar: [
            "راقب طلب عنوان جديد: أربع رسائل UDP بين منفذي 68 للعميل و67 للخادم، أولاها من 0.0.0.0 إلى عنوان البث 255.255.255.255 لأن العميل لا يعرف شيئًا بعد. في عرض الخادم ترى العنوان المقترح والخيارات كاملة: قناع وبوابة وDNS ومهلة إيجار. هذه الرسائل الأربع وثيقة ميلاد هوية جهازك الشبكية.",
            "طلب عنوان يدويًا بأدوات النظام يجبر رقصة جديدة ويفيد تشخيصيًا: نجاحها يبرّئ الخادم والبركة، وفشلها مع عنوان 169.254 يؤكد غياب خادم يرد أصلًا.",
          ],
          en: [
            "Watch a new address request: four UDP messages between client port 68 and server port 67, the first from 0.0.0.0 to broadcast 255.255.255.255 because the client knows nothing yet. In the server's offer you see the proposed address and full options: mask, gateway, DNS, lease duration. These four messages are your device's network identity birth certificate.",
            "Manually requesting an address with system tools forces a fresh dance and helps diagnosis: success clears server and pool; failure with a 169.254 address confirms no server answers at all.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# افرض عقد DHCP جديدًا (Linux، NetworkManager)\nnmcli device disconnect wlan0 && nmcli device connect wlan0\nip -brief addr show wlan0\n# راقب DORA حيًا (sudo): sudo tcpdump -i any port 67 or port 68 -n\n# Windows: ipconfig /release  then  ipconfig /renew",
          explanation: {
            ar: "إعادة اتصال تجبر DORA جديدة وعنوانًا ظاهرًا بعدها.",
            en: "Reconnecting forces a fresh DORA with the resulting address shown.",
          },
          expectedOutput: "wlan0 UP 192.168.1.37/24",
        },
        table: {
          title: { ar: "رسائل DORA الأربع", en: "The four DORA messages" },
          headers: {
            ar: ["الرسالة", "من ← إلى", "المعنى"],
            en: ["Message", "From → to", "Meaning"],
          },
          rows: [
            {
              cellsAr: ["Discover", "عميل ← بث", "أي خادم DHCP هنا؟"],
              cellsEn: [
                "Discover",
                "Client → broadcast",
                "Any DHCP server here?",
              ],
            },
            {
              cellsAr: ["Offer", "خادم ← عميل", "عنوان وخيارات مقترحة"],
              cellsEn: [
                "Offer",
                "Server → client",
                "Proposed address and options",
              ],
            },
            {
              cellsAr: ["Request", "عميل ← بث", "أقبل عرض هذا الخادم"],
              cellsEn: [
                "Request",
                "Client → broadcast",
                "I accept this server's offer",
              ],
            },
            {
              cellsAr: ["ACK", "خادم ← عميل", "إيجار مؤكد بمهلته"],
              cellsEn: [
                "ACK",
                "Server → client",
                "Lease confirmed with duration",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لماذا Request بث لا أحادي؟",
            en: "Note: why is Request broadcast, not unicast?",
          },
          body: {
            ar: "ليعلم كل خادم عرضَ أن العميل اختار غيره فيحرر عرضه المحجوز فورًا.",
            en: "So every offering server learns the client chose another and frees its reserved offer immediately.",
          },
        },
      },
      {
        title: {
          ar: "بركة وخيارات وحجوزات بلا تعارض",
          en: "Pool, options, and reservations without conflict",
        },
        paragraphs: {
          ar: [
            "تصميم بركة سليم من درس VLSM: شبكة .0/26 مضيفونها .1–.62، بوابة .1 ثابتة، خوادم وطابعات حجوزات .2–.9، بركة DHCP من .10 إلى .60، واحتياط أخير. الخيارات: بوابة .1 وDNS موثوق واسم نطاق محلي. كل رقم موثق في خطة العنونة، وكل تغيير في الخادم يطابق الوثيقة أو يعدّلها أولًا.",
            "حجم البركة قرار سعة: بركة 50 عنوانًا لمكتب 40 جهازًا وضيوف متقلبين تمتلئ بإيجارات أجهزة راحلة، فيأتي موظف جديد فلا عنوان له رغم أن نصف البركة أشباح. مهلة إيجار أقصر أو بركة أوسع أو كلاهما، بقرار عددي موثق.",
          ],
          en: [
            "Sound pool design from the VLSM lesson: network .0/26, hosts .1–.62, gateway .1 static, servers and printers reservations .2–.9, DHCP pool .10 to .60, tail reserve. Options: gateway .1, trusted DNS, local domain name. Every number documented in the addressing plan; every server change matches the document or edits it first.",
            "Pool size is a capacity decision: a 50-address pool for 40 devices plus churning guests fills with departed devices' leases, so a new employee gets no address while half the pool is ghosts. Shorter lease or wider pool or both, by documented numeric decision.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم تصميم DHCP بأسلوب dnsmasq (أرقام موثقة)\n# dhcp-range=192.168.50.10,192.168.50.60,255.255.255.192,12h\n# dhcp-host=3c:22:fb:8a:10:4d,192.168.50.3   # file server reservation\n# dhcp-option=option:router,192.168.50.1\n# dhcp-option=option:dns-server,192.168.50.1,1.1.1.1",
          explanation: {
            ar: "بركة وحجز وخيارا بوابة وDNS: تصميم DHCP كامل في أربعة أسطر.",
            en: "Pool, reservation, gateway and DNS options: complete DHCP design in four lines.",
          },
          expectedOutput:
            "Pool .10-.60 /26, server .3 reserved, gateway+DNS .1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مهلة الإيجار قرار سعة",
            en: "Tip: lease duration is a capacity decision",
          },
          body: {
            ar: "ضيوف متقلبون مهلة ساعات، مكتب مستقر مهلة يوم فأكثر؛ المهلة الخاطئة تملأ البركة أشباحًا أو ترهق الخادم تجديدًا.",
            en: "Churning guests: hours-long leases; stable office: a day or more. Wrong duration fills the pool with ghosts or burdens the server with renewals.",
          },
        },
      },
      {
        title: {
          ar: "أعطال DHCP وبصماتها",
          en: "DHCP faults and their fingerprints",
        },
        paragraphs: {
          ar: [
            "أربع بصمات تحفظها: عنوان 169.254 يعني لا خادم يرد أصلًا — كابل أو نقطة وصول أو خادم ميت. أجهزة جديدة بلا إنترنت وقديمة تعمل تعني خيارات خاطئة في عرض جديد أو بركة ممتلئة. أجهزة تأخذ عناوين شبكة غريبة تعني خادمًا دخيلًا أو موجّهًا ثانيًا. جهاز واحد بعنوان مكرر يعني ثابتًا يدويًا داخل البركة. كل بصمة تقود لإصلاح مختلف، فلا تعيد تشغيل كل شيء عشوائيًا.",
            "مرحّل DHCP (Relay) يحل خدمة شبكات متعددة: الموجّه يستقبل بث Discover في شبكة بلا خادم ويمرره أحاديًا لخادم مركزي مع علامة الشبكة المصدر، فيرد الخادم بعنوان من بركة تلك الشبكة. بهذا خادم واحد موثق يخدم كل VLANs المكتب بدل خادم لكل شبكة.",
          ],
          en: [
            "Four fingerprints to memorize: a 169.254 address means no server answers at all—cable, access point, or dead server. New devices offline while old work means wrong options in new offers or an exhausted pool. Devices taking a strange network's addresses means a rogue server or second router. One device with a duplicate address means a manual static inside the pool. Each fingerprint leads to a different fix; do not randomly reboot everything.",
            "DHCP relay solves serving multiple networks: the router receives broadcast Discover on a serverless network and forwards it unicast to a central server tagged with the source network, which replies with an address from that network's pool. One documented server thus serves all office VLANs instead of a server per network.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فرز عطل DHCP على جهاز متأثر\nip -brief addr            # 169.254.x.x = no server answered\nip route show default     # خيار بوابة سليم؟\ncat /etc/resolv.conf      # خيار DNS سليم؟\n# Compare with a working device: same network? same gateway?",
          explanation: {
            ar: "ثلاثة أسئلة تفصل بصمات أعطال DHCP الأربع.",
            en: "Three questions separating the four DHCP fault fingerprints.",
          },
          expectedOutput:
            "wlan0 UP 192.168.1.37/24\ndefault via 192.168.1.1\nnameserver 192.168.1.1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: خادم DHCP دخيل يسمم الشبكة",
            en: "Security: a rogue DHCP server poisons the network",
          },
          body: {
            ar: "عروض DHCP بلا مصادقة؛ DHCP Snooping في المبدّل المدار يثق بمنافذ الخادم الشرعي فقط.",
            en: "DHCP offers are unauthenticated; DHCP snooping on a managed switch trusts only legitimate server ports.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بركة تشمل الثوابت والبوابة",
          en: "Mistake: a pool including statics and gateway",
        },
        body: {
          ar: "بركة تبدأ من .1 تمنح عنوان البوابة لجهاز عابر فتنهار الشبكة كلها.",
          en: "A pool starting at .1 grants the gateway's address to a passing device and the whole network collapses.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مهلة إيجار أسبوع لشبكة ضيوف",
          en: "Mistake: week-long leases on a guest network",
        },
        body: {
          ar: "البركة تمتلئ إيجارات أجهزة غادرت منذ أيام فيُرفض ضيوف حاضرون.",
          en: "The pool fills with leases of devices gone for days and present guests are refused.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: موجّه ثانٍ على الشبكة بلا إعداد",
          en: "Mistake: a second router on the network unconfigured",
        },
        body: {
          ar: "يوزع عناوين شبكته منافسًا الخادم الشرعي فيتخبط كل جهاز جديد.",
          en: "It distributes its own network's addresses competing with the legitimate server, confusing every newcomer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ إيجار جهازك",
          en: "Exercise: read your device's lease",
        },
        prompt: {
          ar: "اعرض تفاصيل إيجار DHCP على جهازك: العنوان والخادم المانح والبوابة وDNS ومهلة الإيجار ووقت التجديد، وفسّر كل قيمة.",
          en: "Show your device's DHCP lease details: address, granting server, gateway, DNS, lease duration, and renewal time, explaining each value.",
        },
        requirements: {
          ar: [
            "مخرجات حقيقية من نظامك.",
            "تفسير مهلة الإيجار وموعد التجديد عند نصفها.",
          ],
          en: [
            "Real output from your system.",
            "Explain lease duration and half-life renewal.",
          ],
        },
        hint: {
          ar: "nmcli device show على لينكس، ipconfig /all على ويندوز يظهر Lease Obtained/Expires.",
          en: "nmcli device show on Linux; ipconfig /all on Windows shows Lease Obtained/Expires.",
        },
        solution: {
          language: "bash",
          code: "nmcli device show wlan0 | grep -iE 'dhcp|address|gateway|dns'\n# DHCP4.OPTION lease_time, dhcp_server_identifier,\n# routers, domain_name_servers tell the full lease story",
          explanation: {
            ar: "خيارات الإيجار كاملة من مصدرها: خادم ومهلة وبوابة وDNS.",
            en: "Full lease options from their source: server, duration, gateway, DNS.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم DHCP لشبكة ضيوف ومكتب",
          en: "Exercise: design DHCP for guest and office networks",
        },
        prompt: {
          ar: "شبكتا ضيوف /24 بمئة زائر يوميًا متقلبين ومكتب /24 بأربعين موظفًا ثابتين. صمم بركة ومهلة إيجار وخيارات لكل شبكة بمبرر عددي.",
          en: "Guest /24 with 100 churning daily visitors and office /24 with 40 stable staff. Design pool, lease duration, and options per network with numeric justification.",
        },
        requirements: {
          ar: [
            "مهلة ضيوف قصيرة ومهلة مكتب طويلة بمبرر سعة.",
            "خيارات بوابة وDNS لكل شبكة.",
          ],
          en: [
            "Short guest lease and long office lease with capacity justification.",
            "Gateway and DNS options per network.",
          ],
        },
        hint: {
          ar: "زائر يبقى ساعتين بمهلة 4 ساعات يحرر عنوانه في اليوم نفسه؛ موظف ثابت مهلة 24 ساعة صمود أمام عطل خادم.",
          en: "A two-hour visitor with a 4-hour lease frees the address same day; stable staff with 24-hour lease survive server outage.",
        },
        solution: {
          language: "bash",
          code: "# Guests 10.60.30.0/24: pool .10-.250, lease 4h, gw/DNS .1\n#   100 visitors/day churn: 4h lease recycles addresses\n# Office 10.60.10.0/24: pool .10-.200, lease 24h, gw/DNS .1\n#   طاقم مستقر: عقد طويل ينجو انقطاع DHCP يومًا\n# Reservations: printers/servers outside pools, documented",
          explanation: {
            ar: "مهلتان مختلفتان لطبيعتين مختلفتين، بقرار سعة موثق لكل منهما.",
            en: "Two durations for two natures, each a documented capacity decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DORA أربع رسائل: اكتشاف وعرض وطلب وإقرار، تبدأ بثًا لأن العميل بلا عنوان.",
      "العنوان إيجار بمهلة وتجديد عند النصف، لا ملكية أبدية.",
      "الخيارات بوابة وDNS واسم نطاق؛ خيار خاطئ عطل جماعي للأجهزة الجديدة.",
      "169.254 لا خادم يرد، وعناوين غريبة خادم دخيل، وبصمات تحفظها.",
      "DHCP Snooping ومرحّل Relay: حماية وخدمة شبكات متعددة من خادم واحد.",
    ],
    takeawaysEn: [
      "DORA is four messages: Discover, Offer, Request, Acknowledge, starting broadcast because the client has no address.",
      "The address is a lease with duration and half-life renewal, not eternal ownership.",
      "Options carry gateway, DNS, domain; one wrong option is a mass fault for new devices.",
      "169.254 means no server answers; strange addresses mean a rogue server—fingerprints to memorize.",
      "DHCP snooping and relay: protection, and serving many networks from one server.",
    ],
    glossary: [
      {
        term: "DORA",
        definition: {
          ar: "رقصة DHCP الرباعية: Discover وOffer وRequest وACK.",
          en: "DHCP's four-step dance: Discover, Offer, Request, ACK.",
        },
      },
      {
        term: "Lease",
        definition: {
          ar: "إيجار عنوان بمهلة زمنية وتجديد قبل انتهائها.",
          en: "An address lease with duration and renewal before expiry.",
        },
      },
      {
        term: "Pool / Scope",
        definition: {
          ar: "مدى العناوين الذي يمنحه خادم DHCP في شبكة ما.",
          en: "Address range a DHCP server grants on a network.",
        },
      },
      {
        term: "Rogue DHCP",
        definition: {
          ar: "خادم DHCP غير شرعي يوزع إعدادات مسمومة على الشبكة.",
          en: "Illegitimate DHCP server distributing poisoned settings on the network.",
        },
      },
      {
        term: "DHCP Relay",
        definition: {
          ar: "تمرير الموجّه طلبات DHCP لخادم مركزي في شبكة أخرى.",
          en: "Router forwarding DHCP requests to a central server on another network.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: عقد DHCP الخاص بك\nip -brief addr\nip route show default\ncat /etc/resolv.conf\n# Address + gateway + DNS: all three arrived via DHCP DORA",
    quiz: [
      {
        questionAr: "جهاز جديد أخذ 169.254.5.5 ولا إنترنت. التشخيص الأول؟",
        questionEn:
          "A new device got 169.254.5.5 and no internet. First diagnosis?",
        optionsAr: [
          "لا خادم DHCP يرد: افحص الرابط ونقطة الوصول والخادم",
          "DNS ميت فقط",
          "البركة ممتلئة حتمًا",
          "البوابة خاطئة في الخيارات",
        ],
        optionsEn: [
          "No DHCP server answers: check link, access point, and server",
          "Only DNS is dead",
          "The pool is certainly full",
          "Wrong gateway in options",
        ],
        answer: 0,
        explanationAr: "169.254 عنوان ذاتي عند غياب أي عرض DHCP.",
        explanationEn: "169.254 is self-assigned when no DHCP offer arrives.",
      },
      {
        questionAr:
          "أجهزة جديدة تأخذ عناوين 192.168.0.x بينما شبكة المكتب 10.60.10.0/24. السبب الأرجح؟",
        questionEn:
          "New devices take 192.168.0.x addresses while the office network is 10.60.10.0/24. Likely cause?",
        optionsAr: [
          "TTL منتهٍ",
          "خادم DHCP دخيل أو موجّه ثانٍ يوزع شبكته منافسًا الشرعي",
          "قناع خاطئ على الأجهزة",
          "ازدحام Wi-Fi",
        ],
        optionsEn: [
          "Expired TTL",
          "A rogue DHCP server or second router distributing its network against the legitimate one",
          "Wrong mask on devices",
          "Wi-Fi congestion",
        ],
        answer: 1,
        explanationAr: "عناوين شبكة غريبة بصمة خادم منافس يسبق الشرعي في الرد.",
        explanationEn:
          "Strange-network addresses fingerprint a competing server answering first.",
      },
      {
        questionAr: "لماذا يجدّد العميل إيجاره عند نصف المهلة لا عند انتهائها؟",
        questionEn:
          "Why does the client renew at half the lease, not at expiry?",
        optionsAr: [
          "لأن الخادم ينسى بعد النصف",
          "عادة بلا سبب",
          "ليترك وقتًا لمحاولات بديلة وبث عام قبل فقدان العنوان",
          "ليغيّر عنوانه دوريًا",
        ],
        optionsEn: [
          "Because the server forgets after half",
          "Habit without reason",
          "To leave time for fallback attempts and broadcast before losing the address",
          "To change its address periodically",
        ],
        answer: 2,
        explanationAr:
          "التجديد المبكر هامش أمان: فشل المحاولة الأولى لا يعني فقدان الهوية.",
        explanationEn:
          "Early renewal is a safety margin: first-attempt failure need not mean losing identity.",
      },
      {
        questionAr:
          "بركة ضيوف 50 عنوانًا ومهلة إيجار أسبوع و100 زائر يوميًا. النتيجة المتوقعة؟",
        questionEn:
          "Guest pool of 50 addresses, week-long leases, 100 visitors daily. Expected result?",
        optionsAr: [
          "يعمل كل شيء لأن العناوين تُعاد فور المغادرة",
          "يتسارع الإنترنت",
          "ينكسر DNS",
          "تمتلئ البركة إيجارات راحلة فيُرفض زوار حاضرون؛ قصّر المهلة أو وسّع البركة",
        ],
        optionsEn: [
          "All works because addresses return instantly on departure",
          "Internet speeds up",
          "DNS breaks",
          "Pool fills with departed leases refusing present visitors; shorten lease or widen pool",
        ],
        answer: 3,
        explanationAr: "الإيجار الطويل مع تقلب عالٍ وصفة امتلاء أشباح.",
        explanationEn: "Long leases with high churn are a ghost-fill recipe.",
      },
    ],
  },
  {
    slug: "http-https-tls",
    titleAr: "HTTP وHTTPS وTLS: طلب الويب ومصافحة التشفير والشهادات",
    titleEn:
      "HTTP, HTTPS, and TLS: the web request, encryption handshake, and certificates",
    summaryAr:
      "كل صفحة تفتحها طلب HTTP: طريقة ومسار وترويسات، ورد برمز حالة وترويسات وجسم، فوق اتصال TCP وغالبًا داخل نفق TLS مشفر هو HTTPS. TLS يضيف ثلاث ضمانات: سرية فلا يقرأ وسيط المحتوى، وسلامة فلا يعدّله، ومصادقة خادم بشهادة تربط الاسم بمفتاح عام توقّعه سلطة شهادات يثق بها متصفحك. فهم رموز الحالة وترويسات التخزين المؤقت ومصافحة TLS وSNI يجعلك تشخّص أعطال ويب بدقة: شهادة منتهية أم اسم لا يطابق أم خادم يرد 502 أم ذاكرة CDN قديمة.",
    summaryEn:
      "Every page you open is an HTTP request: method, path, headers, and a reply with status code, headers, and body, over a TCP connection and usually inside an encrypted TLS tunnel—HTTPS. TLS adds three guarantees: confidentiality so no intermediary reads content, integrity so none modifies it, and server authentication via a certificate binding the name to a public key signed by a certificate authority your browser trusts. Understanding status codes, cache headers, the TLS handshake, and SNI lets you diagnose web faults precisely: expired certificate, name mismatch, a server returning 502, or stale CDN cache.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc9110",
    prerequisitesAr: [
      "دروس TCP والمنافذ وDNS: HTTP على 80 وHTTPS على 443.",
      "فكرة مفتاح عام وخاص بحدس عام سنبني عليه.",
      "طرفية لأداة curl وفحص الشهادات.",
    ],
    prerequisitesEn: [
      "TCP/ports and DNS lessons: HTTP on 80, HTTPS on 443.",
      "Public/private key idea at intuitive level to build on.",
      "Terminal for curl and certificate inspection.",
    ],
    objectivesAr: [
      "قراءة طلب HTTP ورده: طريقة ومسار وترويسات ورمز حالة وجسم.",
      "تصنيف رموز الحالة 2xx و3xx و4xx و5xx وتشخيص أشهرها.",
      "تتبّع مصافحة TLS: تفاوض وشهادة وتبادل مفاتيح وتشفير متماثل لاحق.",
      "فحص شهادة موقع: الاسم والصلاحية والمُصدر وسلسلة الثقة.",
      "شرح SNI واستضافة مواقع كثيرة على IP واحد، وHSTS وترقية HTTP إلى HTTPS.",
    ],
    objectivesEn: [
      "Read an HTTP request and reply: method, path, headers, status code, body.",
      "Classify status codes 2xx, 3xx, 4xx, 5xx and diagnose the famous ones.",
      "Trace the TLS handshake: negotiation, certificate, key exchange, then symmetric encryption.",
      "Inspect a site's certificate: name, validity, issuer, and chain of trust.",
      "Explain SNI and many sites on one IP, plus HSTS and HTTP-to-HTTPS upgrade.",
    ],
    explanationAr: [
      "طلب HTTP نص منظم: سطر أول فيه الطريقة والمسار والإصدار مثل GET /courses HTTP/1.1، ثم ترويسات Host وUser-Agent وAccept وCookie، ثم سطر فارغ وجسم اختياري في POST. الرد: سطر حالة مثل HTTP/1.1 200 OK، ترويسات Content-Type وContent-Length وCache-Control وSet-Cookie، ثم الجسم. HTTP عديم الحالة (Stateless): كل طلب مستقل لا ذاكرة له، والكوكيز هي الحيلة التي تبني جلسة فوقه. HTTP/2 وHTTP/3 يضغطان ويوازيان الطلبات على اتصال واحد أو عبر QUIC، لكن نموذج الطلب والرد نفسه لم يتغير منذ 1991.",
      "رموز الحالة لغة تشخيص: 2xx نجاح و200 أشهرها، 3xx إعادة توجيه و301 دائم و302 مؤقت و304 لم يتغير فاستخدم ذاكرتك، 4xx خطأ عميل و400 طلب مشوه و401 غير مصادق و403 ممنوع و404 غير موجود و429 أبطئ فقد تجاوزت الحد، 5xx خطأ خادم و500 عطل داخلي و502 بوابة وسيطة تلقت ردًا فاسدًا و503 خدمة غير متاحة مؤقتًا و504 مهلة بوابة. من يقرأ الرمز يعرف أين يبحث: 4xx عند الطلب والصلاحيات، 5xx عند الخادم وبنيته.",
      "مصافحة TLS قبل أول بايت HTTP: العميل يرسل ClientHello بإصدارات وخوارزميات يدعمها واسم الموقع SNI، الخادم يرد بشهادته وخوارزمية مختارة، يتحقق العميل أن الشهادة للاسم المطلوب وسارية وموقعة بسلسلة تنتهي بسلطة يثق بها، ثم يتبادل الطرفان سرًا عبر تشفير غير متماثل حديث (ECDHE) يمنح سرية أمامية: تسرب مفتاح الخادم غدًا لا يفك جلسات الأمس. بعدها كل البيانات مشفرة بمفتاح متماثل سريع. ما يبقى مكشوفًا للوسيط: عنوان IP الخادم واسم SNI غالبًا وحجم الحركة وتوقيتها، لا المحتوى ولا المسار ولا الكوكيز.",
      "SNI (Server Name Indication) يحل معضلة الاستضافة المشتركة: آلاف المواقع على IP واحد، والعميل يعلن الاسم المطلوب في أول مصافحة فيقدم الخادم الشهادة الصحيحة ويوجّه للموقع الصحيح. وHSTS ترويسة يأمر بها الموقع المتصفح: لا تكلمني إلا HTTPS مستقبلًا، فتُغلق نافذة هجوم تخفيض الاتصال إلى HTTP مكشوف. وشهادة منتهية أو اسم لا يطابق أو سلسلة ناقصة أعطال نشر كلاسيكية يمنعها تجديد آلي مثل Let's Encrypt ومراقبة انتهاء قبل وقوعها.",
    ],
    explanationEn: [
      "An HTTP request is structured text: first line with method, path, version like GET /courses HTTP/1.1, then headers Host, User-Agent, Accept, Cookie, then a blank line and optional body in POST. The reply: status line like HTTP/1.1 200 OK, headers Content-Type, Content-Length, Cache-Control, Set-Cookie, then body. HTTP is stateless: each request independent with no memory, cookies being the trick building sessions atop it. HTTP/2 and HTTP/3 compress and parallelize requests over one connection or QUIC, but the request/reply model itself is unchanged since 1991.",
      "Status codes are a diagnostic language: 2xx success, 200 the famous; 3xx redirection, 301 permanent, 302 temporary, 304 not modified use your cache; 4xx client error, 400 malformed request, 401 unauthenticated, 403 forbidden, 404 not found, 429 slow down rate-limited; 5xx server error, 500 internal fault, 502 gateway got a bad reply, 503 temporarily unavailable, 504 gateway timeout. Reading the code tells you where to look: 4xx at request and permissions, 5xx at server and its infrastructure.",
      "The TLS handshake precedes the first HTTP byte: client sends ClientHello with supported versions/algorithms and the site name SNI; server replies with its certificate and chosen algorithm; client verifies the certificate matches the requested name, is valid, and chains to a trusted authority; then both exchange a secret via modern asymmetric crypto (ECDHE) granting forward secrecy: tomorrow's server-key leak cannot decrypt yesterday's sessions. Afterwards all data is encrypted with a fast symmetric key. What stays visible to intermediaries: server IP, usually the SNI name, traffic size and timing—not content, path, or cookies.",
      "SNI (Server Name Indication) solves shared hosting: thousands of sites on one IP, and the client announces the wanted name in the first handshake so the server presents the right certificate and routes to the right site. HSTS is a header ordering the browser: only ever speak HTTPS to me, closing the downgrade-to-plaintext attack window. Expired certificates, name mismatches, and incomplete chains are classic deployment faults prevented by automated renewal like Let's Encrypt and expiry monitoring before the fact.",
    ],
    sections: [
      {
        title: {
          ar: "طلب ورد حقيقيان بـcurl",
          en: "Real request and reply with curl",
        },
        paragraphs: {
          ar: [
            "curl -v يعرض الرحلة كاملة: حل DNS، اتصال TCP، مصافحة TLS بشهادتها، طلب HTTP بترويساته، رد برمز وترويسات. قراءة هذا السجل مهارة تشخيص ويب أساسية: كل مرحلة تفشل برسالة مختلفة تخبرك طبقتها فورًا، من Could not resolve host إلى SSL certificate problem إلى HTTP 502.",
            "جرّب أيضًا طلب HEAD بترويسات فقط، وطلبًا لصفحة غير موجودة ترى 404، وإعادة توجيه HTTP إلى HTTPS ترى 301 وموقعها الجديد في ترويسة Location.",
          ],
          en: [
            "curl -v shows the whole journey: DNS resolution, TCP connect, TLS handshake with certificate, HTTP request with headers, reply with code and headers. Reading this log is a core web-diagnostic skill: each stage fails with a different message naming its layer instantly, from Could not resolve host to SSL certificate problem to HTTP 502.",
            "Also try a HEAD request for headers only, a missing page showing 404, and an HTTP-to-HTTPS redirect showing 301 with its new location in the Location header.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "curl -sI https://example.com | head -8\ncurl -s -o /dev/null -w '%{http_code} %{time_total}s\\n' https://example.com\ncurl -sI http://example.com | head -5   # expect 301 to https (many sites)",
          explanation: {
            ar: "ترويسات ورمز وزمن وإعادة توجيه: سطح HTTP كاملًا في ثلاثة أوامر.",
            en: "Headers, code, time, and redirect: the HTTP surface in three commands.",
          },
          expectedOutput:
            "HTTP/2 200\ncontent-type: text/html; charset=UTF-8\n200 0.412s",
        },
        table: {
          title: { ar: "رموز حالة تشخيصية", en: "Diagnostic status codes" },
          headers: {
            ar: ["الرمز", "المعنى", "أين تبحث؟"],
            en: ["Code", "Meaning", "Where to look?"],
          },
          rows: [
            {
              cellsAr: ["200", "نجاح", "—"],
              cellsEn: ["200", "Success", "—"],
            },
            {
              cellsAr: [
                "301 / 302",
                "إعادة توجيه دائمة/مؤقتة",
                "ترويسة Location",
              ],
              cellsEn: [
                "301 / 302",
                "Permanent/temporary redirect",
                "Location header",
              ],
            },
            {
              cellsAr: ["401 / 403", "غير مصادق / ممنوع", "هوية وصلاحيات"],
              cellsEn: [
                "401 / 403",
                "Unauthenticated / forbidden",
                "Identity and permissions",
              ],
            },
            {
              cellsAr: ["404", "غير موجود", "مسار أو سجل محذوف"],
              cellsEn: ["404", "Not found", "Path or deleted record"],
            },
            {
              cellsAr: ["429", "تجاوزت حد المعدل", "أبطئ وأعد بعد مهلة"],
              cellsEn: ["429", "Rate limited", "Slow down, retry after delay"],
            },
            {
              cellsAr: [
                "502 / 504",
                "بوابة: رد فاسد / مهلة",
                "خادم خلفي أو موازن",
              ],
              cellsEn: [
                "502 / 504",
                "Gateway: bad reply / timeout",
                "Backend server or balancer",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 401 و403 فرق دقيق",
            en: "Note: 401 vs 403 is a precise difference",
          },
          body: {
            ar: "401 يعني عرّف بنفسك أولًا، و403 يعني عرفتك وممنوع عليك؛ خلطهما يربك العملاء والمستخدمين.",
            en: "401 means identify yourself first; 403 means I know you and you are forbidden. Mixing them confuses clients and users.",
          },
        },
      },
      {
        title: {
          ar: "فحص شهادة TLS بنفسك",
          en: "Inspecting a TLS certificate yourself",
        },
        paragraphs: {
          ar: [
            "شهادة الخادم وثيقة علنية: أسماء تغطيها SAN، وصلاحية من وإلى، ومُصدر سلطة الشهادات، ومفتاح عام. فحصها بأداة openssl يريك ما يتحقق منه متصفحك قبل كل اتصال. شهادة منتهية أمس تعني موقعًا ميتًا لكل زائر رغم سلامة الخادم، ولهذا مراقبة انتهاء الشهادات تنبيه أساسي في أي تشغيل إنتاجي.",
            "سلسلة الثقة: شهادة موقعك موقعة بوسيطة، والوسيطة موقعة بجذر يثق به نظامك مسبقًا. نسيان تقديم الوسيطة في إعداد الخادم عطل كلاسيكي: يعمل الموقع في متصفح خزّن الوسيطة ويفشل في أدوات وجوالات لم تخزنها.",
          ],
          en: [
            "A server certificate is a public document: names it covers (SAN), validity from/to, issuing certificate authority, and public key. Inspecting it with openssl shows what your browser verifies before every connection. A certificate expired yesterday means a dead site for every visitor despite a healthy server, hence certificate-expiry monitoring is a basic production alert.",
            "Chain of trust: your site's certificate is signed by an intermediate, the intermediate by a root your system pre-trusts. Forgetting to serve the intermediate in server config is a classic fault: the site works in a browser that cached the intermediate and fails in tools and phones that did not.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null \\\n  | openssl x509 -noout -subject -issuer -dates -ext subjectAltName",
          explanation: {
            ar: "موضوع الشهادة ومُصدرها وصلاحيتها وأسماؤها في أمر واحد.",
            en: "Certificate subject, issuer, validity, and names in one command.",
          },
          expectedOutput:
            "subject=CN = example.com\nissuer=C = US, O = DigiCert Inc, CN = ...\nnotBefore=... notAfter=...\nX509v3 Subject Alternative Name: DNS:example.com, DNS:www.example.com",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تتجاوز تحذير شهادة أبدًا بعادة",
            en: "Warning: never habitually bypass certificate warnings",
          },
          body: {
            ar: "تحذير شهادة يعني هوية غير مثبتة: منتهية أو اسم خاطئ أو وسيط يعترض؛ التجاوز الأعمى يلغي مصادقة TLS كلها.",
            en: "A certificate warning means unproven identity: expired, wrong name, or intercepting intermediary; blind bypass cancels all TLS authentication.",
          },
        },
      },
      {
        title: {
          ar: "تخزين مؤقت وترويسات تحكمه",
          en: "Caching and its controlling headers",
        },
        paragraphs: {
          ar: [
            "Cache-Control يأمر المتصفح وCDN كم يحتفظان بنسخة: max-age ثواني صلاحية، وno-store ممنوع التخزين لبيانات حساسة، وETag بصمة نسخة يسأل بها العميل «تغيرت؟» فيرد الخادم 304 بلا جسم إن لم تتغير. تخزين صحيح يجعل موقعك سريعًا ورخيصًا، وخاطئ يقدم صفحة مستخدم لآخر أو نسخة قديمة بعد نشر إصلاح.",
            "قاعدة عملية: أصول ثابتة بأسماء مبصومة بالإصدار تخزن طويلًا، وصفحات HTML وبيانات شخصية تخزن قصيرًا أو لا تخزن. وعند شكوى «أرى النسخة القديمة» افحص ترويسات التخزين قبل لوم الخادم.",
          ],
          en: [
            "Cache-Control orders browser and CDN how long to keep a copy: max-age validity seconds, no-store forbidding storage for sensitive data, and ETag a version fingerprint the client asks 'changed?' and the server replies 304 without body if not. Correct caching makes your site fast and cheap; wrong caching serves one user's page to another or a stale version after deploying a fix.",
            "Practical rule: static assets with version-fingerprinted names cache long; HTML pages and personal data cache short or never. On a 'I see the old version' complaint, inspect cache headers before blaming the server.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "curl -sI https://example.com | grep -iE 'cache|etag|expires|age'\n# age: ثوانٍ عاشتها نسخة في ذاكرة CDN\n# cache-control: max-age=... tells every cache its orders",
          explanation: {
            ar: "ترويسات التخزين تخبرك من يحتفظ بنسخة وكم تعيش.",
            en: "Cache headers tell you who keeps a copy and how long it lives.",
          },
          expectedOutput: "cache-control: max-age=3600\nage: 1234",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ الترويسات قبل الجسم",
            en: "Tip: read headers before body",
          },
          body: {
            ar: "رمز الحالة والتخزين وإعادة التوجيه والكوكيز كلها في الترويسات؛ تشخيص الويب يبدأ هناك.",
            en: "Status, caching, redirects, and cookies all live in headers; web diagnosis starts there.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: الوكيل Proxy وموازنة الحمل Load Balancing أمام الخدمة وخلفها",
          en: "2026 review: proxies and load balancing in front of and behind the service",
        },
        paragraphs: {
          ar: [
            "سيناريو سهل أولًا: شركة صغيرة لديها خادما ويب متطابقان app1 وapp2 وخادم واحد يستقبل الزوار. (1) الزائر يطلب الموقع من عنوان واحد. (2) موازن الحمل (Load Balancer) يختار خادمًا سليمًا — بالتناوب Round Robin، أو الأقل اتصالات Least Connections، أو بتجزئة عنوان الزائر IP Hash ليبقى على الخادم نفسه. (3) فحوص الصحة (Health Checks) تستبعد أي خادم توقف عن الرد، فيكمل الآخر وحده. هذا الموازن غالبًا وكيل عكسي (Reverse Proxy) في الوقت نفسه: يقف أمام الخوادم، ينهي تشفير TLS، ويمرر الطلب داخليًا، فلا يعرف الزائر عناوين الخوادم الحقيقية.",
            "الوكيل الأمامي (Forward Proxy) عكسه في الاتجاه: يقف بجانب العميل داخل شبكة الشركة، فيخرج تصفح الموظفين عبره لفرض سياسة وتسجيل وتخزين مؤقت؛ والمتصفح يعرف بوجوده ويطلب منه صراحة، ولطلبات HTTPS يستخدم أمر CONNECT لفتح نفق مشفر لا يقرأ محتواه. أما الموازنة فطبقتان: طبقة رابعة L4 توزع اتصالات TCP دون فهم HTTP، وطبقة سابعة L7 تقرأ المسار والترويسات فتوجّه /api لخوادم و/static لغيرها. الجلسات اللاصقة (Sticky Sessions) تبقي الزائر على خادم واحد عند الحاجة، لكنها تكسر توازن التوزيع وتفشل بسقوط ذلك الخادم، فالأفضل جلسات بلا حالة على الخادم.",
            "سطح الهجوم والدفاع في مختبر مصرح: الوكيل العكسي نقطة تركيز — خطأ في ترويسة X-Forwarded-For يجعل التطبيق يثق بعنوان يدّعيه المهاجم، فلا تقبل هذه الترويسة إلا من وكيلك أنت. وموازن بلا حدود اتصال يمرر إغراقًا واحدًا إلى كل الخوادم، ففعّل حدود المعدل ومهلات الاتصال عند الحافة. ووكيل أمامي مفتوح للعالم (Open Proxy) يُستغل لإخفاء مصدر هجمات، فقيّده بشبكتك ومصادقة.",
          ],
          en: [
            "An easy scenario first: a small company has two identical web servers, app1 and app2, and one address visitors use. (1) The visitor requests the site at a single address. (2) The load balancer picks a healthy server—by round robin, least connections, or hashing the visitor's IP so they stay on one server. (3) Health checks drop any server that stops answering, so the other carries on alone. This balancer is usually also a reverse proxy: it stands in front of the servers, terminates TLS, and forwards requests internally, so visitors never learn the real server addresses.",
            "A forward proxy faces the other way: it sits beside the client inside the company network, so employee browsing exits through it for policy, logging, and caching; the browser knows it exists and asks it explicitly, using CONNECT to open an encrypted tunnel for HTTPS whose content it cannot read. Balancing itself has two layers: L4 spreads TCP connections without understanding HTTP, while L7 reads paths and headers, routing /api to one pool and /static to another. Sticky sessions pin a visitor to one server when needed, but they skew distribution and die with that server, so stateless sessions are preferable.",
            "Attack surface and defense, in an authorized lab: the reverse proxy is a concentration point—a mishandled X-Forwarded-For header makes the app trust an address the attacker claims, so accept that header only from your own proxy. A balancer without connection limits forwards one flood to every server, so enable rate limits and timeouts at the edge. A forward proxy open to the world (open proxy) gets abused to hide attack sources, so restrict it to your network with authentication.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) اطلب الصفحة عبر وكيل أمامي في مختبرك  (2) قارن بطلب مباشر\ncurl -I -x http://192.168.10.30:3128 http://example.com/\ncurl -I http://example.com/\n# (3) كرر الطلب لموازن مختبرك ولاحظ تبدّل الخادم الخلفي في الترويسة\ncurl -sI http://192.168.10.40/ | grep -i x-backend",
          explanation: {
            ar: "(1) ‎-x‎ يوجّه الطلب عبر الوكيل الأمامي على المنفذ 3128؛ سطر Connection established يعني نجاح نفق CONNECT أو تمرير الطلب. (2) الطلب المباشر بلا وكيل للمقارنة. (3) ترويسة X-Backend التي يضيفها موازن مختبرك تكشف أي خادم أجاب؛ كرر الأمر وستراها تتناوب بين app1 وapp2 مع Round Robin، وتتوقف عن إظهار خادم أوقفته في المختبر بعد فحص الصحة.",
            en: "(1) -x sends the request through the forward proxy on port 3128; a Connection established line means the CONNECT tunnel or forwarding succeeded. (2) The direct request without a proxy, for comparison. (3) The X-Backend header your lab balancer adds reveals which server answered; repeat the command and it alternates between app1 and app2 under round robin, and stops showing a server you halted in the lab once health checks notice.",
          },
          expectedOutput:
            "HTTP/1.1 200 Connection established\nHTTP/1.1 200 OK\nX-Backend: app1\n# next request:\nX-Backend: app2",
        },
        table: {
          title: {
            ar: "قرار: وكيل أمامي أم عكسي أم موازن؟",
            en: "Decision: forward proxy, reverse proxy, or load balancer?",
          },
          headers: {
            ar: ["الأداة", "يقف بجانب", "وظيفته"],
            en: ["Tool", "Stands beside", "Its job"],
          },
          rows: [
            {
              cellsAr: [
                "وكيل أمامي Forward Proxy",
                "العميل داخل شبكتك",
                "سياسة خروج وتسجيل وتخزين مؤقت للتصفح",
              ],
              cellsEn: [
                "Forward proxy",
                "The client inside your network",
                "Egress policy, logging, and browsing cache",
              ],
            },
            {
              cellsAr: [
                "وكيل عكسي Reverse Proxy",
                "الخوادم أمام الزوار",
                "إنهاء TLS وإخفاء الخوادم وتمرير الطلبات",
              ],
              cellsEn: [
                "Reverse proxy",
                "The servers, facing visitors",
                "TLS termination, hiding servers, forwarding requests",
              ],
            },
            {
              cellsAr: [
                "موازن L4",
                "الخوادم",
                "توزيع اتصالات TCP بسرعة دون فهم HTTP",
              ],
              cellsEn: [
                "L4 load balancer",
                "The servers",
                "Spreads TCP connections fast without reading HTTP",
              ],
            },
            {
              cellsAr: [
                "موازن L7",
                "الخوادم",
                "توجيه بالمسار والترويسات وحدود معدل ذكية",
              ],
              cellsEn: [
                "L7 load balancer",
                "The servers",
                "Routing by path and headers, smarter rate limits",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ثق بترويسات الوكيل بقدر ما تثق بالوكيل",
            en: "Security: trust proxy headers only as far as you trust the proxy",
          },
          body: {
            ar: "أي عميل يستطيع إرسال X-Forwarded-For مزيفة؛ لا يقرأها تطبيقك إلا إذا وصل الطلب من وكيلك المعروف وكان الوكيل نفسه يعيد كتابتها. اختبر ذلك في مختبرك بإرسال ترويسة مزيفة ومراقبة ما يسجله التطبيق.",
            en: "Any client can send a forged X-Forwarded-For; your app should read it only when the request arrived from your known proxy and that proxy rewrites it. Test this in your lab by sending a forged header and watching what the app logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: تجاوز تحذير شهادة بالعادة",
          en: "Mistake: habitually bypassing certificate warnings",
        },
        body: {
          ar: "كل تجاوز يلغي مصادقة الخادم؛ درّب نفسك وفريقك أن التحذير توقف وتحقيق لا نقرة عابرة.",
          en: "Every bypass cancels server authentication; train yourself and team that a warning means stop and investigate, not a passing click.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة بلا تجديد آلي ومراقبة",
          en: "Mistake: a certificate without automated renewal and monitoring",
        },
        body: {
          ar: "انتهاء شهادة منسية يميت موقعًا سليمًا لكل الزوار؛ أتمت التجديد ونبّه قبل الانتهاء بأسابيع.",
          en: "A forgotten certificate expiry kills a healthy site for all visitors; automate renewal and alert weeks ahead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين صفحات شخصية في CDN",
          en: "Mistake: caching personal pages in a CDN",
        },
        body: {
          ar: "صفحة حساب مخزنة قد تُقدم لمستخدم آخر؛ no-store للبيانات الشخصية والحساسة دائمًا.",
          en: "A cached account page may be served to another user; no-store for personal and sensitive data always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص ثلاثي بـcurl",
          en: "Exercise: three-way diagnosis with curl",
        },
        prompt: {
          ar: "بأداة curl -v افحص موقعًا يعمل وآخر بمسار غير موجود وثالثًا عبر HTTP لا HTTPS، وسجّل مرحلة كل نتيجة: DNS أم TCP أم TLS أم HTTP ورمزها.",
          en: "With curl -v inspect a working site, a missing path, and one over HTTP not HTTPS, recording each result's stage: DNS, TCP, TLS, or HTTP with its code.",
        },
        requirements: {
          ar: ["سجل مرحلي لكل فحص.", "تمييز إعادة التوجيه من النجاح المباشر."],
          en: [
            "Stage log per check.",
            "Distinguish redirect from direct success.",
          ],
        },
        hint: {
          ar: "ابحث في مخرجات -v عن Trying وSSL وHTTP/ بالترتيب.",
          en: "Look in -v output for Trying, SSL, and HTTP/ in order.",
        },
        solution: {
          language: "bash",
          code: "curl -sv https://example.com -o /dev/null 2>&1 | grep -E 'Trying|SSL|HTTP/'\ncurl -s -o /dev/null -w '%{http_code}\\n' https://example.com/no-such-page\ncurl -sI http://example.com | head -3",
          explanation: {
            ar: "200 ناجح و404 مسار و301 ترقية: ثلاث مراحل ثلاث نتائج.",
            en: "200 success, 404 path, 301 upgrade: three stages, three results.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: افحص شهادة وخطط تجديدها",
          en: "Exercise: inspect a certificate and plan renewal",
        },
        prompt: {
          ar: "افحص شهادة موقع تملكه أو موقع عام: أسماء SAN والمُصدر وتاريخ الانتهاء والأيام المتبقية، واكتب خطة تجديد آلي ومراقبة تنبيه قبل 30 و7 أيام.",
          en: "Inspect a certificate of a site you own or a public site: SAN names, issuer, expiry date and days remaining, and write an automated renewal and alerting plan at 30 and 7 days.",
        },
        requirements: {
          ar: ["مخرجات openssl حقيقية.", "خطة تجديد آلي لا تعتمد ذاكرة بشر."],
          en: [
            "Real openssl output.",
            "Automated renewal plan not depending on human memory.",
          ],
        },
        hint: {
          ar: "openssl s_client مع -servername ثم x509 -dates كما في الدرس.",
          en: "openssl s_client with -servername then x509 -dates as in the lesson.",
        },
        solution: {
          language: "bash",
          code: "echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null \\\n | openssl x509 -noout -enddate -issuer\n# خطة: تجديد تلقائي ACME (Let's Encrypt) + تنبيه مراقبة\n# at 30 and 7 days before expiry, tested quarterly",
          explanation: {
            ar: "تاريخ انتهاء معلوم وخطة تجديد آلي بتنبيهين: لا مفاجأة شهادة بعد اليوم.",
            en: "Known expiry date and automated renewal with two alerts: no certificate surprise again.",
          },
        },
      },
    ],
    takeawaysAr: [
      "HTTP طلب ورد بترويسات ورموز حالة، عديم حالة والكوكيز تبني الجلسة فوقه.",
      "رموز الحالة خريطة بحث: 4xx عند العميل و5xx عند الخادم وبنيته.",
      "TLS سرية وسلامة ومصادقة شهادة، وسرية أمامية تحمي جلسات الأمس.",
      "SNI يستضيف آلاف المواقع على IP واحد، وHSTS يغلق تخفيض الاتصال.",
      "شهادة منتهية أو سلسلة ناقصة عطل نشر يمنعه تجديد آلي ومراقبة.",
    ],
    takeawaysEn: [
      "HTTP is request/reply with headers and status codes, stateless with cookies building sessions atop.",
      "Status codes are a search map: 4xx at the client, 5xx at the server and its infrastructure.",
      "TLS gives confidentiality, integrity, and certificate authentication, with forward secrecy protecting yesterday's sessions.",
      "SNI hosts thousands of sites on one IP; HSTS closes connection downgrade.",
      "Expired certificate or incomplete chain is a deployment fault prevented by automated renewal and monitoring.",
    ],
    glossary: [
      {
        term: "TLS Handshake",
        definition: {
          ar: "تفاوض تشفير ومصادقة شهادة قبل أول بايت HTTP.",
          en: "Encryption negotiation and certificate authentication before the first HTTP byte.",
        },
      },
      {
        term: "Certificate Authority",
        definition: {
          ar: "سلطة توقّع شهادات تربط اسمًا بمفتاح عام يثق بها المتصفح.",
          en: "Authority signing certificates binding a name to a public key browsers trust.",
        },
      },
      {
        term: "SNI",
        definition: {
          ar: "إعلان العميل اسم الموقع في مصافحة TLS لاختيار الشهادة الصحيحة.",
          en: "Client announcing the site name in the TLS handshake to select the right certificate.",
        },
      },
      {
        term: "HSTS",
        definition: {
          ar: "ترويسة تأمر المتصفح بـHTTPS فقط لهذا الموقع مستقبلًا.",
          en: "Header ordering the browser to use HTTPS only for this site henceforth.",
        },
      },
      {
        term: "Forward Secrecy",
        definition: {
          ar: "تسرب مفتاح الخادم لاحقًا لا يفك جلسات سابقة مسجلة.",
          en: "Later server-key leak cannot decrypt previously recorded sessions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: سطح HTTP/TLS\ncurl -sI https://example.com | head -6\ncurl -s -o /dev/null -w 'code %{http_code} time %{time_total}s\\n' https://example.com\necho | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -dates",
    quiz: [
      {
        questionAr:
          "موقع يرد 502 Bad Gateway بينما خادم التطبيق يعمل عند فحصه مباشرة. موضع البحث؟",
        questionEn:
          "A site returns 502 Bad Gateway while the app server works when checked directly. Where to look?",
        optionsAr: [
          "الوسيط بينهما: موازن أو وكيل عكسي لا يصل الخادم الخلفي أو يتلقى رده فاسدًا",
          "متصفح الزائر حتمًا",
          "سجل MX",
          "شهادة TLS منتهية حتمًا",
        ],
        optionsEn: [
          "The intermediary: load balancer or reverse proxy cannot reach the backend or gets its bad reply",
          "The visitor's browser, certainly",
          "The MX record",
          "Certainly an expired TLS certificate",
        ],
        answer: 0,
        explanationAr:
          "502 حكم بوابة وسيطة على رد خلفي، لا حكم خادم التطبيق على نفسه.",
        explanationEn:
          "502 is an intermediary gateway's verdict on a backend reply, not the app server on itself.",
      },
      {
        questionAr:
          "آلاف المواقع HTTPS على IP واحد وكل زائر يرى شهادة موقعه الصحيحة. الآلية؟",
        questionEn:
          "Thousands of HTTPS sites on one IP and each visitor sees their site's correct certificate. Mechanism?",
        optionsAr: [
          "لكل موقع IP خفي مختلف",
          "SNI: العميل يعلن الاسم في مصافحة TLS فيختار الخادم الشهادة",
          "المتصفح يخمن الشهادة",
          "DNS يقدم الشهادة",
        ],
        optionsEn: [
          "Each site secretly has a different IP",
          "SNI: client announces the name in the TLS handshake, server picks the certificate",
          "The browser guesses the certificate",
          "DNS presents the certificate",
        ],
        answer: 1,
        explanationAr:
          "الاسم يسبق الشهادة في المصافحة فيستطيع الخادم الاختيار.",
        explanationEn:
          "The name precedes the certificate in the handshake so the server can choose.",
      },
      {
        questionAr: "وسيط على الشبكة يراقب اتصال HTTPS. ماذا يرى وماذا لا يرى؟",
        questionEn:
          "An intermediary watches an HTTPS connection. What does it see and not see?",
        optionsAr: [
          "يرى كل شيء إلا كلمة السر",
          "لا يرى حتى وجود اتصال",
          "يرى IP الخادم واسم SNI والحجم والتوقيت، ولا يرى المسار ولا المحتوى ولا الكوكيز",
          "يرى المحتوى ولا يرى IP",
        ],
        optionsEn: [
          "Sees everything except the password",
          "Does not even see a connection exists",
          "Sees server IP, SNI name, size and timing; not path, content, or cookies",
          "Sees content but not IP",
        ],
        answer: 2,
        explanationAr: "TLS يشفر التطبيق كله؛ عناوين الحزم وSNI خارج النفق.",
        explanationEn:
          "TLS encrypts the whole application; packet addresses and SNI are outside the tunnel.",
      },
      {
        questionAr:
          "صفحة حساب مستخدم ظهرت لمستخدم آخر بعد تفعيل CDN. السبب الأرجح والإصلاح؟",
        questionEn:
          "A user's account page appeared to another user after enabling a CDN. Likely cause and fix?",
        optionsAr: [
          "شهادة منتهية",
          "DNS قديم",
          "منفذ مغلق",
          "تخزين مؤقت لصفحة شخصية بلا no-store؛ امنع تخزين البيانات الشخصية",
        ],
        optionsEn: [
          "Expired certificate",
          "Stale DNS",
          "Closed port",
          "Caching a personal page without no-store; forbid caching personal data",
        ],
        answer: 3,
        explanationAr:
          "ذاكرة مشتركة وبيانات شخصية لا يجتمعان؛ ترويسات التخزين هي العقد.",
        explanationEn:
          "Shared cache and personal data never mix; cache headers are the contract.",
      },
    ],
  },
];
