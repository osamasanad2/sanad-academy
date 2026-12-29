import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for key CCNP processes (STP, EtherChannel, OSPF, BGP, IPsec, QoS, DHCP snooping/DAI, troubleshooting), keyed by lesson slug. */
export const ccnpLessonInteractives: Record<string, LessonInteractive> = {
  "ccnp/ccnp-stp-rstp-mst": {
    title: {
      ar: "محاكاة: انتخاب جذر STP وحظر الحلقات (STP Root Election)",
      en: "Simulation: STP root election and loop blocking",
    },
    intro: {
      ar: "تتبّع كيف تختار المبدّلات جذرًا واحدًا وتحظر المنافذ الزائدة قبل أن تخنق العاصفة الشبكة.",
      en: "Follow switches electing one root and blocking redundant ports before a storm chokes the network.",
    },
    layout: "topology",
    nodes: [
      {
        id: "sw1",
        label: {
          ar: "مبدّل التوزيع 1 (Distribution 1)",
          en: "Distribution switch 1",
        },
        role: {
          ar: "الجذر المنتخب (Root Bridge)",
          en: "Elected root bridge",
        },
        detail: {
          ar: "أقل Bridge ID يفوز فيصبح الجذر؛ كل منافذه Designated تمرّر الحركة. صمّم الجذر عند التوزيع بمحاذاة بوابة FHRP النشطة.",
          en: "Lowest bridge ID wins and becomes root; all its ports are designated and forward. Design the root at distribution, aligned with the active FHRP gateway.",
        },
        examples: ["priority 4096", "show spanning-tree"],
        hue: 200,
        icon: "switch",
      },
      {
        id: "sw2",
        label: {
          ar: "مبدّل التوزيع 2 (Distribution 2)",
          en: "Distribution switch 2",
        },
        role: {
          ar: "الجذر الاحتياطي (Backup Root)",
          en: "Backup root",
        },
        detail: {
          ar: "ثاني أقل أولوية؛ منفذه نحو الجذر Root Port ومنافذه الأخرى Designated، جاهز ليصبح الجذر عند سقوط الأول.",
          en: "Second-lowest priority; its port toward the root is the root port, others designated, ready to become root if the first falls.",
        },
        examples: ["priority 8192"],
        hue: 175,
        icon: "switch",
      },
      {
        id: "acc",
        label: {
          ar: "مبدّل وصول (Access Switch)",
          en: "Access switch",
        },
        role: {
          ar: "منفذ محظور يكسر الحلقة (Blocked Port)",
          en: "Blocked port breaks the loop",
        },
        detail: {
          ar: "للوصول طريقان للتوزيع؛ STP يمرّر واحدًا ويحظر الآخر (Alternate) فلا تدور الإطارات للأبد. عند سقوط الطريق العامل يفتح المحظور خلال ثوانٍ مع RSTP.",
          en: "Access has two paths to distribution; STP forwards one and blocks the other (alternate) so frames never loop forever. If the working path falls, RSTP opens the blocked one in seconds.",
        },
        examples: ["RSTP", "BPDU Guard"],
        hue: 150,
        icon: "switch",
      },
      {
        id: "user",
        label: {
          ar: "مستخدم (User)",
          en: "User",
        },
        role: {
          ar: "حركة مستقرة بلا عاصفة (Stable Traffic)",
          en: "Stable traffic, no storm",
        },
        detail: {
          ar: "يرى المستخدم شبكة هادئة؛ الحلقة الفيزيائية موجودة للتكرار لكنها منطقيًا مكسورة حتى الحاجة.",
          en: "The user sees a quiet network; the physical loop exists for redundancy but is logically broken until needed.",
        },
        examples: ["ping stable"],
        hue: 125,
        icon: "pc",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الجذر المنتخب (Root Bridge)",
          en: "1 · Elected root bridge",
        },
        body: {
          ar: "أقل Bridge ID يفوز فيصبح الجذر؛ كل منافذه Designated تمرّر الحركة. صمّم الجذر عند التوزيع بمحاذاة بوابة FHRP النشطة.",
          en: "Lowest bridge ID wins and becomes root; all its ports are designated and forward. Design the root at distribution, aligned with the active FHRP gateway.",
        },
        nodeIndex: 0,
        payload: "priority 4096",
      },
      {
        title: {
          ar: "2 · الجذر الاحتياطي (Backup Root)",
          en: "2 · Backup root",
        },
        body: {
          ar: "ثاني أقل أولوية؛ منفذه نحو الجذر Root Port ومنافذه الأخرى Designated، جاهز ليصبح الجذر عند سقوط الأول.",
          en: "Second-lowest priority; its port toward the root is the root port, others designated, ready to become root if the first falls.",
        },
        nodeIndex: 1,
        payload: "priority 8192",
      },
      {
        title: {
          ar: "3 · منفذ محظور يكسر الحلقة (Blocked Port)",
          en: "3 · Blocked port breaks the loop",
        },
        body: {
          ar: "للوصول طريقان للتوزيع؛ STP يمرّر واحدًا ويحظر الآخر (Alternate) فلا تدور الإطارات للأبد. عند سقوط الطريق العامل يفتح المحظور خلال ثوانٍ مع RSTP.",
          en: "Access has two paths to distribution; STP forwards one and blocks the other (alternate) so frames never loop forever. If the working path falls, RSTP opens the blocked one in seconds.",
        },
        nodeIndex: 2,
        payload: "RSTP",
      },
      {
        title: {
          ar: "4 · حركة مستقرة بلا عاصفة (Stable Traffic)",
          en: "4 · Stable traffic, no storm",
        },
        body: {
          ar: "يرى المستخدم شبكة هادئة؛ الحلقة الفيزيائية موجودة للتكرار لكنها منطقيًا مكسورة حتى الحاجة.",
          en: "The user sees a quiet network; the physical loop exists for redundancy but is logically broken until needed.",
        },
        nodeIndex: 3,
        payload: "ping stable",
      },
    ],
  },
  "ccnp/ccnp-etherchannel-lacp": {
    title: {
      ar: "محاكاة: تجميع الروابط بـLACP (EtherChannel LACP)",
      en: "Simulation: link aggregation with LACP",
    },
    intro: {
      ar: "رابطان فيزيائيان يصبحان رابطًا منطقيًا واحدًا بسعة مضاعفة وتحمّل سقوط.",
      en: "Two physical links become one logical link with doubled capacity and failure tolerance.",
    },
    layout: "topology",
    nodes: [
      {
        id: "a",
        label: {
          ar: "مبدّل A (Switch A)",
          en: "Switch A",
        },
        role: {
          ar: "يتفاوض LACP نشطًا (Active)",
          en: "Negotiates LACP active",
        },
        detail: {
          ar: "يرسل LACPDU كل ثانية معلنًا أولوية نظامه ومنافذه؛ لا تجميع إلا باتفاق الطرفين على السرعة وVLANs والازدواج.",
          en: "Sends LACPDUs every second announcing system and port priorities; no bundle unless both sides agree on speed, VLANs, and duplex.",
        },
        examples: ["channel-group 1 mode active"],
        hue: 200,
        icon: "switch",
      },
      {
        id: "bundle",
        label: {
          ar: "الحزمة المنطقية (Port-Channel)",
          en: "Logical bundle (Port-Channel)",
        },
        role: {
          ar: "توزيع بالتجزئة (Hashing)",
          en: "Hash-based distribution",
        },
        detail: {
          ar: "تُوزّع التدفقات بتجزئة MAC/IP فلا يتكسر تدفق واحد على رابطين؛ السعة الكلية مجموع الرابطين لتدفقات كثيرة.",
          en: "Flows are hashed by MAC/IP so one flow never splits across links; total capacity sums both links across many flows.",
        },
        examples: ["Po1", "src-dst-ip"],
        hue: 175,
        icon: "switch",
      },
      {
        id: "b",
        label: {
          ar: "مبدّل B (Switch B)",
          en: "Switch B",
        },
        role: {
          ar: "يقبل ويزامن (Sync)",
          en: "Accepts and synchronizes",
        },
        detail: {
          ar: "يرد بـLACPDU ويضع المنافذ في حالة تجميع؛ اختلاف إعداد واحد يبقي المنفذ خارج الحزمة معلّقًا (Suspended).",
          en: "Replies with LACPDUs and bundles the ports; one mismatched setting leaves a port suspended outside the bundle.",
        },
        examples: ["show etherchannel summary"],
        hue: 150,
        icon: "switch",
      },
      {
        id: "fail",
        label: {
          ar: "سقوط رابط (Link Failure)",
          en: "Link failure",
        },
        role: {
          ar: "استمرار بنصف السعة (Half Capacity)",
          en: "Continues at half capacity",
        },
        detail: {
          ar: "يسقط رابط فيعيد التجزئة توزيع تدفقاته على الباقي خلال أجزاء الثانية؛ لا انقطاع كامل ولا إعادة تقارب STP.",
          en: "A link falls and hashing redistributes its flows onto the survivor in fractions of a second; no full outage, no STP reconvergence.",
        },
        examples: ["capacity 50%"],
        hue: 125,
        icon: "router",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · يتفاوض LACP نشطًا (Active)",
          en: "1 · Negotiates LACP active",
        },
        body: {
          ar: "يرسل LACPDU كل ثانية معلنًا أولوية نظامه ومنافذه؛ لا تجميع إلا باتفاق الطرفين على السرعة وVLANs والازدواج.",
          en: "Sends LACPDUs every second announcing system and port priorities; no bundle unless both sides agree on speed, VLANs, and duplex.",
        },
        nodeIndex: 0,
        payload: "channel-group 1 mode active",
      },
      {
        title: {
          ar: "2 · توزيع بالتجزئة (Hashing)",
          en: "2 · Hash-based distribution",
        },
        body: {
          ar: "تُوزّع التدفقات بتجزئة MAC/IP فلا يتكسر تدفق واحد على رابطين؛ السعة الكلية مجموع الرابطين لتدفقات كثيرة.",
          en: "Flows are hashed by MAC/IP so one flow never splits across links; total capacity sums both links across many flows.",
        },
        nodeIndex: 1,
        payload: "Po1",
      },
      {
        title: {
          ar: "3 · يقبل ويزامن (Sync)",
          en: "3 · Accepts and synchronizes",
        },
        body: {
          ar: "يرد بـLACPDU ويضع المنافذ في حالة تجميع؛ اختلاف إعداد واحد يبقي المنفذ خارج الحزمة معلّقًا (Suspended).",
          en: "Replies with LACPDUs and bundles the ports; one mismatched setting leaves a port suspended outside the bundle.",
        },
        nodeIndex: 2,
        payload: "show etherchannel summary",
      },
      {
        title: {
          ar: "4 · استمرار بنصف السعة (Half Capacity)",
          en: "4 · Continues at half capacity",
        },
        body: {
          ar: "يسقط رابط فيعيد التجزئة توزيع تدفقاته على الباقي خلال أجزاء الثانية؛ لا انقطاع كامل ولا إعادة تقارب STP.",
          en: "A link falls and hashing redistributes its flows onto the survivor in fractions of a second; no full outage, no STP reconvergence.",
        },
        nodeIndex: 3,
        payload: "capacity 50%",
      },
    ],
  },
  "ccnp/ccnp-ospf-multiarea": {
    title: {
      ar: "محاكاة: قيام تجاور OSPF خطوة خطوة (OSPF Adjacency)",
      en: "Simulation: OSPF adjacency forming step by step",
    },
    intro: {
      ar: "من حزمة Hello إلى قاعدة بيانات متزامنة ومسارات محسوبة.",
      en: "From a Hello packet to a synchronized database and computed routes.",
    },
    layout: "flow",
    nodes: [
      {
        id: "hello",
        label: {
          ar: "حزم Hello (Hello Packets)",
          en: "Hello packets",
        },
        role: {
          ar: "اكتشاف الجار (Neighbor Discovery)",
          en: "Neighbor discovery",
        },
        detail: {
          ar: "يعلن كل موجّه هويته ومنطقته ومؤقّتاته؛ اختلاف المنطقة أو المؤقّت أو المصادقة يوقف التجاور هنا.",
          en: "Each router announces identity, area, and timers; mismatched area, timers, or authentication stops adjacency here.",
        },
        examples: ["224.0.0.5", "Hello 10s"],
        hue: 200,
        icon: "router",
      },
      {
        id: "exstart",
        label: {
          ar: "ExStart وExchange",
          en: "ExStart and Exchange",
        },
        role: {
          ar: "تبادل ملخصات LSDB",
          en: "Exchanging LSDB summaries",
        },
        detail: {
          ar: "يتفق الجاران على من يقود التبادل ثم يرسلان ملخصات قاعدة حالة الرابط (Database Description).",
          en: "Neighbors agree who leads, then exchange database description summaries of their link-state databases.",
        },
        examples: ["DBD", "MTU check"],
        hue: 175,
        icon: "router",
      },
      {
        id: "loading",
        label: {
          ar: "التحميل Loading",
          en: "Loading",
        },
        role: {
          ar: "طلب الناقص LSR/LSU",
          en: "Requesting missing LSAs",
        },
        detail: {
          ar: "يطلب كل طرف الإعلانات الناقصة أو الأحدث ويستلمها بتحديثات LSU مع إقرار LSAck.",
          en: "Each side requests missing or newer advertisements and receives them in LSUs with LSAck acknowledgements.",
        },
        examples: ["LSR", "LSU", "LSAck"],
        hue: 150,
        icon: "router",
      },
      {
        id: "full",
        label: {
          ar: "FULL وحساب SPF",
          en: "FULL and SPF calculation",
        },
        role: {
          ar: "قاعدتان متطابقتان ومسارات جاهزة",
          en: "Identical databases, routes ready",
        },
        detail: {
          ar: "عند FULL تتطابق القاعدتان ويحسب SPF أقصر شجرة؛ أي تغيير لاحق يفيض LSA ويعيد الحساب.",
          en: "At FULL the databases match and SPF computes the shortest tree; later changes flood LSAs and recompute.",
        },
        examples: ["show ip ospf neighbor", "FULL/DR"],
        hue: 125,
        icon: "router",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · اكتشاف الجار (Neighbor Discovery)",
          en: "1 · Neighbor discovery",
        },
        body: {
          ar: "يعلن كل موجّه هويته ومنطقته ومؤقّتاته؛ اختلاف المنطقة أو المؤقّت أو المصادقة يوقف التجاور هنا.",
          en: "Each router announces identity, area, and timers; mismatched area, timers, or authentication stops adjacency here.",
        },
        nodeIndex: 0,
        payload: "224.0.0.5",
      },
      {
        title: {
          ar: "2 · تبادل ملخصات LSDB",
          en: "2 · Exchanging LSDB summaries",
        },
        body: {
          ar: "يتفق الجاران على من يقود التبادل ثم يرسلان ملخصات قاعدة حالة الرابط (Database Description).",
          en: "Neighbors agree who leads, then exchange database description summaries of their link-state databases.",
        },
        nodeIndex: 1,
        payload: "DBD",
      },
      {
        title: {
          ar: "3 · طلب الناقص LSR/LSU",
          en: "3 · Requesting missing LSAs",
        },
        body: {
          ar: "يطلب كل طرف الإعلانات الناقصة أو الأحدث ويستلمها بتحديثات LSU مع إقرار LSAck.",
          en: "Each side requests missing or newer advertisements and receives them in LSUs with LSAck acknowledgements.",
        },
        nodeIndex: 2,
        payload: "LSR",
      },
      {
        title: {
          ar: "4 · قاعدتان متطابقتان ومسارات جاهزة",
          en: "4 · Identical databases, routes ready",
        },
        body: {
          ar: "عند FULL تتطابق القاعدتان ويحسب SPF أقصر شجرة؛ أي تغيير لاحق يفيض LSA ويعيد الحساب.",
          en: "At FULL the databases match and SPF computes the shortest tree; later changes flood LSAs and recompute.",
        },
        nodeIndex: 3,
        payload: "show ip ospf neighbor",
      },
    ],
  },
  "ccnp/ccnp-bgp-fundamentals": {
    title: {
      ar: "محاكاة: اختيار أفضل مسار BGP (BGP Best Path)",
      en: "Simulation: BGP best-path selection",
    },
    intro: {
      ar: "مساران لنفس البادئة؛ سمات BGP تحسم الفائز بترتيب ثابت.",
      en: "Two paths for one prefix; BGP attributes decide the winner in a fixed order.",
    },
    layout: "flow",
    nodes: [
      {
        id: "paths",
        label: {
          ar: "مساران واردان (Two Paths)",
          en: "Two incoming paths",
        },
        role: {
          ar: "نفس البادئة من مزوّدين",
          en: "Same prefix from two providers",
        },
        detail: {
          ar: "يستلم موجّه الحافة 203.0.113.0/24 من مزوّد A ومزوّد B بسمات مختلفة؛ الاختيار سياسة لا سرعة فقط.",
          en: "The edge router receives 203.0.113.0/24 from provider A and B with different attributes; choice is policy, not just speed.",
        },
        examples: ["203.0.113.0/24"],
        hue: 200,
        icon: "router",
      },
      {
        id: "weight",
        label: {
          ar: "الوزن والتفضيل المحلي (Weight/Local Pref)",
          en: "Weight and local preference",
        },
        role: {
          ar: "قراراتك الداخلية أولًا",
          en: "Your internal decisions first",
        },
        detail: {
          ar: "Weight خاص بـCisco ومحلي، وLocal Pref ينتشر داخل AS؛ الأعلى يفوز ويعبّر عن سياسة الخروج المفضلة.",
          en: "Weight is Cisco-local; local preference spreads inside the AS; higher wins and expresses preferred exit policy.",
        },
        examples: ["Local Pref 200 > 100"],
        hue: 175,
        icon: "router",
      },
      {
        id: "aspath",
        label: {
          ar: "طول AS-Path والأصل (AS-Path/Origin)",
          en: "AS-path length and origin",
        },
        role: {
          ar: "الأقصر والأوثق",
          en: "Shorter and more authoritative",
        },
        detail: {
          ar: "عند التساوي يفوز AS-Path الأقصر ثم Origin الأفضل (i أفضل من e أفضل من ?)؛ MED يقارن عادة داخل نفس المزوّد.",
          en: "On ties, shorter AS-path wins, then better origin (i over e over ?); MED usually compares within the same provider.",
        },
        examples: ["AS-Path 3 < 5"],
        hue: 150,
        icon: "router",
      },
      {
        id: "best",
        label: {
          ar: "المسار الأفضل (Best Path)",
          en: "Best path",
        },
        role: {
          ar: "يُثبّت ويُعلن",
          en: "Installed and advertised",
        },
        detail: {
          ar: "الفائز يدخل جدول التوجيه ويُعلن للجيران؛ راقبه بـshow ip bgp ولاحظ علامة > للفائز.",
          en: "The winner enters the routing table and is advertised to neighbors; watch it with show ip bgp, marked by >.",
        },
        examples: ["show ip bgp", "> best"],
        hue: 125,
        icon: "router",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نفس البادئة من مزوّدين",
          en: "1 · Same prefix from two providers",
        },
        body: {
          ar: "يستلم موجّه الحافة 203.0.113.0/24 من مزوّد A ومزوّد B بسمات مختلفة؛ الاختيار سياسة لا سرعة فقط.",
          en: "The edge router receives 203.0.113.0/24 from provider A and B with different attributes; choice is policy, not just speed.",
        },
        nodeIndex: 0,
        payload: "203.0.113.0/24",
      },
      {
        title: {
          ar: "2 · قراراتك الداخلية أولًا",
          en: "2 · Your internal decisions first",
        },
        body: {
          ar: "Weight خاص بـCisco ومحلي، وLocal Pref ينتشر داخل AS؛ الأعلى يفوز ويعبّر عن سياسة الخروج المفضلة.",
          en: "Weight is Cisco-local; local preference spreads inside the AS; higher wins and expresses preferred exit policy.",
        },
        nodeIndex: 1,
        payload: "Local Pref 200 > 100",
      },
      {
        title: {
          ar: "3 · الأقصر والأوثق",
          en: "3 · Shorter and more authoritative",
        },
        body: {
          ar: "عند التساوي يفوز AS-Path الأقصر ثم Origin الأفضل (i أفضل من e أفضل من ?)؛ MED يقارن عادة داخل نفس المزوّد.",
          en: "On ties, shorter AS-path wins, then better origin (i over e over ?); MED usually compares within the same provider.",
        },
        nodeIndex: 2,
        payload: "AS-Path 3 < 5",
      },
      {
        title: {
          ar: "4 · يُثبّت ويُعلن",
          en: "4 · Installed and advertised",
        },
        body: {
          ar: "الفائز يدخل جدول التوجيه ويُعلن للجيران؛ راقبه بـshow ip bgp ولاحظ علامة > للفائز.",
          en: "The winner enters the routing table and is advertised to neighbors; watch it with show ip bgp, marked by >.",
        },
        nodeIndex: 3,
        payload: "show ip bgp",
      },
    ],
  },
  "ccnp/ccnp-gre-ipsec-dmvpn": {
    title: {
      ar: "محاكاة: نفق IPsec من فرع إلى مقر (IPsec VPN Tunnel)",
      en: "Simulation: IPsec tunnel from branch to HQ",
    },
    intro: {
      ar: "حزمة داخلية تُغلّف وتُشفّر وتعبر الإنترنت كأنها على رابط خاص.",
      en: "An inner packet is encapsulated and encrypted across the Internet as if on a private link.",
    },
    layout: "flow",
    nodes: [
      {
        id: "branch",
        label: {
          ar: "موجّه الفرع (Branch Router)",
          en: "Branch router",
        },
        role: {
          ar: "حزمة داخلية واضحة",
          en: "Clear inner packet",
        },
        detail: {
          ar: "يستلم حزمة من شبكة الفرع إلى المقر؛ سياسة التشفير تقرر أنها تستحق النفق.",
          en: "Receives a packet from the branch LAN to HQ; crypto policy decides it deserves the tunnel.",
        },
        examples: ["10.2.0.0/16 -> 10.1.0.0/16"],
        hue: 200,
        icon: "router",
      },
      {
        id: "ike",
        label: {
          ar: "تفاوض IKEv2",
          en: "IKEv2 negotiation",
        },
        role: {
          ar: "مصادقة واتفاق مفاتيح",
          en: "Authentication and key agreement",
        },
        detail: {
          ar: "يتحقق الطرفان بشهادات أو مفتاح مشترك ويتفقان على خوارزميات ومفاتيح جلسة دون إرسال المفتاح نفسه.",
          en: "Peers authenticate with certificates or a pre-shared key and agree algorithms and session keys without sending the key itself.",
        },
        examples: ["IKEv2", "AES-GCM"],
        hue: 175,
        icon: "router",
      },
      {
        id: "esp",
        label: {
          ar: "تغليف ESP",
          en: "ESP encapsulation",
        },
        role: {
          ar: "تشفير وسلامة (Encryption/Integrity)",
          en: "Encryption and integrity",
        },
        detail: {
          ar: "تُشفّر الحزمة الأصلية داخل ESP برقم تسلسلي ضد إعادة التشغيل؛ الإنترنت يرى فقط عنواني الموجّهين.",
          en: "The original packet is encrypted inside ESP with anti-replay sequence numbers; the Internet sees only the two router addresses.",
        },
        examples: ["ESP", "show crypto ipsec sa"],
        hue: 150,
        icon: "cloud",
      },
      {
        id: "hq",
        label: {
          ar: "موجّه المقر (HQ Router)",
          en: "HQ router",
        },
        role: {
          ar: "فك التشفير والتسليم",
          en: "Decrypt and deliver",
        },
        detail: {
          ar: "يتحقق من السلامة ويفك التشفير ويسلّم الحزمة لشبكة المقر كأن الفرع بجانبه.",
          en: "Verifies integrity, decrypts, and delivers to the HQ LAN as if the branch were next door.",
        },
        examples: ["decapsulated"],
        hue: 125,
        icon: "server",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حزمة داخلية واضحة",
          en: "1 · Clear inner packet",
        },
        body: {
          ar: "يستلم حزمة من شبكة الفرع إلى المقر؛ سياسة التشفير تقرر أنها تستحق النفق.",
          en: "Receives a packet from the branch LAN to HQ; crypto policy decides it deserves the tunnel.",
        },
        nodeIndex: 0,
        payload: "10.2.0.0/16 -> 10.1.0.0/16",
      },
      {
        title: {
          ar: "2 · مصادقة واتفاق مفاتيح",
          en: "2 · Authentication and key agreement",
        },
        body: {
          ar: "يتحقق الطرفان بشهادات أو مفتاح مشترك ويتفقان على خوارزميات ومفاتيح جلسة دون إرسال المفتاح نفسه.",
          en: "Peers authenticate with certificates or a pre-shared key and agree algorithms and session keys without sending the key itself.",
        },
        nodeIndex: 1,
        payload: "IKEv2",
      },
      {
        title: {
          ar: "3 · تشفير وسلامة (Encryption/Integrity)",
          en: "3 · Encryption and integrity",
        },
        body: {
          ar: "تُشفّر الحزمة الأصلية داخل ESP برقم تسلسلي ضد إعادة التشغيل؛ الإنترنت يرى فقط عنواني الموجّهين.",
          en: "The original packet is encrypted inside ESP with anti-replay sequence numbers; the Internet sees only the two router addresses.",
        },
        nodeIndex: 2,
        payload: "ESP",
      },
      {
        title: {
          ar: "4 · فك التشفير والتسليم",
          en: "4 · Decrypt and deliver",
        },
        body: {
          ar: "يتحقق من السلامة ويفك التشفير ويسلّم الحزمة لشبكة المقر كأن الفرع بجانبه.",
          en: "Verifies integrity, decrypts, and delivers to the HQ LAN as if the branch were next door.",
        },
        nodeIndex: 3,
        payload: "decapsulated",
      },
    ],
  },
  "ccnp/ccnp-qos-queuing-policing-shaping": {
    title: {
      ar: "محاكاة: ازدحام رابط وQoS يحمي الصوت (QoS Under Congestion)",
      en: "Simulation: a congested link where QoS protects voice",
    },
    intro: {
      ar: "رابط ممتلئ؛ التصنيف والطوابير يقرران من يعبر أولًا ومن ينتظر ومن يُسقط.",
      en: "A full link; classification and queues decide who goes first, who waits, who drops.",
    },
    layout: "flow",
    nodes: [
      {
        id: "classify",
        label: {
          ar: "التصنيف والوسم (Classify/Mark)",
          en: "Classify and mark",
        },
        role: {
          ar: "صوت EF وبيانات عادية",
          en: "Voice EF, data best-effort",
        },
        detail: {
          ar: "يُوسم الصوت EF عند الحافة الموثوقة ويُعاد وسم ما يدّعي الأولوية من غير الموثوقين حتى لا يسرق الجميع الأولوية.",
          en: "Voice is marked EF at the trusted edge; untrusted priority claims are re-marked so not everyone steals priority.",
        },
        examples: ["DSCP EF 46"],
        hue: 200,
        icon: "switch",
      },
      {
        id: "queue",
        label: {
          ar: "الطوابير LLQ/CBWFQ",
          en: "LLQ/CBWFQ queues",
        },
        role: {
          ar: "أولوية صارمة محدودة للصوت",
          en: "Strict but capped priority for voice",
        },
        detail: {
          ar: "طابور أولوية منخفض التأخير للصوت بسقف يمنع تجويع البيانات، وطوابير موزونة لبقية التطبيقات.",
          en: "A low-latency priority queue for voice, capped so it cannot starve data, plus weighted queues for other applications.",
        },
        examples: ["priority 30%"],
        hue: 175,
        icon: "router",
      },
      {
        id: "police",
        label: {
          ar: "الشرطة والتشكيل (Policing/Shaping)",
          en: "Policing and shaping",
        },
        role: {
          ar: "إسقاط فائض أو تأجيله",
          en: "Drop excess or delay it",
        },
        detail: {
          ar: "Policing يسقط الفائض فورًا عند الدخول، وShaping يؤجّله في مخزن عند الخروج ليناسب سرعة المزوّد.",
          en: "Policing drops excess immediately on ingress; shaping delays it in a buffer on egress to match provider rate.",
        },
        examples: ["police", "shape average"],
        hue: 150,
        icon: "router",
      },
      {
        id: "result",
        label: {
          ar: "النتيجة المقاسة (Measured Result)",
          en: "Measured result",
        },
        role: {
          ar: "صوت صافٍ وبيانات تتباطأ",
          en: "Clear voice, data slows",
        },
        detail: {
          ar: "تحت الازدحام يبقى تأخير الصوت واهتزازه ضمن الحدود وتتحمل البيانات البطء؛ تحقق بـshow policy-map interface.",
          en: "Under congestion voice delay and jitter stay in bounds while data absorbs slowness; verify with show policy-map interface.",
        },
        examples: ["jitter < 30ms"],
        hue: 125,
        icon: "pc",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · صوت EF وبيانات عادية",
          en: "1 · Voice EF, data best-effort",
        },
        body: {
          ar: "يُوسم الصوت EF عند الحافة الموثوقة ويُعاد وسم ما يدّعي الأولوية من غير الموثوقين حتى لا يسرق الجميع الأولوية.",
          en: "Voice is marked EF at the trusted edge; untrusted priority claims are re-marked so not everyone steals priority.",
        },
        nodeIndex: 0,
        payload: "DSCP EF 46",
      },
      {
        title: {
          ar: "2 · أولوية صارمة محدودة للصوت",
          en: "2 · Strict but capped priority for voice",
        },
        body: {
          ar: "طابور أولوية منخفض التأخير للصوت بسقف يمنع تجويع البيانات، وطوابير موزونة لبقية التطبيقات.",
          en: "A low-latency priority queue for voice, capped so it cannot starve data, plus weighted queues for other applications.",
        },
        nodeIndex: 1,
        payload: "priority 30%",
      },
      {
        title: {
          ar: "3 · إسقاط فائض أو تأجيله",
          en: "3 · Drop excess or delay it",
        },
        body: {
          ar: "Policing يسقط الفائض فورًا عند الدخول، وShaping يؤجّله في مخزن عند الخروج ليناسب سرعة المزوّد.",
          en: "Policing drops excess immediately on ingress; shaping delays it in a buffer on egress to match provider rate.",
        },
        nodeIndex: 2,
        payload: "police",
      },
      {
        title: {
          ar: "4 · صوت صافٍ وبيانات تتباطأ",
          en: "4 · Clear voice, data slows",
        },
        body: {
          ar: "تحت الازدحام يبقى تأخير الصوت واهتزازه ضمن الحدود وتتحمل البيانات البطء؛ تحقق بـshow policy-map interface.",
          en: "Under congestion voice delay and jitter stay in bounds while data absorbs slowness; verify with show policy-map interface.",
        },
        nodeIndex: 3,
        payload: "jitter < 30ms",
      },
    ],
  },
  "ccnp/ccnp-switchport-security-dhcp-dai": {
    title: {
      ar: "محاكاة: صدّ خادم DHCP مزيّف وARP مسموم (DHCP Snooping & DAI)",
      en: "Simulation: stopping a rogue DHCP server and poisoned ARP",
    },
    intro: {
      ar: "منفذ مستخدم يحاول خداع جيرانه؛ المبدّل يتحقق من كل ادعاء.",
      en: "A user port tries to fool its neighbors; the switch verifies every claim.",
    },
    layout: "topology",
    nodes: [
      {
        id: "rogue",
        label: {
          ar: "جهاز مزيّف (Rogue Device)",
          en: "Rogue device",
        },
        role: {
          ar: "يعرض عناوين DHCP كاذبة",
          en: "Offers fake DHCP addresses",
        },
        detail: {
          ar: "يرد على طلبات DHCP ببوابة كاذبة ليمرّر الحركة عبره؛ هذا أول سطح هجوم في طبقة الوصول.",
          en: "Answers DHCP requests with a fake gateway to pull traffic through itself; the first access-layer attack surface.",
        },
        examples: ["rogue DHCP"],
        hue: 200,
        icon: "pc",
      },
      {
        id: "snoop",
        label: {
          ar: "DHCP Snooping",
          en: "DHCP snooping",
        },
        role: {
          ar: "منافذ موثوقة وغير موثوقة",
          en: "Trusted vs untrusted ports",
        },
        detail: {
          ar: "عروض DHCP من منافذ مستخدمين غير موثوقة تُسقط وتُسجّل، ويبني المبدّل جدول ربط IP-MAC-Port من العروض الشرعية.",
          en: "DHCP offers from untrusted user ports are dropped and logged, and the switch builds an IP-MAC-port binding table from legitimate offers.",
        },
        examples: ["ip dhcp snooping"],
        hue: 175,
        icon: "switch",
      },
      {
        id: "dai",
        label: {
          ar: "فحص ARP الديناميكي DAI",
          en: "Dynamic ARP inspection",
        },
        role: {
          ar: "التحقق من جدول الربط",
          en: "Checking the binding table",
        },
        detail: {
          ar: "كل ARP من منفذ غير موثوق يُقارن بجدول الربط؛ ادعاء «أنا البوابة» من منفذ مستخدم يُسقط.",
          en: "Every ARP from an untrusted port is checked against the binding table; an 'I am the gateway' claim from a user port is dropped.",
        },
        examples: ["ip arp inspection"],
        hue: 150,
        icon: "switch",
      },
      {
        id: "victim",
        label: {
          ar: "المستخدم الشرعي (Legitimate User)",
          en: "Legitimate user",
        },
        role: {
          ar: "عنوان وبوابة صحيحان",
          en: "Correct address and gateway",
        },
        detail: {
          ar: "يأخذ المستخدم عنوانه من الخادم الشرعي وتصل حزمه للبوابة الحقيقية؛ الهجوم مات عند المنفذ.",
          en: "The user gets an address from the real server and packets reach the real gateway; the attack died at the port.",
        },
        examples: ["binding verified"],
        hue: 125,
        icon: "pc",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · يعرض عناوين DHCP كاذبة",
          en: "1 · Offers fake DHCP addresses",
        },
        body: {
          ar: "يرد على طلبات DHCP ببوابة كاذبة ليمرّر الحركة عبره؛ هذا أول سطح هجوم في طبقة الوصول.",
          en: "Answers DHCP requests with a fake gateway to pull traffic through itself; the first access-layer attack surface.",
        },
        nodeIndex: 0,
        payload: "rogue DHCP",
      },
      {
        title: {
          ar: "2 · منافذ موثوقة وغير موثوقة",
          en: "2 · Trusted vs untrusted ports",
        },
        body: {
          ar: "عروض DHCP من منافذ مستخدمين غير موثوقة تُسقط وتُسجّل، ويبني المبدّل جدول ربط IP-MAC-Port من العروض الشرعية.",
          en: "DHCP offers from untrusted user ports are dropped and logged, and the switch builds an IP-MAC-port binding table from legitimate offers.",
        },
        nodeIndex: 1,
        payload: "ip dhcp snooping",
      },
      {
        title: {
          ar: "3 · التحقق من جدول الربط",
          en: "3 · Checking the binding table",
        },
        body: {
          ar: "كل ARP من منفذ غير موثوق يُقارن بجدول الربط؛ ادعاء «أنا البوابة» من منفذ مستخدم يُسقط.",
          en: "Every ARP from an untrusted port is checked against the binding table; an 'I am the gateway' claim from a user port is dropped.",
        },
        nodeIndex: 2,
        payload: "ip arp inspection",
      },
      {
        title: {
          ar: "4 · عنوان وبوابة صحيحان",
          en: "4 · Correct address and gateway",
        },
        body: {
          ar: "يأخذ المستخدم عنوانه من الخادم الشرعي وتصل حزمه للبوابة الحقيقية؛ الهجوم مات عند المنفذ.",
          en: "The user gets an address from the real server and packets reach the real gateway; the attack died at the port.",
        },
        nodeIndex: 3,
        payload: "binding verified",
      },
    ],
  },
  "ccnp/ccnp-troubleshooting-methodology": {
    title: {
      ar: "محاكاة: منهجية استكشاف أعطال منضبطة (Troubleshooting Methodology)",
      en: "Simulation: disciplined troubleshooting methodology",
    },
    intro: {
      ar: "من بلاغ غامض إلى إصلاح موثّق بلا تخمين عشوائي.",
      en: "From a vague report to a documented fix without random guessing.",
    },
    layout: "flow",
    nodes: [
      {
        id: "impact",
        label: {
          ar: "تحديد الأثر والنطاق (Impact & Scope)",
          en: "Impact and scope",
        },
        role: {
          ar: "من تأثر ومنذ متى وما تغيّر؟",
          en: "Who is affected, since when, what changed?",
        },
        detail: {
          ar: "أسئلة الأثر تختصر البحث: مستخدم أم قسم أم مؤسسة، وهل بدأ بعد تغيير معروف؟",
          en: "Impact questions shrink the search: one user, a department, or the enterprise, and did it start after a known change?",
        },
        examples: ["what changed?"],
        hue: 200,
        icon: "pc",
      },
      {
        id: "hypothesis",
        label: {
          ar: "فرضية قابلة للدحض (Hypothesis)",
          en: "Falsifiable hypothesis",
        },
        role: {
          ar: "توقع نتيجة اختبار محدد",
          en: "Predict a specific test result",
        },
        detail: {
          ar: "فرضية جيدة تتنبأ: إن كان السبب X فسيظهر Y في show أو ping؛ بلا تنبؤ لا اختبار.",
          en: "A good hypothesis predicts: if cause is X, test will show Y; without a prediction there is no test.",
        },
        examples: ["if X then Y"],
        hue: 175,
        icon: "router",
      },
      {
        id: "test",
        label: {
          ar: "اختبار متغير واحد (One-Variable Test)",
          en: "One-variable test",
        },
        role: {
          ar: "دليل قبل/بعد",
          en: "Before/after evidence",
        },
        detail: {
          ar: "غيّر شيئًا واحدًا ووثّق الدليل قبل وبعد؛ تغيير ثلاثة أشياء معًا يصلح أحيانًا ولا يعلّم أبدًا.",
          en: "Change one thing and document evidence before and after; changing three at once sometimes fixes and never teaches.",
        },
        examples: ["one variable"],
        hue: 150,
        icon: "switch",
      },
      {
        id: "verify",
        label: {
          ar: "إصلاح وتوثيق وتراجع (Fix & Document)",
          en: "Fix, document, rollback plan",
        },
        role: {
          ar: "تحقق وخطة عودة",
          en: "Verify with a way back",
        },
        detail: {
          ar: "بعد الإصلاح تحقق بخدمة المستخدم لا بالأمر فقط، ووثّق السبب، واترك خطة تراجع إن عاد العطل.",
          en: "After fixing, verify with the user's service not just the command, document the cause, and keep a rollback plan.",
        },
        examples: ["verified"],
        hue: 125,
        icon: "server",
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · من تأثر ومنذ متى وما تغيّر؟",
          en: "1 · Who is affected, since when, what changed?",
        },
        body: {
          ar: "أسئلة الأثر تختصر البحث: مستخدم أم قسم أم مؤسسة، وهل بدأ بعد تغيير معروف؟",
          en: "Impact questions shrink the search: one user, a department, or the enterprise, and did it start after a known change?",
        },
        nodeIndex: 0,
        payload: "what changed?",
      },
      {
        title: {
          ar: "2 · توقع نتيجة اختبار محدد",
          en: "2 · Predict a specific test result",
        },
        body: {
          ar: "فرضية جيدة تتنبأ: إن كان السبب X فسيظهر Y في show أو ping؛ بلا تنبؤ لا اختبار.",
          en: "A good hypothesis predicts: if cause is X, test will show Y; without a prediction there is no test.",
        },
        nodeIndex: 1,
        payload: "if X then Y",
      },
      {
        title: {
          ar: "3 · دليل قبل/بعد",
          en: "3 · Before/after evidence",
        },
        body: {
          ar: "غيّر شيئًا واحدًا ووثّق الدليل قبل وبعد؛ تغيير ثلاثة أشياء معًا يصلح أحيانًا ولا يعلّم أبدًا.",
          en: "Change one thing and document evidence before and after; changing three at once sometimes fixes and never teaches.",
        },
        nodeIndex: 2,
        payload: "one variable",
      },
      {
        title: {
          ar: "4 · تحقق وخطة عودة",
          en: "4 · Verify with a way back",
        },
        body: {
          ar: "بعد الإصلاح تحقق بخدمة المستخدم لا بالأمر فقط، ووثّق السبب، واترك خطة تراجع إن عاد العطل.",
          en: "After fixing, verify with the user's service not just the command, document the cause, and keep a rollback plan.",
        },
        nodeIndex: 3,
        payload: "verified",
      },
    ],
  },
};
