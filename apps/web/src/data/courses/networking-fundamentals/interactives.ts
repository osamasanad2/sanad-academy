import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Networking Fundamentals process simulations (2026 security-roadmap review):
 * ARP, DNS resolution, DHCP DORA, TCP handshake, NAT/PAT translation, and
 * the routing decision—each an easy one-packet scenario first, ending with
 * the protocol's attack surface and defense for authorized labs only.
 */
export const networkingFundamentalsInteractives: Record<
  string,
  LessonInteractive
> = {
  "networking-fundamentals/ethernet-mac-arp": {
    title: {
      ar: "محاكاة ARP: من يعرف عنوان MAC للبوابة؟",
      en: "ARP simulation: who knows the gateway's MAC?",
    },
    intro: {
      ar: "سيناريو صغير واحد: جهازك 192.168.10.5 يريد إرسال أول إطار إلى البوابة 192.168.10.1 ولا يعرف عنوان MAC الخاص بها. شغّل الخطوات ولاحظ البث ثم الرد الأحادي ثم التخزين المؤقت.",
      en: "One small scenario: your device 192.168.10.5 must send its first frame to gateway 192.168.10.1 but does not know its MAC address. Play the steps: broadcast, unicast reply, then caching.",
    },
    layout: "topology",
    nodes: [
      {
        id: "pc",
        label: {
          ar: "جهازك PC",
          en: "Your PC",
        },
        role: {
          ar: "192.168.10.5",
          en: "192.168.10.5",
        },
        detail: {
          ar: "يعرف عنوان IP للبوابة من إعداداته، لكن الإطار داخل الشبكة المحلية يحتاج عنوان MAC للوجهة التالية. يفحص جدول ARP أولًا فلا يجد شيئًا.",
          en: "It knows the gateway IP from its settings, but a local frame needs the next hop's MAC address. It checks its ARP table first and finds nothing.",
        },
        examples: ["ip neigh show", "arp -a"],
        hue: 210,
        icon: "pc",
      },
      {
        id: "switch",
        label: {
          ar: "المبدّل Switch",
          en: "Switch",
        },
        role: {
          ar: "يمرر البث لكل المنافذ",
          en: "Floods broadcasts to all ports",
        },
        detail: {
          ar: "طلب ARP إطار بث (FF:FF:FF:FF:FF:FF) فيمرره المبدّل لكل منافذ الشبكة المحلية، ويتعلم في الطريق عنوان MAC لجهازك ومنفذه.",
          en: "An ARP request is a broadcast frame (FF:FF:FF:FF:FF:FF), so the switch floods it to every local port, learning your MAC and port on the way.",
        },
        examples: ["Broadcast FF:FF:FF:FF:FF:FF"],
        hue: 190,
        icon: "switch",
      },
      {
        id: "gw",
        label: {
          ar: "البوابة Gateway",
          en: "Gateway",
        },
        role: {
          ar: "192.168.10.1",
          en: "192.168.10.1",
        },
        detail: {
          ar: "وحدها تملك العنوان المطلوب فترد ردًا أحاديًا بعنوان MAC الخاص بها إلى جهازك مباشرة، لا بثًا للجميع.",
          en: "Only it owns the requested address, so it replies unicast with its MAC address directly to your device, not as a broadcast.",
        },
        examples: ["ARP Reply: 192.168.10.1 is at AA:BB:CC:11:22:33"],
        hue: 160,
        icon: "router",
      },
      {
        id: "cache",
        label: {
          ar: "جدول ARP",
          en: "ARP cache",
        },
        role: {
          ar: "ذاكرة مؤقتة بالارتباط",
          en: "Temporary binding memory",
        },
        detail: {
          ar: "يخزن جهازك الارتباط IP↔MAC دقائق، فتذهب الإطارات التالية مباشرة دون سؤال. انتهاء المهلة يعيد السؤال من جديد.",
          en: "Your device caches the IP↔MAC binding for minutes, so later frames go directly without asking. When the entry expires, it asks again.",
        },
        examples: ["192.168.10.1 dev eth0 lladdr AA:BB:CC:11:22:33 REACHABLE"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حاجة إلى MAC",
          en: "1 · A MAC is needed",
        },
        body: {
          ar: "جهازك يجهز إطارًا للبوابة فيفحص جدول ARP: فارغ لهذا العنوان، فلا يستطيع الإرسال بعد.",
          en: "Your device prepares a frame for the gateway and checks its ARP table: no entry, so it cannot send yet.",
        },
        nodeIndex: 0,
        payload: "IP 192.168.10.1 → MAC ?",
      },
      {
        title: {
          ar: "2 · طلب بث",
          en: "2 · Broadcast request",
        },
        body: {
          ar: "يرسل طلب ARP بثًا: من يملك 192.168.10.1؟ أخبر 192.168.10.5. كل أجهزة الشبكة تسمع، واحد فقط يجيب.",
          en: "It broadcasts an ARP request: who has 192.168.10.1? Tell 192.168.10.5. Every local device hears; only one answers.",
        },
        nodeIndex: 1,
        payload: "Who has 192.168.10.1?",
      },
      {
        title: {
          ar: "3 · رد أحادي",
          en: "3 · Unicast reply",
        },
        body: {
          ar: "البوابة ترد مباشرة إلى جهازك بعنوان MAC الخاص بها، ويتعلم المبدّل منفذها أيضًا.",
          en: "The gateway replies directly to your device with its MAC address, and the switch learns its port too.",
        },
        nodeIndex: 2,
        payload: "192.168.10.1 is at AA:BB:CC:11:22:33",
      },
      {
        title: {
          ar: "4 · تخزين وإرسال",
          en: "4 · Cache and send",
        },
        body: {
          ar: "يُحفظ الارتباط في جدول ARP ويخرج الإطار الأصلي أخيرًا إلى MAC البوابة، بينما يبقى IP الوجهة النهائية كما هو.",
          en: "The binding is cached and the original frame finally leaves toward the gateway MAC, while the final destination IP stays unchanged.",
        },
        nodeIndex: 3,
        payload: "Frame → AA:BB:CC:11:22:33 ✓",
      },
      {
        title: {
          ar: "5 · سطح الهجوم والدفاع",
          en: "5 · Attack surface and defense",
        },
        body: {
          ar: "ARP بلا مصادقة: في مختبر مصرح قد يدّعي جهاز أنه البوابة (ARP Spoofing). الدفاع: Dynamic ARP Inspection مع DHCP Snooping على المبدّل، ومراقبة تغيّر MAC البوابة فجأة.",
          en: "ARP has no authentication: in an authorized lab a device may claim to be the gateway (ARP spoofing). Defense: Dynamic ARP Inspection with DHCP snooping on the switch, and alerting when the gateway MAC suddenly changes.",
        },
        nodeIndex: 3,
        payload: "DAI ✓",
      },
    ],
  },
  "networking-fundamentals/dns-deep-dive": {
    title: {
      ar: "محاكاة DNS: من اسم إلى عنوان خطوة خطوة",
      en: "DNS simulation: from name to address, step by step",
    },
    intro: {
      ar: "سيناريو صغير: متصفحك يريد عنوان example.com ولا يعرفه. تتبع السؤال من الذاكرة المؤقتة إلى المحلّل ثم الخوادم المرجعية حتى الرد والتخزين.",
      en: "A small scenario: your browser wants example.com's address and does not know it. Follow the question from cache to resolver to authoritative servers, then the answer and caching.",
    },
    layout: "flow",
    nodes: [
      {
        id: "browser",
        label: {
          ar: "المتصفح Browser",
          en: "Browser",
        },
        role: {
          ar: "يسأل أولًا ذاكرته",
          en: "Asks its cache first",
        },
        detail: {
          ar: "يبحث المتصفح ونظام التشغيل في الذاكرة المؤقتة وملف hosts؛ عند الغياب يرسل استعلامًا إلى محلّل DNS المضبوط في إعداداتك.",
          en: "Browser and OS check cache and the hosts file; on a miss they query the DNS resolver configured in your settings.",
        },
        examples: ["dig example.com A", "nslookup example.com"],
        hue: 265,
        icon: "pc",
      },
      {
        id: "resolver",
        label: {
          ar: "المحلّل Resolver",
          en: "Resolver",
        },
        role: {
          ar: "يسأل نيابة عنك",
          en: "Asks on your behalf",
        },
        detail: {
          ar: "المحلّل التكراري يسأل خوادم الجذر ثم خوادم النطاق الأعلى .com ثم الخادم المرجعي للنطاق، ويخزن كل رد بمدة TTL.",
          en: "The recursive resolver asks root servers, then .com servers, then the domain's authoritative server, caching each answer for its TTL.",
        },
        examples: ["dig +trace example.com"],
        hue: 230,
        icon: "server",
      },
      {
        id: "auth",
        label: {
          ar: "الخادم المرجعي Authoritative",
          en: "Authoritative server",
        },
        role: {
          ar: "صاحب الإجابة الرسمية",
          en: "Owner of the official answer",
        },
        detail: {
          ar: "يملك سجلات النطاق: A لعنوان IPv4 وAAAA لـIPv6 وMX للبريد وTXT للتحقق. توقيع DNSSEC يثبت أن الرد لم يُزوّر في الطريق.",
          en: "It holds the domain's records: A for IPv4, AAAA for IPv6, MX for mail, TXT for verification. DNSSEC signatures prove the answer was not forged in transit.",
        },
        examples: ["A / AAAA / MX / TXT", "DNSSEC RRSIG"],
        hue: 190,
        icon: "server",
      },
      {
        id: "answer",
        label: {
          ar: "الرد والتخزين",
          en: "Answer and cache",
        },
        role: {
          ar: "TTL يحكم إعادة السؤال",
          en: "TTL governs re-asking",
        },
        detail: {
          ar: "يعود العنوان إلى متصفحك فيتصل بالخادم، ويبقى الرد مخزنًا حتى تنتهي مدة TTL فيُسأل من جديد. TTL قصير يعني تغييرًا سريعًا وأسئلة أكثر.",
          en: "The address returns to your browser, which connects to the server; the answer stays cached until its TTL expires and it asks again. Short TTL means fast changes and more queries.",
        },
        examples: ["example.com. 300 IN A 93.184.216.34"],
        hue: 150,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · غياب في الذاكرة",
          en: "1 · Cache miss",
        },
        body: {
          ar: "لا رد مخزنًا للاسم، فيخرج استعلام UDP غالبًا إلى المحلّل على المنفذ 53.",
          en: "No cached answer for the name, so a query—usually UDP—goes to the resolver on port 53.",
        },
        nodeIndex: 0,
        payload: "example.com A ?",
      },
      {
        title: {
          ar: "2 · المحلّل يتجول",
          en: "2 · Resolver walks the tree",
        },
        body: {
          ar: "المحلّل يسأل الجذر: من مسؤول عن .com؟ ثم .com: من مسؤول عن example.com؟ ثم المرجعي: ما العنوان؟",
          en: "The resolver asks the root who handles .com, then .com who handles example.com, then the authoritative server for the address.",
        },
        nodeIndex: 1,
        payload: "Root → .com → example.com",
      },
      {
        title: {
          ar: "3 · إجابة مرجعية",
          en: "3 · Authoritative answer",
        },
        body: {
          ar: "الخادم المرجعي يرد بسجل A ومدة TTL، ومع DNSSEC يرفق توقيعًا يتحقق منه المحلّل.",
          en: "The authoritative server answers with the A record and TTL, and with DNSSEC attaches a signature the resolver verifies.",
        },
        nodeIndex: 2,
        payload: "A 93.184.216.34 TTL 300",
      },
      {
        title: {
          ar: "4 · اتصال وتخزين",
          en: "4 · Connect and cache",
        },
        body: {
          ar: "المتصفح يتصل بالعنوان، والرد يعيش في الذاكرة خمس دقائق هنا فلا سؤال جديد خلالها.",
          en: "The browser connects to the address, and the answer lives in cache for five minutes here, so no new query meanwhile.",
        },
        nodeIndex: 3,
        payload: "93.184.216.34 ✓",
      },
      {
        title: {
          ar: "5 · سطح الهجوم والدفاع",
          en: "5 · Attack surface and defense",
        },
        body: {
          ar: "رد مزوّر يوجّهك لخادم مهاجم (DNS Poisoning). الدفاع: DNSSEC للتحقق من الأصالة، وDoH/DoT لتشفير السؤال نفسه، ومحلّل موثوق.",
          en: "A forged answer sends you to an attacker's server (DNS poisoning). Defense: DNSSEC for authenticity, DoH/DoT to encrypt the query itself, and a trusted resolver.",
        },
        nodeIndex: 1,
        payload: "DNSSEC + DoH ✓",
      },
    ],
  },
  "networking-fundamentals/dhcp-address-assignment": {
    title: {
      ar: "محاكاة DHCP DORA: عنوانك في أربع رسائل",
      en: "DHCP DORA simulation: your address in four messages",
    },
    intro: {
      ar: "سيناريو صغير: حاسوب جديد بلا عنوان ينضم لشبكة مختبرك. أربع رسائل — Discover وOffer وRequest وAck — تمنحه عنوانًا وبوابة وDNS.",
      en: "A small scenario: a new computer with no address joins your lab network. Four messages—Discover, Offer, Request, Ack—give it an address, gateway, and DNS.",
    },
    layout: "topology",
    nodes: [
      {
        id: "client",
        label: {
          ar: "العميل Client",
          en: "Client",
        },
        role: {
          ar: "بلا عنوان بعد",
          en: "No address yet",
        },
        detail: {
          ar: "يبدأ بلا عنوان IP فيرسل بثًا من 0.0.0.0 إلى 255.255.255.255 يطلب خادم DHCP، مع معرّف معاملة يميز طلبه.",
          en: "It starts with no IP address, broadcasting from 0.0.0.0 to 255.255.255.255 asking for a DHCP server, with a transaction ID marking its request.",
        },
        examples: ["UDP 68 → 67"],
        hue: 210,
        icon: "pc",
      },
      {
        id: "server",
        label: {
          ar: "خادم DHCP",
          en: "DHCP server",
        },
        role: {
          ar: "يملك مجموعة العناوين",
          en: "Owns the address pool",
        },
        detail: {
          ar: "يعرض عنوانًا حرًا من مجموعته مع القناع والبوابة وخادم DNS ومدة العقد، ويحجز العرض لحظيًا حتى يقرر العميل.",
          en: "It offers a free address from its pool with mask, gateway, DNS server, and lease time, briefly holding the offer while the client decides.",
        },
        examples: ["Offer: 192.168.10.50/24"],
        hue: 180,
        icon: "server",
      },
      {
        id: "relay",
        label: {
          ar: "مرحّل DHCP Relay",
          en: "DHCP relay",
        },
        role: {
          ar: "يعبر حدود الشبكات",
          en: "Crosses subnet boundaries",
        },
        detail: {
          ar: "البث لا يعبر الموجّه، فإذا كان الخادم في شبكة أخرى يلتقط المرحّل على الموجّه الطلب ويمرره أحاديًا إلى الخادم مع عنوان شبكة العميل.",
          en: "Broadcasts do not cross routers, so if the server is on another subnet a relay on the router captures the request and forwards it unicast with the client's subnet.",
        },
        examples: ["ip helper-address"],
        hue: 150,
        icon: "router",
      },
      {
        id: "lease",
        label: {
          ar: "العقد Lease",
          en: "Lease",
        },
        role: {
          ar: "عنوان بمدة وتجديد",
          en: "Address with expiry and renewal",
        },
        detail: {
          ar: "بعد الإقرار يستخدم العميل العنوان ويفحص تعارضه بـARP، ويجدده عند نصف المدة؛ فشل التجديد حتى الانتهاء يعني بدء DORA من جديد.",
          en: "After the Ack the client uses the address, checks for conflicts with ARP, and renews at half the lease; failing renewal until expiry means starting DORA again.",
        },
        examples: ["Lease 86400s, renew at 43200s"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · Discover",
          en: "1 · Discover",
        },
        body: {
          ar: "العميل يبث: هل من خادم DHCP هنا؟ بلا عنوان مصدر حقيقي بعد.",
          en: "The client broadcasts: is there a DHCP server here? With no real source address yet.",
        },
        nodeIndex: 0,
        payload: "DHCP Discover → broadcast",
      },
      {
        title: {
          ar: "2 · Offer",
          en: "2 · Offer",
        },
        body: {
          ar: "الخادم يعرض 192.168.10.50 مع بوابة وDNS ومدة عقد، وقد يعرض أكثر من خادم فيختار العميل واحدًا.",
          en: "The server offers 192.168.10.50 with gateway, DNS, and lease time; several servers may offer and the client picks one.",
        },
        nodeIndex: 1,
        payload: "Offer 192.168.10.50",
      },
      {
        title: {
          ar: "3 · Request",
          en: "3 · Request",
        },
        body: {
          ar: "العميل يبث قبوله لعرض بعينه، فيعرف بقية الخوادم أن عروضهم رُفضت ويحررونها.",
          en: "The client broadcasts acceptance of one specific offer, so other servers know theirs were declined and release them.",
        },
        nodeIndex: 0,
        payload: "Request 192.168.10.50",
      },
      {
        title: {
          ar: "4 · Ack",
          en: "4 · Ack",
        },
        body: {
          ar: "الخادم يقرّ العقد نهائيًا، فيضبط العميل عنوانه وبوابته وDNS ويبدأ العمل.",
          en: "The server acknowledges the lease for good; the client configures address, gateway, and DNS and starts working.",
        },
        nodeIndex: 3,
        payload: "Ack ✓ lease 24h",
      },
      {
        title: {
          ar: "5 · سطح الهجوم والدفاع",
          en: "5 · Attack surface and defense",
        },
        body: {
          ar: "خادم DHCP غريب (Rogue) قد يوزع بوابة مهاجم، واستنزاف المجموعة (Starvation) يحرم الشرعيين. الدفاع: DHCP Snooping يثق بمنافذ الخوادم المعروفة فقط، مع حد معدل لكل منفذ — تدرّب في مختبر مصرح فقط.",
          en: "A rogue DHCP server can hand out an attacker's gateway, and pool starvation denies legitimate clients. Defense: DHCP snooping trusting only known server ports, with per-port rate limits—practice only in an authorized lab.",
        },
        nodeIndex: 1,
        payload: "DHCP Snooping ✓",
      },
    ],
  },
  "networking-fundamentals/tcp-udp-ports-sockets": {
    title: {
      ar: "محاكاة مصافحة TCP: ثلاث رسائل قبل أول بايت",
      en: "TCP handshake simulation: three messages before the first byte",
    },
    intro: {
      ar: "سيناريو صغير: متصفحك يفتح اتصالًا بخادم ويب مختبر على المنفذ 443. SYN ثم SYN-ACK ثم ACK، وبعدها فقط تسافر البيانات.",
      en: "A small scenario: your browser opens a connection to a lab web server on port 443. SYN, SYN-ACK, ACK—only then does data flow.",
    },
    layout: "flow",
    nodes: [
      {
        id: "client",
        label: {
          ar: "العميل Client",
          en: "Client",
        },
        role: {
          ar: "منفذ مؤقت 51024",
          en: "Ephemeral port 51024",
        },
        detail: {
          ar: "يختار نظام التشغيل منفذًا مؤقتًا ورقم تسلسل ابتدائيًا عشوائيًا، ويرسل SYN مع خيارات مثل حجم المقطع الأقصى MSS.",
          en: "The OS picks an ephemeral port and a random initial sequence number, sending SYN with options such as maximum segment size (MSS).",
        },
        examples: ["SYN seq=1000"],
        hue: 250,
        icon: "pc",
      },
      {
        id: "server",
        label: {
          ar: "الخادم Server",
          en: "Server",
        },
        role: {
          ar: "يستمع على 443",
          en: "Listening on 443",
        },
        detail: {
          ar: "يرد SYN-ACK برقم تسلسله الخاص وإقرار برقم العميل +1، ويحجز خانة اتصال نصف مفتوح حتى يكتمل الإقرار.",
          en: "It replies SYN-ACK with its own sequence number and acknowledges the client's +1, holding a half-open slot until the final ACK.",
        },
        examples: ["SYN-ACK seq=5000 ack=1001"],
        hue: 210,
        icon: "server",
      },
      {
        id: "established",
        label: {
          ar: "اتصال قائم Established",
          en: "Established",
        },
        role: {
          ar: "بيانات مرتبة موثوقة",
          en: "Ordered, reliable data",
        },
        detail: {
          ar: "بعد ACK الأخير يرسل الطرفان بيانات مرقمة، ويقرّ كلٌّ بما وصله، ويعاد إرسال الضائع، وتتحكم نافذة الاستقبال والازدحام في السرعة.",
          en: "After the final ACK both sides send numbered data, acknowledge receipt, retransmit losses, and let receive-window and congestion control set the pace.",
        },
        examples: ["PSH,ACK data", "Window scaling"],
        hue: 170,
      },
      {
        id: "close",
        label: {
          ar: "إغلاق رشيق FIN",
          en: "Graceful close FIN",
        },
        role: {
          ar: "أربع رسائل غالبًا",
          en: "Usually four messages",
        },
        detail: {
          ar: "من ينهي يرسل FIN فيقرّ الطرف ويغلق اتجاهه بـFIN خاص به ثم إقرار أخير، وتبقى حالة TIME_WAIT لحظات لالتقاط المتأخرات.",
          en: "Whoever finishes sends FIN; the peer acknowledges, closes its direction with its own FIN, then a final ACK, with TIME_WAIT lingering to catch stragglers.",
        },
        examples: ["FIN → ACK → FIN → ACK"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · SYN",
          en: "1 · SYN",
        },
        body: {
          ar: "العميل: أريد اتصالًا، تسلسلي يبدأ من 1000. لا بيانات بعد.",
          en: "Client: I want a connection, my sequence starts at 1000. No data yet.",
        },
        nodeIndex: 0,
        payload: "SYN seq=1000 →",
      },
      {
        title: {
          ar: "2 · SYN-ACK",
          en: "2 · SYN-ACK",
        },
        body: {
          ar: "الخادم: قبلت، تسلسلي 5000، وأقرّ برقمك 1001. الاتصال نصف مفتوح الآن.",
          en: "Server: accepted, my sequence is 5000, acknowledging your 1001. The connection is half-open now.",
        },
        nodeIndex: 1,
        payload: "← SYN-ACK seq=5000 ack=1001",
      },
      {
        title: {
          ar: "3 · ACK",
          en: "3 · ACK",
        },
        body: {
          ar: "العميل يقرّ برقم الخادم 5001 فيكتمل الاتصال من الطرفين وتبدأ البيانات.",
          en: "The client acknowledges the server's 5001; the connection is complete on both sides and data begins.",
        },
        nodeIndex: 2,
        payload: "ACK ack=5001 →",
      },
      {
        title: {
          ar: "4 · بيانات وإغلاق",
          en: "4 · Data and close",
        },
        body: {
          ar: "بيانات مرقمة وإقرارات وإعادة إرسال عند الفقد، ثم FIN متبادل وإقرار أخير عند الانتهاء.",
          en: "Numbered data, acknowledgments, retransmission on loss, then exchanged FINs and a final ACK at the end.",
        },
        nodeIndex: 3,
        payload: "FIN/ACK ✓",
      },
      {
        title: {
          ar: "5 · سطح الهجوم والدفاع",
          en: "5 · Attack surface and defense",
        },
        body: {
          ar: "إغراق SYN يملأ خانات نصف المفتوح بعناوين مزيفة. الدفاع: SYN Cookies وحدود معدل عند الحافة — راقب الحالات بـss على خادم مختبرك فقط.",
          en: "A SYN flood fills half-open slots with spoofed addresses. Defense: SYN cookies and edge rate limits—watch states with ss on your lab server only.",
        },
        nodeIndex: 1,
        payload: "SYN Cookies ✓",
      },
    ],
  },
  "networking-fundamentals/nat-pat-port-forwarding": {
    title: {
      ar: "محاكاة NAT/PAT: أجهزة كثيرة بعنوان عام واحد",
      en: "NAT/PAT simulation: many devices, one public address",
    },
    intro: {
      ar: "سيناريو صغير: حاسوبك 192.168.1.37 وهاتفك 192.168.1.38 يطلبان الموقع نفسه عبر موجّه بعنوان عام واحد 203.0.113.7. المنفذ هو ما يميز الردود.",
      en: "A small scenario: your computer 192.168.1.37 and phone 192.168.1.38 request the same site through a router with one public address 203.0.113.7. Ports tell the replies apart.",
    },
    layout: "topology",
    nodes: [
      {
        id: "lan",
        label: {
          ar: "أجهزة الشبكة المحلية",
          en: "LAN devices",
        },
        role: {
          ar: "عناوين خاصة RFC1918",
          en: "Private RFC1918 addresses",
        },
        detail: {
          ar: "عناوين 192.168.x.x خاصة لا تسافر على الإنترنت؛ كل جهاز يختار منفذ مصدر مؤقتًا لاتصاله.",
          en: "192.168.x.x addresses are private and never travel the internet; each device picks an ephemeral source port per connection.",
        },
        examples: ["192.168.1.37:51024", "192.168.1.38:62010"],
        hue: 210,
        icon: "pc",
      },
      {
        id: "router",
        label: {
          ar: "الموجّه وجدول NAT",
          en: "Router and NAT table",
        },
        role: {
          ar: "يبدّل المصدر ويتذكر",
          en: "Rewrites source and remembers",
        },
        detail: {
          ar: "يستبدل الموجّه عنوان المصدر الخاص بعنوانه العام ومنفذ جديد عند الحاجة، ويسجل الارتباط في جدول ترجمة ليعرف أين يعود الرد.",
          en: "The router replaces the private source with its public address and a fresh port if needed, recording the binding so it knows where replies return.",
        },
        examples: ["192.168.1.37:51024 ↔ 203.0.113.7:40001"],
        hue: 180,
        icon: "router",
      },
      {
        id: "internet",
        label: {
          ar: "الخادم البعيد",
          en: "Remote server",
        },
        role: {
          ar: "يرى عنوانًا واحدًا",
          en: "Sees one address",
        },
        detail: {
          ar: "الخادم يرى طلبين من 203.0.113.7 بمنفذين مختلفين فيرد لكل منفذ على حدة، ولا يعرف شيئًا عن شبكتك الداخلية.",
          en: "The server sees two requests from 203.0.113.7 with different ports and replies to each port separately, knowing nothing of your internal network.",
        },
        examples: ["203.0.113.7:40001", "203.0.113.7:40002"],
        hue: 150,
        icon: "cloud",
      },
      {
        id: "inbound",
        label: {
          ar: "اتصال وارد Port Forwarding",
          en: "Inbound port forwarding",
        },
        role: {
          ar: "قاعدة صريحة أو لا دخول",
          en: "Explicit rule or no entry",
        },
        detail: {
          ar: "طلب وارد بلا ارتباط سابق في الجدول يُسقط؛ تمرير المنفذ قاعدة صريحة توجه منفذًا عامًا لجهاز داخلي، وهي باب يجب تأمينه بمصادقة وتحديث.",
          en: "An inbound packet with no existing table binding is dropped; port forwarding is an explicit rule mapping a public port to an internal device—a door that must be secured with authentication and updates.",
        },
        examples: ["203.0.113.7:8443 → 192.168.1.20:443"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلبان من الداخل",
          en: "1 · Two requests from inside",
        },
        body: {
          ar: "الحاسوب والهاتف يرسلان إلى الخادم نفسه، كلٌّ بعنوانه الخاص ومنفذه المؤقت.",
          en: "Computer and phone send to the same server, each with its private address and ephemeral port.",
        },
        nodeIndex: 0,
        payload: "192.168.1.37:51024 → server",
      },
      {
        title: {
          ar: "2 · ترجمة وتسجيل",
          en: "2 · Translate and record",
        },
        body: {
          ar: "الموجّه يبدّل المصدرين إلى عنوانه العام بمنفذين مختلفين ويسجل الارتباطين في جدوله.",
          en: "The router rewrites both sources to its public address with two different ports and records both bindings.",
        },
        nodeIndex: 1,
        payload: "→ 203.0.113.7:40001 / :40002",
      },
      {
        title: {
          ar: "3 · ردود مميزة بالمنفذ",
          en: "3 · Replies told apart by port",
        },
        body: {
          ar: "الخادم يرد لكل منفذ عام، فيطابق الموجّه الرد مع جدوله ويعيده للجهاز الصحيح بعنوانه الخاص.",
          en: "The server replies to each public port; the router matches replies against its table and returns them to the right private device.",
        },
        nodeIndex: 2,
        payload: "Reply → :40001 → 192.168.1.37 ✓",
      },
      {
        title: {
          ar: "4 · وارد بلا قاعدة يُسقط",
          en: "4 · Unsolicited inbound dropped",
        },
        body: {
          ar: "حزمة واردة لمنفذ لا ارتباط له ولا قاعدة تمرير لا تجد وجهة داخلية فتُسقط — حماية جانبية لا جدار ناري كامل.",
          en: "An inbound packet to a port with no binding and no forwarding rule has no internal destination and is dropped—a side-effect shield, not a full firewall.",
        },
        nodeIndex: 3,
        payload: "No binding → drop",
      },
      {
        title: {
          ar: "5 · سطح الهجوم والدفاع",
          en: "5 · Attack surface and defense",
        },
        body: {
          ar: "منفذ ممرر لخدمة ضعيفة باب مفتوح للعالم. الدفاع: مرّر أقل ما يمكن، وفضّل VPN للوصول الداخلي، وحدّث الخدمة المكشوفة وراقب سجلاتها.",
          en: "A forwarded port to a weak service is a door open to the world. Defense: forward as little as possible, prefer VPN for internal access, and patch and monitor any exposed service.",
        },
        nodeIndex: 3,
        payload: "VPN > port forward ✓",
      },
    ],
  },
  "networking-fundamentals/routing-switching-vlans": {
    title: {
      ar: "محاكاة قرار التوجيه: أي طريق تأخذ الحزمة؟",
      en: "Routing decision simulation: which road does the packet take?",
    },
    intro: {
      ar: "سيناريو صغير: حزمة من شبكتك إلى 198.51.100.25 تصل موجّهًا بثلاثة طرق مرشحة. أطول بادئة مطابقة أولًا، ثم الأفضلية الإدارية، ثم التكلفة.",
      en: "A small scenario: a packet from your network to 198.51.100.25 reaches a router with three candidate routes. Longest prefix first, then administrative distance, then metric.",
    },
    layout: "topology",
    nodes: [
      {
        id: "packet",
        label: {
          ar: "الحزمة Packet",
          en: "Packet",
        },
        role: {
          ar: "وجهة 198.51.100.25",
          en: "Destination 198.51.100.25",
        },
        detail: {
          ar: "الموجّه ينظر لعنوان IP الوجهة فقط في قراره، لا لعنوان MAC الذي كان للتسليم المحلي وانتهى دوره عند وصول الإطار إليه.",
          en: "The router decides by destination IP only, not by the MAC address, whose local-delivery job ended when the frame reached it.",
        },
        examples: ["Dst 198.51.100.25"],
        hue: 250,
        icon: "pc",
      },
      {
        id: "table",
        label: {
          ar: "جدول التوجيه Routing Table",
          en: "Routing table",
        },
        role: {
          ar: "مرشحون متعددون",
          en: "Several candidates",
        },
        detail: {
          ar: "الجدول فيه طريق افتراضي 0.0.0.0/0 وطريق 198.51.100.0/24 وطريق أدق 198.51.100.0/25؛ كلها تطابق الوجهة لكن بدقة مختلفة.",
          en: "The table holds a default 0.0.0.0/0, a 198.51.100.0/24, and a sharper 198.51.100.0/25; all match the destination with different precision.",
        },
        examples: ["0.0.0.0/0", "198.51.100.0/24", "198.51.100.0/25"],
        hue: 210,
        icon: "router",
      },
      {
        id: "decision",
        label: {
          ar: "القرار Decision",
          en: "Decision",
        },
        role: {
          ar: "أطول بادئة تفوز",
          en: "Longest prefix wins",
        },
        detail: {
          ar: "القاعدة الأولى أطول بادئة مطابقة: /25 أدق من /24 ومن الافتراضي فيفوز. عند تساوي البادئة تقارن الأفضلية الإدارية لمصدر الطريق ثم تكلفته.",
          en: "First rule is longest-prefix match: /25 is sharper than /24 and the default, so it wins. Equal prefixes then compare administrative distance of the route source, then metric.",
        },
        examples: ["Longest prefix → AD → metric"],
        hue: 170,
      },
      {
        id: "forward",
        label: {
          ar: "تمرير وإطار جديد",
          en: "Forward with a new frame",
        },
        role: {
          ar: "MAC جديد وTTL أقل",
          en: "New MAC, TTL decremented",
        },
        detail: {
          ar: "ينقص الموجّه TTL بواحد، ويبني إطارًا جديدًا بعنوان MAC للقفزة التالية، ويبقى IP الوجهة كما هو حتى النهاية.",
          en: "The router decrements TTL by one, builds a new frame with the next hop's MAC, and the destination IP stays unchanged to the end.",
        },
        examples: ["TTL 64 → 63", "New L2 header"],
        hue: 130,
        icon: "switch",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وصول الحزمة",
          en: "1 · Packet arrives",
        },
        body: {
          ar: "إطار موجه لموجّهك يحمل حزمة وجهتها 198.51.100.25؛ يُفك الإطار ويبدأ قرار الطبقة الثالثة.",
          en: "A frame addressed to your router carries a packet for 198.51.100.25; the frame is stripped and the layer-3 decision begins.",
        },
        nodeIndex: 0,
        payload: "Dst 198.51.100.25",
      },
      {
        title: {
          ar: "2 · مطابقة الجدول",
          en: "2 · Table lookup",
        },
        body: {
          ar: "ثلاثة طرق تطابق الوجهة: الافتراضي و/24 و/25. لا يختار الموجّه الأسرع ظاهريًا بل الأدق وصفًا.",
          en: "Three routes match the destination: default, /24, and /25. The router picks not the apparently fastest but the most specific.",
        },
        nodeIndex: 1,
        payload: "3 matches",
      },
      {
        title: {
          ar: "3 · أطول بادئة",
          en: "3 · Longest prefix",
        },
        body: {
          ar: "‎/25‎ يصف نصف شبكة /24 التي فيها الوجهة فيفوز، ويحدد القفزة التالية وواجهة الخروج.",
          en: "The /25 describes the half of the /24 containing the destination, so it wins and sets the next hop and exit interface.",
        },
        nodeIndex: 2,
        payload: "/25 wins → next hop",
      },
      {
        title: {
          ar: "4 · تمرير",
          en: "4 · Forward",
        },
        body: {
          ar: "TTL ينقص، وإطار جديد بMAC القفزة التالية، والحزمة تكمل رحلتها نحو الوجهة نفسها.",
          en: "TTL decrements, a new frame carries the next hop's MAC, and the packet continues toward the same destination.",
        },
        nodeIndex: 3,
        payload: "TTL-1 → next hop ✓",
      },
      {
        title: {
          ar: "5 · سطح الهجوم والدفاع",
          en: "5 · Attack surface and defense",
        },
        body: {
          ar: "طريق أدق مزيف قد يخطف حركة (Route Hijack) إن قُبل من مصدر غير موثوق. الدفاع: مصادقة بروتوكولات التوجيه، وترشيح الطرق المقبولة، ومراقبة تغيّرات الجدول — في مختبر مصرح.",
          en: "A fake more-specific route can hijack traffic if accepted from an untrusted source. Defense: routing-protocol authentication, filtering accepted routes, and monitoring table changes—in an authorized lab.",
        },
        nodeIndex: 2,
        payload: "Route filtering ✓",
      },
    ],
  },
};
