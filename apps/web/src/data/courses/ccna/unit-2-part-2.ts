import type { CourseLesson } from "@/data/course-types";

export const ccnaUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "stp-rstp",
    titleAr:
      "بروتوكول الشجرة الممتدة (STP) وRSTP: منع الحلقات وانتخاب الجذر (Root Bridge) وحالات المنافذ",
    titleEn:
      "Spanning Tree and RSTP: loop prevention, root election, and port states",
    summaryAr:
      "التكرار بلا حلقات قاتلة: عواصف البث وجداول MAC المهتزة، انتخاب جسر الجذر بأولوية وعنوان MAC، تكلفة المسار وأدوار المنافذ، حالات STP وRSTP السريعة، PortFast وحماية BPDU، وضبط جذر مقصود في شبكة الشركة وتشخيص تغير طوبولوجيا.",
    summaryEn:
      "Redundancy without deadly loops: broadcast storms and flapping MAC tables, root bridge election by priority and MAC, path cost and port roles, STP and fast RSTP states, PortFast and BPDU guard, placing a deliberate root in the company network, and diagnosing topology changes.",
    duration: "80 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["دروس VLANs والجذوع وEtherChannel السابقة."],
    prerequisitesEn: ["Previous VLANs, trunking, EtherChannel lessons."],
    objectivesAr: [
      "شرح خطر الحلقة وعاصفة البث.",
      "حساب انتخاب الجذر من أولوية وMAC.",
      "تحديد أدوار المنافذ وتكلفة المسار للجذر.",
      "المقارنة بين STP وRSTP وحالاتهما.",
      "تهيئة جذر مقصود وPortFast وحماية BPDU.",
    ],
    objectivesEn: [
      "Explain loop danger and broadcast storms.",
      "Compute root election from priority and MAC.",
      "Determine port roles and root path cost.",
      "Compare STP and RSTP states/timers.",
      "Configure deliberate root, PortFast, BPDU guard.",
    ],
    explanationAr: [
      "حلقة تبديل بلا STP تعني إطار بث يدور ويتكاثر بلا نهاية (عاصفة بث Broadcast Storm) وجداول MAC تتعلم العنوان نفسه على منافذ متناوبة فتهتز، ونسخًا مكررة تصل الأجهزة. الشبكة تنهار في ثوانٍ. STP يبني شجرة منطقية بلا حلقات بحجب روابط زائدة وإبقائها احتياطًا يفتح عند سقوط رابط عامل.",
      "انتخاب جسر الجذر (Root Bridge): الأقل معرف جسر (Bridge ID) يفوز، وهو أولوية (Priority) افتراضيًا 32768 مضافًا إليها رقم VLAN في PVST، ثم عنوان MAC الأقل عند التعادل. كل محوّل آخر يختار منفذ جذر (Root Port) بأقل تكلفة مسار للجذر، وكل مقطع له منفذ معين (Designated Port)، والباقي محجوب (Alternate/Blocking). التكلفة بعكس السرعة: 10G تكلفتها 2 و1G تكلفتها 4 و100M تكلفتها 19 في القيم الحديثة.",
      "STP الكلاسيكي بطيء: حالات حجب واستماع وتعلم وتمرير بمؤقتات تصل 50 ثانية تقاربًا. RSTP ‏(802.1w) يختصر لحالات تجاهل وتعلم وتمرير ويتقارب في ثوانٍ بمصافحات مقترح/اتفاق (Proposal/Agreement) ومنافذ بديلة جاهزة. Rapid PVST+ نسخة Cisco لكل VLAN بجذر مستقل، فيمكن توزيع الجذور على محوّلي توزيع موازنة حمل.",
      "منفذ جهاز طرفي لا يحتاج انتظار STP: PortFast يمرره فورًا، وحماية BPDU ‏(BPDU Guard) تغلق المنفذ إن وصلته رسالة STP من محوّل غريب. تركهما بلا ضبط يعني تأخر DHCP عند الإقلاع وثغرة حلقة من محوّل مكتبي صغير يوصله مستخدم.",
    ],
    explanationEn: [
      "A switching loop without STP means broadcast frames circling and multiplying endlessly (broadcast storm), MAC tables learning the same address on alternating ports and flapping, and duplicate copies reaching hosts. The network collapses in seconds. STP builds a loop-free logical tree by blocking redundant links, keeping them as standby that opens when a working link falls.",
      "Root bridge election: lowest Bridge ID wins—priority (default 32768 plus VLAN number in PVST), then lowest MAC on ties. Every other switch picks a root port by lowest path cost to root; each segment gets a designated port; the rest block (alternate). Cost inverses speed: 10G costs 2, 1G costs 4, 100M costs 19 in modern values.",
      "Classic STP is slow: blocking, listening, learning, forwarding with timers up to 50 seconds convergence. RSTP (802.1w) shortens to discarding, learning, forwarding and converges in seconds via proposal/agreement handshakes and ready alternate ports. Rapid PVST+ is Cisco's per-VLAN version with independent roots, letting roots split across two distribution switches for load balancing.",
      "End-device ports need no STP wait: PortFast forwards immediately, and BPDU Guard shuts the port if an STP message arrives from a rogue switch. Leaving both unset means DHCP delays at boot and a loop hole from a small desk switch a user plugs in.",
    ],
    sections: [
      {
        title: { ar: "جذر مقصود للشركة", en: "Deliberate company root" },
        paragraphs: {
          ar: [
            "لا تترك الجذر للصدفة وعنوان MAC الأقدم: HQ-DSW1 جذر أولي لأقسام المبيعات والهندسة بأولوية 4096، وHQ-DSW2 جذر ثانوي 8192 وجذر أولي للخوادم والإدارة موازنة. جذر في قلب التوزيع يعني مسارات منطقية قصيرة، وجذر في محوّل وصول طرفي يعني حركة تعبر الشبكة ذهابًا وإيابًا.",
            "الأولوية بمضاعفات 4096 لأن البتات الدنيا لرقم VLAN. تحقق بـshow spanning-tree vlan 10: جذر ومعرف وتكلفة ومنفذ جذر وأدوار.",
          ],
          en: [
            "Never leave root to chance and oldest MAC: HQ-DSW1 primary root for Sales/Engineering at priority 4096, HQ-DSW2 secondary 8192 and primary for Servers/Management, balancing. A distribution-core root means short logical paths; an edge access root means traffic crossing the network back and forth.",
            "Priority steps by 4096 because low bits carry VLAN ID. Verify with show spanning-tree vlan 10: root, ID, cost, root port, roles.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-DSW1(config)# spanning-tree mode rapid-pvst\nHQ-DSW1(config)# spanning-tree vlan 10,20 priority 4096\nHQ-DSW1(config)# spanning-tree vlan 30,40 priority 8192\nHQ-DSW2(config)# spanning-tree mode rapid-pvst\nHQ-DSW2(config)# spanning-tree vlan 30,40 priority 4096\nHQ-DSW2(config)# spanning-tree vlan 10,20 priority 8192\nHQ-ASW1(config)# interface range gigabitEthernet0/1-12\nHQ-ASW1(config-if-range)# spanning-tree portfast\nHQ-ASW1(config-if-range)# spanning-tree bpduguard enable\nHQ-DSW1# show spanning-tree vlan 10",
          expectedOutput: "show spanning-tree vlan 10 على HQ-DSW1 ←\nThis bridge is the root (أولوية 4106)\nوHQ-DSW2 جذر VLAN 30,40",
          explanation: {
            ar: "جذور موزعة موازنة وحماية منافذ طرفية.",
            en: "Balanced distributed roots and edge-port protection.",
          },
        },
        table: {
          title: { ar: "أدوار منافذ STP", en: "STP port roles" },
          headers: {
            ar: ["الدور", "المكان", "الحالة"],
            en: ["Role", "Where", "State"],
          },
          rows: [
            {
              cellsAr: [
                "جذر Root Port",
                "أفضل منفذ نحو الجذر في كل محوّل غير جذر",
                "تمرير",
              ],
              cellsEn: [
                "Root Port",
                "Best port toward root on each non-root switch",
                "Forwarding",
              ],
            },
            {
              cellsAr: ["معين Designated", "أفضل منفذ على كل مقطع", "تمرير"],
              cellsEn: [
                "Designated",
                "Best port on each segment",
                "Forwarding",
              ],
            },
            {
              cellsAr: ["بديل Alternate", "مسار احتياطي للجذر", "حجب/تجاهل"],
              cellsEn: [
                "Alternate",
                "Backup path to root",
                "Blocking/discarding",
              ],
            },
            {
              cellsAr: [
                "طرفي PortFast",
                "حاسوب/هاتف لا محوّل",
                "تمرير فوري محمي",
              ],
              cellsEn: [
                "PortFast edge",
                "PC/phone, no switch",
                "Immediate forwarding, guarded",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الجذر قرار تصميم",
            en: "Tip: root is a design decision",
          },
          body: {
            ar: "ضعه في التوزيع بأولوية مقصودة وثانوي معلوم؛ لا صدفة MAC.",
            en: "Place it in distribution with deliberate priority and known secondary; never MAC chance.",
          },
        },
      },
      {
        title: { ar: "قراءة شجرة VLAN", en: "Reading a VLAN tree" },
        paragraphs: {
          ar: [
            "مخرجات show spanning-tree vlan 10: معرف الجذر وأولويته وعنوانه وتكلفة المسار إليه ومنفذ الجذر، ثم جدول منافذ بأدوارها وحالاتها وتكلفتها. محوّل يقول This bridge is the root هو الجذر نفسه. تغيرات طوبولوجيا متكررة (Topology Changes) تعني رابطًا يهتز أو جهازًا يتصل وينفصل فيمسح جداول MAC ويغمر حركة.",
            "عند عاصفة بث مشتبهة: ابحث عن حلقة فيزيائية جديدة أو محوّل مكتبي، وافصل المشتبه، وراقب عدادات البث. STP المعطّل يدويًا على VLAN خطأ لا يُغتفر في إنتاج.",
          ],
          en: [
            "show spanning-tree vlan 10 output: root ID/priority/address, cost to root, root port, then a port table with roles, states, costs. 'This bridge is the root' marks the root itself. Frequent topology changes mean a flapping link or connecting/disconnecting device flushing MAC tables and flooding traffic.",
            "On a suspected broadcast storm: hunt a new physical loop or desk switch, disconnect the suspect, watch broadcast counters. Manually disabling STP on a VLAN is unforgivable in production.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "HQ-ASW1# show spanning-tree vlan 10\nVLAN0010  Spanning tree enabled protocol rstp\n  Root ID    Priority    4106\n             Address     001a.2b3c.4d01\n             Cost        4\n             Port        25 (GigabitEthernet0/24)\n  Bridge ID  Priority    32778\nInterface        Role Sts Cost\nGi0/1            Desg FWD 4\nGi0/24           Root FWD 4",
          expectedOutput: "Root Priority 4106 عبر Gi0/24 بتكلفة 4\nGi0/1 Desg FWD | Gi0/24 Root FWD",
          explanation: {
            ar: "جذر بأولوية 4096+10 وتكلفة ومنفذ جذر واضحان.",
            en: "Root priority 4096+10 with clear cost and root port.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الأولوية تظهر مضافًا إليها VLAN",
            en: "Note: priority shows plus VLAN ID",
          },
          body: {
            ar: "4106 تعني أولوية مضبوطة 4096 في VLAN 10 بنظام PVST.",
            en: "4106 means configured 4096 in VLAN 10 under PVST.",
          },
        },
      },
      {
        title: { ar: "RSTP مقابل STP", en: "RSTP versus STP" },
        paragraphs: {
          ar: [
            "تقارب RSTP بثوانٍ يحمي الصوت والتطبيقات الحساسة عند سقوط رابط، ومنافذ بديلة واحتياطية جاهزة بلا انتظار مؤقتات. التوافق مع STP قديم ممكن لكنه يبطئ المقطع المتأثر. شبكة حديثة كلها Rapid PVST+ أو MST، ولا STP كلاسيكي إلا لتوافق قسري موثق.",
            "حمايات إضافية تعرفها تعرفًا: Root Guard يمنع جذرًا غريبًا على منفذ، وLoop Guard يحمي من BPDU مفقودة، وUDLD يكشف روابط أحادية الاتجاه في الألياف.",
          ],
          en: [
            "RSTP convergence in seconds protects voice and sensitive apps on link loss, with ready alternate/backup ports and no timer waits. Compatibility with old STP works but slows the affected segment. A modern network runs Rapid PVST+ or MST throughout; classic STP only for documented forced compatibility.",
            "Extra guards to recognize: Root Guard blocks foreign roots on a port, Loop Guard protects against lost BPDUs, UDLD detects unidirectional fiber links.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "STP classic: Blocking(20s) -> Listening(15s) -> Learning(15s) -> Forwarding\nRSTP:        Discarding -> Learning -> Forwarding (handshake, seconds)\nPortFast edge: immediate Forwarding + BPDU Guard",
          expectedOutput: "STP كلاسيكي: حتى ~50 ثانية قبل Forwarding\nRSTP: ثوانٍ بالمصافحة\nPortFast: Forwarding فورًا مع BPDU Guard",
          explanation: {
            ar: "فرق التقارب بين الأجيال.",
            en: "Convergence difference across generations.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: PortFast على رابط محوّل",
            en: "Warning: PortFast on a switch link",
          },
          body: {
            ar: "تمرير فوري نحو محوّل آخر قد يفتح حلقة لحظية؛ PortFast للطرفي فقط مع BPDU Guard.",
            en: "Immediate forwarding toward another switch can open a momentary loop; PortFast for edge only, with BPDU Guard.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جذر صدفة في محوّل وصول",
          en: "Mistake: accidental root on an access switch",
        },
        body: {
          ar: "مسارات ملتوية وبطء غامض؛ اضبط أولوية التوزيع.",
          en: "Twisted paths and mystery slowness; set distribution priority.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا PortFast للأجهزة الطرفية",
          en: "Mistake: no PortFast on end devices",
        },
        body: {
          ar: "تأخر إقلاع وDHCP وحلول وهمية لمشكلة STP.",
          en: "Boot/DHCP delays and phantom fixes for an STP problem.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: تعطيل STP «لحل» حلقة",
          en: "Mistake: disabling STP to 'fix' a loop",
        },
        body: {
          ar: "العاصفة تعود أعنف؛ أصلح الطوبولوجيا.",
          en: "The storm returns worse; fix the topology.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: انتخب الجذر", en: "Exercise: elect the root" },
        prompt: {
          ar: "ثلاثة محوّلات: A أولوية 32768 وMAC ‏...01، وB أولوية 4096 وMAC ‏...FF، وC أولوية 4096 وMAC ‏...0A. من الجذر ولماذا؟ وما أثر رفع أولوية A عدديًا؟",
          en: "Three switches: A priority 32768 MAC ...01, B priority 4096 MAC ...FF, C priority 4096 MAC ...0A. Who is root and why? Effect of raising A's priority number?",
        },
        requirements: {
          ar: ["قارن أولوية ثم MAC.", "اذكر اتجاه الأولوية الأفضل."],
          en: [
            "Compare priority then MAC.",
            "State which priority direction wins.",
          ],
        },
        hint: {
          ar: "الأقل أولوية يفوز وMAC كسر تعادل فقط.",
          en: "Lowest priority wins; MAC only breaks ties.",
        },
        solution: {
          language: "text",
          code: "B and C tie at 4096 (beat A's 32768); C wins on lower MAC (...0A < ...FF). Root = C.\nRaising A's number makes it even less likely root; lower number = stronger.",
          explanation: {
            ar: "الأولوية أولًا وMAC عند التعادل فقط.",
            en: "Priority first, MAC only on ties.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احمِ منافذ مكتب",
          en: "Exercise: protect office ports",
        },
        prompt: {
          ar: "مستخدم وصل محوّلًا مكتبيًا صغيرًا بمنفذ حائط فحدثت حلقة. اكتب حماية المنافذ الطرفية التي كانت ستمنع أو تحد الضرر، وسلوك كل حماية عند المخالفة.",
          en: "A user plugged a small desk switch into a wall port causing a loop. Write edge protections that would prevent/limit damage and each one's violation behavior.",
        },
        requirements: {
          ar: ["PortFast مع BPDU Guard معًا.", "حالة المنفذ بعد المخالفة."],
          en: [
            "PortFast with BPDU Guard together.",
            "Port state after violation.",
          ],
        },
        hint: {
          ar: "BPDU واردة لمنفذ طرفي تعني محوّلًا غريبًا.",
          en: "Inbound BPDU on an edge port means a rogue switch.",
        },
        solution: {
          language: "text",
          code: "interface range gigabitEthernet0/1-12\n spanning-tree portfast\n spanning-tree bpduguard enable\n! Rogue switch BPDU -> port err-disabled, loop prevented; recover manually after removal",
          explanation: {
            ar: "حماية تغلق المنفذ المخالف قبل اكتمال الحلقة.",
            en: "Protection shuts the violating port before the loop completes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "STP يحجب الزائد ويبقيه احتياطًا ضد الحلقات.",
      "الجذر أقل أولوية ثم أقل MAC وقرار تصميم.",
      "RSTP ثوانٍ وSTP كلاسيكي عشرات الثواني.",
      "PortFast طرفي فقط مع BPDU Guard دائمًا.",
      "تغيرات طوبولوجيا متكررة بصمة رابط يهتز.",
    ],
    takeawaysEn: [
      "STP blocks redundancy, keeping it as loop-safe standby.",
      "Root is lowest priority then MAC—a design decision.",
      "RSTP seconds; classic STP tens of seconds.",
      "PortFast edge-only, always with BPDU Guard.",
      "Frequent topology changes fingerprint a flapping link.",
    ],
    glossary: [
      {
        term: "Root Bridge",
        definition: {
          ar: "جسر الجذر مرجع الشجرة المنطقية.",
          en: "Root bridge anchoring the logical tree.",
        },
      },
      {
        term: "BPDU",
        definition: {
          ar: "رسالة STP لانتخاب الجذر والأدوار.",
          en: "STP message electing root and roles.",
        },
      },
      {
        term: "Broadcast Storm",
        definition: {
          ar: "عاصفة بث من حلقة تبديل بلا حجب.",
          en: "Broadcast storm from an unblocked loop.",
        },
      },
      {
        term: "PortFast",
        definition: {
          ar: "تمرير فوري لمنفذ جهاز طرفي.",
          en: "Immediate forwarding for end-device ports.",
        },
      },
      {
        term: "RSTP",
        definition: {
          ar: "STP سريع 802.1w بتقارب ثوانٍ.",
          en: "Rapid STP 802.1w converging in seconds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA Rapid PVST+ root design\nspanning-tree mode rapid-pvst\nspanning-tree vlan 10,20 priority 4096\nspanning-tree vlan 30,40 priority 8192\nshow spanning-tree vlan 10",
    quiz: [
      {
        questionAr: "يفوز بالجذر المحوّل ذو:",
        questionEn: "Root is won by the switch with:",
        optionsAr: [
          "أقل معرف جسر: أولوية ثم MAC",
          "أعلى أولوية عددية",
          "أكثر منافذ",
          "أحدث IOS",
        ],
        optionsEn: [
          "Lowest bridge ID: priority then MAC",
          "Highest numeric priority",
          "Most ports",
          "Newest IOS",
        ],
        answer: 0,
        explanationAr: "الأقل معرفًا يفوز والأولوية قبل MAC.",
        explanationEn: "Lowest ID wins; priority before MAC.",
      },
      {
        questionAr: "منفذ حاسوب بلا PortFast يعاني غالبًا:",
        questionEn: "A PC port without PortFast often suffers:",
        optionsAr: [
          "سرعة زائدة",
          "تأخر تمرير عند الإقلاع قد يفشل DHCP",
          "VLAN خاطئة حتمًا",
          "ازدواج نصف",
        ],
        optionsEn: [
          "Excess speed",
          "Forwarding delay at boot possibly failing DHCP",
          "Certainly wrong VLAN",
          "Half duplex",
        ],
        answer: 1,
        explanationAr: "انتظار حالات STP يؤخر أول حركة.",
        explanationEn: "STP state waits delay first traffic.",
      },
      {
        questionAr: "BPDU Guard عند وصول BPDU لمنفذ طرفي:",
        questionEn: "BPDU Guard on BPDU arriving at an edge port:",
        optionsAr: [
          "يتجاهلها",
          "يجعله جذعًا",
          "يغلق المنفذ err-disabled",
          "يرفع الأولوية",
        ],
        optionsEn: [
          "Ignores it",
          "Makes it a trunk",
          "Shuts port err-disabled",
          "Raises priority",
        ],
        answer: 2,
        explanationAr: "حماية من محوّل غريب وحلقة.",
        explanationEn: "Protection against rogue switch and loop.",
      },
      {
        questionAr: "تقارب RSTP مقابل STP الكلاسيكي:",
        questionEn: "RSTP convergence versus classic STP:",
        optionsAr: [
          "أبطأ",
          "متساويان",
          "RSTP بلا حالات",
          "ثوانٍ مقابل حتى 50 ثانية",
        ],
        optionsEn: [
          "Slower",
          "Equal",
          "RSTP has no states",
          "Seconds versus up to 50 seconds",
        ],
        answer: 3,
        explanationAr: "مصافحات ومنافذ بديلة جاهزة تسرّع RSTP.",
        explanationEn: "Handshakes and ready alternates speed RSTP.",
      },
    ],
  },
  {
    slug: "wireless-architectures-wlan",
    titleAr:
      "المعماريات اللاسلكية (Wireless Architectures) وشبكات WLAN: نقاط وصول ووحدة تحكم وقنوات",
    titleEn:
      "Wireless architectures and WLANs: access points, controllers, and channels",
    summaryAr:
      "لاسلكي مؤسسي منظم: مبادئ RF ونطاقات 2.4 و5 و6GHz وقنوات غير متداخلة، نقطة وصول مستقلة وخفيفة، معمارية وحدة تحكم WLC وCAPWAP، إنشاء WLAN بـSSID وربطها بـVLAN، وتجوال وخلايا وتغطية، ومبادئ افتراضية وخدمات سحابية مصاحبة.",
    summaryEn:
      "Organized enterprise wireless: RF principles and 2.4/5/6GHz bands with non-overlapping channels, autonomous versus lightweight APs, WLC architecture and CAPWAP, creating a WLAN with SSID bound to a VLAN, roaming, cells and coverage, plus accompanying virtualization and cloud principles.",
    duration: "80 دقيقة",
    source:
      "https://www.cisco.com/c/en/us/training-events/training-certifications/exams/current-list/ccna-200-301.html",
    prerequisitesAr: ["دروس VLANs والجذوع وPoE السابقة."],
    prerequisitesEn: ["Previous VLANs, trunking, PoE lessons."],
    objectivesAr: [
      "مقارنة نطاقات التردد والقنوات غير المتداخلة.",
      "التمييز بين AP مستقلة وخفيفة ووحدة تحكم.",
      "شرح CAPWAP وأنفاق البيانات والتحكم.",
      "ربط SSID بـVLAN وسياسة أمن مناسبة.",
      "تخطيط خلايا وتغطية وتجوال بلا فجوات.",
    ],
    objectivesEn: [
      "Compare bands and non-overlapping channels.",
      "Distinguish autonomous/lightweight APs and controllers.",
      "Explain CAPWAP data/control tunnels.",
      "Bind SSID to VLAN with suitable security policy.",
      "Plan cells, coverage, and gapless roaming.",
    ],
    explanationAr: [
      "نطاقات Wi-Fi: ‏2.4GHz مدى أطول وقنوات غير متداخلة ثلاث فقط (1 و6 و11) وازدحام شديد، و5GHz قنوات كثيرة وسرعة أعلى ومدى أقصر، و6GHz ‏(Wi-Fi 6E/7) طيف نظيف واسع للأجهزة الحديثة. عرض القناة الأوسع سرعة أعلى وتداخل أكثر؛ في بيئة مزدحمة قناة أضيق مستقرة تتفوق على واسعة مختنقة.",
      "نقطة وصول مستقلة (Autonomous AP) تدير نفسها وتناسب موقعًا صغيرًا، وخفيفة (Lightweight AP) بلا تهيئة محلية تقريبًا تعتمد وحدة تحكم لاسلكية (WLC) تهيئها وتراقبها وتدير تجوالها وقنواتها وقدرتها مركزيًا. بروتوكول CAPWAP يبني نفق تحكم ونفق بيانات بين النقطة والوحدة، وقد تنهي البيانات محليًا (FlexConnect) في الفروع.",
      "شبكة WLAN تُعرّف باسم SSID وتربط بـVLAN وسياسة أمن: موظفون على VLAN 60 بمصادقة مؤسسية، وضيوف على VLAN معزولة إنترنت فقط، وأجهزة IoT على VLAN مقيدة. اسم SSID واحد عبر المبنى كله مع تجوال سلس بين الخلايا المتداخلة جزئيًا هو تجربة المستخدم الصحيحة، لا SSID لكل غرفة.",
      "قوة إشارة مفرطة من نقاط كثيرة تخلق تداخلًا ذاتيًا؛ التصميم خلايا مدروسة بقدرة مضبوطة وقنوات مخططة ومسح موقع (Site Survey) قبل وبعد. العميل يقرر التجوال غالبًا، والشبكة تساعده بإرشادات 802.11k/v/r لتجوال سريع آمن.",
    ],
    explanationEn: [
      "Wi-Fi bands: 2.4GHz longer range, only three non-overlapping channels (1, 6, 11), heavy congestion; 5GHz many channels, higher speed, shorter range; 6GHz (Wi-Fi 6E/7) wide clean spectrum for modern devices. Wider channels mean more speed and more interference; in dense environments a narrower stable channel beats a wide choked one.",
      "An autonomous AP manages itself, fitting small sites; a lightweight AP with almost no local config depends on a wireless LAN controller (WLC) configuring, monitoring, and centrally managing roaming, channels, and power. CAPWAP builds control and data tunnels between AP and controller; data may break out locally (FlexConnect) at branches.",
      "A WLAN is defined by SSID bound to a VLAN and security policy: staff on VLAN 60 with enterprise authentication, guests on an internet-only isolated VLAN, IoT on a restricted VLAN. One SSID building-wide with smooth roaming across partially overlapping cells is the correct user experience, not an SSID per room.",
      "Excess signal from too many APs creates self-interference; design means planned cells, tuned power, planned channels, and site surveys before and after. Clients mostly decide roaming; the network assists with 802.11k/v/r for fast secure roaming.",
    ],
    sections: [
      {
        title: { ar: "WLAN الشركة على WLC", en: "Company WLAN on the WLC" },
        paragraphs: {
          ar: [
            "ننشئ على وحدة التحكم WLAN موظفين Sanad-Staff مرتبطة بواجهة VLAN 60 وأمن WPA3 مؤسسي، وWLAN ضيوف Sanad-Guest على VLAN 70 معزولة ببوابة أسيرة (Captive Portal) وحد سرعة. نقاط الوصول الخفيفة تنضم للوحدة بـCAPWAP وتأخذ التهيئة والقنوات تلقائيًا بإدارة موارد راديوية RRM.",
            "منفذ محوّل نقطة الوصول جذع يحمل VLANs الإدارة وWLANs عند الإنهاء المحلي، أو وصول VLAN إدارة فقط عند نفق CAPWAP الكامل للوحدة؛ اعرف نمطك قبل تهيئة المنفذ.",
          ],
          en: [
            "On the controller we create staff WLAN Sanad-Staff bound to VLAN 60 interface with WPA3-Enterprise, and guest WLAN Sanad-Guest on isolated VLAN 70 with captive portal and rate limit. Lightweight APs join via CAPWAP and receive config/channels automatically via radio resource management (RRM).",
            "An AP switch port is a trunk carrying management and WLAN VLANs under local breakout, or access management-VLAN only under full CAPWAP tunneling to the controller; know your mode before configuring the port.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "WLC WLAN plan:\nSSID Sanad-Staff  -> VLAN 60  WPA3-Enterprise (802.1X)  staff only\nSSID Sanad-Guest  -> VLAN 70  WPA2/WPA3 PSK + captive portal, internet-only\nSSID Sanad-IoT    -> VLAN 80  WPA3-SAE, restricted ACL\nAPs: lightweight, CAPWAP to WLC, PoE 802.3at, RRM channels/power",
          expectedOutput: "Sanad-Staff ← VLAN 60 بـWPA3-Enterprise\nSanad-Guest ← VLAN 70 إنترنت فقط\nSanad-IoT ← VLAN 80 بـACL مقيدة\nنقاط الوصول مرتبطة بالـWLC عبر CAPWAP",
          explanation: {
            ar: "خطة WLANs بفصل VLAN وأمن لكل جمهور.",
            en: "WLAN plan with VLAN/security separation per audience.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي نطاق لأي جهاز؟",
            en: "Decision: which band for which device?",
          },
          headers: {
            ar: ["الجهاز/الحالة", "النطاق", "لماذا"],
            en: ["Device/case", "Band", "Why"],
          },
          rows: [
            {
              cellsAr: ["لابتوب حديث مكتب", "5 أو 6GHz", "سرعة وقنوات نظيفة"],
              cellsEn: [
                "Modern office laptop",
                "5 or 6GHz",
                "Speed and clean channels",
              ],
            },
            {
              cellsAr: ["حساس IoT بعيد", "2.4GHz", "مدى أطول واختراق جدران"],
              cellsEn: [
                "Distant IoT sensor",
                "2.4GHz",
                "Longer range, wall penetration",
              ],
            },
            {
              cellsAr: ["بيئة مزدحمة شقق", "5GHz قناة ضيقة", "تجنب ازدحام 2.4"],
              cellsEn: [
                "Dense apartment block",
                "5GHz narrow channel",
                "Avoid 2.4 congestion",
              ],
            },
            {
              cellsAr: ["هاتف صوت متنقل", "5GHz خلايا مدروسة", "تجوال وسعة"],
              cellsEn: [
                "Roaming voice handset",
                "5GHz planned cells",
                "Roaming and capacity",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: SSID واحد وتجوال سلس",
            en: "Tip: one SSID, smooth roaming",
          },
          body: {
            ar: "أسماء شبكات لكل غرفة تجربة مكسورة؛ خلايا متداخلة باسم واحد.",
            en: "Per-room SSIDs are a broken experience; overlapping cells under one name.",
          },
        },
      },
      {
        title: {
          ar: "قنوات وتغطية بلا تداخل ذاتي",
          en: "Channels and coverage without self-interference",
        },
        paragraphs: {
          ar: [
            "في 2.4GHz التزم 1 و6 و11 فقط ولا قنوات وسيطة تتداخل جزئيًا مع جارتين. في 5GHz خطط قنوات غير متداخلة مع حذر قنوات DFS الرادارية التي قد تُخلى عند رصد رادار. قدرة إرسال قصوى ليست هدفًا؛ خلية أصغر نظيفة خير من صراخ يغطي المبنى ويخنق الجيران.",
            "مسح موقع يقيس إشارة وضوضاء وتداخلًا قبل التركيب وبعده، ويثبت تغطية -67dBm تقريبًا للصوت والبيانات الحساسة. بلا مسح، التغطية تخمين والشكاوى حتمية.",
          ],
          en: [
            "In 2.4GHz stick to 1, 6, 11 only—no in-between channels partially overlapping two neighbors. In 5GHz plan non-overlapping channels, minding DFS radar channels that must vacate on radar detection. Maximum transmit power is not the goal; a smaller clean cell beats shouting across the building choking neighbors.",
            "A site survey measures signal, noise, and interference before and after installation, validating roughly -67dBm coverage for voice and sensitive data. Without a survey, coverage is guessing and complaints are certain.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "2.4GHz plan: AP-1 ch1, AP-2 ch6, AP-3 ch11, AP-4 ch1 (spaced)\n5GHz plan:   non-overlapping channels, 40MHz office / 20MHz dense\nTarget: -67 dBm cell edge for voice, overlap 10-15% for roaming",
          expectedOutput: "2.4GHz: قنوات 1 و6 و11 فقط بلا تداخل\n5GHz: قنوات غير متداخلة، 40MHz مكتب و20MHz كثيف\nحافة الخلية -67 dBm وتداخل تجوال 10–15%",
          explanation: {
            ar: "خطة قنوات وتغطية متحفظة مستقرة.",
            en: "Conservative stable channel/coverage plan.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قنوات وسيطة في 2.4",
            en: "Warning: in-between 2.4 channels",
          },
          body: {
            ar: "قناة 3 تتداخل مع 1 و6 معًا فتضر ولا تنفع؛ التزم 1/6/11.",
            en: "Channel 3 overlaps both 1 and 6, harming without helping; stick to 1/6/11.",
          },
        },
      },
      {
        title: {
          ar: "افتراضية وسحابة باختصار امتحاني",
          en: "Virtualization and cloud, exam-brief",
        },
        paragraphs: {
          ar: [
            "الافتراضية (Virtualization) تشغيل أنظمة ضيفة كثيرة على عتاد واحد بمشرف Hypervisor، والمحوّل الافتراضي vSwitch يربطها بشبكة فيزيائية عبر VLANs وجذوع كالمعتاد. مهندس الشبكة يهيئ جذع الخادم المضيف بـVLANs الضيوف ويوثقها.",
            "خدمات سحابية بنماذج IaaS بنية وPaaS منصة وSaaS برنامج جاهز، وربط موقع الشركة بها VPN أو خط خاص. موضع مهندس CCNA: الربط الآمن والعنونة والتوجيه نحو السحابة لا إدارة منصتها بعمق.",
          ],
          en: [
            "Virtualization runs many guest systems on one hardware via a hypervisor; a virtual switch connects them to the physical network through VLANs/trunks as usual. The network engineer configures the host trunk with guest VLANs and documents them.",
            "Cloud models: IaaS infrastructure, PaaS platform, SaaS ready software; company sites connect via VPN or private line. The CCNA engineer's place: secure connectivity, addressing, and routing toward cloud—not deep platform administration.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Host server trunk -> vSwitch -> VM1 (VLAN30) VM2 (VLAN40) VM3 (VLAN60)\nCloud: IaaS (VMs) | PaaS (platform) | SaaS (apps)  <- VPN/private link",
          expectedOutput: "VM1 في VLAN30 وVM2 في VLAN40 وVM3 في VLAN60\nعبر vSwitch واحد وجذع للخادم المضيف",
          explanation: {
            ar: "افتراضية وسحابة من زاوية مهندس الشبكة.",
            en: "Virtualization and cloud from the network engineer's angle.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: WLAN أمنها في الوحدة الخامسة",
            en: "Note: WLAN security deepens in unit five",
          },
          body: {
            ar: "WPA2/WPA3 و802.1X تفصيلًا في درس الأمن اللاسلكي لاحقًا.",
            en: "WPA2/WPA3 and 802.1X detail comes in the later wireless-security lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ: SSID لكل غرفة", en: "Mistake: SSID per room" },
        body: {
          ar: "تجوال مكسور وتجربة سيئة؛ اسم واحد وخلايا متداخلة.",
          en: "Broken roaming and poor experience; one name, overlapping cells.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قدرة قصوى لكل نقطة",
          en: "Mistake: maximum power on every AP",
        },
        body: {
          ar: "تداخل ذاتي وخلايا عملاقة مختنقة.",
          en: "Self-interference and giant choked cells.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خطأ: ضيوف على VLAN الموظفين",
          en: "Mistake: guests on the staff VLAN",
        },
        body: {
          ar: "عزل ضيوف إنترنت فقط قاعدة لا استثناء.",
          en: "Internet-only guest isolation is a rule, not an exception.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطط WLAN مكتب",
          en: "Exercise: plan office WLANs",
        },
        prompt: {
          ar: "مكتب بطابقين و60 موظفًا وضيوف وأجهزة IoT. صمم SSIDs وVLANs وأمنًا ونوع نقاط وصول ووحدة تحكم أو بدونها مع تعليل.",
          en: "Two-floor office, 60 staff, guests, IoT devices. Design SSIDs, VLANs, security, AP type, controller or not, with reasoning.",
        },
        requirements: {
          ar: ["عزل ضيوف وIoT عن الموظفين.", "نطاق وقنوات مبدئية."],
          en: [
            "Isolate guests/IoT from staff.",
            "Initial band/channel approach.",
          ],
        },
        hint: {
          ar: "60 موظفًا وطابقان يبرران WLC ونقاطًا خفيفة.",
          en: "60 staff and two floors justify a WLC with lightweight APs.",
        },
        solution: {
          language: "text",
          code: "Lightweight APs + WLC (CAPWAP), PoE at, RRM.\nSanad-Staff VLAN60 WPA3-Enterprise | Sanad-Guest VLAN70 portal internet-only\nSanad-IoT VLAN80 WPA3-SAE restricted. 5GHz primary, 2.4 ch 1/6/11 for IoT.",
          explanation: {
            ar: "تصميم مفصول الجمهور مركزي الإدارة.",
            en: "Audience-separated, centrally managed design.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص لاسلكيًا بطيئًا",
          en: "Exercise: diagnose slow wireless",
        },
        prompt: {
          ar: "مكتب لاسلكيه بطيء مساءً فقط، نقاط على قنوات 2 و5 و8 في 2.4GHz بقدرة قصوى. حدد خطأين وإصلاحهما.",
          en: "Office wireless is slow only in evenings; APs on 2.4GHz channels 2, 5, 8 at maximum power. Identify two faults and fixes.",
        },
        requirements: {
          ar: ["اذكر قاعدة القنوات غير المتداخلة.", "اذكر أثر القدرة القصوى."],
          en: [
            "State the non-overlapping channel rule.",
            "State max-power effect.",
          ],
        },
        hint: { ar: "1 و6 و11 فقط في 2.4GHz.", en: "Only 1, 6, 11 in 2.4GHz." },
        solution: {
          language: "text",
          code: "Faults: overlapping in-between channels (2/5/8) + max power self-interference; evening neighbor load worsens 2.4.\nFix: channels 1/6/11 or move clients to 5GHz, tune power/cell size, survey.",
          explanation: {
            ar: "تداخل قنوات وقدرة مفرطة وازدحام نطاق.",
            en: "Channel overlap, excess power, band congestion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "2.4 مدى وقنوات 1/6/11 و5/6 سرعة وسعة.",
      "خفيفة + WLC إدارة مركزية عبر CAPWAP.",
      "SSID يربط بـVLAN وسياسة جمهور.",
      "خلايا مدروسة وقدرة مضبوطة ومسح موقع.",
      "ضيوف معزولون إنترنت فقط دائمًا.",
    ],
    takeawaysEn: [
      "2.4 range with 1/6/11; 5/6 speed and capacity.",
      "Lightweight plus WLC is central CAPWAP management.",
      "SSID binds to VLAN and audience policy.",
      "Planned cells, tuned power, site survey.",
      "Guests always isolated internet-only.",
    ],
    glossary: [
      {
        term: "WLC",
        definition: {
          ar: "وحدة تحكم لاسلكية تدير نقاط وصول خفيفة.",
          en: "Wireless controller managing lightweight APs.",
        },
      },
      {
        term: "CAPWAP",
        definition: {
          ar: "نفق تحكم وبيانات بين نقطة ووحدة تحكم.",
          en: "Control/data tunnels between AP and controller.",
        },
      },
      {
        term: "SSID",
        definition: {
          ar: "اسم شبكة WLAN يراه المستخدم.",
          en: "WLAN name users see.",
        },
      },
      {
        term: "Roaming",
        definition: {
          ar: "تجوال عميل بين خلايا بلا انقطاع محسوس.",
          en: "Client roaming between cells seamlessly.",
        },
      },
      {
        term: "Site Survey",
        definition: {
          ar: "مسح موقع لقياس تغطية وتداخل لاسلكي.",
          en: "Survey measuring wireless coverage/interference.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Sanad Academy — CCNA WLAN plan\n! SSID Sanad-Staff -> VLAN 60 WPA3-Enterprise\n! SSID Sanad-Guest -> VLAN 70 internet-only portal\n! Lightweight APs + WLC via CAPWAP, PoE 802.3at\nshow interfaces trunk",
    quiz: [
      {
        questionAr: "قنوات 2.4GHz غير المتداخلة هي:",
        questionEn: "Non-overlapping 2.4GHz channels are:",
        optionsAr: ["1 و2 و3", "1 و6 و11", "2 و5 و8", "كل القنوات"],
        optionsEn: ["1, 2, 3", "1, 6, 11", "2, 5, 8", "All channels"],
        answer: 1,
        explanationAr: "ثلاث قنوات نظيفة فقط في 2.4.",
        explanationEn: "Only three clean channels in 2.4.",
      },
      {
        questionAr: "نقطة وصول خفيفة تعتمد على:",
        questionEn: "A lightweight AP depends on:",
        optionsAr: [
          "تهيئة محلية كاملة",
          "DHCP فقط",
          "وحدة تحكم WLC عبر CAPWAP",
          "لا شيء",
        ],
        optionsEn: [
          "Full local config",
          "DHCP only",
          "WLC via CAPWAP",
          "Nothing",
        ],
        answer: 2,
        explanationAr: "إدارة مركزية من وحدة التحكم.",
        explanationEn: "Central management from the controller.",
      },
      {
        questionAr: "WLAN ضيوف صحيحة التصميم:",
        questionEn: "Correctly designed guest WLAN:",
        optionsAr: [
          "على VLAN الموظفين",
          "بلا أمن إطلاقًا",
          "مخفية SSID فقط",
          "VLAN معزولة إنترنت فقط",
        ],
        optionsEn: [
          "On staff VLAN",
          "No security at all",
          "Hidden SSID only",
          "Isolated internet-only VLAN",
        ],
        answer: 3,
        explanationAr: "عزل ضيوف قاعدة أمنية.",
        explanationEn: "Guest isolation is a security rule.",
      },
      {
        questionAr: "قدرة إرسال قصوى لكل النقاط تسبب غالبًا:",
        questionEn: "Maximum transmit power on all APs usually causes:",
        optionsAr: [
          "تداخلًا ذاتيًا وخلايا مختنقة",
          "تغطية مثالية",
          "تجوالًا أسرع حتمًا",
          "أمنًا أعلى",
        ],
        optionsEn: [
          "Self-interference and choked cells",
          "Perfect coverage",
          "Certainly faster roaming",
          "Higher security",
        ],
        answer: 0,
        explanationAr: "خلايا مدروسة أهدأ تتفوق على صراخ جماعي.",
        explanationEn: "Planned calmer cells beat collective shouting.",
      },
    ],
  },
];
