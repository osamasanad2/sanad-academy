import type { CourseLesson } from "@/data/course-types";

export const digitalForensicsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "network-forensics-pcap-wireshark",
    titleAr: "جنائيات الشبكة (Network Forensics) وملفات pcap بأداة Wireshark",
    titleEn: "Network Forensics and pcap Files with Wireshark",
    summaryAr:
      "الشبكة شاهد لا ينام إن التقطت حزمها: ملف pcap تسجيل حركة يثبت من اتصل بمن ومتى وكم نقل. تتعلم Wireshark وفلاتر عرض، وبروتوكولات DNS وHTTP وTLS بحدود تشفير، واستخراج ملفات من التقاط، وتحليل اتصال مشبوه بتقاطع جهاز.",
    summaryEn:
      "The network is a sleepless witness if you capture its packets: a pcap file records traffic proving who connected to whom, when, and how much moved. Learn Wireshark display filters, DNS/HTTP/TLS with encryption limits, file extraction from captures, and suspicious-connection analysis intersected with host evidence.",
    duration: "85 دقيقة",
    source: "https://www.wireshark.org/docs/",
    prerequisitesAr: [
      "آثار جهاز وسجلات وذاكرة لتقاطع شبكة معها.",
      "فهم عنوان IP ومنفذ أساسي؛ البروتوكولات تشرح هنا.",
    ],
    prerequisitesEn: [
      "Host artifacts, logs, and memory to intersect with network.",
      "Basic IP address and port; protocols explained here.",
    ],
    objectivesAr: [
      "شرح pcap والتقاط حزم ومواضع التقاط وحدود كل موضع.",
      "استخدام Wireshark: فلاتر عرض ومتابعة تدفق وإحصاءات محادثات.",
      "قراءة DNS وHTTP وTLS وما يخفيه التشفير وما يظهر.",
      "استخراج كائنات/ملفات من التقاط والتحقق ببصمتها.",
      "ربط اتصال شبكة بعملية جهاز وسجل ومستخدم بحدود نسبة.",
    ],
    objectivesEn: [
      "Explain pcap, packet capture, capture points, and each point's limits.",
      "Use Wireshark: display filters, follow stream, conversation statistics.",
      "Read DNS, HTTP, and TLS — what encryption hides and reveals.",
      "Extract objects/files from a capture and verify by hash.",
      "Link a network connection to host process, log, and user with attribution limits.",
    ],
    explanationAr: [
      "جنائيات الشبكة (Network Forensics) تحليل حركة بيانات لاستنتاج اتصالات ونقل ومحتوى أحيانًا. ملف pcap (Packet Capture) تسجيل حزم (Packets: وحدات بيانات صغيرة بعناوين مصدر ووجهة ومنافذ وبروتوكول وحمولة) التقطت عند نقطة: جهاز نفسه، منفذ مرآة في مبدل، جدار ناري، أو مزود. موضع الالتقاط يحدد ما ترى: خلف ترجمة عناوين NAT قد تختلط أجهزة، وتشفير TLS يخفي محتوى ويظهر عناوين وأوقات وأحجامًا. الالتقاط نفسه يحتاج تصريحًا ونطاقًا؛ شبكة غيرك ليست مختبرك، وتدريبك على التقاطات تعليمية أو شبكتك.",
      "Wireshark محلل حزم رسومي: قائمة حزم بأوقات وبروتوكولات، تفاصيل طبقات، وبايتات خام. فلاتر عرض (Display Filters) ترشح: ip.addr == 10.0.0.5 لعنوان، tcp.port == 443 لمنفذ، dns لاستعلامات أسماء، http لطلبات ويب غير مشفرة، tls.handshake لبدايات اتصال مشفر. متابعة تدفق TCP ‏(Follow Stream) تعيد تجميع محادثة كاملة. إحصاءات محادثات (Conversations) ترتب من كلم من وكم بايت. DNS (نظام أسماء يحول اسمًا لعنوان) غالبًا ظاهر حتى مع محتوى مشفر ما لم يستخدم DNS مشفر، فيكشف نطاقات زارها جهاز. HTTP غير مشفر يظهر مسارات ومحتوى؛ HTTPS/TLS يظهر اسم خادم غالبًا في SNI وأحجامًا وأوقاتًا لا محتوى.",
      "استخراج كائنات من HTTP أو SMB يعيد ملفات عبرت الشبكة؛ بصمها وقارنها بملفات جهاز وتنزيلات متصفح. اتصال مشبوه يقيم بنمط: منارة دورية منتظمة (Beaconing: اتصالات قصيرة بفواصل ثابتة لخادم تحكم محتمل)، حجم صاعد ضخم غير معتاد، نطاق حديث أو عشوائي الحروف، وقت ليلي بلا سياق عمل. كل نمط له بديل بريء: تحديثات ومزامنة ونسخ احتياطي. ربط شبكة بجهاز: عنوان ومنفذ ووقت يقابل عملية netscan في ذاكرة وسجل دخول وملف؛ نسبة لشخص تحتاج طبقة إضافية دائمًا.",
    ],
    explanationEn: [
      "Network forensics analyzes data traffic to infer connections, transfers, and sometimes content. A pcap file records packets (small data units with source/destination addresses, ports, protocol, and payload) captured at a point: the device itself, a switch mirror port, a firewall, or a provider. Capture point determines what you see: behind NAT address translation devices may blur, and TLS encryption hides content while showing addresses, times, and sizes. Capture itself needs authorization and scope; someone else's network is not your lab, and your practice uses teaching captures or your own network.",
      "Wireshark is a graphical packet analyzer: packet list with times/protocols, layer details, raw bytes. Display filters narrow: ip.addr == 10.0.0.5 for an address, tcp.port == 443 for a port, dns for name queries, http for unencrypted web requests, tls.handshake for encrypted connection starts. Follow TCP Stream reassembles a full conversation. Conversations statistics rank who talked to whom and how many bytes. DNS (name system converting names to addresses) is often visible even with encrypted content unless encrypted DNS is used, revealing domains a device visited. Unencrypted HTTP shows paths and content; HTTPS/TLS shows server name often in SNI plus sizes/times, not content.",
      "Extracting objects from HTTP or SMB recovers files that crossed the network; hash and compare with host files and browser downloads. A suspicious connection is assessed by pattern: regular beaconing (short fixed-interval connections to a possible control server), unusually huge upload volume, newly registered or random-letter domain, night time without work context. Every pattern has an innocent alternative: updates, sync, backup. Linking network to host: address, port, and time matched to a netscan process in memory, logon log, and file; attribution to a person always needs another layer.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: عدّ اتصالات في سجل تدريبي",
          en: "From zero: counting connections in a practice log",
        },
        paragraphs: {
          ar: [
            "قبل pcap كامل، فكرة إحصاء محادثات بسجل نصي تعليمي شغّلناه: طلبات من عنوانين. (1) قائمة سطور. (2) عدّ بمصدر. (3) تفسير حذر. في Wireshark إحصاءات Conversations تفعل هذا لحزم حقيقية ببايتات واتجاهات. غيّر سطرًا لعنوان ثالث ولاحظ ظهور محادثة جديدة.",
            "على التقاط تعليمي مصرح: افتحه في Wireshark، رشّح dns ثم http، تابع تدفقًا واحدًا، ورتب المحادثات بالبايتات. وثّق اسم ملف الالتقاط وبصمته ومصدره وموضع التقاطه إن عرف.",
          ],
          en: [
            "Before full pcap, the conversation-statistics idea with a teaching text log we ran: requests from two addresses. (1) List lines. (2) Count by source. (3) Interpret cautiously. In Wireshark, Conversations statistics do this for real packets with bytes and directions. Change a line to a third address and watch a new conversation appear.",
            "On an authorized teaching capture: open in Wireshark, filter dns then http, follow one stream, rank conversations by bytes. Document capture filename, hash, source, and capture point if known.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# إحصاء محادثات مبسط من سجل تعليمي\nfrom collections import Counter\nlogs=['10.0.0.5 - GET /index 200','10.0.0.9 - GET /admin 403',\n      '10.0.0.9 - GET /admin 403','10.0.0.5 - POST /login 200']\nprint(Counter(l.split()[0] for l in logs))",
          explanation: {
            ar: "عنوانان بعدد متساوٍ لكن نمط مختلف: واحد نجاح متنوع وآخر رفض إداري متكرر. العدد بداية؛ مسار ونتيجة ووقت وسياق يصنعون معنى.",
            en: "Two addresses with equal counts but different patterns: varied success vs repeated admin denial. Count is a start; path, result, time, and context make meaning.",
          },
          expectedOutput: "Counter({'10.0.0.5': 2, '10.0.0.9': 2})",
        },
      },
      {
        title: {
          ar: "تشفير يخفي محتوى لا وجودًا",
          en: "Encryption hides content, not existence",
        },
        paragraphs: {
          ar: [
            "TLS يحمي محتوى محادثة من متنصت، وهو نعمة خصوصية لا عائق تحقيق يلعن. ما يبقى: عناوين ومنافذ وأوقات وأحجام واسم خادم SNI غالبًا وشهادة أحيانًا ونمط منارة أو نقل. استنتاجك يصاغ بحدوده: «جهاز اتصل بخادم كذا ونقل صاعدًا كذا في وقت كذا» لا «أرسل ملف كذا» ما لم يتقاطع جهاز أو محتوى مستخرج. DNS مشفر وVPN يقللان رؤية أكثر؛ وثّق حد رؤيتك من موضع التقاطك.",
            "فلاتر Wireshark لغة تحقيق: ابدأ واسعًا بإحصاءات محادثات، ضيّق بعنوان ونطاق ووقت، تابع تدفقًا، واحفظ فلترك مع مخرجاتك ليعاد إنتاج نتيجتك. لقطة شاشة بلا فلتر وبصمة ملف دليل ضعيف النسب.",
          ],
          en: [
            "TLS protects conversation content from eavesdroppers — a privacy blessing, not an investigation obstacle to curse. What remains: addresses, ports, times, sizes, often SNI server name, sometimes certificate, beacon or transfer pattern. Phrase conclusions within limits: 'device connected to server X and uploaded Y at time Z', not 'sent file W' unless host or extracted content intersects. Encrypted DNS and VPN reduce visibility further; document your visibility limit from capture point.",
            "Wireshark filters are an investigative language: start wide with conversation statistics, narrow by address/domain/time, follow a stream, and save your filter with outputs to reproduce results. A screenshot without filter and file hash is weak-lineage evidence.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سؤال شبكة وفلتر أول",
            en: "Decision: network question and first filter",
          },
          headers: {
            ar: ["السؤال", "فلتر/أداة أولى", "حدّه"],
            en: ["Question", "First filter/tool", "Limit"],
          },
          rows: [
            {
              cellsAr: [
                "من كلم من وكم نقل؟",
                "Statistics > Conversations",
                "موضع التقاط وNAT يخلطان نسبة",
              ],
              cellsEn: [
                "Who talked to whom, how much?",
                "Statistics > Conversations",
                "Capture point and NAT blur attribution",
              ],
            },
            {
              cellsAr: [
                "ما النطاقات المطلوبة؟",
                "dns",
                "DNS مشفر يخفيها عن الالتقاط",
              ],
              cellsEn: [
                "Which domains were queried?",
                "dns",
                "Encrypted DNS hides them from capture",
              ],
            },
            {
              cellsAr: [
                "محتوى ويب غير مشفر؟",
                "http + Follow Stream",
                "HTTPS محتواه مشفر لا يقرأ",
              ],
              cellsEn: [
                "Unencrypted web content?",
                "http + Follow Stream",
                "HTTPS content is encrypted, unreadable",
              ],
            },
            {
              cellsAr: [
                "بدايات اتصال مشفر وخوادم؟",
                "tls.handshake / SNI",
                "اسم وحجم ووقت لا محتوى",
              ],
              cellsEn: [
                "Encrypted starts and servers?",
                "tls.handshake / SNI",
                "Name, size, time — not content",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ربط شبكة بجهاز وشخص بطبقات",
          en: "Linking network to host and person in layers",
        },
        paragraphs: {
          ar: [
            "طبقة أولى شبكة: عنوان مصدر ومنفذ ووقت وحجم ووجهة. طبقة ثانية جهاز: عملية netscan في ذاكرة بمنفذ مطابق، ملف وبصمة، سجل دخول جلسة. طبقة ثالثة شخص: حضور وسياق عمل وسياسة وبدائل مشاركة جهاز. قفز من طبقة أولى لثالثة في جملة واحدة مبالغة تهدم قضية. اكتب كل طبقة منفصلة بأدلتها وحدودها.",
            "احتفاظ pcap ضخم ومكلف؛ منظمات تحتفظ بسجلات تدفق مختصرة (NetFlow: ملخص اتصال بعناوين ومنافذ وبايتات بلا محتوى) أطول من حزم كاملة. اسأل عن المتاح ومدته مبكرًا واطلب حفظًا بتصريح مختص.",
          ],
          en: [
            "Layer one, network: source address, port, time, size, destination. Layer two, host: netscan process in memory with matching port, file and hash, session logon log. Layer three, person: attendance, work context, policy, shared-device alternatives. Jumping from layer one to three in one sentence is overstatement that demolishes a case. Write each layer separately with evidence and limits.",
            "Full pcap retention is huge and costly; organizations keep summarized flow records (NetFlow: connection summary with addresses, ports, bytes, no content) longer than full packets. Ask what exists and for how long, early, and request preservation with competent authorization.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فلاتر Wireshark أساسية (تطبق في واجهته أو tshark على التقاط مصرح)\n# ip.addr == 10.0.0.9 && http\n# dns.qry.name contains \"example\"\n# tcp.port == 443 && tls.handshake.type == 1\n echo 'save filter + pcap hash + capture point with every finding'",
          explanation: {
            ar: "فلاتر معلقة كمرجع؛ تطبيقها على التقاط تعليمي أو مصرح فقط. فلتر محفوظ وبصمة ملف وموضع التقاط يجعلون نتيجة شبكة قابلة لإعادة الإنتاج.",
            en: "Filters commented as reference; apply only to teaching or authorized captures. Saved filter, file hash, and capture point make a network finding reproducible.",
          },
          expectedOutput:
            "save filter + pcap hash + capture point with every finding",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان وتصريح: التقاط شبكة غيرك ليس تدريبًا",
            en: "Safety/authorization: capturing others' network is not practice",
          },
          body: {
            ar: "لا تلتقط حركة شبكة لا تملكها أو لا تصريح صريحًا بها، ولا تفك تشفير اتصالات غيرك. تدرب على التقاطات تعليمية عامة أو شبكتك الخاصة بنطاق واضح.",
            en: "Never capture traffic on a network you do not own or lack explicit authorization for, and never decrypt others' communications. Practice on public teaching captures or your own clearly scoped network.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اتصال بخادم يساوي إرسال ملف معين",
          en: "Mistake: server connection equals sending a specific file",
        },
        body: {
          ar: "TLS يخفي محتوى؛ حجم ووقت واسم فقط ما لم يتقاطع جهاز. صِغ بطبقة دليلك.",
          en: "TLS hides content; size, time, name only unless host intersects. Phrase at your evidence layer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنوان IP يساوي شخصًا",
          en: "Mistake: IP address equals a person",
        },
        body: {
          ar: "NAT ومشاركة وVPN وDHCP بدائل نسبة. جهاز وجلسة وحضور طبقات لاحقة.",
          en: "NAT, sharing, VPN, DHCP are attribution alternatives. Host, session, attendance are later layers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لقطة شاشة Wireshark بلا فلتر وبصمة",
          en: "Mistake: Wireshark screenshot without filter and hash",
        },
        body: {
          ar: "نتيجة بلا نسب لا تعاد ولا تدافع. ملف وبصمة وفلتر وموضع التقاط دائمًا.",
          en: "A result without lineage cannot be reproduced or defended. File, hash, filter, capture point always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة تحليل التقاط تعليمي",
          en: "Exercise: teaching-capture analysis plan",
        },
        prompt: {
          ar: "لالتقاط تعليمي عام أو شبكتك: اكتب خطوات Wireshark من إحصاءات محادثات إلى DNS وHTTP وتدفق واستخراج كائن، مع توثيق بصمة وفلتر لكل نتيجة.",
          en: "For a public teaching capture or your network: write Wireshark steps from conversation statistics to DNS, HTTP, stream, and object extraction, documenting hash and filter per finding.",
        },
        requirements: {
          ar: [
            "خطوات مرتبة واسعًا لضيقًا.",
            "توثيق ملف وبصمة وفلتر وموضع التقاط.",
          ],
          en: [
            "Steps ordered wide to narrow.",
            "File, hash, filter, capture-point documentation.",
          ],
        },
        hint: {
          ar: "محادثات أولًا لخريطة، ثم نطاقات، ثم محتوى غير مشفر، ثم كائنات.",
          en: "Conversations first for a map, then domains, then unencrypted content, then objects.",
        },
        solution: {
          language: "bash",
          code: "cat > pcap-plan.txt <<'EOF'\n1 hash pcap, note source + capture point\n2 Statistics > Conversations, rank bytes\n3 filter dns, list domains; filter http, follow stream\n4 export objects, hash each, compare host files\nEOF\ncat pcap-plan.txt",
          explanation: {
            ar: "خطة واسعة لضيقة تمنع غرقًا في آلاف حزم بلا خريطة.",
            en: "A wide-to-narrow plan prevents drowning in thousands of packets without a map.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: منارة أم تحديث؟ فرضيتان",
          en: "Exercise: beacon or update? Two hypotheses",
        },
        prompt: {
          ar: "اتصال قصير كل 60 ثانية لخادم خارجي ليلًا. اكتب فرضية تحكم خبيث وبديل تحديث/مزامنة وأدلة تمييز شبكية وجهازية.",
          en: "Short connection every 60 seconds to an external server at night. Write malicious-control hypothesis, update/sync alternative, and network/host distinguishing evidence.",
        },
        requirements: {
          ar: ["فرضيتان معقولتان بنمط واحد.", "أدلة تمييز من شبكة وجهاز معًا."],
          en: [
            "Two reasonable hypotheses for one pattern.",
            "Distinguishing evidence from network and host together.",
          ],
        },
        hint: {
          ar: "عملية جهاز ونطاق وتوقيع ملف وسجل تحديث يميزون منارة من صيانة.",
          en: "Host process, domain, file signature, and update log distinguish beacon from maintenance.",
        },
        solution: {
          language: "bash",
          code: "cat > beacon.txt <<'EOF'\nMalicious: fixed-interval C2 beacon\nInnocent: updater/sync heartbeat\nDistinguish: process+path, domain age/reputation, payload sizes, vendor log\nEOF\ncat beacon.txt",
          explanation: {
            ar: "نمط منتظم إشارة لا حكم؛ تقاطع جهاز ونطاق وسياق يميز.",
            en: "A regular pattern is a signal, not a verdict; host, domain, and context intersection distinguishes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "pcap تسجيل حزم وموضع التقاطه يحدد رؤيتك وحدودها.",
      "Wireshark: محادثات وفلاتر وتدفق وكائنات بفلتر موثق.",
      "DNS وSNI وحجم ووقت يظهرون وTLS يخفي محتوى.",
      "استخرج كائنات وبصمها وقارنها بملفات جهاز.",
      "شبكة ثم جهاز ثم شخص طبقات نسبة منفصلة دائمًا.",
    ],
    takeawaysEn: [
      "pcap records packets; capture point defines your visibility and limits.",
      "Wireshark: conversations, filters, streams, objects with documented filters.",
      "DNS, SNI, size, and time show; TLS hides content.",
      "Extract objects, hash them, compare with host files.",
      "Network, then host, then person: always separate attribution layers.",
    ],
    glossary: [
      {
        term: "pcap",
        termAr: "ملف التقاط حزم",
        definition: {
          ar: "تسجيل حركة شبكة بحزم وأوقات وعناوين وحمولات.",
          en: "Network traffic recording with packets, times, addresses, payloads.",
        },
      },
      {
        term: "Display Filter",
        termAr: "فلتر العرض",
        definition: {
          ar: "تعبير Wireshark لترشيح حزم بعنوان أو بروتوكول أو منفذ.",
          en: "Wireshark expression filtering packets by address/protocol/port.",
        },
      },
      {
        term: "DNS",
        termAr: "نظام أسماء النطاقات",
        definition: {
          ar: "يحول أسماء مواقع لعناوين IP ويكشف نطاقات مطلوبة.",
          en: "Converts site names to IP addresses, revealing queried domains.",
        },
      },
      {
        term: "Beaconing",
        termAr: "المنارة الدورية",
        definition: {
          ar: "اتصالات قصيرة منتظمة لخادم تحكم محتمل أو خدمة شرعية.",
          en: "Regular short connections to a possible control server or legitimate service.",
        },
      },
      {
        term: "NetFlow",
        termAr: "سجل تدفق مختصر",
        definition: {
          ar: "ملخص اتصال بعناوين ومنافذ وبايتات بلا محتوى حزم.",
          en: "Connection summary with addresses, ports, bytes, no packet content.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Wireshark منهج: محادثات -> DNS -> HTTP/TLS -> تدفق -> كائنات\nprint('filter + pcap hash + capture point, always')",
    quiz: [
      {
        questionAr:
          "اتصال TLS صاعد ضخم لخادم خارجي ليلًا. أقوى استنتاج شبكي وحده؟",
        questionEn:
          "Huge TLS upload to external server at night. Strongest network-only conclusion?",
        optionsAr: [
          "أرسل ملف المشروع السري بعينه إلى مهاجم مؤكد",
          "نسخ احتياطي شرعي مؤكد لأن TLS آمن دائمًا",
          "جهاز اتصل ونقل حجمًا صاعدًا في وقت؛ محتوى وفاعل يحتاجان جهازًا",
          "المستخدم مذنب لأن الاتصال حدث ليلًا وحده",
        ],
        optionsEn: [
          "It sent the specific secret project file to a confirmed attacker",
          "Certainly legitimate backup because TLS is always safe",
          "Device connected and uploaded a volume at a time; content and actor need host evidence",
          "User is guilty because the connection was at night alone",
        ],
        answer: 2,
        explanationAr: "تشفير يخفي محتوى؛ طبقة شبكة لا تقفز لمحتوى وفاعل ونية.",
        explanationEn:
          "Encryption hides content; network layer does not jump to content, actor, intent.",
      },
      {
        questionAr: "عنوان IP مصدر لاتصال مشبوه في شبكة شركة NAT. نسبة سليمة؟",
        questionEn:
          "Source IP of suspicious connection in NAT company network. Sound attribution?",
        optionsAr: [
          "العنوان هوية شخص قاطعة لا تحتاج أي تقاطع",
          "عنوان شبكة يحتاج ربط جهاز وجلسة وحضور لشخص",
          "NAT يلغي قيمة كل دليل شبكي في القضية",
          "أول مستخدم في الشبكة أبجديًا هو الفاعل",
        ],
        optionsEn: [
          "Address is conclusive person identity, no intersection needed",
          "Network address needing host, session, and attendance linkage to a person",
          "NAT cancels all network evidence value in the case",
          "First alphabetical network user is the actor",
        ],
        answer: 1,
        explanationAr:
          "NAT ومشاركة وDHCP تفصل عنوانًا عن شخص؛ طبقات نسبة واجبة.",
        explanationEn:
          "NAT, sharing, and DHCP separate address from person; attribution layers are required.",
      },
      {
        questionAr: "استعلامات DNS لنطاق عشوائي الحروف حديث. وصف حذر؟",
        questionEn:
          "DNS queries for a new random-letter domain. Cautious description?",
        optionsAr: [
          "إثبات قاطع برمجية خبيثة دون أي فحص جهاز حتى لو ناقضته مصادر مستقلة متعددة موثقة",
          "تجاهل كامل لأن DNS لا قيمة جنائية له أبدًا",
          "إشارة تستحق تقاطع عملية جهاز وسجل ونمط اتصال",
          "دليل أن المستخدم كتب النطاق يدويًا عمدًا",
        ],
        optionsEn: [
          "Conclusive malware proof without any host examination even if multiple documented independent sources contradict it",
          "Ignore entirely; DNS never has forensic value",
          "Signal worth intersecting with host process, log, and connection pattern",
          "Proof user manually typed the domain deliberately",
        ],
        answer: 2,
        explanationAr:
          "نطاق غريب بداية بحث؛ عملية وسياق ونمط يميزون خبيثًا من شرعي غريب.",
        explanationEn:
          "A strange domain starts a search; process, context, and pattern distinguish malicious from strange-legitimate.",
      },
      {
        questionAr: "نتيجة Wireshark في تقرير بلا بصمة ملف وفلتر. نقصها؟",
        questionEn:
          "Wireshark finding in report without file hash and filter. Its flaw?",
        optionsAr: [
          "لا نقص؛ لقطة شاشة ملونة تكفي دائمًا في المحكمة",
          "الألوان وحدها تثبت سلامة الالتقاط وموضعه",
          "الفلتر يفسد الدليل فحذفه واجب مهني",
          "نسب ضعيف لا يعاد إنتاجه ولا يدافع عنه بثقة",
        ],
        optionsEn: [
          "No flaw; a colorful screenshot always suffices in court",
          "Colors alone prove capture integrity and point",
          "Filters corrupt evidence; omitting them is professional duty",
          "Weak lineage, not reproducible or confidently defensible",
        ],
        answer: 3,
        explanationAr:
          "ملف وبصمة وفلتر وموضع التقاط يجعلون نتيجة شبكة علمًا قابلًا للفحص.",
        explanationEn:
          "File, hash, filter, and capture point make a network finding examinable science.",
      },
    ],
  },
  {
    slug: "timeline-analysis-supertimeline",
    titleAr:
      "تحليل الخط الزمني (Timeline Analysis) والخط الفائق Super Timeline",
    titleEn: "Timeline Analysis and the Super Timeline",
    summaryAr:
      "القضية قصة زمنية: من فعل ماذا قبل ماذا وبعد ماذا؟ تجمع أوقات ملفات وسجلات ومتصفح وشبكة وذاكرة في خط زمني موحد UTC، وتتعلم Plaso/log2timeline، وكشف فجوات وعبث أوقات، وبناء خط زمني تدريبي بايثون.",
    summaryEn:
      "A case is a time story: who did what before and after what? Merge file, log, browser, network, and memory times into a unified UTC timeline, learn Plaso/log2timeline, detect gaps and time tampering, and build a practice timeline in Python.",
    duration: "85 دقيقة",
    source: "https://plaso.readthedocs.io/",
    prerequisitesAr: [
      "آثار وحدة 2 وشبكة وحدة 3 بحدود كل مصدر زمني.",
      "فهم منطقة زمنية وUTC؛ التحويل يشرح هنا.",
    ],
    prerequisitesEn: [
      "Unit 2 artifacts and Unit 3 network, with each source's time limits.",
      "Time zones and UTC understood; conversion explained here.",
    ],
    objectivesAr: [
      "جمع أوقات مصادر متعددة وتوحيدها UTC بتحويل موثق.",
      "بناء خط زمني فائق بأداة Plaso/log2timeline أو سكربت.",
      "ترشيح خط زمني بنافذة قضية وكلمات ومصادر دون فقد سياق.",
      "كشف فجوات وتناقضات وعبث أوقات محتمل بتفسيرات بديلة.",
      "سرد قصة زمنية بثقة متدرجة وحدود كل مصدر.",
    ],
    objectivesEn: [
      "Collect multi-source times and unify to UTC with documented conversion.",
      "Build a super timeline with Plaso/log2timeline or a script.",
      "Filter a timeline by case window, keywords, and sources without losing context.",
      "Detect gaps, contradictions, and possible time tampering with alternatives.",
      "Narrate a time story with graded confidence and per-source limits.",
    ],
    explanationAr: [
      "كل أثر يحمل وقتًا: ملف أنشئ، سجل دخول، صفحة زيرت، اتصال شبكة، عملية ذاكرة. منفردة لقطات، مرتبة معًا قصة. الخط الزمني (Timeline) ترتيب أحداث مصادر متعددة بمرجع زمني واحد، والخط الفائق (Super Timeline) دمج شامل آلي لآلاف أحداث نظام ملفات وسجلات ومتصفح وغيرها في جدول واحد قابل للترشيح. أداة Plaso بأمر log2timeline تستخرج أحداثًا من صورة قرص لمخزن، وpsort يرتب ويصدر CSV. قوة الخط الفائق سياقه: حدث مشبوه بين أحداث عادية يروي ما قبله وبعده.",
      "توحيد الزمن شرط الصدق: مصادر بمناطق زمنية وصيغ مختلفة، ساعة جهاز قد تنحرف، وأوقات ملفات MACB بمعان مختلفة لا تخلط. حول كل شيء لUTC ووثق تحويل كل مصدر وانحراف ساعة معروف، واذكر دقة وقت: ثانية أم دقيقة أم يوم. حدث بلا منطقة زمنية معلومة يعلم غير مؤكد المرجع لا يدمج بصمت. ترشيح بنافذة قضية ضيقة أولًا ثم توسع قبل وبعد؛ سياق أوسع يكشف تحضيرًا وتنظيفًا، وأضيق يركز فعلًا.",
      "فجوات الخط الزمني أسئلة: جهاز مطفأ؟ سجلات مدورة؟ مصدر لم يجمع؟ عبث؟ تناقض ترتيب كحذف قبل إنشاء يفسر بساعة أو نسخ أو ملف آخر أو عبث أوقات (Timestomping: تعديل أوقات ملف لإخفاء حداثته) يترك غالبًا اختلاف مجموعتي $MFT أو أوقات مستحيلة. لا تقفز لعبث؛ بدائل بريئة أولًا واختبرها. وسردك درجات ثقة: مؤكد بتقاطع مستقل، مرجح بمصدر قوي، محتمل بإشارة وحيدة، مجهول بفجوة معلنة.",
    ],
    explanationEn: [
      "Every artifact carries a time: file created, logon logged, page visited, network connection, memory process. Alone they are snapshots; ordered together, a story. A timeline orders multi-source events on one time reference; a super timeline is an automated comprehensive merge of thousands of file-system, log, browser, and other events into one filterable table. Plaso's log2timeline extracts events from a disk image into a store; psort sorts and exports CSV. The super timeline's power is context: a suspicious event between ordinary events tells what came before and after.",
      "Time unification is honesty's condition: sources differ in zones and formats, device clocks drift, and MACB file times have different meanings not to be mixed. Convert everything to UTC, document each source's conversion and known clock offset, and state time precision: second, minute, or day. An event with unknown zone is marked uncertain-reference, never silently merged. Filter by narrow case window first, then widen before and after; wider context reveals preparation and cleanup, narrower focuses the act.",
      "Timeline gaps are questions: machine off? Logs rotated? Source not collected? Tampering? Order contradictions like deletion before creation are explained by clock, copy, another file, or timestomping (modifying file times to hide recency), often leaving $MFT time-set divergence or impossible times. Do not leap to tampering; innocent alternatives first, tested. Your narrative uses confidence grades: confirmed by independent intersection, probable by strong source, possible by single signal, unknown with declared gap.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: خط زمني بايثون من مصادر متعددة",
          en: "From zero: a Python timeline from multiple sources",
        },
        paragraphs: {
          ar: [
            "مثال حقيقي بأحداث تعليمية: دخول وUSB ونسخ وتنزيل مرتبة. (1) قائمة وقت وحدث. (2) ترتيب. (3) طباعة قصة. غيّر وقت حدث ولاحظ تغير القصة: ترتيب زمني استنتاج حساس لصحة كل وقت ومرجعه. في قضية تضيف مصدرًا وحد ثقة لكل صف.",
            "Plaso يؤتمت هذا لآلاف أحداث صورة؛ سكربتك اليدوي لأحداث قضية منتقاة أوضح للعرض والمحكمة أحيانًا من جدول مليون صف. اختر حجم أداة يناسب سؤالك.",
          ],
          en: [
            "A real example with teaching events: logon, USB, copy, download ordered. (1) List time and event. (2) Sort. (3) Print story. Change one event time and watch the story change: time order is an inference sensitive to each time's correctness and reference. In a case add source and confidence limit per row.",
            "Plaso automates this for thousands of image events; your manual script for selected case events is sometimes clearer for presentation and court than a million-row table. Choose tool scale fitting your question.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# خط زمني تعليمي متعدد المصادر مرتب\n# أوقات UTC تعليمية\n# ترتيب وطباعة\n# (تعليقات عربية لشرح الخطوات)\nevents=[('2026-01-05T09:02:11','logon success user=analyst'),\n('2026-01-05T09:05:40','USB inserted E:'),\n('2026-01-05T09:07:03','file copied report.docx -> E:'),\n('2026-01-05T09:09:31','browser download archive.zip')]\nfor t,e in sorted(events): print(t,e)",
          explanation: {
            ar: "أربعة أحداث مرتبة تصنع تسلسلًا مفهومًا في ثوانٍ؛ قيمة الخط الزمني في الترتيب والسياق، وخطورته في وقت خاطئ واحد يقلب قصة.",
            en: "Four ordered events make an understandable sequence in seconds; timeline value is order and context, its danger one wrong time flipping a story.",
          },
          expectedOutput:
            "2026-01-05T09:02:11 logon success user=analyst\n2026-01-05T09:05:40 USB inserted E:\n2026-01-05T09:07:03 file copied report.docx -> E:\n2026-01-05T09:09:31 browser download archive.zip",
        },
      },
      {
        title: {
          ar: "Plaso وترشيح بلا غرق",
          en: "Plaso and filtering without drowning",
        },
        paragraphs: {
          ar: [
            "سير Plaso: log2timeline على صورة يبني مخزن أحداث، psort يرتب ويصدر بنافذة زمنية وصيغة CSV، ثم ترشح بجدول أو سكربت بكلمات ومصادر. وثّق إصدار Plaso وأوامرك ومنطقة زمنية اخترتها ونافذة ترشيحك؛ خط فائق بلا إعداد موثق جدول غامض النسب. ابدأ بنافذة حادث ضيقة ومصادر تعرفها، ووسع تدريجيًا مسجلًا كل توسع وسببه.",
            "أحداث نظام عادية ضجيج مفيد سياقيًا ومزعج حجميًا؛ ترشيح بكلمات قضية وحده قد يحذف سياقًا يبرئ. احتفظ بخط كامل محفوظ ونسخة مرشحة للعرض، واذكر معيار ترشيحك في تقريرك.",
          ],
          en: [
            "Plaso workflow: log2timeline on an image builds an event store, psort sorts and exports with time window and CSV format, then you filter by spreadsheet or script with keywords and sources. Document Plaso version, commands, chosen time zone, and filter window; a super timeline without documented settings is a table of vague lineage. Start with a narrow incident window and known sources, widen gradually recording each widening and reason.",
            "Ordinary system events are contextually useful noise, volumetrically annoying; keyword-only filtering may delete exonerating context. Keep a full preserved timeline and a filtered presentation copy, and state your filter criteria in the report.",
          ],
        },
        table: {
          title: {
            ar: "قرار: خط يدوي أم فائق آلي؟",
            en: "Decision: manual timeline or automated super timeline?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أحداث قضية منتقاة للعرض",
                "خط يدوي موثق المصادر",
                "وضوح وكل صف مدروس",
              ],
              cellsEn: [
                "Selected case events for presentation",
                "Manual documented timeline",
                "Clarity, every row considered",
              ],
            },
            {
              cellsAr: [
                "صورة قرص كاملة وسياق واسع",
                "Plaso/log2timeline",
                "آلاف أحداث آليًا بترشيح",
              ],
              cellsEn: [
                "Full disk image, wide context",
                "Plaso/log2timeline",
                "Thousands of events automated, filterable",
              ],
            },
            {
              cellsAr: [
                "شك عبث أوقات ملف",
                "مقارنة مجموعتي $MFT وتقاطع",
                "اختلاف بنيوي يكشف تلاعبًا محتملًا",
              ],
              cellsEn: [
                "Suspected file-time tampering",
                "Compare $MFT time sets, intersect",
                "Structural divergence reveals possible manipulation",
              ],
            },
            {
              cellsAr: [
                "فجوة زمنية غامضة",
                "خريطة مصادر واحتفاظ وساعة",
                "غياب يفسر قبل اتهام عبث",
              ],
              cellsEn: [
                "Mysterious time gap",
                "Source/retention/clock map",
                "Absence explained before tampering accusation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سرد بدرجات ثقة وحدود معلنة",
          en: "Narrating with confidence grades and declared limits",
        },
        paragraphs: {
          ar: [
            "اكتب قصة زمنية بفقرات: ما قبل الحادث تحضيرًا، الحادث، ما بعده تنظيفًا أو استمرارًا، وكل ادعاء بدرجة ثقة ومصدر. فجوة تعلن: «لا أحداث بين 02:00 و05:00؛ جهاز ربما مطفأ أو سجلات مدورة؛ لا استنتاج». إعلان مجهول يقوي معلومك؛ قصة بلا فجوات في قضية حقيقية مشبوهة الكمال.",
            "راجع خطك بسؤال عدائي ودود: أي وقت لو كان خاطئًا انهارت قصتي؟ تحقق من ذلك الوقت بمصدر مستقل إضافي. نقاط الانهيار الوحيدة أخطر ما في سرد زمني.",
          ],
          en: [
            "Write a time story in paragraphs: pre-incident preparation, incident, post-incident cleanup or continuation, each claim with confidence grade and source. Declare gaps: 'No events 02:00–05:00; machine possibly off or logs rotated; no conclusion.' Declaring unknown strengthens known; a gapless story in a real case is suspiciously perfect.",
            "Review your timeline with a friendly hostile question: which single time, if wrong, collapses my story? Verify that time with an extra independent source. Single collapse points are a time narrative's greatest danger.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Plaso على صورة مصرحة (أمثلة أوامر، راجع وثائق إصدارك)\n# log2timeline.py --storage-file case.plaso disk.E01\n# psort.py -o dynamic -w timeline.csv case.plaso \"date > '2026-01-05 08:00'\"\n echo 'document version, timezone, window, filters; keep full + filtered'",
          explanation: {
            ar: "أوامر معلقة لصورة مصرحة وإصدار موثق؛ مبدأ ثابت: استخراج شامل محفوظ، ترشيح معلن، ونسخة عرض لا تلغي سياقًا مبرئًا.",
            en: "Commands commented for an authorized image and documented version; fixed principle: preserved full extraction, declared filtering, presentation copy never erasing exonerating context.",
          },
          expectedOutput:
            "document version, timezone, window, filters; keep full + filtered",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: وقت خاطئ واحد يقلب قصة كاملة",
            en: "Warning: one wrong time flips a whole story",
          },
          body: {
            ar: "تحقق من أوقات محورية بمصدر مستقل، ووثق منطقة وانحراف ساعة كل مصدر. ترتيب أحداث استنتاج لا حقيقة خام.",
            en: "Verify pivotal times with an independent source; document each source's zone and clock offset. Event order is an inference, not raw truth.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دمج أوقات بلا توحيد منطقة مرجعية",
          en: "Mistake: merging times without unified reference zone",
        },
        body: {
          ar: "تناقضات وترتيب خاطئ وهمي. UTC وتحويل موثق لكل مصدر.",
          en: "Imaginary contradictions and wrong ordering. UTC with documented conversion per source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترشيح كلمات يحذف سياقًا مبرئًا",
          en: "Mistake: keyword filtering deleting exonerating context",
        },
        body: {
          ar: "خط كامل محفوظ ومرشح عرض بمعيار معلن في تقرير.",
          en: "Full timeline preserved, presentation filter with declared criteria.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فجوة زمنية تساوي عبثًا مؤكدًا",
          en: "Mistake: time gap equals certain tampering",
        },
        body: {
          ar: "إطفاء وتدوير ومصدر ناقص بدائل أولًا. فجوة معلنة بلا استنتاج.",
          en: "Power-off, rotation, missing source are alternatives first. Declared gap, no conclusion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط زمني متعدد مصادر",
          en: "Exercise: multi-source timeline",
        },
        prompt: {
          ar: "ابنِ خطًا زمنيًا تعليميًا من ثمانية أحداث بأربعة مصادر على الأقل، موحد UTC، بدرجة ثقة وحد لكل صف، وقصة فقرة واحدة.",
          en: "Build a teaching timeline of eight events from at least four sources, unified UTC, with confidence grade and limit per row, and a one-paragraph story.",
        },
        requirements: {
          ar: [
            "ثمانية أحداث مرتبة بلا تناقض غير مفسر.",
            "درجة ثقة وحد لكل حدث.",
          ],
          en: [
            "Eight ordered events, no unexplained contradiction.",
            "Confidence grade and limit per event.",
          ],
        },
        hint: {
          ar: "سجل وملف وUSB ومتصفح وشبكة مصادر متنوعة الاستقلال.",
          en: "Log, file, USB, browser, and network are diversely independent sources.",
        },
        solution: {
          language: "python",
          code: "events=[('09:00','log','logon'),('09:02','MFT','created'),('09:05','USBSTOR','usb'),('09:07','Prefetch','copy tool')]\nfor t,s,e in sorted(events): print(t,'UTC',s,e)",
          explanation: {
            ar: "ترتيب موحد المرجع يحول لقطات متناثرة لقصة قابلة للفحص والنقد.",
            en: "Unified-reference ordering turns scattered snapshots into an examinable, criticizable story.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فجوة وتناقض بفرضيات",
          en: "Exercise: gap and contradiction with hypotheses",
        },
        prompt: {
          ar: "خط فيه فجوة 3 ساعات وحذف قبل إنشاء بساعة. اكتب تفسيرات بديلة لكل منهما ودليل تمييز قانوني.",
          en: "A timeline with a 3-hour gap and deletion an hour before creation. Write alternative explanations for each and lawful distinguishing evidence.",
        },
        requirements: {
          ar: ["بديلان على الأقل لكل ظاهرة.", "دليل تمييز قابل للحصول بتصريح."],
          en: [
            "At least two alternatives per phenomenon.",
            "Distinguishing evidence obtainable with authorization.",
          ],
        },
        hint: {
          ar: "إطفاء وتدوير للفجوة؛ ساعة ونسخ وعبث للتناقض، بترتيب اختبار بريء أولًا.",
          en: "Power-off/rotation for gap; clock/copy/tamper for contradiction, innocent tested first.",
        },
        solution: {
          language: "bash",
          code: "cat > gaps.txt <<'EOF'\nGap: off? rotation? missing source? -> power logs, retention, source map\nDelete<create: clock? copy? timestomp? -> $MFT time sets, independent log\nEOF\ncat gaps.txt",
          explanation: {
            ar: "ظاهرة زمنية سؤال بحث؛ بدائل مختبرة تمنع اتهام عبث متسرع.",
            en: "A time phenomenon is a research question; tested alternatives prevent hasty tampering accusations.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خط زمني قصة مصادر مرتبة بمرجع UTC موحد موثق.",
      "Plaso خط فائق شامل ويدوي منتقى أوضح للعرض.",
      "رشّح بنافذة وكلمات مع خط كامل محفوظ وسياق مبرئ.",
      "فجوة وتناقض أسئلة ببدائل بريئة قبل عبث.",
      "سرد بدرجات ثقة وحدود وفجوات معلنة صراحة.",
    ],
    takeawaysEn: [
      "A timeline is a multi-source story on a documented unified UTC reference.",
      "Plaso gives a comprehensive super timeline; manual selected is clearer for presentation.",
      "Filter by window/keywords with full timeline preserved and exonerating context.",
      "Gaps and contradictions are questions with innocent alternatives before tampering.",
      "Narrate with confidence grades, limits, and declared gaps.",
    ],
    glossary: [
      {
        term: "Timeline",
        termAr: "الخط الزمني",
        definition: {
          ar: "ترتيب أحداث مصادر متعددة بمرجع زمني واحد.",
          en: "Ordering multi-source events on one time reference.",
        },
      },
      {
        term: "Super Timeline",
        termAr: "الخط الزمني الفائق",
        definition: {
          ar: "دمج آلي شامل لآلاف أحداث صورة في جدول قابل لترشيح.",
          en: "Automated comprehensive merge of thousands of image events into a filterable table.",
        },
      },
      {
        term: "Plaso",
        termAr: "أداة Plaso",
        definition: {
          ar: "إطار استخراج أحداث جنائية وترتيبها زمنيًا.",
          en: "Framework extracting forensic events and ordering them in time.",
        },
      },
      {
        term: "Timestomping",
        termAr: "عبث الأوقات",
        definition: {
          ar: "تعديل أوقات ملف لإخفاء حداثته أو ترتيبه الحقيقي.",
          en: "Modifying file times to hide recency or true order.",
        },
      },
      {
        term: "Confidence Grade",
        termAr: "درجة الثقة",
        definition: {
          ar: "تصنيف ادعاء مؤكدًا أو مرجحًا أو محتملًا أو مجهولًا.",
          en: "Classifying a claim confirmed, probable, possible, or unknown.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# خط زمني: وحّد UTC -> رتّب -> رشّح معلنًا -> سرد بثقة\nprint('declare gaps, verify pivotal times')",
    quiz: [
      {
        questionAr: "حذف ملف قبل إنشائه بساعة في خطك. أول منهج؟",
        questionEn:
          "File deletion an hour before creation in your timeline. First method?",
        optionsAr: [
          "اتهام عبث أوقات قاطع فورًا دون أي فحص",
          "حذف الحدثين من الخط حتى يبدو مرتبًا ونظيفًا",
          "بدائل ساعة ونسخ وملف آخر وعبث تختبر بتقاطع",
          "تعديل وقت الحذف يدويًا ليناسب القصة المتوقعة",
        ],
        optionsEn: [
          "Conclusive timestomping accusation immediately, no checks",
          "Delete both events so timeline looks clean and ordered",
          "Clock, copy, another file, and tamper alternatives tested by intersection",
          "Manually edit deletion time to fit expected story",
        ],
        answer: 2,
        explanationAr: "تناقض زمني سؤال بحث؛ بدائل بريئة مختبرة قبل عبث.",
        explanationEn:
          "Time contradiction is a research question; innocent alternatives tested before tampering.",
      },
      {
        questionAr: "لماذا خط كامل محفوظ بجانب مرشح عرض؟",
        questionEn: "Why keep full timeline beside filtered presentation?",
        optionsAr: [
          "لأن التخزين مجاني دائمًا ولا حدود له في القضايا",
          "لأن المرشح ممنوع قانونيًا في كل تحقيق جنائي",
          "ترشيح كلمات قد يحذف سياقًا مبرئًا أو محضرًا مهمًا",
          "لأن الخط الكامل يقرأ كاملًا في كل محكمة حتمًا",
        ],
        optionsEn: [
          "Storage is always free and unlimited in cases",
          "Filtered timelines are legally banned in all investigations",
          "Keyword filtering may delete exonerating or preparation context",
          "Full timeline is always read entirely in every court",
        ],
        answer: 2,
        explanationAr: "معيار ترشيح معلن وسياق محفوظ يحميان من انتقاء منحاز.",
        explanationEn:
          "Declared filter criteria and preserved context protect against biased selection.",
      },
      {
        questionAr: "فجوة 3 ساعات بلا أحداث. صياغة سليمة؟",
        questionEn: "Three-hour gap with no events. Sound phrasing?",
        optionsAr: [
          "المشتبه مسح كل شيء في الفجوة قطعًا ونهائيًا حتى لو ناقضته مصادر مستقلة متعددة موثقة",
          "الجهاز كان يعمل بنشاط خفي مؤكد طوال الفجوة",
          "فجوة معلنة بلا استنتاج؛ إطفاء أو تدوير أو مصدر ناقص محتمل",
          "الفجوة تلغي قيمة كل أحداث الخط الأخرى",
        ],
        optionsEn: [
          "Suspect certainly erased everything in the gap, finally even if multiple documented independent sources contradict it",
          "Machine was certainly secretly active throughout the gap",
          "Declared gap, no conclusion; power-off, rotation, or missing source possible",
          "Gap cancels value of all other timeline events",
        ],
        answer: 2,
        explanationAr: "مجهول معلن يقوي معلومًا؛ فجوة لا تملأ بخيال اتهامي.",
        explanationEn:
          "Declared unknown strengthens known; a gap is not filled with accusatory imagination.",
      },
      {
        questionAr: "وقت محوري وحيد تنهار قصتك لو أخطأ. واجبك؟",
        questionEn:
          "One pivotal time collapses your story if wrong. Your duty?",
        optionsAr: [
          "تكراره في التقرير بصيغ كثيرة حتى يبدو مؤكدًا اعتمادًا على الانطباع وحده دون دليل موثق",
          "إخفاء اعتماده الوحيد حتى لا يسأل عنه أحد",
          "تحقق منه بمصدر مستقل إضافي ووثق منطقة وانحراف ساعة",
          "تغييره لقيمة تناسب بقية الأحداث بسلاسة",
        ],
        optionsEn: [
          "Repeat it in many phrasings until it looks confirmed relying on impression alone without documented evidence",
          "Hide single dependence so nobody asks about it",
          "Verify with an extra independent source; document zone and clock offset",
          "Change it to a value smoothly fitting other events",
        ],
        answer: 2,
        explanationAr: "نقطة انهيار وحيدة أخطر سرد؛ تحقق مستقل واجب مهني.",
        explanationEn:
          "A single collapse point is narrative's greatest danger; independent verification is professional duty.",
      },
    ],
  },
];
