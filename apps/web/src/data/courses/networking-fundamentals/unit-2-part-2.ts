import type { CourseLesson } from "@/data/course-types";

export const networkingUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "routing-switching-vlans",
    titleAr:
      "التوجيه والتبديل وVLAN: جداول الطرق وبروتوكولاتها وفصل الشبكات منطقيًا",
    titleEn:
      "Routing, switching, and VLANs: path tables, protocols, and logical network separation",
    summaryAr:
      "المبدّل يسلّم داخل الشبكة بجدول MAC، والموجّه يختار بين الشبكات بجدول توجيه (Routing Table) يقارن وجهة الحزمة بأطول بادئة مطابقة. الطرق إما ثابتة يكتبها مهندس أو ديناميكية تتعلمها بروتوكولات مثل OSPF داخل المؤسسة وBGP بين شبكات الإنترنت. وVLAN تقسم مبدّلًا واحدًا شبكات منطقية منفصلة بوسم 802.1Q، فيعيش الضيوف والخوادم على عتاد واحد معزولين، ولا يلتقيان إلا عبر موجّه بسياسة. فهم أطول مطابقة وبوابة افتراضية وحلقات تبديل وSTP يحول مخطط أي شبكة من رسم غامض إلى قرارات قابلة للتنبؤ.",
    summaryEn:
      "A switch delivers inside the network by MAC table; a router chooses between networks by routing table, matching the packet destination against the longest matching prefix. Routes are either static, written by an engineer, or dynamic, learned by protocols like OSPF inside an organization and BGP between internet networks. VLANs split one switch into separate logical networks with 802.1Q tags, so guests and servers live isolated on one hardware, meeting only via a router with policy. Understanding longest-prefix match, default gateway, switching loops, and STP turns any network diagram from a mysterious drawing into predictable decisions.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2328",
    prerequisitesAr: [
      "وحدة أولى كاملة: MAC وARP وعنونة وتقسيم وفصل وظيفي.",
      "فكرة بوابة افتراضية من درس العنونة.",
      "طرفية لعرض جدول توجيه جهازك.",
    ],
    prerequisitesEn: [
      "Full unit one: MAC, ARP, addressing, subnetting, functional separation.",
      "Default gateway idea from the addressing lesson.",
      "Terminal to display your device's routing table.",
    ],
    objectivesAr: [
      "قراءة جدول توجيه وتفسير كل سطر: وجهة وبوابة وواجهة ومقياس.",
      "شرح قاعدة أطول بادئة مطابقة بمثال تنافس مسارات.",
      "التمييز بين توجيه ثابت وديناميكي ومواضع OSPF وBGP.",
      "شرح VLAN ووسم 802.1Q ومنافذ وصول وجذع Trunk وتوجيه بين VLANs.",
      "وصف حلقة التبديل وعاصفة البث ودور STP في منعها.",
    ],
    objectivesEn: [
      "Read a routing table and interpret each line: destination, gateway, interface, metric.",
      "Explain longest-prefix match with competing routes example.",
      "Distinguish static vs dynamic routing and where OSPF and BGP belong.",
      "Explain VLANs, 802.1Q tagging, access and trunk ports, and inter-VLAN routing.",
      "Describe switching loops, broadcast storms, and STP's role preventing them.",
    ],
    explanationAr: [
      "جدول التوجيه قائمة قرارات مرتبة بالمطابقة لا بالترتيب: كل سطر شبكة وجهة وبوابة تالية وواجهة خروج ومقياس تكلفة. عند وصول حزمة يقارن الموجّه وجهتها بكل السطور ويختار أطول بادئة مطابقة — الأكثر تحديدًا يفوز دائمًا. مسار 10.60.20.0/24 يغلب 10.60.0.0/16 يغلب الافتراضي 0.0.0.0/0 الذي يطابق كل شيء ملاذًا أخيرًا. جهازك نفسه موجّه صغير: جدول فيه شبكتك المحلية مباشرة وبوابة افتراضية لكل ما عداها، ولهذا قرار محلي/بوابة في درس العنونة هو توجيه بجدول من سطرين.",
      "المسارات الثابتة يكتبها مهندس: بسيطة ومتوقعة وتصلح شبكات صغيرة ومسارات افتراضية، لكنها لا تتكيف مع سقوط رابط. البروتوكولات الديناميكية تتبادل معلومات الطرق وتعيد الحساب عند التغير: OSPF داخل المؤسسة يبني خريطة روابط ويحسب أقصر طريق، وBGP بين الشبكات المستقلة على الإنترنت يختار بسياسات عمل واتفاقيات عبور لا بأقصر طريق فقط. مقياس التكلفة يختلف ببروتوكول: قفزات أو عرض نطاق أو سياسة، وعند تعادل مسارين يوزع الموجّه الحمل بينهما.",
      "VLAN شبكة منطقية داخل مبدّل مدار: منافذ وصول (Access) تنتمي VLAN واحدة لأجهزة طرفية بلا وسم، ومنافذ جذع (Trunk) تحمل VLANs كثيرة موسومة بمعرف 802.1Q بين المبدّلات والموجّه. إطار ضيف في VLAN 30 لا يصل خادمًا في VLAN 20 ولو على المبدّل نفسه؛ الالتقاء الوحيد عبر موجّه أو مبدّل طبقة 3 بسياسة جدار ناري. بهذا بنية عتاد واحدة تخدم فصلًا أمنيًا كاملًا، وخطأ وسم أو منفذ جذع مهيأ كوصول يعزل قسمًا كاملًا بصمت.",
      "حلقة تبديل — كابلان بين مبدّلين أو كابل يصل منفذين في المبدّل نفسه — تجعل إطارات البث تدور وتتضاعف حتى تخنق الشبكة عاصفة بث (Broadcast Storm) في ثوانٍ، لأن إطارات Ethernet بلا عمر افتراضي يقتلها. بروتوكول STP يكتشف الحلقات ويعطّل روابط زائدة منطقيًا مبقيًا مسارًا واحدًا نشطًا، فإذا سقط نشط فعّل احتياطيًا. لهذا توصيل كابل «احتياطي» بلا STP أو بلا فهم من أشهر طرق إسقاط شبكة مكتب كاملة بيد حسنة النية.",
    ],
    explanationEn: [
      "A routing table is decisions ordered by match, not position: each line a destination network, next-hop gateway, exit interface, and cost metric. On packet arrival the router compares the destination against all lines and picks the longest matching prefix—the most specific always wins. Route 10.60.20.0/24 beats 10.60.0.0/16 beats default 0.0.0.0/0 matching everything as last resort. Your own device is a small router: a table with your LAN direct and a default gateway for all else, which is why the local/gateway decision in the addressing lesson is routing with a two-line table.",
      "Static routes are written by an engineer: simple, predictable, fit for small networks and default routes, but they do not adapt to link failure. Dynamic protocols exchange path information and recompute on change: OSPF inside an organization builds a link map and computes shortest paths; BGP between independent internet networks chooses by business policy and transit agreements, not shortest path alone. Cost metric differs by protocol: hops, bandwidth, or policy; with two equal paths the router load-shares between them.",
      "A VLAN is a logical network inside a managed switch: access ports belong to one VLAN for end devices untagged; trunk ports carry many VLANs tagged with 802.1Q IDs between switches and router. A guest frame in VLAN 30 never reaches a server in VLAN 20 even on the same switch; the only meeting is via router or layer-3 switch with firewall policy. One hardware infrastructure thus serves full security separation, and a tagging error or trunk port configured as access silently isolates a whole department.",
      "A switching loop—two cables between switches, or a cable joining two ports of the same switch—makes broadcast frames circulate and multiply until they choke the network in a broadcast storm within seconds, because Ethernet frames have no TTL to kill them. STP detects loops and logically disables redundant links keeping one active path; if the active fails it activates a standby. Hence plugging an 'extra backup' cable without STP or understanding is a famous way to down a whole office network with good intentions.",
    ],
    sections: [
      {
        title: {
          ar: "جدول توجيه جهازك سطرًا سطرًا",
          en: "Your device's routing table line by line",
        },
        paragraphs: {
          ar: [
            "اعرض جدول توجيهك واقرأه: سطر شبكتك المحلية بواجهة مباشرة بلا بوابة، وسطر افتراضي 0.0.0.0/0 عبر بوابتك، وربما سطور VPN أو Docker أو شبكات افتراضية. كل حزمة تغادر جهازك مرت بهذا الجدول وقاعدة أطول مطابقة، فقراءته أول خطوة عند أي «يصل شبكة ولا يصل أخرى».",
            "سطر VPN يضيف مسارات شبكة الشركة عبر النفق، وبعض VPNs يستبدل الافتراضي كله فيمر إنترنتك كله عبر الشركة. فهم الجدول يفسر لماذا يتغير سلوك شبكتك عند تشغيل VPN.",
          ],
          en: [
            "Display and read your routing table: your LAN line direct via interface with no gateway, a default 0.0.0.0/0 line via your gateway, perhaps VPN, Docker, or virtual network lines. Every packet leaving your device passed this table and longest-prefix match, so reading it is the first step for any 'reaches one network, not another'.",
            "A VPN line adds company network routes via the tunnel; some VPNs replace the default entirely so all your internet passes through the company. Understanding the table explains why your network behavior changes when VPN starts.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "ip route show\n# default via 192.168.1.1 dev wlan0        <- last resort\n# 192.168.1.0/24 dev wlan0 scope link      <- local direct\nip route get 8.8.8.8     # أي مسار كانت هذه حزمة ستأخذ؟\nip route get 192.168.1.50",
          explanation: {
            ar: "جدولك وقرارا توجيه محسوبان لوجهتين مختلفتين.",
            en: "Your table and two computed routing decisions for different destinations.",
          },
          expectedOutput:
            "default via 192.168.1.1 dev wlan0 proto dhcp metric 600\n192.168.1.0/24 dev wlan0 proto kernel scope link\n8.8.8.8 via 192.168.1.1 dev wlan0 src 192.168.1.37\n192.168.1.50 dev wlan0 src 192.168.1.37",
        },
        table: {
          title: { ar: "أطول مطابقة تفوز", en: "Longest match wins" },
          headers: {
            ar: ["مسار في الجدول", "يطابق 10.60.20.5؟", "النتيجة"],
            en: ["Route in table", "Matches 10.60.20.5?", "Result"],
          },
          rows: [
            {
              cellsAr: ["0.0.0.0/0 افتراضي", "نعم", "ملاذ أخير فقط"],
              cellsEn: ["0.0.0.0/0 default", "Yes", "Last resort only"],
            },
            {
              cellsAr: ["10.0.0.0/8", "نعم", "يغلب الافتراضي"],
              cellsEn: ["10.0.0.0/8", "Yes", "Beats default"],
            },
            {
              cellsAr: ["10.60.0.0/16", "نعم", "يغلب /8"],
              cellsEn: ["10.60.0.0/16", "Yes", "Beats /8"],
            },
            {
              cellsAr: ["10.60.20.0/24", "نعم", "الأطول: يفوز"],
              cellsEn: ["10.60.20.0/24", "Yes", "Longest: wins"],
            },
            {
              cellsAr: ["10.60.30.0/24", "لا", "لا ينافس"],
              cellsEn: ["10.60.30.0/24", "No", "Not competing"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المقياس يكسر التعادل فقط",
            en: "Note: metric only breaks ties",
          },
          body: {
            ar: "أطول مطابقة أولًا دائمًا؛ المقياس يختار بين مسارين متساويي الطول للوجهة نفسها.",
            en: "Longest match first always; metric chooses between two equal-length routes to the same destination.",
          },
        },
      },
      {
        title: {
          ar: "VLAN ومنافذ وصول وجذع",
          en: "VLANs, access and trunk ports",
        },
        paragraphs: {
          ar: [
            "مخطط مكتب الوحدة الأولى يتنفذ هكذا: مبدّل مدار منافذ موظفين VLAN 10 وخوادم VLAN 20 وضيوف VLAN 30 وكاميرات VLAN 40، ومنفذ جذع واحد للموجّه/الجدار الناري يحمل الأربع موسومة، والموجّه بواجهات فرعية لكل VLAN بوابتها .1 وسياسات بينها. نقطة وصول Wi-Fi بجذع أيضًا: SSID عمل على VLAN 10 وضيوف على VLAN 30 من الجهاز نفسه.",
            "تشخيص VLAN صامت الأعطال: جهاز في منفذ VLAN خاطئة يأخذ عنوان شبكة أخرى أو لا عنوان، وجذع ناقص وسم VLAN يعزل قسمًا كاملًا عن بوابته. عند عطل قسم كامل افحص VLAN منافذه ووسم الجذع قبل أي شيء آخر.",
          ],
          en: [
            "The unit-one office design implements thus: managed switch with staff ports VLAN 10, servers VLAN 20, guests VLAN 30, cameras VLAN 40, one trunk port to the router/firewall carrying all four tagged, router sub-interfaces per VLAN holding each .1 gateway and inter-VLAN policies. The Wi-Fi access point trunks too: work SSID on VLAN 10, guests on VLAN 30 from the same device.",
            "VLAN faults are silent: a device on a wrong-VLAN port takes another network's address or none; a trunk missing a VLAN tag isolates a whole department from its gateway. For a whole-department outage, check port VLANs and trunk tags before anything else.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# رسم إعدادات مبدل مفاهيمي (صيغة بائع تتغير)\n# vlan 10 name Users ; vlan 20 name Servers\n# vlan 30 name Guests ; vlan 40 name Cameras\n# interface Gi1/0/1  switchport access vlan 10   # staff PC\n# interface Gi1/0/24 switchport mode trunk       # to router\n#   switchport trunk allowed vlan 10,20,30,40",
          explanation: {
            ar: "هيكل إعداد VLAN: وصول للأجهزة وجذع موسوم للموجّه.",
            en: "VLAN config skeleton: access for devices, tagged trunk to router.",
          },
          expectedOutput:
            "4 VLANs, access ports per department, one tagged trunk",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق VLAN كل منفذ",
            en: "Tip: document every port's VLAN",
          },
          body: {
            ar: "خريطة منافذ مبدّل بVLAN كل منفذ توفر ساعات تشخيص عند نقل جهاز أو عطل قسم.",
            en: "A switch port map with each port's VLAN saves diagnostic hours when moving a device or a department fails.",
          },
        },
      },
      {
        title: {
          ar: "حلقات وSTP وعواصف بث",
          en: "Loops, STP, and broadcast storms",
        },
        paragraphs: {
          ar: [
            "عاصفة بث بصمتها: شبكة كاملة تختنق فجأة، أضواء منافذ المبدّل تومض بجنون متزامن، وping البوابة نفسه يضيع. السبب غالبًا كابل حلقي وصله أحدهم للتو. الإصلاح الفوري فصل الكابل المشتبه ثم تفعيل STP وحراسة حلقات (Loop Guard) في المبدّلات المدارة حتى لا يتكرر بيد حسنة النية أخرى.",
            "STP الحديث RSTP يتقارب في ثوانٍ بدل دقائق النسخة القديمة، وروابط احتياطية معه تصبح تصميم صمود مقصودًا لا حادثًا. القاعدة: لا حلقة فيزيائية بلا بروتوكول يديرها.",
          ],
          en: [
            "A broadcast storm's fingerprint: the whole network chokes suddenly, switch port lights blink in frantic unison, even pinging the gateway is lost. Cause is usually a loop cable someone just plugged. Immediate fix: unplug the suspect cable, then enable STP and loop guard on managed switches so it never repeats by another well-meaning hand.",
            "Modern RSTP converges in seconds instead of old STP's minutes, and redundant links with it become intentional resilience design, not accident. The rule: no physical loop without a protocol managing it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فرز عاصفة: هل هو فيضان بث؟\n# على مضيف Linux، راقب معدل حزمة بنوع:\nsudo tcpdump -i any -c 20 'broadcast' -n\n# عاصفة تعرض إطارات بث مكررة لانهائية؛\n# unplug suspect loop cables one by one until it stops.",
          explanation: {
            ar: "رصد بث متكرر لا نهائي بصمة عاصفة حلقة تبديل.",
            en: "Endless repeated broadcast is a switching-loop storm fingerprint.",
          },
          expectedOutput: "ARP, Request who-has ... (repeated hundreds/sec)",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كابل احتياطي بلا STP يسقط الشبكة",
            en: "Warning: a backup cable without STP downs the network",
          },
          body: {
            ar: "حلقة واحدة بلا بروتوكول إدارة تعني عاصفة بث تخنق كل شيء في ثوانٍ.",
            en: "One loop without a managing protocol means a broadcast storm choking everything in seconds.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن المقياس يغلب طول البادئة",
          en: "Mistake: thinking metric beats prefix length",
        },
        body: {
          ar: "أطول مطابقة تفوز دائمًا؛ المقياس كاسر تعادل بين مسارات متساوية الطول فقط.",
          en: "Longest match always wins; metric only breaks ties between equal-length routes.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: VLAN ضيوف بلا سياسة بين VLANs",
          en: "Mistake: guest VLAN without inter-VLAN policy",
        },
        body: {
          ar: "الفصل بالوسم بلا قواعد موجّه/جدار ناري يسمح بالعبور عبر البوابات؛ السياسة تكمل الفصل.",
          en: "Tag separation without router/firewall rules allows crossing via gateways; policy completes separation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حلقة كابلات بلا STP",
          en: "Mistake: a cable loop without STP",
        },
        body: {
          ar: "عاصفة بث تخنق الشبكة كاملة في ثوانٍ؛ لا حلقة فيزيائية بلا بروتوكول يديرها.",
          en: "A broadcast storm chokes the whole network in seconds; no physical loop without a managing protocol.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ جدول توجيهك وقرر",
          en: "Exercise: read your routing table and decide",
        },
        prompt: {
          ar: "اعرض جدول توجيه جهازك، ولكل وجهة من ثلاث (جار محلي، خادم شركة عبر VPN إن وجد، موقع إنترنت) حدد السطر الفائز بقاعدة أطول مطابقة وتحقق بـip route get.",
          en: "Show your routing table; for three destinations (local neighbor, company server via VPN if any, internet site) name the winning line by longest-prefix match and verify with ip route get.",
        },
        requirements: {
          ar: [
            "جدول حقيقي وقرارات مبررة بالبادئة.",
            "تحقق ip route get لكل وجهة.",
          ],
          en: [
            "Real table and prefix-justified decisions.",
            "ip route get verification per destination.",
          ],
        },
        hint: {
          ar: "الأطول مطابقة يفوز ولو كان مقياسه أعلى.",
          en: "Longest match wins even with a higher metric.",
        },
        solution: {
          language: "bash",
          code: "ip route show\nip route get 192.168.1.50   # سطر محلي يفوز (/24)\nip route get 8.8.8.8        # سطر افتراضي يفوز (/0)\n# With VPN: company /16 via tunnel beats default for company IPs",
          explanation: {
            ar: "قراران محسوبان يطابقان قاعدة أطول مطابقة.",
            en: "Two computed decisions matching the longest-prefix rule.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم VLANs مكتب الوحدة الأولى",
          en: "Exercise: design unit-one office VLANs",
        },
        prompt: {
          ar: "حوّل شبكات مشروع الوحدة الأولى الخمس إلى خطة VLAN: معرف لكل شبكة ومنافذ وصول وجذع للموجّه ونقطة الوصول وسياسات بين VLANs، في جدول موثق.",
          en: "Convert the unit-one project's five networks into a VLAN plan: ID per network, access ports, trunks to router and access point, and inter-VLAN policies, in a documented table.",
        },
        requirements: {
          ar: [
            "معرف VLAN وبوابة لكل شبكة وظيفية.",
            "سياسة ضيوف وكاميرات مكتوبة بين VLANs.",
          ],
          en: [
            "VLAN ID and gateway per functional network.",
            "Written guest/camera inter-VLAN policy.",
          ],
        },
        hint: {
          ar: "VLAN 10 مستخدمون و20 خوادم و30 ضيوف و40 كاميرات و99 إدارة كما في الدرس.",
          en: "VLAN 10 users, 20 servers, 30 guests, 40 cameras, 99 management as in the lesson.",
        },
        solution: {
          language: "bash",
          code: "# خطة VLAN (موثقة):\n# 10 Users    10.60.10.0/24 gw .1  access: staff ports, SSID-Work\n# 20 Servers  10.60.20.0/24 gw .1  access: server/printer ports\n# 30 Guests   10.60.30.0/24 gw .1  SSID-Guest, internet only\n# 40 Cameras  10.60.40.0/24 gw .1  access: camera ports, isolated\n# 99 Mgmt     10.60.99.0/24 gw .1  switch/router/AP management\n# Trunks: switch->router and switch->AP carry 10,20,30,40(,99)",
          explanation: {
            ar: "خطة VLAN كاملة بجذوع وسياسات، جاهزة تنفيذًا على مبدّل مدار.",
            en: "Complete VLAN plan with trunks and policies, ready to implement on a managed switch.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جدول التوجيه قرارات أطول بادئة مطابقة، والافتراضي 0.0.0.0/0 ملاذ أخير.",
      "ثابت للبساطة والافتراضي، OSPF داخل المؤسسة، BGP بين شبكات الإنترنت بسياسات.",
      "VLAN فصل منطقي بوسم 802.1Q: وصول للأجهزة وجذع للمبدّلات والموجّه.",
      "لا لقاء بين VLANs إلا عبر موجّه بسياسة؛ الوسم وحده لا أمن.",
      "حلقة بلا STP عاصفة بث؛ لا حلقة فيزيائية بلا بروتوكول يديرها.",
    ],
    takeawaysEn: [
      "Routing table decisions are longest-prefix match; default 0.0.0.0/0 is last resort.",
      "Static for simplicity and defaults, OSPF inside organizations, BGP between internet networks by policy.",
      "VLAN is logical separation with 802.1Q tags: access for devices, trunk for switches and router.",
      "VLANs meet only via a router with policy; tagging alone is not security.",
      "A loop without STP is a broadcast storm; no physical loop without a managing protocol.",
    ],
    glossary: [
      {
        term: "Routing Table",
        definition: {
          ar: "قائمة مسارات وجهة وبوابة وواجهة ومقياس يختار منها الموجّه.",
          en: "List of destination, gateway, interface, metric routes a router chooses from.",
        },
      },
      {
        term: "Longest Prefix Match",
        definition: {
          ar: "قاعدة فوز المسار الأكثر تحديدًا المطابق لوجهة الحزمة.",
          en: "Rule that the most specific route matching a packet destination wins.",
        },
      },
      {
        term: "VLAN",
        definition: {
          ar: "شبكة محلية منطقية منفصلة داخل مبدّل مدار بوسم 802.1Q.",
          en: "Separate logical LAN inside a managed switch with 802.1Q tags.",
        },
      },
      {
        term: "Trunk Port",
        definition: {
          ar: "منفذ يحمل VLANs كثيرة موسومة بين مبدّلات أو لموجّه.",
          en: "Port carrying many tagged VLANs between switches or to a router.",
        },
      },
      {
        term: "STP",
        definition: {
          ar: "بروتوكول يمنع حلقات التبديل بتعطيل روابط زائدة منطقيًا.",
          en: "Protocol preventing switching loops by logically disabling redundant links.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: قرارات توجيه\nip route show\nip route get 8.8.8.8\nip route get 192.168.1.1\n# Longest prefix match decides every packet you send",
    quiz: [
      {
        questionAr:
          "جدول فيه 0.0.0.0/0 عبر بوابة أ و10.60.0.0/16 عبر نفق VPN و10.60.20.0/24 عبر بوابة ب. حزمة إلى 10.60.20.5 تذهب؟",
        questionEn:
          "Table has 0.0.0.0/0 via gateway A, 10.60.0.0/16 via VPN tunnel, 10.60.20.0/24 via gateway B. Packet to 10.60.20.5 goes?",
        optionsAr: [
          "عبر بوابة ب: /24 أطول مطابقة تفوز",
          "عبر VPN لأن النفق أهم",
          "عبر الافتراضي دائمًا",
          "تُرمى لتعارض المسارات",
        ],
        optionsEn: [
          "Via gateway B: /24 longest match wins",
          "Via VPN because tunnel matters more",
          "Always via default",
          "Dropped for route conflict",
        ],
        answer: 0,
        explanationAr: "الأكثر تحديدًا يفوز بغض النظر عن نوع الرابط أو مقياسه.",
        explanationEn: "Most specific wins regardless of link type or metric.",
      },
      {
        questionAr:
          "جهاز ضيف في VLAN 30 على المبدّل نفسه مع خادم VLAN 20. هل يصل إليه مباشرة؟",
        questionEn:
          "A guest device in VLAN 30 on the same switch as a VLAN 20 server. Direct reach?",
        optionsAr: [
          "نعم: المبدّل نفسه يعني شبكة واحدة",
          "لا: VLANs معزولة منطقيًا واللقاء فقط عبر موجّه بسياسة",
          "نعم إن عرف MAC الخادم",
          "نعم عبر البث العام",
        ],
        optionsEn: [
          "Yes: same switch means one network",
          "No: VLANs are logically isolated, meeting only via router with policy",
          "Yes if it knows the server MAC",
          "Yes via broadcast",
        ],
        answer: 1,
        explanationAr:
          "الوسم يفصل مجالات البث؛ العبور قرار موجّه وسياسة لا مبدّل.",
        explanationEn:
          "Tagging separates broadcast domains; crossing is a router and policy decision, not switch.",
      },
      {
        questionAr:
          "شبكة مكتب اختنقت فجأة وأضواء المبدّل تومض بجنون بعد توصيل كابل جديد. التشخيص والإصلاح الفوري؟",
        questionEn:
          "Office network suddenly chokes, switch lights blinking frantically after a new cable. Diagnosis and immediate fix?",
        optionsAr: [
          "DNS ميت؛ غيّر المحلل",
          "بركة DHCP ممتلئة؛ وسّعها",
          "عاصفة بث من حلقة تبديل؛ افصل الكابل الجديد ثم فعّل STP",
          "شهادة منتهية؛ جدّدها",
        ],
        optionsEn: [
          "Dead DNS; change resolver",
          "DHCP pool full; widen it",
          "Broadcast storm from a switching loop; unplug the new cable, then enable STP",
          "Expired certificate; renew it",
        ],
        answer: 2,
        explanationAr:
          "بصمة الحلقة كلاسيكية: اختناق شامل متزامن بعد كابل جديد.",
        explanationEn:
          "Classic loop fingerprint: sudden total choke after a new cable.",
      },
      {
        questionAr: "أين يعمل BGP وأين يعمل OSPF؟",
        questionEn: "Where does BGP run and where does OSPF?",
        optionsAr: [
          "العكس تمامًا",
          "كلاهما داخل البيت فقط",
          "BGP للواي فاي وOSPF للكابل",
          "BGP بين شبكات مستقلة على الإنترنت بسياسات، OSPF داخل مؤسسة بأقصر طريق",
        ],
        optionsEn: [
          "Exactly the reverse",
          "Both only inside homes",
          "BGP for Wi-Fi, OSPF for cable",
          "BGP between independent internet networks by policy; OSPF inside an organization by shortest path",
        ],
        answer: 3,
        explanationAr:
          "حدود المؤسسة تفصل البروتوكولين: داخلها OSPF وبينها BGP.",
        explanationEn:
          "The organization boundary separates them: OSPF inside, BGP between.",
      },
    ],
  },
  {
    slug: "nat-pat-port-forwarding",
    titleAr:
      "NAT وPAT وإعادة توجيه المنافذ: كيف تتشارك أجهزة كثيرة عنوانًا عامًا واحدًا",
    titleEn:
      "NAT, PAT, and port forwarding: how many devices share one public address",
    summaryAr:
      "بيتك فيه عشرون جهازًا بعناوين خاصة وعنوان عام واحد من مزودك؛ NAT بترجمة PAT هو المترجم الذي يبدّل عنوان مصدر كل حزمة صادرة بعنوانه العام ومنفذ مؤقت مميز، ويحفظ جدول ترجمة يعيد به الردود لصاحبها الصحيح. بهذا نجت IPv4 من النفاد عقودًا، وبثمن: اتصالات واردة غير مطلوبة لا تجد طريقًا إلا بإعادة توجيه منفذ صريحة تفتح بابًا محسوبًا، وبروتوكولات نظير لنظير تحتاج حيل عبور. فهم جدول الترجمة يفسر لماذا خادمك المنزلي لا يُرى من الخارج ولماذا فتح منفذ قرار أمني لا خطوة إعداد عابرة.",
    summaryEn:
      "Your home has twenty devices with private addresses and one public address from your ISP; NAT with PAT translation is the translator rewriting each outbound packet's source to its public address with a distinguishing temporary port, keeping a translation table to return replies to their rightful owner. IPv4 survived exhaustion for decades this way, at a price: unsolicited inbound connections find no path except explicit port forwarding opening a calculated door, and peer-to-peer protocols need traversal tricks. Understanding the translation table explains why your home server is invisible from outside and why opening a port is a security decision, not a passing setup step.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3022",
    prerequisitesAr: [
      "عنونة خاصة وعامة RFC1918 من الوحدة الأولى.",
      "منافذ ومقابس TCP/UDP من درس النقل.",
      "بوابة افتراضية ودور الموجّه المنزلي.",
    ],
    prerequisitesEn: [
      "Private and public RFC1918 addressing from unit one.",
      "TCP/UDP ports and sockets from the transport lesson.",
      "Default gateway and the home router's role.",
    ],
    objectivesAr: [
      "شرح ترجمة PAT بجدول ترجمة: مصدر خاص ومنفذ إلى عام ومنفذ مؤقت.",
      "تتبّع حزمة صادرة وردها عبر NAT بعناوين ومنافذ متبدلة.",
      "إعداد إعادة توجيه منفذ لخدمة داخلية بوعي أمني كامل.",
      "التمييز بين NAT وPAT وNAT ثابت واحد لواحد وCGNAT عند المزود.",
      "تشخيص أعطال NAT: منفذ مفتوح لا يعمل وNAT مزدوج وخدمة مكشوفة بلا قصد.",
    ],
    objectivesEn: [
      "Explain PAT translation with a table: private source+port to public+temporary port.",
      "Trace an outbound packet and its reply through NAT with rewritten addresses and ports.",
      "Configure port forwarding for an internal service with full security awareness.",
      "Distinguish NAT, PAT, static one-to-one NAT, and provider CGNAT.",
      "Diagnose NAT faults: forwarded port not working, double NAT, unintentionally exposed service.",
    ],
    explanationAr: [
      "PAT (ترجمة عنوان المنفذ) آليتها جدول: جهازك 192.168.1.37 يفتح اتصالًا من منفذ مؤقت 54321 إلى خادم 93.184.216.34:443، فيبدّل الموجّه مصدر الحزمة إلى عنوانه العام مثل 197.45.10.8 ومنفذ مؤقت يختاره مثل 62001، ويسجل في جدول الترجمة: 192.168.1.37:54321 ↔ 197.45.10.8:62001 لوجهة الخادم. رد الخادم يصل العنوان العام والمنفذ 62001 فيبحث الموجّه في جدوله ويعيد كتابة الوجهة إلى جهازك ومنفذه الأصلي. عشرون جهازًا يتشاركون العام الواحد لأن المنفذ المؤقت يميّز كل اتصال، وحدّ التشارك نظريًا عشرات آلاف الاتصالات المتزامنة.",
      "الثمن بنيوي: جدول الترجمة يُبنى من الداخل إلى الخارج فقط، فحزمة واردة غير مطلوبة إلى عنوانك العام لا تجد قيدًا في الجدول فتُرمى — خادمك المنزلي غير مرئي من الإنترنت افتراضيًا، وهو حماية عرضية لا جدار ناري مقصود. إعادة توجيه المنفذ (Port Forwarding) قيد ثابت تضيفه بنفسك: كل وارد إلى العام منفذ 8080 يذهب لجهاز داخلي محدد منفذ 80. باب فتحته بيدك لخدمة بعينها، فإن كانت الخدمة ضعيفة أو منسية صارت باب مهاجمين لا بابك وحدك، ولهذا VPN إلى بيتك غالبًا أأمن من فتح منافذ خدمات متعددة.",
      "صور أخرى: NAT ثابت واحد لواحد يربط عامًا كاملًا بخاص كامل لخادم مؤسسي، وNAT ديناميكي بركة عناوين عامة، وCGNAT ترجمة ثانية عند مزود الخدمة نفسه فيتشارك حي كامل عناوين عامة قليلة — عندها إعادة توجيه منفذك المنزلي لا تكفي لأن الباب الأول عند المزود مغلق، وتحتاج عنوانًا عامًا حقيقيًا مدفوعًا أو نفقًا خارجيًا. NAT مزدوج في بيتك — موجّه مزود وموجّهك خلفه بترجمتين — يكسر إعادة التوجيه والألعاب وVPN حتى تجعل أحدهما جسرًا (Bridge) أو تفتح المنفذ في الطبقتين.",
      "UPnP بروتوكول يتيح تطبيقًا داخليًا طلب فتح منفذ تلقائيًا من الموجّه بلا كلمة سر غالبًا؛ راحة ألعاب وكاميرات وثغرة صامتة تفتح أبوابًا لا تعلمها. عطّله إن لم تحتجه، وراجع جدول إعادة التوجيه في موجّهك دوريًا كما تراجع منافذ جهازك المستمعة. وIPv6 بعناوين وفيرة يلغي حاجة NAT أصلًا فيعود كل جهاز بعنوان عام قابل للتوجيه، ويصبح الجدار الناري وحده حارس الباب — درس IPv6 القادم.",
    ],
    explanationEn: [
      "PAT (port address translation) works by table: your device 192.168.1.37 opens a connection from ephemeral port 54321 to server 93.184.216.34:443; the router rewrites the packet source to its public address, say 197.45.10.8, with a chosen temporary port like 62001, recording in its translation table: 192.168.1.37:54321 ↔ 197.45.10.8:62001 for that server destination. The server's reply arrives at the public address port 62001; the router looks up its table and rewrites destination back to your device and original port. Twenty devices share one public address because the temporary port distinguishes each connection, the sharing limit being tens of thousands of simultaneous connections.",
      "The price is structural: the translation table is built inside-out only, so an unsolicited inbound packet to your public address finds no table entry and is dropped—your home server is invisible from the internet by default, incidental protection, not an intended firewall. Port forwarding is a static entry you add yourself: all inbound to public port 8080 goes to a specific internal device port 80. A door you opened by hand for one service; if that service is weak or forgotten it becomes attackers' door too, which is why a VPN into your home is usually safer than forwarding many service ports.",
      "Other forms: static one-to-one NAT binding a whole public to a whole private for an enterprise server; dynamic NAT with a public pool; and CGNAT, a second translation at the ISP itself so a whole neighborhood shares few public addresses—then your home port forwarding is insufficient because the first door at the provider is closed, needing a real paid public address or an outbound tunnel. Double NAT at home—provider router plus yours behind it, two translations—breaks forwarding, games, and VPN until you bridge one or forward through both layers.",
      "UPnP lets an internal application request automatic port opening from the router, usually without a password; gaming and camera convenience and a silent hole opening doors you do not know. Disable it if unneeded, and review your router's forwarding table periodically as you review listening ports. IPv6 with abundant addresses removes NAT's need entirely, every device publicly routable again, the firewall alone guarding the door—next unit's IPv6 lesson.",
    ],
    sections: [
      {
        title: { ar: "جدول ترجمة PAT حيًا", en: "A PAT translation table live" },
        paragraphs: {
          ar: [
            "تخيّل ثلاثة أجهزة تتصل بالخادم نفسه لحظيًا: كلها تظهر للخادم بعنوان عام واحد ومنافذ مؤقتة مختلفة، والخادم يميّزها بالمنفذ كما يميّز موجّهك الردود بجدوله. موقع يعرض عنوانك العام يريك وجه موجّهك لا وجه جهازك، ولهذا أجهزة بيتك كلها تشترك «IP الخارجي» نفسه في أي خدمة ويب.",
            "قيود الترجمة تنتهي بخمول الاتصال، فاتصال طويل صامت قد يموت قيده فيصل الرد المتأخر لباب مغلق. نبضات إبقاء حية (Keepalive) في تطبيقات المحادثة وVPN وُجدت لهذا السبب بالضبط.",
          ],
          en: [
            "Imagine three devices connecting to the same server simultaneously: all appear to the server as one public address with different temporary ports; the server distinguishes them by port as your router distinguishes replies by table. A site showing your public address shows your router's face, not your device's, which is why all home devices share the same 'external IP' on any web service.",
            "Translation entries expire with connection idleness, so a long silent connection may lose its entry and a late reply hits a closed door. Keepalive heartbeats in chat and VPN applications exist for exactly this reason.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# هويتك خاصة مقابل عامة\nip -brief addr show | grep -v lo\ncurl -s https://api.ipify.org; echo '  <- public address the world sees'\n# Compare: private 192.168.x.x inside, one public outside",
          explanation: {
            ar: "هويتان لجهاز واحد: خاص داخل البيت وعام يراه العالم.",
            en: "Two identities for one device: private inside home, public the world sees.",
          },
          expectedOutput:
            "wlan0 UP 192.168.1.37/24\n197.45.10.8  <- public address the world sees",
        },
        table: {
          title: {
            ar: "صور NAT ومواضعها",
            en: "NAT forms and where they belong",
          },
          headers: {
            ar: ["الصورة", "الآلية", "الموضع"],
            en: ["Form", "Mechanism", "Where"],
          },
          rows: [
            {
              cellsAr: ["PAT", "عام واحد + منافذ مؤقتة", "بيت ومكتب صغير"],
              cellsEn: [
                "PAT",
                "One public + temporary ports",
                "Home and small office",
              ],
            },
            {
              cellsAr: ["NAT ثابت 1:1", "عام كامل لخاص كامل", "خادم مؤسسي"],
              cellsEn: [
                "Static 1:1 NAT",
                "Whole public to whole private",
                "Enterprise server",
              ],
            },
            {
              cellsAr: [
                "إعادة توجيه منفذ",
                "قيد ثابت لمنفذ وخدمة",
                "خدمة منزلية مقصودة",
              ],
              cellsEn: [
                "Port forwarding",
                "Static entry for port/service",
                "Intentional home service",
              ],
            },
            {
              cellsAr: [
                "CGNAT",
                "ترجمة ثانية عند المزود",
                "مزودون بعناوين شحيحة",
              ],
              cellsEn: [
                "CGNAT",
                "Second translation at ISP",
                "Address-scarce providers",
              ],
            },
            {
              cellsAr: ["NAT مزدوج", "ترجمتان في بيتك", "عطل إعداد غالبًا"],
              cellsEn: [
                "Double NAT",
                "Two translations at home",
                "Usually a config fault",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NAT ليس جدارًا ناريًا",
            en: "Note: NAT is not a firewall",
          },
          body: {
            ar: "حجب الوارد غير المطلوب أثر جانبي لغياب قيد ترجمة، لا سياسة أمنية مدروسة؛ لا تعتمد عليه وحده.",
            en: "Blocking unsolicited inbound is a side effect of missing translation entries, not a designed security policy; do not rely on it alone.",
          },
        },
      },
      {
        title: {
          ar: "إعادة توجيه منفذ بوعي أمني",
          en: "Port forwarding with security awareness",
        },
        paragraphs: {
          ar: [
            "قبل فتح منفذ اسأل أربعة أسئلة: هل الخدمة محدثة ومصادقة قوية؟ هل أحتاجها من الإنترنت كله أم VPN يكفي؟ هل المنفذ الخارجي غير قياسي يقلل مسحًا عشوائيًا ولو لم يكن أمنًا حقيقيًا؟ ومن يراجع هذا الباب بعد سنة؟ كاميرا بمنفذ مفتوح وكلمة سر مصنع من أشهر اختراقات البيوت، وخادم ملفات مكشوف بلا مصادقة دعوة مفتوحة.",
            "اختبر الفتح من خارج شبكتك فعلًا — هاتف ببيانات جوال لا Wi-Fi البيت — لأن اختبار العنوان العام من الداخل قد ينجح بحيلة Hairpin NAT أو يفشل رغم سلامة الفتح، فتخدع نفسك بنتيجة لا تمثل زائرًا حقيقيًا.",
          ],
          en: [
            "Before opening a port ask four questions: is the service updated with strong authentication? Do I need it from the whole internet or does VPN suffice? Is a non-standard external port reducing random scanning though not real security? And who reviews this door in a year? A camera with forwarded port and factory password is a famous home breach; an exposed unauthenticated file server is an open invitation.",
            "Test the opening truly from outside your network—a phone on mobile data, not home Wi-Fi—because testing the public address from inside may succeed via hairpin NAT trickery or fail despite correct forwarding, deceiving you with a result no real visitor experiences.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بعد تحويل 8080 -> 192.168.1.50:80، اختبر من خارج\n# (phone on mobile data, or an external check service)\ncurl -s -o /dev/null -w '%{http_code}\\n' http://YOUR_PUBLIC_IP:8080\n# Inside-only success proves nothing about the internet path",
          explanation: {
            ar: "اختبار خارجي حقيقي لمنفذ مفتوح، لا خداع Hairpin داخلي.",
            en: "A true external test of a forwarded port, not internal hairpin deception.",
          },
          expectedOutput: "200",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: كل منفذ مفتوح باب للعالم",
            en: "Security: every forwarded port is a door to the world",
          },
          body: {
            ar: "خدمة مكشوفة تُمسح خلال دقائق من فتحها؛ تحديث ومصادقة قوية ومراجعة دورية أو VPN بدل الفتح.",
            en: "An exposed service is scanned within minutes of opening; updates, strong auth, periodic review—or VPN instead of forwarding.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص: منفذ مفتوح لا يعمل",
          en: "Diagnosis: forwarded port not working",
        },
        paragraphs: {
          ar: [
            "منهج الفحص طبقات: الخدمة تعمل محليًا على عنوانها الخاص؟ عنوان الجهاز ثابت أو محجوز لا يتغير بعد إعادة تشغيل؟ قيد التوجيه يشير للعنوان والمنفذ الصحيحين وبروتوكول TCP/UDP الصحيح؟ عنوان موجّهك العام حقيقي أم CGNAT عند المزود — قارن WAN الموجّه بما تراه خدمة خارجية، اختلافهما يعني ترجمة عند المزود؟ NAT مزدوج بطبقتين؟ كل سؤال يبرّئ طبقة.",
            "أشهر سبب صامت: جهاز الخادم أخذ عنوانًا خاصًا جديدًا من DHCP بعد انقطاع كهرباء فصار قيد التوجيه يشير لعنوان فارغ أو جهاز آخر. حجز DHCP للخادم يمنع هذا العطل المتكرر نهائيًا.",
          ],
          en: [
            "Layered check method: does the service work locally on its private address? Is the device address static or reserved, unchanging after reboot? Does the forwarding entry point to the right address, port, and TCP/UDP protocol? Is your router's public address real or provider CGNAT—compare router WAN with what an external service sees; a mismatch means provider translation. Double NAT in two layers? Each question clears a layer.",
            "The most famous silent cause: the server device took a new private address from DHCP after a power cut, so the forwarding entry points to an empty address or another device. A DHCP reservation for the server permanently prevents this recurring fault.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سلسلة تشخيص NAT\ncurl -s http://192.168.1.50:80 -o /dev/null -w 'local %{http_code}\\n'\ncurl -s https://api.ipify.org; echo ' <- public seen outside'\n# قارن بعنوان WAN موجه في صفحة إدارته:\n# mismatch = CGNAT or double NAT above you",
          explanation: {
            ar: "محلي يعمل وعام مختلف عن WAN الموجّه يعني ترجمة فوقك.",
            en: "Local works and public differs from router WAN means translation above you.",
          },
          expectedOutput: "local 200\n197.45.10.8 <- public seen outside",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احجز عنوان أي خادم منزلي",
            en: "Tip: reserve any home server's address",
          },
          body: {
            ar: "قيد توجيه لعنوان متغير عطل مؤجل مؤكد؛ حجز DHCP يثبّت الهدف دائمًا.",
            en: "Forwarding to a changing address is a guaranteed deferred fault; a DHCP reservation fixes the target forever.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: فتح منفذ لكاميرا بكلمة سر مصنع",
          en: "Mistake: forwarding a camera with factory password",
        },
        body: {
          ar: "مسح الإنترنت يجدها خلال دقائق وكلمات المصنع قوائم علنية؛ غيّر وحدّث أو VPN فقط.",
          en: "Internet scanning finds it within minutes and factory passwords are public lists; change, update, or VPN only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار المنفذ المفتوح من داخل البيت",
          en: "Mistake: testing a forwarded port from inside home",
        },
        body: {
          ar: "Hairpin NAT يخدع النتيجة؛ الاختبار الصادق من شبكة خارجية فعلًا.",
          en: "Hairpin NAT deceives the result; the honest test is from a truly external network.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توجيه لعنوان DHCP متغير",
          en: "Mistake: forwarding to a changing DHCP address",
        },
        body: {
          ar: "بعد إعادة تشغيل يذهب الباب لجهاز آخر أو فراغ؛ احجز عنوان الخادم أولًا.",
          en: "After reboot the door goes to another device or void; reserve the server address first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تتبّع ترجمة بيدك",
          en: "Exercise: trace a translation by hand",
        },
        prompt: {
          ar: "جهازان 192.168.1.37:50001 و192.168.1.50:50001 يتصلان بالخادم نفسه 93.184.216.34:443 عبر موجّه عام 197.45.10.8. ارسم جدول ترجمة PAT واشرح كيف يميّز الخادم والموجّه الاتصالين رغم تشابه كل شيء.",
          en: "Two devices 192.168.1.37:50001 and 192.168.1.50:50001 connect to the same server 93.184.216.34:443 via router public 197.45.10.8. Draw the PAT table and explain how server and router distinguish the connections despite the similarity.",
        },
        requirements: {
          ar: [
            "جدول ترجمة بمنفذين مؤقتين مختلفين على العام.",
            "تفسير تمييز الطرفين بالمنفذ المؤقت.",
          ],
          en: [
            "Translation table with two different temporary ports on the public.",
            "Explain both ends distinguishing by temporary port.",
          ],
        },
        hint: {
          ar: "الموجّه يختار منفذًا مؤقتًا فريدًا لكل اتصال ولو تشابهت منافذ الأجهزة الداخلية.",
          en: "The router picks a unique temporary port per connection even if internal ports coincide.",
        },
        solution: {
          language: "python",
          code: "# جدول PAT:\n# 192.168.1.37:50001 <-> 197.45.10.8:62001 -> 93.184.216.34:443\n# 192.168.1.50:50001 <-> 197.45.10.8:62002 -> 93.184.216.34:443\n# خادم يميز بمنفذ مصدر 62001 مقابل 62002؛\n# موجه يعيد ردودًا بنفس بحث جدول.\nprint('two connections, one public IP, distinguished by port')",
          explanation: {
            ar: "منفذ مؤقت فريد لكل اتصال هو مفتاح التشارك والتمييز معًا.",
            en: "A unique temporary port per connection is the key to sharing and distinguishing alike.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راجع أبواب موجّهك",
          en: "Exercise: audit your router's doors",
        },
        prompt: {
          ar: "افتح إعدادات موجّهك وراجع جدول إعادة التوجيه وUPnP: كل قيد مفتوح ما خدمته ومالكه وهل ما زال مطلوبًا؟ عطّل UPnP إن لم تحتجه ووثّق النتيجة.",
          en: "Open your router settings and review the forwarding table and UPnP: each open entry, its service, owner, and whether still needed. Disable UPnP if unneeded and document the result.",
        },
        requirements: {
          ar: ["جرد كل قيد مفتوح بمبرر بقاء أو حذف.", "قرار UPnP موثق."],
          en: [
            "Inventory every open entry with keep-or-delete justification.",
            "Documented UPnP decision.",
          ],
        },
        hint: {
          ar: "قيد لا تعرف صاحبه يُحذف أو يُعطّل مؤقتًا ويراقب أثره.",
          en: "An entry whose owner you do not know gets deleted or temporarily disabled and its effect watched.",
        },
        solution: {
          language: "bash",
          code: "# قائمة تدقيق موجه:\n# [ ] Port forwarding table: every entry owned + still needed?\n# [ ] UPnP: disabled unless a named need requires it\n# [ ] Admin password changed from factory, firmware current\n# [ ] Remote management from internet: OFF\n# Document date + findings in your addressing plan",
          explanation: {
            ar: "جرد أبواب موثق بتاريخ: عادة أمنية منزلية كل بضعة أشهر.",
            en: "A dated door inventory: a home security habit every few months.",
          },
        },
      },
    ],
    takeawaysAr: [
      "PAT يبدّل المصدر الخاص بعنوان عام ومنفذ مؤقت فريد، وجدول ترجمة يعيد الردود.",
      "الوارد غير المطلوب لا قيد له فيُرمى؛ إعادة التوجيه قيد ثابت تفتحه بيدك.",
      "كل منفذ مفتوح باب للعالم يُمسح خلال دقائق؛ VPN غالبًا أأمن من فتح خدمات.",
      "CGNAT عند المزود وNAT مزدوج في البيت يكسران إعادة التوجيه بصمت.",
      "UPnP يفتح أبوابًا تلقائيًا بلا مصادقة؛ عطّله وراجع جدول التوجيه دوريًا.",
    ],
    takeawaysEn: [
      "PAT rewrites private source to public address plus unique temporary port; a table returns replies.",
      "Unsolicited inbound has no entry and is dropped; forwarding is a static entry you open by hand.",
      "Every forwarded port is a world door scanned within minutes; VPN is usually safer than exposing services.",
      "Provider CGNAT and home double NAT silently break port forwarding.",
      "UPnP opens doors automatically without authentication; disable it and review forwarding periodically.",
    ],
    glossary: [
      {
        term: "NAT",
        definition: {
          ar: "ترجمة عناوين الشبكة بين خاص داخل وعام خارج.",
          en: "Translating network addresses between private inside and public outside.",
        },
      },
      {
        term: "PAT",
        definition: {
          ar: "ترجمة بمنافذ مؤقتة تميّز اتصالات كثيرة على عام واحد.",
          en: "Translation with temporary ports distinguishing many connections on one public.",
        },
      },
      {
        term: "Port Forwarding",
        definition: {
          ar: "قيد ثابت يوجه وارد منفذ عام لجهاز داخلي محدد.",
          en: "Static entry directing inbound public port to a specific internal device.",
        },
      },
      {
        term: "CGNAT",
        definition: {
          ar: "ترجمة NAT ثانية عند مزود الخدمة يتشارك فيها حي كامل.",
          en: "Second NAT translation at the ISP shared by a whole neighborhood.",
        },
      },
      {
        term: "UPnP",
        definition: {
          ar: "طلب تطبيقات فتح منافذ تلقائيًا من الموجّه بلا مصادقة غالبًا.",
          en: "Applications requesting automatic port opening from the router, usually unauthenticated.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: هوية خاصة مقابل عامة\nip -brief addr | grep -v lo\ncurl -s https://api.ipify.org; echo ' <- public address (your router)'\n# Inside private, outside one shared public: that is PAT",
    quiz: [
      {
        questionAr:
          "عشرون جهازًا منزليًا تتصل بخادم واحد لحظيًا عبر عنوان عام واحد. كيف يميّز الخادم اتصالاتها؟",
        questionEn:
          "Twenty home devices connect to one server simultaneously via one public address. How does the server distinguish them?",
        optionsAr: [
          "بمنفذ مؤقت فريد لكل اتصال في مصدر الحزم بعد ترجمة PAT",
          "بعنوان MAC كل جهاز",
          "لا يميز، يرد للجميع معًا",
          "باسم الجهاز",
        ],
        optionsEn: [
          "By a unique temporary source port per connection after PAT translation",
          "By each device's MAC address",
          "It cannot; it replies to all together",
          "By device name",
        ],
        answer: 0,
        explanationAr: "المنفذ المؤقت بصمة الاتصال على العنوان العام المشترك.",
        explanationEn:
          "The temporary port is the connection's fingerprint on the shared public address.",
      },
      {
        questionAr:
          "خادم منزلي يعمل محليًا ولا يصل إليه أحد من الإنترنت بلا إعادة توجيه. لماذا؟",
        questionEn:
          "A home server works locally; nobody reaches it from the internet without forwarding. Why?",
        optionsAr: [
          "الخادم نائم",
          "لا قيد ترجمة لوارد غير مطلوب في جدول NAT فيُرمى",
          "DNS يمنعه",
          "المنفذ 80 ممنوع عالميًا",
        ],
        optionsEn: [
          "The server is asleep",
          "No translation entry exists for unsolicited inbound in the NAT table, so it is dropped",
          "DNS blocks it",
          "Port 80 is globally banned",
        ],
        answer: 1,
        explanationAr:
          "جدول الترجمة يُبنى من الداخل فقط؛ الفتح الصريح استثناء تضيفه بنفسك.",
        explanationEn:
          "The table builds inside-out only; explicit forwarding is the exception you add yourself.",
      },
      {
        questionAr:
          "فتحت منفذًا في موجّهك ولا يعمل من الخارج، وعنوان WAN الموجّه 100.64.5.5 بينما خدمة خارجية ترى عنوانًا مختلفًا. التشخيص؟",
        questionEn:
          "You forwarded a port, it fails from outside; router WAN is 100.64.5.5 while an external service sees a different address. Diagnosis?",
        optionsAr: [
          "الخدمة المحلية ميتة حتمًا",
          "TTL طويل",
          "CGNAT عند المزود: ترجمة ثانية فوقك تغلق الباب الأول",
          "VLAN خاطئة",
        ],
        optionsEn: [
          "Local service certainly dead",
          "Long TTL",
          "Provider CGNAT: a second translation above you closes the first door",
          "Wrong VLAN",
        ],
        answer: 2,
        explanationAr:
          "100.64/10 نطاق CGNAT، واختلاف WAN عن المرئي خارجيًا بصمته.",
        explanationEn:
          "100.64/10 is the CGNAT range; WAN differing from externally seen is its fingerprint.",
      },
      {
        questionAr: "لماذا VPN إلى البيت أأمن غالبًا من فتح منافذ خدمات متعددة؟",
        questionEn:
          "Why is a VPN into home usually safer than forwarding many service ports?",
        optionsAr: [
          "لأنه أسرع دائمًا",
          "لأنه يلغي الحاجة لكلمات سر",
          "لأنه يخفي عنوانك عن مزودك تمامًا",
          "باب واحد مصادق ومشفر بدل أبواب خدمات كثيرة كلٌّ بسطح هجومه",
        ],
        optionsEn: [
          "Because it is always faster",
          "Because it removes the need for passwords",
          "Because it hides your address from your ISP entirely",
          "One authenticated encrypted door instead of many service doors each with its attack surface",
        ],
        answer: 3,
        explanationAr:
          "تقليص سطح الهجوم لباب واحد قوي بدل أبواب متعددة متفاوتة القوة.",
        explanationEn:
          "Shrinking attack surface to one strong door instead of many doors of varying strength.",
      },
    ],
  },
  {
    slug: "unit-2-services-lab-project",
    titleAr: "مشروع الوحدة الثانية: مختبر خدمات شبكية متكامل وتشخيص أعطاله",
    titleEn:
      "Unit 2 project: an integrated network services lab and its fault diagnosis",
    summaryAr:
      "مشروع تطبيقي يجمع بروتوكولات الوحدة الثانية في مختبر واحد: خادم داخلي يقدم صفحة HTTP، واسم DNS محلي يحل إليه، وعنوان محجوز بـDHCP، ووصول آمن عبر NAT بلا فتح أبواب عشوائية، ثم سلسلة أعطال مدروسة تشخّصها بمنهج الطبقات: اسم لا يحل، منفذ مغلق، شهادة منتهية، بوابة خاطئة من خيارات DHCP. الناتج تقرير مختبر بأدلة أوامر حقيقية وسلّم التقييم 100 نقطة، يثبت أنك لا تحفظ البروتوكولات بل تشغّلها وتشخّصها.",
    summaryEn:
      "An applied project gathering unit two's protocols in one lab: an internal server serving an HTTP page, a local DNS name resolving to it, a DHCP-reserved address, secure access through NAT without random door-opening, then a series of planted faults you diagnose by the layer method: name not resolving, closed port, expired certificate, wrong gateway from DHCP options. The output is a lab report with real command evidence and a 100-point rubric, proving you do not memorize protocols but run and diagnose them.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2131",
    prerequisitesAr: [
      "دروس الوحدة الثانية كلها: نقل وDNS وDHCP وHTTP/TLS وتوجيه وNAT.",
      "جهاز لينكس أو آلة افتراضية لتشغيل خادم بسيط وأدوات تشخيص.",
      "شبكة منزلية أو مختبرية تستطيع التجربة فيها بأمان.",
    ],
    prerequisitesEn: [
      "All unit-two lessons: transport, DNS, DHCP, HTTP/TLS, routing, NAT.",
      "A Linux device or VM to run a simple server and diagnostic tools.",
      "A home or lab network where you can experiment safely.",
    ],
    objectivesAr: [
      "تشغيل خادم HTTP داخلي والوصول إليه بالعنوان ثم بالاسم المحلي.",
      "ربط الاسم بالعنوان بسجل DNS محلي أو ملف hosts بوعي بحدود كل منهما.",
      "تثبيت عنوان الخادم بحجز DHCP وتوثيقه في خطة العنونة.",
      "تشخيص أربعة أعطال مزروعة بمنهج الطبقات مع دليل أمر لكل تشخيص.",
      "تقديم تقرير مختبر بسلّم التقييم 100 نقطة قابل لإعادة الإنتاج.",
    ],
    objectivesEn: [
      "Run an internal HTTP server and reach it by address, then by local name.",
      "Bind name to address via local DNS record or hosts file, aware of each one's limits.",
      "Fix the server address by DHCP reservation and document it in the addressing plan.",
      "Diagnose four planted faults by the layer method with command evidence per diagnosis.",
      "Deliver a reproducible lab report with a 100-point rubric.",
    ],
    explanationAr: [
      "المختبر في أربع طبقات بناء: خادم Python بسيط يستمع على منفذ 8080 يقدم صفحة تعريف، عنوانه محجوز بـDHCP فلا يتغير، اسم lab.local يحل إليه عبر DNS الموجّه المحلي أو ملف hosts على جهاز الاختبار، ووصول من جهاز آخر على الشبكة بالاسم يثبت السلسلة كاملة: DHCP منح العنوان، DNS ترجم الاسم، TCP فتح الاتصال، HTTP رد بالصفحة. كل طبقة بدليل أمر: ip addr وdig أو getent وss وcurl.",
      "ثم الأعطال المزروعة واحدًا واحدًا مع تشخيص موثق قبل الإصلاح: احذف سجل الاسم فيفشل الحل بينما العنوان الرقمي يعمل — عطل DNS. أوقف الخادم فيرد المنفذ رفضًا فوريًا — عطل نقل/خدمة. غيّر بوابة خيارات DHCP فيأخذ جهاز جديد بوابة ميتة بينما القديمة تعمل — عطل خيارات. قدّم شهادة منتهية على HTTPS محلي فيحذر المتصفح — عطل TLS. كل عطل بصمته وأداته وإصلاحه، وهذا قلب مهنة مهندس الشبكات اليومي.",
      "قرار الوصول الخارجي جزء من المشروع: هل تفتح منفذًا لخادم المختبر من الإنترنت؟ الإجابة المهنية غالبًا لا؛ مختبر تعليمي بلا مصادقة قوية مكانه الداخل فقط، والوصول الخارجي عند الحاجة عبر VPN. توثيق قرار عدم الفتح بمبرره بند سلّم التقييم صريح، لأن معرفة متى لا تفتح بابًا مهارة أمنية كمعرفة كيفية فتحه.",
      "التقرير يسلم بأدلة لا ادعاءات: أوامر ومخرجاتها لكل طبقة بناء وكل عطل وتشخيصه وإصلاحه، وجدول أعطال ببصمة وأداة وسبب وإصلاح، وخطة عنونة محدثة بحجز الخادم واسمه. مهندس آخر يعيد إنتاج مختبرك من تقريرك وحده — معيار الجودة نفسه من مشروع الوحدة الأولى يتكرر بثبات.",
    ],
    explanationEn: [
      "The lab builds in four layers: a simple Python server listening on port 8080 serving an identity page; its address DHCP-reserved so it never changes; name lab.local resolving to it via router local DNS or a hosts file on the test device; and access from another network device by name proving the full chain: DHCP granted the address, DNS translated the name, TCP opened the connection, HTTP replied with the page. Each layer with command evidence: ip addr, dig or getent, ss, and curl.",
      "Then planted faults one by one with documented diagnosis before fixing: delete the name record so resolution fails while numeric address works—a DNS fault. Stop the server so the port replies instant refusal—a transport/service fault. Change the DHCP options gateway so a new device takes a dead gateway while old ones work—an options fault. Serve an expired certificate on local HTTPS so the browser warns—a TLS fault. Each fault with fingerprint, tool, and fix: the daily core of a network engineer's profession.",
      "The external-access decision is part of the project: do you forward a port to the lab server from the internet? The professional answer is usually no; a learning lab without strong authentication belongs inside only, external access via VPN when needed. Documenting the no-forward decision with justification is an explicit rubric item, because knowing when not to open a door is a security skill like knowing how.",
      "The report delivers evidence, not claims: commands and outputs per build layer and per fault with diagnosis and fix, a fault table with fingerprint, tool, cause, and fix, and an updated addressing plan with the server's reservation and name. Another engineer reproduces your lab from your report alone—the same quality bar from the unit-one project, repeated consistently.",
    ],
    sections: [
      {
        title: {
          ar: "بناء المختبر طبقة طبقة",
          en: "Building the lab layer by layer",
        },
        paragraphs: {
          ar: [
            "ابدأ بالخادم: سطر Python واحد يشغّل خادم HTTP بسيطًا على منفذ 8080. تحقق محليًا بـcurl إلى 127.0.0.1 ثم من جهاز آخر إلى العنوان الخاص، ثم بالاسم بعد ربطه. كل خطوة تنجح تبرّئ طبقة: خدمة، شبكة محلية، DNS. لا تقفز للاسم قبل نجاح العنوان الرقمي، فهذا ترتيب التشخيص نفسه مطبقًا على البناء.",
            "حجز DHCP يسبق ربط الاسم: اسم يشير لعنوان متغير قنبلة مؤجلة. ثبّت العنوان بالحجز، وثّقه، ثم اربط الاسم به، فيستقر المختبر كله على أساس لا يتحرك.",
          ],
          en: [
            "Start with the server: one Python line runs a simple HTTP server on port 8080. Verify locally with curl to 127.0.0.1, then from another device to the private address, then by name after binding it. Each succeeding step clears a layer: service, LAN, DNS. Never jump to the name before numeric success—this is the diagnostic order applied to building.",
            "DHCP reservation precedes name binding: a name pointing to a changing address is a deferred bomb. Fix the address by reservation, document it, then bind the name, so the whole lab rests on an unmoving foundation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# خادم مختبر (شغّل على جهاز مختبر، Ctrl+C لإيقاف)\npython3 -m http.server 8080 --bind 0.0.0.0\n# تحقق بترتيب:\n# curl http://127.0.0.1:8080        # service layer\n# curl http://192.168.1.50:8080     # LAN layer (your reserved IP)\n# curl http://lab.local:8080        # DNS + all layers",
          explanation: {
            ar: "خادم سطر واحد وثلاثة تحققات بترتيب الطبقات.",
            en: "One-line server and three verifications in layer order.",
          },
          expectedOutput:
            "Serving HTTP on 0.0.0.0 port 8080 ...\n200 OK (directory listing or index page)",
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع من 100",
            en: "Project rubric out of 100",
          },
          headers: {
            ar: ["البند", "النقاط", "معيار الإتقان"],
            en: ["Item", "Points", "Mastery criterion"],
          },
          rows: [
            {
              cellsAr: [
                "خادم ووصول بالعنوان والاسم",
                "25",
                "سلسلة DHCP/DNS/TCP/HTTP موثقة بأدلة",
              ],
              cellsEn: [
                "Server, address and name access",
                "25",
                "DHCP/DNS/TCP/HTTP chain documented with evidence",
              ],
            },
            {
              cellsAr: [
                "حجز DHCP وخطة محدثة",
                "15",
                "عنوان ثابت موثق لا يتغير",
              ],
              cellsEn: [
                "DHCP reservation, updated plan",
                "15",
                "Fixed documented address, unchanging",
              ],
            },
            {
              cellsAr: [
                "تشخيص أربعة أعطال",
                "40",
                "بصمة وأداة وسبب وإصلاح لكل عطل",
              ],
              cellsEn: [
                "Four fault diagnoses",
                "40",
                "Fingerprint, tool, cause, fix per fault",
              ],
            },
            {
              cellsAr: [
                "قرار وصول خارجي مبرر",
                "10",
                "عدم فتح أو VPN بمبرر أمني مكتوب",
              ],
              cellsEn: [
                "Justified external-access decision",
                "10",
                "No-forward or VPN with written security reason",
              ],
            },
            {
              cellsAr: [
                "تقرير قابل لإعادة الإنتاج",
                "10",
                "مهندس غريب يعيد المختبر من التقرير",
              ],
              cellsEn: [
                "Reproducible report",
                "10",
                "Stranger engineer rebuilds lab from report",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: hosts تجاوز محلي لا DNS",
            en: "Note: hosts is a local override, not DNS",
          },
          body: {
            ar: "ملف hosts يخدم جهازًا واحدًا ويتجاوز DNS؛ للمختبر الجماعي سجل DNS محلي على الموجّه أشمل.",
            en: "The hosts file serves one device overriding DNS; for a shared lab a local DNS record on the router is broader.",
          },
        },
      },
      {
        title: {
          ar: "الأعطال الأربعة وبصماتها",
          en: "The four faults and their fingerprints",
        },
        paragraphs: {
          ar: [
            "جدول الأعطال قلب التقرير: اسم لا يحل والرقمي يعمل يعني DNS، رفض فوري يعني خدمة ميتة أو منفذًا مغلقًا، جهاز جديد بلا بوابة صالحة وقديم يعمل يعني خيارات DHCP، تحذير شهادة يعني TLS منتهيًا أو اسمًا لا يطابق. كل بصمة اختبار واحد يثبتها قبل الإصلاح، لا إصلاح عشوائي ثم ادعاء فهم.",
            "وثّق زمن التشخيص لكل عطل أيضًا؛ مهندس يقيس سرعة عزل الطبقة يتحسن بوعي، وتقريرك القادم يقارن بهذا خط أساس.",
          ],
          en: [
            "The fault table is the report's heart: name fails while numeric works means DNS; instant refusal means dead service or closed port; new device with invalid gateway while old works means DHCP options; certificate warning means expired TLS or name mismatch. Each fingerprint has one test proving it before the fix, not random fixing then claiming understanding.",
            "Document diagnosis time per fault too; an engineer measuring layer-isolation speed improves consciously, and your next report compares against this baseline.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سلسلة دليل تشخيص عطل\nping -c 2 192.168.1.50          # وصول رقمي\ncurl -sI http://192.168.1.50:8080 | head -1   # service?\ngetent hosts lab.local          # حل اسم؟\ncurl -sI http://lab.local:8080 | head -1      # full chain?\nss -tlnp | grep 8080            # listening? on which address?",
          explanation: {
            ar: "سلسلة أدلة تفصل DNS عن الخدمة عن الشبكة في خمسة أوامر.",
            en: "An evidence chain separating DNS, service, and network in five commands.",
          },
          expectedOutput:
            "2 packets transmitted, 2 received\nHTTP/1.0 200 OK\n192.168.1.50 lab.local\nHTTP/1.0 200 OK",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: شخّص قبل أن تصلح ووثّق الاثنين",
            en: "Tip: diagnose before fixing, document both",
          },
          body: {
            ar: "إصلاح بلا تشخيص موثق يعيد العطل غدًا بلا ذاكرة؛ البصمة والأداة والسبب أصول تقريرك.",
            en: "Fixing without documented diagnosis repeats the fault tomorrow memoryless; fingerprint, tool, and cause are your report's assets.",
          },
        },
      },
      {
        title: {
          ar: "قرار الوصول الخارجي وتوثيقه",
          en: "The external-access decision and documenting it",
        },
        paragraphs: {
          ar: [
            "اكتب قرارك فقرة صريحة: خادم مختبر بلا مصادقة قوية لا يُفتح للإنترنت، والوصول الخارجي عند الحاجة VPN إلى الشبكة المنزلية، وUPnP معطّل حتى لا يفتح تطبيق بابًا صامتًا. هذا القرار بند سلّم التقييم لأنه يميز مهندسًا يفهم سطح الهجوم من هاوٍ يفتح كل منفذ يطلبه درس مصور.",
            "إن احتجت عرضًا مؤقتًا لصديق، نفق خارجي مؤقت بمهلة وإغلاق موثق بعد العرض أأمن من قيد توجيه دائم منسي. كل باب مؤقت له تاريخ إغلاق مكتوب قبل فتحه.",
          ],
          en: [
            "Write your decision as an explicit paragraph: a lab server without strong authentication is not forwarded to the internet; external access when needed is VPN into the home network; UPnP disabled so no application silently opens a door. This decision is a rubric item because it distinguishes an engineer who understands attack surface from a hobbyist forwarding every port a video tutorial requests.",
            "If you need a temporary demo for a friend, a temporary outbound tunnel with a documented closing date after the demo is safer than a permanent forgotten forwarding entry. Every temporary door has a written closing date before it opens.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# سجل قرار وصول خارجي (في تقريرك):\n# خادم مختبر 192.168.1.50:8080 - بلا تحويل منفذ.\n# سبب: خدمة تعلم بلا مصادقة؛ تعرض إنترنت\n# كان سيدعو مسحًا/استغلالًا خلال دقائق.\n# مسار وصول خارجي: VPN لـLAN منزلي عند حاجة.\n# UPnP: disabled. Review date: documented.",
          explanation: {
            ar: "قرار عدم فتح موثق بمبرر وبديل وتاريخ مراجعة.",
            en: "A documented no-forward decision with reason, alternative, and review date.",
          },
          expectedOutput:
            "Decision recorded: internal only, VPN for external access",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: معرفة متى لا تفتح مهارة",
            en: "Security: knowing when not to open is a skill",
          },
          body: {
            ar: "باب لم تفتحه لا يُخترق؛ قرار عدم الفتح الموثق جزء من تصميمك لا غياب تصميم.",
            en: "A door never opened cannot be breached; a documented no-forward decision is part of your design, not absence of design.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة 2026: SSH وFTP وSMTP — بروتوكولات تطبيق بسطح هجومها ودفاعها",
          en: "2026 review: SSH, FTP and SMTP — application protocols with their attack surface and defense",
        },
        paragraphs: {
          ar: [
            "ابدأ بسيناريو صغير واحد في مختبرك المعزول: جهازك 192.168.10.5 يريد إدارة خادم مختبر 192.168.10.20 ونقل ملف إليه وإرسال بريد اختبار منه. (1) للإدارة ونقل الملفات استخدم SSH (منفذ TCP 22): قناة مشفرة واحدة تحمل الطرفية ونسخ الملفات بـSCP وبروتوكول نقل الملفات SFTP. (2) أول اتصال يعرض بصمة مفتاح المضيف (Host Key Fingerprint)؛ قارنها بقيمة حصلت عليها من قناة موثوقة قبل قبولها، ثم فضّل مصادقة المفتاح العام على كلمة المرور. (3) للبريد: عميلك يسلّم الرسالة إلى خادم الإرسال على منفذ الإرسال 587 مع ترقية STARTTLS إلى تشفير، بينما تتبادل خوادم البريد الرسائل فيما بينها على المنفذ 25.",
            "قارن بـFTP القديم (منفذ تحكم 21 وقناة بيانات منفصلة): أسماء المستخدمين وكلمات المرور والملفات تسافر نصًا صريحًا، فأي متنصّت على الطريق يقرؤها. وFTPS هو FTP مضافًا إليه TLS، وهو بروتوكول مختلف عن SFTP رغم تشابه الاسمين؛ SFTP يعمل داخل SSH. أما SMTP فلا يتحقق أصلًا من أن مرسل الرسالة يملك النطاق الذي يدّعيه، ولهذا وُجدت ثلاث طبقات دفاع: SPF يعلن الخوادم المسموح لها بالإرسال عن النطاق، وDKIM يوقّع الرسالة تشفيريًا، وDMARC يخبر المستقبِل بما يفعله عند فشل الفحصين ويطلب تقارير.",
            "سطح الهجوم والدفاع باختصار، وتدريبك على أيٍّ منها داخل مختبر تملكه أو لديك تصريح صريح به فقط: SSH يُهاجم بتخمين كلمات المرور وبانتحال المضيف، ودفاعه مفاتيح ومصادقة متعددة وتقييد المصادر بالجدار الناري والتحقق من البصمة. FTP يُهاجم بالتنصت، ودفاعه الاستغناء عنه لصالح SFTP أو FTPS. SMTP يُهاجم بانتحال المرسل وباستغلال مرحّل مفتوح (Open Relay) يرسل بريد أي شخص، ودفاعه SPF/DKIM/DMARC وإغلاق الترحيل إلا للمصادقين. جرّب الأوامر التالية على خادم مختبرك فقط.",
          ],
          en: [
            "Start with one small scenario in your isolated lab: your device 192.168.10.5 must manage a lab server 192.168.10.20, copy a file to it, and send a test mail from it. (1) For management and file transfer use SSH (TCP port 22): one encrypted channel carrying the terminal, SCP file copies, and the SFTP file-transfer protocol. (2) The first connection shows the host key fingerprint; compare it with a value obtained over a trusted channel before accepting, then prefer public-key authentication over passwords. (3) For mail, your client submits to the mail server on submission port 587 upgraded with STARTTLS encryption, while mail servers exchange messages between themselves on port 25.",
            "Contrast legacy FTP (control port 21 plus a separate data channel): usernames, passwords, and files travel in clear text, so anyone listening on the path reads them. FTPS is FTP plus TLS and is a different protocol from SFTP despite the similar names; SFTP runs inside SSH. SMTP itself never proves the sender owns the domain it claims, which is why three defense layers exist: SPF declares which servers may send for a domain, DKIM signs the message cryptographically, and DMARC tells receivers what to do when those checks fail and asks for reports.",
            "Attack surface and defense in short—and any hands-on practice belongs only in a lab you own or are explicitly authorized to use: SSH is attacked by password guessing and host impersonation; defend with keys, multi-factor authentication, firewall source restrictions, and fingerprint verification. FTP is attacked by eavesdropping; defend by replacing it with SFTP or FTPS. SMTP is attacked by sender spoofing and open relays that forward anyone's mail; defend with SPF/DKIM/DMARC and relaying only for authenticated users. Run the commands below only against your own lab server.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# (1) نسخة SSH على جهازك  (2) دخول لخادم المختبر بمفتاح  (3) نسخ ملف عبر القناة نفسها\nssh -V\nssh -i ~/.ssh/lab_key student@192.168.10.20\nscp -i ~/.ssh/lab_key report.txt student@192.168.10.20:/tmp/\n# (4) تحية خادم بريد المختبر وترقيته للتشفير (STARTTLS)\nopenssl s_client -starttls smtp -connect 192.168.10.20:587 -brief",
          explanation: {
            ar: "(1) يطبع نسخة عميل SSH دون اتصال. (2) يفتح طرفية مشفرة على خادم المختبر بالمفتاح الخاص lab_key؛ أول مرة فقط ستُسأل عن بصمة المضيف فقارنها قبل كتابة yes. (3) ينسخ report.txt داخل قناة SSH نفسها فلا يظهر المحتوى نصًا صريحًا. (4) يتصل بمنفذ إرسال البريد 587 ويطلب STARTTLS فيتحقق أن الخادم يعرض التشفير فعلًا؛ غيّر قيمة واحدة — مثل المنفذ إلى 25 — ولاحظ الفرق في التحية.",
            en: "(1) Prints the SSH client version without connecting. (2) Opens an encrypted terminal on the lab server with the lab_key private key; only the first time you are asked about the host fingerprint, so compare it before typing yes. (3) Copies report.txt inside the same SSH channel, so content never appears in clear text. (4) Connects to mail submission port 587 and requests STARTTLS, verifying the server really offers encryption; change one value—the port to 25—and observe the greeting difference.",
          },
          expectedOutput:
            "OpenSSH_9.6p1 Ubuntu-3ubuntu13.20, OpenSSL 3.0.13 30 Jan 2024\nThe authenticity of host '192.168.10.20 (192.168.10.20)' can't be established.\nED25519 key fingerprint is SHA256:AbCdEfGhIjKlMnOpQrStUvWxYz0123456789abcd.\nreport.txt                          100%  2048     1.2MB/s   00:00\nCONNECTION ESTABLISHED\nProtocol version: TLSv1.3",
        },
        table: {
          title: {
            ar: "قرار: أي بروتوكول لأي مهمة؟",
            en: "Decision: which protocol for which task?",
          },
          headers: {
            ar: ["المهمة", "البروتوكول والمنفذ", "لماذا"],
            en: ["Task", "Protocol and port", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إدارة خادم ونقل ملفات",
                "SSH/SFTP/SCP — 22",
                "تشفير ومصادقة مفتاح في قناة واحدة",
              ],
              cellsEn: [
                "Manage a server, move files",
                "SSH/SFTP/SCP — 22",
                "Encryption and key authentication in one channel",
              ],
            },
            {
              cellsAr: [
                "نقل ملفات قديم لا بديل له",
                "FTPS — 21 مع TLS",
                "نفس FTP لكن مشفر؛ ليس SFTP",
              ],
              cellsEn: [
                "Legacy file transfer, no alternative",
                "FTPS — 21 with TLS",
                "FTP but encrypted; not SFTP",
              ],
            },
            {
              cellsAr: [
                "إرسال بريد من عميلك",
                "SMTP submission — 587 + STARTTLS",
                "مصادقة وتشفير قبل الإرسال",
              ],
              cellsEn: [
                "Sending mail from your client",
                "SMTP submission — 587 + STARTTLS",
                "Authentication and encryption before sending",
              ],
            },
            {
              cellsAr: [
                "تبادل بريد بين الخوادم",
                "SMTP relay — 25",
                "مع SPF/DKIM/DMARC ضد الانتحال",
              ],
              cellsEn: [
                "Mail exchange between servers",
                "SMTP relay — 25",
                "With SPF/DKIM/DMARC against spoofing",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: بصمة أول اتصال ليست إجراءً شكليًا",
            en: "Security: the first-connection fingerprint is not a formality",
          },
          body: {
            ar: "قبول بصمة مضيف دون مقارنتها بقناة موثوقة يفتح باب وسيط ينتحل خادمك. وفي المختبرات المصرحة فقط تدرّب على ملاحظة تحذير تغيّر المفتاح (REMOTE HOST IDENTIFICATION HAS CHANGED) وتفسيره قبل أي تجاوز.",
            en: "Accepting a host fingerprint without comparing it over a trusted channel lets a middleman impersonate your server. Only in authorized labs, practice noticing and interpreting the changed-key warning (REMOTE HOST IDENTIFICATION HAS CHANGED) before any override.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط اسم بعنوان غير محجوز",
          en: "Mistake: binding a name to an unreserved address",
        },
        body: {
          ar: "الاسم يشير لعنوان يتغير بعد إعادة تشغيل فينكسر المختبر صامتًا؛ احجز أولًا.",
          en: "The name points to an address changing after reboot, silently breaking the lab; reserve first.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: فتح منفذ لخادم مختبر بلا مصادقة",
          en: "Mistake: forwarding an unauthenticated lab server",
        },
        body: {
          ar: "مسح الإنترنت يجده خلال دقائق؛ المختبر داخلي والخارجي VPN.",
          en: "Internet scanning finds it within minutes; lab stays internal, external via VPN.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح أعطال بلا تشخيص موثق",
          en: "Mistake: fixing faults without documented diagnosis",
        },
        body: {
          ar: "بلا بصمة وأداة وسبب لا تعلم ولا ذاكرة؛ وثّق قبل أن تصلح.",
          en: "Without fingerprint, tool, and cause there is no learning or memory; document before fixing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: نفّذ المختبر والتقرير",
          en: "Project exercise: execute lab and report",
        },
        prompt: {
          ar: "نفّذ المختبر كاملًا: خادم وحجز واسم ووصول بالاسم من جهاز آخر، ثم الأعطال الأربعة تشخيصًا وإصلاحًا موثقين، وسلّم تقريرًا وقيّم نفسك بالسلّم التقييم.",
          en: "Execute the full lab: server, reservation, name, name access from another device, then the four faults with documented diagnosis and fix; deliver a report and self-score by rubric.",
        },
        requirements: {
          ar: [
            "أدلة أوامر حقيقية لكل طبقة وعطل.",
            "قرار وصول خارجي مكتوب بمبرر.",
          ],
          en: [
            "Real command evidence per layer and fault.",
            "Written external-access decision with justification.",
          ],
        },
        hint: {
          ar: "رتب البناء طبقات والتشخيص بصمات كما في الدرس حرفيًا.",
          en: "Order building by layers and diagnosis by fingerprints exactly as in the lesson.",
        },
        solution: {
          language: "bash",
          code: "# هيكل دليل مختبر (مخرجاتك حقيقية تستبدل هذه):\n# 1 ip addr / reservation documented\n# 2 getent hosts lab.local -> reserved IP\n# 3 curl http://lab.local:8080 -> 200 from second device\n# 4 fault table: DNS / refused / DHCP options / TLS cert\n# 5 decision: no forwarding, VPN only, UPnP off",
          explanation: {
            ar: "هيكل تقرير بأدلة طبقات وأعطال وقرار أمني موثق.",
            en: "Report skeleton with layer evidence, faults, and documented security decision.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عطل خامس من عندك",
          en: "Exercise: a fifth fault of your own",
        },
        prompt: {
          ar: "ازرع عطلًا خامسًا لم يرد في الدرس — مثل خادم يستمع على 127.0.0.1 فقط أو جدار ناري محلي يحجب المنفذ — وشخّصه بمنهج الطبقات موثقًا بصمته وأداته وإصلاحه.",
          en: "Plant a fifth fault not in the lesson—like a server listening on 127.0.0.1 only or a local firewall blocking the port—and diagnose it by the layer method documenting fingerprint, tool, and fix.",
        },
        requirements: {
          ar: [
            "عطل جديد ببصمة مميزة عن الأربعة.",
            "دليل أمر يثبت التشخيص قبل الإصلاح.",
          ],
          en: [
            "A new fault with a fingerprint distinct from the four.",
            "Command evidence proving diagnosis before fixing.",
          ],
        },
        hint: {
          ar: "استمع على loopback فقط: محليًا يعمل ومن جهاز آخر رفض أو صمت، وss يكشف عنوان الاستماع.",
          en: "Listen on loopback only: works locally, refusal or silence from another device, ss reveals the listen address.",
        },
        solution: {
          language: "bash",
          code: "ss -tlnp | grep 8080\n# 127.0.0.1:8080 = loopback only: LAN devices cannot reach it\n# إصلاح: اربط 0.0.0.0 لمختبر LAN، أو ابقِ loopback إن مقصود\npython3 -m http.server 8080 --bind 0.0.0.0",
          explanation: {
            ar: "عنوان الاستماع بصمة العطل؛ ربط كل الواجهات إصلاحه للمختبر المحلي.",
            en: "Listen address is the fault's fingerprint; binding all interfaces fixes it for a LAN lab.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مختبر متكامل: DHCP يحجز وDNS يسمي وTCP يوصل وHTTP يرد، كل طبقة بدليل.",
      "أربعة أعطال بأربع بصمات: DNS ورفض فوري وخيارات DHCP وشهادة TLS.",
      "شخّص بمنهج الطبقات ووثّق قبل أن تصلح؛ الإصلاح بلا ذاكرة يعيد العطل.",
      "قرار عدم فتح منفذ موثق بمبرر مهارة أمنية لا غياب تصميم.",
      "سلّم التقييم 100: بناء 25 وحجز 15 وتشخيص 40 وقرار خارجي 10 وتقرير 10.",
    ],
    takeawaysEn: [
      "Integrated lab: DHCP reserves, DNS names, TCP connects, HTTP replies, each layer with evidence.",
      "Four faults, four fingerprints: DNS, instant refusal, DHCP options, TLS certificate.",
      "Diagnose by layers and document before fixing; memoryless fixing repeats the fault.",
      "A documented no-forward decision with justification is a security skill, not absent design.",
      "Rubric 100: build 25, reservation 15, diagnosis 40, external decision 10, report 10.",
    ],
    glossary: [
      {
        term: "Lab Report",
        definition: {
          ar: "وثيقة أدلة أوامر ومخرجات لبناء وتشخيص قابلين لإعادة الإنتاج.",
          en: "Document of command evidence and outputs for reproducible build and diagnosis.",
        },
      },
      {
        term: "Planted Fault",
        definition: {
          ar: "عطل مزروع عمدًا للتدريب على تشخيصه بمنهج الطبقات.",
          en: "A deliberately planted fault to practice layer-method diagnosis.",
        },
      },
      {
        term: "Fingerprint",
        definition: {
          ar: "علامة مميزة تربط عرض عطل بطبقته وسببه.",
          en: "Distinctive sign linking a fault symptom to its layer and cause.",
        },
      },
      {
        term: "Loopback Binding",
        definition: {
          ar: "استماع خدمة على 127.0.0.1 فقط فلا تصلها الشبكة.",
          en: "A service listening on 127.0.0.1 only, unreachable from the network.",
        },
      },
      {
        term: "Attack Surface",
        definition: {
          ar: "مجموع أبواب خدمة أو شبكة المكشوفة لمحاولات هجوم.",
          en: "Total exposed doors of a service or network to attack attempts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# أكاديمية سند — عرض شبكات: دليل سلسلة مختبر\ngetent hosts lab.local || echo 'name not bound yet - bind it in lab'\nss -tln | head -5\ncurl -s -o /dev/null -w '%{http_code}\\n' http://127.0.0.1:8080 || echo 'start lab server first'",
    quiz: [
      {
        questionAr:
          "الوصول بالعنوان الرقمي يعمل وبالاسم lab.local يفشل. الطبقة المتهمة؟",
        questionEn:
          "Numeric address access works; name lab.local fails. Accused layer?",
        optionsAr: [
          "DNS أو ربط الاسم، لأن الشبكة والخدمة بريئتان بالدليل الرقمي",
          "كابل الشبكة",
          "شهادة TLS",
          "بركة DHCP ممتلئة",
        ],
        optionsEn: [
          "DNS or name binding, because network and service are cleared by numeric evidence",
          "Network cable",
          "TLS certificate",
          "DHCP pool full",
        ],
        answer: 0,
        explanationAr:
          "نجاح الرقمي يبرّئ ما تحت DNS؛ الفشل الاسمي وحده بصمة ترجمة أسماء.",
        explanationEn:
          "Numeric success clears everything below DNS; name-only failure fingerprints name translation.",
      },
      {
        questionAr:
          "أجهزة قديمة تعمل وجهاز جديد أخذ بوابة 192.168.99.1 غير الموجودة. التشخيص؟",
        questionEn:
          "Old devices work; a new device took nonexistent gateway 192.168.99.1. Diagnosis?",
        optionsAr: [
          "عاصفة بث",
          "خيار بوابة خاطئ في عروض DHCP الجديدة",
          "شهادة منتهية",
          "تداخل VLAN",
        ],
        optionsEn: [
          "Broadcast storm",
          "Wrong gateway option in new DHCP offers",
          "Expired certificate",
          "VLAN overlap",
        ],
        answer: 1,
        explanationAr:
          "جديد فقط مصاب وقديم سليم بصمة إعداد يُوزع الآن لا بنية تحتية ميتة.",
        explanationEn:
          "New-only affliction with old healthy fingerprints currently distributed config, not dead infrastructure.",
      },
      {
        questionAr:
          "خادم مختبر يعمل من الجهاز نفسه ولا يصل إليه جهاز آخر على الشبكة، وss يظهر 127.0.0.1:8080. السبب؟",
        questionEn:
          "Lab server works from its own device, unreachable from another LAN device; ss shows 127.0.0.1:8080. Cause?",
        optionsAr: [
          "DNS ميت",
          "NAT مزدوج",
          "مربوط على loopback فقط؛ اربطه بكل الواجهات لوصول الشبكة المحلية",
          "TTL منتهٍ",
        ],
        optionsEn: [
          "DNS dead",
          "Double NAT",
          "Bound to loopback only; bind all interfaces for LAN access",
          "Expired TTL",
        ],
        answer: 2,
        explanationAr:
          "عنوان الاستماع يحدد من يستطيع الوصول؛ loopback يعني الجهاز نفسه فقط.",
        explanationEn:
          "Listen address decides who can reach; loopback means the device itself only.",
      },
      {
        questionAr: "أفضل قرار وصول خارجي لخادم مختبر بلا مصادقة قوية؟",
        questionEn:
          "Best external-access decision for a lab server without strong authentication?",
        optionsAr: [
          "فتح منفذ غير قياسي يكفي أمنًا",
          "فتح كل المنافذ للتجربة",
          "UPnP يقرر تلقائيًا",
          "لا فتح منفذ؛ وصول خارجي عبر VPN عند الحاجة وUPnP معطّل",
        ],
        optionsEn: [
          "A non-standard forwarded port is security enough",
          "Forward all ports for experimentation",
          "Let UPnP decide automatically",
          "No forwarding; external access via VPN when needed, UPnP disabled",
        ],
        answer: 3,
        explanationAr:
          "باب واحد مصادق عبر VPN بدل خدمة ضعيفة مكشوفة للمسح العالمي.",
        explanationEn:
          "One authenticated VPN door instead of a weak service exposed to global scanning.",
      },
    ],
  },
];
