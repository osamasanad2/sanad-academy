import type { CourseLesson } from "@/data/course-types";

export const networkingUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "networking-mental-model",
    titleAr:
      "النموذج الذهني للشبكات: رحلة حزمة واحدة من جهازك إلى خادم في قارة أخرى",
    titleEn:
      "The networking mental model: one packet's journey from your device to a server on another continent",
    summaryAr:
      "مدخل كورس أساسيات الشبكات: أول كورسات مجال الأمن السيبراني والشبكات، وبوابة تعليمية إلى Linux والأمن والسحابة. الشبكة ليست «إنترنت سحريًا» بل سلسلة قرارات بسيطة تتكرر مليارات المرات: تطبيق يسلّم بيانات، نظام تشغيل يغلّفها في حزم (Packets)، مبدّل (Switch) يوجّهها داخل المبنى بعناوين MAC (الرقم الفيزيائي الثابت لبطاقة شبكة كل جهاز)، موجّه (Router) يختار الطريق بين الشبكات بعناوين IP (العنوان المنطقي الذي تسافر به الحزم بين الشبكات)، وخوادم أسماء (DNS — نظام أسماء النطاقات) تترجم الاسم الذي كتبته إلى عنوان. نبني هنا الخريطة كاملة: مكونات الشبكة، أنواعها LAN/WAN (المحلية داخل مبنى والواسعة بين المدن والقارات)، الفرق بين عرض النطاق (Bandwidth) وزمن التأخير (Latency)، ولماذا تُقسَّم البيانات حزمًا أصلًا.",
    summaryEn:
      "The entry to Networking Fundamentals: the first course in the cybersecurity and networking domain, and a learning gateway to Linux, security, and cloud. A network is not magic internet but a chain of simple decisions repeated billions of times: an application hands over data, the OS wraps it in packets, a switch forwards it inside the building by MAC addresses, a router chooses the path between networks by IP addresses, and DNS translates the name you typed into an address. Here we build the whole map: network components, LAN/WAN types, bandwidth versus latency, and why data is packetized at all.",
    duration: "100 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc1122",
    prerequisitesAr: [
      "أول كورسات مجال الأمن السيبراني والشبكات؛ نفترض استخدامًا يوميًا للحاسوب والإنترنت ولا خبرة شبكات إطلاقًا.",
      "راحة مع الطرفية (Terminal) لتشغيل أوامر تشخيص قصيرة من الدرس الأول.",
      "فضول تشخيصي: كل «الإنترنت لا يعمل» ستصبح عندك سؤالًا محددًا عن طبقة بعينها.",
    ],
    prerequisitesEn: [
      "The first course in the cybersecurity and networking domain; we assume daily computer and internet use and zero networking experience.",
      "Terminal comfort to run short diagnostic commands from lesson one.",
      "Diagnostic curiosity: every 'the internet is down' becomes a specific question about a specific layer.",
    ],
    objectivesAr: [
      "تتبّع رحلة حزمة من المتصفح إلى خادم بعيد عبر المبدّل والموجّه ومزود الخدمة.",
      "التمييز بين LAN وWAN وMAN وبين الشبكة السلكية واللاسلكية من حيث النطاق والملكية.",
      "شرح لماذا تُقسَّم البيانات إلى حزم ولماذا هذا أفضل من احتكار الخط (Circuit Switching).",
      "التمييز بين عرض النطاق وزمن التأخير والاهتزاز (Jitter) وفقدان الحزم (Packet Loss) بأمثلة عددية.",
      "قراءة إعدادات شبكة جهازك الحالية: العنوان والبوابة وخادم DNS وواجهة الاتصال.",
    ],
    objectivesEn: [
      "Trace a packet's journey from browser to a distant server through switch, router, and ISP.",
      "Distinguish LAN, WAN, and MAN, and wired versus wireless, by scope and ownership.",
      "Explain why data is split into packets and why that beats circuit switching.",
      "Distinguish bandwidth, latency, jitter, and packet loss with numeric examples.",
      "Read your device's current network settings: address, gateway, DNS server, and interface.",
    ],
    explanationAr: [
      "حين تكتب عنوان موقع وتضغط Enter تحدث في أجزاء من الثانية سلسلة كاملة: المتصفح يسأل DNS (دفتر عناوين الإنترنت) عن عنوان IP للاسم، ثم يفتح اتصالًا موثوقًا (TCP) يضمن وصول البيانات مرتبة وكاملة، ثم يرسل طلب الويب (HTTP) مشفرًا بطبقة الأمان (TLS) التي تحميه من التنصت. لكن تحت هذا كله، كل بايت يغادر جهازك داخل حزمة لها عنوان مصدر وعنوان وجهة، تنتقل من جهازك إلى نقطة الوصول أو المبدّل، ثم إلى الموجّه المنزلي الذي هو بوابتك (Gateway) إلى العالم، ثم عبر شبكة مزود الخدمة إلى شبكات عبور عالمية، حتى تصل خادمًا قد يكون في قارة أخرى — وتعود الردود بالطريق نفسه أو بغيره. فهم هذه الرحلة هو الكورس كله؛ كل درس قادم يفتح محطة منها.",
      "لماذا حزم؟ لأن الشبكات الحديثة شبكات تبديل حزم (Packet Switching): البيانات تُقسَّم قطعًا صغيرة مستقلة، كل قطعة تحمل عنوان وجهتها، وتتشارك الروابط مع حزم ملايين المستخدمين، فلا خط يُحتكر ولا صمت يُهدر. قارن بشبكة الهاتف القديمة (Circuit Switching) حيث يُحجز مسار كامل طوال المكالمة حتى في لحظات الصمت. ثمن الحزم أن القطع قد تصل بترتيب مختلف أو تضيع، فتتولى بروتوكولات مثل TCP إعادة الترتيب والطلب — تقسيم مسؤوليات ستدرسه طبقة طبقة.",
      "نطاق الشبكة يحدد اسمها ومالكها: LAN شبكة محلية داخل مبنى تملكها أنت أو شركتك، وWAN شبكة واسعة تربط مدنًا وقارات وتملكها شركات اتصالات، والإنترنت أكبر WAN تربط عشرات آلاف الشبكات المستقلة باتفاقيات عبور وتبادل. داخل LAN أنت المسؤول عن الكابلات والمبدّلات والعناوين؛ وخارج بوابتك تبدأ مسؤولية غيرك — وهذا الحد بالذات هو أول ما يفحصه المهندس عند أي عطل: هل المشكلة داخل شبكتي أم خارجها؟",
      "أربعة أرقام تصف جودة أي اتصال ولا يغني واحدها عن الباقي: عرض النطاق (Bandwidth) كم بت في الثانية يمر، وزمن التأخير (Latency) كم ميلي ثانية تستغرق الحزمة ذهابًا وعودة، والاهتزاز (Jitter) تفاوت هذا الزمن بين الحزم، والفقدان (Loss) نسبة الحزم التي لا تصل. مكالمة فيديو تحتاج تأخيرًا واهتزازًا منخفضين أكثر مما تحتاج عرض نطاق ضخمًا، بينما نسخة احتياطية ليلية تعشق عرض النطاق ولا تبالي بالتأخير. سرعة الضوء نفسها تفرض حدًا: حزمة بين القاهرة وفرجينيا تقطع نحو 9000 كم، فلا تأخير ذهاب وعودة أقل من نحو 60 ميلي ثانية مهما دفعت.",
    ],
    explanationEn: [
      "When you type a site address and press Enter, a whole chain fires in fractions of a second: the browser asks DNS for the name's IP address, opens a TCP connection to the server, then sends an HTTP request encrypted with TLS. Underneath it all, every byte leaves your device inside a packet with a source and destination address, travelling to the access point or switch, then to your home router—the gateway to the world—then across your ISP and global transit networks to a server possibly on another continent, with replies returning by the same or a different path. Understanding this journey is the whole course; each coming lesson opens one of its stations.",
      "Why packets? Because modern networks are packet-switched: data is split into small independent pieces, each carrying its destination, sharing links with millions of users' packets—no line monopolized, no silence wasted. Contrast the old telephone network (circuit switching), where a full path was reserved for the whole call, even through silence. The price of packets is pieces arriving out of order or getting lost, so protocols like TCP reorder and retransmit—a division of labor you will study layer by layer.",
      "A network's scope names it and its owner: a LAN is local, inside a building, owned by you or your company; a WAN spans cities and continents, owned by carriers; the internet is the largest WAN, joining tens of thousands of independent networks through transit and peering agreements. Inside your LAN you own the cables, switches, and addresses; beyond your gateway someone else's responsibility begins—and that boundary is the first thing an engineer checks in any outage: is the fault inside my network or outside it?",
      "Four numbers describe any connection's quality and none substitutes for another: bandwidth (bits per second that pass), latency (milliseconds for a packet's round trip), jitter (variation of that time between packets), and loss (share of packets that never arrive). A video call needs low latency and jitter more than huge bandwidth, while a nightly backup loves bandwidth and ignores latency. Light speed itself sets a floor: a packet between Cairo and Virginia travels about 9,000 km, so no round trip below roughly 60 ms however much you pay.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما الشبكات؟",
            "en": "From zero, no background 1: what is networking?"
          },
          "paragraphs": {
            "ar": [
              "كيف تتواصل الأجهزة وتبادل البيانات عبر كابلات وواي فاي وإنترنت، بلغة بسيطة من الصفر.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات الشبكات خطوة بخطوة",
            "en": "From zero 2: set up networking tools step by step"
          },
          "paragraphs": {
            "ar": [
              "لا تثبيت للبدء: حاسوب متصل بالإنترنت يكفي، ولاحقًا أدوات مثل ping موجودة أصلًا في نظامك.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في الشبكات",
            "en": "From zero 3: your first practical success in networking"
          },
          "paragraphs": {
            "ar": [
              "افتح الطرفية واكتب ping 8.8.8.8؛ الردود التي تراها تعني أن جهازك يتواصل مع خادم بعيد فعلًا.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: ما الشبكة وعناوين IP ثم الأجهزة والطبقات ثم التوجيه والخدمات ثم استكشاف الأعطال ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "مكونات الشبكة بأسمائها الحقيقية",
          en: "Network components by their real names",
        },
        paragraphs: {
          ar: [
            "كل شبكة مهما كبرت تتكون من: أجهزة طرفية (Hosts) ترسل وتستقبل، ووسائط (Media) تحمل الإشارة — كابل نحاسي أو ألياف ضوئية أو موجات راديو — وأجهزة وسيطة تقرر الطريق: مبدّل داخل الشبكة المحلية، وموجّه بين الشبكات، ونقطة وصول لاسلكية تربط Wi-Fi بالسلكي، وجدار ناري يفرض سياسة السماح والمنع. الخلط بين المبدّل والموجّه هو أشهر خلط عند المبتدئين؛ المبدّل يسلّم داخل الحي، والموجّه يختار الطريق بين المدن.",
            "في بيتك غالبًا جهاز واحد يجمع الأدوار كلها: موجّه ومبدّل ونقطة وصول وخادم توزيع العناوين تلقائيًا (DHCP) الذي يعطي كل جهاز عنوان IP وبوابة دون ضبط يدوي، وجدار ناري في علبة واحدة يسميها الناس «الراوتر». في الشركات تنفصل الأدوار أجهزة متخصصة، لكن المنطق واحد. حين تقرأ إعدادات جهازك في القسم التالي ستقابل هذه الأدوار بأرقامها: عنوانك، وبوابتك، وخادم أسمائك.",
          ],
          en: [
            "Every network, however large, consists of hosts that send and receive, media carrying the signal—copper cable, fiber, or radio—and intermediary devices deciding the path: a switch inside the local network, a router between networks, a wireless access point bridging Wi-Fi to wired, and a firewall enforcing allow/deny policy. Confusing switch and router is the classic beginner mix-up; the switch delivers within the neighborhood, the router chooses roads between cities.",
            "At home one box usually combines all roles—router, switch, access point, DHCP server, firewall—what people call 'the router'. In companies the roles separate into specialized devices, but the logic is one. Reading your device's settings next, you will meet these roles as numbers: your address, your gateway, your name server.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# افحص هوية شبكتك الخاصة (Linux/macOS)\nip addr show          # واجهات وعناوين IP\nip route show         # بوابة افتراضية = موجهك\ncat /etc/resolv.conf  # خوادم DNS قيد استخدام\n# Windows equivalents: ipconfig /all   and   route print",
          explanation: {
            ar: "ثلاثة أوامر تجيب: من أنا؟ أين بوابتي؟ من يترجم الأسماء لي؟",
            en: "Three commands answer: who am I, where is my gateway, who resolves names for me?",
          },
          expectedOutput:
            "default via 192.168.1.1 dev wlan0\nnameserver 192.168.1.1",
        },
        table: {
          title: {
            ar: "قرار: أي جهاز يفعل ماذا؟",
            en: "Decision: which device does what?",
          },
          headers: {
            ar: ["الجهاز", "يعمل بعنوان", "نطاقه"],
            en: ["Device", "Forwards by", "Scope"],
          },
          rows: [
            {
              cellsAr: ["المبدّل Switch", "MAC", "داخل LAN واحدة"],
              cellsEn: ["Switch", "MAC", "Within one LAN"],
            },
            {
              cellsAr: ["الموجّه Router", "IP", "بين الشبكات"],
              cellsEn: ["Router", "IP", "Between networks"],
            },
            {
              cellsAr: ["نقطة الوصول AP", "MAC (لاسلكي↔سلكي)", "حافة LAN"],
              cellsEn: ["Access point", "MAC (wireless↔wired)", "LAN edge"],
            },
            {
              cellsAr: [
                "الجدار الناري Firewall",
                "IP + منفذ + حالة",
                "حدود الثقة",
              ],
              cellsEn: ["Firewall", "IP + port + state", "Trust boundary"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الإنترنت شبكة شبكات",
            en: "Note: the internet is a network of networks",
          },
          body: {
            ar: "لا شركة تملك «الإنترنت»؛ عشرات آلاف الشبكات المستقلة (AS) تتبادل الحركة باتفاقيات، ولهذا قد يتعطل موقع واحد بينما كل شيء آخر يعمل.",
            en: "No company owns 'the internet'; tens of thousands of independent networks (ASes) exchange traffic by agreement, which is why one site can fail while everything else works.",
          },
        },
      },
      {
        title: {
          ar: "رحلة حزمة واحدة خطوة بخطوة",
          en: "One packet's journey step by step",
        },
        paragraphs: {
          ar: [
            "تخيّل طلب صفحة: جهازك 192.168.1.37 يريد خادمًا عنوانه العام 93.184.216.34. لأن الوجهة خارج شبكتك المحلية، يسلّم جهازك الحزمة إلى البوابة 192.168.1.1 داخل إطار موجّه بعنوان MAC للموجّه، بينما عنوان IP للوجهة يبقى الخادم البعيد طوال الرحلة. الموجّه يبدّل عنوان مصدرك بعنوانه العام (NAT — درس كامل قادم)، ويمرر الحزمة إلى مزود الخدمة، فتتنقل بين موجّهات تعيد كلٌّ منها كتابة إطار الطبقة الثانية وتبقي حزمة IP كما هي، حتى تصل الخادم فيرد إلى عنوان موجّهك العام فيعيد الموجّه توجيه الرد إليك.",
            "لاحظ ثباتين ومتغيرًا: عنوانا IP للمصدر والوجهة ثابتان منطقيًا من الطرف إلى الطرف (عدا NAT)، وعناوين MAC تتغير في كل قفزة لأنها عناوين تسليم محلي فقط. هذا الفصل بين «عنوان النهاية» و«عنوان القفزة التالية» هو عبقرية التصميم التي تتيح للإنترنت أن يعمل فوق أي وسيط: نحاس أو ألياف أو قمر صناعي.",
          ],
          en: [
            "Imagine a page request: your device 192.168.1.37 wants a server at public 93.184.216.34. Because the destination is outside your LAN, your device hands the packet to gateway 192.168.1.1 inside a frame addressed to the router's MAC, while the IP destination stays the distant server for the whole journey. The router rewrites your source to its public address (NAT—a full lesson ahead), forwards to the ISP, and the packet hops between routers that each rewrite the layer-2 frame and keep the IP packet intact, until the server replies to your router's public address and the router forwards the reply back to you.",
            "Notice two constants and one variable: source and destination IP are logically end-to-end (NAT aside), while MAC addresses change at every hop because they are local-delivery addresses only. This split between 'final address' and 'next-hop address' is the design genius letting the internet run over any medium: copper, fiber, or satellite.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# راقب قفزات تأخذها حزمك (Linux/macOS)\ntraceroute example.com\n# Windows: tracert example.com\n# Each line = one router hop with round-trip times",
          explanation: {
            ar: "كل سطر موجّه وسيط ردّ عليك؛ آخر سطر هو الوجهة أو أقرب نقطة إليها.",
            en: "Each line is an intermediate router that replied; the last line is the destination or nearest point.",
          },
          expectedOutput:
            " 1  192.168.1.1        1.2 ms\n 2  10.0.0.1           8.4 ms\n ...\n12  93.184.216.34     68.1 ms",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم قبل أن تصلح",
            en: "Tip: draw before you fix",
          },
          body: {
            ar: "أي عطل شبكي يبدأ برسم الطريق: جهاز ← مبدّل/نقطة وصول ← بوابة ← مزود ← وجهة، ثم اختبار كل قفزة على حدة.",
            en: "Any network fault starts by drawing the path: device → switch/AP → gateway → ISP → destination, then testing each hop separately.",
          },
        },
      },
      {
        title: {
          ar: "عرض النطاق ليس السرعة كلها",
          en: "Bandwidth is not the whole speed",
        },
        paragraphs: {
          ar: [
            "مزود يبيعك «100 ميجابت» يبيع عرض نطاق: أقصى معدل مرور. لكن إحساسك بالسرعة تصنعه أيضًا زمن التأخير: صفحة تحتاج عشرات الجولات ذهابًا وعودة (DNS ثم TCP ثم TLS ثم طلبات) ستتأخر 10× زمن الجولة قبل أول بايت محتوى، فاتصال 20 ميجابت بتأخير 10ms قد يبدو أسرع تصفحًا من 100 ميجابت بتأخير 150ms. وانتبه لوحدة القياس: الشبكات بالبت (bit) والملفات بالبايت (Byte)؛ تنزيل ملف 800 ميجابايت على خط 100 ميجابت يحتاج نظريًا 64 ثانية لا 8.",
            "الحساب المهني السريع: زمن النقل = الحجم بالبت ÷ عرض النطاق، يضاف إليه عدد الجولات × زمن الجولة. وبهذا تفهم لماذا تقرّب شبكات توصيل المحتوى (CDN) الخوادم منك: تخفض التأخير لا عرض النطاق. وستقيس هذه الأرقام بنفسك بأدوات التشخيص في الوحدة الثالثة.",
          ],
          en: [
            "An ISP selling '100 Mbps' sells bandwidth: maximum throughput rate. But felt speed also comes from latency: a page needing dozens of round trips (DNS, then TCP, then TLS, then requests) waits 10× the round-trip time before the first content byte, so 20 Mbps at 10 ms latency can feel faster browsing than 100 Mbps at 150 ms. Mind units too: networks measure bits, files bytes; downloading an 800 MB file on a 100 Mbps line takes theoretically 64 seconds, not 8.",
            "The quick professional math: transfer time = size in bits ÷ bandwidth, plus round trips × round-trip time. That is why CDNs move servers near you: they cut latency, not bandwidth. You will measure these numbers yourself with diagnostic tools in unit three.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# نطاق مقابل كمون: اشعر فرقًا بأرقام\nfile_mb = 800            # megabytes\nbandwidth_mbps = 100     # ميغابت لكل ثانية\ntransfer_s = file_mb * 8 / bandwidth_mbps\nprint(f'Transfer time: {transfer_s:.0f} s')  # بتات مقابل بايتات!\n\nfor rtt_ms in (10, 150):\n    rounds = 12  # DNS + TCP + TLS + requests\n    print(f'RTT {rtt_ms} ms -> setup wait {rounds * rtt_ms} ms')",
          explanation: {
            ar: "حساب قابل للتشغيل يفرّق بين زمن النقل وزمن الجولات.",
            en: "Runnable math separating transfer time from round-trip wait.",
          },
          expectedOutput:
            "Transfer time: 64 s\nRTT 10 ms -> setup wait 120 ms\nRTT 150 ms -> setup wait 1800 ms",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ميجابت ليست ميجابايت",
            en: "Warning: megabits are not megabytes",
          },
          body: {
            ar: "خلط bit وByte أشهر خطأ حسابي في الشبكات؛ اقسم على 8 دائمًا عند تحويل سرعة الخط إلى سرعة تنزيل ملفات.",
            en: "Confusing bit and Byte is networking's most common arithmetic error; always divide by 8 converting line rate to file download rate.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: «الواي فاي متصل إذن الإنترنت يعمل»",
          en: "Mistake: 'Wi-Fi connected means internet works'",
        },
        body: {
          ar: "الاتصال بنقطة الوصول طبقة، والوصول إلى البوابة طبقة، وDNS طبقة، والخادم البعيد طبقة؛ قد تنجح الأولى وتفشل الباقيات.",
          en: "Joining the access point is one layer, reaching the gateway another, DNS another, the remote server another; the first can succeed while the rest fail.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين المبدّل والموجّه",
          en: "Mistake: confusing switch and router",
        },
        body: {
          ar: "المبدّل يسلّم بعناوين MAC داخل LAN، والموجّه يختار الطريق بعناوين IP بين الشبكات؛ استبدال أحدهما بالآخر يكسر التصميم.",
          en: "A switch delivers by MAC inside a LAN; a router routes by IP between networks; swapping one for the other breaks the design.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اعتبار شبكتك المحلية آمنة تلقائيًا",
          en: "Mistake: assuming your LAN is automatically safe",
        },
        body: {
          ar: "كل جهاز على LAN يرى حركة البث ويستطيع مخاطبة أجهزتك؛ كلمة سر Wi-Fi قوية وتحديث الموجّه وتقسيم الضيوف أساسيات لا كماليات.",
          en: "Every LAN device sees broadcasts and can address your devices; a strong Wi-Fi password, router updates, and a guest network are basics, not luxuries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة شبكتك الحالية",
          en: "Exercise: map your current network",
        },
        prompt: {
          ar: "بأوامر الطرفية، اجمع عنوان IP لجهازك وقناعه وبوابته الافتراضية وخادم DNS، وارسم الطريق من جهازك إلى الإنترنت مع تسمية كل جهاز وسيط.",
          en: "With terminal commands, collect your device's IP address, mask, default gateway, and DNS server, and draw the path from your device to the internet naming each intermediary.",
        },
        requirements: {
          ar: [
            "أوامر حقيقية من نظامك لا أرقام من الدرس.",
            "تحديد أي الأرقام داخل LAN وأيها خارجها.",
          ],
          en: [
            "Real commands from your system, not numbers from the lesson.",
            "Identify which numbers are inside the LAN and which outside.",
          ],
        },
        hint: {
          ar: "ip addr وip route وcat /etc/resolv.conf على لينكس؛ ipconfig /all على ويندوز.",
          en: "ip addr, ip route, cat /etc/resolv.conf on Linux; ipconfig /all on Windows.",
        },
        solution: {
          language: "bash",
          code: "ip -brief addr        # عنواني لكل واجهة\nip route show default # بوابتي (موجه)\nresolvectl status     # خوادم DNS (systemd) أو cat /etc/resolv.conf\nping -c 3 192.168.1.1 # replace with YOUR gateway: inside-LAN test",
          explanation: {
            ar: "أربعة أسئلة تشخيصية تجيبها الأوامر: عنواني، بوابتي، مترجم الأسماء، وهل البوابة حية.",
            en: "Four diagnostic questions answered: my address, my gateway, my name resolver, and whether the gateway is alive.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حساب زمن تنزيل واقعي",
          en: "Exercise: realistic download-time math",
        },
        prompt: {
          ar: "ملف 2.4 جيجابايت على خط 50 ميجابت/ثانية: احسب زمن النقل النظري، ثم أضف أثر 15 جولة تأخير بزمن جولة 90ms قبل بدء النقل.",
          en: "A 2.4 GB file on a 50 Mbps line: compute theoretical transfer time, then add the effect of 15 round trips at 90 ms RTT before transfer starts.",
        },
        requirements: {
          ar: ["تحويل صريح بين البايت والبت.", "فصل زمن الإعداد عن زمن النقل."],
          en: [
            "Explicit byte-to-bit conversion.",
            "Separate setup time from transfer time.",
          ],
        },
        hint: {
          ar: "الجيجابايت ×8 = جيجابت؛ والجولات × زمن الجولة = انتظار الإعداد.",
          en: "Gigabytes ×8 = gigabits; round trips × RTT = setup wait.",
        },
        solution: {
          language: "python",
          code: "file_gb, mbps = 2.4, 50\ntransfer_s = file_gb * 8 * 1000 / mbps\nsetup_s = 15 * 0.090\nprint(f'Transfer: {transfer_s:.0f} s ({transfer_s/60:.1f} min)')\nprint(f'Setup wait: {setup_s:.2f} s')",
          explanation: {
            ar: "384 ثانية نقلًا و1.35 ثانية إعدادًا: عرض النطاق يحكم الملفات الكبيرة، والتأخير يحكم الصفحات.",
            en: "384 s transfer and 1.35 s setup: bandwidth rules big files, latency rules pages.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشبكة سلسلة قرارات: تطبيق، حزم، مبدّل بعناوين MAC، موجّه بعناوين IP، وDNS للأسماء.",
      "تبديل الحزم يشارك الروابط ولا يحتكرها؛ وثمنه إعادة ترتيب وطلب عند الفقدان.",
      "LAN ملكك ومسؤوليتك، وخارج البوابة مسؤولية غيرك — أول حد يفحصه المهندس.",
      "عرض النطاق والتأخير والاهتزاز والفقدان أربعة أرقام مختلفة لا يغني واحدها عن الباقي.",
      "عناوين IP للنهاية، وعناوين MAC للقفزة التالية فقط.",
    ],
    takeawaysEn: [
      "A network is a chain of decisions: app, packets, switch by MAC, router by IP, DNS for names.",
      "Packet switching shares links instead of monopolizing them; its price is reordering and retransmission.",
      "The LAN is yours; beyond the gateway is someone else's—the first boundary an engineer checks.",
      "Bandwidth, latency, jitter, and loss are four different numbers; none replaces another.",
      "IP addresses are for the endpoint; MAC addresses only for the next hop.",
    ],
    glossary: [
      {
        term: "Packet",
        definition: {
          ar: "وحدة بيانات مستقلة تحمل عنواني مصدر ووجهة وتسافر عبر الشبكة.",
          en: "An independent data unit carrying source and destination addresses across the network.",
        },
      },
      {
        term: "LAN / WAN",
        definition: {
          ar: "شبكة محلية داخل مبنى، وشبكة واسعة بين المدن والقارات.",
          en: "A local network inside a building, and a wide network between cities and continents.",
        },
      },
      {
        term: "Gateway",
        definition: {
          ar: "الموجّه الذي يسلّم جهازك الحزمَ المتجهة خارج شبكتك المحلية.",
          en: "The router your device hands packets bound outside your LAN.",
        },
      },
      {
        term: "Bandwidth",
        definition: {
          ar: "أقصى معدل مرور بالبت في الثانية على رابط.",
          en: "Maximum throughput rate in bits per second on a link.",
        },
      },
      {
        term: "Latency",
        definition: {
          ar: "زمن رحلة الحزمة ذهابًا وعودة، يقاس بالميلي ثانية.",
          en: "A packet's round-trip time, measured in milliseconds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: اقرأ هوية شبكتك\nip -brief addr\nip route show default\nping -c 3 1.1.1.1        # وصول رقمي (بلا DNS معني)\nping -c 3 example.com    # نفس اختبار + حل DNS\n# If the first works and the second fails: your problem is DNS.",
    quiz: [
      {
        questionAr:
          "جهازك متصل بـWi-Fi بنجاح لكن لا موقع يفتح، وping إلى 1.1.1.1 ينجح بينما ping إلى example.com يفشل. أين العطل الأرجح؟",
        questionEn:
          "Your device joined Wi-Fi but no site opens; ping to 1.1.1.1 succeeds while ping to example.com fails. Most likely fault?",
        optionsAr: [
          "ترجمة الأسماء DNS، لأن الوصول الرقمي يعمل",
          "كابل الشبكة مقطوع",
          "عرض النطاق صفر",
          "المبدّل يرفض عنوان MAC",
        ],
        optionsEn: [
          "DNS name resolution, because digital access works",
          "The network cable is cut",
          "Bandwidth is zero",
          "The switch rejects the MAC address",
        ],
        answer: 0,
        explanationAr: "نجاح العنوان الرقمي وفشل الاسم يعزل العطل في طبقة DNS.",
        explanationEn:
          "Numeric success with name failure isolates the fault to DNS.",
      },
      {
        questionAr:
          "لماذا تُقسَّم البيانات إلى حزم بدل حجز خط كامل كما في الهاتف القديم؟",
        questionEn:
          "Why split data into packets instead of reserving a full line like old telephony?",
        optionsAr: [
          "لأن الحزم أسرع من الضوء",
          "للمشاركة الكفؤة للروابط بين ملايين المستخدمين دون احتكار",
          "لمنع أي فقدان نهائيًا",
          "لأن الكابلات لا تحمل إلا حزمًا",
        ],
        optionsEn: [
          "Because packets are faster than light",
          "To share links efficiently among millions of users without monopolizing",
          "To prevent any loss entirely",
          "Because cables carry only packets",
        ],
        answer: 1,
        explanationAr:
          "تبديل الحزم يشارك الرابط؛ وثمنه احتمال الفقدان وإعادة الترتيب.",
        explanationEn:
          "Packet switching shares the link; its price is possible loss and reordering.",
      },
      {
        questionAr:
          "اتصالان: الأول 100Mbps بتأخير 150ms، والثاني 20Mbps بتأخير 10ms. أيهما يبدو أسرع في تصفح صفحات كثيرة الجولات؟",
        questionEn:
          "Two links: 100 Mbps at 150 ms latency vs 20 Mbps at 10 ms. Which feels faster browsing many-round-trip pages?",
        optionsAr: [
          "الأول دائمًا لأن رقمه أكبر",
          "متساويان تمامًا",
          "الثاني، لأن انتظار الجولات يهيمن على زمن الصفحة",
          "لا يمكن الحكم أبدًا",
        ],
        optionsEn: [
          "The first always, its number is bigger",
          "Exactly equal",
          "The second, because round-trip waits dominate page time",
          "Impossible to judge ever",
        ],
        answer: 2,
        explanationAr:
          "عشرات الجولات × 150ms انتظار قبل المحتوى، رغم عرض النطاق الأكبر.",
        explanationEn:
          "Dozens of round trips × 150 ms of waiting before content, despite bigger bandwidth.",
      },
      {
        questionAr: "في رحلة حزمة عبر خمسة موجّهات، ما الذي يتغير في كل قفزة؟",
        questionEn:
          "On a packet's journey through five routers, what changes at each hop?",
        optionsAr: [
          "عنوان IP للوجهة النهائية",
          "محتوى البيانات نفسه",
          "رقم منفذ التطبيق",
          "عناوين MAC للإطار، بينما تبقى عناوين IP للنهايتين",
        ],
        optionsEn: [
          "The final destination IP",
          "The data content itself",
          "The application port number",
          "The frame's MAC addresses, while endpoint IPs stay",
        ],
        answer: 3,
        explanationAr:
          "MAC عنوان تسليم محلي يُعاد كتابته كل قفزة؛ IP عنوان النهاية.",
        explanationEn:
          "MAC is a local-delivery address rewritten each hop; IP is the endpoint address.",
      },
    ],
  },
  {
    slug: "osi-tcp-ip-layers",
    titleAr: "نموذجا OSI وTCP/IP: الطبقات والتغليف وفك التغليف",
    titleEn: "OSI and TCP/IP models: layers, encapsulation, and decapsulation",
    summaryAr:
      "الطبقات هي أداة التفكير المركزية في الشبكات كلها: نموذج OSI بسبع طبقات مرجع تعليمي وتشخيصي، ونموذج TCP/IP بأربع طبقات هو ما يعمل فعلًا على الإنترنت. كل طبقة تقدّم خدمة لما فوقها وتثق بما تحتها، وكل طبقة تضيف ترويستها (Header) حول بيانات ما فوقها في عملية التغليف (Encapsulation): بيانات التطبيق داخل مقطع TCP داخل حزمة IP داخل إطار Ethernet داخل إشارة على السلك. بهذا الفصل يستطيع Wi-Fi أن يحل محل الكابل دون أن يدري المتصفح، ويستطيع المهندس أن يعزل أي عطل في طبقة واحدة بدل تخمين الشبكة كلها.",
    summaryEn:
      "Layers are the central thinking tool of all networking: the seven-layer OSI model is the teaching and diagnostic reference, and the four-layer TCP/IP model is what actually runs the internet. Each layer serves the one above and trusts the one below, wrapping the upper layer's data in its own header—encapsulation: application data inside a TCP segment inside an IP packet inside an Ethernet frame inside a signal on the wire. This separation lets Wi-Fi replace cable without the browser noticing, and lets an engineer isolate any fault to one layer instead of guessing at the whole network.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc1122",
    prerequisitesAr: [
      "الدرس السابق: رحلة الحزمة وأدوار المبدّل والموجّه والبوابة.",
      "فكرة «واجهة» بين مكوّنين: كل طبقة تتعامل مع جارتيها فقط.",
      "لا حفظ أعمى: سنربط كل طبقة بجهاز وبروتوكول وعطل حقيقي.",
    ],
    prerequisitesEn: [
      "Previous lesson: the packet journey and switch/router/gateway roles.",
      "The interface idea: each layer talks only to its neighbors.",
      "No blind memorization: each layer ties to a device, a protocol, and a real fault.",
    ],
    objectivesAr: [
      "رسم طبقات OSI السبع وTCP/IP الأربع ومقابلة كل طبقة ببروتوكولاتها وأجهزتها.",
      "شرح التغليف وفك التغليف ووحدات البيانات: بيانات، مقطع، حزمة، إطار، بتات.",
      "استخدام الطبقات منهج تشخيص: من الأسفل إلى الأعلى عند أي عطل.",
      "التمييز بين ما يراه المبدّل (طبقة 2) والموجّه (طبقة 3) والجدار الناري والتطبيق.",
      "تفسير لماذا تستطيع طبقة أن تتغير (Wi-Fi بدل كابل، IPv6 بدل IPv4) دون كسر ما فوقها.",
    ],
    objectivesEn: [
      "Draw OSI's seven and TCP/IP's four layers, matching each to its protocols and devices.",
      "Explain encapsulation/decapsulation and data units: data, segment, packet, frame, bits.",
      "Use layers as a diagnostic method: bottom-up for any fault.",
      "Distinguish what a switch (L2), router (L3), firewall, and application each see.",
      "Explain why a layer can change (Wi-Fi for cable, IPv6 for IPv4) without breaking what is above.",
    ],
    explanationAr: [
      "نموذج OSI (Open Systems Interconnection) سبع طبقات من الأسفل: الفيزيائية (1) إشارات وكابلات، ربط البيانات (2) إطارات وعناوين MAC ومبدّلات، الشبكة (3) حزم IP وموجّهات، النقل (4) مقاطع TCP/UDP ومنافذ، الجلسة (5) إدارة الحوار، العرض (6) الترميز والتشفير، التطبيق (7) HTTP وDNS والبريد. في الواقع العملي تندمج 5 و6 و7 غالبًا في التطبيق نفسه، ولهذا نموذج TCP/IP أربع طبقات: وصول الشبكة (1+2)، الإنترنت (3)، النقل (4)، التطبيق (5+6+7). المهندسون يتحدثون بلغة OSI — «عطل طبقة 2»، «جهاز طبقة 3» — وينفّذون TCP/IP.",
      "التغليف هو آلية الطبقات: متصفحك ينتج طلب HTTP (بيانات)، فيضيف TCP ترويسة بمنفذي المصدر والوجهة وأرقام تسلسل فيصبح مقطعًا (Segment)، فيضيف IP ترويسة بعنواني المصدر والوجهة فيصبح حزمة (Packet)، فيضيف Ethernet ترويسة بعناوين MAC وذيل فحص فيصبح إطارًا (Frame)، ثم يتحول إلى بتات على الوسيط. عند الوصول ينعكس كل شيء: كل طبقة تقرأ ترويستها وتسلّم الحمولة لما فوقها. ترويسة كل طبقة رسالة من الطبقة نفسها في الجهاز المقابل — TCP في جهازك يخاطب TCP في الخادم، وIP يخاطب IP، وMAC يخاطب القفزة التالية فقط.",
      "قيمة الفصل عملية لا نظرية: لأن التطبيق لا يعرف ما تحته، يعمل المتصفح نفسه فوق Wi-Fi أو كابل أو 5G أو قمر صناعي. ولأن IP لا يعرف ما فوقه، تحمل الحزمة نفسها ويبًا وبريدًا ومكالمات. ولأن كل طبقة حدود مسؤولية، يصبح التشخيص منهجًا: هل الرابط الفيزيائي حي؟ هل الإطارات تصل البوابة؟ هل الحزم تعبر؟ هل المنفذ يستجيب؟ هل التطبيق يرد؟ سؤال واحد لكل طبقة، من الأسفل إلى الأعلى، بدل إعادة تشغيل كل شيء عشوائيًا.",
      "الأجهزة تُسمّى بطبقتها لأنها تقرر بمعلومات تلك الطبقة: المبدّل جهاز طبقة 2 يقرأ MAC ولا يفهم IP، والموجّه طبقة 3 يقرأ IP، والجدار الناري الحديث يفحص حتى طبقة التطبيق، وموازن الأحمال قد يقرر بعنوان URL نفسه. وحين تسمع «مبدّل طبقة 3» فهو جهاز يبدّل ويراوح (يوجّه) معًا. فهم الطبقة التي يعمل عندها أي جهاز يخبرك فورًا بما يستطيع رؤيته وما يستحيل عليه.",
    ],
    explanationEn: [
      "The OSI model has seven layers bottom-up: physical (1) signals and cables, data link (2) frames, MAC addresses and switches, network (3) IP packets and routers, transport (4) TCP/UDP segments and ports, session (5) dialog management, presentation (6) encoding and encryption, application (7) HTTP, DNS, mail. In practice 5–7 usually merge into the application, so TCP/IP has four layers: network access (1+2), internet (3), transport (4), application (5+6+7). Engineers speak OSI—'layer-2 fault', 'layer-3 device'—and implement TCP/IP.",
      "Encapsulation is the layers' mechanism: your browser produces an HTTP request (data); TCP adds a header with source/destination ports and sequence numbers making a segment; IP adds source/destination addresses making a packet; Ethernet adds MAC addresses and a check trailer making a frame; then it becomes bits on the medium. On arrival everything reverses: each layer reads its header and hands the payload upward. Each header is a message from the same layer on the peer—your TCP talks to the server's TCP, IP to IP, MAC only to the next hop.",
      "Separation's value is practical, not theoretical: because the application does not know what is beneath, the same browser runs over Wi-Fi, cable, 5G, or satellite. Because IP does not know what is above, the same packet carries web, mail, and calls. And because each layer is a responsibility boundary, diagnosis becomes method: is the physical link alive? Do frames reach the gateway? Do packets cross? Does the port answer? Does the application respond? One question per layer, bottom-up, instead of randomly rebooting everything.",
      "Devices are named by layer because they decide using that layer's information: a switch is layer 2, reading MAC and not understanding IP; a router is layer 3, reading IP; a modern firewall inspects up to the application layer; a load balancer may decide by URL itself. A 'layer-3 switch' both switches and routes. Knowing a device's layer instantly tells you what it can see and what is impossible for it.",
    ],
    sections: [
      {
        title: { ar: "خريطة الطبقات كاملة", en: "The complete layer map" },
        paragraphs: {
          ar: [
            "احفظ الجدول بمنطقه لا بحروفه: كل طبقة تجيب سؤالًا مختلفًا. كيف تتحول البتات إلى إشارة؟ (1) كيف أسلّم داخل الحي؟ (2) كيف أختار الطريق بين المدن؟ (3) كيف أضمن وصول الحديث كاملًا ومرتبًا إلى التطبيق الصحيح؟ (4) ماذا يقول التطبيق نفسه؟ (7) وحين يختلط عليك بروتوكول اسأل: أي سؤال يجيب؟ فتقع طبقته فورًا.",
            "لاحظ أن TLS يجلس عمليًا بين النقل والتطبيق — يشفر بيانات التطبيق قبل أن يراها TCP — ولهذا يوصف أحيانًا بطبقة عرض (6). وأن DNS تطبيق (7) رغم أنه بنية تحتية، لأنه حديث عميل وخادم بطلبات وردود كأي تطبيق.",
          ],
          en: [
            "Memorize the table by logic, not letters: each layer answers a different question. How do bits become signal? (1) How do I deliver within the neighborhood? (2) How do I choose roads between cities? (3) How do I guarantee the conversation arrives complete, ordered, to the right application? (4) What does the application itself say? (7) When a protocol confuses you, ask which question it answers and its layer falls out.",
            "Note TLS sits practically between transport and application—encrypting application data before TCP sees it—hence sometimes called presentation (6). And DNS is application (7) despite being infrastructure, because it is client-server requests and replies like any application.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# انظر طبقات في عمل على آلتك\nip link show        # L2: واجهات + عناوين MAC\nip addr show        # L3: عناوين IP\nss -tuln            # L4: منافذ TCP/UDP مستمعة\ncurl -I https://example.com   # L7: HTTP over TLS over TCP",
          explanation: {
            ar: "أربعة أوامر، أربع طبقات: رابط، عنوان، منافذ، تطبيق.",
            en: "Four commands, four layers: link, address, ports, application.",
          },
          expectedOutput:
            "2: wlan0: <BROADCAST,MULTICAST,UP> mtu 1500\n    link/ether 3c:22:fb:8a:10:4d\nHTTP/2 200",
        },
        table: {
          title: {
            ar: "الطبقات: بروتوكول وجهاز ووحدة بيانات",
            en: "Layers: protocol, device, data unit",
          },
          headers: {
            ar: ["الطبقة", "بروتوكولات", "وحدة البيانات"],
            en: ["Layer", "Protocols", "Data unit"],
          },
          rows: [
            {
              cellsAr: ["7 التطبيق", "HTTP, DNS, SMTP", "بيانات Data"],
              cellsEn: ["7 Application", "HTTP, DNS, SMTP", "Data"],
            },
            {
              cellsAr: ["4 النقل", "TCP, UDP", "مقطع Segment"],
              cellsEn: ["4 Transport", "TCP, UDP", "Segment"],
            },
            {
              cellsAr: ["3 الشبكة", "IP, ICMP", "حزمة Packet"],
              cellsEn: ["3 Network", "IP, ICMP", "Packet"],
            },
            {
              cellsAr: ["2 ربط البيانات", "Ethernet, Wi-Fi, ARP", "إطار Frame"],
              cellsEn: ["2 Data link", "Ethernet, Wi-Fi, ARP", "Frame"],
            },
            {
              cellsAr: ["1 الفيزيائية", "كابل، ألياف، راديو", "بتات Bits"],
              cellsEn: ["1 Physical", "Cable, fiber, radio", "Bits"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ARP جسر بين طبقتين",
            en: "Note: ARP bridges two layers",
          },
          body: {
            ar: "ARP يترجم عنوان IP (طبقة 3) إلى MAC (طبقة 2) داخل الشبكة المحلية؛ لهذا يوصف بأنه بين الطبقتين — درسه التالي.",
            en: "ARP translates an IP address (L3) to a MAC (L2) inside the LAN; hence it sits between layers—next lesson.",
          },
        },
      },
      {
        title: {
          ar: "التغليف: ظرف داخل ظرف داخل ظرف",
          en: "Encapsulation: envelope inside envelope",
        },
        paragraphs: {
          ar: [
            "تخيّل رسالة داخل ظرف بريدي داخل صندوق شحن: الرسالة بيانات التطبيق، وظرف البريد ترويسة TCP بمنفذ الوجهة (أي تطبيق؟)، وملصق الصندوق ترويسة IP بعنوان المدينة (أي جهاز؟)، وملصق شركة الشحن المحلية إطار Ethernet بعنوان التسليم التالي (أي قفزة؟). كل وسيط يقرأ ملصقه فقط ويعيد تغليف الصندوق بملصق جديد للقفزة التالية، ولا يفتح الرسالة أبدًا.",
            "الأحجام تتراكم: طلب HTTP صغير من 200 بايت يكتسب ترويسة TCP نحو 20 بايت وIP نحو 20 وEthernet نحو 18، فتدفع ضريبة تغليف ثابتة على كل حزمة. لهذا تجميع البيانات في حزم أكبر أكفأ، ولهذا حد MTU (غالبًا 1500 بايت) مهم: حزمة أكبر منه تُجزَّأ أو تُرفض — عطل كلاسيكي ستقابله في التشخيص.",
          ],
          en: [
            "Imagine a letter inside a mail envelope inside a shipping box: the letter is application data, the envelope is the TCP header with destination port (which application?), the box label is the IP header with the city address (which device?), and the local courier sticker is the Ethernet frame with the next delivery address (which hop?). Each intermediary reads only its sticker and re-wraps the box with a new sticker for the next hop, never opening the letter.",
            "Sizes accumulate: a small 200-byte HTTP request gains ~20 bytes TCP header, ~20 IP, ~18 Ethernet—a fixed encapsulation tax per packet. Hence bigger packets are more efficient, and the MTU limit (usually 1500 bytes) matters: a larger packet is fragmented or dropped—a classic fault you will meet in diagnostics.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# عبء تغليف لطلب صغير\npayload = 200          # بايتات طلب HTTP\ntcp, ip, eth = 20, 20, 18\nframe = payload + tcp + ip + eth\nprint(f'Frame on wire: {frame} bytes')\nprint(f'Overhead: {(frame-payload)/frame:.0%}')\n# حمولة 1400 بايت تستهلك نفس ترويسات أفضل بكثير\nbig = 1400 + tcp + ip + eth\nprint(f'Big frame overhead: {(big-1400)/big:.0%}')",
          explanation: {
            ar: "ضريبة الترويسات ثابتة؛ الحزم الأكبر توزّعها على بيانات أكثر.",
            en: "Header tax is fixed; larger packets spread it over more data.",
          },
          expectedOutput:
            "Frame on wire: 258 bytes\nOverhead: 22%\nBig frame overhead: 4%",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ الحزمة من الخارج إلى الداخل",
            en: "Tip: read a packet outside-in",
          },
          body: {
            ar: "في Wireshark لاحقًا ستقرأ الإطار ثم الحزمة ثم المقطع ثم التطبيق — ترتيب فك التغليف نفسه.",
            en: "In Wireshark later you will read frame, then packet, then segment, then application—the decapsulation order itself.",
          },
        },
      },
      {
        title: {
          ar: "التشخيص بالطبقات: من الأسفل إلى الأعلى",
          en: "Layered diagnosis: bottom-up",
        },
        paragraphs: {
          ar: [
            "عطل «الموقع لا يفتح» له خمسة مواضع محتملة على الأقل، والطبقات ترتب فحصها: رابط فيزيائي؟ (كابل/إشارة Wi-Fi) ثم إطارات إلى البوابة؟ (ping البوابة) ثم حزم إلى الخارج؟ (ping عنوان رقمي) ثم منفذ؟ (اتصال TCP) ثم اسم؟ (DNS) ثم تطبيق؟ (HTTP يرد بخطأ خادم). كل اختبار ناجح يبرّئ طبقة كاملة وما تحتها، فلا تعود إليها.",
            "الخطأ المهني الأشهر هو القفز إلى الأعلى: إعادة تثبيت المتصفح بينما الكابل مفصول، أو لوم الخادم بينما DNS ميت. المنهج الطبقي ليس بطئًا؛ إنه أسرع طريق لأنه يمنع التخمين المتكرر. ستطبقه بأدوات حقيقية في درسي التشخيص وWireshark.",
          ],
          en: [
            "'The site won't open' has at least five possible locations, and layers order the checks: physical link? (cable/Wi-Fi signal), frames to gateway? (ping the gateway), packets outside? (ping a numeric address), port? (TCP connect), name? (DNS), application? (HTTP returns a server error). Each passing test clears a whole layer and everything below it—never revisit it.",
            "The most common professional error is jumping to the top: reinstalling the browser while the cable is unplugged, or blaming the server while DNS is dead. The layered method is not slow; it is the fastest path because it prevents repeated guessing. You will apply it with real tools in the diagnostics and Wireshark lessons.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تشخيص من أسفل لأعلى في أربعة أوامر\nip link show wlan0 | grep -o 'state [A-Z]*'  # رابط L1/L2 يعمل؟\nping -c 2 192.168.1.1     # L3 لبوابة (IP موجهك)\nping -c 2 1.1.1.1         # L3 لإنترنت، رقمي\ncurl -I https://example.com  # L4+L7: TCP+TLS+HTTP together",
          explanation: {
            ar: "كل أمر يبرّئ طبقة؛ أول فشل هو موضع العطل.",
            en: "Each command clears a layer; the first failure is the fault's location.",
          },
          expectedOutput:
            "state UP\n2 packets transmitted, 2 received\n2 packets transmitted, 2 received\nHTTP/2 200",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نجاح ping لا يعني سلامة التطبيق",
            en: "Warning: ping success is not application health",
          },
          body: {
            ar: "ping يختبر ICMP في طبقة الشبكة؛ قد ينجح بينما منفذ التطبيق مغلق أو الخادم يرد 500.",
            en: "Ping tests ICMP at the network layer; it can succeed while the application port is closed or the server returns 500.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حفظ الطبقات دون ربطها بعطل",
          en: "Mistake: memorizing layers without faults",
        },
        body: {
          ar: "طبقة لا تستطيع تسمية عطلها وجهازها وبروتوكولها لم تُفهم بعد؛ اربط كل طبقة بثلاثتها.",
          en: "A layer whose fault, device, and protocol you cannot name is not yet understood; bind each layer to its three.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن المبدّل يفهم IP",
          en: "Mistake: thinking a switch understands IP",
        },
        body: {
          ar: "المبدّل الأساسي يقرأ MAC فقط؛ قرارات IP للموجّه، وخلطهما يفسد فهم كل عطل لاحق.",
          en: "A basic switch reads only MAC; IP decisions belong to the router, and mixing them corrupts every later fault analysis.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ظن التشفير يخفي كل شيء",
          en: "Mistake: thinking encryption hides everything",
        },
        body: {
          ar: "TLS يشفر بيانات التطبيق، لكن عناوين IP والمنافذ وأحجام الحزم وتوقيتها تبقى مرئية للوسطاء.",
          en: "TLS encrypts application data, but IP addresses, ports, packet sizes, and timing remain visible to intermediaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف البروتوكولات والأعطال",
          en: "Exercise: classify protocols and faults",
        },
        prompt: {
          ar: "صنّف في طبقات OSI: كابل مقطوع، عنوان MAC مكرر، بوابة خاطئة، منفذ مغلق، شهادة TLS منتهية، رد HTTP 500 — مع تبرير كل تصنيف بسؤال الطبقة.",
          en: "Classify into OSI layers: cut cable, duplicate MAC, wrong gateway, closed port, expired TLS certificate, HTTP 500 reply—justifying each by the layer's question.",
        },
        requirements: {
          ar: [
            "طبقة واحدة لكل عطل مع التبرير.",
            "ترتيب الفحص من الأسفل إلى الأعلى.",
          ],
          en: [
            "One layer per fault with justification.",
            "Order checks bottom-up.",
          ],
        },
        hint: {
          ar: "اسأل عن كل عطل: أي سؤال طبقة يجيب عنه؟",
          en: "Ask of each fault: which layer's question does it answer?",
        },
        solution: {
          language: "bash",
          code: "# مفتاح إجابة (ترتيب فحص من أسفل لأعلى):\n# L1 physical : cut cable            -> ip link / cable test\n# L2 link     : duplicate MAC        -> arp / switch table\n# L3 network  : wrong gateway        -> ip route\n# L4 transport: closed port          -> ss / curl connect error\n# L6 present. : expired TLS cert     -> openssl s_client\n# L7 applic.  : HTTP 500             -> server logs",
          explanation: {
            ar: "كل عطل في طبقة واحدة، ولكل طبقة أداة فحصها.",
            en: "Each fault in one layer, each layer with its checking tool.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب ضريبة التغليف",
          en: "Exercise: compute the encapsulation tax",
        },
        prompt: {
          ar: "تطبيق يرسل رسائل صغيرة من 40 بايت بمعدل 1000 رسالة/ثانية عبر TCP/IP/Ethernet. احسب معدل البايتات على السلك ونسبة الضريبة، وقارن بتجميع 10 رسائل في حزمة واحدة.",
          en: "An app sends 40-byte messages at 1000/s over TCP/IP/Ethernet. Compute wire byte rate and overhead share, and compare with batching 10 messages per packet.",
        },
        requirements: {
          ar: [
            "ترويسات 20+20+18 بايت لكل حزمة.",
            "مقارنة عددية قبل التجميع وبعده.",
          ],
          en: [
            "Headers of 20+20+18 bytes per packet.",
            "Numeric comparison before and after batching.",
          ],
        },
        hint: {
          ar: "كل رسالة منفردة تدفع 58 بايت ترويسات؛ المجمعة تدفعها مرة لكل 400 بايت.",
          en: "Each lone message pays 58 header bytes; batched pays once per 400 bytes.",
        },
        solution: {
          language: "python",
          code: "msg, rate, hdr = 40, 1000, 58\nwire = (msg + hdr) * rate\nprint(f'Unbatched: {wire} B/s, overhead {hdr/(msg+hdr):.0%}')\nwire2 = (msg * 10 + hdr) * (rate // 10)\nprint(f'Batched x10: {wire2} B/s, overhead {hdr/(msg*10+hdr):.0%}')",
          explanation: {
            ar: "98000 بايت/ثانية بضريبة 59%، مقابل 45800 بضريبة 13% — التجميع يوفّر أكثر من النصف.",
            en: "98,000 B/s at 59% overhead vs 45,800 at 13%—batching saves over half.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OSI سبع طبقات لغة تشخيص، وTCP/IP أربع طبقات واقع الإنترنت.",
      "التغليف: بيانات داخل مقطع داخل حزمة داخل إطار داخل بتات، والعكس عند الوصول.",
      "كل ترويسة رسالة بين الطبقة نفسها في الطرفين؛ MAC للقفزة التالية فقط.",
      "التشخيص من الأسفل إلى الأعلى: كل نجاح يبرّئ طبقة كاملة.",
      "الجهاز يُسمّى بطبقته: ما يقرأه هو ما يستطيع القرار به.",
    ],
    takeawaysEn: [
      "OSI's seven layers are the diagnostic language; TCP/IP's four are the internet's reality.",
      "Encapsulation: data in segment in packet in frame in bits, reversed on arrival.",
      "Each header is a message between the same layer at both ends; MAC is next-hop only.",
      "Diagnose bottom-up: each success clears a whole layer.",
      "A device is named by its layer: what it reads is what it can decide on.",
    ],
    glossary: [
      {
        term: "Encapsulation",
        definition: {
          ar: "تغليف كل طبقة بياناتِ ما فوقها بترويستها الخاصة.",
          en: "Each layer wrapping the upper layer's data in its own header.",
        },
      },
      {
        term: "Header",
        definition: {
          ar: "بيانات تحكم تسبق الحمولة: عناوين ومنافذ وأرقام تسلسل.",
          en: "Control data before the payload: addresses, ports, sequence numbers.",
        },
      },
      {
        term: "Segment / Packet / Frame",
        definition: {
          ar: "وحدات بيانات طبقات النقل والشبكة وربط البيانات على الترتيب.",
          en: "Data units of transport, network, and data-link layers respectively.",
        },
      },
      {
        term: "MTU",
        definition: {
          ar: "أكبر حجم حزمة يحمله الرابط دون تجزئة، غالبًا 1500 بايت.",
          en: "Largest packet a link carries without fragmentation, usually 1500 bytes.",
        },
      },
      {
        term: "Payload",
        definition: {
          ar: "الحمولة: بيانات الطبقة الأعلى داخل وحدة الطبقة الحالية.",
          en: "The upper layer's data carried inside the current layer's unit.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: طبقات على آلتك\nip link show        # عناوين MAC L2\nip addr show        # عناوين IP L3\nss -tuln            # منافذ مستمعة L4\ncurl -I https://example.com   # L7 application reply",
    quiz: [
      {
        questionAr:
          "مبدّل أساسي يستقبل إطارًا موجهًا لعنوان MAC غير موجود في جدوله. ماذا يفعل؟",
        questionEn:
          "A basic switch receives a frame for a MAC not in its table. What does it do?",
        optionsAr: [
          "يبثه إلى كل المنافذ عدا منفذ الوصول (Flooding)",
          "يرميه فورًا",
          "يرسله إلى البوابة الافتراضية",
          "يسأل خادم DNS",
        ],
        optionsEn: [
          "Floods it to all ports except the arrival port",
          "Drops it immediately",
          "Sends it to the default gateway",
          "Asks the DNS server",
        ],
        answer: 0,
        explanationAr:
          "الفيضان سلوك طبقة 2 القياسي عند غياب العنوان، حتى يتعلم المبدّل موضعه من الرد.",
        explanationEn:
          "Flooding is standard L2 behavior for unknown addresses until the switch learns from the reply.",
      },
      {
        questionAr: "أي وصف يطابق التغليف الصحيح لطلب HTTP؟",
        questionEn: "Which describes correct encapsulation of an HTTP request?",
        optionsAr: [
          "إطار داخل حزمة داخل مقطع داخل بيانات",
          "بيانات داخل مقطع TCP داخل حزمة IP داخل إطار Ethernet",
          "حزمة IP داخل بيانات HTTP داخل إطار",
          "مقطع TCP يحمل إطار Ethernet كحمولة",
        ],
        optionsEn: [
          "Frame inside packet inside segment inside data",
          "Data inside TCP segment inside IP packet inside Ethernet frame",
          "IP packet inside HTTP data inside frame",
          "TCP segment carrying an Ethernet frame as payload",
        ],
        answer: 1,
        explanationAr: "من الأعلى إلى الأسفل: تطبيق، نقل، شبكة، ربط بيانات.",
        explanationEn: "Top-down: application, transport, network, data link.",
      },
      {
        questionAr:
          "ping إلى البوابة ينجح، وping إلى 1.1.1.1 يفشل، وDNS لا يترجم. أين تبدأ التشخيص؟",
        questionEn:
          "Ping to gateway succeeds, ping to 1.1.1.1 fails, DNS does not resolve. Where do you start?",
        optionsAr: [
          "إعادة تثبيت المتصفح",
          "شهادة TLS",
          "طبقة الشبكة خارج LAN: البوابة أو مزود الخدمة، قبل DNS",
          "كابل الجهاز لأنه السبب دائمًا",
        ],
        optionsEn: [
          "Reinstall the browser",
          "The TLS certificate",
          "Network layer beyond the LAN: gateway or ISP, before DNS",
          "The device cable, always the cause",
        ],
        answer: 2,
        explanationAr:
          "نجاح البوابة يبرّئ LAN؛ فشل العنوان الرقمي الخارجي يسبق أي حديث عن DNS.",
        explanationEn:
          "Gateway success clears the LAN; numeric external failure precedes any DNS discussion.",
      },
      {
        questionAr: "لماذا يعمل المتصفح نفسه فوق Wi-Fi وكابل و5G دون تغيير؟",
        questionEn:
          "Why does the same browser work over Wi-Fi, cable, and 5G unchanged?",
        optionsAr: [
          "لأن المتصفح يحتوي مشغلات لكل وسيط",
          "لأن Wi-Fi والكابل بروتوكول واحد",
          "لأن الخادم يختار الوسيط",
          "فصل الطبقات: التطبيق يعتمد واجهة IP/TCP لا الوسيط الفيزيائي",
        ],
        optionsEn: [
          "Because the browser contains drivers for every medium",
          "Because Wi-Fi and cable are one protocol",
          "Because the server chooses the medium",
          "Layer separation: the app depends on the IP/TCP interface, not the physical medium",
        ],
        answer: 3,
        explanationAr: "كل طبقة تخفي ما تحتها خلف واجهة ثابتة.",
        explanationEn:
          "Each layer hides what is below behind a stable interface.",
      },
    ],
  },
  {
    slug: "ethernet-mac-arp",
    titleAr: "Ethernet وعناوين MAC وبروتوكول ARP: التسليم داخل الشبكة المحلية",
    titleEn:
      "Ethernet, MAC addresses, and ARP: delivery inside the local network",
    summaryAr:
      "داخل الشبكة المحلية لا توجد موجّهات ولا قرارات طريق؛ يوجد تسليم مباشر بعناوين MAC الفيزيائية عبر مبدّلات تتعلم مواضع الأجهزة من حركة المرور نفسها. Ethernet هو لغة هذا العالم: إطارات بعناوين مصدر ووجهة من 48 بت، وبث عام (Broadcast) يسمعه الجميع، وجدول MAC في المبدّل يربط كل عنوان بمنفذ. وبين عالم IP وعالم MAC يقف ARP: بروتوكول بسيط يسأل بالبث «من يملك هذا العنوان؟» فيرد صاحب العنوان بعنوانه الفيزيائي. بساطة ARP وثقته العمياء هي أيضًا ثغرة انتحال كلاسيكية يجب أن يعرفها كل مهندس أمن.",
    summaryEn:
      "Inside the LAN there are no routers or path decisions; there is direct delivery by physical MAC addresses through switches that learn device locations from the traffic itself. Ethernet is this world's language: frames with 48-bit source and destination addresses, broadcast everyone hears, and a switch MAC table binding each address to a port. Between the IP world and the MAC world stands ARP: a simple protocol broadcasting 'who owns this address?' and the owner replies with its physical address. ARP's simplicity and blind trust are also a classic spoofing hole every security engineer must know.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc826",
    prerequisitesAr: [
      "الدرس السابق: طبقات OSI والتغليف وحدود طبقة ربط البيانات.",
      "فكرة عنوان IP وبوابة افتراضية من الدرس الأول.",
      "تمثيل سداسي عشري (Hexadecimal) بأمثلة بسيطة سنشرحها عند الحاجة.",
    ],
    prerequisitesEn: [
      "Previous lesson: OSI layers, encapsulation, and the data-link boundary.",
      "The IP address and default gateway idea from lesson one.",
      "Hexadecimal notation, explained with simple examples as needed.",
    ],
    objectivesAr: [
      "قراءة عنوان MAC وبنيته: 48 بت، جزء مصنّع OUI وجزء جهاز، وعنوان البث FF:FF:FF:FF:FF:FF.",
      "شرح كيف يتعلم المبدّل جدول MAC وكيف يفيض ويمرر ويرشّح الإطارات.",
      "تتبّع تبادل ARP كاملًا: طلب بث، رد أحادي، وذاكرة مؤقتة Cache بمهلة انتهاء.",
      "التمييز متى يحتاج الجهاز ARP لهدف محلي ومتى يسلّم للبوابة بدلًا منه.",
      "وصف هجوم انتحال ARP (ARP Spoofing) ودفاعاته: تقسيم الشبكة وDAI ومراقبة التغيرات.",
    ],
    objectivesEn: [
      "Read a MAC address and its structure: 48 bits, OUI vendor part and device part, broadcast FF:FF:FF:FF:FF:FF.",
      "Explain how a switch learns its MAC table and floods, forwards, and filters frames.",
      "Trace a full ARP exchange: broadcast request, unicast reply, and a cache with expiry.",
      "Distinguish when a device ARPs for a local target versus handing off to the gateway.",
      "Describe ARP spoofing and its defenses: segmentation, DAI, and change monitoring.",
    ],
    explanationAr: [
      "عنوان MAC هوية بطاقة الشبكة الفيزيائية: 48 بت تُكتب ست مجموعات سداسية عشرية مثل 3C:22:FB:8A:10:4D. أول 24 بت معرّف مصنّع (OUI) تخصصه IEEE — منه تعرف أن البطاقة من شركة كذا — وآخر 24 بت رقم تسلسلي للبطاقة. العنوان يُحرق في العتاد نظريًا لكنه قابل للتغيير برمجيًا، فلا تعامله هوية أمنية أبدًا. وعنوان خاص واحد يسمعه الجميع: FF:FF:FF:FF:FF:FF عنوان البث العام، كل إطار موجه إليه يصل كل جهاز في الشبكة المحلية.",
      "المبدّل يتعلم بلا إعداد: كل إطار يصله يقرأ عنوان مصدره فيسجل «هذا MAC على هذا المنفذ» في جدول MAC مع طابع زمني. عند وصول إطار لوجهة معروفة يمرره لمنفذها فقط (Forwarding)، ولوجهة مجهولة يفيضه لكل المنافذ عدا منفذ الوصول (Flooding)، ولإطار بث يفيضه دائمًا. بهذا تتعلم الشبكة نفسها بنفسها خلال ثوانٍ من أي حركة، وتموت القيود القديمة بعد دقائق خمول فتُنسى الأجهزة الراحلة. المبدّل لا يقرأ IP ولا يفهمه؛ عالمه عناوين MAC ومنافذ فقط.",
      "لكن التطبيقات تتكلم IP، والإطارات تحتاج MAC، فمن يترجم؟ ARP: حين يريد جهازك إرسال حزمة لهدف محلي 192.168.1.50 ولا يعرف MAC الخاص به، يبث طلبًا للجميع: «من يملك 192.168.1.50؟ أخبر 192.168.1.37». صاحب العنوان وحده يرد ردًا أحاديًا بعنوان MAC الخاص به، فيحفظ جهازك الربط في ذاكرة ARP مؤقتة (Cache) دقائق، ثم يرسل الإطارات مباشرة. أما الهدف خارج الشبكة المحلية فلا ARP له أبدًا؛ جهازك يطلب MAC البوابة ويسلّمها الحزمة وعنوان IP للوجهة البعيدة داخلها.",
      "ARP وُلد في شبكات ثقة صغيرة فلا يتحقق من هوية الرادّ: أي جهاز يستطيع الرد «أنا البوابة» بعنوان MAC الخاص به، فيحوّل حركة الضحية عبره — انتحال ARP، أساس هجمات الرجل في المنتصف داخل LAN. الدفاعات: تقسيم الشبكة إلى VLANs صغيرة، وفحص ARP الديناميكي (DAI) في المبدّلات المدارة يتحقق من الربط مقابل جدول DHCP، ومراقبة تغيّر MAC البوابة فجأة. الدرس الأمني العام: بروتوكولات البنية التحتية القديمة تثق؛ فابنِ دفاعك حولها لا عليها.",
    ],
    explanationEn: [
      "A MAC address is the network card's physical identity: 48 bits written as six hex groups like 3C:22:FB:8A:10:4D. The first 24 bits are a vendor ID (OUI) assigned by IEEE—telling you the card's maker—and the last 24 a card serial. The address is burned into hardware in theory but changeable in software, so never treat it as a security identity. One special address everyone hears: FF:FF:FF:FF:FF:FF, the broadcast address; any frame to it reaches every LAN device.",
      "A switch learns with zero configuration: each arriving frame's source MAC is recorded—'this MAC on this port'—in the MAC table with a timestamp. A frame to a known destination is forwarded to its port only; to an unknown destination it is flooded to all ports except arrival; broadcast is always flooded. The network thus teaches itself within seconds of any traffic, and stale entries expire after minutes of silence, forgetting departed devices. The switch never reads or understands IP; its world is MACs and ports only.",
      "But applications speak IP and frames need MAC—who translates? ARP: when your device wants to send to local 192.168.1.50 without knowing its MAC, it broadcasts: 'Who has 192.168.1.50? Tell 192.168.1.37.' Only the owner replies unicast with its MAC; your device caches the binding for minutes, then sends frames directly. For an off-LAN target there is never an ARP for it; your device ARPs for the gateway's MAC and hands it the packet with the distant IP destination inside.",
      "ARP was born in small trusted networks and never verifies the replier: any device can answer 'I am the gateway' with its own MAC, diverting a victim's traffic through itself—ARP spoofing, the basis of LAN man-in-the-middle attacks. Defenses: segment into small VLANs, Dynamic ARP Inspection (DAI) on managed switches validating bindings against the DHCP table, and monitoring sudden gateway-MAC changes. The general security lesson: old infrastructure protocols trust; build defense around them, not on them.",
    ],
    sections: [
      {
        title: {
          ar: "جدول MAC: ذاكرة المبدّل الحية",
          en: "The MAC table: the switch's living memory",
        },
        paragraphs: {
          ar: [
            "تخيّل مبدّلًا بأربعة منافذ: جهاز A على المنفذ 1 يرسل أول إطار إلى B المجهول، فيفيض المبدّل الإطار للمنافذ 2 و3 و4، ويسجل أن A على 1. يرد B من المنفذ 3، فيسجل المبدّل B على 3، ومن الآن حركة A↔B تمر بين منفذين فقط ولا يراها غيرهما. لهذا المبدّل أسرع وأكثر خصوصية من الموزّع القديم (Hub) الذي كان يبث كل شيء للجميع دائمًا.",
            "الخصوصية نسبية: إطارات البث والفيضان تصل الجميع، ومن يملك منفذ مرآة (SPAN) أو ينتحل ARP يرى أكثر. لا تبنِ أمنًا على افتراض أن حركة LAN غير مرئية؛ التشفير TLS هو الحماية الحقيقية حتى داخل مبناك.",
          ],
          en: [
            "Imagine a four-port switch: A on port 1 sends a first frame to unknown B; the switch floods it to ports 2, 3, 4 and records A on 1. B replies from port 3; the switch records B on 3, and from now A↔B traffic passes between two ports only, unseen by others. Hence switches are faster and more private than the old hub, which broadcast everything to everyone always.",
            "Privacy is relative: broadcast and flooded frames reach everyone, and whoever holds a mirror port (SPAN) or spoofs ARP sees more. Never build security on assumed LAN invisibility; TLS encryption is the real protection even inside your building.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# عناوين MAC وذاكرة ARP الخاصة بك (Linux)\nip link show | grep -A1 '^[0-9]'\nip neigh show          # ذاكرة ARP: روابط IP -> MAC\n# Windows: ipconfig /all   and   arp -a",
          explanation: {
            ar: "ذاكرة ARP عندك هي خريطة جيرانك المحليين الذين كلمتهم مؤخرًا.",
            en: "Your ARP cache maps local neighbors you recently talked to.",
          },
          expectedOutput:
            "192.168.1.1 dev wlan0 lladdr 84:d8:1b:22:aa:01 REACHABLE",
        },
        table: {
          title: {
            ar: "قرار المبدّل حسب معرفة الوجهة",
            en: "Switch decision by destination knowledge",
          },
          headers: {
            ar: ["حالة الوجهة", "فعل المبدّل", "من يرى الإطار؟"],
            en: ["Destination state", "Switch action", "Who sees the frame?"],
          },
          rows: [
            {
              cellsAr: [
                "MAC معروف في الجدول",
                "تمرير لمنفذ واحد",
                "الوجهة فقط",
              ],
              cellsEn: [
                "Known MAC in table",
                "Forward to one port",
                "Destination only",
              ],
            },
            {
              cellsAr: [
                "MAC مجهول",
                "فيضان لكل المنافذ عدا الوصول",
                "الجميع مؤقتًا",
              ],
              cellsEn: [
                "Unknown MAC",
                "Flood all ports except arrival",
                "Everyone, temporarily",
              ],
            },
            {
              cellsAr: ["عنوان بث FF:..:FF", "فيضان دائمًا", "كل أجهزة LAN"],
              cellsEn: [
                "Broadcast FF:..:FF",
                "Always flood",
                "All LAN devices",
              ],
            },
            {
              cellsAr: [
                "الوجهة على منفذ الوصول نفسه",
                "ترشيح: لا تمرير",
                "لا أحد جديد",
              ],
              cellsEn: [
                "Destination on arrival port",
                "Filter: do not forward",
                "Nobody new",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: MAC لا يعبر الموجّه",
            en: "Note: MAC never crosses a router",
          },
          body: {
            ar: "إطارك بعنوان MAC الخاص بك يموت عند أول موجّه؛ الموجّه يبني إطارًا جديدًا بعنوان MAC الخاص به للقفزة التالية.",
            en: "Your frame with your MAC dies at the first router; the router builds a new frame with its own MAC for the next hop.",
          },
        },
      },
      {
        title: { ar: "تبادل ARP كاملًا", en: "A full ARP exchange" },
        paragraphs: {
          ar: [
            "الطلب بث يسمعه الجميع ويتجاهله غير المعني، والرد أحادي يذهب للسائل فقط. كل جهاز يسمع الطلب يتعلم أيضًا ربط السائل مجانًا فيحدّث ذاكرته. وهناك ARP مجاني (Gratuitous ARP) يعلن فيه الجهاز عن نفسه عند الإقلاع أو تغيير عنوانه، فيكشف تعارض العناوين ويحدّث ذواكر الجيران.",
            "انتهاء الذاكرة بعد دقائق مقصود: الأجهزة تتحرك وتتبدل بطاقاتها وتأخذ عناوين جديدة. ذاكرة ARP أبدية كانت ستحوّل كل تغيير عتاد إلى عطل غامض. القاعدة العامة في الشبكات: كل ربط مؤقت له مهلة، وكل مهلة توازن بين الأداء والصحة.",
          ],
          en: [
            "The request is broadcast—everyone hears, only the owner answers unicast to the asker. Every listener also learns the asker's binding for free and updates its cache. Gratuitous ARP lets a device announce itself at boot or address change, detecting conflicts and refreshing neighbors' caches.",
            "Cache expiry after minutes is deliberate: devices move, cards change, addresses rotate. An eternal ARP cache would turn every hardware change into a mysterious outage. The general networking rule: every temporary binding has a timeout, and every timeout balances performance against correctness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# راقب ARP حيًا (يحتاج sudo؛ أوقف بـCtrl+C)\nsudo tcpdump -i any arp -n\n# في طرفية أخرى، افرض حلًا جديدًا:\nip neigh flush dev wlan0 && ping -c 1 192.168.1.1",
          explanation: {
            ar: "سترى طلب «من يملك؟» بالبث ثم الرد الأحادي بعنوان MAC.",
            en: "You will see the broadcast 'who-has' then the unicast MAC reply.",
          },
          expectedOutput:
            "ARP, Request who-has 192.168.1.1 tell 192.168.1.37\nARP, Reply 192.168.1.1 is-at 84:d8:1b:22:aa:01",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تعارض IP يظهر في ARP أولًا",
            en: "Tip: IP conflicts show in ARP first",
          },
          body: {
            ar: "جهازان بعنوان IP واحد يجعلان ذاكرة ARP تتقلب بين MACين؛ راقب ip neigh عند عطل متقطع غامض.",
            en: "Two devices sharing one IP make the ARP cache flap between two MACs; watch ip neigh during a mysterious intermittent fault.",
          },
        },
      },
      {
        title: { ar: "انتحال ARP والدفاع عنه", en: "ARP spoofing and defense" },
        paragraphs: {
          ar: [
            "المهاجم داخل LAN يرسل ردود ARP مزورة متكررة للضحية: «البوابة 192.168.1.1 عند MAC الخاص بي»، وللبوابة: «الضحية عندي»، فيمر كل شيء عبره يقرأ ويعدّل ما لم يكن مشفرًا. لا يحتاج كسر أي تشفير؛ يستغل ثقة بروتوكول صُمم عام 1982 لشبكة مختبر.",
            "الدفاع طبقات: TLS في كل مكان يجعل الاعتراض أعمى، وتقسيم الشبكة إلى شبكات افتراضية منفصلة (VLAN) يصغّر ساحة الانتحال، وفحص ردود ARP في المبدّل (DAI) في المبدّلات المدارة يرفض ردود ARP المخالفة لجدول DHCP، ومراقبة بسيطة لتغيّر MAC البوابة تنذر مبكرًا. في شبكة منزلية: كلمة سر Wi-Fi قوية تمنع المهاجم من الدخول أصلًا — أول دفاع هو الباب.",
          ],
          en: [
            "An attacker inside the LAN sends repeated forged ARP replies to the victim—'gateway 192.168.1.1 is at my MAC'—and to the gateway—'the victim is at mine'—so everything passes through them to read and modify whatever is unencrypted. No encryption is broken; they exploit trust in a protocol designed in 1982 for a lab network.",
            "Defense is layered: TLS everywhere blinds interception, VLAN segmentation shrinks the spoofing arena, DAI on managed switches rejects ARP replies contradicting the DHCP table, and simple gateway-MAC change monitoring warns early. At home, a strong Wi-Fi password keeps the attacker out entirely—the first defense is the door.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# أسّس MAC بوابتك وراقب تغييرات\nip neigh show 192.168.1.1\n# سجّل lladdr؛ إن تغير دون عتاد جديد,\n# suspect spoofing or a duplicate-IP device on the LAN.",
          explanation: {
            ar: "خط أساس بسيط: MAC البوابة الشرعي معروف ومراقب.",
            en: "A simple baseline: the legitimate gateway MAC is known and watched.",
          },
          expectedOutput:
            "192.168.1.1 dev wlan0 lladdr 84:d8:1b:22:aa:01 REACHABLE",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا تثق ببروتوكولات الثقة",
            en: "Security: do not trust trusting protocols",
          },
          body: {
            ar: "ARP وDHCP وDNS الكلاسيكية بلا مصادقة؛ صمّم دفاعك بافتراض أن أي رد داخل LAN قد يكون مزورًا، وشفّر المحتوى دائمًا.",
            en: "Classic ARP, DHCP, and DNS are unauthenticated; design assuming any LAN reply may be forged, and always encrypt content.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ARP لهدف خارج الشبكة",
          en: "Mistake: ARP-ing for an off-LAN target",
        },
        body: {
          ar: "جهازك لا يسأل أبدًا عن MAC خادم بعيد؛ يسأل عن MAC البوابة ويسلّمها الحزمة.",
          en: "Your device never asks for a distant server's MAC; it asks for the gateway's MAC and hands over the packet.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار MAC هوية أمنية",
          en: "Mistake: treating MAC as a security identity",
        },
        body: {
          ar: "MAC قابل للتغيير برمجيًا في ثوانٍ؛ تصفية MAC وحدها ليست أمنًا بل إزعاج إداري.",
          en: "A MAC is software-changeable in seconds; MAC filtering alone is not security, just administrative friction.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: شبكة ضيوف على LAN نفسها",
          en: "Mistake: guests on the same LAN",
        },
        body: {
          ar: "ضيف واحد مصاب يستطيع انتحال ARP لكل أجهزتك؛ اعزل الضيوف وIoT في شبكات منفصلة.",
          en: "One infected guest can ARP-spoof all your devices; isolate guests and IoT on separate networks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ ذاكرة ARP وفسّرها",
          en: "Exercise: read and explain your ARP cache",
        },
        prompt: {
          ar: "اعرض ذاكرة ARP في جهازك، وحدد البوابة فيها، واشرح لماذا توجد قيود لأجهزة محلية فقط ولا يوجد أي خادم إنترنت.",
          en: "Display your ARP cache, identify the gateway in it, and explain why entries are local devices only with no internet server present.",
        },
        requirements: {
          ar: [
            "مخرجات حقيقية من جهازك.",
            "تفسير غياب العناوين الخارجية بمنطق البوابة.",
          ],
          en: [
            "Real output from your device.",
            "Explain absent external addresses via gateway logic.",
          ],
        },
        hint: {
          ar: "ip neigh show على لينكس، arp -a على ويندوز وماك.",
          en: "ip neigh show on Linux, arp -a on Windows and macOS.",
        },
        solution: {
          language: "bash",
          code: "ip neigh show\n# كل مدخل جار LAN: بوابة وطابعة وهاتف.\n# خوادم إنترنت أبدًا تظهر: حزمها تركب داخل\n# frames addressed to the gateway's MAC only.",
          explanation: {
            ar: "الذاكرة خريطة حيّك المحلي فقط؛ العالم الخارجي خلف MAC واحد هو البوابة.",
            en: "The cache maps only your local neighborhood; the outside world hides behind one MAC: the gateway.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة تعلّم المبدّل",
          en: "Exercise: simulate switch learning",
        },
        prompt: {
          ar: "اكتب محاكاة Python لمبدّل يتعلم جدول MAC: مرّر إطارات بين أربعة أجهزة واطبع قرار التمرير أو الفيضان لكل إطار وجدول MAC النهائي.",
          en: "Write a Python simulation of a switch learning its MAC table: pass frames among four devices, printing forward/flood decisions and the final MAC table.",
        },
        requirements: {
          ar: [
            "تعلّم من عنوان المصدر في كل إطار.",
            "فيضان للمجهول وتمرير للمعروف.",
          ],
          en: [
            "Learn from each frame's source address.",
            "Flood unknown, forward known.",
          ],
        },
        hint: {
          ar: "قاموس MAC→منفذ؛ القرار يعتمد وجود الوجهة في القاموس.",
          en: "A MAC→port dict; the decision depends on the destination being present.",
        },
        solution: {
          language: "python",
          code: "table = {}\nframes = [('A','B',1), ('B','A',3), ('A','B',1), ('C','A',2)]\nfor src, dst, port in frames:\n    table[src] = port\n    if dst in table:\n        print(f'{src}->{dst}: forward to port {table[dst]}')\n    else:\n        print(f'{src}->{dst}: flood (unknown)')\nprint('MAC table:', table)",
          explanation: {
            ar: "أول إطار يفيض، وبعد رد B تصبح الحركة موجهة — تعلّم المبدّل في أربعة أسطر.",
            en: "First frame floods; after B replies traffic is directed—switch learning in four lines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "MAC هوية فيزيائية 48 بت للتسليم المحلي، لا يعبر الموجّه ولا يصلح هوية أمنية.",
      "المبدّل يتعلم من المصادر، ويمرر للمعروف، ويفيض للمجهول والبث.",
      "ARP يترجم IP محليًا إلى MAC بطلب بث ورد أحادي وذاكرة مؤقتة.",
      "الهدف الخارجي لا ARP له؛ البوابة تستلم الإطار والحزمة بداخله.",
      "ثقة ARP العمياء ثغرة انتحال؛ الدفاع TLS وتقسيم وDAI ومراقبة.",
    ],
    takeawaysEn: [
      "MAC is a 48-bit physical identity for local delivery; it never crosses a router and is no security identity.",
      "A switch learns from sources, forwards known, floods unknown and broadcast.",
      "ARP translates local IP to MAC via broadcast request, unicast reply, and a timed cache.",
      "Off-LAN targets get no ARP; the gateway receives the frame with the packet inside.",
      "ARP's blind trust is a spoofing hole; defense is TLS, segmentation, DAI, monitoring.",
    ],
    glossary: [
      {
        term: "MAC Address",
        definition: {
          ar: "عنوان فيزيائي 48 بت لبطاقة الشبكة للتسليم داخل LAN.",
          en: "48-bit physical card address for delivery inside the LAN.",
        },
      },
      {
        term: "Broadcast",
        definition: {
          ar: "إرسال إلى كل أجهزة الشبكة المحلية بعنوان FF:FF:FF:FF:FF:FF.",
          en: "Sending to all LAN devices via FF:FF:FF:FF:FF:FF.",
        },
      },
      {
        term: "Flooding",
        definition: {
          ar: "تمرير المبدّل إطارًا مجهول الوجهة إلى كل المنافذ عدا الوصول.",
          en: "A switch forwarding an unknown-destination frame to all ports except arrival.",
        },
      },
      {
        term: "ARP Cache",
        definition: {
          ar: "ذاكرة مؤقتة لربط عناوين IP المحلية بعناوين MAC.",
          en: "Timed cache binding local IP addresses to MAC addresses.",
        },
      },
      {
        term: "ARP Spoofing",
        definition: {
          ar: "ردود ARP مزورة تحوّل حركة الضحية عبر المهاجم.",
          en: "Forged ARP replies diverting victim traffic through the attacker.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: MAC وARP على آلتك\nip link show | grep ether     # عناوين MAC الخاصة بك\nip neigh show                 # ذاكرة ARP: IP محلي -> MAC\nping -c 1 192.168.1.1         # تحدث لبوابة، ثم أعد فحص\nip neigh show                 # gateway binding now cached",
    quiz: [
      {
        questionAr:
          "جهازك 192.168.1.37/24 يريد إرسال حزمة إلى 8.8.8.8. عن أي MAC يسأل ARP؟",
        questionEn:
          "Your device 192.168.1.37/24 wants to send to 8.8.8.8. Whose MAC does ARP ask for?",
        optionsAr: [
          "MAC البوابة الافتراضية، لأن الوجهة خارج الشبكة المحلية",
          "MAC الخادم 8.8.8.8 مباشرة",
          "عنوان البث العام دائمًا",
          "لا يحتاج MAC إطلاقًا",
        ],
        optionsEn: [
          "The default gateway's MAC, because the destination is off-LAN",
          "The 8.8.8.8 server's MAC directly",
          "Always the broadcast address",
          "It needs no MAC at all",
        ],
        answer: 0,
        explanationAr:
          "الإطار يسلَّم محليًا للبوابة، والحزمة بداخله تحمل وجهة 8.8.8.8.",
        explanationEn:
          "The frame is delivered locally to the gateway; the packet inside carries destination 8.8.8.8.",
      },
      {
        questionAr:
          "مبدّل استلم إطارًا وجهته MAC معروف على المنفذ نفسه الذي وصل منه الإطار. القرار؟",
        questionEn:
          "A switch receives a frame whose known destination MAC is on the arrival port itself. Decision?",
        optionsAr: [
          "فيضان لكل المنافذ",
          "ترشيح: لا يمرر شيئًا، الوجهة سمعته أصلًا",
          "إرسال إلى البوابة",
          "حذف قيد MAC من الجدول",
        ],
        optionsEn: [
          "Flood all ports",
          "Filter: forward nothing, the destination already heard it",
          "Send to the gateway",
          "Delete the MAC entry",
        ],
        answer: 1,
        explanationAr: "التمرير لمنفذ الوصول عبث؛ هذا هو الترشيح Filtering.",
        explanationEn:
          "Forwarding back out the arrival port is pointless; this is filtering.",
      },
      {
        questionAr:
          "ذاكرة ARP عند ضحية تُظهر MAC البوابة يتغير كل ثوانٍ بين عنوانين. التفسير الأرجح؟",
        questionEn:
          "A victim's ARP cache shows the gateway MAC flapping between two addresses every seconds. Likely explanation?",
        optionsAr: [
          "سلوك طبيعي لتوفير الطاقة",
          "DNS بطيء",
          "انتحال ARP أو جهاز مكرر العنوان يتنازع هوية البوابة",
          "كابل طويل أكثر من اللازم",
        ],
        optionsEn: [
          "Normal power-saving behavior",
          "Slow DNS",
          "ARP spoofing or a duplicate-address device contesting the gateway identity",
          "An over-long cable",
        ],
        answer: 2,
        explanationAr:
          "تقلّب ربط البوابة علامة كلاسيكية لانتحال أو تعارض عناوين.",
        explanationEn:
          "Flapping gateway binding is a classic spoofing or address-conflict sign.",
      },
      {
        questionAr: "لماذا لا تصلح تصفية عناوين MAC وحدها أمنًا لشبكة Wi-Fi؟",
        questionEn: "Why is MAC filtering alone not Wi-Fi security?",
        optionsAr: [
          "لأن المبدّلات تتجاهل MAC",
          "لأن MAC يتغير كل إطار تلقائيًا",
          "لأن Wi-Fi لا يستخدم MAC",
          "لأن MAC يُبث علنًا وقابل للانتحال برمجيًا في ثوانٍ",
        ],
        optionsEn: [
          "Because switches ignore MACs",
          "Because MAC changes every frame automatically",
          "Because Wi-Fi does not use MAC",
          "Because MACs are broadcast openly and spoofable in software within seconds",
        ],
        answer: 3,
        explanationAr:
          "المهاجم يسمع MAC مسموحًا وينتحله؛ الأمن الحقيقي تشفير ومصادقة.",
        explanationEn:
          "An attacker hears an allowed MAC and impersonates it; real security is encryption and authentication.",
      },
    ],
  },
  {
    slug: "ipv4-addressing",
    titleAr: "عنونة IPv4: الثنائي والشبكة والمضيف والعناوين الخاصة والعامة",
    titleEn:
      "IPv4 addressing: binary, network and host parts, private and public addresses",
    summaryAr:
      "عنوان IPv4 ليس أربعة أرقام عشوائية بل 32 بت مقسمة قسمين: جزء شبكة يحدد الحي، وجزء مضيف يحدد البيت داخله، والقناع (Subnet Mask) هو الحد الفاصل بينهما. من يفهم هذا التقسيم يفهم لماذا جهازان على شبكتين مختلفتين يحتاجان موجّهًا، ولماذا عناوين 192.168 و10 و172.16 خاصة لا تسافر على الإنترنت، ولماذا عنوان الشبكة وعنوان البث محجوزان لا يُمنحان لجهاز. هذا الدرس يبني حساب الثنائي بيدك مرة واحدة بإتقان، لأن درس التقسيم الفرعي التالي كله تطبيق له.",
    summaryEn:
      "An IPv4 address is not four random numbers but 32 bits split in two: a network part naming the neighborhood and a host part naming the house inside it, with the subnet mask as the dividing line. Whoever understands this split understands why devices on different networks need a router, why 192.168, 10, and 172.16 addresses are private and never travel the internet, and why the network and broadcast addresses are reserved, never given to a device. This lesson builds binary arithmetic by hand once, properly, because the next subnetting lesson is entirely its application.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc1918",
    prerequisitesAr: [
      "الدرس السابق: MAC وARP والتسليم المحلي داخل LAN.",
      "جمع وطرح بسيطان؛ سنبني الثنائي من الصفر.",
      "عنوان IP جهازك الحالي من الدرس الأول مثالًا حيًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: MAC, ARP, and local delivery inside the LAN.",
      "Simple addition and subtraction; we build binary from zero.",
      "Your current device IP from lesson one as a live example.",
    ],
    objectivesAr: [
      "تحويل أي octet بين العشري والثنائي بقيم المواضع 128-64-32-16-8-4-2-1.",
      "تحديد جزء الشبكة والمضيف لأي عنوان مع قناعه بعملية AND.",
      "تمييز العناوين الخاصة RFC1918 من العامة ومن عناوين خاصة أخرى: loopback وlink-local وبث.",
      "حساب عدد المضيفين القابلين للاستخدام في شبكة من طول البادئة.",
      "تفسير لماذا عنوان الشبكة والبث محجوزان ولماذا 127.0.0.1 هو جهازك نفسه.",
    ],
    objectivesEn: [
      "Convert any octet between decimal and binary using place values 128-64-32-16-8-4-2-1.",
      "Determine network and host parts of any address with its mask via AND.",
      "Distinguish RFC1918 private addresses from public and other special ranges: loopback, link-local, broadcast.",
      "Compute usable host count in a network from prefix length.",
      "Explain why network and broadcast addresses are reserved and why 127.0.0.1 is your own device.",
    ],
    explanationAr: [
      "كل octet في عنوان IPv4 رقم من 0 إلى 255 لأنه 8 بت: قيم مواضعها 128 و64 و32 و16 و8 و4 و2 و1، ومجموعها كلها 255. لتحويل 192 إلى ثنائي: 128+64=192 فيكون 11000000. ولتحويل 168: ‏128+32+8=168 فيكون 10101000. العنوان كله 32 بت: أربع مجموعات من 8. هذه ليست رياضيات للزينة؛ كل قرار توجيه في كل موجّه على الكوكب هو مقارنة بتات بهذه الطريقة، ومن يتقنها يقرأ أي قناع أو بادئة بلا آلة حاسبة.",
      "القناع يرسم الحد: بتات 1 في القناع تعني «هذا الجزء شبكة» وبتات 0 تعني «هذا الجزء مضيف». قناع 255.255.255.0 يعني أول 24 بت شبكة وآخر 8 مضيف، ويُختصر /24. عنوان الشبكة هو العنوان وبتات المضيف كلها أصفار (192.168.1.0)، وعنوان البث بتات المضيف كلها واحدات (192.168.1.255)، وبينهما المضيفون القابلون للاستخدام من .1 إلى .254 — أي 254 جهازًا. العملية الحسابية لاستخراج الشبكة هي AND بين العنوان والقناع بتًا ببت. جهازك يقارن شبكة وجهته بشبكته: إن تطابقتا سلّم مباشرة بـARP، وإلا سلّم للبوابة. هذا القرار الواحد هو قلب IP كله.",
      "لأن عناوين IPv4 نحو 4.3 مليار فقط ونفدت عمليًا، حجزت RFC1918 ثلاث كتل خاصة للشبكات الداخلية لا تُوجَّه على الإنترنت أبدًا: ‏10.0.0.0/8 و172.16.0.0/12 و192.168.0.0/16. كل بيت وشركة يعيد استخدامها بحرية، وموجّهك يترجمها إلى عنوانك العام الواحد بـNAT. عناوين خاصة أخرى يجب أن تعرفها: ‏127.0.0.0/8 loopback وأشهرها 127.0.0.1 جهازك نفسه لا يغادر الحزمةُ بطاقتَك، و169.254.0.0/16 link-local يمنحه الجهاز لنفسه حين يفشل DHCP — رؤيته تشخيص فوري أن خادم العناوين ميت، و0.0.0.0 تعني «أي عنوان/غير مهيأ» حسب السياق.",
      "عدد المضيفين القابلين للاستخدام = 2^(بتات المضيف) − 2، والطرح لعنواني الشبكة والبث المحجوزين. شبكة /24 فيها 8 بت مضيف: 256−2=254. شبكة /26 فيها 6 بت: 64−2=62. شبكة /30 فيها بتان: 4−2=2، وهي شبكة الوصلات بين موجّهين بالضبط. استثناءان حديثان: وصلات /31 بين موجّهين تستخدم العنوانين كليهما، وعنوان /32 مضيف واحد بعينه في جداول التوجيه. احفظ العلاقة لا الجدول: كل بت إضافي للشبكة ينصّف المضيفين.",
    ],
    explanationEn: [
      "Each IPv4 octet runs 0–255 because it is 8 bits with place values 128, 64, 32, 16, 8, 4, 2, 1 summing to 255. Converting 192: 128+64=192, so 11000000. Converting 168: 128+32+8=168, so 10101000. The whole address is 32 bits, four groups of 8. This is not decorative math; every routing decision on every router on the planet is bit comparison this way, and mastering it lets you read any mask or prefix without a calculator.",
      "The mask draws the boundary: 1 bits mean 'this part is network', 0 bits 'this part is host'. Mask 255.255.255.0 means first 24 bits network, last 8 host, abbreviated /24. The network address has host bits all zero (192.168.1.0), broadcast all ones (192.168.1.255), and usable hosts between .1 and .254—254 devices. Extracting the network is bitwise AND of address and mask. Your device compares the destination's network with its own: match means direct ARP delivery, otherwise hand to the gateway. This single decision is the heart of all IP.",
      "Because IPv4 offers only ~4.3 billion addresses, practically exhausted, RFC1918 reserved three private blocks for internal networks, never routed on the internet: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. Every home and company reuses them freely, and your router translates them to your one public address via NAT. Other special ranges to know: 127.0.0.0/8 loopback, famously 127.0.0.1, your own device—the packet never leaves your card; 169.254.0.0/16 link-local, self-assigned when DHCP fails—seeing it instantly diagnoses a dead address server; and 0.0.0.0 meaning 'any/unconfigured' by context.",
      "Usable hosts = 2^(host bits) − 2, subtracting reserved network and broadcast. A /24 has 8 host bits: 256−2=254. A /26 has 6: 64−2=62. A /30 has 2: 4−2=2, exactly a router-to-router link network. Two modern exceptions: /31 point-to-point links use both addresses, and /32 is one specific host in routing tables. Memorize the relationship, not a table: each extra network bit halves the hosts.",
    ],
    sections: [
      {
        title: {
          ar: "الثنائي بيدك: قيم المواضع",
          en: "Binary by hand: place values",
        },
        paragraphs: {
          ar: [
            "اكتب قيم المواضع فوق البتات: 128 64 32 16 8 4 2 1. الرقم 37 = 32+4+1 فيكون 00100101. الرقم 200 = 128+64+8 فيكون 11001000. بالعكس، البتات 10110000 = 128+32+16=176. تدرّب حتى تصبح القراءة فورية؛ الأقنعة الشائعة نفسها أنماط بتات: 255=11111111 و254=11111110 و252=11111100 و240=11110000 و192=11000000 و128=10000000 — لا توجد قيم أخرى ممكنة في octet قناع صحيح لأن بتات الشبكة متصلة من اليسار.",
            "لهذا قناع مثل 255.255.0.255 مستحيل: بتات الشبكة يجب أن تكون كتلة واحدة يسارية ثم أصفار المضيف. وحين ترى قناعًا غريبًا مثل 255.255.252.0 فاقرأه بتات: 22 بت شبكة أي /22، وستحسب شبكته في الدرس التالي.",
          ],
          en: [
            "Write place values over the bits: 128 64 32 16 8 4 2 1. Number 37 = 32+4+1, so 00100101. Number 200 = 128+64+8, so 11001000. Reverse: bits 10110000 = 128+32+16 = 176. Practice until reading is instant; common masks are themselves bit patterns: 255=11111111, 254=11111110, 252=11111100, 240=11110000, 192=11000000, 128=10000000—no other values are possible in a valid mask octet because network bits are contiguous from the left.",
            "Hence a mask like 255.255.0.255 is impossible: network bits must be one left block, then host zeros. Seeing an odd mask like 255.255.252.0, read it as bits: 22 network bits, /22—you will compute its network next lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# تحويل ثنائي بقيم مكان، موثّق\nfor n in (192, 168, 37, 200):\n    print(n, format(n, '08b'))\nprint('10110000 =', int('10110000', 2))\n# ثمانيات قناع صالحة هذه قيم تسع فقط:\nprint([int('1'*i + '0'*(8-i), 2) for i in range(9)])",
          explanation: {
            ar: "تحويلات متحقق منها بتشغيل فعلي، وقيم octet القناع الممكنة كلها.",
            en: "Conversions verified by actual run, and all possible mask octet values.",
          },
          expectedOutput:
            "192 11000000\n168 10101000\n37 00100101\n200 11001000\n10110000 = 176\n[0, 128, 192, 224, 240, 248, 252, 254, 255]",
        },
        table: {
          title: { ar: "طول البادئة والمضيفون", en: "Prefix length and hosts" },
          headers: {
            ar: ["البادئة", "القناع", "مضيفون قابلون"],
            en: ["Prefix", "Mask", "Usable hosts"],
          },
          rows: [
            {
              cellsAr: ["/24", "255.255.255.0", "254"],
              cellsEn: ["/24", "255.255.255.0", "254"],
            },
            {
              cellsAr: ["/25", "255.255.255.128", "126"],
              cellsEn: ["/25", "255.255.255.128", "126"],
            },
            {
              cellsAr: ["/26", "255.255.255.192", "62"],
              cellsEn: ["/26", "255.255.255.192", "62"],
            },
            {
              cellsAr: ["/27", "255.255.255.224", "30"],
              cellsEn: ["/27", "255.255.255.224", "30"],
            },
            {
              cellsAr: ["/28", "255.255.255.240", "14"],
              cellsEn: ["/28", "255.255.255.240", "14"],
            },
            {
              cellsAr: ["/30", "255.255.255.252", "2"],
              cellsEn: ["/30", "255.255.255.252", "2"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الفئات القديمة ماتت",
            en: "Note: old classes are dead",
          },
          body: {
            ar: "تصنيف A/B/C التاريخي استُبدل بـCIDR منذ 1993؛ البادئة /n هي اللغة الحديثة، ولا تحكم على شبكة من أول octet.",
            en: "Historical class A/B/C was replaced by CIDR in 1993; the /n prefix is the modern language—never judge a network by its first octet.",
          },
        },
      },
      {
        title: {
          ar: "قرار محلي أم بوابة؟ عملية AND",
          en: "Local or gateway? The AND operation",
        },
        paragraphs: {
          ar: [
            "جهازك 192.168.1.37/24 يريد 192.168.1.50: AND مع القناع يعطي شبكة الوجهة 192.168.1.0 مساوية شبكتك، فالتسليم مباشر بـARP عن MAC الهدف. ويريد 192.168.2.50: شبكتها 192.168.2.0 مختلفة، فالإطار يذهب لMAC البوابة والحزمة تحمل الوجهة البعيدة. قرار يتخذه جهازك وحده قبل أي إرسال، وخطأ قناع واحد يقلبه: قناع أوسع من الحقيقة يجعلك تبحث بـARP عن أجهزة ليست جيرانك فلا يرد أحد.",
            "لهذا «عنوان صحيح وقناع خاطئ» عطل كلاسيكي صامت: الجهاز يرى نفسه متصلًا ولا يصل شيئًا. عند أي إعداد يدوي راجع الثلاثي معًا دائمًا: العنوان والقناع والبوابة، فهي وحدة واحدة لا ثلاثة حقول مستقلة.",
          ],
          en: [
            "Your device 192.168.1.37/24 wants 192.168.1.50: AND with the mask gives destination network 192.168.1.0 equal to yours, so direct ARP delivery. It wants 192.168.2.50: network 192.168.2.0 differs, so the frame goes to the gateway's MAC with the distant destination inside. Your device decides alone before sending, and one mask error flips it: an over-wide mask makes you ARP for non-neighbors and nobody answers.",
            "Hence 'right address, wrong mask' is a classic silent fault: the device looks connected and reaches nothing. With any manual configuration always review the trio together: address, mask, gateway—one unit, not three independent fields.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nme = ipaddress.ip_interface('192.168.1.37/24')\nfor target in ('192.168.1.50', '192.168.2.50', '8.8.8.8'):\n    local = ipaddress.ip_address(target) in me.network\n    print(target, 'LOCAL direct ARP' if local else 'REMOTE via gateway')\nprint('My network:', me.network, 'broadcast:', me.network.broadcast_address)",
          explanation: {
            ar: "قرار محلي/بعيد محسوب فعليًا بمكتبة ipaddress القياسية.",
            en: "Local/remote decision actually computed with the standard ipaddress library.",
          },
          expectedOutput:
            "192.168.1.50 LOCAL direct ARP\n192.168.2.50 REMOTE via gateway\n8.8.8.8 REMOTE via gateway\nMy network: 192.168.1.0/24 broadcast: 192.168.1.255",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: 169.254 تعني DHCP ميت",
            en: "Tip: 169.254 means dead DHCP",
          },
          body: {
            ar: "رؤية عنوان يبدأ 169.254 على جهاز تعني أنه لم يجد خادم DHCP فمنح نفسه عنوانًا محليًا؛ ابحث عن الخادم لا عن الإنترنت.",
            en: "An address starting 169.254 means the device found no DHCP server and self-assigned; hunt the server, not the internet.",
          },
        },
      },
      {
        title: {
          ar: "الخاص والعام وحدود الثقة",
          en: "Private, public, and trust boundaries",
        },
        paragraphs: {
          ar: [
            "العنوان الخاص لا يُوجَّه على الإنترنت، فكل شبكة داخلية تعيد استخدام الكتل نفسها، ولا يخرج منها إلا عبر NAT بعنوان عام. هذا ليس أمنًا بذاته — جهاز مخترق داخل شبكتك يتصل بالخارج بحرية — لكنه يمنع الوصول المباشر من الخارج إلى أجهزتك ما لم تفتح منفذًا بنفسك. العنوان العام بالمقابل قابل للوصول من أي مكان، فكل خدمة عليه معرضة لمسح العالم كله.",
            "اعرف نطاقاتك الخاصة بدقة: 172.16.0.0/12 تعني 172.16 إلى 172.31 فقط، فعنوان 172.32.1.1 عام رغم شبهه. و10.0.0.0/8 ضخمة 16 مليون عنوان للشركات والسحابة، و192.168.0.0/16 منزلية غالبًا. الخلط في حدود 172 خطأ مراجعة شبكات شهير.",
          ],
          en: [
            "Private addresses are not routed on the internet, so every internal network reuses the same blocks, exiting only via NAT under a public address. That is not security by itself—a compromised device inside connects outward freely—but it prevents direct inbound reach to your devices unless you open a port yourself. A public address, conversely, is reachable from anywhere; every service on it faces the whole world's scanning.",
            "Know your private ranges precisely: 172.16.0.0/12 means 172.16 through 172.31 only, so 172.32.1.1 is public despite looking similar. 10.0.0.0/8 is huge—16 million addresses for enterprises and cloud; 192.168.0.0/16 is mostly home. Confusing the 172 boundary is a famous network-review error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import ipaddress\nfor a in ('10.5.0.9','172.20.1.1','172.32.1.1','192.168.1.37',\n          '8.8.8.8','127.0.0.1','169.254.7.7'):\n    ip = ipaddress.ip_address(a)\n    kind = ('loopback' if ip.is_loopback else\n            'link-local' if ip.is_link_local else\n            'private' if ip.is_private else 'public')\n    print(a, kind)",
          explanation: {
            ar: "تصنيف فعلي يظهر أن 172.32 عام رغم شبهه بالخاص.",
            en: "Actual classification showing 172.32 is public despite resembling private.",
          },
          expectedOutput:
            "10.5.0.9 private\n172.20.1.1 private\n172.32.1.1 public\n192.168.1.37 private\n8.8.8.8 public\n127.0.0.1 loopback\n169.254.7.7 link-local",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الخاص ليس آمنًا تلقائيًا",
            en: "Security: private is not automatically safe",
          },
          body: {
            ar: "NAT يمنع الدخول غير المطلوب لكنه لا يفحص الخروج ولا يحمي من جهاز داخلي مخترق؛ جدار ناري وتحديثات وتقسيم هي الأمن.",
            en: "NAT blocks unsolicited inbound but does not inspect outbound or protect against a compromised insider; firewall, updates, and segmentation are the security.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منح عنوان الشبكة أو البث لجهاز",
          en: "Mistake: assigning network or broadcast to a device",
        },
        body: {
          ar: "192.168.1.0 اسم الشبكة و192.168.1.255 بثها؛ منحهما لجهاز يخلق أعطالًا غامضة متقطعة.",
          en: "192.168.1.0 names the network and .255 is its broadcast; assigning them creates mysterious intermittent faults.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قناع لا يطابق بقية الشبكة",
          en: "Mistake: a mask mismatching the rest of the LAN",
        },
        body: {
          ar: "جهاز بقناع /16 في شبكة /24 يظن جيرانًا بعيدين محليين فيبحث بـARP عبثًا.",
          en: "A /16-masked device on a /24 LAN thinks distant neighbors are local and ARPs in vain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن 172.x كله خاصًا",
          en: "Mistake: thinking all 172.x is private",
        },
        body: {
          ar: "الخاص 172.16–172.31 فقط؛ ما عداه عام قابل للتوجيه على الإنترنت.",
          en: "Private is only 172.16–172.31; the rest is public and internet-routable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحويلات ثنائية بيدك ثم تحقق",
          en: "Exercise: binary conversions by hand, then verify",
        },
        prompt: {
          ar: "حوّل بيدك: 10.20.30.40 إلى ثنائي، و11000000.10101000.00000001.01100100 إلى عشري، ثم تحقق بسكربت Python.",
          en: "Convert by hand: 10.20.30.40 to binary, and 11000000.10101000.00000001.01100100 to decimal, then verify with a Python script.",
        },
        requirements: {
          ar: [
            "إظهار قيم المواضع المستخدمة لكل octet.",
            "سكربت تحقق بمخرجات مطابقة لحساب اليد.",
          ],
          en: [
            "Show place values used per octet.",
            "Verification script matching hand calculation.",
          ],
        },
        hint: {
          ar: "10=8+2، و20=16+4، و30=16+8+4+2، و40=32+8.",
          en: "10=8+2, 20=16+4, 30=16+8+4+2, 40=32+8.",
        },
        solution: {
          language: "python",
          code: "addr = '10.20.30.40'\nprint('.'.join(format(int(o), '08b') for o in addr.split('.')))\nb = '11000000.10101000.00000001.01100100'\nprint('.'.join(str(int(o, 2)) for o in b.split('.')))",
          explanation: {
            ar: "00001010.00010100.00011110.00101000 وعكسه 192.168.1.100 — تحقق آلي من حساب اليد.",
            en: "00001010.00010100.00011110.00101000 and reverse 192.168.1.100—machine check of hand math.",
          },
        },
      },
      {
        title: { ar: "تمرين: محلي أم بعيد؟", en: "Exercise: local or remote?" },
        prompt: {
          ar: "جهازك 172.20.5.10/20. صنّف الوجهات: 172.20.9.9 و172.20.20.1 و172.21.0.1 و10.0.0.5 — محلية أم عبر البوابة؟ مع حساب شبكتك أولًا.",
          en: "Your device is 172.20.5.10/20. Classify destinations 172.20.9.9, 172.20.20.1, 172.21.0.1, 10.0.0.5—local or via gateway? Compute your network first.",
        },
        requirements: {
          ar: [
            "حساب عنوان الشبكة والبث بيدك قبل التحقق.",
            "قرار لكل وجهة مع التبرير.",
          ],
          en: [
            "Compute network and broadcast by hand before verifying.",
            "A justified decision per destination.",
          ],
        },
        hint: {
          ar: "/20 يعني قناع 255.255.240.0؛ octet الثالث كتل من 16: ‏5 داخل كتلة 0–15.",
          en: "/20 means mask 255.255.240.0; third octet blocks of 16: 5 is in block 0–15.",
        },
        solution: {
          language: "python",
          code: "import ipaddress\nme = ipaddress.ip_interface('172.20.5.10/20')\nprint('network', me.network, 'broadcast', me.network.broadcast_address)\nfor t in ('172.20.9.9','172.20.20.1','172.21.0.1','10.0.0.5'):\n    print(t, ipaddress.ip_address(t) in me.network)",
          explanation: {
            ar: "شبكتك 172.20.0.0/20 وبثها 172.20.15.255؛ الأولى فقط محلية والباقي عبر البوابة.",
            en: "Your network 172.20.0.0/20, broadcast 172.20.15.255; only the first is local, rest via gateway.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العنوان 32 بت: جزء شبكة وجزء مضيف والقناع هو الحد، وAND يستخرج الشبكة.",
      "قرار محلي/بوابة يتخذه جهازك بمقارنة شبكة الوجهة بشبكته قبل الإرسال.",
      "الخاص RFC1918: ‏10/8 و172.16/12 و192.168/16 لا يُوجَّه على الإنترنت.",
      "المضيفون القابلون = 2^بتات المضيف − 2 لعنواني الشبكة والبث.",
      "127.0.0.1 جهازك، و169.254 علامة فشل DHCP، و172.32 عام لا خاص.",
    ],
    takeawaysEn: [
      "The address is 32 bits: network part, host part, mask as boundary, AND extracts the network.",
      "The local/gateway decision is made by your device comparing destination network to its own before sending.",
      "RFC1918 private: 10/8, 172.16/12, 192.168/16, never routed on the internet.",
      "Usable hosts = 2^host-bits − 2 for network and broadcast.",
      "127.0.0.1 is you, 169.254 signals DHCP failure, 172.32 is public not private.",
    ],
    glossary: [
      {
        term: "Subnet Mask",
        definition: {
          ar: "قناع بتاته الواحدة جزء الشبكة وأصفاره جزء المضيف.",
          en: "Mask whose 1 bits are network part and 0 bits host part.",
        },
      },
      {
        term: "CIDR / Prefix",
        definition: {
          ar: "كتابة طول جزء الشبكة بعد شرطة: /24 تعني 24 بت شبكة.",
          en: "Writing network length after a slash: /24 means 24 network bits.",
        },
      },
      {
        term: "Network Address",
        definition: {
          ar: "عنوان الشبكة: بتات المضيف كلها أصفار، لا يُمنح لجهاز.",
          en: "The network's name: host bits all zero, never assigned to a device.",
        },
      },
      {
        term: "Broadcast Address",
        definition: {
          ar: "عنوان البث: بتات المضيف كلها واحدات، يصل كل أجهزة الشبكة.",
          en: "Host bits all ones; reaches every device in the network.",
        },
      },
      {
        term: "RFC1918 Private",
        definition: {
          ar: "كتل عناوين خاصة للشبكات الداخلية لا تُوجَّه على الإنترنت.",
          en: "Private address blocks for internal networks, not internet-routed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: تشريح عنوانك\nip -brief addr            # عنوان/بادئة لكل واجهة\nip route show             # شبكاتك + بوابة افتراضية\npython3 -c \"import ipaddress; n=ipaddress.ip_network('192.168.1.0/24'); print(n, n.broadcast_address, n.num_addresses-2, 'usable hosts')\"",
    quiz: [
      {
        questionAr: "جهاز 10.1.2.3/8 يريد 10.200.5.5. القرار؟",
        questionEn: "Device 10.1.2.3/8 wants 10.200.5.5. The decision?",
        optionsAr: [
          "محلي مباشر: الشبكة /8 واحدة هي 10.0.0.0 للطرفين",
          "عبر البوابة لأن octet الثاني مختلف",
          "مستحيل لأن العنوانين خاصان",
          "يحتاج DNS أولًا",
        ],
        optionsEn: [
          "Local direct: one /8 network 10.0.0.0 for both",
          "Via gateway because the second octet differs",
          "Impossible because both are private",
          "Needs DNS first",
        ],
        answer: 0,
        explanationAr:
          "/8 يعني أول octet فقط شبكة؛ تطابق 10 يجعل الوجهة محلية مهما اختلف الباقي.",
        explanationEn:
          "/8 means only the first octet is network; matching 10 makes it local however the rest differs.",
      },
      {
        questionAr: "كم مضيفًا قابلًا للاستخدام في شبكة /27؟",
        questionEn: "How many usable hosts in a /27 network?",
        optionsAr: ["32 كاملة", "30، لأن بتات المضيف 5: ‏32−2", "27", "62"],
        optionsEn: ["All 32", "30, because host bits are 5: 32−2", "27", "62"],
        answer: 1,
        explanationAr: "32−27=5 بت مضيف، 2^5=32 عنوانًا ناقص الشبكة والبث.",
        explanationEn:
          "32−27=5 host bits, 2^5=32 addresses minus network and broadcast.",
      },
      {
        questionAr:
          "جهاز أخذ العنوان 169.254.10.20 ولا يصل الإنترنت. التشخيص الأول؟",
        questionEn:
          "A device got 169.254.10.20 and cannot reach the internet. First diagnosis?",
        optionsAr: [
          "الخادم البعيد مغلق",
          "شهادة TLS منتهية",
          "فشل DHCP فمنح الجهاز نفسه عنوان link-local",
          "عرض النطاق ممتلئ",
        ],
        optionsEn: [
          "The remote server is down",
          "Expired TLS certificate",
          "DHCP failed and the device self-assigned a link-local address",
          "Bandwidth is saturated",
        ],
        answer: 2,
        explanationAr:
          "169.254/16 بصمة غياب خادم DHCP؛ عالج الخادم أو الكابل أو نقطة الوصول.",
        explanationEn:
          "169.254/16 is the fingerprint of a missing DHCP server; fix server, cable, or AP.",
      },
      {
        questionAr: "أي عنوان عام قابل للتوجيه على الإنترنت؟",
        questionEn: "Which address is public and internet-routable?",
        optionsAr: [
          "10.255.255.1",
          "192.168.100.1",
          "172.31.255.1",
          "172.32.1.1 لأن الخاص ينتهي عند 172.31",
        ],
        optionsEn: [
          "10.255.255.1",
          "192.168.100.1",
          "172.31.255.1",
          "172.32.1.1 because private ends at 172.31",
        ],
        answer: 3,
        explanationAr: "كتلة 172 الخاصة /12 هي 172.16–172.31 فقط.",
        explanationEn: "The 172 private /12 block is 172.16–172.31 only.",
      },
    ],
  },
];
