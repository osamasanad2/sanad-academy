import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "routing-table-forwarding",
    titleAr:
      "جدول التوجيه (Routing Table) وقرار التمرير: أطول بادئة مطابقة (Longest Prefix Match) والمسافة الإدارية (Administrative Distance)",
    titleEn:
      "Routing table and forwarding decision: longest prefix match and administrative distance",
    summaryAr:
      "كيف يقرر الموجّه مصير كل حزمة: قراءة جدول التوجيه سطرًا سطرًا، رموز المصادر C وS وO، أطول بادئة مطابقة أولًا، المسافة الإدارية بين المصادر، المقياس داخل البروتوكول، والقفزة التالية والواجهة الخارجة، مع تتبع حزم عبر شبكة الشركة.",
    summaryEn:
      "How a router decides every packet's fate: reading the routing table line by line, source codes C, S, O, longest prefix match first, administrative distance between sources, metric within a protocol, next hop and exit interface, tracing packets across the company network.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["وحدتا الأساسيات والوصول، خصوصًا العنونة وSVI."],
    prerequisitesEn: [
      "Fundamentals and access units, especially addressing and SVIs.",
    ],
    objectivesAr: [
      "قراءة جدول توجيه كامل وفك رموزه.",
      "تطبيق أطول بادئة مطابقة على وجهات متنافسة.",
      "ترتيب المصادر بالمسافة الإدارية.",
      "التمييز بين AD والمقياس وموضع كل منهما.",
      "تتبع قرار تمرير حزمة حتى الواجهة الخارجة.",
    ],
    objectivesEn: [
      "Read a full routing table and decode its symbols.",
      "Apply longest prefix match to competing destinations.",
      "Rank sources by administrative distance.",
      "Distinguish AD from metric and where each applies.",
      "Trace a packet forwarding decision to the exit interface.",
    ],
    explanationAr: [
      "جدول التوجيه قائمة شبكات وجهة مع قفزة تالية (Next Hop) أو واجهة خارجة ومصدر تعلم. رموز: C متصلة مباشرة وL محلية بعنوان الواجهة /32 وS ثابتة وO من OSPF وD من EIGRP وB من BGP و* مرشحة افتراضية. كل سطر يجيب: لأي وجهة، عبر من، من أين عرفت، وبأي ثقة وتكلفة.",
      "قرار التمرير بترتيب صارم: أولًا أطول بادئة مطابقة (Longest Prefix Match) — المسار الأكثر تحديدًا للوجهة يفوز مهما كان مصدره، فمسار /26 يهزم /24 يهزم الافتراضي /0. إن تطابقت البادئة نفسها من مصادر مختلفة حسمت المسافة الإدارية (Administrative Distance) الأقل ثقةً أعلى. وإن تطابق المصدر أيضًا حسم المقياس (Metric) الأقل داخل البروتوكول.",
      "مسافات إدارية تحفظ: متصلة 0، ثابتة 1، EIGRP داخلية 90، OSPF ‏110، IS-IS ‏115، RIP ‏120، EIGRP خارجية 170، غير معروفة 255 لا تُثبّت. مسار ثابت احتياطي بمسافة أعلى من OSPF يسمى عائمًا (Floating Static) يظهر فقط عند سقوط الأساسي.",
      "الموجّه يمرر بناء على IP الوجهة فقط في التوجيه الأساسي، وينقص TTL بواحد كل قفزة ويعيد حساب ترويسة IPv4، ويرمي الحزمة عند TTL صفر مع رسالة ICMP Time Exceeded — أساس traceroute. لا مسار ولا افتراضي يعني رميًا ورسالة وجهة غير قابلة للوصول.",
    ],
    explanationEn: [
      "The routing table lists destination networks with next hop or exit interface and learning source. Codes: C directly connected, L local interface /32, S static, O OSPF, D EIGRP, B BGP, * candidate default. Each line answers: to where, via whom, learned from where, with what trust and cost.",
      "Forwarding decision in strict order: first longest prefix match—the most specific route to the destination wins regardless of source, so /26 beats /24 beats default /0. If the identical prefix arrives from different sources, lowest administrative distance (highest trust) decides. If source also ties, lowest metric within the protocol decides.",
      "Memorize administrative distances: connected 0, static 1, internal EIGRP 90, OSPF 110, IS-IS 115, RIP 120, external EIGRP 170, unknown 255 never installed. A backup static with AD above OSPF is a floating static, appearing only when the primary falls.",
      "The router forwards on destination IP only in basic routing, decrementing TTL each hop and recomputing the IPv4 header checksum, dropping at TTL zero with ICMP Time Exceeded—the basis of traceroute. No route and no default means drop with destination unreachable.",
    ],
    sections: [
      {
        title: { ar: "قراءة جدول HQ-R1", en: "Reading HQ-R1's table" },
        paragraphs: {
          ar: [
            "جدول المقر: شبكات أقسام متصلة عبر SVIs أو واجهات، مسار افتراضي ثابت نحو المزوّد، ومسارات فرع متعلمة OSPF. حزمة لوجهة 192.168.10.70 تطابق /26 هندسة و/24 ملخصًا و/0 افتراضيًا؛ الأطول /26 يفوز فيخرج من واجهة الهندسة مباشرة.",
            "أمر show ip route وجهة بعينها يعرض المسار المختار وسبب اختياره، وهو أسرع من قراءة الجدول كله عند تشخيص وجهة واحدة.",
          ],
          en: [
            "HQ table: department networks connected via SVIs/interfaces, a static default toward the provider, branch routes learned via OSPF. A packet to 192.168.10.70 matches engineering /26, summary /24, and default /0; longest /26 wins, exiting the engineering interface directly.",
            "show ip route for a specific destination shows the chosen route and why—faster than reading the whole table when diagnosing one destination.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip route\nCodes: C - connected, S - static, O - OSPF, * - candidate default\nGateway of last resort is 203.0.113.1 to network 0.0.0.0\nC    192.168.10.0/26 is directly connected, GigabitEthernet0/0\nC    192.168.10.64/26 is directly connected, GigabitEthernet0/1\nO    10.40.0.0/24 [110/20] via 10.255.0.2, Serial0/0/0\nS*   0.0.0.0/0 [1/0] via 203.0.113.1\nHQ-R1# show ip route 192.168.10.70",
          expectedOutput: "Gateway of last resort is 203.0.113.1\nC 192.168.10.0/26 وC 192.168.10.64/26\nO 10.40.0.0/24 [110/20] via 10.255.0.2\nS* 0.0.0.0/0 [1/0] via 203.0.113.1",
          explanation: {
            ar: "جدول بمسارات متصلة وOSPF وافتراضي ثابت.",
            en: "Table with connected, OSPF, and static default routes.",
          },
        },
        table: {
          title: {
            ar: "مسافات إدارية أساسية",
            en: "Core administrative distances",
          },
          headers: {
            ar: ["المصدر", "AD", "ملاحظة"],
            en: ["Source", "AD", "Note"],
          },
          rows: [
            {
              cellsAr: ["متصلة مباشرة", "0", "ثقة مطلقة"],
              cellsEn: ["Directly connected", "0", "Absolute trust"],
            },
            {
              cellsAr: ["ثابتة Static", "1", "يدوية مقصودة"],
              cellsEn: ["Static", "1", "Deliberate manual"],
            },
            {
              cellsAr: ["EIGRP داخلية", "90", "قبل OSPF"],
              cellsEn: ["Internal EIGRP", "90", "Before OSPF"],
            },
            {
              cellsAr: ["OSPF", "110", "قياسي مفتوح"],
              cellsEn: ["OSPF", "110", "Open standard"],
            },
            {
              cellsAr: ["RIP", "120", "قديم بسيط"],
              cellsEn: ["RIP", "120", "Old and simple"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأطول أولًا دائمًا",
            en: "Tip: longest first, always",
          },
          body: {
            ar: "قبل AD والمقياس اسأل عن أطول بادئة مطابقة؛ ترتيب الأسئلة نصف الحل.",
            en: "Before AD and metric ask longest match; question order is half the solution.",
          },
        },
      },
      {
        title: {
          ar: "تنافس مصادر على بادئة واحدة",
          en: "Sources competing for one prefix",
        },
        paragraphs: {
          ar: [
            "شبكة فرع 10.40.0.0/24 تأتي OSPF بمسافة 110 ومقياس 20، وثابتة احتياطية بمسافة 130. الجدول يثبّت OSPF وحدها؛ عند سقوط رابط OSPF تختفي فتصعد الثابتة العائمة تلقائيًا. لو كانت الثابتة بمسافة 1 الافتراضية لهزمت OSPF دائمًا وأخفت أعطاله.",
            "مساران متطابقان مصدرًا وبادئة ومقياسًا يُثبّتان معًا موازنة حمل (ECMP) فيوزع الموجّه التدفقات بينهما. التطابق التام نعمة مقصودة أحيانًا ومصادفة خطرة أحيانًا؛ وثّق قصدك.",
          ],
          en: [
            "Branch network 10.40.0.0/24 arrives via OSPF AD 110 metric 20 and a backup static AD 130. The table installs OSPF only; when the OSPF link falls it vanishes and the floating static rises automatically. At default AD 1 the static would always beat OSPF and hide its failures.",
            "Two routes identical in source, prefix, and metric install together as ECMP load balancing, spreading flows. Perfect ties are sometimes intended blessing, sometimes dangerous accident; document your intent.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "! OSPF route installed; floating static waits\nO    10.40.0.0/24 [110/20] via 10.255.0.2\n! configured but not installed: ip route 10.40.0.0 255.255.255.0 10.255.0.6 130",
          expectedOutput: "المثبت في الجدول: O 10.40.0.0/24 [110/20]\nالثابت العائم بمسافة 130 مهيأ لكن غير مثبت\nعند سقوط OSPF يظهر الثابت مكانه",
          explanation: {
            ar: "عائمة بمسافة 130 تنتظر سقوط OSPF.",
            en: "Floating AD 130 waiting for OSPF to fall.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: AD لا تقارن بين بادئات مختلفة",
            en: "Note: AD never compares different prefixes",
          },
          body: {
            ar: "أطول بادئة تحسم قبل AD مهما اختلفت الثقة.",
            en: "Longest prefix decides before AD however trust differs.",
          },
        },
      },
      {
        title: {
          ar: "بلا مسار: الافتراضي والرمي",
          en: "No route: default and drop",
        },
        paragraphs: {
          ar: [
            "بوابة الملاذ الأخير (Gateway of Last Resort) مسار افتراضي 0.0.0.0/0 يلتقط كل ما لا مسار محدد له نحو المزوّد أو موجّه أعلى. بلا افتراضي وبلا مسار تُرمى الحزمة. افتراضي خاطئ الاتجاه يخلق ثقبًا أسود صامتًا لكل الوجهات المجهولة.",
            "في شبكة داخلية كبيرة قد لا افتراضي في القلب بل مسارات كاملة وملخصات، والافتراضي عند الحدود فقط. موضع الافتراضي قرار تصميم لا عادة.",
          ],
          en: [
            "The gateway of last resort is default route 0.0.0.0/0 catching everything without a specific route toward provider or upstream router. Without default and without route, packets drop. A wrong-direction default black-holes all unknown destinations silently.",
            "In a large internal network the core may carry no default, only full routes and summaries, with default only at edges. Default placement is a design decision, not habit.",
          ],
        },
        code: {
          language: "text",
          snippet:
            'HQ-R1# show ip route 198.51.100.25\nRouting entry for 0.0.0.0/0, supernet\n  Known via "static", distance 1, metric 0, candidate default path\n  Routing Descriptor Blocks:\n  * 203.0.113.1, via GigabitEthernet0/2',
          expectedOutput: "Routing entry for 0.0.0.0/0, supernet\nKnown via \"static\", distance 1, metric 0\n* 203.0.113.1, via GigabitEthernet0/2",
          explanation: {
            ar: "وجهة مجهولة يلتقطها الافتراضي نحو المزوّد.",
            en: "Unknown destination caught by default toward provider.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: افتراضي متبادل حلقة",
            en: "Warning: mutual defaults loop",
          },
          body: {
            ar: "موجّهان كل منهما افتراضيه للآخر يدوّران المجهول حتى TTL صفر.",
            en: "Two routers defaulting to each other loop unknowns until TTL zero.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة AD قبل طول البادئة",
          en: "Mistake: comparing AD before prefix length",
        },
        body: {
          ar: "الأطول يفوز أولًا مهما كانت الثقة.",
          en: "Longest wins first regardless of trust.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثابتة احتياطية بمسافة 1",
          en: "Mistake: backup static at AD 1",
        },
        body: {
          ar: "تهزم الديناميكي دائمًا وتخفي أعطاله؛ اجعلها عائمة.",
          en: "Always beats dynamic and hides failures; make it floating.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: افتراضي بلا تحقق اتجاه",
          en: "Mistake: unverified default direction",
        },
        body: {
          ar: "ثقب أسود لكل مجهول؛ اختبر وجهة خارجية.",
          en: "Black hole for all unknowns; test an external destination.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: اختر المسار", en: "Exercise: choose the route" },
        prompt: {
          ar: "جدول فيه: 10.0.0.0/8 عبر A، و10.40.0.0/24 عبر B، و0.0.0.0/0 عبر C، و10.40.0.0/24 ثابتة بمسافة 1 عبر D وOSPF بمسافة 110 عبر B. حزمة إلى 10.40.0.55: أي مسار يفوز ولماذا بترتيب القرار؟",
          en: "Table: 10.0.0.0/8 via A, 10.40.0.0/24 via B, 0.0.0.0/0 via C, plus 10.40.0.0/24 static AD1 via D and OSPF AD110 via B. Packet to 10.40.0.55: which route wins and why, in decision order?",
        },
        requirements: {
          ar: ["ابدأ بأطول بادئة.", "ثم احسم المصدرين."],
          en: ["Start with longest prefix.", "Then settle the two sources."],
        },
        hint: {
          ar: "/24 أطول من /8 و/0، وبين /24ين الأقل AD.",
          en: "/24 beats /8 and /0; between /24s lowest AD.",
        },
        solution: {
          language: "text",
          code: "Longest match: /24 (beats /8 and /0). Between static AD1 (D) and OSPF AD110 (B): static wins.\nInstalled/used: 10.40.0.0/24 via D.",
          explanation: {
            ar: "قرار بمرحلتين: طول ثم ثقة.",
            en: "Two-stage decision: length, then trust.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم عائمة",
          en: "Exercise: design a floating static",
        },
        prompt: {
          ar: "شبكة فرع تصل OSPF عبر رابط أساسي، ورابط احتياطي أبطأ لقفرة 10.255.0.6. اكتب مسارًا ثابتًا عائمًا لا يظهر إلا عند سقوط OSPF، وبرر مسافته.",
          en: "A branch network arrives via OSPF on a primary link, with slower backup next hop 10.255.0.6. Write a floating static appearing only when OSPF falls; justify its distance.",
        },
        requirements: {
          ar: ["مسافة أعلى من 110.", "وجهة وقناع صحيحان."],
          en: ["Distance above 110.", "Correct destination and mask."],
        },
        hint: {
          ar: "130 اختيار شائع فوق OSPF.",
          en: "130 is a common choice above OSPF.",
        },
        solution: {
          language: "text",
          code: "ip route 10.40.0.0 255.255.255.0 10.255.0.6 130\n! AD130 > OSPF 110: installed only when OSPF route disappears",
          explanation: {
            ar: "عائمة تنتظر بصمت حتى الحاجة.",
            en: "Floating silently until needed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قرار التمرير: أطول بادئة ثم AD ثم مقياس.",
      "متصلة 0 وثابتة 1 وOSPF ‏110 تحفظ.",
      "عائمة احتياطية بمسافة فوق الديناميكي.",
      "افتراضي /0 ملاذ أخير عند الحدود.",
      "TTL ينقص كل قفزة وأساس traceroute.",
    ],
    takeawaysEn: [
      "Forwarding: longest prefix, then AD, then metric.",
      "Connected 0, static 1, OSPF 110 memorized.",
      "Floating backup sits above dynamic AD.",
      "Default /0 is edge last resort.",
      "TTL decrements per hop, basis of traceroute.",
    ],
    glossary: [
      {
        term: "Longest Prefix Match",
        definition: {
          ar: "أطول بادئة مطابقة تحسم التمرير أولًا.",
          en: "Most specific matching route decides first.",
        },
      },
      {
        term: "Administrative Distance",
        definition: {
          ar: "مسافة إدارية ثقة مصدر المسار.",
          en: "Route source trust value.",
        },
      },
      {
        term: "Metric",
        definition: {
          ar: "مقياس تكلفة داخل بروتوكول واحد.",
          en: "Cost measure within one protocol.",
        },
      },
      {
        term: "Floating Static",
        definition: {
          ar: "مسار ثابت عائم احتياطي بمسافة عالية.",
          en: "Backup static with high AD.",
        },
      },
      {
        term: "Gateway of Last Resort",
        definition: {
          ar: "بوابة ملاذ أخير بمسار افتراضي.",
          en: "Default-route gateway of last resort.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA routing table reading\nshow ip route\nshow ip route 192.168.10.70\n! Decision: longest prefix -> AD -> metric",
    quiz: [
      {
        questionAr: "وجهة تطابق /24 و/16 و/0. الفائز:",
        questionEn: "Destination matches /24, /16, /0. Winner:",
        optionsAr: ["/0 الافتراضي", "/16", "/24 الأطول", "الأقل AD دائمًا"],
        optionsEn: ["Default /0", "/16", "Longest /24", "Always lowest AD"],
        answer: 2,
        explanationAr: "أطول بادئة مطابقة تحسم أولًا.",
        explanationEn: "Longest prefix match decides first.",
      },
      {
        questionAr: "بادئة واحدة من ثابتة وOSPF؛ المثبتة:",
        questionEn: "Same prefix from static and OSPF; installed:",
        optionsAr: [
          "OSPF لمقياسها",
          "كلتاهما دائمًا",
          "لا واحدة",
          "الثابتة بمسافة 1 مقابل 110",
        ],
        optionsEn: [
          "OSPF for its metric",
          "Always both",
          "Neither",
          "Static AD1 versus 110",
        ],
        answer: 3,
        explanationAr: "الأقل AD عند تطابق البادئة.",
        explanationEn: "Lowest AD on identical prefix.",
      },
      {
        questionAr: "مسافة OSPF الإدارية:",
        questionEn: "OSPF administrative distance:",
        optionsAr: ["110", "90", "120", "1"],
        optionsEn: ["110", "90", "120", "1"],
        answer: 0,
        explanationAr: "OSPF ‏110 وEIGRP داخلية 90 وRIP ‏120.",
        explanationEn: "OSPF 110, internal EIGRP 90, RIP 120.",
      },
      {
        questionAr: "عائمة صحيحة فوق OSPF مسافتها:",
        questionEn: "Correct floating static above OSPF has AD:",
        optionsAr: ["1", "130", "90", "0"],
        optionsEn: ["1", "130", "90", "0"],
        answer: 1,
        explanationAr: "أعلى من 110 فتنتظر سقوط OSPF.",
        explanationEn: "Above 110, waiting for OSPF to fall.",
      },
    ],
  },
  {
    slug: "static-routing",
    titleAr:
      "التوجيه الثابت (Static Routing): افتراضي ومضيف وعائم وتلخيص وروابط نقطة لنقطة",
    titleEn:
      "Static routing: default, host, floating, summary, and point-to-point links",
    summaryAr:
      "تحكم يدوي كامل حيث يناسب: مسارات شبكة وافتراضية ومضيف /32، قفزة تالية مقابل واجهة خارجة، ثابتة عائمة للاحتياط، ملخص ثابت، ومتى الثابت أفضل من الديناميكي ومتى يصبح عبئًا، مع بناء توجيه فرع الشركة كاملًا بلا بروتوكول.",
    summaryEn:
      "Full manual control where it fits: network, default, and /32 host routes, next hop versus exit interface, floating backup statics, summary statics, when static beats dynamic and when it becomes burden, building complete branch routing with no protocol.",
    duration: "80 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درس جدول التوجيه وقرار التمرير السابق."],
    prerequisitesEn: ["Previous routing-table lesson."],
    objectivesAr: [
      "كتابة مسارات ثابتة بشبكة وافتراضي ومضيف.",
      "الاختيار بين قفزة تالية وواجهة خارجة بوعي.",
      "بناء احتياط عائم وملخص ثابت.",
      "تقييم ثابت مقابل ديناميكي لحجم شبكة.",
      "تشخيص مسار ثابت لا يثبت أو لا يمرر.",
    ],
    objectivesEn: [
      "Write network, default, and host statics.",
      "Choose next hop versus exit interface deliberately.",
      "Build floating backup and summary statics.",
      "Evaluate static versus dynamic by network size.",
      "Diagnose a static that will not install or forward.",
    ],
    explanationAr: [
      "المسار الثابت إدخال يدوي: ip route وجهة قناع قفزة-تالية. افتراضي 0.0.0.0 0.0.0.0 نحو المزوّد، ومضيف /32 لجهاز بعينه كخادم إدارة، وشبكة لأقسام فرع. لا تبادل ولا تقارب ولا عبء بروتوكول، لكن كل تغيير طوبولوجيا يحتاج يدًا بشرية في كل موجّه متأثر.",
      "قفزة تالية عنوان IP للموجّه التالي ويحتاج الموجّه حلها لواجهة خارجة ببحث متكرر، وواجهة خارجة مباشرة تناسب روابط نقطة لنقطة التسلسلية. على إيثرنت متعدد الوصول تحديد واجهة فقط يجعل الموجّه يظن الوجهة محلية فيرسل ARP عن كل عنوان بعيد — عبء ومخاطر؛ القاعدة: قفزة تالية على الإيثرنت، أو كلتاهما معًا توثيقًا وأداءً.",
      "الثابت ممتاز عند حدود شبكة صغيرة وفرع بمسار واحد وافتراضي نحو مزوّد واحتياط عائم ومسار مضيف حساس. ويصبح عبئًا مع عشرات الشبكات وروابط متغيرة ومسارات بديلة كثيرة؛ هناك ديناميكي كـOSPF يتقارب وحده. مهندس يعرف الحد بينهما لا متعصب لأحدهما.",
      "مسار ثابت لا يثبت في الجدول إن قفزته التالية غير قابلة للوصول أو واجهته هابطة؛ التهيئة موجودة في running-config والجدول صامت. فحص show ip route للوجهة وping القفزة التالية أول تشخيص.",
    ],
    explanationEn: [
      "A static route is a manual entry: ip route destination mask next-hop. Default 0.0.0.0 0.0.0.0 toward provider, host /32 for a specific device like a management server, network routes for branch departments. No exchange, convergence, or protocol overhead—but every topology change needs human hands on each affected router.",
      "Next hop is the next router's IP, resolved recursively to an exit interface; direct exit interface suits serial point-to-point links. On multi-access Ethernet, interface-only makes the router think destinations are local, ARPing for every remote address—overhead and risk; rule: next hop on Ethernet, or both together for documentation and performance.",
      "Static excels at small-network edges, single-path branches, provider defaults, floating backup, and sensitive host routes. It becomes burden with dozens of networks, changing links, and many alternates—there dynamic OSPF converges alone. The engineer knows the boundary, fanatic for neither.",
      "A static will not install if its next hop is unreachable or interface down; config exists in running-config while the table stays silent. Checking show ip route for the destination and pinging the next hop is first diagnosis.",
    ],
    sections: [
      {
        title: {
          ar: "توجيه فرع بلا بروتوكول",
          en: "Branch routing with no protocol",
        },
        paragraphs: {
          ar: [
            "فرع بموجّه واحد وثلاث شبكات أقسام وربط مقر: افتراضي نحو المقر يلتقط كل شيء، والمقر يحتاج مسارات محددة لشبكات الفرع أو ملخصها 10.40.0.0/24 بقفزة موجّه الفرع. التوجيه طريق ذهاب وعودة؛ نسيان العودة أشهر عطل ثابت.",
            "وثّق كل ثابت بتعليق name يذكر غرضه: ip route ... name BRANCH-SUMMARY. بعد سنة يعرف خلفك لماذا وُضع ولا يحذفه خوفًا أو يبقيه جهلًا.",
          ],
          en: [
            "Branch with one router, three department networks, HQ link: a default toward HQ catches everything; HQ needs specific routes to branch networks or their 10.40.0.0/24 summary via the branch router. Routing is go-and-return; forgetting the return is the classic static fault.",
            "Document each static with a name stating purpose: ip route ... name BRANCH-SUMMARY. A year later your successor knows why it exists, neither deleting in fear nor keeping in ignorance.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Branch-R1(config)# ip route 0.0.0.0 0.0.0.0 10.255.0.1 name TO-HQ-DEFAULT\nHQ-R1(config)# ip route 10.40.0.0 255.255.255.0 10.255.0.2 name BRANCH-SUMMARY\nHQ-R1(config)# ip route 0.0.0.0 0.0.0.0 203.0.113.1 name TO-ISP-DEFAULT\nHQ-R1# show ip route static",
          expectedOutput: "show ip route static ←\nS 10.40.0.0/24 via 10.255.0.2 (BRANCH-SUMMARY)\nS* 0.0.0.0/0 via 203.0.113.1 (TO-ISP-DEFAULT)",
          explanation: {
            ar: "افتراضي فرع وملخص عودة وافتراضي مزوّد موثقة بالأسماء.",
            en: "Branch default, return summary, provider default—named and documented.",
          },
        },
        table: {
          title: {
            ar: "قرار: ثابت أم ديناميكي؟",
            en: "Decision: static or dynamic?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["فرع بمسار واحد", "ثابت افتراضي", "بساطة بلا بروتوكول"],
              cellsEn: [
                "Single-path branch",
                "Static default",
                "Simplicity, no protocol",
              ],
            },
            {
              cellsAr: [
                "حرم بعشرات الروابط",
                "OSPF",
                "تقارب تلقائي عند الأعطال",
              ],
              cellsEn: [
                "Campus, dozens of links",
                "OSPF",
                "Automatic failure convergence",
              ],
            },
            {
              cellsAr: [
                "احتياط لرابط أساسي",
                "ثابت عائم",
                "يظهر عند سقوط الديناميكي",
              ],
              cellsEn: [
                "Backup for primary link",
                "Floating static",
                "Appears when dynamic falls",
              ],
            },
            {
              cellsAr: ["نحو مزوّد إنترنت", "ثابت افتراضي", "حدود بسيطة مستقرة"],
              cellsEn: ["Toward ISP", "Static default", "Simple stable edge"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ كل مسار ثابت",
            en: "Tip: name every static route",
          },
          body: {
            ar: "name في أمر المسار توثيق يعيش مع التهيئة نفسها.",
            en: "The name in the route command is documentation living with the config.",
          },
        },
      },
      {
        title: {
          ar: "مضيف وملخص وعائم معًا",
          en: "Host, summary, and floating together",
        },
        paragraphs: {
          ar: [
            "مسار مضيف /32 لخادم نسخ احتياطي عبر رابط مخصص يهزم أي ملخص أوسع بطول البادئة، فيضمن طريقًا مقصودًا لحركة حساسة. ملخص ثابت لأقسام متجاورة يختصر الجدول، وعائم بمسافة 130 يحمي من سقوط أساسي. ثلاث أدوات ثابتة بثلاثة أغراض مختلفة.",
            "احذر ملخصًا أوسع من ملكك: مسار 10.0.0.0/8 نحو فرع يملك /24 واحدة يجذب حركة 10 كلها لثقب. لخّص بدقة ملكك فقط.",
          ],
          en: [
            "A /32 host route for a backup server via a dedicated link beats any wider summary by prefix length, guaranteeing an intended path for sensitive traffic. A summary static for adjacent departments shrinks the table; floating AD130 guards primary failure. Three static tools, three distinct purposes.",
            "Beware summarizing wider than you own: 10.0.0.0/8 toward a branch owning one /24 attracts all 10 traffic into a hole. Summarize exactly your holdings.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# ip route 10.40.0.10 255.255.255.255 10.255.0.6 name BACKUP-SERVER-HOST\nHQ-R1(config)# ip route 10.40.0.0 255.255.255.0 10.255.0.6 130 name BRANCH-FLOATING-BACKUP",
          expectedOutput: "S 10.40.0.10/32 via 10.255.0.6 (BACKUP-SERVER-HOST) مثبت دائمًا\nالعائم /24 بمسافة 130 ينتظر غياب المسار الأفضل",
          explanation: {
            ar: "مضيف /32 مقصود وعائم احتياطي موثقان.",
            en: "Deliberate /32 host and documented floating backup.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ملخص أوسع من الملك",
            en: "Warning: summary wider than ownership",
          },
          body: {
            ar: "يجذب حركة لا تملك وجهاتها فيضيعها؛ دقة الملخص أمانة.",
            en: "Attracts traffic whose destinations you do not own and loses it; summary accuracy is honesty.",
          },
        },
      },
      {
        title: { ar: "تشخيص ثابت صامت", en: "Diagnosing a silent static" },
        paragraphs: {
          ar: [
            "ثابت في التهيئة وغائب عن الجدول: قفزة تالية لا تُحل (شبكتها غير متصلة أو هابطة) أو واجهة خارجة مغلقة. ثابت مثبت ولا تمرير: عودة مفقودة في الطرف الآخر، أو ACL تحجب، أو بوابة جهاز خاطئة. تدرج ping: قفزة تالية، وجهة، ومن الوجهة عودة.",
            "أمر show ip route static يعرض الثابتة المثبتة فقط؛ قارنه بـshow running-config | include ip route لترى المهيأة غير المثبتة أيضًا.",
          ],
          en: [
            "Static in config, absent from table: next hop unresolvable (its network unconnected/down) or exit interface shut. Installed but not forwarding: missing return on the far side, blocking ACL, or wrong host gateway. Staged ping: next hop, destination, and return from destination.",
            "show ip route static shows installed statics only; compare with show running-config | include ip route to also see configured-but-uninstalled ones.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip route static\nHQ-R1# show running-config | include ip route\nHQ-R1# ping 10.255.0.2\nHQ-R1# traceroute 10.40.0.10",
          expectedOutput: "ping 10.255.0.2 ← !!!!! (القفزة التالية حية)\ntraceroute 10.40.0.10 ← قفزات متتالية حتى الوجهة\nإن غاب المسار من show ip route static فهو غير مثبت رغم تهيئته",
          explanation: {
            ar: "مقارنة مثبت بمهيأ وفحص قفزة ووجهة.",
            en: "Comparing installed versus configured; probing hop and destination.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التوجيه ذهاب وعودة",
            en: "Note: routing is go and return",
          },
          body: {
            ar: "مسار ذهاب بلا عودة اتصال ميت مهما صح الذهاب.",
            en: "A forward route without return is dead connectivity however correct.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان مسار العودة",
          en: "Mistake: forgetting the return route",
        },
        body: {
          ar: "الحزم تصل ولا تعود فيبدو العطل غامضًا.",
          en: "Packets arrive, never return; fault looks mysterious.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة فقط على إيثرنت",
          en: "Mistake: interface-only on Ethernet",
        },
        body: {
          ar: "ARP عن كل وجهة بعيدة وعبء ومخاطر.",
          en: "ARP for every remote destination; overhead and risk.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ثابتة بلا اسم غرض",
          en: "Mistake: unnamed static routes",
        },
        body: {
          ar: "خلفك لا يعرف حذفها أم إبقاءها.",
          en: "Your successor cannot judge delete versus keep.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وصّل فرعًا جديدًا",
          en: "Exercise: connect a new branch",
        },
        prompt: {
          ar: "فرع جديد شبكته 10.50.0.0/24 عبر قفزة 10.255.0.10، وافتراضيه نحو مقر بقفزة 10.255.0.9. اكتب مساري الطرفين موثقين وتحققًا لكل منهما.",
          en: "New branch network 10.50.0.0/24 via next hop 10.255.0.10; its default toward HQ via 10.255.0.9. Write both ends' routes, documented, with verification each.",
        },
        requirements: {
          ar: ["ذهاب وعودة صريحان.", "أسماء غرض للمسارين."],
          en: ["Explicit forward and return.", "Purpose names on both routes."],
        },
        hint: {
          ar: "المقر يحتاج شبكة الفرع والفرع يحتاج افتراضيًا.",
          en: "HQ needs the branch network; branch needs a default.",
        },
        solution: {
          language: "text",
          code: "HQ-R1(config)# ip route 10.50.0.0 255.255.255.0 10.255.0.10 name BRANCH2-NET\nBranch2-R1(config)# ip route 0.0.0.0 0.0.0.0 10.255.0.9 name TO-HQ-DEFAULT\n! Verify: show ip route static + ping across both ways",
          explanation: {
            ar: "ذهاب وعودة موثقان ومتحقق منهما.",
            en: "Documented forward and return, verified.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص ثابتًا غائبًا",
          en: "Exercise: diagnose an absent static",
        },
        prompt: {
          ar: "مسار ثابت في running-config لا يظهر في show ip route، وقفزته التالية في شبكة واجهة مغلقة shutdown. فسّر والإصلاح والتحقق.",
          en: "A static in running-config never appears in show ip route; its next hop sits on a shutdown interface's network. Explain, fix, verify.",
        },
        requirements: {
          ar: ["اذكر شرط تثبيت الثابت.", "تحقق بعد الإصلاح."],
          en: [
            "State the static installation condition.",
            "Verify after the fix.",
          ],
        },
        hint: {
          ar: "قفزة غير قابلة للحل تعني مسارًا غير مثبت.",
          en: "Unresolvable next hop means uninstalled route.",
        },
        solution: {
          language: "text",
          code: "Cause: next hop unreachable (interface shut) so route cannot install.\nFix: no shutdown + correct address on that interface; verify show ip route static and ping next hop/destination.",
          explanation: {
            ar: "شرط التثبيت قفزة قابلة للوصول.",
            en: "Installation requires a reachable next hop.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثابت: افتراضي وشبكة ومضيف /32 بلا بروتوكول.",
      "قفزة تالية على الإيثرنت لا واجهة فقط.",
      "ذهاب وعودة واسم غرض لكل مسار.",
      "عائم احتياط وملخص دقيق الملك.",
      "غياب عن الجدول يعني قفزة لا تُحل غالبًا.",
    ],
    takeawaysEn: [
      "Static: default, network, /32 host, no protocol.",
      "Next hop on Ethernet, not interface-only.",
      "Forward and return, purpose name per route.",
      "Floating backup; summary exactly as owned.",
      "Absent from table usually means unresolvable next hop.",
    ],
    glossary: [
      {
        term: "Static Route",
        definition: {
          ar: "مسار ثابت يدوي بلا بروتوكول تبادل.",
          en: "Manual route with no exchange protocol.",
        },
      },
      {
        term: "Default Route",
        definition: {
          ar: "مسار افتراضي 0.0.0.0/0 ملاذ أخير.",
          en: "0.0.0.0/0 last-resort route.",
        },
      },
      {
        term: "Host Route",
        definition: {
          ar: "مسار مضيف /32 لجهاز بعينه.",
          en: "/32 route to one specific host.",
        },
      },
      {
        term: "Next Hop",
        definition: {
          ar: "قفزة تالية عنوان الموجّه التالي.",
          en: "Next router's address.",
        },
      },
      {
        term: "Summary Route",
        definition: {
          ar: "مسار ملخص لشبكات متجاورة.",
          en: "Summary route for adjacent networks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA static routing\nip route 0.0.0.0 0.0.0.0 203.0.113.1 name TO-ISP-DEFAULT\nip route 10.40.0.0 255.255.255.0 10.255.0.2 name BRANCH-SUMMARY\nshow ip route static",
    quiz: [
      {
        questionAr: "مسار افتراضي صحيح الصيغة:",
        questionEn: "Correct default route syntax:",
        optionsAr: [
          "ip route 0.0.0.0 255.255.255.255 203.0.113.1",
          "ip default 203.0.113.1",
          "route 0.0.0.0 via isp",
          "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
        ],
        optionsEn: [
          "ip route 0.0.0.0 255.255.255.255 203.0.113.1",
          "ip default 203.0.113.1",
          "route 0.0.0.0 via isp",
          "ip route 0.0.0.0 0.0.0.0 203.0.113.1",
        ],
        answer: 3,
        explanationAr: "وجهة وقناع صفريان يعني كل الوجهات.",
        explanationEn: "Zero destination and mask mean all destinations.",
      },
      {
        questionAr: "على إيثرنت الأفضل تحديد:",
        questionEn: "On Ethernet best to specify:",
        optionsAr: ["قفزة تالية", "واجهة خارجة فقط", "لا شيء", "VLAN فقط"],
        optionsEn: ["Next hop", "Exit interface only", "Nothing", "VLAN only"],
        answer: 0,
        explanationAr: "واجهة فقط تسبب ARP عن وجهات بعيدة.",
        explanationEn: "Interface-only ARPs for remote destinations.",
      },
      {
        questionAr: "ثابت مهيأ غائب عن الجدول سببه الأرجح:",
        questionEn: "Configured static absent from table, likeliest cause:",
        optionsAr: [
          "اسم المسار طويل",
          "قفزة تالية غير قابلة للوصول",
          "AD مرتفعة دائمًا",
          "لا افتراضي",
        ],
        optionsEn: [
          "Long route name",
          "Next hop unreachable",
          "Always high AD",
          "No default",
        ],
        answer: 1,
        explanationAr: "لا تثبيت بلا قفزة قابلة للحل.",
        explanationEn: "No installation without resolvable next hop.",
      },
      {
        questionAr: "مسار مضيف /32 يهزم ملخص /24 بسبب:",
        questionEn: "A /32 host route beats a /24 summary because:",
        optionsAr: [
          "AD أقل حتمًا",
          "مقياس صفر",
          "أطول بادئة مطابقة",
          "اسم أوضح",
        ],
        optionsEn: [
          "Certainly lower AD",
          "Zero metric",
          "Longest prefix match",
          "Clearer name",
        ],
        answer: 2,
        explanationAr: "الأكثر تحديدًا يفوز أولًا.",
        explanationEn: "Most specific wins first.",
      },
    ],
  },
  {
    slug: "ospf-single-area",
    titleAr:
      "بروتوكول OSPF أحادي المنطقة (Single-Area OSPF): جيران وتكلفة وحالات روابط (LSA)",
    titleEn: "Single-area OSPF: neighbors, cost, and link-state advertisements",
    summaryAr:
      "توجيه ديناميكي قياسي مفتوح: فكرة حالة الرابط وخريطة الشبكة الكاملة، معرف موجّه، تهيئة OSPFv2 بمنطقة 0 وواجهات نشطة وسلبية، تكلفة بعكس عرض النطاق، وجداول جيران وطوبولوجيا وتوجيه، مع بناء OSPF بين مقر وفرع الشركة.",
    summaryEn:
      "Open-standard dynamic routing: link-state idea and full network map, router ID, OSPFv2 configuration with area 0 and active/passive interfaces, bandwidth-inverse cost, neighbor/topology/routing tables, building OSPF between company HQ and branch.",
    duration: "75 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درسا جدول التوجيه والثابت السابقان."],
    prerequisitesEn: ["Previous routing-table and static lessons."],
    objectivesAr: [
      "شرح حالة الرابط مقابل متجه المسافة.",
      "تهيئة OSPFv2 بمنطقة 0 ومعرف موجّه مقصود.",
      "حساب تكلفة OSPF من عرض النطاق.",
      "استعمال واجهات سلبية نحو المستخدمين.",
      "التحقق بجداول جيران وطوبولوجيا وتوجيه.",
    ],
    objectivesEn: [
      "Explain link-state versus distance-vector.",
      "Configure OSPFv2 area 0 with deliberate router ID.",
      "Compute OSPF cost from bandwidth.",
      "Use passive interfaces toward users.",
      "Verify neighbor, topology, and routing tables.",
    ],
    explanationAr: [
      "OSPF بروتوكول حالة رابط (Link-State): كل موجّه يعلن روابطه وحالتها بإعلانات LSA تغمر المنطقة، فيبني كل موجّه خريطة طوبولوجيا كاملة متطابقة ويحسب أقصر مسار بخوارزمية Dijkstra. عكس متجه المسافة الذي يثق بجداول الجيران؛ هنا كل موجّه يرى الخريطة ويحسب بنفسه، فتقارب سريع وبلا حلقات عدّ.",
      "معرف الموجّه (Router ID) هوية 32 بتًا: مضبوط يدويًا أولًا، ثم أعلى عنوان واجهة حلقية Loopback، ثم أعلى واجهة فيزيائية نشطة. اضبطه يدويًا بعنوان حلقي موثق (مثل 1.1.1.1 للمقر و2.2.2.2 للفرع) فلا يتغير بسقوط واجهة ولا يتعارض صدفة.",
      "تكلفة OSPF بعكس عرض النطاق: التكلفة = عرض مرجعي / عرض الواجهة، مرجعي افتراضي 100Mbps فيعطي 1G تكلفة 1 و100M تكلفة 1 أيضًا و10M تكلفة 10 وتسلسلي 1.544M تكلفة 64. تساوي 1G و100M يخفي فرقًا حقيقيًا؛ شبكات حديثة ترفع المرجع بـauto-cost reference-bandwidth 10000 لتمييز 10G وما فوق.",
      "منطقة 0 العمود الفقري وكل المناطق تتصل بها؛ كورسنا أحادي المنطقة فيها كل شيء. واجهات نحو مستخدمين بلا موجّهات تجعل سلبية (Passive) فتُعلن شبكتها ولا ترسل Hello ولا تقبل جيرانًا — أمن وهدوء. شبكات تُعلن بأمر network بقناع معكوس Wildcard أو بتفعيل OSPF على الواجهة مباشرة وهو الأوضح حديثًا.",
    ],
    explanationEn: [
      "OSPF is link-state: each router advertises its links and states via LSAs flooding the area, so every router builds an identical full topology map and computes shortest paths with Dijkstra. Unlike distance-vector trusting neighbors' tables, each router sees the map and computes itself—fast, loop-free convergence.",
      "Router ID is a 32-bit identity: manual setting first, then highest loopback address, then highest active physical interface. Set it manually to a documented loopback-style value (1.1.1.1 HQ, 2.2.2.2 branch) so it never changes with interface loss or collides by chance.",
      "OSPF cost inverses bandwidth: cost = reference / interface bandwidth, default reference 100Mbps giving 1G cost 1, 100M also 1, 10M cost 10, serial 1.544M cost 64. Equal 1G/100M hides a real difference; modern networks raise reference with auto-cost reference-bandwidth 10000 to distinguish 10G and above.",
      "Area 0 is the backbone all areas attach to; our course is single-area with everything in it. Interfaces toward users with no routers go passive: network advertised, no Hellos sent, no neighbors accepted—security and quiet. Networks advertise via network command with wildcard mask or enabling OSPF directly on the interface, the clearer modern way.",
    ],
    sections: [
      {
        title: {
          ar: "OSPF بين المقر والفرع",
          en: "OSPF between HQ and branch",
        },
        paragraphs: {
          ar: [
            "موجّها مقر وفرع بمعرفين مقصودين ومنطقة 0 وواجهات ربط نشطة وأقسام سلبية ومرجع عرض حديث. بعد التهيئة يتبادلان Hello ويبنيان تجاورًا كاملًا Full وتظهر شبكات كل طرف في جدول الآخر برمز O.",
            "قناع معكوس Wildcard عكس القناع: شبكة /24 معكوسها 0.0.0.255 و/26 معكوسها 0.0.0.63. صفر يعني طابق البت وواحد يعني تجاهله؛ عكس منطق ACL المشابه شكلًا.",
          ],
          en: [
            "HQ and branch routers with deliberate IDs, area 0, active link interfaces, passive department interfaces, modern reference bandwidth. After configuration they exchange Hellos, reach Full adjacency, and each side's networks appear in the other's table coded O.",
            "Wildcard mask inverts the mask: /24 wildcard 0.0.0.255, /26 wildcard 0.0.0.63. Zero means match the bit, one means ignore—similar shape to ACL logic.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# router ospf 1\nHQ-R1(config-router)# router-id 1.1.1.1\nHQ-R1(config-router)# auto-cost reference-bandwidth 10000\nHQ-R1(config-router)# passive-interface default\nHQ-R1(config-router)# no passive-interface gigabitEthernet0/2\nHQ-R1(config-router)# network 192.168.10.0 0.0.0.255 area 0\nHQ-R1(config-router)# network 10.255.0.0 0.0.0.3 area 0\nHQ-R1# show ip ospf neighbor\nHQ-R1# show ip route ospf",
          expectedOutput: "show ip ospf neighbor ← 2.2.2.2 FULL عبر Gi0/2\nshow ip route ospf ← مسارات O نحو شبكات الفرع",
          explanation: {
            ar: "OSPF بمعرف مقصود وسلبية افتراضية ونشاط رابط فقط.",
            en: "OSPF with deliberate ID, default passive, link-only activity.",
          },
        },
        table: {
          title: {
            ar: "تكلفة OSPF بمرجعين",
            en: "OSPF cost under two references",
          },
          headers: {
            ar: ["سرعة الواجهة", "مرجع 100M افتراضي", "مرجع 10000M حديث"],
            en: ["Interface speed", "Default 100M ref", "Modern 10000M ref"],
          },
          rows: [
            { cellsAr: ["10Gbps", "1", "1"], cellsEn: ["10Gbps", "1", "1"] },
            { cellsAr: ["1Gbps", "1", "10"], cellsEn: ["1Gbps", "1", "10"] },
            {
              cellsAr: ["100Mbps", "1", "100"],
              cellsEn: ["100Mbps", "1", "100"],
            },
            {
              cellsAr: ["10Mbps", "10", "1000"],
              cellsEn: ["10Mbps", "10", "1000"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سلبية افتراضية ونشّط الروابط",
            en: "Tip: passive by default, activate links",
          },
          body: {
            ar: "passive-interface default ثم no passive لروابط الموجّهات فقط؛ أمن ووضوح.",
            en: "passive-interface default then no passive only on router links; security and clarity.",
          },
        },
      },
      {
        title: { ar: "جداول OSPF الثلاثة", en: "The three OSPF tables" },
        paragraphs: {
          ar: [
            "جدول الجيران (Neighbor Table) من يجاورني وحالته، وقاعدة حالة الرابط (LSDB) خريطة المنطقة الكاملة، وجدول التوجيه نتيجة الحساب. تشخيص بترتيبها: لا جار يعني Hello أو واجهة أو منطقة، جار بلا مسارات يعني إعلان شبكات أو سلبية خاطئة، مسارات بتكلفة غريبة يعني مرجع عرض أو سرعة واجهة.",
            "أمر show ip ospf interface brief يلخص واجهات OSPF ومنطقتها وتكلفتها وجيرانها في شاشة، وهو فحصك الأول بعد التهيئة.",
          ],
          en: [
            "Neighbor table: who adjoins me and state; link-state database: full area map; routing table: computation result. Diagnose in that order: no neighbor means Hello/interface/area; neighbor without routes means network advertisement or wrong passive; odd-cost routes mean reference bandwidth or interface speed.",
            "show ip ospf interface brief summarizes OSPF interfaces, area, cost, and neighbors on one screen—your first post-config check.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip ospf neighbor\nNeighbor ID  Pri  State    Dead Time  Address      Interface\n2.2.2.2      1    FULL/  - 00:00:35   10.255.0.2   GigabitEthernet0/2\nHQ-R1# show ip ospf interface brief\nHQ-R1# show ip route ospf",
          expectedOutput: "2.2.2.2  1  FULL/  -  00:00:35  10.255.0.2  GigabitEthernet0/2\nواجهات OSPF نشطة على رابط الفرع فقط (الباقي passive)",
          explanation: {
            ar: "جار كامل FULL وفحص واجهات ومسارات OSPF.",
            en: "Full neighbor plus interface and route checks.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عملية OSPF برقم محلي",
            en: "Note: OSPF process number is local",
          },
          body: {
            ar: "router ospf 1 رقم عملية محلي لا يلزم تطابقه بين الجيران.",
            en: "router ospf 1 is a local process number; neighbors need not match it.",
          },
        },
      },
      {
        title: {
          ar: "تكلفة مقصودة ومسارات متساوية",
          en: "Deliberate cost and equal paths",
        },
        paragraphs: {
          ar: [
            "رابطان للفرع بتكلفتين مختلفتين يختار OSPF الأقل تكلفة مجموعًا، ومتساويتان يثبّتهما معًا موازنة. تعديل تكلفة واجهة يدويًا ip ospf cost يوجه حركة لطريق مفضل دون تغيير فيزيائي، لكن وثّقه فهو قرار خفي عن قارئ الطوبولوجيا.",
            "تكلفة مسار مجموع تكاليف واجهات الخروج على الطريق؛ مسار قفزتين سريعتين قد يهزم قفزة بطيئة واحدة. احسب المجموع لا عدد القفزات.",
          ],
          en: [
            "Two branch links with different costs: OSPF picks lowest total; equal costs install both balancing. Manual ip ospf cost steers traffic to a preferred path without physical change—document it, as it is invisible to topology readers.",
            "Path cost sums exit-interface costs along the way; two fast hops can beat one slow hop. Sum cost, not hop count.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# interface gigabitEthernet0/3\nHQ-R1(config-if)# description Backup link to Branch (higher cost)\nHQ-R1(config-if)# ip ospf cost 100\nHQ-R1# show ip route 10.40.0.0",
          expectedOutput: "O 10.40.0.0/24 عبر الرابط الأساسي بتكلفة أقل\nالرابط الاحتياطي بتكلفة 100 لا يُستخدم إلا عند سقوط الأساسي",
          explanation: {
            ar: "رفع تكلفة احتياطي ليبقى ثانويًا مقصودًا.",
            en: "Raising backup cost to keep it deliberately secondary.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مرجع عرض مختلف بين موجّهات",
            en: "Warning: differing reference bandwidth",
          },
          body: {
            ar: "تكلفة غير متناسقة تختار مسارات غريبة؛ وحّد المرجع في الشبكة كلها.",
            en: "Inconsistent cost picks strange paths; unify reference network-wide.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معرف موجّه صدفة متغير",
          en: "Mistake: accidental changing router ID",
        },
        body: {
          ar: "اضبطه يدويًا موثقًا من أول يوم.",
          en: "Set it manually and documented from day one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهات مستخدمين نشطة OSPF",
          en: "Mistake: user interfaces OSPF-active",
        },
        body: {
          ar: "Hello بلا داعٍ وثغرة جار غريب؛ اجعلها سلبية.",
          en: "Needless Hellos and rogue-neighbor hole; make passive.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: مرجع افتراضي في شبكة 10G",
          en: "Mistake: default reference in a 10G network",
        },
        body: {
          ar: "1G و10G و100M كلها تكلفة 1 فتختفي الفروق.",
          en: "1G, 10G, 100M all cost 1; differences vanish.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هيئ فرع OSPF",
          en: "Exercise: configure branch OSPF",
        },
        prompt: {
          ar: "هيئ Branch-R1: معرف 2.2.2.2، منطقة 0، شبكة أقسام 10.40.0.0/24 ورابط 10.255.0.0/30، سلبية افتراضية ونشاط رابط فقط، ومرجع حديث. وتحقق بجار ومسار.",
          en: "Configure Branch-R1: ID 2.2.2.2, area 0, department network 10.40.0.0/24 and link 10.255.0.0/30, default passive with link-only activity, modern reference. Verify neighbor and route.",
        },
        requirements: {
          ar: ["قناع معكوس صحيح لكل شبكة.", "أمرا تحقق."],
          en: ["Correct wildcard per network.", "Two verification commands."],
        },
        hint: {
          ar: "/24 معكوسها 0.0.0.255 و/30 معكوسها 0.0.0.3.",
          en: "/24 wildcard 0.0.0.255; /30 wildcard 0.0.0.3.",
        },
        solution: {
          language: "text",
          code: "Branch-R1(config)# router ospf 1\nBranch-R1(config-router)# router-id 2.2.2.2\nBranch-R1(config-router)# auto-cost reference-bandwidth 10000\nBranch-R1(config-router)# passive-interface default\nBranch-R1(config-router)# no passive-interface gigabitEthernet0/2\nBranch-R1(config-router)# network 10.40.0.0 0.0.0.255 area 0\nBranch-R1(config-router)# network 10.255.0.0 0.0.0.3 area 0\nBranch-R1# show ip ospf neighbor\nBranch-R1# show ip route ospf",
          explanation: {
            ar: "تهيئة مرآة للمقر بمعرف وشبكات الفرع.",
            en: "Mirror of HQ config with branch ID and networks.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احسب تكلفة مسار",
          en: "Exercise: compute path cost",
        },
        prompt: {
          ar: "بمرجع 10000Mbps: مسار عبر واجهتي خروج 1G ثم 10G، وبديل عبر واجهة 100M واحدة. احسب تكلفة كل واختر الفائز وبرر ضد عدد القفزات.",
          en: "With 10000Mbps reference: path via 1G then 10G exit interfaces versus alternative via one 100M interface. Compute each cost, pick winner, justify against hop count.",
        },
        requirements: {
          ar: ["تكلفة كل واجهة منفردة.", "مجموع كل مسار."],
          en: ["Per-interface costs.", "Each path total."],
        },
        hint: {
          ar: "1G تكلفتها 10 و10G تكلفتها 1 و100M تكلفتها 100.",
          en: "1G costs 10, 10G costs 1, 100M costs 100.",
        },
        solution: {
          language: "text",
          code: "Path A: 1G(10) + 10G(1) = 11. Path B: 100M(100) = 100.\nWinner A despite more hops: OSPF sums cost, not hops.",
          explanation: {
            ar: "قفزتان سريعتان تهزمان قفزة بطيئة.",
            en: "Two fast hops beat one slow hop.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OSPF خريطة كاملة وحساب أقصر مسار محليًا.",
      "معرف موجّه مقصود موثق دائمًا.",
      "تكلفة بعكس عرض النطاق ومرجع موحد حديث.",
      "سلبية نحو المستخدمين ونشاط للروابط فقط.",
      "جيران ثم LSDB ثم جدول توجيه بترتيب تشخيص.",
    ],
    takeawaysEn: [
      "OSPF: full map, local shortest-path computation.",
      "Router ID always deliberate and documented.",
      "Cost inverses bandwidth; unified modern reference.",
      "Passive toward users, active on links only.",
      "Neighbors, LSDB, routing table in diagnosis order.",
    ],
    glossary: [
      {
        term: "Link-State",
        definition: {
          ar: "حالة رابط: إعلان روابط وبناء خريطة كاملة.",
          en: "Advertising links and building a full map.",
        },
      },
      {
        term: "Router ID",
        definition: {
          ar: "معرف موجّه OSPF بهوية 32 بتًا.",
          en: "32-bit OSPF router identity.",
        },
      },
      {
        term: "LSA",
        definition: {
          ar: "إعلان حالة رابط يغمر المنطقة.",
          en: "Link-state advertisement flooding the area.",
        },
      },
      {
        term: "Passive Interface",
        definition: {
          ar: "واجهة سلبية تعلن شبكتها بلا جيران.",
          en: "Interface advertising its network, no neighbors.",
        },
      },
      {
        term: "Wildcard Mask",
        definition: {
          ar: "قناع معكوس صفره مطابقة وواحده تجاهل.",
          en: "Inverted mask: zero matches, one ignores.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA single-area OSPF\nrouter ospf 1\n router-id 1.1.1.1\n auto-cost reference-bandwidth 10000\n passive-interface default\n network 192.168.10.0 0.0.0.255 area 0\nshow ip ospf neighbor",
    quiz: [
      {
        questionAr: "تكلفة واجهة 100Mbps بمرجع افتراضي 100Mbps:",
        questionEn: "100Mbps interface cost with default 100Mbps reference:",
        optionsAr: ["1", "10", "100", "64"],
        optionsEn: ["1", "10", "100", "64"],
        answer: 0,
        explanationAr: "100/100 = 1، كـ1G تمامًا بالمرجع القديم.",
        explanationEn: "100/100 = 1, same as 1G under old reference.",
      },
      {
        questionAr: "واجهة سلبية OSPF تعني:",
        questionEn: "Passive OSPF interface means:",
        optionsAr: [
          "شبكتها لا تُعلن",
          "تُعلن شبكتها ولا Hello ولا جيران",
          "مغلقة فيزيائيًا",
          "بلا عنوان",
        ],
        optionsEn: [
          "Its network unadvertised",
          "Network advertised, no Hellos/neighbors",
          "Physically shut",
          "Addressless",
        ],
        answer: 1,
        explanationAr: "إعلان بلا تجاور نحو المستخدمين.",
        explanationEn: "Advertise without adjacency toward users.",
      },
      {
        questionAr: "معرف الموجّه الأفضل ضبطًا:",
        questionEn: "Best router ID practice:",
        optionsAr: [
          "ترك الصدفة",
          "أعلى MAC دائمًا",
          "يدوي موثق ثابت",
          "رقم عملية OSPF",
        ],
        optionsEn: [
          "Leave to chance",
          "Always highest MAC",
          "Manual, documented, stable",
          "OSPF process number",
        ],
        answer: 2,
        explanationAr: "ثبات ووضوح بلا تعارض صدفة.",
        explanationEn: "Stability and clarity, no chance collision.",
      },
      {
        questionAr: "قناع معكوس شبكة /26 هو:",
        questionEn: "Wildcard for a /26 network:",
        optionsAr: ["0.0.0.255", "0.0.0.192", "255.255.255.192", "0.0.0.63"],
        optionsEn: ["0.0.0.255", "0.0.0.192", "255.255.255.192", "0.0.0.63"],
        answer: 3,
        explanationAr: "عكس 255.255.255.192 هو 0.0.0.63.",
        explanationEn: "Inverse of 255.255.255.192 is 0.0.0.63.",
      },
    ],
  },
  {
    slug: "ospf-adjacency-troubleshooting",
    titleAr:
      "تجاور OSPF (Adjacency) واستكشاف أعطاله: حالات الجار وDR/BDR وشروط Hello",
    titleEn:
      "OSPF adjacency and troubleshooting: neighbor states, DR/BDR, and Hello conditions",
    summaryAr:
      "لماذا لا يصبح الجاران جارين كاملين: حالات Down إلى Full، انتخاب DR وBDR على شبكات متعددة الوصول، شروط تطابق Hello من منطقة وقناع ومؤقتات ومصادقة وMTU، وأنواع شبكات OSPF، ومنهج تشخيص تجاور عالق خطوة بخطوة.",
    summaryEn:
      "Why neighbors never reach Full: Down-to-Full states, DR/BDR election on multi-access networks, Hello matching conditions—area, mask, timers, authentication, MTU—OSPF network types, and a step-by-step stuck-adjacency diagnosis method.",
    duration: "80 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["درس OSPF أحادي المنطقة السابق إلزامي."],
    prerequisitesEn: ["Previous single-area OSPF lesson is mandatory."],
    objectivesAr: [
      "تتبع حالات الجار من Down إلى Full.",
      "شرح DR/BDR ومتى لا يوجدان.",
      "حصر شروط تطابق Hello والتجاور.",
      "تشخيص عالق في Init و2-Way وExStart.",
      "ضبط أولوية DR مقصودة أو إلغاء انتخاب.",
    ],
    objectivesEn: [
      "Trace neighbor states Down to Full.",
      "Explain DR/BDR and when they do not exist.",
      "Enumerate Hello/adjacency matching conditions.",
      "Diagnose stuck Init, 2-Way, ExStart.",
      "Set deliberate DR priority or disable election.",
    ],
    explanationAr: [
      "حالات الجار: Down لا Hello، وInit سمعت Hello بلا رؤية نفسي فيها، و2-Way رأيت نفسي في Hello الجار فاتصال ثنائي الاتجاه، وExStart تفاوض سيد/تابع لتبادل قاعدة البيانات، وExchange تبادل ملخصات LSA، وLoading طلب الناقص، وFull قواعد متطابقة وتجاور كامل. كل حالة عالقة تشير لعائلة أسباب مختلفة.",
      "على شبكة متعددة الوصول (إيثرنت بموجّهات كثيرة) يُنتخب موجّه معين DR ونائب BDR يتبادل الجميع التجاور الكامل معهما فقط، فيقل فيض LSA من شبكة علاقات كاملة إلى نجمة. الأولوية الأعلى تفوز ثم معرف الموجّه الأعلى؛ أولوية 0 تعني لا ترشح أبدًا. على روابط نقطة لنقطة لا DR ولا BDR ولا انتخاب.",
      "شروط تجاور: منطقة واحدة على الرابط، قناع شبكة متطابق على متعددة الوصول، مؤقتا Hello وDead متطابقان (افتراضيًا 10 و40 ثانية بث)، مصادقة متوافقة، MTU متطابق لعبور ExStart، ومعرفا موجّه مختلفان، وواجهة غير سلبية. اختلاف واحد يكفي لصمت أو علق.",
      "أنواع شبكة OSPF: بث Broadcast بإيثرنت وDR، ونقطة لنقطة Point-to-Point بلا DR وتجاور مباشر، وغير بث NBMA تاريخية. ضبط نوع نقطة لنقطة على رابط موجّهين بإيثرنت يسرّع ويبسّط ويزيل انتخابًا لا حاجة له.",
    ],
    explanationEn: [
      "Neighbor states: Down no Hello, Init heard Hello without seeing myself, 2-Way saw myself in neighbor's Hello (bidirectional), ExStart master/slave negotiation for database exchange, Exchange LSA summaries, Loading requesting missing, Full identical databases and complete adjacency. Each stuck state points to a different cause family.",
      "On multi-access networks (Ethernet with many routers) a DR and BDR are elected; everyone fully adjoins only them, shrinking LSA flooding from full mesh to star. Highest priority wins, then highest router ID; priority 0 means never candidate. On point-to-point links there is no DR/BDR or election.",
      "Adjacency conditions: same area on the link, matching subnet mask on multi-access, matching Hello/Dead timers (default 10/40 broadcast), compatible authentication, matching MTU to pass ExStart, distinct router IDs, non-passive interface. One mismatch suffices for silence or stuck states.",
      "OSPF network types: broadcast on Ethernet with DR, point-to-point with no DR and direct adjacency, historical NBMA. Setting point-to-point on a two-router Ethernet link speeds, simplifies, and removes needless election.",
    ],
    sections: [
      {
        title: {
          ar: "تشخيص عالق بحسب الحالة",
          en: "Diagnosing stuck by state",
        },
        paragraphs: {
          ar: [
            "عالق Init: أسمعه ولا يسمعني — واجهته سلبية أو ACL أو رابط أحادي الاتجاه. عالق 2-Way على متعددة الوصول قد يكون طبيعيًا إن لم نكن DR/BDR. عالق ExStart/Exchange: MTU مختلف غالبًا أو معرف مكرر. لا جار أصلًا: منطقة أو مؤقتات أو مصادقة أو واجهة مغلقة أو شبكة غير معلنة.",
            "أدوات: show ip ospf neighbor للحالة، وshow ip ospf interface للمنطقة والمؤقتات والنوع والأولوية، وdebug ip ospf adj بحذر في مختبر أو نافذة لا إنتاج مزدحم.",
          ],
          en: [
            "Stuck Init: I hear them, they do not hear me—passive interface, ACL, or unidirectional link. Stuck 2-Way on multi-access can be normal if neither is DR/BDR. Stuck ExStart/Exchange: usually MTU mismatch or duplicate ID. No neighbor at all: area, timers, authentication, shut interface, or unadvertised network.",
            "Tools: show ip ospf neighbor for state, show ip ospf interface for area/timers/type/priority, and debug ip ospf adj cautiously in lab or window, not busy production.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip ospf neighbor\nNeighbor ID  Pri  State      Dead Time  Address      Interface\n2.2.2.2      1    FULL/DR    00:00:35   10.255.0.2   Gi0/2\n3.3.3.3      1    2-WAY/DROTHER 00:00:38 10.255.0.3 Gi0/2\n! 2-WAY with DROTHER is normal; FULL expected with DR/BDR",
          expectedOutput: "2.2.2.2 FULL/DR (طبيعي)\n3.3.3.3 2-WAY/DROTHER (طبيعي أيضًا على مقطع متعدد الوصول)",
          explanation: {
            ar: "Full مع DR و2-Way طبيعي مع غيره على متعددة الوصول.",
            en: "Full with DR, normal 2-Way with DROTHER on multi-access.",
          },
        },
        table: {
          title: {
            ar: "حالة عالقة وسببها الأرجح",
            en: "Stuck state and likeliest cause",
          },
          headers: {
            ar: ["الحالة", "المعنى", "الفحص الأول"],
            en: ["State", "Meaning", "First check"],
          },
          rows: [
            {
              cellsAr: [
                "لا جار",
                "لا Hello مقبولة",
                "منطقة/مؤقتات/مصادقة/سلبية",
              ],
              cellsEn: [
                "No neighbor",
                "No accepted Hello",
                "Area/timers/auth/passive",
              ],
            },
            {
              cellsAr: ["Init", "أسمعه ولا يسمعني", "سلبية طرفه أو رابط أحادي"],
              cellsEn: [
                "Init",
                "I hear, they don't",
                "Their passive or unidirectional link",
              ],
            },
            {
              cellsAr: [
                "2-Way DROTHER",
                "طبيعي متعددة وصول",
                "لا إصلاح إن DR/BDR Full",
              ],
              cellsEn: [
                "2-Way DROTHER",
                "Normal multi-access",
                "No fix if DR/BDR Full",
              ],
            },
            {
              cellsAr: ["ExStart", "تفاوض قاعدة عالق", "MTU ومعرف مكرر"],
              cellsEn: [
                "ExStart",
                "Database negotiation stuck",
                "MTU and duplicate ID",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الحالة تشخّص العائلة",
            en: "Tip: state diagnoses the family",
          },
          body: {
            ar: "لا تخمن؛ اقرأ حالة الجار فتضيق الأسباب فورًا.",
            en: "Do not guess; read neighbor state and causes narrow instantly.",
          },
        },
      },
      {
        title: { ar: "DR مقصود أو بلا DR", en: "Deliberate DR or no DR" },
        paragraphs: {
          ar: [
            "مقطع توزيع بموجّهات كثيرة: أولوية عالية للموجّه الأقوى DR وأقل لنائبه وصفر لمن لا يصلح. رابط موجّهين فقط: ip ospf network point-to-point في الطرفين فيختفي الانتخاب ويصل التجاور Full مباشرة.",
            "تغيير أولوية بعد انتخاب قائم لا يعيد الانتخاب فورًا؛ DR الحالي يبقى حتى سقوطه أو إعادة عملية. خطط الأولويات قبل الإنتاج لا بعده.",
          ],
          en: [
            "Distribution segment with many routers: high priority for strongest DR, lower for backup, zero for unsuitable. Two-router link: ip ospf network point-to-point both ends removes election and reaches Full directly.",
            "Changing priority after an election does not re-elect immediately; current DR stays until it falls or process restarts. Plan priorities before production, not after.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1(config)# interface gigabitEthernet0/2\nHQ-R1(config-if)# ip ospf network point-to-point\nHQ-R1(config-if)# description OSPF link to Branch - no DR election\n! Multi-access alternative: ip ospf priority 100 (DR) / 50 (BDR) / 0 (never)",
          expectedOutput: "show ip ospf neighbor ← الحالة FULL/  - بلا DR/BDR\nلأن الرابط point-to-point بين موجّهين فقط",
          explanation: {
            ar: "نقطة لنقطة لرابط موجّهين وأولويات لمقطع متعدد.",
            en: "Point-to-point for two-router link; priorities for multi-access.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أولوية 0 لا ترشح",
            en: "Note: priority 0 never candidate",
          },
          body: {
            ar: "موجّه ضعيف بأولوية 0 لا يصبح DR مهما حدث.",
            en: "A weak router at priority 0 never becomes DR whatever happens.",
          },
        },
      },
      {
        title: { ar: "مؤقتات ومصادقة وMTU", en: "Timers, authentication, MTU" },
        paragraphs: {
          ar: [
            "Hello كل 10 ثوانٍ وDead بعد 40 صمتًا على البث افتراضيًا؛ اختلافهما بين جارين يمنع التجاور أصلًا. مصادقة OSPF برسالة أو تجزئة MD5/SHA بمفتاح متطابق تحمي من جار غريب؛ اختلافها صمت تجاور أيضًا. MTU مختلف يعلق ExStart لأن وصف قاعدة البيانات يحمل MTU الواجهة ويرفضه الطرف.",
            "وحّد هذه الثلاثة في قالب تهيئة قياسي لكل روابط OSPF، فلا تعتمد على ذاكرة مهندس تحت ضغط عطل.",
          ],
          en: [
            "Hello every 10s, Dead after 40s silence on broadcast by default; mismatched timers prevent adjacency entirely. OSPF authentication (simple or MD5/SHA digest, matching key) guards against rogue neighbors; mismatch also silences adjacency. MTU mismatch sticks ExStart because database description carries interface MTU the peer rejects.",
            "Standardize these three in a configuration template for all OSPF links, never relying on an engineer's memory under outage pressure.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-R1# show ip ospf interface gigabitEthernet0/2\n  Network Type POINT_TO_POINT, Cost: 10\n  Timer intervals configured, Hello 10, Dead 40, Wait 40\n  Neighbor Count is 1, Adjacent neighbor count is 1",
          expectedOutput: "Network Type POINT_TO_POINT, Cost: 10\nHello 10, Dead 40, Wait 40\nNeighbor Count is 1, Adjacent neighbor count is 1",
          explanation: {
            ar: "نوع شبكة ومؤقتات وجيران في عرض واحد.",
            en: "Network type, timers, neighbors in one view.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: debug في إنتاج مزدحم",
            en: "Warning: debug on busy production",
          },
          body: {
            ar: "تصحيح OSPF مفصّل قد يخنق معالج موجّه مثقل؛ مختبر أو نافذة وبإيقاف فوري.",
            en: "Verbose OSPF debug can choke a loaded router CPU; lab/window only, stop immediately after.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار 2-Way عطلًا دائمًا",
          en: "Mistake: treating 2-Way as always a fault",
        },
        body: {
          ar: "مع DROTHER على متعددة الوصول هو الطبيعي.",
          en: "With DROTHER on multi-access it is normal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مؤقتات مختلفة بين جارين",
          en: "Mistake: mismatched neighbor timers",
        },
        body: {
          ar: "لا تجاور أصلًا مهما صح الباقي.",
          en: "No adjacency at all however correct the rest.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: أولوية بعد انتخاب وتوقع فوري",
          en: "Mistake: priority change expecting instant re-election",
        },
        body: {
          ar: "DR قائم يبقى حتى سقوطه.",
          en: "Sitting DR stays until it falls.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: شخّص ExStart", en: "Exercise: diagnose ExStart" },
        prompt: {
          ar: "جار OSPF عالق ExStart منذ ساعة، منطقة ومؤقتات ومصادقة متطابقة، وواجهة طرف MTU ‏1500 وأخرى 9000 بعد ترقية جزئية. فسّر والإصلاح والتحقق.",
          en: "OSPF neighbor stuck ExStart for an hour; area, timers, auth match; one interface MTU 1500, other 9000 after partial upgrade. Explain, fix, verify.",
        },
        requirements: {
          ar: ["اذكر آلية رفض وصف قاعدة البيانات.", "وحّد MTU أو تجاهله بوعي."],
          en: [
            "State database-description rejection mechanism.",
            "Unify MTU or consciously ignore it.",
          ],
        },
        hint: {
          ar: "ExStart بصمة MTU الكلاسيكية.",
          en: "ExStart is the classic MTU fingerprint.",
        },
        solution: {
          language: "text",
          code: "Cause: MTU mismatch in DBD exchange sticks ExStart.\nFix: unify interface MTU both ends (preferred); verify neighbor reaches FULL and routes install.",
          explanation: {
            ar: "توحيد MTU يعبر بالتجاور إلى Full.",
            en: "Unified MTU carries adjacency to Full.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم DR مقطع توزيع",
          en: "Exercise: design distribution DR",
        },
        prompt: {
          ar: "مقطع إيثرنت بأربعة موجّهات: قويان وضعيفان. عيّن أولويات DR/BDR/لا ترشح وبرر، واذكر حالات التجاور المتوقعة بين الضعيفين.",
          en: "Ethernet segment with four routers: two strong, two weak. Assign DR/BDR/never priorities with reasoning; state expected adjacency state between the two weak ones.",
        },
        requirements: {
          ar: ["أولوية صفر للضعيفين أو أحدهما مبررة.", "حالة 2-Way متوقعة."],
          en: [
            "Zero priority justified for weak routers.",
            "Expected 2-Way state.",
          ],
        },
        hint: {
          ar: "DROTHER مع DROTHER يبقى 2-Way طبيعيًا.",
          en: "DROTHER to DROTHER stays normal 2-Way.",
        },
        solution: {
          language: "text",
          code: "Strong1 priority 100 (DR), Strong2 priority 50 (BDR), weak routers priority 0 (never).\nWeak-to-weak: 2-WAY/DROTHER normal; each FULL with DR and BDR.",
          explanation: {
            ar: "انتخاب مقصود وحالات متوقعة بلا إنذار كاذب.",
            en: "Deliberate election, expected states, no false alarm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حالات الجار خريطة تشخيص من Down إلى Full.",
      "DR/BDR لمتعددة الوصول فقط ولا انتخاب نقطة لنقطة.",
      "منطقة وقناع ومؤقتات ومصادقة وMTU شروط تجاور.",
      "2-Way مع DROTHER طبيعي لا عطل.",
      "ExStart بصمة MTU غالبًا.",
    ],
    takeawaysEn: [
      "Neighbor states are a diagnosis map, Down to Full.",
      "DR/BDR multi-access only; no election point-to-point.",
      "Area, mask, timers, auth, MTU condition adjacency.",
      "2-Way with DROTHER is normal, not a fault.",
      "ExStart usually fingerprints MTU.",
    ],
    glossary: [
      {
        term: "Adjacency",
        definition: {
          ar: "تجاور كامل Full بقواعد متطابقة.",
          en: "Full adjacency with identical databases.",
        },
      },
      {
        term: "DR/BDR",
        definition: {
          ar: "موجّه معين ونائبه على متعددة الوصول.",
          en: "Designated router and backup on multi-access.",
        },
      },
      {
        term: "Hello Timer",
        definition: {
          ar: "مؤقت رسائل اكتشاف الجيران.",
          en: "Neighbor discovery message timer.",
        },
      },
      {
        term: "ExStart",
        definition: {
          ar: "حالة تفاوض تبادل قاعدة البيانات.",
          en: "Database exchange negotiation state.",
        },
      },
      {
        term: "DROTHER",
        definition: {
          ar: "موجّه ليس DR ولا BDR على المقطع.",
          en: "Router neither DR nor BDR on segment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA OSPF adjacency checks\nshow ip ospf neighbor\nshow ip ospf interface gigabitEthernet0/2\n! Stuck state -> cause family: Init/2-Way/ExStart",
    quiz: [
      {
        questionAr: "جار عالق ExStart سببه الأرجح:",
        questionEn: "Neighbor stuck ExStart, likeliest cause:",
        optionsAr: [
          "اسم مضيف",
          "MTU مختلف بين الطرفين",
          "VLAN صوتية",
          "أولوية DR صفر",
        ],
        optionsEn: [
          "Hostname",
          "MTU mismatch between ends",
          "Voice VLAN",
          "DR priority zero",
        ],
        answer: 1,
        explanationAr: "وصف قاعدة البيانات يرفض MTU المختلف.",
        explanationEn: "Database description rejects mismatched MTU.",
      },
      {
        questionAr: "2-Way بين DROTHERين على إيثرنت يعني:",
        questionEn: "2-Way between two DROTHERs on Ethernet means:",
        optionsAr: [
          "عطل حتمي",
          "حلقة",
          "حالة طبيعية؛ Full مع DR/BDR فقط",
          "مصادقة خاطئة",
        ],
        optionsEn: [
          "Certain fault",
          "Loop",
          "Normal; Full only with DR/BDR",
          "Wrong authentication",
        ],
        answer: 2,
        explanationAr: "تجاور كامل مع DR وBDR وحدهما.",
        explanationEn: "Full adjacency only with DR and BDR.",
      },
      {
        questionAr: "أولوية OSPF صفر تعني:",
        questionEn: "OSPF priority zero means:",
        optionsAr: ["DR دائمًا", "أسرع تجاور", "بلا Hello", "لا يترشح DR أبدًا"],
        optionsEn: [
          "Always DR",
          "Faster adjacency",
          "No Hellos",
          "Never DR candidate",
        ],
        answer: 3,
        explanationAr: "صفر إقصاء كامل من الانتخاب.",
        explanationEn: "Zero is full election exclusion.",
      },
      {
        questionAr: "اختلاف مؤقتي Hello/Dead بين جارين ينتج:",
        questionEn: "Mismatched Hello/Dead timers between neighbors yields:",
        optionsAr: ["لا تجاور أصلًا", "تجاور أبطأ", "DR مزدوج", "تكلفة أعلى"],
        optionsEn: [
          "No adjacency at all",
          "Slower adjacency",
          "Dual DR",
          "Higher cost",
        ],
        answer: 0,
        explanationAr: "تطابق المؤقتات شرط Hello أساسي.",
        explanationEn: "Timer match is a core Hello condition.",
      },
    ],
  },
];
