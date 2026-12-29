import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "ccnp-troubleshooting-labs",
    titleAr:
      "مختبرات تشخيص متقدمة (Advanced Troubleshooting Labs): تبديل وتوجيه وأمن وخدمات",
    titleEn:
      "Advanced troubleshooting labs: switching, routing, security, and services",
    summaryAr:
      "تطبيق منهجية على أعطال واقعية متعددة الطبقات: ندرس تشخيص تبديل STP وVLAN وجذوع، وتوجيه OSPF وBGP وإعادة توزيع، وأمن ACL وNAT وAAA و802.1X، وخدمات DHCP وDNS وQoS ولاسلكي، بسيناريوهات أدلة متعارضة ظاهريًا، مع مختبر Packet Tracer بثلاثة أعطال مزروعة متزامنة تشخص بترتيب أثر وفرضيات.",
    summaryEn:
      "Applying methodology to realistic multi-layer faults: switching STP/VLAN/trunk diagnosis, OSPF/BGP/redistribution routing, ACL/NAT/AAA/802.1X security, DHCP/DNS/QoS/wireless services, with apparently conflicting evidence scenarios, and a Packet Tracer lab with three simultaneous planted faults diagnosed by impact order and hypotheses.",
    duration: "110 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3439",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
      "إتمام درس منهجية استكشاف أخطاء السابق.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
      "Completion of the previous troubleshooting methodology lesson.",
    ],
    objectivesAr: [
      "تشخيص أعطال تبديل بجذور وجذوع وVLAN بأدلة طبقة ثانية.",
      "تشخيص أعطال توجيه بجيرة وجداول وسياسات وحدود إعادة توزيع.",
      "تشخيص أمن وخدمات بترشيح وترجمة وهوية وDHCP وDNS.",
      "ترتيب أعطال متزامنة بأثر عمل وفصل أسباب متداخلة.",
      "حل ثلاثة أعطال مزروعة في Packet Tracer بتوثيق وقياس زمن.",
    ],
    objectivesEn: [
      "Diagnose switching faults by roots, trunks, VLANs with layer-2 evidence.",
      "Diagnose routing faults by adjacency, tables, policy, redistribution boundaries.",
      "Diagnose security/services by filtering, translation, identity, DHCP, DNS.",
      "Order simultaneous faults by business impact and separate intertwined causes.",
      "Solve three planted Packet Tracer faults with documentation and timed measurement.",
    ],
    explanationAr: [
      "أعطال تبديل تختبئ في طبقة ثانية صامتة: جذر STP عند وصول يجعل مسارات ملتوية بطيئة بلا انقطاع كامل، وقائمة جذع تنسى VLAN فيعزل قسمًا واحدًا، وأصلية غير متطابقة تسرب بثًا، وحزمة معلقة تخفض سعة. أدلة: جذور ومنافذ محجوبة وجذوع وقوائم وعدادات أخطاء، ومقارنة قسم عامل بمعطل.",
      "أعطال توجيه بين جيرة لا تتشكل ومسار لا يختار وسياسة تخنق: حالة جيرة تخبر مرحلة تفاوض، وجدول يخبر فائزًا وسببه بترتيب بادئة ومسافة ومقياس، وسمات BGP تفسر خروجًا غريبًا، ووسوم إعادة توزيع تكشف تغذية راجعة. تتبع مسار محطة محطة يحدد أين تموت حزمة بالضبط.",
      "أعطال أمن وخدمات تتنكر اتصالًا: ACL تمنع خدمة، وNAT بلا ترجمة عودة، وAAA يرفض مهندسًا، وDHCP مزيف أو منتهي نطاق، وDNS يحل اسمًا لعنوان قديم، وQoS يخنق صوتًا بحد خاطئ، ولاسلكي بلا سعة قناة. فصل طبقات وخدمات باختبارات IP مقابل اسم، وداخل مقابل خارج، وهوية مقابل اتصال.",
    ],
    explanationEn: [
      "Switching faults hide in silent layer 2: an STP root at access makes twisted slow paths without full outage; a trunk list forgetting a VLAN isolates one department; native mismatch leaks broadcasts; a suspended bundle reduces capacity. Evidence: roots, blocked ports, trunks, lists, error counters, and working-versus-broken department comparison.",
      "Routing faults span adjacency not forming, path not chosen, and policy choking: adjacency state tells negotiation stage; table tells winner and reason by prefix/distance/metric order; BGP attributes explain strange exit; redistribution tags expose feedback. Tracing path station by station pinpoints exactly where a packet dies.",
      "Security/service faults disguise as connectivity: ACL denying a service, NAT without return translation, AAA rejecting an engineer, rogue or exhausted DHCP, DNS resolving a name to an old address, QoS choking voice by wrong bound, wireless without channel capacity. Separate layers and services by tests: IP versus name, inside versus outside, identity versus connectivity.",
    ],
    sections: [
      {
        title: {
          ar: "ترتيب أعطال متزامنة بأثر (Ordering Simultaneous Faults)",
          en: "Ordering simultaneous faults by impact",
        },
        paragraphs: {
          ar: [
            "ثلاثة أعطال معًا لا تعالج بترتيب اكتشافها بل أثر عملها واعتمادها: عطل بوابة يعزل قسمًا قبل بطء صوت، وعطل أمني نشط يحتوي قبل تحسين أداء، وعطل سبب جذري مشترك قبل أعراضه المتفرعة. وثّق لكل عطل فرضية وأدلة وإصلاح وتحقق مستقل حتى لا تختلط نتائج.",
            "أدلة متعارضة ظاهريًا تحل بزمن ومصدر: سجل قديم مقابل حالة حالية، وقياس خارج ذروة مقابل شكوى ذروة، وجدول مسار مقابل مسار حي. اسأل كل دليل: متى ومن أين وبأي نطاق؟",
          ],
          en: [
            "Three simultaneous faults are handled not by discovery order but business impact and dependency: gateway fault isolating a department before voice slowness; active security fault contained before performance improvement; shared root cause before its branching symptoms. Document each fault's hypothesis, evidence, fix, and independent verification so results never mix.",
            "Apparently conflicting evidence resolves by time and source: old log versus current state, off-peak measurement versus peak complaint, route table versus live path. Ask every evidence: when, from where, what scope?",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Multi-fault triage\n1. Impact order: isolation/security > degradation > cosmetic\n2. Shared root cause before branching symptoms\n3. Per fault: hypothesis, evidence, one-variable test, fix, verify\n4. Evidence check: when / source / scope before trusting it",
          explanation: {
            ar: "فرز أعطال بأثر وسبب مشترك وأدلة بزمن ومصدر ونطاق.",
            en: "Fault triage by impact, shared cause, evidence by time/source/scope.",
          },
          expectedOutput:
            "Triage complete: shared root cause fixed first, each fault verified, no symptom chased before its cause",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: ثلاثة أعطال (Packet Tracer Lab)",
          en: "Packet Tracer lab: three faults",
        },
        paragraphs: {
          ar: [
            "ابنِ شبكة حرم وفروع وخدمات في Packet Tracer وازرع ثلاثة أعطال: جذع ينسى VLAN قسم، وسياسة BGP أو مسار يخرج حركة باحتياطي، وDHCP أو ACL يعطل خدمة. رتب بأثر، وشخص كلًا بفرضية واختبارات متغير واحد، وأصلح وتحقق خدمة كل عطل مستقلًا وقس زمنًا كليًا ولكل عطل.",
            "وثّق خطًا زمنيًا وفرضيات مستبعدة وأدلة متعارضة حسمتها بزمن ومصدر، ودرس منع تكرار لكل عطل بمعيار أو مراقبة أو اختبار قبول.",
          ],
          en: [
            "Build a campus/branch/services network in Packet Tracer and plant three faults: trunk forgetting a department VLAN, BGP policy or route exiting via backup, and DHCP or ACL breaking a service. Order by impact, diagnose each by hypothesis and one-variable tests, fix and verify each fault's service independently, measuring total and per-fault time.",
            "Document timeline, excluded hypotheses, and conflicting evidence resolved by time/source, plus a recurrence-prevention lesson per fault by standard, monitoring, or acceptance test.",
          ],
        },
        table: {
          title: { ar: "أدلة طبقات (Layer Evidence)", en: "Layer evidence" },
          headers: {
            ar: [
              "الطبقة (Layer)",
              "أدلة أولى (First Evidence)",
              "عطل نموذجي (Typical Fault)",
            ],
            en: ["Layer", "First evidence", "Typical fault"],
          },
          rows: [
            {
              cellsAr: [
                "تبديل Switching",
                "جذور وجذوع وقوائم VLAN",
                "قسم معزول بجذع ناقص",
              ],
              cellsEn: [
                "Switching",
                "Roots, trunks, VLAN lists",
                "Department isolated by missing trunk VLAN",
              ],
            },
            {
              cellsAr: [
                "توجيه Routing",
                "جيرة وجداول وسمات ومسار حي",
                "خروج احتياطي بسياسة",
              ],
              cellsEn: [
                "Routing",
                "Adjacency, tables, attributes, live path",
                "Backup exit by policy",
              ],
            },
            {
              cellsAr: [
                "أمن Security",
                "عدادات ACL وترجمات وسجلات AAA",
                "خدمة ممنوعة أو هوية مرفوضة",
              ],
              cellsEn: [
                "Security",
                "ACL counters, translations, AAA logs",
                "Denied service or rejected identity",
              ],
            },
            {
              cellsAr: [
                "خدمات Services",
                "DHCP/DNS/QoS/لاسلكي قياسات",
                "اسم قديم أو صوت مخنوق",
              ],
              cellsEn: [
                "Services",
                "DHCP/DNS/QoS/wireless measurements",
                "Stale name or choked voice",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سيناريو سهل أولًا: حزمة واحدة تحت المجهر — التقاط مدمج وتتبع مسار (Embedded Packet Capture)",
          en: "Easy scenario first: one packet under the microscope — embedded capture and path tracing",
        },
        paragraphs: {
          ar: [
            "مستخدم واحد في مختبرك لا يصل إلى خادم واحد. قبل أي تخمين، تتبّع حزمة واحدة: هل تغادر الجهاز؟ هل تصل البوابة؟ هل يعود الرد؟ الأدوات بالترتيب: ping لاختبار الوصول، وtraceroute لمعرفة أين يتوقف المسار، وshow ip route لفحص قرار التوجيه، ثم التقاط حزم مدمج (Embedded Packet Capture) على الجهاز نفسه حين تتعارض الأدلة — بأسلوب فرّق تسد (Divide and Conquer) على طبقات OSI.",
            "شرح سطرًا سطرًا: (1) monitor capture CAP interface Gi0/0 both يلتقط على الواجهة باتجاهين. (2) match ipv4 host ... يقيّد الالتقاط بالمضيف المقصود حتى لا تغرق. (3) monitor capture CAP start يبدأ. (4) بعد إعادة إنتاج المشكلة مرة واحدة: stop ثم show monitor capture CAP buffer brief لقراءة الحزم. (5) export يحفظ الالتقاط لتحليله في Wireshark. في مختبرك أوقف خدمة على الخادم ولاحظ طلبًا بلا رد في الالتقاط.",
            "ثم توسّع: قارن الالتقاط عند نقطتين لتعزل أين تموت الحزمة، ووثّق فرضية واحدة قابلة للدحض واختبارًا واحدًا كل مرة، وأعد كل شيء كما كان بعد التشخيص. الالتقاط على شبكة إنتاج يحتاج تصريحًا صريحًا لأنه يرى حركة الآخرين.",
          ],
          en: [
            "One user in your lab cannot reach one server. Before guessing, follow one packet: does it leave the device, reach the gateway, does a reply return? Tools in order: ping for reachability, traceroute for where the path stops, show ip route for the forwarding decision, then embedded packet capture on the device itself when evidence conflicts — divide and conquer across OSI layers.",
            "Line by line: (1) monitor capture CAP interface Gi0/0 both captures both directions. (2) match ipv4 host ... restricts capture to the target host so you do not drown. (3) monitor capture CAP start begins. (4) After reproducing once: stop, then show monitor capture CAP buffer brief to read packets. (5) export saves the capture for Wireshark analysis. In your lab, stop a server service and watch a request with no reply in the capture.",
            "Then expand: compare captures at two points to isolate where the packet dies, document one falsifiable hypothesis and one test at a time, and restore everything after diagnosis. Capturing on a production network needs explicit authorization because it sees others' traffic.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "monitor capture CAP interface GigabitEthernet0/0 both\nmonitor capture CAP match ipv4 host 10.10.10.50 host 10.10.20.10\nmonitor capture CAP start\n! reproduce the problem once, then:\nmonitor capture CAP stop\nshow monitor capture CAP buffer brief\nmonitor capture CAP export flash:cap.pcap",
          explanation: {
            ar: "طلبات SYN متكررة بلا رد تعني أن الحزمة تغادر ولا يعود جواب — العطل بعد هذه النقطة لا قبلها.",
            en: "Repeated SYNs with no reply mean the packet leaves and no answer returns — the fault is beyond this point, not before it.",
          },
          expectedOutput:
            "1   0.000000  10.10.10.50 -> 10.10.20.10  TCP  52341 -> 443 [SYN]\n2   1.001204  10.10.10.50 -> 10.10.20.10  TCP  52341 -> 443 [SYN]\n3   3.003891  10.10.10.50 -> 10.10.10.1   ICMP Destination unreachable",
        },
        callout: {
          kind: "security",
          title: {
            ar: "سطح الهجوم والدفاع — مختبر مصرح فقط (Attack Surface & Defense — Authorized Lab Only)",
            en: "Attack surface & defense — authorized lab only",
          },
          body: {
            ar: "سطح الهجوم والدفاع: الالتقاط أداة تشخيص ودفاع، لكنه يكشف محتوى حركة الآخرين؛ لا تلتقط إلا على شبكتك أو بتصريح مكتوب، وقيّد المرشحات واحذف الالتقاط بعد التحقيق.",
            en: "Attack surface and defense: capture is a diagnostic and defensive tool, but it exposes others' traffic; capture only on your network or with written authorization, restrict filters, and delete captures after investigation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إصلاح أعراض قبل سبب مشترك (Symptoms Before Shared Cause)",
          en: "Symptoms before shared cause",
        },
        body: {
          ar: "معالجة فروع عطل جذري واحد منفصلة تضيع وقتًا وتخفي نمطًا يدل على سبب واحد.",
          en: "Treating branches of one root fault separately wastes time and hides the pattern pointing to one cause.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دليل قديم بثقة حالية (Stale Evidence)",
          en: "Stale evidence trusted as current",
        },
        body: {
          ar: "سجل أو قياس خارج ذروة يستخدم لنفي شكوى ذروة حقيقية فيضلل تشخيصًا كاملًا.",
          en: "An off-peak log or measurement used to deny a real peak complaint misleads the whole diagnosis.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "احتواء أمني مؤجل لأداء (Security Containment Delayed)",
          en: "Security containment delayed for performance",
        },
        body: {
          ar: "تحسين بطء بينما دخيل نشط يوسع وصوله أولوية مقلوبة؛ احتواء أمني أولًا دائمًا.",
          en: "Improving slowness while an active intruder expands access is inverted priority; security containment first always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سيناريو أدلة متعارضة (Conflicting Evidence)",
          en: "Exercise 1: conflicting evidence scenario",
        },
        prompt: {
          ar: "مستخدمون يشكون بطء ظهرًا، وقياس صباحي سليم، وجدول مسار أساسي، ومسار حي احتياطي. حلل تعارضًا بزمن ومصدر واكتب فرضيات واختبارات حاسمة.",
          en: "Users complain midday slowness, morning measurement healthy, route table primary, live path backup. Analyze conflict by time/source; write hypotheses and decisive tests.",
        },
        requirements: {
          ar: [
            "تمييز زمن ومصدر ونطاق كل دليل",
            "فرضية سياسة أو تدهور ذروة قابلة دحض",
            "قياس ذروة ومسار حي حاسم",
          ],
          en: [
            "Distinguish time/source/scope of each evidence",
            "Falsifiable policy or peak-degradation hypothesis",
            "Decisive peak measurement and live path",
          ],
        },
        hint: {
          ar: "جدول لا يضمن مسارًا حيًا، وصباح لا ينفي ظهرًا.",
          en: "A table does not guarantee live path; morning does not deny midday.",
        },
        solution: {
          language: "text",
          code: "Evidence: table=primary (config), live=backup (actual), morning=healthy\nHypothesis: policy/SLA moved traffic at peak degradation\nTest at noon: live path + quality + policy counters together",
          explanation: {
            ar: "تعارض ظاهري يحل بزمن ومصدر وقياس ذروة متزامن.",
            en: "Apparent conflict resolves by time, source, and simultaneous peak measurement.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فرز ثلاثة أعطال (Three-Fault Triage)",
          en: "Exercise 2: three-fault triage",
        },
        prompt: {
          ar: "أعطال: ضيوف يصلون إنتاجًا، قسم معزول بجذع، صوت متقطع ذروة. رتب معالجة وبرر بأثر واعتماد واحتواء.",
          en: "Faults: guests reaching production, department isolated by trunk, choppy peak voice. Order handling justified by impact, dependency, containment.",
        },
        requirements: {
          ar: [
            "ترتيب بأثر أمني وعمل لا اكتشاف",
            "احتواء فوري وخطوات لكل عطل",
            "تحقق مستقل ومنع تكرار",
          ],
          en: [
            "Order by security/business impact, not discovery",
            "Immediate containment and steps per fault",
            "Independent verification and recurrence prevention",
          ],
        },
        hint: {
          ar: "أمن نشط أولًا، عزل قسم ثانيًا، جودة ثالثًا غالبًا.",
          en: "Active security first, department isolation second, quality third, usually.",
        },
        solution: {
          language: "text",
          code: "1. Contain guest->prod (security) verify denial\n2. Fix trunk VLAN department isolation verify service\n3. QoS peak voice measure/fix/verify under congestion",
          explanation: {
            ar: "فرز أثر يحمي أمنًا وعملًا قبل تحسين جودة.",
            en: "Impact triage protects security and business before quality improvement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أعطال طبقات بأدلة خاصة: جذوع وجيرة وعدادات وخدمات.",
      "أعطال متزامنة ترتب بأثر وسبب مشترك لا اكتشاف.",
      "أدلة متعارضة تحسم بزمن ومصدر ونطاق وقياس متزامن.",
      "كل عطل فرضية وإصلاح وتحقق مستقل ومنع تكرار.",
    ],
    takeawaysEn: [
      "Layer faults have specific evidence: trunks, adjacency, counters, services.",
      "Simultaneous faults order by impact and shared cause, not discovery.",
      "Conflicting evidence resolves by time, source, scope, simultaneous measurement.",
      "Each fault: hypothesis, fix, independent verification, recurrence prevention.",
    ],
    glossary: [
      {
        term: "فرز أعطال (Fault Triage)",
        definition: {
          ar: "ترتيب معالجة بأثر عمل وأمن واعتماد أسباب.",
          en: "Ordering handling by business/security impact and cause dependency.",
        },
      },
      {
        term: "دليل متعارض (Conflicting Evidence)",
        definition: {
          ar: "أدلة تبدو متناقضة تحسم بزمن ومصدر ونطاق.",
          en: "Evidence seeming contradictory, resolved by time/source/scope.",
        },
      },
      {
        term: "احتواء (Containment)",
        definition: {
          ar: "حد أثر عطل أو دخيل فورًا قبل إصلاح جذري كامل.",
          en: "Immediately bounding fault/intruder impact before full root fix.",
        },
      },
      {
        term: "اختبار حاسم (Decisive Test)",
        definition: {
          ar: "اختبار يميز فرضيات متنافسة بنتيجة متوقعة واضحة.",
          en: "Test distinguishing competing hypotheses with clear expected result.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Multi-fault labs: triage by impact, shared root first, per-fault verify\n! resolve conflicting evidence by time/source/scope",
    quiz: [
      {
        questionAr: "ثلاثة أعطال: دخيل نشط، قسم معزول، صوت متقطع. أول معالجة؟",
        questionEn:
          "Three faults: active intruder, isolated department, choppy voice. First handling?",
        optionsAr: [
          "احتواء دخيل أمنيًا",
          "قسم لأنه أكبر",
          "ترتيب اكتشاف",
          "صوت لأنه مزعج",
        ],
        optionsEn: [
          "Contain intruder securely",
          "Department, largest",
          "Discovery order",
          "Voice, most annoying",
        ],
        answer: 0,
        explanationAr: "أمن نشط يتسع أثناء تأجيله فيسبق أداء وعزلًا.",
        explanationEn:
          "Active security expands while delayed, preceding performance and isolation.",
      },
      {
        questionAr: "قياس صباحي سليم لا ينفي بطء ظهر لأن:",
        questionEn:
          "Healthy morning measurement does not deny midday slowness because:",
        optionsAr: [
          "أجهزة تكذب",
          "زمن ونطاق دليل يختلفان عن شكوى ذروة",
          "DNS",
          "كابلات",
        ],
        optionsEn: [
          "Devices lie",
          "Evidence time/scope differ from peak complaint",
          "DNS",
          "Cables",
        ],
        answer: 1,
        explanationAr: "دليل يقاس بزمنه ومصدره ونطاقه.",
        explanationEn: "Evidence is judged by its time, source, and scope.",
      },
      {
        questionAr: "قسم واحد معزول وأقسام تعمل على نفس مبدّلات. فحص تبديل أول؟",
        questionEn:
          "One department isolated, others work on same switches. First switching check?",
        optionsAr: [
          "DNS",
          "جذر عالمي",
          "قائمة VLAN جذع لذلك قسم",
          "مزود إنترنت",
        ],
        optionsEn: [
          "DNS",
          "Global root",
          "Trunk VLAN list for that department",
          "Internet provider",
        ],
        answer: 2,
        explanationAr: "نطاق قسم واحد يوجه لجذع وVLAN خاصين به.",
        explanationEn: "Single-department scope points to its trunk and VLAN.",
      },
      {
        questionAr: "جدول مسار أساسي ومسار حي احتياطي تعارض يحسم بـ:",
        questionEn:
          "Route table primary vs live path backup conflict resolves by:",
        optionsAr: [
          "إعادة تشغيل",
          "تجاهل حي",
          "تصديق جدول",
          "فحص سياسة وSLA وقياس حي متزامن",
        ],
        optionsEn: [
          "Reboot",
          "Ignoring live",
          "Trusting table",
          "Checking policy/SLA and simultaneous live measurement",
        ],
        answer: 3,
        explanationAr: "فعلي حي وسياسة حاكمة يفسران فرق مقصود جدول.",
        explanationEn:
          "Live actual and governing policy explain table-intended difference.",
      },
    ],
  },
  {
    slug: "ccnp-performance-capacity",
    titleAr:
      "أداء وسعة شبكات (Performance and Capacity): عنق زجاجة وقياس وتخطيط نمو",
    titleEn:
      "Network performance and capacity: bottlenecks, measurement, and growth planning",
    summaryAr:
      "بطء شبكة ليس سرعة رابط اسمية: ندرس زمن تأخير واهتزاز وفقدان وإنتاجية فعلية، وعنق زجاجة بقياس طبقات، وسعة روابط وأجهزة ومعالجات وجداول، وتخطيط نمو باتجاهات وذروات وهامش، واختبار حمل آمن، مع مختبر Packet Tracer يقيس إنتاجية وتأخيرًا تحت حمل ويحدد عنق زجاجة بأدلة.",
    summaryEn:
      "Network slowness is not nominal link speed: delay, jitter, loss, and actual throughput; bottleneck measurement by layers; link, device, CPU, and table capacity; growth planning by trends, peaks, and headroom; and safe load testing, with a Packet Tracer lab measuring throughput and delay under load and identifying the bottleneck by evidence.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3439",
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
      "تمييز عرض نطاق وإنتاجية وتأخير واهتزاز وفقدان بقياسات.",
      "تحديد عنق زجاجة رابط أو جهاز أو تطبيق بأدلة طبقات.",
      "حساب سعة ذروة وهامش نمو وموعد ترقية باتجاهات تاريخية.",
      "تخطيط اختبار حمل آمن بحدود ومراقبة وتراجع.",
      "قياس أداء تحت حمل في Packet Tracer وتحديد عنق زجاجة موثق.",
    ],
    objectivesEn: [
      "Distinguish bandwidth, throughput, delay, jitter, and loss by measurement.",
      "Identify link, device, or application bottleneck by layered evidence.",
      "Calculate peak capacity, growth headroom, and upgrade timing by historical trends.",
      "Plan safe load testing with limits, monitoring, and rollback.",
      "Measure performance under load in Packet Tracer and document the bottleneck.",
    ],
    explanationAr: [
      "عرض نطاق اسمي سعة قصوى نظرية، وإنتاجية فعلية ما يصل تطبيقًا بعد عبء بروتوكولات وازدحام وفقدان وإعادة إرسال وحدود نوافذ TCP وتأخير مسار. رابط 1Gbps بتأخير 100ms وفقدان 2% قد يعطي تطبيقًا أقل بكثير من رابط 100Mbps نظيف قريب. أداء يقاس عند تطبيق ومستخدم، لا بملصق منفذ.",
      "عنق زجاجة أضيق نقطة بسلسلة: رابط WAN، أو معالج جهاز مشبع بفحص، أو جدول ممتلئ، أو خادم بطيء، أو لاسلكي مزدحم قناة، أو DNS بطيء يبدو شبكة بطيئة. قياس طبقات متزامن بزمن ذروة: روابط وإسقاطات، معالجات وذاكرة، تدفقات أكبر متكلمين، زمن استجابة تطبيق، يقارن بخط أساس فيحدد نقطة لا تخمين ترقية أغلى جهاز.",
      "تخطيط سعة باتجاهات: ذروة حالية ونمو شهري وموسمية ومشاريع قادمة وهامش أمان وموعد ترقية قبل اختناق، بزمن توريد وتركيب. ترقية عند 95% ذروة متأخرة، وعند 40% بلا نمو إهدار. اختبار حمل مخطط بحدود ومراقبة وإيقاف طارئ يثبت سعة قبل حدث عمل حرج لا أثناءه.",
    ],
    explanationEn: [
      "Nominal bandwidth is theoretical maximum capacity; actual throughput is what reaches an application after protocol overhead, congestion, loss, retransmission, TCP window limits, and path delay. A 1Gbps link with 100ms delay and 2% loss may give an application far less than a clean nearby 100Mbps link. Performance is measured at application and user, not by port label.",
      "The bottleneck is the narrowest point in a chain: WAN link, device CPU saturated by inspection, full table, slow server, congested wireless channel, or slow DNS appearing as slow network. Simultaneous layered measurement at peak—links and drops, CPU and memory, top-talker flows, application response—compared with baseline identifies the point, not guessing the most expensive device upgrade.",
      "Capacity planning by trends: current peak, monthly growth, seasonality, upcoming projects, safety headroom, and upgrade timing before choking, including procurement and installation lead time. Upgrading at 95% peak is late; at 40% with no growth is waste. Planned load testing with limits, monitoring, and emergency stop proves capacity before a critical business event, not during it.",
    ],
    sections: [
      {
        title: {
          ar: "قياس ذروة متزامن الطبقات (Simultaneous Peak Measurement)",
          en: "Simultaneous layered peak measurement",
        },
        paragraphs: {
          ar: [
            "قس بزمن شكوى نفسه: سعة وإسقاطات روابط، معالج وذاكرة أجهزة، أكبر تدفقات، تأخير واهتزاز وفقدان مسار، زمن استجابة تطبيق وDNS. طبقة واحدة سليمة لا تنفي أخرى مختنقة، وقياس هدوء لا ينفي ذروة. قارن بخط أساس وحدد أول نقطة تشبع بترتيب مسار.",
            "قرار ترقية بعنق مثبت وحساب أثر: رابط أوسع لا يصلح معالج جدار مشبعًا، وجهاز أقوى لا يصلح قناة لاسلكي مزدحمة. أعد قياس بعد تغيير بذروة مماثلة لإثبات أثر لا انطباع.",
          ],
          en: [
            "Measure at complaint time itself: link capacity and drops, device CPU and memory, top flows, path delay/jitter/loss, application and DNS response. One healthy layer does not deny another choked; quiet measurement does not deny peak. Compare with baseline and identify first saturation point in path order.",
            "Upgrade decision by proven bottleneck and calculated effect: a wider link does not fix a saturated firewall CPU; a stronger device does not fix a congested wireless channel. Remeasure after change at similar peak to prove effect, not impression.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Bottleneck measurement sheet (at peak, simultaneous)\nLinks: utilization + drops per hop\nDevices: CPU/memory/table size\nFlows: top talkers/apps by NetFlow\nPath: delay/jitter/loss; App: response + DNS time\nCompare baseline -> first saturation point = bottleneck",
          explanation: {
            ar: "ورقة قياس ذروة متزامنة تحدد أول نقطة تشبع بمسار.",
            en: "Simultaneous peak measurement sheet identifying first saturation point on path.",
          },
          expectedOutput:
            "Baseline sheet complete: first saturation point identified at peak with link/device/flow/path/app numbers",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: حمل وعنق زجاجة (Packet Tracer Lab)",
          en: "Packet Tracer lab: load and bottleneck",
        },
        paragraphs: {
          ar: [
            "ابنِ مسارًا برابط ضيق وأجهزة وحركة متدرجة في Packet Tracer. قس إنتاجية وتأخيرًا وفقدانًا عند أحمال متزايدة، وحدد نقطة تشبع وإسقاطات، ثم وسّع عنقًا واحدًا أو طبّق QoS وأعد قياس حمل نفسه وقارن أثرًا بأرقام.",
            "وثّق منحنى حمل وأداء ونقطة انهيار وهامش تشغيل آمن مقترح، وناقش حدود محاكاة أداء أجهزة حقيقية.",
          ],
          en: [
            "Build a path with a narrow link, devices, and graduated traffic in Packet Tracer. Measure throughput, delay, and loss at increasing loads, identify saturation point and drops, then widen one bottleneck or apply QoS and remeasure the same load comparing effect numerically.",
            "Document a load/performance curve, collapse point, and proposed safe operating headroom; discuss real-device performance simulation limits.",
          ],
        },
        table: {
          title: {
            ar: "مقاييس أداء (Performance Metrics)",
            en: "Performance metrics",
          },
          headers: {
            ar: ["المقياس (Metric)", "يعني (Means)", "يؤلم (Hurts)"],
            en: ["Metric", "Means", "Hurts"],
          },
          rows: [
            {
              cellsAr: [
                "عرض نطاق Bandwidth",
                "سعة قصوى نظرية",
                "تخطيط بلا قياس فعلي",
              ],
              cellsEn: [
                "Bandwidth",
                "Theoretical maximum capacity",
                "Planning without actual measurement",
              ],
            },
            {
              cellsAr: [
                "إنتاجية Throughput",
                "ما يصل تطبيقًا فعليًا",
                "نقل ملفات وأنظمة",
              ],
              cellsEn: [
                "Throughput",
                "What actually reaches application",
                "File transfer and systems",
              ],
            },
            {
              cellsAr: ["تأخير Delay", "زمن رحلة حزمة", "صوت وتفاعل"],
              cellsEn: [
                "Delay",
                "Packet journey time",
                "Voice and interaction",
              ],
            },
            {
              cellsAr: ["اهتزاز Jitter", "تفاوت تأخير", "صوت وفيديو"],
              cellsEn: ["Jitter", "Delay variation", "Voice and video"],
            },
            {
              cellsAr: ["فقدان Loss", "حزم لا تصل", "إعادة إرسال وتدهور صوت"],
              cellsEn: [
                "Loss",
                "Packets not arriving",
                "Retransmission and voice degradation",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ترقية أغلى جهاز بتخمين (Guessing Upgrade)",
          en: "Guessing the upgrade",
        },
        body: {
          ar: "رابط أوسع لا يصلح معالجًا مشبعًا ولا قناة لاسلكي مزدحمة؛ عنق مثبت قبل شراء.",
          en: "A wider link fixes neither saturated CPU nor congested wireless channel; proven bottleneck before buying.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قياس هدوء لنفي ذروة (Quiet Measurement)",
          en: "Quiet measurement denying peak",
        },
        body: {
          ar: "أداء صباحي سليم لا يفسر ولا ينفي اختناق ظهر يومي متكرر.",
          en: "Healthy morning performance neither explains nor denies repeated midday choking.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اختبار حمل إنتاج بلا حدود (Unbounded Load Test)",
          en: "Unbounded production load test",
        },
        body: {
          ar: "حمل اختباري بلا سقف ومراقبة وإيقاف طارئ قد يسقط خدمة حقيقية بنفسه.",
          en: "Test load without ceiling, monitoring, and emergency stop can drop real service itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تخطيط سعة رابط فرع (Branch Capacity Plan)",
          en: "Exercise 1: branch link capacity plan",
        },
        prompt: {
          ar: "رابط فرع ذروته 70Mbps على 100 ونمو 5% شهريًا ومشروع فيديو يضيف 20 بعد 4 أشهر. احسب موعد اختناق وترقية بهامش وزمن توريد.",
          en: "A branch link peaks 70Mbps on 100, grows 5% monthly, video project adds 20 in 4 months. Calculate choking and upgrade timing with headroom and lead time.",
        },
        requirements: {
          ar: [
            "حساب نمو مركب وذروة مشروع",
            "هامش أمان وموعد طلب قبل اختناق",
            "بدائل QoS أو رابط ثانٍ مقيمة",
          ],
          en: [
            "Compound growth and project peak calculation",
            "Safety headroom and order timing before choking",
            "QoS or second-link alternatives evaluated",
          ],
        },
        hint: {
          ar: "ذروة آمنة هدف 80% سعة لا 100% انهيار.",
          en: "Safe peak target is 80% capacity, not 100% collapse.",
        },
        solution: {
          language: "text",
          code: "Now 70; 4mo growth 70*1.05^4=85; +video20=105 >100 choke\nOrder upgrade now (lead time), target peak <=80% of new capacity\nInterim QoS protects voice/ERP, backup scavenger policed",
          explanation: {
            ar: "حساب نمو ومشروع يطلب ترقية قبل اختناق لا بعده.",
            en: "Growth and project calculation orders upgrade before choking, not after.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص بطء تطبيق (Application Slowness)",
          en: "Exercise 2: diagnose application slowness",
        },
        prompt: {
          ar: "نظام أعمال بطيء وروابط 40% فقط. شخّص طبقات: DNS وخادم ومعالج جدار ومسار وفقدان، واكتب قياسات حاسمة.",
          en: "Business system slow, links only 40%. Diagnose layers: DNS, server, firewall CPU, path, loss; write decisive measurements.",
        },
        requirements: {
          ar: [
            "قياس متزامن ذروة لكل طبقة",
            "تمييز شبكة من تطبيق وخادم",
            "قرار إصلاح بعنق مثبت",
          ],
          en: [
            "Simultaneous peak measurement per layer",
            "Distinguish network from application/server",
            "Fix decision by proven bottleneck",
          ],
        },
        hint: {
          ar: "رابط غير مشبع يوجه بحثًا لطبقات أخرى.",
          en: "An unsaturated link directs search to other layers.",
        },
        solution: {
          language: "text",
          code: "Measure: DNS time, app response, firewall CPU, path loss/jitter\nCompare baseline; first saturation = bottleneck\nFix that layer only, remeasure same peak",
          explanation: {
            ar: "قياس طبقات متزامن يمنع ترقية رابط بريء.",
            en: "Simultaneous layered measurement prevents upgrading an innocent link.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أداء إنتاجية وتأخير واهتزاز وفقدان عند تطبيق لا ملصق منفذ.",
      "عنق زجاجة أول نقطة تشبع بقياس ذروة متزامن طبقات.",
      "سعة تخطط بنمو وموسمية وهامش وموعد قبل اختناق.",
      "اختبار حمل بحدود ومراقبة وإيقاف طارئ آمن.",
    ],
    takeawaysEn: [
      "Performance is throughput, delay, jitter, loss at application, not port label.",
      "Bottleneck is first saturation point by simultaneous layered peak measurement.",
      "Capacity plans by growth, seasonality, headroom, timing before choking.",
      "Load testing with limits, monitoring, and safe emergency stop.",
    ],
    glossary: [
      {
        term: "عنق الزجاجة (Bottleneck)",
        definition: {
          ar: "أضيق نقطة بسلسلة تحد أداء كله.",
          en: "Narrowest chain point limiting whole performance.",
        },
      },
      {
        term: "الإنتاجية الفعلية (Throughput)",
        definition: {
          ar: "ما يصل تطبيقًا بعد عبء وازدحام وفقدان.",
          en: "What reaches application after overhead, congestion, loss.",
        },
      },
      {
        term: "هامش أمان (Headroom)",
        definition: {
          ar: "سعة احتياطية فوق ذروة لامتصاص نمو وطفرات.",
          en: "Reserve capacity above peak absorbing growth and bursts.",
        },
      },
      {
        term: "اشتراك زائد (Oversubscription)",
        definition: {
          ar: "نسبة سعة وصول إلى صعود مقبولة بتصميم محسوب.",
          en: "Access-to-uplink capacity ratio accepted by calculated design.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Performance: measure peak layers simultaneously, find first saturation\n! plan capacity by growth+headroom; load-test with limits and stop",
    quiz: [
      {
        questionAr: "رابط 1Gbps بتأخير وفقدان عاليين قد يعطي تطبيقًا أقل من:",
        questionEn:
          "A 1Gbps link with high delay/loss may give an application less than:",
        optionsAr: [
          "رابط 100Mbps نظيف قريب",
          "لا شيء دائمًا",
          "رابط معطل",
          "لاسلكي فقط",
        ],
        optionsEn: [
          "A clean nearby 100Mbps link",
          "Nothing always",
          "A broken link",
          "Wireless only",
        ],
        answer: 0,
        explanationAr: "إنتاجية فعلية تحكمها جودة مسار لا اسم سرعة.",
        explanationEn:
          "Actual throughput is governed by path quality, not speed name.",
      },
      {
        questionAr: "عنق زجاجة يحدد بثقة عبر:",
        questionEn: "Bottleneck is confidently identified by:",
        optionsAr: [
          "تخمين أغلى جهاز",
          "قياس ذروة متزامن طبقات وأول نقطة تشبع",
          "قياس هدوء",
          "سرعة اسمية",
        ],
        optionsEn: [
          "Guessing priciest device",
          "Simultaneous layered peak measurement, first saturation",
          "Quiet measurement",
          "Nominal speed",
        ],
        answer: 1,
        explanationAr: "أدلة متزامنة بزمن شكوى تحدد نقطة حاكمة.",
        explanationEn:
          "Simultaneous evidence at complaint time identifies governing point.",
      },
      {
        questionAr: "ترقية سعة تخطط عندما ذروة تقترب من:",
        questionEn: "Capacity upgrade is planned when peak approaches:",
        optionsAr: [
          "بعد شكاوى فقط",
          "100% انهيار",
          "هامش أمان محدد قبل اختناق بزمن توريد",
          "10%",
        ],
        optionsEn: [
          "Only after complaints",
          "100% collapse",
          "Defined safety headroom before choking, with lead time",
          "10%",
        ],
        answer: 2,
        explanationAr: "نمو وموعد طلب يسبقان اختناقًا متوقعًا.",
        explanationEn: "Growth and order timing precede expected choking.",
      },
      {
        questionAr: "اختبار حمل إنتاج آمن يشترط:",
        questionEn: "Safe production load testing requires:",
        optionsAr: [
          "سرية عن فريق",
          "بلا قياس",
          "حمل أقصى فوري",
          "حدود ومراقبة وإيقاف طارئ ونافذة مخططة",
        ],
        optionsEn: [
          "Secrecy from team",
          "No measurement",
          "Instant maximum load",
          "Limits, monitoring, emergency stop, planned window",
        ],
        answer: 3,
        explanationAr: "اختبار لا يجب أن يصبح حادثًا بنفسه.",
        explanationEn: "A test must not become an incident itself.",
      },
    ],
  },
  {
    slug: "ccnp-high-availability-resilience",
    titleAr:
      "توفر عالٍ ومرونة (High Availability and Resilience): تصميم بلا نقطة فشل واحدة",
    titleEn:
      "High availability and resilience: design with no single point of failure",
    summaryAr:
      "استمرار عمل يقاس بزمن توقف سنوي لا بشعارات: ندرس توفرًا ونسبه، وتكرار أجهزة وروابط وطاقة ومواقع، وتقاربًا سريعًا وكشف فشل، ونسخًا واستعادة وأهداف RTO وRPO، واختبار فشل مخطط وفوضى مضبوطة، مع مختبر Packet Tracer يسقط مكونات تباعًا ويثبت استمرار خدمة وقياس زمن تعافٍ.",
    summaryEn:
      "Business continuity is measured in annual downtime, not slogans: availability percentages, device/link/power/site redundancy, fast convergence and failure detection, backup/restore with RTO and RPO objectives, and planned failure and controlled chaos testing, with a Packet Tracer lab failing components in sequence proving service continuity and measuring recovery time.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3439",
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
      "حساب توفر وزمن توقف سنوي وربطه بكلفة عمل.",
      "تصميم تكرار أجهزة وروابط وطاقة ومسارات بلا نقطة فشل واحدة.",
      "تحديد أهداف زمن استعادة RTO وفقدان بيانات RPO بمتطلبات عمل.",
      "كشف فشل سريع وتقارب محسوب بلا تذبذب متكرر.",
      "إسقاط مكونات تباعًا في Packet Tracer وقياس تعافٍ واستمرار.",
    ],
    objectivesEn: [
      "Calculate availability and annual downtime tied to business cost.",
      "Design device, link, power, and path redundancy with no single point of failure.",
      "Define RTO and RPO objectives by business requirements.",
      "Detect failure fast with calculated convergence and no repeated flapping.",
      "Fail components in sequence in Packet Tracer measuring recovery and continuity.",
    ],
    explanationAr: [
      "توفر 99% يعني 3.65 يوم توقف سنويًا، و99.9% يعني 8.76 ساعة، و99.99% يعني 52 دقيقة. كل تسعة إضافية تكلفة تصميم وتشغيل واختبار متصاعدة، فتختار بحسب كلفة دقيقة توقف عمل لا طموح هندسي مجرد. توفر سلسلة مكونات متسلسلة حاصل ضرب توفرها، وتكرار متوازٍ يرفعه إن كان مستقلًا فعلًا لا نسخة بنفس عطل مشترك.",
      "لا نقطة فشل واحدة (SPOF) بحث منهجي: جهاز، رابط، طاقة، تبريد، مزود، حفرة كابل، خادم مصادقة، DNS، شهادة منتهية، مهندس وحيد يعرف كلمات. تكرار بلا استقلال وهم: مبدّلان على طاقة واحدة، ورابطان بحفرة واحدة، ومركزان بنفس برنامج معطوب. كشف فشل سريع بنبضات وBFD وتقارب محسوب يوازن سرعة تعافٍ ضد تذبذب روابط رفافة.",
      "استعادة تقاس هدفين: زمن استعادة RTO كم نتحمل توقفًا، وفقدان بيانات RPO كم نتحمل رجوعًا زمنيًا. نسخ ومواقع بديلة وخطط تعافٍ تختبر بفشل مخطط وفوضى مضبوطة (Chaos Testing) بحدود ومراقبة وتراجع، لأن خطة لم تختبر افتراض لا قدرة.",
    ],
    explanationEn: [
      "99% availability means 3.65 days annual downtime; 99.9% means 8.76 hours; 99.99% means 52 minutes. Each extra nine costs escalating design, operations, and testing, chosen by business cost per downtime minute, not abstract engineering ambition. Series components' availability multiplies; parallel redundancy raises it only if truly independent, not a copy with the same shared fault.",
      "No single point of failure is a methodical hunt: device, link, power, cooling, provider, cable trench, authentication server, DNS, expired certificate, sole engineer knowing passwords. Redundancy without independence is illusion: two switches on one power feed, two links in one trench, two hubs with the same buggy software. Fast failure detection by hellos and BFD with calculated convergence balances recovery speed against flapping links.",
      "Recovery is measured by two objectives: RTO, how much downtime we tolerate; RPO, how much data-time loss we tolerate. Backups, alternate sites, and recovery plans are tested by planned failure and controlled chaos testing with limits, monitoring, and rollback, because an untested plan is an assumption, not a capability.",
    ],
    sections: [
      {
        title: {
          ar: "بحث نقاط فشل واحدة (SPOF Hunt)",
          en: "Hunting single points of failure",
        },
        paragraphs: {
          ar: [
            "ارسم مسار خدمة حرجة من مستخدم إلى تطبيق وعدّ كل مكون متسلسل: وصول وتوزيع وقلب وحافة ومزود وDNS ومصادقة وطاقة وتبريد. كل مكون وحيد قرار: تكرار مستقل، أو قبول خطر موثق بكلفة، أو إعادة تصميم تلغيه. قائمة SPOF بمالك ومهلة واختبار إثبات لكل تكرار.",
            "تكرار يختبر بسقوط فعلي مخطط: افصل طاقة، عطّل رابطًا، أوقف خادم مصادقة، وقس زمن تعافٍ وأثر مستخدم. تكرار لم يسقط يومًا في اختبار قد لا يعمل يوم حادث.",
          ],
          en: [
            "Draw a critical service path from user to application and count every series component: access, distribution, core, edge, provider, DNS, authentication, power, cooling. Every single component is a decision: independent redundancy, documented accepted risk with cost, or redesign eliminating it. SPOF list with owner, deadline, and proof test per redundancy.",
            "Redundancy is tested by actual planned failure: cut power, disable a link, stop an authentication server, measure recovery time and user impact. Redundancy never failed in a test may not work on incident day.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Availability math\n99%    = 3.65 days/year downtime\n99.9%  = 8.76 hours/year\n99.99% = 52.6 minutes/year\nSeries: A_total = A1 x A2 x ... (each single component drags total)",
          explanation: {
            ar: "تسعات توفر بزمن توقف سنوي وكلفة تصميم متصاعدة.",
            en: "Availability nines by annual downtime and escalating design cost.",
          },
          expectedOutput:
            "99.9% = 8.76 hours/year downtime budget; series components multiplied, weakest link named with its upgrade cost",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: سقوط متتابع (Packet Tracer Lab)",
          en: "Packet Tracer lab: sequential failure",
        },
        paragraphs: {
          ar: [
            "ابنِ شبكة بتكرار توزيع وروابط وبوابات وخدمات مكررة في Packet Tracer. أسقط مكونًا واحدًا كل مرة: رابطًا، مبدّل توزيع، خادم DHCP أو DNS، وقس استمرار خدمة وزمن تعافٍ وفقدان حزم، ثم أعد كل مكون وتحقق من رجوع منظم بلا تذبذب.",
            "وثّق جدول SPOF قبل اختبار وبعده واكتشف نقطة فشل خفية ظهرت أثناء سقوط متتابع وخطط إزالتها.",
          ],
          en: [
            "Build a network with redundant distribution, links, gateways, and services in Packet Tracer. Fail one component at a time—link, distribution switch, DHCP or DNS server—measuring service continuity, recovery time, and packet loss, then restore each and verify orderly return without flapping.",
            "Document an SPOF table before and after testing, discovering a hidden failure point appearing during sequential failure and planning its removal.",
          ],
        },
        table: {
          title: {
            ar: "أهداف تعافٍ (Recovery Objectives)",
            en: "Recovery objectives",
          },
          headers: {
            ar: [
              "الهدف (Objective)",
              "السؤال (Question)",
              "يقود تصميم (Drives Design)",
            ],
            en: ["Objective", "Question", "Drives design"],
          },
          rows: [
            {
              cellsAr: ["RTO", "كم توقف نتحمل؟", "تكرار وتقارب ومواقع بديلة"],
              cellsEn: [
                "RTO",
                "How much downtime tolerated?",
                "Redundancy, convergence, alternate sites",
              ],
            },
            {
              cellsAr: [
                "RPO",
                "كم فقدان بيانات زمني نتحمل؟",
                "تكرار نسخ ومزامنة",
              ],
              cellsEn: [
                "RPO",
                "How much data-time loss tolerated?",
                "Backup frequency and synchronization",
              ],
            },
            {
              cellsAr: [
                "توفر Availability",
                "نسبة خدمة سنوية مطلوبة؟",
                "كلفة تسعات وتكرار مستقل",
              ],
              cellsEn: [
                "Availability",
                "Required annual service percentage?",
                "Nines cost and independent redundancy",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تكرار بلا استقلال (Dependent Redundancy)",
          en: "Dependent redundancy",
        },
        body: {
          ar: "جهازان بطاقة أو حفرة أو برنامج مشترك يسقطان معًا فينهار وهم توفر عالٍ.",
          en: "Two devices sharing power, trench, or software fall together, collapsing the high-availability illusion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطة تعافٍ لم تختبر (Untested Recovery)",
          en: "Untested recovery plan",
        },
        body: {
          ar: "وثيقة استعادة بلا سقوط مخطط وقياس زمن افتراض يكتشف كذبه يوم كارثة.",
          en: "A recovery document without planned failure and timed measurement is an assumption exposed on disaster day.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "شهادة أو مهندس وحيد نقطة فشل (Hidden SPOF)",
          en: "Hidden SPOF: certificate or sole engineer",
        },
        body: {
          ar: "شهادة منتهية أو شخص وحيد يعرف أسرارًا يسقط خدمة كجهاز محترق تمامًا.",
          en: "An expired certificate or sole person knowing secrets drops service exactly like a burnt device.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حساب توفر وتصميم تكرار (Availability Design)",
          en: "Exercise 1: availability and redundancy design",
        },
        prompt: {
          ar: "خدمة أعمال كلفة توقفها عالية وهدف 99.9%. احسب توقفًا سنويًا وصمّم تكرار مستقلًا لأجهزة وروابط وطاقة وخدمات واختبارات سقوط.",
          en: "A business service with high downtime cost and 99.9% target. Calculate annual downtime and design independent redundancy for devices, links, power, services, and failure tests.",
        },
        requirements: {
          ar: [
            "حساب توقف وكلفة تسعة إضافية",
            "قائمة SPOF وتكرار مستقل لكل واحد",
            "اختبارات سقوط بزمن تعافٍ متوقع",
          ],
          en: [
            "Downtime calculation and extra-nine cost",
            "SPOF list with independent redundancy each",
            "Failure tests with expected recovery time",
          ],
        },
        hint: {
          ar: "كل مكون متسلسل وحيد يجر توفر سلسلة كلها.",
          en: "Every single series component drags whole-chain availability.",
        },
        solution: {
          language: "text",
          code: "99.9% = 8.76h/year budget; design dual everything independent\nPower A/B, links diverse trench/provider, dual DNS/AAA/DHCP\nQuarterly planned failure tests with measured RTO",
          explanation: {
            ar: "هدف توفر يترجم تكرارًا مستقلًا واختبارات سقوط دورية.",
            en: "Availability target translates to independent redundancy and periodic failure tests.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أهداف RTO وRPO (Recovery Objectives)",
          en: "Exercise 2: RTO and RPO objectives",
        },
        prompt: {
          ar: "نظام طلبات يتحمل توقف ساعتين وفقدان 15 دقيقة بيانات. صمّم نسخًا ومزامنة وموقعًا بديلًا واختبار استعادة يثبت هدفين.",
          en: "An order system tolerates 2 hours downtime and 15 minutes data loss. Design backup, synchronization, alternate site, and restore test proving both objectives.",
        },
        requirements: {
          ar: [
            "نسخ أو مزامنة بتكرار يحقق RPO",
            "استعادة بزمن أقل من RTO مثبت",
            "اختبار دوري وقياس فعلي لا ادعاء",
          ],
          en: [
            "Backup/sync frequency achieving RPO",
            "Restore faster than RTO, proven",
            "Periodic test with actual measurement, not claim",
          ],
        },
        hint: {
          ar: "RPO يحدد تكرار نسخ، وRTO يحدد سرعة استعادة.",
          en: "RPO sets backup frequency; RTO sets restore speed.",
        },
        solution: {
          language: "text",
          code: "RPO 15min -> sync/backup every <=15min, monitored success\nRTO 2h -> alternate site warm, restore tested <90min\nQuarterly drill: measure actual RTO/RPO vs objectives",
          explanation: {
            ar: "هدفان يقودان تصميمًا واختبارًا دوريًا مقاسًا.",
            en: "Two objectives drive design and measured periodic testing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "توفر تسعات بزمن توقف سنوي وكلفة متصاعدة تختار بعمل.",
      "لا نقطة فشل واحدة بحث منهجي وتكرار مستقل فعلًا.",
      "RTO زمن توقف وRPO فقدان بيانات يقودان نسخًا واستعادة.",
      "تكرار وخطة تعافٍ يثبتان بسقوط مخطط وقياس زمن.",
    ],
    takeawaysEn: [
      "Availability nines by annual downtime and escalating cost, chosen by business.",
      "No SPOF is a methodical hunt and truly independent redundancy.",
      "RTO downtime and RPO data loss drive backup and restore.",
      "Redundancy and recovery plans are proven by planned failure and timed measurement.",
    ],
    glossary: [
      {
        term: "نقطة فشل واحدة (SPOF)",
        definition: {
          ar: "مكون وحيد سقوطه يسقط خدمة كاملة.",
          en: "Single component whose failure drops a whole service.",
        },
      },
      {
        term: "زمن استعادة (RTO)",
        definition: {
          ar: "أقصى توقف متحمل قبل عودة خدمة.",
          en: "Maximum tolerated downtime before service returns.",
        },
      },
      {
        term: "فقدان بيانات (RPO)",
        definition: {
          ar: "أقصى رجوع زمني بيانات متحمل عند استعادة.",
          en: "Maximum tolerated data-time rollback on restore.",
        },
      },
      {
        term: "فوضى مضبوطة (Chaos Testing)",
        definition: {
          ar: "إدخال فشل مخطط بحدود لإثبات مرونة.",
          en: "Introducing planned failure with limits to prove resilience.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! HA: hunt SPOFs, independent redundancy, RTO/RPO by business\n! prove by planned failure tests with measured recovery",
    quiz: [
      {
        questionAr: "توفر 99.9% يعني توقفًا سنويًا تقريبًا:",
        questionEn: "99.9% availability means annual downtime about:",
        optionsAr: ["8.76 ساعة", "3.65 يوم", "صفر", "52 دقيقة"],
        optionsEn: ["8.76 hours", "3.65 days", "Zero", "52 minutes"],
        answer: 0,
        explanationAr: "كل تسعة إضافية تخفض توقفًا بكلفة متصاعدة.",
        explanationEn: "Each extra nine cuts downtime at escalating cost.",
      },
      {
        questionAr: "مبدّلان متكرران على طاقة واحدة تكرارهما:",
        questionEn: "Two redundant switches on one power feed are:",
        optionsAr: [
          "مستقل كامل",
          "وهمي لعطل مشترك يسقطهما معًا",
          "أسرع",
          "أأمن",
        ],
        optionsEn: [
          "Fully independent",
          "Illusory: shared fault drops both",
          "Faster",
          "Safer",
        ],
        answer: 1,
        explanationAr: "استقلال شرط تكرار حقيقي لا عدد أجهزة.",
        explanationEn:
          "Independence is true redundancy's condition, not device count.",
      },
      {
        questionAr: "RPO 15 دقيقة يفرض أساسًا:",
        questionEn: "RPO of 15 minutes mainly forces:",
        optionsAr: [
          "أجهزة أكثر",
          "استعادة أسرع",
          "نسخ أو مزامنة كل 15 دقيقة أو أقل",
          "روابط أسرع",
        ],
        optionsEn: [
          "More devices",
          "Faster restore",
          "Backup/sync every 15 minutes or less",
          "Faster links",
        ],
        answer: 2,
        explanationAr: "فقدان متحمل يحدد تكرار حفظ بيانات.",
        explanationEn: "Tolerated loss sets data-saving frequency.",
      },
      {
        questionAr: "خطة تعافٍ موثوقة تثبت بـ:",
        questionEn: "A trustworthy recovery plan is proven by:",
        optionsAr: [
          "عدد نسخ",
          "وعد فريق",
          "وثيقة جميلة",
          "سقوط مخطط وقياس زمن تعافٍ فعلي",
        ],
        optionsEn: [
          "Backup count",
          "Team promise",
          "Beautiful document",
          "Planned failure and measured actual recovery time",
        ],
        answer: 3,
        explanationAr: "ما لم يختبر افتراض لا قدرة مثبتة.",
        explanationEn: "Untested is assumption, not proven capability.",
      },
    ],
  },
  {
    slug: "ccnp-capstone-enterprise-network",
    titleAr:
      "المشروع الختامي (Capstone): شبكة مؤسسة كاملة من تصميم إلى تشغيل وشهادة",
    titleEn:
      "Capstone: a complete enterprise network from design to operations and certificate",
    summaryAr:
      "مشروع كورس CCNP الختامي الجامع: مؤسسة بمقر ومركز بيانات وأربعة فروع وضيوف وصوت ولاسلكي وسحابة. تصمم وتبني وتؤمن وتؤتمت وتراقب وتختبر سقوطًا وازدحامًا ودخيلًا، في نموذج Packet Tracer متكامل وتقرير احترافي بروبرك 100 نقطة وبوابات وحدات 60%، يثبت جاهزية مهندس شبكات مؤسسية بمهارة عملية موثقة.",
    summaryEn:
      "The integrating CCNP capstone: an enterprise with headquarters, data center, four branches, guests, voice, wireless, and cloud. You design, build, secure, automate, monitor, and test failure, congestion, and intruder scenarios in an integrated Packet Tracer model and professional report with a 100-point rubric and 60% unit gates, proving enterprise network engineer readiness with documented practical skill.",
    duration: "240 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3439",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
      "إتمام وحدات الكورس الأربع وبواباتها باجتياز 60% على الأقل لكل وحدة.",
      "مشاريع وحدات سابقة: حرم وتوجيه وفرع، بملفاتها وتقاريرها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
      "Completion of all four course units and gates at at least 60% each.",
      "Previous unit projects—campus, routing, branch—with their files and reports.",
    ],
    objectivesAr: [
      "تصميم معمارية مؤسسة كاملة بمتطلبات عمل وعنونة وسياسات موثقة.",
      "دمج تبديل وتوجيه وWAN وأمن وQoS ولاسلكي بلا تعارض طبقات.",
      "أتمتة قراءة وتهيئة بمصدر حقيقة ومراقبة بخطوط أساس وتنبيه.",
      "اختبار سقوط وازدحام ودخيل واستعادة بقياسات ونتائج متوقعة.",
      "تسليم نموذج وتقرير بروبرك 100 يثبت جاهزية مهنية قابلة تدقيق.",
    ],
    objectivesEn: [
      "Design a complete enterprise architecture with business requirements, addressing, and documented policy.",
      "Integrate switching, routing, WAN, security, QoS, and wireless without layer conflicts.",
      "Automate reading/configuration by source of truth and monitor with baselines and alerts.",
      "Test failure, congestion, intruder, and recovery with measurements and expected results.",
      "Deliver a model and report by 100-point rubric proving auditable professional readiness.",
    ],
    explanationAr: [
      "المؤسسة: مقر بمركز بيانات وورقة وعمود، أربعة فروع بأحجام مختلفة، مزودا إنترنت، صوت وفيديو، لاسلكي مؤسسي وضيوف، أنظمة أعمال محلية وسحابية، فرع موروث ببروتوكول مختلف، ومهندسون يديرون بأدوار. متطلبات عمل صريحة: توفر 99.9% لخدمات حرجة، صوت واضح ذروة، ضيوف إنترنت فقط، لا إغلاق فرع بسقوط رابط، كشف شذوذ قبل شكاوى، وتغييرات مراجعة بمصدر حقيقة.",
      "تسليمك حزمة مهندس لا ملف محاكاة فقط: وثيقة تصميم بقرارات وبدائل مرفوضة، مخططات وعنونة IPv4/IPv6 وسياسات، نموذج Packet Tracer لمقر وفرعين وحافة وحدود، سكربتات أتمتة قراءة وتقرير، خطة مراقبة وخطوط أساس، سجل اختبارات قبول بسقوط وازدحام ودخيل واستعادة بقياسات، وقائمة مخاطر متبقية وخطة تعميم بقية فروع وتراجع.",
      "روبرك 100: معمارية وتبديل حرم 15، توجيه وحافة BGP وحدود 20، WAN وأمن وهوية ولاسلكي 20، QoS وأداء وسعة 10، أتمتة ومصدر حقيقة 10، مراقبة وتوفر واستعادة 15، اختبارات وتوثيق وقرارات 10. اجتياز وحدات 60% بوابة تقدم، ونجاح ختامي بجودة تصميم وإثبات سقوط لا بعمل ping وحده.",
    ],
    explanationEn: [
      "The enterprise: headquarters with leaf-spine data center, four branches of varying sizes, two internet providers, voice and video, enterprise wireless and guests, local and cloud business systems, an inherited branch on a different protocol, and engineers managing by roles. Explicit business requirements: 99.9% availability for critical services, clear peak voice, guests internet-only, no branch closure on link failure, anomaly detection before complaints, and reviewed changes by source of truth.",
      "Your delivery is an engineer package, not only a simulation file: design document with decisions and rejected alternatives, diagrams, IPv4/IPv6 addressing and policy, Packet Tracer model of HQ, two branches, edge, and boundaries, automation reading/report scripts, monitoring and baseline plan, acceptance test log with failure, congestion, intruder, and recovery measurements, and residual risk list with remaining-branch generalization and rollback plans.",
      "Rubric 100: architecture and campus switching 15, routing/BGP edge/boundaries 20, WAN/security/identity/wireless 20, QoS/performance/capacity 10, automation and source of truth 10, monitoring/availability/recovery 15, tests/documentation/decisions 10. Unit gates at 60% gate progress; capstone success is design quality and failure proof, not ping working alone.",
    ],
    sections: [
      {
        title: {
          ar: "خطة تنفيذ بمراحل واختبارات (Phased Execution)",
          en: "Phased execution with tests",
        },
        paragraphs: {
          ar: [
            "مراحل: متطلبات وتصميم ومراجعة، عنونة وتبديل حرم، توجيه داخلي وحدود، حافة BGP وWAN وأنفاق، أمن وهوية ولاسلكي، QoS وأداء، أتمتة ومصدر حقيقة، مراقبة وخطوط أساس، اختبارات سقوط وازدحام ودخيل واستعادة، تقرير وتعميم. تحقق بعد كل مرحلة باختبار قبول مكتوب قبل مرحلة تالية.",
            "كل قرار ببديل مرفوض وسبب، وكل خطر متبق بمالك ومهلة، وكل اختبار بنتيجة متوقعة وقياس فعلي وفارق مفسر. نموذج يعمل بلا تقرير لا يثبت مهارة، وتقرير بلا نموذج مختبر لا يثبت قدرة.",
          ],
          en: [
            "Phases: requirements/design/review, addressing and campus switching, internal routing and boundaries, BGP edge/WAN/tunnels, security/identity/wireless, QoS/performance, automation/source of truth, monitoring/baselines, failure/congestion/intruder/recovery tests, report and generalization. Verify after each phase by written acceptance test before the next.",
            "Every decision with rejected alternative and reason, every residual risk with owner and deadline, every test with expected result, actual measurement, and explained difference. A working model without report proves no skill; a report without tested model proves no capability.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Capstone deliverables checklist\n[ ] Design doc: requirements, decisions, rejected alternatives, risks\n[ ] Diagrams + IPv4/IPv6 addressing + policy tables\n[ ] Packet Tracer model: HQ + 2 branches + edge + merger boundary\n[ ] Automation: read/report scripts, Git source of truth\n[ ] Monitoring: baselines, alerts, SLO dashboards plan\n[ ] Acceptance log: failure/congestion/intruder/recovery measured",
          explanation: {
            ar: "قائمة تسليم مهندس كاملة لا ملف محاكاة وحده.",
            en: "A complete engineer delivery checklist, not a simulation file alone.",
          },
          expectedOutput:
            "Capstone gate: design doc, diagrams, addressing, Packet Tracer model, automation, monitoring plan, acceptance log — all present",
        },
        table: {
          title: {
            ar: "روبرك ختامي 100 (Capstone Rubric 100)",
            en: "Capstone rubric 100",
          },
          headers: {
            ar: [
              "المعيار (Criterion)",
              "النقاط (Points)",
              "دليل إنجاز (Evidence)",
            ],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وتبديل حرم",
                "15",
                "مخطط وعنونة وجذور وبوابات محاذاة",
              ],
              cellsEn: [
                "Architecture and campus switching",
                "15",
                "Diagram, addressing, aligned roots/gateways",
              ],
            },
            {
              cellsAr: ["توجيه وحافة وحدود", "20", "IGP وBGP مترشح ووسوم حدود"],
              cellsEn: [
                "Routing, edge, boundaries",
                "20",
                "IGP, filtered BGP, boundary tags",
              ],
            },
            {
              cellsAr: [
                "WAN وأمن وهوية ولاسلكي",
                "20",
                "روابط مستقلة وأنفاق وفصل ضيوف",
              ],
              cellsEn: [
                "WAN, security, identity, wireless",
                "20",
                "Independent links, tunnels, guest separation",
              ],
            },
            {
              cellsAr: ["QoS وأداء وسعة", "10", "قياس ذروة وعنق وحساب سعة"],
              cellsEn: [
                "QoS, performance, capacity",
                "10",
                "Peak measurement, bottleneck, capacity math",
              ],
            },
            {
              cellsAr: ["أتمتة ومصدر حقيقة", "10", "سكربتات وGit وانحراف دوري"],
              cellsEn: [
                "Automation and source of truth",
                "10",
                "Scripts, Git, periodic drift",
              ],
            },
            {
              cellsAr: [
                "مراقبة وتوفر واستعادة",
                "15",
                "خطوط أساس وسقوط مقاس وRTO/RPO",
              ],
              cellsEn: [
                "Monitoring, availability, recovery",
                "15",
                "Baselines, measured failure, RTO/RPO",
              ],
            },
            {
              cellsAr: ["اختبارات وتوثيق", "10", "سجل قبول وقرارات ومخاطر"],
              cellsEn: [
                "Tests and documentation",
                "10",
                "Acceptance log, decisions, risks",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: نموذج مؤسسة متكامل (Packet Tracer Lab)",
          en: "Packet Tracer lab: integrated enterprise model",
        },
        paragraphs: {
          ar: [
            "ابنِ في Packet Tracer مقرًا بمركز بيانات وفرعين وحافة مزودين وحدود اندماج وضيوف وصوت ولاسلكي. هيّئ طبقة طبقة مع اختبار قبول بعد كل طبقة، ثم شغّل اختبارات ختامية: سقوط رابط وجهاز ومزود، ازدحام ذروة بصوت، دخيل بلا هوية وضيف نحو إنتاج، واستعادة نسخة تهيئة، بقياسات مقابل متوقع.",
            "وثّق ملف محاكاة وسجل اختبارات وتقييم روبرك بأدلة، وصرّح بحدود محاكاة طبقات فوقية وأتمتة حقيقية بمخططات وسكربتات مكملة.",
          ],
          en: [
            "Build in Packet Tracer headquarters with data center, two branches, dual-provider edge, merger boundary, guests, voice, and wireless. Configure layer by layer with acceptance test after each, then run capstone tests: link/device/provider failure, peak congestion with voice, identity-less intruder and guest toward production, and configuration restore, with measurements versus expected.",
            "Document simulation file, test log, and rubric scoring with evidence; state simulation limits for overlay and real automation with complementary diagrams and scripts.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نموذج يعمل بلا تقرير قرارات (Model Without Decisions)",
          en: "Model without decision report",
        },
        body: {
          ar: "محاكاة تعمل اليوم لا تشرح لماذا اخترت ولا كيف تعمم وتصان؛ تقرير قرارات جزء مهارة.",
          en: "A simulation working today does not explain why you chose or how it generalizes and is maintained; decision report is part of skill.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختبار نجاح فقط بلا سقوط (Success-Only Testing)",
          en: "Success-only testing",
        },
        body: {
          ar: "مشروع لم يسقط رابطًا وجهازًا ومزودًا في اختبار لم يثبت استمرارًا يدعيه تصميمه.",
          en: "A project that never failed a link, device, and provider in testing has not proven the continuity its design claims.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أمن طبقة أخيرة مؤجلة (Security Last)",
          en: "Security as a deferred last layer",
        },
        body: {
          ar: "فصل ضيوف وهوية وترشيح حافة إن أجلت لنهاية مشروع تتعارض مع عنونة وتوجيه بني بلا حدودها.",
          en: "Guest separation, identity, and edge filtering deferred to project end conflict with addressing/routing built without their boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ وتسليم ختامي (Capstone Delivery)",
          en: "Exercise 1: capstone implementation and delivery",
        },
        prompt: {
          ar: "نفّذ نموذج مقر وفرعين وحافة وحدود في Packet Tracer، واكتب تقرير تصميم واختبارات قبول بسقوط وازدحام ودخيل واستعادة، وقيم نفسك بروبرك 100 بأدلة لكل معيار.",
          en: "Implement HQ, two branches, edge, and boundaries in Packet Tracer; write design report and acceptance tests for failure, congestion, intruder, recovery; score yourself by the 100 rubric with evidence per criterion.",
        },
        requirements: {
          ar: [
            "نموذج يعمل بتحقق طبقي موثق",
            "سجل اختبارات بقياسات مقابل متوقع",
            "تقييم ذاتي بروبرك بأدلة لا انطباعات",
          ],
          en: [
            "Working model with documented layered verification",
            "Test log with measurements versus expected",
            "Self-score by rubric with evidence, not impressions",
          ],
        },
        hint: {
          ar: "أدلة لكل نقطة روبرك: مخطط أو جدول أو قياس أو سجل.",
          en: "Evidence for every rubric point: diagram, table, measurement, or log.",
        },
        solution: {
          language: "text",
          code: "Deliver: design doc, diagrams/addressing, Packet Tracer file,\nautomation scripts, monitoring plan, acceptance log measured,\nrubric self-score with evidence links per criterion",
          explanation: {
            ar: "تسليم مهندس متكامل يثبت تصميمًا وبناء واختبارًا وتوثيقًا.",
            en: "Integrated engineer delivery proving design, build, testing, documentation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دفاع تصميم أمام مراجع (Design Defense)",
          en: "Exercise 2: design defense before a reviewer",
        },
        prompt: {
          ar: "حضّر دفاعًا عن قراراتك: بروتوكول داخلي، حافة مزودين، حدود اندماج، QoS على احتياطي، أتمتة قراءة أولًا، توفر 99.9%. لكل قرار بديل مرفوض وسبب واختبار إثبات.",
          en: "Prepare a defense of your decisions: internal protocol, dual-provider edge, merger boundaries, QoS on backup, read-first automation, 99.9% availability. Per decision: rejected alternative, reason, proof test.",
        },
        requirements: {
          ar: [
            "قرار وبديل وسبب واختبار لكل محور",
            "مخاطر متبقية ومالك ومهلة معالجة",
            "خطة تعميم فروع وتراجع مرحلي",
          ],
          en: [
            "Decision, alternative, reason, test per axis",
            "Residual risks with owner and remediation deadline",
            "Branch generalization and phased rollback plan",
          ],
        },
        hint: {
          ar: "مراجع مقتنع بأدلة وقياسات لا بحماس عرض.",
          en: "A reviewer convinced by evidence and measurements, not presentation enthusiasm.",
        },
        solution: {
          language: "text",
          code: "Per decision: chosen / rejected / why / proof test result\nRisks: owner + deadline + interim mitigation\nGeneralize: branch template, phased rollout, rollback per phase",
          explanation: {
            ar: "دفاع تصميم بأدلة يحول مشروعًا إلى جاهزية مهنية.",
            en: "Evidence-based design defense turns a project into professional readiness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ختامي يجمع تبديلًا وتوجيهًا وWAN وأمنًا وQoS وأتمتة ومراقبة.",
      "تسليم مهندس: تصميم ونموذج وسكربتات واختبارات قياس وتقرير.",
      "روبرك 100 بأدلة لكل معيار وبوابات وحدات 60% للتقدم.",
      "سقوط وازدحام ودخيل واستعادة اختبارات إثبات جاهزية حقيقية.",
    ],
    takeawaysEn: [
      "Capstone integrates switching, routing, WAN, security, QoS, automation, monitoring.",
      "Engineer delivery: design, model, scripts, measured tests, report.",
      "100-point rubric with evidence per criterion; 60% unit gates for progress.",
      "Failure, congestion, intruder, and recovery tests prove real readiness.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "مشروع جامع يثبت دمج مهارات كورس كاملة بمنتج واحد.",
          en: "Integrating project proving whole-course skills in one product.",
        },
      },
      {
        term: "بوابة وحدة (Unit Gate)",
        definition: {
          ar: "اختبار اجتياز 60% يفتح وحدة تالية بتقدم موثق.",
          en: "60% pass test opening the next unit with documented progress.",
        },
      },
      {
        term: "دفاع تصميم (Design Defense)",
        definition: {
          ar: "شرح قرارات وبدائل وأدلة أمام مراجع نقدي.",
          en: "Explaining decisions, alternatives, and evidence before a critical reviewer.",
        },
      },
      {
        term: "جاهزية مهنية (Professional Readiness)",
        definition: {
          ar: "قدرة مثبتة تصميم وبناء واختبار وتوثيق بلا إشراف دقيق.",
          en: "Proven ability to design, build, test, and document without close supervision.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Capstone: design -> build layers -> secure -> automate -> monitor\n! prove failure/congestion/intruder/recovery; rubric 100 with evidence",
    quiz: [
      {
        questionAr: "نجاح ختامي CCNP يثبت أساسًا بـ:",
        questionEn: "CCNP capstone success is mainly proven by:",
        optionsAr: [
          "تصميم موثق ونموذج مختبر بسقوط وازدحام ودخيل وقياسات",
          "عدد أجهزة",
          "سرعة روابط اسمية",
          "ping يعمل مرة",
        ],
        optionsEn: [
          "Documented design and model tested by failure, congestion, intruder, measurements",
          "Device count",
          "Nominal link speeds",
          "Ping working once",
        ],
        answer: 0,
        explanationAr: "جاهزية مهنية دمج واختبار وتوثيق لا اتصال لحظي.",
        explanationEn:
          "Professional readiness is integration, testing, documentation—not momentary connectivity.",
      },
      {
        questionAr: "روبرك ختامي أكبر أوزانه مجتمعة لـ:",
        questionEn: "Capstone rubric's largest combined weights go to:",
        optionsAr: [
          "توثيق وحده",
          "توجيه وحافة وأمن وWAN ومراقبة وتوفر",
          "QoS وحده",
          "أتمتة وحدها",
        ],
        optionsEn: [
          "Documentation alone",
          "Routing/edge, security/WAN, monitoring/availability",
          "QoS alone",
          "Automation alone",
        ],
        answer: 1,
        explanationAr: "قلب مؤسسة توجيه آمن مستمر مراقب.",
        explanationEn:
          "Enterprise core is secure, continuous, monitored routing.",
      },
      {
        questionAr: "بوابات وحدات 60% وظيفتها التعليمية:",
        questionEn: "60% unit gates' learning function:",
        optionsAr: [
          "إلغاء مشاريع",
          "عقاب",
          "ضمان إتقان أساس قبل تقدم لوحدة أعمق",
          "تسريع إنهاء",
        ],
        optionsEn: [
          "Canceling projects",
          "Punishment",
          "Ensuring foundation mastery before deeper unit progress",
          "Faster finishing",
        ],
        answer: 2,
        explanationAr: "تقدم بإتقان موثق لا بمشاهدة متسلسلة.",
        explanationEn:
          "Progress by documented mastery, not sequential watching.",
      },
      {
        questionAr: "تقرير ختامي بلا نموذج مختبر أو نموذج بلا تقرير:",
        questionEn:
          "A capstone report without tested model, or model without report:",
        optionsAr: [
          "أفضل من كليهما",
          "يختصر وقتًا بلا أثر",
          "كافٍ دائمًا",
          "كلاهما ناقص إثبات مهارة وقدرة معًا",
        ],
        optionsEn: [
          "Better than both",
          "Saves time without effect",
          "Always sufficient",
          "Both lack combined skill and capability proof",
        ],
        answer: 3,
        explanationAr: "مهندس يصمم ويبني ويختبر ويشرح معًا.",
        explanationEn:
          "An engineer designs, builds, tests, and explains together.",
      },
    ],
  },
];
