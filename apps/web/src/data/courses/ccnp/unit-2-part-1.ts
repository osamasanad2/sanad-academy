import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "ccnp-routing-table-cef",
    titleAr:
      "جدول التوجيه (Routing Table) وإعادة التوجيه السريعة (CEF): كيف يقرر الموجّه",
    titleEn: "The routing table and CEF: how a router decides",
    summaryAr:
      "قلب CCNP التوجيهي: كيف يختار الموجّه مسارًا من آلاف الاحتمالات في أجزاء من الثانية. ندرس بنية جدول التوجيه وترتيب الاختيار: أطول تطابق بادئة (Longest Prefix Match) ثم المسافة الإدارية (Administrative Distance) ثم المقياس (Metric)، وقاعدة بيانات إعادة التوجيه FIB وجدول التجاور Adjacency في CEF، وتوازن الحمل ECMP، مع مختبر Packet Tracer يتتبع قرارات جدول حقيقي.",
    summaryEn:
      "The routing heart of CCNP: how a router chooses a path from thousands of options in fractions of a second. We study routing-table structure and selection order—longest prefix match, then administrative distance, then metric—the FIB and adjacency table in CEF, and ECMP load balancing, with a Packet Tracer lab tracing real table decisions.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc1812",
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
      "شرح ترتيب اختيار المسار: أطول بادئة ثم مسافة إدارية ثم مقياس.",
      "قراءة جدول توجيه كامل وتفسير رموزه ومصادر مساراته.",
      "شرح CEF: جدول FIB للقرار وجدول Adjacency لمعلومات الإطار التالي.",
      "تطبيق توازن حمل ECMP وفهم حدود تجزئته للتدفقات.",
      "تتبع قرارات توجيه في Packet Tracer بمسارات متداخلة ومتنافسة.",
    ],
    objectivesEn: [
      "Explain path selection order: longest prefix, then administrative distance, then metric.",
      "Read a full routing table and interpret its codes and route sources.",
      "Explain CEF: FIB for decisions, adjacency table for next-hop frame information.",
      "Apply ECMP load balancing and understand its flow-hashing limits.",
      "Trace routing decisions in Packet Tracer with overlapping, competing routes.",
    ],
    explanationAr: [
      "حين تصل حزمة يبحث الموجّه عن وجهتها في جدول التوجيه (Routing Table) بقاعدة صارمة الترتيب: أولًا أطول تطابق بادئة (Longest Prefix Match) — المسار الأكثر تحديدًا يفوز دائمًا مهما كان مصدره، فمسار /24 يهزم /16 والافتراضي /0. إن تساوت البادئة تنافست المصادر بالمسافة الإدارية (Administrative Distance): المتصل مباشرة 0، والثابت 1، وEIGRP الداخلي 90، وOSPF ‏110، وRIP ‏120، وEIGRP الخارجي 170. إن تساوى المصدر حسم المقياس (Metric) الخاص بكل بروتوكول.",
      "الجدول الذي تقرأه بأمر show ip route هو قاعدة معلومات التوجيه (RIB) التي تبنيها البروتوكولات، لكن تمرير الحزم الفعلي يستخدم CEF: قاعدة FIB نسخة مهيأة للبحث السريع بأطول بادئة، وجدول التجاور (Adjacency Table) يحمل معلومات إعادة كتابة الإطار للخطوة التالية (MAC التالي والواجهة) جاهزة، فلا بحث ARP عند كل حزمة. فصل القرار عن إعادة الكتابة هو سر سرعة الموجّهات الحديثة.",
      "إن تساوى كل شيء أمكن توازن الحمل متساوي التكلفة (ECMP): مسارات كثيرة في الجدول وتجزئة تدفقات عليها حفاظًا على الترتيب. فهم الترتيب الثلاثي يفسر ألغازًا كثيرة: مسار ثابت لا يعمل لأن بادئة أطول من بروتوكول ديناميكي تسبقه، أو مسار OSPF يخسر أمام ثابت بمسافة إدارية أقل رغم أن الديناميكي أصح.",
    ],
    explanationEn: [
      "When a packet arrives, the router searches its destination in the routing table by strict order: first longest prefix match—the most specific route always wins whatever its source, so /24 beats /16 and the default /0. If prefixes tie, sources compete by administrative distance: connected 0, static 1, internal EIGRP 90, OSPF 110, RIP 120, external EIGRP 170. If the source ties, each protocol's own metric decides.",
      "The table you read with show ip route is the RIB built by protocols, but actual packet forwarding uses CEF: the FIB is a copy optimized for fast longest-prefix lookup, and the adjacency table holds ready next-hop frame-rewrite information (next MAC and interface), so no ARP lookup per packet. Separating decision from rewrite is the secret of modern router speed.",
      "If everything ties, equal-cost multipath (ECMP) is possible: multiple routes in the table with flow hashing across them to preserve ordering. Understanding the three-step order explains many puzzles: a static route not working because a longer dynamic prefix precedes it, or an OSPF route losing to a static with lower administrative distance even though dynamic is healthier.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة جدول توجيه بعيون محترف (Reading the Table)",
          en: "Reading the table like a professional",
        },
        paragraphs: {
          ar: [
            "كل سطر يجيب أربعة أسئلة: ما الشبكة وبادئتها؟ من أين تعلمها الموجّه؟ ما ثقتها ومقياسها؟ وما الخطوة التالية وواجهة الخروج؟ رموز المصدر (C متصل، S ثابت، O ‏OSPF، D ‏EIGRP، B ‏BGP) والمسافة/المقياس بين قوسين وعمر المسار، كلها قصة صحة الشبكة في شاشة واحدة.",
            "أدوات التحقق المتدرجة: show ip route لشبكة محددة، وshow ip cef لما سيمرر فعليًا، وshow adjacency للتجاور، وtraceroute لإثبات المسار الحي. لا تكتفِ بوجود مسار في الجدول؛ أثبت أنه المسار المستخدم.",
          ],
          en: [
            "Every line answers four questions: what network and prefix? Where did the router learn it? What are its trust and metric? What is the next hop and exit interface? Source codes (C connected, S static, O OSPF, D EIGRP, B BGP), distance/metric in brackets, and route age tell the network's health story on one screen.",
            "Graduated verification tools: show ip route for a specific network, show ip cef for what actually forwards, show adjacency for adjacencies, and traceroute to prove the live path. Never settle for a route existing in the table; prove it is the route used.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "show ip route 10.10.20.0\nshow ip cef 10.10.20.5 detail\nshow adjacency detail\ntraceroute 10.10.20.5",
          explanation: {
            ar: "من الجدول إلى التمرير الفعلي إلى المسار الحي، تحقق متدرج.",
            en: "From table to actual forwarding to live path: graduated verification.",
          },
          expectedOutput:
            'Routing entry for 10.10.20.0/24\n  Known via "ospf 1", distance 110, metric 20, type intra area\n  Routing Descriptor Blocks:\n  * 10.10.255.2, from 10.10.255.2, via GigabitEthernet0/1',
        },
        table: {
          title: {
            ar: "المسافات الإدارية (Administrative Distances)",
            en: "Administrative distances",
          },
          headers: {
            ar: ["المصدر (Source)", "المسافة (Distance)", "ملاحظة (Note)"],
            en: ["Source", "Distance", "Note"],
          },
          rows: [
            {
              cellsAr: ["متصل (Connected)", "0", "لا ينافس"],
              cellsEn: ["Connected", "0", "Unbeatable"],
            },
            {
              cellsAr: ["ثابت (Static)", "1", "يهزم الديناميكي عادة"],
              cellsEn: ["Static", "1", "Usually beats dynamic"],
            },
            {
              cellsAr: [
                "EIGRP داخلي (Internal)",
                "90",
                "أوثق الديناميكيات هنا",
              ],
              cellsEn: ["EIGRP internal", "90", "Most trusted dynamic here"],
            },
            {
              cellsAr: ["OSPF", "110", "معيار واسع"],
              cellsEn: ["OSPF", "110", "Widely standard"],
            },
            {
              cellsAr: ["BGP خارجي (eBGP)", "20", "بين الأنظمة المستقلة"],
              cellsEn: ["eBGP", "20", "Between autonomous systems"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: مسارات متنافسة (Packet Tracer Lab)",
          en: "Packet Tracer lab: competing routes",
        },
        paragraphs: {
          ar: [
            "ابنِ ثلاثة موجّهات بمثلث روابط وشبكة وجهة تصلها مسارات متداخلة: افتراضي و/16 ثابت و/24 ديناميكي. تنبأ بالمسار الفائز لكل وجهة قبل الفحص، ثم تحقق بـ show ip route وtraceroute، ثم عطّل المسار الفائز وراقب البديل يستلم.",
            "أضف مسارين متساويي التكلفة ولاحظ ECMP في الجدول، وجرّب رفع مسافة مسار ثابت عائم (Floating Static) ليكون احتياطيًا فقط، ووثّق تنبؤاتك ونتائجها.",
          ],
          en: [
            "Build three routers in a triangle with a destination network reached by overlapping routes: default, static /16, and dynamic /24. Predict the winning path per destination before checking, verify with show ip route and traceroute, then disable the winner and watch the alternative take over.",
            "Add two equal-cost routes and observe ECMP in the table, try raising a floating static route's distance to be backup-only, and document predictions versus results.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تنبأ قبل أن تفحص (Predict First)",
            en: "Predict before you check",
          },
          body: {
            ar: "كتابة المسار المتوقع وسببه قبل أمر العرض تحوّل المختبر من مشاهدة إلى اختبار فهم حقيقي.",
            en: "Writing the expected path and its reason before the show command turns a lab from watching into a real understanding test.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ثابت لا يعمل وسببه بادئة أطول (Longer Prefix Wins)",
          en: "Longer prefix wins",
        },
        body: {
          ar: "مسار ثابت /16 نحو وجهة يغطيها مسار ديناميكي /24 لن يُستخدم أبدًا لتلك الوجهة؛ الأطول يسبق المسافة الإدارية.",
          en: "A static /16 toward a destination covered by a dynamic /24 will never be used for it; longest prefix precedes administrative distance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مسار في الجدول لا يعني تمريرًا سليمًا (Route ≠ Forwarding)",
          en: "Route does not equal forwarding",
        },
        body: {
          ar: "تجاور ناقص أو واجهة خروج معطلة قد يبقي المسار ظاهرًا والحزم تسقط؛ تحقق بـ CEF وtraceroute.",
          en: "Missing adjacency or a broken exit interface can keep the route visible while packets drop; verify with CEF and traceroute.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مسار افتراضي نحو مكان خاطئ (Wrong Default)",
          en: "Wrong default route",
        },
        body: {
          ar: "افتراضي واحد خاطئ يرسل كل المجهول إلى شبكة غير مقصودة، تسربًا أو انقطاعًا صامتًا.",
          en: "One wrong default sends all unknown traffic to an unintended network: leakage or silent outage.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنبؤ بمسارات متنافسة (Route Prediction)",
          en: "Exercise 1: predict competing routes",
        },
        prompt: {
          ar: "جدول فيه: افتراضي عبر A، و10.0.0.0/8 ثابت عبر B، و10.10.0.0/16 OSPF عبر C، و10.10.20.0/24 EIGRP عبر D. حدد مسار وجهات: 10.10.20.5 و10.10.30.5 و10.20.1.1 و8.8.8.8 مع التعليل.",
          en: "A table has: default via A, 10.0.0.0/8 static via B, 10.10.0.0/16 OSPF via C, 10.10.20.0/24 EIGRP via D. Determine paths for 10.10.20.5, 10.10.30.5, 10.20.1.1, and 8.8.8.8 with reasoning.",
        },
        requirements: {
          ar: [
            "تطبيق أطول بادئة لكل وجهة",
            "تعليل مكتوب لا إجابة فقط",
            "حالة سقوط مسار D وإعادة التنبؤ",
          ],
          en: [
            "Apply longest prefix per destination",
            "Written reasoning, not just answers",
            "Re-predict if path D fails",
          ],
        },
        hint: {
          ar: "قارن البادئات المطابقة فقط، والمسافة لا تدخل إلا عند التساوي.",
          en: "Compare only matching prefixes; distance enters only on ties.",
        },
        solution: {
          language: "text",
          code: "10.10.20.5 -> /24 EIGRP via D (longest)\n10.10.30.5 -> /16 OSPF via C\n10.20.1.1  -> /8 static via B\n8.8.8.8    -> default via A\nIf D fails: 10.10.20.5 falls back to /16 via C",
          explanation: {
            ar: "أطول بادئة تحسم قبل أي اعتبار آخر.",
            en: "Longest prefix decides before any other consideration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مسار ثابت عائم احتياطي (Floating Static)",
          en: "Exercise 2: floating static backup",
        },
        prompt: {
          ar: "صمّم احتياطًا بمسار ثابت لا يعمل إلا عند سقوط OSPF نحو فرع، وهيّئه واختبره في Packet Tracer.",
          en: "Design backup with a static route active only when OSPF toward a branch fails; configure and test it in Packet Tracer.",
        },
        requirements: {
          ar: [
            "مسافة إدارية أعلى من OSPF",
            "اختبار سقوط واستعادة موثق",
            "منع حلقة عند عودة OSPF",
          ],
          en: [
            "Administrative distance higher than OSPF",
            "Documented failure and recovery test",
            "No loop when OSPF returns",
          ],
        },
        hint: {
          ar: "المسافة 120 تجعل الثابت يطفو خلف OSPF ‏110.",
          en: "Distance 120 floats the static behind OSPF 110.",
        },
        solution: {
          language: "ios",
          code: "ip route 10.20.0.0 255.255.0.0 10.10.255.9 120\nshow ip route 10.20.0.0\n! OSPF route present normally; static appears only on OSPF loss",
          explanation: {
            ar: "العائم احتياطي صامت حتى لحظة الحاجة.",
            en: "The floating route is silent backup until the moment of need.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترتيب القرار: أطول بادئة، ثم مسافة إدارية، ثم مقياس.",
      "RIB يبنيه البروتوكول وFIB يمرر الحزم وAdjacency يعيد كتابة الإطار.",
      "ECMP يوازن التدفقات لا التدفق الواحد.",
      "أثبت المسار المستخدم لا مجرد وجود مسار.",
    ],
    takeawaysEn: [
      "Decision order: longest prefix, then administrative distance, then metric.",
      "Protocols build the RIB, FIB forwards packets, adjacency rewrites frames.",
      "ECMP balances flows, not a single flow.",
      "Prove the used path, not merely a route's existence.",
    ],
    glossary: [
      {
        term: "أطول تطابق بادئة (Longest Prefix Match)",
        definition: {
          ar: "فوز المسار الأكثر تحديدًا للوجهة دائمًا.",
          en: "The most specific route to a destination always wins.",
        },
      },
      {
        term: "المسافة الإدارية (Administrative Distance)",
        definition: {
          ar: "ثقة مصدر المسار عند تساوي البادئة.",
          en: "Route-source trust when prefixes tie.",
        },
      },
      {
        term: "قاعدة إعادة التوجيه (FIB)",
        definition: {
          ar: "نسخة CEF المهيأة لبحث التمرير السريع.",
          en: "CEF's copy optimized for fast forwarding lookup.",
        },
      },
      {
        term: "المسار العائم (Floating Static)",
        definition: {
          ar: "ثابت بمسافة عالية يعمل احتياطيًا فقط.",
          en: "A high-distance static acting only as backup.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Route choice: longest prefix -> admin distance -> metric\n! verify forwarding, not just table: show ip cef / traceroute",
    quiz: [
      {
        questionAr: "وجهة يغطيها ثابت /16 وديناميكي /24. الفائز؟",
        questionEn:
          "A destination covered by static /16 and dynamic /24. Winner?",
        optionsAr: [
          "الديناميكي لأطول بادئة",
          "الأقدم في الجدول",
          "الافتراضي",
          "الثابت لمسافته الأقل",
        ],
        optionsEn: [
          "Dynamic, longest prefix",
          "Oldest in table",
          "The default",
          "Static, lower distance",
        ],
        answer: 0,
        explanationAr: "أطول بادئة تسبق المسافة الإدارية دائمًا.",
        explanationEn:
          "Longest prefix always precedes administrative distance.",
      },
      {
        questionAr: "مساران بنفس البادئة: OSPF وEIGRP داخلي. الفائز بالمسافة؟",
        questionEn:
          "Two routes, same prefix: OSPF and internal EIGRP. Distance winner?",
        optionsAr: ["OSPF ‏110", "EIGRP ‏90", "يتساويان", "الأعلى مقياسًا"],
        optionsEn: ["OSPF 110", "EIGRP 90", "They tie", "Higher metric"],
        answer: 1,
        explanationAr: "المسافة الأقل أوثق: EIGRP الداخلي 90 قبل OSPF ‏110.",
        explanationEn:
          "Lower distance is more trusted: internal EIGRP 90 before OSPF 110.",
      },
      {
        questionAr: "جدول التجاور في CEF يحمل أساسًا:",
        questionEn: "CEF's adjacency table mainly holds:",
        optionsAr: [
          "مفاتيح تشفير",
          "سياسات QoS",
          "معلومات إعادة كتابة إطار الخطوة التالية",
          "سجلات DNS",
        ],
        optionsEn: [
          "Encryption keys",
          "QoS policy",
          "Next-hop frame-rewrite information",
          "DNS records",
        ],
        answer: 2,
        explanationAr: "التجاور يجهز MAC التالي والواجهة دون بحث ARP لكل حزمة.",
        explanationEn:
          "Adjacency readies next MAC and interface without per-packet ARP.",
      },
      {
        questionAr: "مسار ثابت عائم بمسافة 120 خلف OSPF يعني:",
        questionEn: "A floating static at distance 120 behind OSPF means:",
        optionsAr: [
          "يلغي OSPF",
          "يوازن الحمل معه",
          "يعمل دائمًا",
          "يظهر فقط عند سقوط مسار OSPF",
        ],
        optionsEn: [
          "Cancels OSPF",
          "Load-balances with it",
          "Always active",
          "Appears only when the OSPF route falls",
        ],
        answer: 3,
        explanationAr: "مسافة أعلى من 110 تجعله احتياطيًا صامتًا.",
        explanationEn: "Higher than 110 makes it silent backup.",
      },
    ],
  },
  {
    slug: "ccnp-eigrp",
    titleAr: "بروتوكول EIGRP: مقياس مركب ومسارات احتياطية جاهزة وتلخيص دقيق",
    titleEn:
      "EIGRP: composite metric, ready backup paths, and precise summarization",
    summaryAr:
      "بروتوكول توجيه هجين سريع التقارب: ندرس مقياسه المركب من عرض النطاق والتأخير، وخوارزمية DUAL والمسافة المعلنة والممكنة وشرط الجدوى، والخلف والخلف الممكن (Successor/Feasible Successor) لشفاء فوري بلا إعادة حساب، والتلخيص اليدوي عند أي واجهة، والاستعلامات العالقة وحدودها، مع مختبر Packet Tracer يسقط مسارًا ويراقب الشفاء الفوري.",
    summaryEn:
      "A fast-converging hybrid routing protocol: its composite metric from bandwidth and delay, the DUAL algorithm with reported/feasible distance and the feasibility condition, successor and feasible successor for instant healing without recomputation, manual summarization at any interface, and stuck-in-active queries and their limits—with a Packet Tracer lab dropping a path and watching instant recovery.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc7868",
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
      "حساب مقياس EIGRP المركب من عرض النطاق والتأخير وفهم أوزانه.",
      "شرح DUAL وشرط الجدوى ودور الخلف الممكن في الشفاء الفوري.",
      "تهيئة EIGRP بمصادقة وتلخيص يدوي وواجهات سلبية (Passive).",
      "تشخيص استعلام عالق (Stuck-in-Active) وحدود نطاق الاستعلام.",
      "إسقاط مسار رئيسي في Packet Tracer وقياس شفاء الخلف الممكن.",
    ],
    objectivesEn: [
      "Compute EIGRP's composite metric from bandwidth and delay and understand its weights.",
      "Explain DUAL, the feasibility condition, and feasible successor instant healing.",
      "Configure EIGRP with authentication, manual summarization, and passive interfaces.",
      "Diagnose stuck-in-active queries and query-scope limits.",
      "Drop a primary path in Packet Tracer and measure feasible-successor recovery.",
    ],
    explanationAr: [
      "EIGRP بروتوكول متجه مسافة متقدم: كل موجّه يعرف مسافاته إلى الوجهات عبر جيرانه، لكنه يحتفظ بجدول طوبولوجيا (Topology Table) بكل الاحتمالات لا الفائز فقط. مقياسه مركب افتراضيًا من أضيق عرض نطاق على المسار ومجموع التأخير، فيفضّل روابط سريعة قليلة التأخير بوعي فيزيائي لا بعدّ قفزات أعمى كـRIP.",
      "خوارزمية DUAL تحسب المسافة الممكنة (Feasible Distance) أفضل مسافة معروفة، وتقبل جارًا خلفًا ممكنًا (Feasible Successor) إن كانت مسافته المعلنة (Reported Distance) أقل من مسافتنا الممكنة — شرط جدوى يضمن خلو الحلقة. عند سقوط الخلف (Successor) يرقى الخلف الممكن فورًا بلا استعلامات ولا إعادة حساب، فيكون الشفاء بزمن كشف السقوط فقط. إن غاب خلف ممكن بدأت استعلامات نشطة قد تعلق (Stuck-in-Active) في شبكات واسعة بلا حدود تلخيص.",
      "مزايا عملية: تلخيص يدوي عند أي واجهة لا عند حدود مناطق فقط، وواجهات سلبية نحو المستخدمين، ومصادقة رسائل، وتقارب سريع. حدوده: انتشار تاريخي مرتبط بمصنّع واحد رغم توثيقه RFC 7868، وضرورة ضبط نطاق الاستعلام بالتلخيص والترشيح في الشبكات الكبيرة.",
    ],
    explanationEn: [
      "EIGRP is an advanced distance-vector protocol: each router knows distances to destinations via neighbors but keeps a topology table of all options, not only the winner. Its metric composites by default the narrowest bandwidth on the path and total delay, preferring fast low-delay links with physical awareness, not RIP's blind hop counting.",
      "The DUAL algorithm computes feasible distance, the best known distance, and accepts a neighbor as feasible successor if its reported distance is less than our feasible distance—a feasibility condition guaranteeing loop freedom. When the successor falls, the feasible successor promotes instantly with no queries or recomputation, so healing takes only failure-detection time. Without a feasible successor, active queries begin and can stick in wide networks without summarization boundaries.",
      "Practical strengths: manual summarization at any interface, not only area borders; passive interfaces toward users; message authentication; fast convergence. Limits: historically single-vendor spread despite RFC 7868 documentation, and the need to bound query scope with summarization and filtering in large networks.",
    ],
    sections: [
      {
        title: {
          ar: "تهيئة مؤسسية آمنة (Enterprise Configuration)",
          en: "Enterprise configuration",
        },
        paragraphs: {
          ar: [
            "رقم نظام مستقل (AS) واحد متفق عليه، وشبكات معلنة بدقة لا بإعلانات واسعة، وواجهات سلبية نحو LAN المستخدمين، ومصادقة بمفتاح من خزنة، وتلخيص يدوي عند حدود المباني. عرض النطاق المعلن على الواجهة يجب أن يطابق الحقيقة وإلا كذب المقياس واختار مسارات وهمية السرعة.",
            "التحقق بثلاثة جداول: جيران (Neighbors) بحالتهم، وطوبولوجيا بخلف وخلف ممكن، وجدول توجيه بالفائز. غياب خلف ممكن لوجهة حرجة ملاحظة تصميمية تستحق معالجة قبل العطل.",
          ],
          en: [
            "One agreed AS number, precisely advertised networks not broad statements, passive interfaces toward user LANs, keyed authentication from a vault, and manual summarization at building boundaries. Interface bandwidth statements must match reality or the metric lies and chooses fictitiously fast paths.",
            "Verify with three tables: neighbors and state, topology with successor and feasible successor, and routing table winner. A critical destination without a feasible successor is a design finding worth fixing before failure.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "router eigrp 100\n eigrp router-id 10.10.255.1\n network 10.10.0.0 0.0.255.255\n passive-interface GigabitEthernet0/5\n no auto-summary\ninterface GigabitEthernet0/1\n ip summary-address eigrp 100 10.10.0.0 255.255.0.0\n! Verify\nshow ip eigrp neighbors\nshow ip eigrp topology",
          explanation: {
            ar: "نظام مستقل وواجهة سلبية وتلخيص يدوي وتحقق بالجيران والطوبولوجيا.",
            en: "AS number, passive interface, manual summary, neighbor/topology verification.",
          },
          expectedOutput:
            "P 10.10.20.0/24, 1 successors, FD is 28160\n        via 10.10.255.2 (28160/25600), GigabitEthernet0/1\n        via 10.10.255.3 (30720/28160), GigabitEthernet0/2",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: شفاء فوري (Packet Tracer Lab)",
          en: "Packet Tracer lab: instant healing",
        },
        paragraphs: {
          ar: [
            "ابنِ مثلث موجّهات EIGRP وشبكة وجهة بخلف وخلف ممكن موثقين من جدول الطوبولوجيا. شغّل ping مستمرًا وعطّل رابط الخلف وراقب فقدانًا شبه معدوم وترقية الخلف الممكن، ثم عطّل المسارين وراقب الاستعلام النشط وسلوك الشبكة.",
            "جرّب تلخيصًا عند واجهة مبنى وراقب اختفاء التفاصيل خلفه من جداول الجيران، ووثّق أثره في نطاق الاستعلام عند سقوط شبكة داخلية.",
          ],
          en: [
            "Build an EIGRP router triangle and a destination network with documented successor and feasible successor from the topology table. Run continuous ping, disable the successor link, watch near-zero loss and feasible-successor promotion, then disable both paths and observe active querying behavior.",
            "Try summarization at a building interface and watch details behind it vanish from neighbor tables, documenting its effect on query scope when an internal network falls.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "عرض نطاق وهمي (Fictitious Bandwidth)",
            en: "Fictitious bandwidth",
          },
          body: {
            ar: "أمر bandwidth على واجهة لا يغير سرعتها بل يخبر بروتوكولات التوجيه؛ قيمة خاطئة تصنع مقياسًا كاذبًا ومسارات غبية.",
            en: "The bandwidth command does not change interface speed; it informs routing protocols. A wrong value makes a lying metric and foolish paths.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استعلام عالق بلا حدود (Unbounded Queries)",
          en: "Unbounded queries",
        },
        body: {
          ar: "شبكة EIGRP واسعة بلا تلخيص تنشر استعلام سقوط شبكة إلى الجميع وقد تعلق موجّهات بانتظار ردود.",
          en: "A wide EIGRP network without summarization spreads a network-loss query to everyone and can stick routers awaiting replies.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعلان شبكات واسع (Broad Network Statements)",
          en: "Broad network statements",
        },
        body: {
          ar: "إعلان 10.0.0.0 دفعة واحدة يشغّل EIGRP على واجهات مستخدمين لم تقصدها؛ الدقة أو الواجهات السلبية واجبة.",
          en: "Advertising 10.0.0.0 at once enables EIGRP on unintended user interfaces; precision or passive interfaces are mandatory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "جيران بلا مصادقة (Unauthenticated Neighbors)",
          en: "Unauthenticated neighbors",
        },
        body: {
          ar: "أي جهاز يعلن EIGRP بلا مصادقة قد يحقن مسارات مزيفة تعيد توجيه حركة الشركة.",
          en: "Any device speaking EIGRP without authentication can inject false routes redirecting company traffic.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حساب مقياس واختيار خلف (Metric Calculation)",
          en: "Exercise 1: metric and successor choice",
        },
        prompt: {
          ar: "مساران لوجهة: أضيق عرض نطاق 100Mbps وتأخير كلي 2000µs، وآخر 1Gbps وتأخير 5000µs. احسب المقياسين الافتراضيين وحدد الخلف والخلف الممكن بشروطه.",
          en: "Two paths to a destination: narrowest bandwidth 100Mbps, total delay 2000µs; another 1Gbps, delay 5000µs. Compute default metrics and determine successor and feasible successor with conditions.",
        },
        requirements: {
          ar: [
            "صيغة المقياس الافتراضية مطبقة بأرقام",
            "شرط جدوى متحقق أو مرفوض بتعليل",
            "أثر تغيير أوزان المقياس مناقش",
          ],
          en: [
            "Default metric formula applied numerically",
            "Feasibility condition verified or rejected with reasoning",
            "Effect of changing metric weights discussed",
          ],
        },
        hint: {
          ar: "المقياس = 256 × (10^7/أضيق Mbps + مجموع التأخير بعشرات µs).",
          en: "Metric = 256 × (10^7/narrowest Mbps + total delay in tens of µs).",
        },
        solution: {
          language: "text",
          code: "Path A: 256*(10^7/100000kbps=100 + 200) = 256*300 = 76800\nPath B: 256*(10^7/1000000=10 + 500) = 256*510 = 130560\nSuccessor = A (lower FD). B feasible only if its RD < FD 76800.",
          explanation: {
            ar: "عرض النطاق الضيق قد يهزم تأخيرًا أقل في المقياس المركب.",
            en: "Narrow bandwidth can outweigh lower delay in the composite metric.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص جار لا يتشكل (Neighbor Not Forming)",
          en: "Exercise 2: diagnose a neighbor not forming",
        },
        prompt: {
          ar: "موجّهان EIGRP متصلان ولا جيرة بينهما. شخّص بمنهج: AS، شبكات معلنة، واجهات سلبية، مصادقة، MTU/عناوين.",
          en: "Two connected EIGRP routers form no adjacency. Diagnose methodically: AS, advertised networks, passive interfaces, authentication, addressing.",
        },
        requirements: {
          ar: [
            "فحص مرتب من الأساسي إلى الأمني",
            "أوامر عرض لكل فرضية",
            "إصلاح وتحقق بجدول الجيران",
          ],
          en: [
            "Ordered checks from basic to security",
            "Show commands per hypothesis",
            "Fix verified by neighbor table",
          ],
        },
        hint: {
          ar: "رقم AS مختلف أشهر سبب صامت.",
          en: "A mismatched AS number is the most famous silent cause.",
        },
        solution: {
          language: "ios",
          code: "show ip eigrp neighbors\nshow ip protocols | include EIGRP|Routing|Passive\nshow running-config | section router eigrp\n! Align AS, networks, passive list, and key chain on both sides",
          explanation: {
            ar: "الجيرة لا تتشكل إلا بتطابق كل شروطها معًا.",
            en: "Adjacency forms only when all its conditions match together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقياس EIGRP مركب من عرض نطاق وتأخير لا عدّ قفزات.",
      "شرط الجدوى يجهز خلفًا ممكنًا لشفاء فوري بلا حلقات.",
      "التلخيص اليدوي يحد نطاق الاستعلام ويمنع التعليق.",
      "مصادقة وواجهات سلبية جزء من التهيئة لا إضافات.",
    ],
    takeawaysEn: [
      "EIGRP's metric composites bandwidth and delay, not hop count.",
      "The feasibility condition readies a feasible successor for instant loop-free healing.",
      "Manual summarization bounds query scope and prevents sticking.",
      "Authentication and passive interfaces are part of configuration, not extras.",
    ],
    glossary: [
      {
        term: "الخلف (Successor)",
        definition: {
          ar: "الجار صاحب أفضل مسار حالي إلى وجهة.",
          en: "The neighbor owning the current best path to a destination.",
        },
      },
      {
        term: "الخلف الممكن (Feasible Successor)",
        definition: {
          ar: "احتياطي مضمون خلو الحلقة يرقى فورًا.",
          en: "Loop-free guaranteed backup promoting instantly.",
        },
      },
      {
        term: "شرط الجدوى (Feasibility Condition)",
        definition: {
          ar: "مسافة الجار المعلنة أقل من مسافتنا الممكنة.",
          en: "Neighbor's reported distance below our feasible distance.",
        },
      },
      {
        term: "الاستعلام العالق (Stuck-in-Active)",
        definition: {
          ar: "انتظار طويل لردود استعلام عند غياب بديل.",
          en: "Long wait for query replies when no alternative exists.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! EIGRP: composite metric, DUAL, feasible successor ready\n! summarize to bound queries; verify: show ip eigrp topology",
    quiz: [
      {
        questionAr: "شرط قبول جار خلفًا ممكنًا في EIGRP؟",
        questionEn: "Condition to accept a neighbor as feasible successor?",
        optionsAr: [
          "مسافته المعلنة أقل من مسافتنا الممكنة",
          "سرعة رابطه الأعلى",
          "أقل MAC",
          "أقصر كابل",
        ],
        optionsEn: [
          "Its reported distance below our feasible distance",
          "Highest link speed",
          "Lowest MAC",
          "Shortest cable",
        ],
        answer: 0,
        explanationAr:
          "شرط الجدوى يضمن أن الجار أقرب للوجهة منا فلا حلقة عبره.",
        explanationEn:
          "Feasibility guarantees the neighbor is closer to the destination than us, so no loop through it.",
      },
      {
        questionAr: "عند سقوط الخلف ووجود خلف ممكن، الشفاء يكون:",
        questionEn:
          "When the successor falls and a feasible successor exists, healing is:",
        optionsAr: [
          "بعد استعلام الشبكة كلها",
          "فوريًا بترقية الاحتياطي الجاهز",
          "بعد إعادة تشغيل",
          "بمسار افتراضي فقط",
        ],
        optionsEn: [
          "After querying the whole network",
          "Instant, promoting the ready backup",
          "After reboot",
          "By default route only",
        ],
        answer: 1,
        explanationAr: "البديل المحسوب مسبقًا يلغي زمن إعادة الحساب.",
        explanationEn:
          "The precomputed alternative eliminates recomputation time.",
      },
      {
        questionAr: "مقياس EIGRP الافتراضي يعتمد أساسًا على:",
        questionEn: "EIGRP's default metric mainly depends on:",
        optionsAr: [
          "عدد الجيران",
          "عدد القفزات فقط",
          "أضيق عرض نطاق ومجموع التأخير",
          "حجم MTU",
        ],
        optionsEn: [
          "Neighbor count",
          "Hop count only",
          "Narrowest bandwidth and total delay",
          "MTU size",
        ],
        answer: 2,
        explanationAr: "وعي فيزيائي بالرابط لا عدّ أعمى.",
        explanationEn: "Physical link awareness, not blind counting.",
      },
      {
        questionAr: "تلخيص EIGRP عند حدود مبنى يفيد أساسًا في:",
        questionEn: "Summarizing EIGRP at a building boundary mainly helps:",
        optionsAr: [
          "إلغاء الجيران",
          "زيادة التأخير",
          "تشفير المسارات",
          "حدّ نطاق الاستعلام وتصغير الجداول",
        ],
        optionsEn: [
          "Removing neighbors",
          "Raising delay",
          "Encrypting routes",
          "Bounding query scope and shrinking tables",
        ],
        answer: 3,
        explanationAr: "التفاصيل خلف الملخص لا تستدعي استعلامات بعيدة.",
        explanationEn:
          "Details behind a summary do not trigger distant queries.",
      },
    ],
  },
  {
    slug: "ccnp-ospf-multiarea",
    titleAr:
      "بروتوكول OSPF متعدد المناطق (Multi-Area OSPF): مناطق وأنواع LSA وتلخيص حدود",
    titleEn: "Multi-area OSPF: areas, LSA types, and boundary summarization",
    summaryAr:
      "بروتوكول حالة رابط (Link-State) المعياري لشبكات المؤسسات: ندرس قاعدة بيانات حالة الرابط وخوارزمية أقصر مسار، والمنطقة العظمية (Backbone) والمناطق العادية والعنيدة (Stub) وNSSA، وأنواع LSA من 1 إلى 7 وأدوار ABR وASBR، وتكلفة الواجهات وعرض نطاق مرجعي، مع مختبر Packet Tracer بثلاث مناطق وتلخيص عند الحدود.",
    summaryEn:
      "The standard link-state protocol for enterprise networks: the link-state database and shortest-path algorithm, backbone, normal, stub, and NSSA areas, LSA types 1–7 and ABR/ASBR roles, interface cost and reference bandwidth, with a Packet Tracer lab of three areas and boundary summarization.",
    duration: "100 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2328",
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
      "شرح حالة الرابط: إغراق LSA وقاعدة بيانات متماثلة وحساب SPF.",
      "تصميم مناطق بعمود فقري Area 0 وحدود ABR تلخص المسارات.",
      "التمييز بين مناطق Stub وTotally Stubby وNSSA وحالات كل منها.",
      "تفسير أنواع LSA الأساسية وأدوار ABR وASBR في الجدول.",
      "بناء OSPF ثلاثي المناطق في Packet Tracer وقياس أثر التلخيص.",
    ],
    objectivesEn: [
      "Explain link-state: LSA flooding, identical database, SPF computation.",
      "Design areas with Area 0 backbone and ABR boundaries summarizing routes.",
      "Distinguish stub, totally stubby, and NSSA areas and their use cases.",
      "Interpret core LSA types and ABR/ASBR roles in the table.",
      "Build three-area OSPF in Packet Tracer and measure summarization effect.",
    ],
    explanationAr: [
      "OSPF بروتوكول حالة رابط (Link-State): كل موجّه يصف روابطه في إعلانات LSA تُغرق منطقته، فيبني الجميع قاعدة بيانات (LSDB) متماثلة، ثم يحسب كل موجّه شجرة أقصر مسار (SPF/Dijkstra) من نفسه. لا شائعات مسافات كمتجه المسافة، بل خريطة كاملة وقرار محلي — تقارب سريع وخلو حلقات بطبيعة الخوارزمية، وثمنه ذاكرة ومعالج وحساب عند كل تغيير.",
      "المناطق (Areas) تقسم الخريطة: منطقة عظمية Area 0 قلب إلزامي تتصل به كل المناطق عبر موجّهات حدود (ABR) تلخص شبكات منطقتها نحو العمود وتحقن افتراضيًا نحو الداخل عند الحاجة. منطقة عنيدة (Stub) ترفض مسارات خارجية وتكتفي بافتراضي، وTotally Stubby ترفض حتى ملخصات المناطق الأخرى، وNSSA تسمح بإعادة توزيع محلية داخل منطقة عنيدة عبر LSA نوع 7 يترجمها ABR إلى نوع 5.",
      "أنواع LSA لغة الخريطة: نوع 1 موجّه، ونوع 2 شبكة، ونوع 3 ملخص ABR بين المناطق، ونوع 4 موقع ASBR، ونوع 5 خارجي من إعادة توزيع، ونوع 7 خارجي NSSA. تكلفة الواجهة من عرض نطاق مرجعي (Reference Bandwidth) يجب توحيده في الشبكة كلها، وإلا فضّل موجّه رابطًا بطيئًا يظنه سريعًا.",
    ],
    explanationEn: [
      "OSPF is a link-state protocol: each router describes its links in LSAs flooded within its area, everyone builds an identical LSDB, then each computes a shortest-path tree (SPF/Dijkstra) from itself. No distance rumors like distance-vector, but a full map and local decision—fast convergence and loop freedom by algorithm nature, at the cost of memory, CPU, and computation on every change.",
      "Areas partition the map: backbone Area 0 is the mandatory core every area attaches to via area border routers (ABRs) summarizing their area's networks toward the backbone and injecting a default inward when needed. A stub area refuses external routes and settles for a default; totally stubby refuses even other areas' summaries; NSSA allows local redistribution inside a stub-like area via type-7 LSAs the ABR translates to type 5.",
      "LSA types are the map's language: type 1 router, type 2 network, type 3 ABR summary between areas, type 4 ASBR location, type 5 external from redistribution, type 7 NSSA external. Interface cost derives from a reference bandwidth that must be uniform network-wide, or a router prefers a slow link it believes fast.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم مناطق بلا جزر (Area Design Without Islands)",
          en: "Area design without islands",
        },
        paragraphs: {
          ar: [
            "كل منطقة تتصل بالعمود الفقري فيزيائيًا أو برابط افتراضي (Virtual Link) اضطرارًا لا تصميمًا. عنونة كل منطقة كتلة قابلة للتلخيص عند ABR، فتقل LSA نوع 3 ويُعزل اضطراب منطقة عن بقية الشبكة. حجم المنطقة توازن: صغيرة كثيرة تعني ABRs وملخصات أكثر، وكبيرة واحدة تعني LSDB ضخمة وحساب SPF متكرر.",
            "موجّهات حدود مزدوجة لكل منطقة مهمة، ومصادقة OSPF على الروابط، وواجهات سلبية نحو المستخدمين، وعرض نطاق مرجعي موحد موثق في معيار التهيئة.",
          ],
          en: [
            "Every area attaches to the backbone physically, or by virtual link as emergency not design. Each area's addressing is a summarizable block at the ABR, reducing type-3 LSAs and isolating area churn from the rest. Area size is a balance: many small areas mean more ABRs and summaries; one huge area means a giant LSDB and repeated SPF computation.",
            "Dual border routers per important area, OSPF authentication on links, passive interfaces toward users, and a uniform documented reference bandwidth in the configuration standard.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "router ospf 1\n router-id 10.10.255.1\n auto-cost reference-bandwidth 10000\n network 10.10.0.0 0.0.0.255 area 0\n network 10.11.0.0 0.0.255.255 area 11\n area 11 range 10.11.0.0 255.255.0.0\n passive-interface GigabitEthernet0/5\n! Verify\nshow ip ospf neighbor\nshow ip ospf database\nshow ip route ospf",
          explanation: {
            ar: "عمود ومنطقة ملخصة وعرض مرجعي موحد وتحقق بالجيران والقاعدة.",
            en: "Backbone, summarized area, uniform reference bandwidth, neighbor/database verification.",
          },
          expectedOutput:
            "Neighbor ID     Pri   State           Dead Time   Address\n10.10.255.2       1   FULL/DR         00:00:31    10.10.0.2",
        },
        table: {
          title: { ar: "أنواع LSA (LSA Types)", en: "LSA types" },
          headers: {
            ar: ["النوع (Type)", "المصدر (Source)", "المعنى (Meaning)"],
            en: ["Type", "Source", "Meaning"],
          },
          rows: [
            {
              cellsAr: ["1", "كل موجّه", "روابطه داخل المنطقة"],
              cellsEn: ["1", "Every router", "Its links inside the area"],
            },
            {
              cellsAr: ["2", "DR", "شبكة متعددة الوصول"],
              cellsEn: ["2", "DR", "Multi-access network"],
            },
            {
              cellsAr: ["3", "ABR", "ملخص شبكات منطقة أخرى"],
              cellsEn: ["3", "ABR", "Summary of another area's networks"],
            },
            {
              cellsAr: ["5", "ASBR", "مسار خارجي معاد توزيعه"],
              cellsEn: ["5", "ASBR", "Redistributed external route"],
            },
            {
              cellsAr: ["7", "ASBR في NSSA", "خارجي يترجم إلى 5 عند ABR"],
              cellsEn: ["7", "NSSA ASBR", "External translated to 5 at ABR"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: ثلاث مناطق (Packet Tracer Lab)",
          en: "Packet Tracer lab: three areas",
        },
        paragraphs: {
          ar: [
            "ابنِ عمودًا فقريًا ومنطقتين فرعيتين بموجّهات حدود وعنونة قابلة للتلخيص. قارن جداول التوجيه وقواعد LSDB قبل تلخيص ABR وبعده، ثم اجعل منطقة عنيدة وراقب اختفاء المسارات الخارجية وبقاء الافتراضي، ثم أعد توزيع مسار ثابت داخلها ولاحظ الحاجة إلى NSSA.",
            "عطّل رابطًا داخل منطقة وراقب اقتصار إعادة حساب SPF عليها دون اضطراب المنطقة الأخرى، ووثّق القياسات.",
          ],
          en: [
            "Build a backbone and two branch areas with border routers and summarizable addressing. Compare routing tables and LSDBs before and after ABR summarization, then make one area stub and watch external routes vanish while the default remains, then redistribute a static route inside it and observe the need for NSSA.",
            "Disable a link inside one area and watch SPF recomputation confined to it without disturbing the other area; document measurements.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "منطقة بلا عمود (Area Without Backbone)",
            en: "Area without backbone",
          },
          body: {
            ar: "منطقة لا تتصل بـArea 0 تصبح جزيرة مساراتها لا تصل بقية الشبكة مهما صحت تهيئتها المحلية.",
            en: "An area not attached to Area 0 becomes an island whose routes never reach the rest, however correct its local configuration.",
          },
        },
      },
      {
        title: {
          ar: "سيناريو سهل أولًا: مصادقة OSPF وBFD — جاران لا يثقان بأي عابر (OSPF Authentication & BFD)",
          en: "Easy scenario first: OSPF authentication and BFD — neighbors that trust no passer-by",
        },
        paragraphs: {
          ar: [
            "تخيّل موجّهين فقط في مختبرك: R1 وR2 متجاوران (Adjacency) ويتبادلان مسارات OSPF. المشكلة البسيطة: أي جهاز يصل إلى الرابط نفسه قد يحاول الانضمام وإعلان مسارات كاذبة. الحل بطبقتين: مصادقة تشفيرية (Cryptographic Authentication) بمفتاح مشترك وسلسلة مفاتيح (Key Chain) قابلة للتدوير، وكشف فشل سريع BFD (Bidirectional Forwarding Detection) يلاحظ موت الجار في أجزاء الثانية بدل انتظار مؤقّت OSPF الطويل.",
            "شرح سطرًا سطرًا: (1) key chain يعرّف مجموعة مفاتيح باسم واحد. (2) key 1 هو المفتاح الأول وkey-string سرّه — في الإنتاج يُدار بسرّية ولا يُكتب في وثائق عامة. (3) ip ospf authentication key-chain على الواجهة يفرض المصادقة على كل حزم OSPF منها. (4) bfd interval يرسل نبضات كل 300ms ويعلن الفشل بعد 3 نبضات ضائعة. (5) ip ospf bfd يربط OSPF بـBFD فيسقط التجاور فورًا عند موت الرابط. غيّر قيمة واحدة في مختبرك — احذف المفتاح من R2 — ولاحظ أن التجاور لا يقوم أصلًا: هذا هو الدرس.",
            "ثم توسّع: دوّر المفاتيح بمواعيد send-lifetime/accept-lifetime متداخلة حتى لا ينقطع التجاور أثناء التدوير، وعمّم المصادقة على مستوى المنطقة (Area Authentication) لا واجهة واجهة حتى لا تُنسى واجهة. تحقق دائمًا قبل/بعد بـshow ip ospf neighbor وshow bfd neighbors.",
          ],
          en: [
            "Imagine only two routers in your lab: R1 and R2 adjacent, exchanging OSPF routes. The simple problem: any device reaching that link could try to join and advertise false routes. Two layers fix it: cryptographic authentication with a shared key in a rotatable key chain, and BFD fast failure detection noticing a dead neighbor in fractions of a second instead of waiting for OSPF timers.",
            "Line by line: (1) key chain names a set of keys. (2) key 1 is the first key and key-string its secret — in production it is managed secretly, never in public docs. (3) ip ospf authentication key-chain on the interface enforces authentication on every OSPF packet from it. (4) bfd interval sends hellos every 300ms and declares failure after 3 misses. (5) ip ospf bfd ties OSPF to BFD so adjacency drops instantly when the link dies. Change one value in your lab — remove the key from R2 — and watch adjacency never form: that is the lesson.",
            "Then expand: rotate keys with overlapping send-lifetime/accept-lifetime so adjacency survives rotation, and apply authentication per area, not per interface, so none is forgotten. Always verify before/after with show ip ospf neighbor and show bfd neighbors.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "! R1 and R2 (same key on both, lab only)\nkey chain OSPF-KEYS\n key 1\n  key-string LAB-SECRET-CHANGE-ME\ninterface GigabitEthernet0/0\n ip ospf authentication key-chain OSPF-KEYS\n bfd interval 300 min_rx 300 multiplier 3\n ip ospf bfd\n! Verify\nshow ip ospf neighbor\nshow bfd neighbors",
          explanation: {
            ar: "المصادقة تمنع الجار المزيّف، وBFD يكشف موت الجار الحقيقي بسرعة؛ FULL وUp هما علامتا النجاح.",
            en: "Authentication stops a fake neighbor; BFD detects a real neighbor's death fast. FULL and Up are the success marks.",
          },
          expectedOutput:
            "Neighbor ID     Pri   State           Dead Time   Address         Interface\n2.2.2.2           1   FULL/DR         00:00:31    10.0.12.2       GigabitEthernet0/0\n\nOurAddr        NeighAddr      LD/RD     RH/RS     Holdown(mult)  State     Int\n10.0.12.1      10.0.12.2      1/1       Up        900(3)         Up        Gi0/0",
        },
        callout: {
          kind: "security",
          title: {
            ar: "سطح الهجوم والدفاع — مختبر مصرح فقط (Attack Surface & Defense — Authorized Lab Only)",
            en: "Attack surface & defense — authorized lab only",
          },
          body: {
            ar: "سطح الهجوم: حقن إعلانات OSPF (LSA) أو تجاور مزيّف يعيد توجيه الحركة. الدفاع: مصادقة تشفيرية على كل واجهة، واجهات Passive حيث لا جيران، ومراقبة تغيّر التجاور في السجلات. جرّب الهجوم والدفاع فقط داخل مختبرك المعزول أو شبكة لديك تصريح صريح بها.",
            en: "Attack surface: injected OSPF LSAs or a fake adjacency reroutes traffic. Defense: cryptographic authentication on every interface, passive interfaces where no neighbors belong, and adjacency-change logging. Try attack and defense only inside your isolated lab or a network you are explicitly authorized to test.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "عرض مرجعي غير موحد (Mismatched Reference)",
          en: "Mismatched reference bandwidth",
        },
        body: {
          ar: "مرجع مختلف بين موجّهات يجعل تكلفة نفس الرابط مختلفة الاتجاهين ومسارات ملتوية غير مفهومة.",
          en: "Different references across routers make the same link cost differently per direction and paths twist incomprehensibly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "منطقة واحدة عملاقة (Giant Single Area)",
          en: "Giant single area",
        },
        body: {
          ar: "مئات الموجّهات في Area 0 تعني LSDB ضخمة وحساب SPF عند كل رفرفة رابط في أي فرع.",
          en: "Hundreds of routers in Area 0 mean a giant LSDB and SPF computation at every link flap in any branch.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "جيران OSPF بلا مصادقة (Unauthenticated OSPF)",
          en: "Unauthenticated OSPF neighbors",
        },
        body: {
          ar: "حقن LSA مزيفة من جهاز دخيل يعيد رسم خريطة الشبكة كلها؛ المصادقة على الروابط واجبة.",
          en: "Injected false LSAs from an intruding device redraw the whole network map; link authentication is mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم مناطق شركة (Area Design)",
          en: "Exercise 1: company area design",
        },
        prompt: {
          ar: "شركة: مقر رئيسي و10 فروع ومركز بيانات وفرع صغير بلا مسارات خارجية وفرع يعيد توزيع ثابتًا. صمّم المناطق وأنواعها وعنونتها وتلخيصها.",
          en: "A company: headquarters, 10 branches, a data center, a small branch needing no external routes, and a branch redistributing statics. Design areas, types, addressing, and summarization.",
        },
        requirements: {
          ar: [
            "خريطة مناطق وABRs مزدوجة",
            "نوع كل منطقة مبرر بمتطلبها",
            "كتل عنونة تلخص عند كل ABR",
          ],
          en: [
            "Area map with dual ABRs",
            "Each area type justified by its requirement",
            "Address blocks summarizing at each ABR",
          ],
        },
        hint: {
          ar: "الفرع الصغير عنيد، ومعيد التوزيع NSSA.",
          en: "Small branch stub; redistributing branch NSSA.",
        },
        solution: {
          language: "text",
          code: "Area 0: HQ core + data center\nAreas 11-20: branches, each 10.<n>.0.0/16 summarized at dual ABRs\nSmall branch: totally stubby (default only)\nRedistributing branch: NSSA (type 7 -> 5 at ABR)",
          explanation: {
            ar: "نوع المنطقة يتبع حاجتها للخارجي والملخصات.",
            en: "Area type follows its need for external and summary routes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص جيرة عالقة (Stuck Adjacency)",
          en: "Exercise 2: diagnose stuck adjacency",
        },
        prompt: {
          ar: "جيرة OSPF عالقة في EXSTART بين موجّهين. شخّص بمنهج: MTU، منطقة، مصادقة، مؤقتات، نوع شبكة.",
          en: "An OSPF adjacency stuck in EXSTART between two routers. Diagnose methodically: MTU, area, authentication, timers, network type.",
        },
        requirements: {
          ar: [
            "حالة الجيرة ومعناها الدقيق",
            "فحص MTU أولًا عند EXSTART",
            "إصلاح وتحقق بـ FULL",
          ],
          en: [
            "Adjacency state and its exact meaning",
            "Check MTU first at EXSTART",
            "Fix verified by FULL state",
          ],
        },
        hint: {
          ar: "EXSTART كلاسيكيًا اختلاف MTU بين الطرفين.",
          en: "EXSTART classically means MTU mismatch between ends.",
        },
        solution: {
          language: "ios",
          code: "show ip ospf neighbor\nshow interfaces Gi0/1 | include MTU\nshow running-config | section router ospf\n! Align MTU/area/timers/auth on both ends, verify FULL",
          explanation: {
            ar: "حالة الجيرة تخبرك أين توقف التفاوض بالضبط.",
            en: "Adjacency state tells you exactly where negotiation stopped.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OSPF خريطة كاملة وحساب SPF محلي، لا شائعات مسافات.",
      "Area 0 عمود إلزامي وABR يلخص ويعزل الاضطراب.",
      "Stub وNSSA أدوات تصغير جدول بحسب حاجة الفرع.",
      "عرض مرجعي موحد ومصادقة روابط شرطان لا يقبلان التفاوض.",
    ],
    takeawaysEn: [
      "OSPF is a full map with local SPF computation, not distance rumors.",
      "Area 0 is the mandatory backbone; ABRs summarize and isolate churn.",
      "Stub and NSSA shrink tables according to branch need.",
      "Uniform reference bandwidth and link authentication are non-negotiable.",
    ],
    glossary: [
      {
        term: "قاعدة حالة الرابط (LSDB)",
        definition: {
          ar: "خريطة المنطقة المتماثلة عند كل موجّهاتها.",
          en: "The area map identical on all its routers.",
        },
      },
      {
        term: "موجّه الحدود (ABR)",
        definition: {
          ar: "يربط منطقة بالعمود ويلخص بينهما.",
          en: "Connects an area to the backbone and summarizes between them.",
        },
      },
      {
        term: "المنطقة العنيدة (Stub Area)",
        definition: {
          ar: "ترفض الخارجي وتكتفي بمسار افتراضي.",
          en: "Refuses external routes, settling for a default.",
        },
      },
      {
        term: "إعلان حالة رابط (LSA)",
        definition: {
          ar: "وصف موجّه أو شبكة يُغرق داخل المنطقة.",
          en: "A router/network description flooded inside the area.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! OSPF: Area 0 backbone, ABR summarization, stub/NSSA by need\n! uniform reference bandwidth; verify: show ip ospf database",
    quiz: [
      {
        questionAr:
          "منطقة فرع صغير لا تحتاج إلا افتراضيًا نحو الخارج. النوع الأنسب؟",
        questionEn:
          "A small branch area needing only a default outward. Best type?",
        optionsAr: [
          "عنيدة كليًا Totally Stubby",
          "NSSA",
          "عمود ثانٍ",
          "عادية كاملة",
        ],
        optionsEn: ["Totally stubby", "NSSA", "Second backbone", "Full normal"],
        answer: 0,
        explanationAr: "أصغر جدول ممكن: افتراضي واحد فقط.",
        explanationEn: "Smallest possible table: one default only.",
      },
      {
        questionAr: "فرع عنيد يحتاج إعادة توزيع مسارات ثابتة محلية. الحل؟",
        questionEn: "A stub branch must redistribute local statics. Solution?",
        optionsAr: [
          "إلغاء المناطق",
          "NSSA بـLSA نوع 7",
          "مسارات ثابتة عند الجميع",
          "BGP داخلي",
        ],
        optionsEn: [
          "Remove areas",
          "NSSA with type-7 LSAs",
          "Statics everywhere",
          "Internal BGP",
        ],
        answer: 1,
        explanationAr: "NSSA تجمع صغر الجدول مع إعادة توزيع محلية.",
        explanationEn: "NSSA combines small tables with local redistribution.",
      },
      {
        questionAr: "جيرة عالقة EXSTART تشير كلاسيكيًا إلى:",
        questionEn: "Adjacency stuck in EXSTART classically indicates:",
        optionsAr: ["سرعة رابط", "غياب DNS", "اختلاف MTU", "نقص ذاكرة"],
        optionsEn: ["Link speed", "Missing DNS", "MTU mismatch", "Low memory"],
        answer: 2,
        explanationAr: "تبادل وصف قاعدة البيانات يفشل عند اختلاف MTU.",
        explanationEn: "Database description exchange fails on MTU mismatch.",
      },
      {
        questionAr: "تلخيص ABR عند حدود منطقة يحقق أساسًا:",
        questionEn: "ABR summarization at an area boundary mainly achieves:",
        optionsAr: [
          "إلغاء SPF",
          "زيادة الجيران",
          "تشفير LSA",
          "جداول أصغر وعزل اضطراب المنطقة",
        ],
        optionsEn: [
          "Eliminating SPF",
          "More neighbors",
          "LSA encryption",
          "Smaller tables and area-churn isolation",
        ],
        answer: 3,
        explanationAr: "الملخص يخفي تفاصيل المنطقة واضطرابها عن البقية.",
        explanationEn:
          "The summary hides area details and churn from the rest.",
      },
    ],
  },
  {
    slug: "ccnp-ospfv3-ipv6-routing",
    titleAr: "توجيه IPv6 وOSPFv3: عنونة حديثة بلا NAT وتصميم مزدوج المكدس",
    titleEn:
      "IPv6 routing and OSPFv3: modern addressing without NAT, dual-stack design",
    summaryAr:
      "شبكات المؤسسات تنتقل إلى IPv6 بلا NAT وبعنونة وفيرة وتلخيص نظيف. ندرس خطة عنونة IPv6 هرمية، وOSPFv3 بفروقه عن v2 (روابط لا شبكات، ومعرّف موجّه 32 بت، ومثيلات)، وبوابات وNDP وأمنها، وتصميم مزدوج المكدس (Dual Stack) ومراحل انتقال، مع مختبر Packet Tracer يبني شبكة IPv6 كاملة بتوجيه ديناميكي.",
    summaryEn:
      "Enterprise networks move to IPv6 without NAT, with abundant addressing and clean summarization. We study hierarchical IPv6 addressing plans, OSPFv3 differences from v2 (links not networks, 32-bit router ID, instances), gateways and NDP security, dual-stack design and migration phases, with a Packet Tracer lab building a full IPv6 network with dynamic routing.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc5340",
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
      "بناء خطة عنونة IPv6 هرمية تلخص عند حدود المباني والمناطق.",
      "شرح فروق OSPFv3 عن v2 في التهيئة والجيرة والمصادقة.",
      "تطبيق بوابات IPv6 وSLAAC وDHCPv6 بوعي بحدود كل خيار.",
      "حماية NDP من إعلانات موجّه مزيفة (RA Guard) وبوابات دخيلة.",
      "بناء شبكة IPv6 موجهة في Packet Tracer والتحقق من طرف لطرف.",
    ],
    objectivesEn: [
      "Build a hierarchical IPv6 addressing plan summarizing at building/area boundaries.",
      "Explain OSPFv3 versus v2 differences in configuration, adjacency, and authentication.",
      "Apply IPv6 gateways, SLAAC, and DHCPv6 aware of each option's limits.",
      "Protect NDP from rogue router advertisements (RA Guard) and intruding gateways.",
      "Build a routed IPv6 network in Packet Tracer and verify end to end.",
    ],
    explanationAr: [
      "IPv6 يعيد العنونة العامة لكل جهاز بلا NAT: كتلة /48 لموقع تكفي 65536 شبكة /64، فتصبح الخطة الهرمية نظيفة: بتات للموقع والمبنى والقسم والوظيفة، وتلخيص عند كل حد. غياب NAT يعني أن الأمن جدار ناري وسياسات صريحة لا إخفاء عناوين، وأن كل جهاز قابل للوصول نظريًا فيُحمى قصدًا لا صدفة.",
      "OSPFv3 يعمل على الروابط لا الشبكات: التهيئة على الواجهة مباشرة، والجيرة بعناوين محلية الرابط (Link-Local)، ومعرّف الموجّه يبقى 32 بت بصيغة IPv4، والمصادقة عبر IPsec أو ملحق مصادقة. عائلات عناوين (Address Families) تتيح حمل IPv4 وIPv6 في عملية واحدة عند الحاجة، لكن كثيرًا من المؤسسات تفصل العمليتين وضوحًا أثناء الانتقال.",
      "اكتشاف الجيران NDP بديل ARP واكتشاف موجّه: إعلانات موجّه (Router Advertisements) تمنح البوابة والبادئة لـSLAAC، فإعلان مزيف يسرق بوابة القسم كما فعل DHCP المزيف في IPv4. حماية RA Guard على منافذ الوصول وDHCPv6 Guard وفحص NDP طبقات الحافة المقابلة لحمايات IPv4 التي درستها.",
    ],
    explanationEn: [
      "IPv6 restores public addressing per device without NAT: a /48 site block yields 65536 /64 networks, so hierarchical planning is clean—bits for site, building, department, function, summarizing at every boundary. No NAT means security is firewall and explicit policy, not address hiding, and every device is theoretically reachable, so it is protected deliberately, not accidentally.",
      "OSPFv3 runs on links, not networks: configuration directly on interfaces, adjacency via link-local addresses, router ID still 32-bit IPv4-formatted, authentication via IPsec or the authentication trailer. Address families can carry IPv4 and IPv6 in one process when needed, but many enterprises separate processes for clarity during migration.",
      "Neighbor discovery (NDP) replaces ARP and router discovery: router advertisements grant gateway and prefix for SLAAC, so a rogue advertisement steals a department's gateway as rogue DHCP did in IPv4. RA Guard on access ports, DHCPv6 Guard, and NDP inspection are the edge layers corresponding to the IPv4 protections you studied.",
    ],
    sections: [
      {
        title: {
          ar: "خطة عنونة تلخص نفسها (Self-Summarizing Addressing)",
          en: "Self-summarizing addressing",
        },
        paragraphs: {
          ar: [
            "خصّص /48 لكل موقع، وداخلها /56 لكل مبنى و/64 لكل قسم ووظيفة، بأرقام سداسية عشرية مقروءة تعكس المكان والوظيفة. كل حد إداري حد تلخيص: مبنى يعلن /56 واحدًا، وموقع يعلن /48 واحدًا. عنونة عشوائية في IPv6 إهدار لأكبر مزاياه.",
            "عناوين محلية الرابط للجيرة والبوابات ممكنة، لكن بوابة بعنوان عام موثق أسهل تشخيصًا وتدقيقًا في المؤسسات. وثّق الخطة قبل أول واجهة.",
          ],
          en: [
            "Allocate /48 per site, inside it /56 per building and /64 per department/function, with readable hex numbers reflecting place and function. Every administrative boundary is a summarization boundary: a building advertises one /56, a site one /48. Random IPv6 addressing wastes its greatest advantage.",
            "Link-local addresses can serve adjacency and gateways, but a documented global gateway address is easier to diagnose and audit in enterprises. Document the plan before the first interface.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "ipv6 unicast-routing\ninterface GigabitEthernet0/1\n ipv6 address 2001:db8:10:1::1/64\n ipv6 ospf 1 area 0\nrouter ospfv3 1\n router-id 10.10.255.1\n address-family ipv6 unicast\n  area 0 range 2001:db8:10::/48\n! Verify\nshow ipv6 ospf neighbor\nshow ipv6 route ospf",
          explanation: {
            ar: "تهيئة على الواجهة وتلخيص منطقة وتحقق بالجيران والجدول.",
            en: "Interface-based configuration, area range summary, neighbor/table verification.",
          },
          expectedOutput:
            "Neighbor ID     Pri   State           Dead Time   Interface\n10.10.255.2       1   FULL/DR         00:00:31    Gi0/1",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: شبكة IPv6 موجهة (Packet Tracer Lab)",
          en: "Packet Tracer lab: routed IPv6 network",
        },
        paragraphs: {
          ar: [
            "ابنِ موقعين بعناوين /48 لكل منهما وأقسام /64 وموجّهات OSPFv3 بمناطق وتلخيص. هيّئ SLAAC لقسم وDHCPv6 لآخر، وتحقق من ping6 بين الأقسام والمواقع ومن جداول IPv6، ثم عطّل رابطًا وراقب إعادة التقارب.",
            "أضف إعلان موجّه مزيفًا من منفذ مستخدم قبل RA Guard وبعده، ووثّق حماية البوابة في الحالتين.",
          ],
          en: [
            "Build two sites with /48 each, /64 departments, and OSPFv3 routers with areas and summarization. Configure SLAAC for one department and DHCPv6 for another, verify ping6 between departments and sites and IPv6 tables, then disable a link and watch reconvergence.",
            "Add a rogue router advertisement from a user port before and after RA Guard, documenting gateway protection in both cases.",
          ],
        },
        table: {
          title: { ar: "OSPFv2 مقابل v3 (v2 vs v3)", en: "OSPFv2 vs v3" },
          headers: {
            ar: ["الجانب (Aspect)", "OSPFv2", "OSPFv3"],
            en: ["Aspect", "OSPFv2", "OSPFv3"],
          },
          rows: [
            {
              cellsAr: ["التهيئة", "أوامر network", "على الواجهة مباشرة"],
              cellsEn: [
                "Configuration",
                "network statements",
                "Directly on interface",
              ],
            },
            {
              cellsAr: ["الجيرة", "عناوين IPv4", "محلية الرابط Link-Local"],
              cellsEn: ["Adjacency", "IPv4 addresses", "Link-local addresses"],
            },
            {
              cellsAr: ["المصادقة", "داخلية بمفتاح", "IPsec أو ملحق مصادقة"],
              cellsEn: [
                "Authentication",
                "Built-in keyed",
                "IPsec or auth trailer",
              ],
            },
            {
              cellsAr: ["معرّف الموجّه", "32 بت", "32 بت أيضًا"],
              cellsEn: ["Router ID", "32-bit", "Also 32-bit"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نقل عادات NAT إلى IPv6 (NAT Habits)",
          en: "NAT habits in IPv6",
        },
        body: {
          ar: "إخفاء العناوين ليس أمنًا؛ في IPv6 الأمن سياسة جدار صريحة وعنونة موثقة قابلة للتدقيق.",
          en: "Address hiding is not security; in IPv6 security is explicit firewall policy and documented auditable addressing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعلان موجّه مزيف (Rogue RA)",
          en: "Rogue router advertisement",
        },
        body: {
          ar: "دون RA Guard يسرق جهاز دخيل بوابة قسم كامل بإعلان واحد كما فعل DHCP المزيف.",
          en: "Without RA Guard an intruding device steals a whole department's gateway with one advertisement, like rogue DHCP.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مزدوج مكدس بنصف حماية (Half-Protected Dual Stack)",
          en: "Half-protected dual stack",
        },
        body: {
          ar: "حماية IPv4 وترك IPv6 مفتوحًا في شبكة مزدوجة يعني بابًا خلفيًا كاملًا بلا مراقبة.",
          en: "Protecting IPv4 while leaving IPv6 open in a dual-stack network means a complete unmonitored back door.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطة عنونة IPv6 لمؤسسة (IPv6 Plan)",
          en: "Exercise 1: enterprise IPv6 plan",
        },
        prompt: {
          ar: "مؤسسة بموقعين و4 مبانٍ لكل موقع وأقسام ووظائف. صمّم خطة /48 و/56 و/64 مقروءة تلخص عند كل حد، مع بوابات وخوادم موثقة.",
          en: "An enterprise with two sites, 4 buildings per site, departments and functions. Design a readable /48, /56, /64 plan summarizing at every boundary, with documented gateways and servers.",
        },
        requirements: {
          ar: [
            "جدول بتات موقع/مبنى/قسم",
            "تلخيص معلن عند كل حد",
            "اتفاقية عناوين بوابات وخوادم",
          ],
          en: [
            "Site/building/department bit table",
            "Advertised summary at every boundary",
            "Gateway and server addressing convention",
          ],
        },
        hint: {
          ar: "اجعل الرقم السداسي يحكي المكان: مبنى 1 قسم 10 صوت 110.",
          en: "Let hex numbers tell the place: building 1, department 10, voice 110.",
        },
        solution: {
          language: "text",
          code: "Site A 2001:db8:10::/48 | Site B 2001:db8:20::/48\nBuilding 1: 2001:db8:10:100::/56 -> Sales :110::/64 Voice :1110::/64\nGateway ::1, servers ::10-::99 documented per /64",
          explanation: {
            ar: "عنونة مقروءة تلخص نفسها عند كل حد إداري.",
            en: "Readable addressing summarizing itself at every administrative boundary.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص جيرة OSPFv3 (OSPFv3 Adjacency)",
          en: "Exercise 2: diagnose OSPFv3 adjacency",
        },
        prompt: {
          ar: "موجّها IPv6 متصلان بلا جيرة OSPFv3. شخّص: تفعيل توجيه IPv6، منطقة الواجهة، معرّف موجّه مكرر، مؤقتات.",
          en: "Two connected IPv6 routers with no OSPFv3 adjacency. Diagnose: IPv6 routing enabled, interface area, duplicate router ID, timers.",
        },
        requirements: {
          ar: [
            "فحص مرتب من التفعيل إلى المؤقتات",
            "أوامر عرض IPv6 لكل فرضية",
            "إصلاح وتحقق بـ FULL",
          ],
          en: [
            "Ordered checks from enablement to timers",
            "IPv6 show commands per hypothesis",
            "Fix verified by FULL",
          ],
        },
        hint: {
          ar: "معرّف موجّه مكرر سبب صامت شائع.",
          en: "Duplicate router ID is a common silent cause.",
        },
        solution: {
          language: "ios",
          code: "show ipv6 ospf neighbor\nshow ipv6 interface Gi0/1 | include OSPF|link-local\nshow ipv6 ospf | include Router ID\n! Unique router-id, same area on link, ipv6 unicast-routing on",
          explanation: {
            ar: "جيرة v3 على الرابط بعناوين محلية ومعرّف فريد.",
            en: "v3 adjacency runs on the link with link-local addresses and a unique ID.",
          },
        },
      },
    ],
    takeawaysAr: [
      "IPv6 وفرة وتلخيص نظيف وأمن بسياسة صريحة لا إخفاء.",
      "OSPFv3 على الروابط وبجيرة محلية الرابط ومعرّف 32 بت.",
      "RA Guard مقابل تجسس DHCP في عالم IPv6.",
      "مزدوج المكدس يحتاج حماية المكدسين معًا.",
    ],
    takeawaysEn: [
      "IPv6 means abundance, clean summarization, and security by explicit policy, not hiding.",
      "OSPFv3 runs on links with link-local adjacency and 32-bit ID.",
      "RA Guard is DHCP snooping's counterpart in IPv6.",
      "Dual stack needs both stacks protected.",
    ],
    glossary: [
      {
        term: "محلي الرابط (Link-Local)",
        definition: {
          ar: "عنوان IPv6 صالح على الرابط المحلي فقط للجيرة والبوابة.",
          en: "IPv6 address valid only on the local link for adjacency/gateway.",
        },
      },
      {
        term: "إعلان الموجّه (Router Advertisement)",
        definition: {
          ar: "رسالة NDP تمنح بادئة وبوابة لـSLAAC.",
          en: "NDP message granting prefix and gateway for SLAAC.",
        },
      },
      {
        term: "مزدوج المكدس (Dual Stack)",
        definition: {
          ar: "تشغيل IPv4 وIPv6 معًا على الشبكة نفسها.",
          en: "Running IPv4 and IPv6 together on the same network.",
        },
      },
      {
        term: "حارس الإعلان (RA Guard)",
        definition: {
          ar: "رفض إعلانات موجّه من منافذ مستخدمين.",
          en: "Rejecting router advertisements from user ports.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! IPv6: hierarchical /48-/56-/64, OSPFv3 on interfaces, RA Guard at edge\n! verify: show ipv6 ospf neighbor / show ipv6 route",
    quiz: [
      {
        questionAr: "كتلة /48 لموقع تمنح شبكات /64 بعدد:",
        questionEn: "A /48 site block yields how many /64 networks?",
        optionsAr: ["65536", "16", "256", "4096"],
        optionsEn: ["65536", "16", "256", "4096"],
        answer: 0,
        explanationAr: "16 بت فرعية بين /48 و/64 تعني 65536 شبكة.",
        explanationEn:
          "16 subnet bits between /48 and /64 mean 65536 networks.",
      },
      {
        questionAr: "جيرة OSPFv3 تتشكل عبر عناوين:",
        questionEn: "OSPFv3 adjacency forms over:",
        optionsAr: ["عامة فقط", "محلية الرابط Link-Local", "NAT", "بث عام"],
        optionsEn: ["Global only", "Link-local", "NAT", "Broadcast"],
        answer: 1,
        explanationAr: "v3 يعمل على الرابط بعناوين محلية.",
        explanationEn: "v3 runs on the link with link-local addresses.",
      },
      {
        questionAr: "إعلان موجّه مزيف يهدد قسمًا لأنه:",
        questionEn:
          "A rogue router advertisement threatens a department because:",
        optionsAr: [
          "يغير MTU",
          "يبـطئ DNS",
          "يسرق دور البوابة عبر SLAAC",
          "يلغي OSPF",
        ],
        optionsEn: [
          "Changes MTU",
          "Slows DNS",
          "Steals the gateway role via SLAAC",
          "Cancels OSPF",
        ],
        answer: 2,
        explanationAr: "RA Guard على منافذ الوصول هو الرد.",
        explanationEn: "RA Guard on access ports is the answer.",
      },
      {
        questionAr: "أمن IPv6 بلا NAT يعتمد أساسًا على:",
        questionEn: "IPv6 security without NAT relies mainly on:",
        optionsAr: [
          "سرية البادئة",
          "إيقاف NDP",
          "إخفاء العناوين",
          "سياسات جدار صريحة وعنونة موثقة",
        ],
        optionsEn: [
          "Prefix secrecy",
          "Disabling NDP",
          "Address hiding",
          "Explicit firewall policy and documented addressing",
        ],
        answer: 3,
        explanationAr: "قابلية وصول نظرية تُدار بسياسة قصدية.",
        explanationEn:
          "Theoretical reachability is managed by deliberate policy.",
      },
    ],
  },
  {
    slug: "ccnp-bgp-fundamentals",
    titleAr: "أساسيات BGP: أنظمة مستقلة وجيرة eBGP وiBGP ومسارات الإنترنت",
    titleEn:
      "BGP fundamentals: autonomous systems, eBGP/iBGP, and internet paths",
    summaryAr:
      "بروتوكول توجيه الإنترنت بين الأنظمة المستقلة (Autonomous Systems): ندرس لماذا لا يكفي OSPF بين الشركات، وجيرة eBGP وiBGP وقاعدة عدم إعادة إعلان iBGP وشبكة الجيرة الكاملة وعاكسات المسارات (Route Reflectors)، وسمات المسار الأساسية، وتصميم حافة مؤسسة بمزودين، مع مختبر Packet Tracer يربط نظامين مستقلين ويتبادل مسارات.",
    summaryEn:
      "The internet's routing protocol between autonomous systems: why OSPF is not enough between companies, eBGP and iBGP peering, the iBGP no-readvertise rule, full mesh and route reflectors, core path attributes, and dual-provider enterprise edge design, with a Packet Tracer lab peering two autonomous systems and exchanging routes.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4271",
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
      "شرح النظام المستقل ولماذا BGP بروتوكول سياسات لا أقصر مسار.",
      "تهيئة جيرة eBGP وiBGP بمصادقة وحدود مسارات قصوى.",
      "شرح قاعدة iBGP وشبكة كاملة وعاكسات مسارات واتحادات.",
      "تفسير سمات AS Path وNext Hop وOrigin في اختيار المسار.",
      "ربط نظامين مستقلين في Packet Tracer وتبادل مسارات موثقة.",
    ],
    objectivesEn: [
      "Explain autonomous systems and why BGP is a policy protocol, not shortest path.",
      "Configure eBGP and iBGP peering with authentication and maximum-prefix limits.",
      "Explain the iBGP rule, full mesh, route reflectors, and confederations.",
      "Interpret AS path, next hop, and origin attributes in path selection.",
      "Peer two autonomous systems in Packet Tracer and exchange documented routes.",
    ],
    explanationAr: [
      "داخل شركة واحدة تثق الموجّهات ببعضها وتسعى لأقصر مسار، لكن بين شركات ومزودين تتصارع السياسات: من يمر عبر من، وبأي تكلفة، ولأي عملاء. BGP بروتوكول متجه مسار (Path Vector) بين أنظمة مستقلة (AS) مرقمة، يحمل كل مسار قائمة الأنظمة التي عبرها (AS Path) فيمنع الحلقات ويتيح سياسات غنية، وثمنه تقارب أبطأ وتعقيد تشغيلي أعلى.",
      "جيرة eBGP بين نظامين مختلفين على روابط مباشرة غالبًا، وiBGP داخل النظام الواحد لتوزيع مسارات الحافة على موجّهات الداخل. قاعدة iBGP الصارمة: مسار تعلمته من جار iBGP لا تعيد إعلانه لجار iBGP آخر منعًا للحلقات، فيلزم شبكة جيرة كاملة (Full Mesh) أو عاكسات مسارات (Route Reflectors) تعكس بضوابط، أو اتحادات (Confederations) تقسم النظام داخليًا.",
      "حافة مؤسسة بمزودين تصميم كلاسيكي: إعلان بادئاتنا للاثنين، واستقبال افتراضي أو مسارات كاملة بحسب ذاكرة وسياسة، وحدود قصوى لعدد المسارات تحمي من تسرب جدول كامل، ومصادقة جيرة، وترشيح وارد وصادر صارم: لا نعلن إلا بادئاتنا ولا نقبل إلا ما اتفقنا عليه. أخطاء BGP العامة تسقط شركات وبلدانًا، فالحذر هنا مهنة.",
    ],
    explanationEn: [
      "Inside one company routers trust each other and seek shortest paths, but between companies and providers policies collide: who transits whom, at what cost, for which customers. BGP is a path-vector protocol between numbered autonomous systems, each route carrying the list of systems it crossed (AS path), preventing loops and enabling rich policy, at the price of slower convergence and higher operational complexity.",
      "eBGP peering runs between different systems, usually on direct links; iBGP inside one system distributes edge routes to interior routers. The strict iBGP rule: a route learned from an iBGP peer is never readvertised to another iBGP peer, preventing loops—hence full mesh, or route reflectors reflecting with controls, or confederations subdividing the system internally.",
      "A dual-provider enterprise edge is the classic design: advertise our prefixes to both, receive default or full routes by memory and policy, maximum-prefix limits protecting against a full-table leak, peer authentication, and strict inbound/outbound filtering: advertise only our prefixes, accept only what was agreed. Public BGP mistakes drop companies and countries; caution here is the profession.",
    ],
    sections: [
      {
        title: {
          ar: "جيرة آمنة بحدود صارمة (Safe Peering)",
          en: "Safe peering with strict limits",
        },
        paragraphs: {
          ar: [
            "كل جيرة eBGP بترشيح صادر يسمح ببادئاتنا فقط ووارد يسمح بالمتفق عليه، وحد مسارات قصوى يغلق الجيرة عند تسرب، ومصادقة، ووصف يوثق المزود ورقم تذكرة العقد. إعلان بادئة لا نملكها خطف مسار (Route Hijack) ولو كان خطأ مطبعيًا.",
            "داخليًا عاكسات مسارات في قلب الشبكة تخدم موجّهات الحافة والفروع، مع نسخ احتياطية للعاكس نفسه. الخطوة التالية (Next Hop) لمسارات eBGP يجب أن تصلها موجّهات iBGP عبر IGP أو إعادة كتابة next-hop-self مدروسة.",
          ],
          en: [
            "Every eBGP peering has outbound filtering allowing only our prefixes, inbound allowing only what was agreed, a maximum-prefix limit closing the session on leak, authentication, and a description documenting provider and contract ticket. Advertising a prefix we do not own is route hijacking, even if a typo.",
            "Internally, route reflectors in the core serve edge and branch routers, with backup reflectors themselves. The next hop of eBGP routes must be reachable by iBGP routers via IGP or deliberate next-hop-self rewriting.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "router bgp 65001\n bgp router-id 10.10.255.1\n neighbor 203.0.113.1 remote-as 64500\n neighbor 203.0.113.1 description ISP-A primary\n neighbor 203.0.113.1 maximum-prefix 1000 90\n neighbor 203.0.113.1 route-map ISP-A-IN in\n neighbor 203.0.113.1 route-map OUR-PREFIXES-OUT out\n network 198.51.100.0 mask 255.255.255.0\n! Verify\nshow ip bgp summary\nshow ip bgp",
          explanation: {
            ar: "جيرة بمزود بحدود وترشيح وإعلان بادئتنا فقط وتحقق بالملخص والجدول.",
            en: "Provider peering with limits, filtering, only our prefix advertised, summary/table verification.",
          },
          expectedOutput:
            "Neighbor        V    AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd\n203.0.113.1     4 64500     120     118        5    0    0 01:12:44        2",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: نظامان مستقلان (Packet Tracer Lab)",
          en: "Packet Tracer lab: two autonomous systems",
        },
        paragraphs: {
          ar: [
            "ابنِ شركتك AS 65001 بموجّهي حافة وiBGP بينهما، ومزودًا AS 64500 بموجّهين. هيّئ eBGP وتبادل بادئات موثقة، وراقب AS Path في الجداول، ثم عطّل رابط مزود وراقب بقاء الوصول عبر البديل، ثم جرّب إعلان بادئة غير مملوكة ولاحظ رفض الترشيح الصادر.",
            "وثّق جداول BGP قبل كل تغيير وبعده وفسّر كل سمة في المسار الفائز.",
          ],
          en: [
            "Build your company AS 65001 with two edge routers and iBGP between them, and a provider AS 64500 with two routers. Configure eBGP, exchange documented prefixes, watch AS path in tables, disable a provider link and watch reachability survive via the alternative, then try advertising an unowned prefix and observe outbound filtering reject it.",
            "Document BGP tables before and after each change and explain every attribute of the winning path.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "ترشيح صادر قبل أول إعلان (Filter Before Advertising)",
            en: "Filter before advertising",
          },
          body: {
            ar: "جيرة BGP بلا ترشيح صادر قد تعلن مسارات تعلمتها من مزود لمزود آخر فتصبح عبورًا مجانيًا يخنق روابطك.",
            en: "BGP peering without outbound filtering may advertise routes learned from one provider to another, making you free transit choking your links.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "عبور مجاني بالخطأ (Accidental Transit)",
          en: "Accidental transit",
        },
        body: {
          ar: "إعلان مسارات مزود لمزود آخر يحول مؤسستك جسر عبور لحركة الإنترنت حتى تنهار روابطك.",
          en: "Advertising one provider's routes to another turns your enterprise into an internet transit bridge until links collapse.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطوة تالية غير قابلة للوصول (Unreachable Next Hop)",
          en: "Unreachable next hop",
        },
        body: {
          ar: "مسارات eBGP بخطوة تالية خارجية لا يعرفها الداخل تبقى في الجدول بلا تمرير؛ عالج بـIGP أو next-hop-self.",
          en: "eBGP routes with external next hops unknown inside stay in the table without forwarding; fix via IGP or next-hop-self.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطف بادئة بخطأ مطبعي (Typo Hijack)",
          en: "Typo prefix hijack",
        },
        body: {
          ar: "إعلان بادئة لا تملكها، ولو خطأ، يجذب حركة غيرك إليك ومسؤولية قانونية وتشغيلية فورية.",
          en: "Advertising a prefix you do not own, even by mistake, attracts others' traffic and immediate legal/operational liability.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم حافة بمزودين (Dual-Provider Edge)",
          en: "Exercise 1: dual-provider edge design",
        },
        prompt: {
          ar: "مؤسسة ببادئة /24 ومزودين وروابط متساوية وهدف استمرار عند سقوط مزود دون توازن معقد. صمّم الجيرة والترشيح والحدود وسياسة وارد وصادر.",
          en: "An enterprise with a /24 prefix, two providers, equal links, and continuity goal on provider failure without complex balancing. Design peering, filtering, limits, and in/out policy.",
        },
        requirements: {
          ar: [
            "ترشيح صادر ببادئتنا فقط ووارد متفق عليه",
            "حد مسارات ومصادقة ووصف عقد",
            "سلوك سقوط مزود متوقع وموثق",
          ],
          en: [
            "Outbound filter our prefix only, inbound agreed",
            "Prefix limits, authentication, contract description",
            "Expected documented provider-failure behavior",
          ],
        },
        hint: {
          ar: "افتراضي من كل مزود أبسط من جدول كامل لمعظم المؤسسات.",
          en: "A default from each provider is simpler than full table for most enterprises.",
        },
        solution: {
          language: "text",
          code: "Advertise 198.51.100.0/24 to both ISPs (outbound filter exact)\nAccept default-only from each (inbound filter), max-prefix 100\nAS path prepending on backup ISP for inbound preference\nFailover: default via surviving ISP, iBGP distributes internally",
          explanation: {
            ar: "بساطة مقصودة مع حماية ترشيح كاملة.",
            en: "Deliberate simplicity with full filtering protection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص جيرة لا تتشكل (BGP Session Down)",
          en: "Exercise 2: diagnose BGP session down",
        },
        prompt: {
          ar: "جيرة eBGP عالقة Active. شخّص: وصول IP، رقم AS، مصادقة، TTL متعدد القفزات، ترشيح حزم 179.",
          en: "An eBGP session stuck Active. Diagnose: IP reachability, AS number, authentication, multihop TTL, port 179 filtering.",
        },
        requirements: {
          ar: [
            "معنى حالة Active بدقة",
            "فحص وصول ومنفذ TCP 179",
            "إصلاح وتحقق بـ Established ومسارات",
          ],
          en: [
            "Exact meaning of Active state",
            "Reachability and TCP 179 checks",
            "Fix verified by Established and prefixes",
          ],
        },
        hint: {
          ar: "Active تعني محاولة اتصال TCP لا تنجح.",
          en: "Active means TCP connection attempts failing.",
        },
        solution: {
          language: "ios",
          code: "show ip bgp summary\nping 203.0.113.1\nshow running-config | section router bgp\n! Verify remote-as, neighbor IP, password, ebgp-multihop if needed",
          explanation: {
            ar: "حالة الجلسة تخبر مرحلة الفشل قبل أي تخمين.",
            en: "Session state tells the failure stage before any guessing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BGP سياسات بين أنظمة مستقلة لا أقصر مسار داخل شركة.",
      "قاعدة iBGP تفرض شبكة كاملة أو عاكسات مسارات.",
      "ترشيح صادر ووارد وحد مسارات حماية حافة إلزامية.",
      "إعلان ما لا تملك خطف ولو كان خطأ.",
    ],
    takeawaysEn: [
      "BGP is policy between autonomous systems, not shortest path inside a company.",
      "The iBGP rule forces full mesh or route reflectors.",
      "Outbound/inbound filtering and prefix limits are mandatory edge protection.",
      "Advertising what you do not own is hijacking, even by mistake.",
    ],
    glossary: [
      {
        term: "النظام المستقل (Autonomous System)",
        definition: {
          ar: "شبكة بسياسة توجيه واحدة ورقم AS معلن.",
          en: "A network with one routing policy and a public AS number.",
        },
      },
      {
        term: "مسار الأنظمة (AS Path)",
        definition: {
          ar: "قائمة الأنظمة التي عبرها المسار لمنع الحلقات والسياسة.",
          en: "List of systems a route crossed, for loop prevention and policy.",
        },
      },
      {
        term: "عاكس المسارات (Route Reflector)",
        definition: {
          ar: "يوزع مسارات iBGP دون شبكة جيرة كاملة.",
          en: "Distributes iBGP routes without full mesh.",
        },
      },
      {
        term: "خطف المسار (Route Hijack)",
        definition: {
          ar: "إعلان بادئة غير مملوكة لجذب حركتها.",
          en: "Advertising an unowned prefix to attract its traffic.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! BGP edge: filter in/out, max-prefix, authenticate, advertise only ours\n! verify: show ip bgp summary (Established + prefix count)",
    quiz: [
      {
        questionAr: "لماذا لا تعيد موجّهات iBGP إعلان مسار iBGP لجار iBGP آخر؟",
        questionEn:
          "Why don't iBGP routers readvertise an iBGP route to another iBGP peer?",
        optionsAr: [
          "منع حلقات داخل النظام المستقل",
          "تشفير المسارات",
          "تسريع التقارب",
          "توفير ذاكرة",
        ],
        optionsEn: [
          "Preventing loops inside the autonomous system",
          "Encrypting routes",
          "Speeding convergence",
          "Saving memory",
        ],
        answer: 0,
        explanationAr:
          "AS Path لا يتغير داخل النظام فاحتاجت قاعدة بديلة ضد الحلقات.",
        explanationEn:
          "AS path does not change inside the system, so another anti-loop rule was needed.",
      },
      {
        questionAr:
          "مؤسسة تعلن مسارات مزودها الأول لمزودها الثاني بلا ترشيح. النتيجة؟",
        questionEn:
          "An enterprise advertises provider one's routes to provider two unfiltered. Result?",
        optionsAr: [
          "توازن مثالي",
          "تصبح عبورًا مجانيًا تخنق روابطه حركة غيره",
          "أمن أعلى",
          "تقارب أسرع",
        ],
        optionsEn: [
          "Perfect balancing",
          "It becomes free transit, others' traffic choking its links",
          "Higher security",
          "Faster convergence",
        ],
        answer: 1,
        explanationAr: "الترشيح الصادر يمنع التحول إلى جسر عبور.",
        explanationEn: "Outbound filtering prevents becoming a transit bridge.",
      },
      {
        questionAr: "حد المسارات القصوى على جيرة مزود يحمي من:",
        questionEn: "Maximum-prefix on a provider session protects against:",
        optionsAr: [
          "انتهاء شهادة",
          "بطء الرابط",
          "تسرب جدول مسارات ضخم يغرق الموجّه",
          "اختلاف MTU",
        ],
        optionsEn: [
          "Certificate expiry",
          "Link slowness",
          "A huge route-table leak flooding the router",
          "MTU mismatch",
        ],
        answer: 2,
        explanationAr: "إغلاق الجيرة عند تجاوز الحد أهون من انهيار الموجّه.",
        explanationEn:
          "Closing the session past the limit beats router collapse.",
      },
      {
        questionAr: "عاكس المسارات يحل مشكلة:",
        questionEn: "Route reflectors solve the problem of:",
        optionsAr: [
          "عنونة IPv6",
          "جودة الخدمة",
          "تشفير iBGP",
          "شبكة جيرة iBGP الكاملة المتضخمة",
        ],
        optionsEn: [
          "IPv6 addressing",
          "QoS",
          "iBGP encryption",
          "Exploding iBGP full mesh",
        ],
        answer: 3,
        explanationAr: "انعكاس مضبوط بدل جيرة كل موجّه بكل موجّه.",
        explanationEn:
          "Controlled reflection instead of every router peering with every router.",
      },
    ],
  },
];
