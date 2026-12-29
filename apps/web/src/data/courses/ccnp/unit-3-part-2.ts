import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "ccnp-qos-queuing-policing-shaping",
    titleAr: "جودة الخدمة 2 (QoS): طوابير وشرطة وتشكيل وإدارة ازدحام عادلة",
    titleEn:
      "QoS part 2: queuing, policing, shaping, and fair congestion management",
    summaryAr:
      "بعد الوسم تأتي المعاملة عند الازدحام: ندرس طوابير أولوية وضمان سعة CBWFQ وعدالة WFQ، وإسقاطًا مبكرًا عشوائيًا موزونًا WRED يمنع تزامن TCP، وشرطة (Policing) تسقط أو تعيد وسم فائضًا، وتشكيلًا (Shaping) يؤخره بسلاسة، ومواضع كل أداة عند حافة وWAN، مع مختبر Packet Tracer يزدحم رابطًا ويراقب حماية صوت وعدالة بيانات.",
    summaryEn:
      "After marking comes congestion treatment: priority queues, CBWFQ bandwidth assurance and WFQ fairness, weighted random early detection (WRED) preventing TCP synchronization, policing dropping or remarking excess, shaping delaying it smoothly, and each tool's place at edge and WAN, with a Packet Tracer lab congesting a link and watching voice protection and data fairness.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2475",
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
      "بناء سياسة طوابير أولوية صوت وضمان أعمال وافتراضي عادل.",
      "شرح WRED وإسقاط مبكر يمنع امتلاء ذيل وتزامن TCP.",
      "التمييز بين شرطة تسقط وتشكيل يؤخر وموضع كل منهما.",
      "حساب سعات فئات على رابط WAN بلا وعود تتجاوز الرابط.",
      "ازدحام رابط في Packet Tracer وقياس صوت وبيانات بسياسة وبلا.",
    ],
    objectivesEn: [
      "Build queue policy: voice priority, business assurance, fair default.",
      "Explain WRED early drop preventing tail-full and TCP synchronization.",
      "Distinguish policing (drop) from shaping (delay) and each one's place.",
      "Calculate class bandwidths on a WAN link without promises exceeding the link.",
      "Congest a link in Packet Tracer measuring voice/data with and without policy.",
    ],
    explanationAr: [
      "عند ازدحام رابط تتنافس حزم على طوابير خروج: أولوية صارمة (Strict Priority) لصوت بحد معدل تخدمه أولًا دائمًا، وضمان سعة (Bandwidth Guarantee) لفئات أعمال بنسبة أو قيمة عند الازدحام، وافتراضي عادل (Fair Queue) يوزع الباقي بين تدفقات فلا يخنق تدفق ضخم صغارًا. مجموع وعود ضمان لا يتجاوز سعة رابط، وإلا وعود ورقية تنهار عند أول ذروة حقيقية.",
      "طابور ممتلئ يسقط ذيله (Tail Drop) حزمًا كثيرة دفعة فيعيد TCP إرسالها متزامنًا بموجات ازدحام وفراغ. إسقاط مبكر موزون WRED يسقط احتماليًا قبل الامتلاء بحسب فئة وأسبقية إسقاط، فيبطئ مرسلين مبكرًا بسلاسة ويحمي حساسًا. أداة بيانات TCP أساسًا، وصوت UDP لا يبطئ بإسقاط بل يتدهور، فيحمى بطابور وحد لا WRED.",
      "شرطة (Policing) عند وارد حافة تسقط أو تعيد وسم ما تجاوز معدلًا متفقًا فورًا، وتشكيل (Shaping) عند صادر نحو WAN يؤخر فائضًا في طابور ويرسله بمعدل سلس يطابق عقد مزود. شرطة تحمي شبكتك من غيرك، وتشكيل يحمي حركتك من إسقاط مزود أعمى.",
    ],
    explanationEn: [
      "Under link congestion packets compete in output queues: strict priority for rate-bounded voice serves it first always; bandwidth guarantees for business classes by share or value under congestion; fair default distributes the rest among flows so one huge flow does not choke small ones. Total guarantee promises never exceed link capacity, or paper promises collapse at first real peak.",
      "A full queue tail-drops many packets at once, TCP retransmits them synchronized in congestion-and-idle waves. Weighted random early detection drops probabilistically before fullness by class and drop precedence, slowing senders early and smoothly and protecting the sensitive. Mainly a TCP data tool; UDP voice does not slow on drop, it degrades, so it is protected by queue and bound, not WRED.",
      "Policing at edge inbound immediately drops or remarks what exceeds an agreed rate; shaping at outbound toward WAN delays excess in a queue and sends at a smooth rate matching provider contract. Policing protects your network from others; shaping protects your traffic from a provider's blind dropping.",
    ],
    sections: [
      {
        title: {
          ar: "سياسة رابط WAN محسوبة (Calculated WAN Policy)",
          en: "Calculated WAN queue policy",
        },
        paragraphs: {
          ar: [
            "رابط 100Mbps: صوت أولوية بحد 10، وفيديو ضمان 25، وأعمال ضمان 35، وافتراضي عادل بالباقي، وأرشيفي بلا ضمان يسقط أولًا. أرقام من قياس ذروة حقيقي لا أمنيات، ومراجعة ربع سنوية بقياسات طوابير وإسقاطات. سياسة بلا قياس بعد تطبيقها تخمين مستمر.",
            "تشكيل صادر إجمالي بمعدل عقد مزود قبل طوابير فئات، حتى يحدث الازدحام عند جهازك بسياستك لا عند مزود بإسقاط أعمى.",
          ],
          en: [
            "A 100Mbps link: voice priority bounded at 10, video guarantee 25, business guarantee 35, fair default with the rest, scavenger no guarantee dropping first. Numbers from real peak measurement, not wishes, reviewed quarterly by queue/drop measurements. Policy without post-application measurement is continuous guessing.",
            "Shape total outbound at provider contract rate before class queues, so congestion happens at your device under your policy, not at the provider by blind dropping.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "policy-map WAN-OUT\n class VOICE\n  priority 10000\n class VIDEO\n  bandwidth 25000\n  random-detect dscp-based\n class BUSINESS\n  bandwidth 35000\n  random-detect dscp-based\n class class-default\n  fair-queue\n  random-detect\ninterface GigabitEthernet0/0\n service-policy output WAN-OUT\n! Verify\nshow policy-map interface Gi0/0",
          explanation: {
            ar: "أولوية محدودة وضمانات وعدالة وإسقاط مبكر وتحقق بعدادات طوابير.",
            en: "Bounded priority, guarantees, fairness, early drop, queue counter verification.",
          },
          expectedOutput:
            "Class-map: VOICE (match-any)\n  priority 10000 (kbps) 1240 packets, 0 drops\nClass-map: BUSINESS (match-any)\n  bandwidth 35000 (kbps) 98210 packets, 12 drops",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: ازدحام مضبوط (Packet Tracer Lab)",
          en: "Packet Tracer lab: controlled congestion",
        },
        paragraphs: {
          ar: [
            "ابنِ رابط WAN ضيقًا وحركة صوت وبيانات ضخمة ونسخًا احتياطيًا. قس صوتًا بلا سياسة عند ازدحام، ثم طبّق طوابير أولوية وضمان وعدالة وشرطة أرشيفي، وأعد الازدحام نفسه وقارن تأخير صوت وفقدانه وعدالة بيانات وإسقاطات كل فئة.",
            "وثّق أرقام قبل وبعد وفسّر من تألم ولماذا كان ذلك قرار سياسة مقصودًا لا عطلًا.",
          ],
          en: [
            "Build a narrow WAN link with voice, bulk data, and backup traffic. Measure voice without policy under congestion, then apply priority/guarantee/fair queues and scavenger policing, repeat the same congestion, and compare voice delay/loss, data fairness, and per-class drops.",
            "Document before/after numbers explaining who suffered and why that was a deliberate policy decision, not a fault.",
          ],
        },
        table: {
          title: {
            ar: "شرطة مقابل تشكيل (Policing vs Shaping)",
            en: "Policing vs shaping",
          },
          headers: {
            ar: [
              "الأداة (Tool)",
              "الفائض (Excess)",
              "الموضع الشائع (Typical Place)",
            ],
            en: ["Tool", "Excess", "Typical place"],
          },
          rows: [
            {
              cellsAr: [
                "شرطة Policing",
                "يسقط أو يعاد وسمه فورًا",
                "وارد حافة ثقة",
              ],
              cellsEn: [
                "Policing",
                "Dropped or remarked immediately",
                "Trust-edge inbound",
              ],
            },
            {
              cellsAr: [
                "تشكيل Shaping",
                "يؤخر بطابور ويرسل بسلاسة",
                "صادر نحو WAN ومزود",
              ],
              cellsEn: [
                "Shaping",
                "Delayed in queue, sent smoothly",
                "Outbound toward WAN/provider",
              ],
            },
            {
              cellsAr: ["WRED", "إسقاط احتمالي مبكر", "طوابير بيانات TCP"],
              cellsEn: ["WRED", "Probabilistic early drop", "TCP data queues"],
            },
            {
              cellsAr: [
                "أولوية Priority",
                "تخدم أولًا بحد معدل",
                "صوت حساس تأخير",
              ],
              cellsEn: [
                "Priority",
                "Served first, rate-bounded",
                "Delay-sensitive voice",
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
          ar: "وعود ضمان تتجاوز رابطًا (Overpromised Guarantees)",
          en: "Overpromised guarantees",
        },
        body: {
          ar: "ضمانات مجموعها فوق سعة رابط تنهار عند ذروة وتفقد سياسة مصداقيتها عند أول اختبار حقيقي.",
          en: "Guarantees summing above link capacity collapse at peak and policy loses credibility at first real test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تشكيل بلا طوابير فئات (Shaping Without Classes)",
          en: "Shaping without class queues",
        },
        body: {
          ar: "تشكيل إجمالي وحده يؤخر صوتًا ونسخًا بسواء عند ازدحام طابوره؛ فئات داخل تشكيل لازمة.",
          en: "Aggregate shaping alone delays voice and backup alike in its queue; classes inside shaping are required.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "شرطة غائبة عند وارد ضيوف (No Guest Policing)",
          en: "No guest policing",
        },
        body: {
          ar: "ضيوف أو أرشيفي بلا حد معدل يفيضون رابطًا ويخنقون أعمالًا رغم طوابير صادرة سليمة.",
          en: "Guests or scavenger without rate bound flood a link and choke business despite healthy outbound queues.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حساب سياسة رابط 50Mbps (50Mbps Policy)",
          en: "Exercise 1: 50Mbps link policy",
        },
        prompt: {
          ar: "رابط 50Mbps: صوت ذروة 4، فيديو 12، أعمال 20، بقية افتراضي وأرشيفي. صمّم طوابير وحدودًا وتشكيل عقد وقياسات مراجعة.",
          en: "A 50Mbps link: voice peak 4, video 12, business 20, rest default/scavenger. Design queues, bounds, contract shaping, and review measurements.",
        },
        requirements: {
          ar: [
            "أرقام لا تتجاوز سعة رابط عند ازدحام",
            "شرطة أرشيفي وتشكيل صادر إجمالي",
            "مؤشرات قياس نجاح سياسة",
          ],
          en: [
            "Numbers not exceeding link capacity under congestion",
            "Scavenger policing and total outbound shaping",
            "Policy success measurement indicators",
          ],
        },
        hint: {
          ar: "اترك هامشًا لافتراضي حتى لا يموت عند ذروة.",
          en: "Leave headroom for default so it does not die at peak.",
        },
        solution: {
          language: "text",
          code: "Shape total 48Mbps (contract), voice priority 5 policed\nVideo guarantee 12, business 20, default fair remainder\nScavenger policed 2Mbps, drops first; review drops/jitter monthly",
          explanation: {
            ar: "حساب واقعي بهامش وقياس مراجعة دوري.",
            en: "Realistic calculation with headroom and periodic measurement review.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص إسقاطات أعمال (Business Drops)",
          en: "Exercise 2: diagnose business drops",
        },
        prompt: {
          ar: "فئة أعمال تسقط حزمًا عند ذروة رغم ضمان معلن. شخّص: مجموع وعود، تصنيف، حد أولوية، تشكيل مزود.",
          en: "Business class drops packets at peak despite declared guarantee. Diagnose: promise sum, classification, priority bound, provider shaping.",
        },
        requirements: {
          ar: [
            "فحص عدادات طوابير كل فئة",
            "حساب وعود مقابل سعة فعلية",
            "إصلاح أرقام أو تصنيف وإثبات ذروة",
          ],
          en: [
            "Check every class queue counters",
            "Calculate promises versus actual capacity",
            "Fix numbers or classification, prove at peak",
          ],
        },
        hint: {
          ar: "ضمان لا يعمل إلا إذا صنفت الحركة داخله فعلًا.",
          en: "A guarantee works only if traffic is actually classified into it.",
        },
        solution: {
          language: "ios",
          code: "show policy-map interface Gi0/0\n! Check BUSINESS packets/drops and VOICE priority consumption\n! Recalculate guarantees <= shaped rate, fix classification ACLs",
          explanation: {
            ar: "عدادات فئات تكشف وعدًا ورقيًا أو تصنيفًا غائبًا.",
            en: "Class counters reveal paper promise or missing classification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طوابير تقرر من يتألم: أولوية صوت وضمان أعمال وعدالة افتراضي.",
      "WRED يبطئ TCP مبكرًا بسلاسة ويمنع تزامن إسقاط ذيل.",
      "شرطة تسقط عند وارد وتشكيل يؤخر عند صادر نحو مزود.",
      "وعود ضمان محسوبة على سعة رابط وقياس مراجعة دوري.",
    ],
    takeawaysEn: [
      "Queues decide who suffers: voice priority, business guarantee, fair default.",
      "WRED slows TCP early and smoothly, preventing tail-drop synchronization.",
      "Policing drops inbound; shaping delays outbound toward provider.",
      "Guarantee promises calculated on link capacity with periodic measurement review.",
    ],
    glossary: [
      {
        term: "طابور أولوية (Priority Queue)",
        definition: {
          ar: "يخدم فئة حساسة أولًا بحد معدل حامٍ.",
          en: "Serves a sensitive class first with protective rate bound.",
        },
      },
      {
        term: "إسقاط مبكر (WRED)",
        definition: {
          ar: "إسقاط احتمالي قبل امتلاء يبطئ TCP بسلاسة.",
          en: "Probabilistic pre-full drop slowing TCP smoothly.",
        },
      },
      {
        term: "الشرطة (Policing)",
        definition: {
          ar: "إسقاط أو إعادة وسم فائض معدل فورًا.",
          en: "Immediately dropping or remarking rate excess.",
        },
      },
      {
        term: "التشكيل (Shaping)",
        definition: {
          ar: "تأخير فائض بطابور وإرساله بمعدل سلس.",
          en: "Delaying excess in queue and sending at smooth rate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! QoS queues: bounded priority, guarantees <= link, fair default, WRED\n! police inbound excess, shape outbound to contract; measure drops",
    quiz: [
      {
        questionAr: "شرطة Policing تعالج فائض معدل بـ:",
        questionEn: "Policing handles rate excess by:",
        optionsAr: [
          "إسقاط أو إعادة وسم فورية",
          "تشفير",
          "إعادة توجيه",
          "تأخير سلس",
        ],
        optionsEn: [
          "Immediate drop or remark",
          "Encryption",
          "Rerouting",
          "Smooth delay",
        ],
        answer: 0,
        explanationAr: "شرطة حارس حد فوري لا طابور انتظار.",
        explanationEn:
          "Policing is an instant boundary guard, not a waiting queue.",
      },
      {
        questionAr: "تشكيل Shaping نحو مزود WAN هدفه:",
        questionEn: "Shaping toward a WAN provider aims to:",
        optionsAr: [
          "إسقاط صوت",
          "إرسال سلس بمعدل عقد فيحدث ازدحام بسياستك",
          "إلغاء طوابير",
          "زيادة سعة",
        ],
        optionsEn: [
          "Drop voice",
          "Send smoothly at contract rate so congestion follows your policy",
          "Cancel queues",
          "Increase capacity",
        ],
        answer: 1,
        explanationAr: "ازدحام عند جهازك بفئاتك أهون من إسقاط مزود أعمى.",
        explanationEn:
          "Congestion at your device under your classes beats provider blind dropping.",
      },
      {
        questionAr: "WRED يفيد أساسًا حركة:",
        questionEn: "WRED mainly benefits traffic:",
        optionsAr: ["إدارة", "صوت UDP", "بيانات TCP بإبطاء مبكر سلس", "بث عام"],
        optionsEn: [
          "Management",
          "UDP voice",
          "TCP data by smooth early slowing",
          "Broadcast",
        ],
        answer: 2,
        explanationAr: "TCP يستجيب إسقاطًا مبكرًا بتخفيف إرسال.",
        explanationEn: "TCP responds to early drop by easing sending.",
      },
      {
        questionAr: "ضمانات فئات مجموعها فوق سعة رابط نتيجتها عند ذروة:",
        questionEn:
          "Class guarantees summing above link capacity at peak result in:",
        optionsAr: [
          "أولوية للجميع",
          "لا ازدحام",
          "سعة إضافية",
          "وعود ورقية تنهار وإسقاطات غير متوقعة",
        ],
        optionsEn: [
          "Priority for everyone",
          "No congestion",
          "Extra capacity",
          "Paper promises collapse with unexpected drops",
        ],
        answer: 3,
        explanationAr: "حساب وعود على سعة حقيقية شرط سياسة صادقة.",
        explanationEn:
          "Calculating promises on real capacity is honest policy's condition.",
      },
    ],
  },
  {
    slug: "ccnp-enterprise-wireless",
    titleAr:
      "لاسلكي مؤسسي (Enterprise Wireless): وحدات تحكم WLC وتجوال وأمن WPA3 وتصميم تغطية",
    titleEn:
      "Enterprise wireless: WLC controllers, roaming, WPA3 security, and coverage design",
    summaryAr:
      "Wi-Fi مؤسسي ليس نقاط وصول منزلية كثيرة: ندرس معمارية وحدة تحكم WLC ونقاط خفيفة CAPWAP، وتخطيط قنوات وقدرة وتغطية وسعة، وتجوالًا سريعًا 802.11r، وأمن WPA3 Enterprise بـ802.1X وشبكات ضيوف معزولة، مع مختبر Packet Tracer يبني شبكة لاسلكية مؤسسية بمتحكم وشبكتين منفصلتين.",
    summaryEn:
      "Enterprise Wi-Fi is not many home access points: WLC controller architecture with lightweight CAPWAP access points, channel/power/coverage/capacity planning, fast roaming 802.11r, WPA3 Enterprise security with 802.1X and isolated guest networks, with a Packet Tracer lab building an enterprise wireless network with controller and two separated SSIDs.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc5415",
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
      "شرح معمارية WLC ونقاط خفيفة وأنفاق CAPWAP ومركزية سياسة.",
      "تخطيط قنوات وقدرة وتغطية وسعة بمسح موقع لا تخمين.",
      "تطبيق تجوال سريع وأمن WPA3 Enterprise بهوية مستخدم.",
      "فصل شبكة ضيوف لاسلكية عن إنتاج بVLAN وسياسات.",
      "بناء لاسلكي مؤسسي في Packet Tracer بمتحكم وشبكتين والتحقق.",
    ],
    objectivesEn: [
      "Explain WLC architecture, lightweight APs, CAPWAP tunnels, and central policy.",
      "Plan channels, power, coverage, and capacity by site survey, not guessing.",
      "Apply fast roaming and WPA3 Enterprise with user identity.",
      "Separate guest wireless from production by VLAN and policy.",
      "Build enterprise wireless in Packet Tracer with controller and two SSIDs and verify.",
    ],
    explanationAr: [
      "نقطة وصول منزلية تدير نفسها، ومؤسسة بمئات نقاط تحتاج عقلًا مركزيًا: وحدة تحكم لاسلكية WLC تدير نقاطًا خفيفة (Lightweight APs) عبر أنفاق CAPWAP، توزع شبكات SSID وسياسات أمن وقنوات وقدرة، وتراقب تداخلًا وتجوالًا. تغيير سياسة مرة واحدة يصل كل نقاط، ومراقبة مركزية تكشف نقطة ميتة أو متداخلة قبل شكاوى.",
      "تصميم لاسلكي توازن تغطية وسعة: إشارة قوية بلا سعة تعني مستخدمين كثيرين على قناة واحدة بطيئة، وقدرة إرسال عالية تصنع خلايا عملاقة متداخلة وتجوالًا كسولًا. مسح موقع (Site Survey) بقنوات غير متداخلة في 5GHz وقدرة مدروسة وخلايا صغيرة كثيرة بسعة، لا نقاط قليلة صارخة. جدران ومواد وازدحام جيران متغيرات حقيقية لا خرائط نظرية.",
      "أمن مؤسسي WPA3 Enterprise بمصادقة 802.1X لكل مستخدم أو جهاز وشهادات، لا كلمة مرور مشتركة تتسرب مع كل مغادر. تجوال سريع 802.11r ينقل جلسة صوت بين نقاط بلا إعادة مصادقة كاملة متقطعة. ضيوف SSID منفصلة بVLAN إنترنت فقط وبوابة قبول وحدود معدل، وإدارة WLC من شبكة إدارة فقط.",
    ],
    explanationEn: [
      "A home access point manages itself; an enterprise with hundreds needs a central brain: a wireless LAN controller (WLC) managing lightweight APs via CAPWAP tunnels, distributing SSIDs, security policy, channels, and power, monitoring interference and roaming. One policy change reaches all APs; central monitoring exposes a dead or interfering AP before complaints.",
      "Wireless design balances coverage and capacity: strong signal without capacity means many users on one slow channel; high transmit power creates giant overlapping cells and lazy roaming. Site survey with non-overlapping 5GHz channels, considered power, and many small capacity cells—not few shouting APs. Walls, materials, and neighbor congestion are real variables, not theoretical maps.",
      "Enterprise security is WPA3 Enterprise with 802.1X authentication per user or device and certificates, not a shared password leaking with every leaver. Fast roaming 802.11r moves a voice session between APs without full reauthentication gaps. Guest SSID separated by internet-only VLAN, acceptance portal, and rate limits; WLC management from management network only.",
    ],
    sections: [
      {
        title: {
          ar: "مسح موقع قبل شراء نقاط (Survey Before Buying)",
          en: "Site survey before buying APs",
        },
        paragraphs: {
          ar: [
            "قس إشارة وضوضاء وقنوات جيران ومواد جدران في مواقع عمل حقيقية بأوقات ذروة، وحدد كثافة مستخدمين وتطبيقات لكل منطقة. قاعة اجتماعات بمئة جهاز تحتاج سعة قنوات لا تغطية فقط، وممر يحتاج تغطية تجوال صوت متصلة بلا فجوات.",
            "وثّق خطة قنوات وقدرة ومواضع نقاط وارتفاعها، وتحقق بعد تركيب بمسح تحقق (Validation Survey) وتجوال صوت حي، لا بانطباع إشارة هاتف واحد.",
          ],
          en: [
            "Measure signal, noise, neighbor channels, and wall materials in real work locations at peak times; determine user density and applications per area. A hundred-device meeting hall needs channel capacity, not only coverage; a corridor needs continuous voice-roaming coverage without gaps.",
            "Document channel/power/AP placement and height plan, and verify after installation with a validation survey and live voice roaming, not one phone's signal impression.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Wireless design checklist\nSurvey: signal/noise/neighbors/materials at peak\nCapacity: users+apps per area -> small cells, 5GHz channels\nSecurity: WPA3-Enterprise 802.1X, guest SSID isolated VLAN\nRoaming: 802.11r voice, validate by walking call test",
          explanation: {
            ar: "مسح وسعة وأمن هوية وتجوال متحقق بمكالمة ماشية.",
            en: "Survey, capacity, identity security, roaming validated by walking call.",
          },
          expectedOutput:
            "Survey passed: -65 dBm or better in work areas, WPA3-Enterprise on staff SSID, guest isolated, roaming call unbroken",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: متحكم وشبكتان (Packet Tracer Lab)",
          en: "Packet Tracer lab: controller and two SSIDs",
        },
        paragraphs: {
          ar: [
            "ابنِ وحدة تحكم WLC ونقطتي وصول خفيفتين ومستخدمين لاسلكيين. عرّف SSID إنتاج بمصادقة مؤسسية وSSID ضيوف معزولة، واربط كلًا بـVLAN وسياسة، وتحقق من اتصال إنتاج بخادم داخلي وعجز ضيف عنه ووصوله إنترنت فقط.",
            "حرّك مستخدم صوت بين نقطتين وراقب تجوالًا واستمرار جلسة، ووثّق قنوات وقدرة وإشارة عند نقاط قياس.",
          ],
          en: [
            "Build a WLC, two lightweight APs, and wireless users. Define production SSID with enterprise authentication and isolated guest SSID, bind each to VLAN and policy, verify production reaching an internal server and guest unable to, reaching internet only.",
            "Move a voice user between APs watching roaming and session continuity; document channels, power, and signal at measurement points.",
          ],
        },
        table: {
          title: {
            ar: "شبكات لاسلكية (Wireless Networks)",
            en: "Wireless networks",
          },
          headers: {
            ar: ["SSID", "الهوية (Identity)", "الوصول (Access)"],
            en: ["SSID", "Identity", "Access"],
          },
          rows: [
            {
              cellsAr: [
                "إنتاج Production",
                "802.1X مستخدم/جهاز",
                "أنظمة داخلية بسياسة قسم",
              ],
              cellsEn: [
                "Production",
                "802.1X user/device",
                "Internal systems by department policy",
              ],
            },
            {
              cellsAr: ["ضيوف Guests", "بوابة قبول", "إنترنت فقط بحد معدل"],
              cellsEn: [
                "Guests",
                "Acceptance portal",
                "Internet only, rate-limited",
              ],
            },
            {
              cellsAr: ["أجهزة IoT", "شهادة/MAB مقيد", "شبكة أجهزة ضيقة فقط"],
              cellsEn: [
                "IoT devices",
                "Certificate/restricted MAB",
                "Narrow device network only",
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
          ar: "قدرة إرسال قصوى دائمًا (Maximum Power)",
          en: "Maximum transmit power always",
        },
        body: {
          ar: "خلايا عملاقة متداخلة وتجوال كسول وتداخل قنوات؛ قدرة مدروسة وخلايا صغيرة بسعة أفضل.",
          en: "Giant overlapping cells, lazy roaming, channel interference; considered power and small capacity cells are better.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كلمة مرور Wi-Fi مشتركة مؤسسية (Shared Wi-Fi Password)",
          en: "Shared enterprise Wi-Fi password",
        },
        body: {
          ar: "تتسرب مع كل مغادر ولا تلغى فرديًا ولا تعرف من دخل؛ هوية 802.1X لكل مستخدم.",
          en: "It leaks with every leaver, cannot revoke individually, and does not know who entered; 802.1X identity per user.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "ضيوف على VLAN إنتاج (Guests on Production)",
          en: "Guests on production VLAN",
        },
        body: {
          ar: "SSID ضيوف بلا فصل شبكي يعني زائرًا يجاور خوادم شركة من هاتفه.",
          en: "A guest SSID without network separation puts a visitor beside company servers from their phone.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم لاسلكي مكتب (Office Wireless Design)",
          en: "Exercise 1: office wireless design",
        },
        prompt: {
          ar: "مكتب 3 طوابق و300 موظف وقاعات اجتماعات وصوت لاسلكي وضيوف. صمّم مسحًا ونقاطًا وقنوات وقدرة وSSID وأمنًا وتجوالًا.",
          en: "A 3-floor office, 300 employees, meeting halls, wireless voice, and guests. Design survey, APs, channels, power, SSIDs, security, and roaming.",
        },
        requirements: {
          ar: [
            "خطة مسح وسعة لكل منطقة",
            "قنوات وقدرة وخلايا مبررة",
            "هوية إنتاج وفصل ضيوف وتجوال صوت",
          ],
          en: [
            "Survey and capacity plan per area",
            "Justified channels, power, cells",
            "Production identity, guest separation, voice roaming",
          ],
        },
        hint: {
          ar: "قاعات كثيفة سعة قنوات، وممرات تغطية تجوال.",
          en: "Dense halls need channel capacity; corridors roaming coverage.",
        },
        solution: {
          language: "text",
          code: "Survey peak + materials; 5GHz small cells, planned channels/power\nWPA3-Ent 802.1X prod, guest isolated rate-limited\n802.11r voice roaming, validation walking-call survey",
          explanation: {
            ar: "تصميم بمسح وسعة وهوية وتجوال متحقق.",
            en: "Design by survey, capacity, identity, validated roaming.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص تجوال صوت متقطع (Roaming Gaps)",
          en: "Exercise 2: diagnose choppy voice roaming",
        },
        prompt: {
          ar: "مكالمة لاسلكية تتقطع عند انتقال بين طابقين. شخّص إشارة وتداخلًا وقدرة وتجوالًا سريعًا ومصادقة.",
          en: "A wireless call chops moving between floors. Diagnose signal, interference, power, fast roaming, and authentication.",
        },
        requirements: {
          ar: [
            "قياس إشارة عند نقطة انتقال",
            "فحص 802.11r وإعادة مصادقة",
            "إصلاح خلايا/قنوات وإثبات مكالمة ماشية",
          ],
          en: [
            "Signal measurement at transition point",
            "Check 802.11r and reauthentication",
            "Fix cells/channels, prove by walking call",
          ],
        },
        hint: {
          ar: "فجوة تغطية أو إعادة مصادقة بطيئة أشهر سببين.",
          en: "Coverage gap or slow reauthentication are the two famous causes.",
        },
        solution: {
          language: "text",
          code: "Measure RSSI/noise at stairwell, check channel overlap\nEnable 802.11r, adjust power/cell overlap for roaming\nValidate: walking voice call across floors, no audible gap",
          explanation: {
            ar: "تجوال يثبت بمكالمة ماشية لا بخريطة نظرية.",
            en: "Roaming is proven by a walking call, not a theoretical map.",
          },
        },
      },
    ],
    takeawaysAr: [
      "WLC عقل مركزي لنقاط خفيفة وسياسة ومراقبة موحدة.",
      "تصميم لاسلكي مسح وسعة وقنوات وقدرة مدروسة لا صراخ إشارة.",
      "WPA3 Enterprise هوية فردية وفصل ضيوف وتجوال سريع صوت.",
      "تحقق بمسح بعد تركيب ومكالمة ماشية حية.",
    ],
    takeawaysEn: [
      "WLC is the central brain for lightweight APs, unified policy and monitoring.",
      "Wireless design is survey, capacity, channels, considered power—not signal shouting.",
      "WPA3 Enterprise individual identity, guest separation, fast voice roaming.",
      "Verify by post-install survey and live walking call.",
    ],
    glossary: [
      {
        term: "وحدة تحكم لاسلكية (WLC)",
        definition: {
          ar: "عقل مركزي يدير نقاط وصول خفيفة وسياساتها.",
          en: "Central brain managing lightweight APs and their policies.",
        },
      },
      {
        term: "نفق CAPWAP (CAPWAP Tunnel)",
        definition: {
          ar: "قناة تحكم وبيانات بين نقطة خفيفة ومتحكم.",
          en: "Control/data channel between lightweight AP and controller.",
        },
      },
      {
        term: "مسح موقع (Site Survey)",
        definition: {
          ar: "قياس إشارة وضوضاء ومواد قبل تصميم لاسلكي.",
          en: "Measuring signal, noise, materials before wireless design.",
        },
      },
      {
        term: "تجوال سريع (Fast Roaming)",
        definition: {
          ar: "انتقال جلسة بين نقاط بلا إعادة مصادقة متقطعة.",
          en: "Session moving between APs without reauthentication gaps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Enterprise wireless: WLC + lightweight APs, survey capacity design\n! WPA3-Ent identity, guest isolated, 802.11r roaming validated live",
    quiz: [
      {
        questionAr: "قاعة بمئة جهاز إشارة قوية وبطء شديد. المشكلة غالبًا:",
        questionEn:
          "A hall with 100 devices, strong signal, severe slowness. Likely problem:",
        optionsAr: ["سعة قناة واحدة مزدحمة", "كلمة مرور", "DNS", "تغطية"],
        optionsEn: [
          "One congested channel's capacity",
          "Password",
          "DNS",
          "Coverage",
        ],
        answer: 0,
        explanationAr: "إشارة قوية لا تعني سعة كافية لكثافة مستخدمين.",
        explanationEn:
          "Strong signal does not mean enough capacity for user density.",
      },
      {
        questionAr: "أمن لاسلكي مؤسسي صحيح؟",
        questionEn: "Correct enterprise wireless security?",
        optionsAr: [
          "كلمة مرور مشتركة للجميع",
          "WPA3 Enterprise بهوية 802.1X فردية",
          "SSID مخفية فقط",
          "بلا تشفير",
        ],
        optionsEn: [
          "Shared password for all",
          "WPA3 Enterprise with individual 802.1X identity",
          "Hidden SSID only",
          "No encryption",
        ],
        answer: 1,
        explanationAr: "هوية قابلة لإلغاء فردي وتدقيق دخول.",
        explanationEn: "Identity individually revocable with entry audit.",
      },
      {
        questionAr: "قدرة إرسال قصوى لكل نقاط تؤدي غالبًا إلى:",
        questionEn: "Maximum transmit power on all APs usually causes:",
        optionsAr: [
          "بطارية أفضل",
          "سعة أعلى دائمًا",
          "خلايا متداخلة وتجوال كسول وتداخل",
          "أمن أعلى",
        ],
        optionsEn: [
          "Better battery",
          "Always higher capacity",
          "Overlapping cells, lazy roaming, interference",
          "Higher security",
        ],
        answer: 2,
        explanationAr: "خلايا صغيرة مدروسة بسعة أفضل من صراخ متداخل.",
        explanationEn:
          "Considered small capacity cells beat overlapping shouting.",
      },
      {
        questionAr: "SSID ضيوف آمنة تشترط:",
        questionEn: "A safe guest SSID requires:",
        optionsAr: [
          "كلمة سرية",
          "إخفاء اسم",
          "نفس VLAN إنتاج",
          "فصل شبكي إنترنت فقط وحد معدل",
        ],
        optionsEn: [
          "Secret password",
          "Hidden name",
          "Same production VLAN",
          "Network separation, internet only, rate limit",
        ],
        answer: 3,
        explanationAr: "فصل شبكي حقيقي لا اسم شبكة مختلف فقط.",
        explanationEn:
          "Real network separation, not merely a different SSID name.",
      },
    ],
  },
  {
    slug: "ccnp-network-assurance",
    titleAr:
      "ضمان الشبكة ومراقبتها (Network Assurance): SNMP وNetFlow وسجلات وخطوط أساس",
    titleEn: "Network assurance: SNMP, NetFlow, logs, and baselines",
    summaryAr:
      "شبكة لا تراقب تتعطل بمفاجآت: ندرس SNMPv3 واستطلاعًا وفخاخًا، وتدفقات NetFlow/IPFIX من يتكلم مع من وبكم، وسجلات مركزية Syslog بمستويات وختم زمني، وخطوط أساس أداء وعتبات تنبيه ذكية، ولوحات صحة وSLO، مع مختبر Packet Tracer يجمع تدفقات وسجلات ويكشف حركة شاذة بخط أساس.",
    summaryEn:
      "An unmonitored network fails by surprise: SNMPv3 polling and traps, NetFlow/IPFIX flows—who talks to whom and how much—central Syslog with severities and timestamps, performance baselines and smart alert thresholds, health dashboards and SLOs, with a Packet Tracer lab collecting flows and logs and detecting anomalous traffic against a baseline.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc7011",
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
      "بناء مراقبة SNMPv3 باستطلاع وفخاخ آمنة بلا مجتمعات صريحة.",
      "استخدام NetFlow لمعرفة متكلمين وتطبيقات وحجم حركة.",
      "تجميع سجلات مركزية بمستويات وختم زمني وحفظ قابل لتدقيق.",
      "بناء خطوط أساس وعتبات تنبيه تقلل ضوضاء وتكشف شذوذًا.",
      "جمع تدفقات وسجلات في Packet Tracer وكشف حركة شاذة.",
    ],
    objectivesEn: [
      "Build SNMPv3 monitoring with secure polling and traps, no plaintext communities.",
      "Use NetFlow to know talkers, applications, and traffic volume.",
      "Centralize logs with severities, timestamps, and auditable retention.",
      "Build baselines and alert thresholds reducing noise and detecting anomalies.",
      "Collect flows and logs in Packet Tracer and detect anomalous traffic.",
    ],
    explanationAr: [
      "مراقبة شبكة ثلاث عيون: حالة أجهزة وواجهات باستطلاع SNMP وفخاخ أحداث، وحركة فعلية بتدفقات NetFlow/IPFIX تلخص من تكلم مع من وبأي منفذ وكم بايت ومتى، وأحداث وسجلات Syslog مركزية تخبر ما تغير وما فشل ومتى. عين واحدة تكذب أو تعمى: واجهة حية بلا حركة، وحركة بلا سجل تغيير، وسجل بلا خط أساس يقارن به.",
      "SNMPv3 بمصادقة وتشفير ومستخدمين بأدوار، لا مجتمعات صريحة تقرأ وتكتب. استطلاع دوري لرسم اتجاهات سعة وأخطاء، وفخاخ فورية لأحداث حرجة، وعتبات بعلم خط أساس: رابط يبلغ 80% ظهرًا كل يوم طبيعي، ونفسه فجرًا شذوذ يستحق تنبيهًا. تنبيه بلا إجراء واضح ضوضاء تعلم فريقًا تجاهل كل شيء.",
      "خطوط أساس (Baselines) ذاكرة شبكة صحية: تأخير وفقدان وسعة وأخطاء بزمن ذروة وهدوء، تقارن بها أعطال وتخطط سعة وتثبت أثر تغيير. لوحات صحة بمؤشرات خدمة SLO لا رسوم أجهزة فقط: نجاح اتصال فروع، وجودة صوت، وزمن استجابة أنظمة أعمال.",
    ],
    explanationEn: [
      "Network monitoring has three eyes: device/interface state by SNMP polling and event traps; actual traffic by NetFlow/IPFIX flows summarizing who talked to whom, which port, how many bytes, when; and central Syslog events telling what changed, failed, and when. One eye lies or blinds: a live interface with no traffic, traffic with no change log, a log with no baseline to compare.",
      "SNMPv3 with authentication, encryption, and role users—not plaintext read/write communities. Periodic polling graphs capacity and error trends; immediate traps for critical events; thresholds informed by baseline: a link at 80% every midday is normal, the same at dawn is anomaly worth alerting. An alert without a clear action is noise teaching the team to ignore everything.",
      "Baselines are a healthy network's memory: delay, loss, capacity, errors at peak and quiet, against which faults compare, capacity plans, and change effects prove. Health dashboards by service SLO indicators, not only device graphs: branch connectivity success, voice quality, business-system response time.",
    ],
    sections: [
      {
        title: {
          ar: "تنبيهات قابلة لتصرف (Actionable Alerts)",
          en: "Actionable alerts",
        },
        paragraphs: {
          ar: [
            "كل تنبيه بمالك وإجراء أول وخطورة وسياق خط أساس ورابط لوحة وسجل. تجميع تنبيهات عطل واحد وكبح تكرار يمنعان عاصفة رسائل تخفي السبب الجذري. مراجعة شهرية لتنبيهات كاذبة ومهملة تحذف ضوضاء وتضيف كشفًا ناقصًا.",
            "سجلات مركزية بختم زمني متزامن NTP وحفظ محمي من تعديل وحقول موحدة قابلة بحث، لأن تحقيق حادث بعد شهر يحتاج ذاكرة لا انطباعات.",
          ],
          en: [
            "Every alert with owner, first action, severity, baseline context, dashboard and log links. Grouping one fault's alerts and suppressing repeats prevent message storms hiding root cause. Monthly review of false and ignored alerts removes noise and adds missing detection.",
            "Central logs with NTP-synchronized timestamps, tamper-protected retention, and uniform searchable fields, because investigating an incident a month later needs memory, not impressions.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "snmp-server group NETOPS v3 priv read NETOPS-VIEW\nsnmp-server user monitor NETOPS v3 auth sha <vault> priv aes 128 <vault>\nflow exporter COLLECTOR\n destination 10.200.0.20\n transport udp 2055\nlogging host 10.200.0.30\nlogging trap informational\nntp server 10.200.0.10\n! Verify\nshow snmp user\nshow flow exporter statistics",
          explanation: {
            ar: "مراقبة وتدفقات وسجلات ووقت متزامن بأسرار من خزنة.",
            en: "Monitoring, flows, logs, synchronized time with vaulted secrets.",
          },
          expectedOutput:
            "Flow Exporter COLLECTOR:\n  Destination IP address: 10.200.0.20\n  Transport Protocol: UDP, destination port: 2055\n  Exported flows: 48210",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: كشف شذوذ (Packet Tracer Lab)",
          en: "Packet Tracer lab: anomaly detection",
        },
        paragraphs: {
          ar: [
            "ابنِ شبكة بمجمع تدفقات وسجلات وخادم مراقبة وحركة طبيعية موثقة كخط أساس. ازرع حركة شاذة: مسح منافذ أو نسخ ضخم خارج وقت أو وجهة غريبة، وراقب كشفها بتدفقات وسجلات وعتبات، وحدد مصدرها ووجهتها وحجمها وبدايتها بدقة.",
            "وثّق خط أساس وشذوذًا وإجراء احتواء مقترحًا، وناقش تنبيهًا كاذبًا محتملًا وكيف يميز بسياق عمل.",
          ],
          en: [
            "Build a network with flow/log collector, monitoring server, and documented normal traffic as baseline. Plant anomalous traffic—port scan, off-hours bulk copy, or strange destination—watch detection by flows, logs, and thresholds, and pinpoint source, destination, volume, and start precisely.",
            "Document baseline, anomaly, and proposed containment, discussing a possible false alert and how business context distinguishes it.",
          ],
        },
        table: {
          title: {
            ar: "عيون المراقبة (Monitoring Eyes)",
            en: "Monitoring eyes",
          },
          headers: {
            ar: ["العين (Eye)", "تجيب (Answers)", "الأداة (Tool)"],
            en: ["Eye", "Answers", "Tool"],
          },
          rows: [
            {
              cellsAr: [
                "حالة State",
                "ما حي وما أخطاؤه وسعته؟",
                "SNMPv3 استطلاع وفخاخ",
              ],
              cellsEn: [
                "State",
                "What is alive, its errors and capacity?",
                "SNMPv3 polling and traps",
              ],
            },
            {
              cellsAr: ["حركة Traffic", "من تكلم مع من وبكم؟", "NetFlow/IPFIX"],
              cellsEn: [
                "Traffic",
                "Who talked to whom, how much?",
                "NetFlow/IPFIX",
              ],
            },
            {
              cellsAr: ["أحداث Events", "ما تغير وفشل ومتى؟", "Syslog مركزي"],
              cellsEn: [
                "Events",
                "What changed, failed, when?",
                "Central Syslog",
              ],
            },
            {
              cellsAr: [
                "خط أساس Baseline",
                "ما الطبيعي ليعرف الشاذ؟",
                "قياسات تاريخية وعتبات",
              ],
              cellsEn: [
                "Baseline",
                "What is normal to know anomaly?",
                "Historical measurements and thresholds",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سيناريو سهل أولًا: خدمات الشبكة التي تصنع الأدلة — NTP وSyslog وSNMPv3 وNetFlow (Network Services)",
          en: "Easy scenario first: the network services that create evidence — NTP, Syslog, SNMPv3, NetFlow",
        },
        paragraphs: {
          ar: [
            "جهازان في مختبرك: ساعة أحدهما متقدمة عشر دقائق. عند أول حادثة ستقرأ سجلّين لا يتفقان على ترتيب الأحداث، وينهار التحقيق. لهذا خدمات الشبكة ليست كماليات: NTP (Network Time Protocol) يوحّد الساعة بمصادقة، وSyslog يجمع السجلات مركزيًا بدرجات خطورة (Severity 0-7)، وSNMPv3 يراقب بعدّادات مشفرة ومصادقة، وNetFlow/IPFIX يسجّل من تحدّث مع من وكم — بلا محتوى الحزم.",
            "شرح سطرًا سطرًا: (1) ntp authenticate وntp authentication-key يفرضان مصادقة خادم الوقت. (2) ntp server ... key 1 يزامن من خادم موثوق. (3) logging host وlogging trap informational يرسلان السجلات للجامع المركزي. (4) snmp-server user ... v3 auth sha priv aes ينشئ مستخدم مراقبة مصادقًا ومشفرًا — لا مجتمع SNMPv1/v2c المكشوف. (5) flow record/exporter يعرّفان ما يُصدَّر من تدفقات. غيّر ساعة جهاز في مختبرك وراقب show ntp status يعود متزامنًا.",
            "ثم توسّع: اجعل جامع السجلات خارج متناول المهاجم، وراقب غياب السجلات نفسه كإنذار، وابنِ خط أساس (Baseline) للتدفقات حتى يظهر الشذوذ. الأدلة الجيدة تُبنى قبل الحادثة لا بعدها.",
          ],
          en: [
            "Two devices in your lab: one's clock is ten minutes fast. At the first incident you will read two logs disagreeing on event order, and the investigation collapses. Network services are not luxuries: NTP unifies time with authentication, Syslog centralizes logs by severity (0-7), SNMPv3 monitors with authenticated encrypted counters, and NetFlow/IPFIX records who talked to whom and how much — without packet contents.",
            "Line by line: (1) ntp authenticate with ntp authentication-key enforces time-server authentication. (2) ntp server ... key 1 syncs from a trusted server. (3) logging host and logging trap informational send logs to the central collector. (4) snmp-server user ... v3 auth sha priv aes creates an authenticated, encrypted monitoring user — no exposed SNMPv1/v2c community. (5) flow record/exporter define exported flows. Skew a lab device's clock and watch show ntp status return to synchronized.",
            "Then expand: keep the log collector out of an attacker's reach, alert on missing logs themselves, and baseline flows so anomalies stand out. Good evidence is built before the incident, not after.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "ntp authenticate\nntp authentication-key 1 md5 LABKEY\nntp trusted-key 1\nntp server 10.0.0.10 key 1\nlogging host 10.0.0.20\nlogging trap informational\nsnmp-server group MON v3 priv\nsnmp-server user monitor MON v3 auth sha LABPASS priv aes 128 LABPRIV\n! Verify\nshow ntp status\nshow logging | include Syslog logging",
          explanation: {
            ar: "synchronized وstratum يعنيان ساعة موثوقة، والسجلات تغادر الجهاز إلى الجامع المركزي.",
            en: "Synchronized with a stratum means trustworthy time, and logs leave the device to the central collector.",
          },
          expectedOutput:
            "Clock is synchronized, stratum 3, reference is 10.0.0.10\nnominal freq is 250.0000 Hz, actual freq is 250.0001 Hz\n\nSyslog logging: enabled (0 messages dropped, 0 flushes, 0 overruns)\n    Logging to 10.0.0.20 (udp port 514, audit disabled)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "سطح الهجوم والدفاع — مختبر مصرح فقط (Attack Surface & Defense — Authorized Lab Only)",
            en: "Attack surface & defense — authorized lab only",
          },
          body: {
            ar: "سطح الهجوم: تسميم وقت NTP يفسد الأدلة والشهادات، وسجلات محلية فقط يمحوها المهاجم، وSNMPv2c يكشف أسرار الشبكة. الدفاع: NTP مصادق، Syslog مركزي محمي، SNMPv3 فقط. كل ذلك في مختبر مصرح.",
            en: "Attack surface: NTP time poisoning corrupts evidence and certificates, local-only logs get erased by an attacker, SNMPv2c leaks network secrets. Defense: authenticated NTP, protected central Syslog, SNMPv3 only. All in an authorized lab.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تنبيهات بلا إجراء (Alerts Without Action)",
          en: "Alerts without action",
        },
        body: {
          ar: "عاصفة تنبيهات ضوضائية تعلم فريقًا تجاهل حتى الحرج منها يوم حادث حقيقي.",
          en: "A noisy alert storm teaches the team to ignore even critical alerts on real incident day.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سجلات محلية فقط (Local-Only Logs)",
          en: "Local-only logs",
        },
        body: {
          ar: "سجل على جهاز سقط أو اخترق يضيع أو يعدل؛ تجميع مركزي محمي ذاكرة تحقيق.",
          en: "Logs on a fallen or compromised device are lost or altered; protected central collection is investigation memory.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "SNMP بمجتمع صريح كتابة (Plaintext SNMP Write)",
          en: "Plaintext SNMP write community",
        },
        body: {
          ar: "مجتمع كتابة صريح مفتاح تغيير أجهزة لأي متنصت؛ SNMPv3 بمصادقة وتشفير وأدوار.",
          en: "A plaintext write community is a device-change key for any listener; SNMPv3 with authentication, encryption, roles.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم مراقبة مؤسسة (Enterprise Monitoring)",
          en: "Exercise 1: enterprise monitoring design",
        },
        prompt: {
          ar: "صمّم مراقبة 200 جهاز وفروع وصوت وأنظمة: SNMP وتدفقات وسجلات وخطوط أساس وعتبات ولوحات SLO وملكية تنبيه.",
          en: "Design monitoring for 200 devices, branches, voice, and systems: SNMP, flows, logs, baselines, thresholds, SLO dashboards, and alert ownership.",
        },
        requirements: {
          ar: [
            "عيون ثلاث مغطية حالة وحركة وأحداث",
            "عتبات بخط أساس وإجراء لكل تنبيه",
            "حفظ سجلات وتدقيق ومراجعة ضوضاء",
          ],
          en: [
            "Three eyes covering state, traffic, events",
            "Baseline thresholds and action per alert",
            "Log retention, audit, noise review",
          ],
        },
        hint: {
          ar: "مؤشر خدمة عمل لا رسوم أجهزة فقط.",
          en: "Business service indicators, not only device graphs.",
        },
        solution: {
          language: "text",
          code: "SNMPv3 poll+traps, NetFlow to collector, central Syslog+NTP\nBaselines peak/quiet, alerts owner+first action+context\nDashboards: branch SLO, voice quality, ERP response; monthly noise review",
          explanation: {
            ar: "مراقبة خدمة بذاكرة وعتبات قابلة تصرف.",
            en: "Service monitoring with memory and actionable thresholds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص بطء بلا عطل ظاهر (Slow Without Fault)",
          en: "Exercise 2: diagnose slowness without visible fault",
        },
        prompt: {
          ar: "فرع بطيء وواجهاته حية بلا أخطاء. شخّص بتدفقات وخط أساس وسجلات تغيير واكتب سببًا وإجراء.",
          en: "A slow branch with live interfaces and no errors. Diagnose by flows, baseline, and change logs; write cause and action.",
        },
        requirements: {
          ar: [
            "أكبر متكلمين وتطبيقات بتدفقات",
            "مقارنة خط أساس ذروة وهدوء",
            "ربط بسجل تغيير أو حدث عمل",
          ],
          en: [
            "Top talkers and applications by flows",
            "Baseline peak/quiet comparison",
            "Correlate with change log or business event",
          ],
        },
        hint: {
          ar: "حركة شاذة تخنق رابطًا سليمًا أشهر من عطل جهاز.",
          en: "Anomalous traffic choking a healthy link is more common than device fault.",
        },
        solution: {
          language: "text",
          code: "NetFlow: one host backup to cloud 90% link at noon (baseline: night)\nCause: schedule changed; action: move window + scavenger police\nVerify next noon: link <60%, ERP response back to baseline",
          explanation: {
            ar: "تدفقات وخط أساس يكشفان سببًا لا تراه حالة واجهة.",
            en: "Flows and baseline reveal a cause interface state cannot see.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراقبة ثلاث عيون: حالة وحركة وأحداث بخط أساس يقارن.",
      "SNMPv3 آمن وتدفقات تعرف متكلمين وسجلات مركزية محمية.",
      "تنبيه بلا إجراء ضوضاء، وعتبة بلا خط أساس تخمين.",
      "لوحات مؤشر خدمة عمل لا رسوم أجهزة فقط.",
    ],
    takeawaysEn: [
      "Monitoring has three eyes: state, traffic, events, with a baseline to compare.",
      "Secure SNMPv3, flows knowing talkers, protected central logs.",
      "Alert without action is noise; threshold without baseline is guessing.",
      "Dashboards of business service indicators, not only device graphs.",
    ],
    glossary: [
      {
        term: "التدفق (Flow)",
        definition: {
          ar: "ملخص محادثة: مصدر ووجهة ومنافذ وحجم ووقت.",
          en: "Conversation summary: source, destination, ports, volume, time.",
        },
      },
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياسات طبيعية تاريخية يقارن بها شذوذ وعطل.",
          en: "Historical normal measurements anomaly and faults compare against.",
        },
      },
      {
        term: "الفخ (Trap)",
        definition: {
          ar: "تنبيه حدث فوري من جهاز إلى مراقبة.",
          en: "Immediate event alert from device to monitoring.",
        },
      },
      {
        term: "مؤشر خدمة (SLO)",
        definition: {
          ar: "هدف قابل قياس لجودة خدمة عمل لا جهاز فقط.",
          en: "Measurable target for business service quality, not only devices.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Assurance: SNMPv3 state + NetFlow traffic + central logs + baselines\n! actionable alerts with owner and first action; SLO dashboards",
    quiz: [
      {
        questionAr:
          "فرع بطيء وواجهات حية بلا أخطاء. عين مراقبة تكشف سببًا غالبًا؟",
        questionEn:
          "Slow branch, live interfaces, no errors. Monitoring eye revealing cause?",
        optionsAr: [
          "تدفقات NetFlow لأكبر متكلمين مقابل خط أساس",
          "لون أجهزة",
          "DNS",
          "SNMP حالة فقط",
        ],
        optionsEn: [
          "NetFlow top talkers versus baseline",
          "Device color",
          "DNS",
          "SNMP state only",
        ],
        answer: 0,
        explanationAr: "حركة شاذة على رابط سليم لا تراها حالة واجهة.",
        explanationEn:
          "Anomalous traffic on a healthy link is invisible to interface state.",
      },
      {
        questionAr: "تنبيهات كثيرة بلا إجراء واضح نتيجتها التشغيلية؟",
        questionEn: "Many alerts without clear action operationally cause:",
        optionsAr: [
          "أمن أعلى",
          "تجاهل فريق حتى حرج حقيقي",
          "تقارب أسرع",
          "سعة أكبر",
        ],
        optionsEn: [
          "Higher security",
          "Team ignoring even true critical alerts",
          "Faster convergence",
          "More capacity",
        ],
        answer: 1,
        explanationAr: "ضوضاء تنبيه تدمر قيمة مراقبة كلها.",
        explanationEn: "Alert noise destroys monitoring's whole value.",
      },
      {
        questionAr: "SNMPv3 يفضل على مجتمعات صريحة لأنه:",
        questionEn: "SNMPv3 is preferred over plaintext communities because:",
        optionsAr: [
          "يستخدم TCP",
          "أسرع دائمًا",
          "مصادقة وتشفير ومستخدمون بأدوار",
          "بلا خادم",
        ],
        optionsEn: [
          "Uses TCP",
          "Always faster",
          "Authentication, encryption, role users",
          "Serverless",
        ],
        answer: 2,
        explanationAr: "إدارة مراقبة نفسها يجب أن تكون آمنة.",
        explanationEn: "Monitoring management itself must be secure.",
      },
      {
        questionAr: "خط أساس أداء يفيد أساسًا في:",
        questionEn: "A performance baseline mainly helps:",
        optionsAr: [
          "إلغاء سجلات",
          "زيادة منافذ",
          "تشفير",
          "معرفة طبيعي لتمييز شذوذ وتخطيط سعة",
        ],
        optionsEn: [
          "Removing logs",
          "More ports",
          "Encryption",
          "Knowing normal to distinguish anomaly and plan capacity",
        ],
        answer: 3,
        explanationAr: "بلا طبيعي موثق كل رقم انطباع.",
        explanationEn:
          "Without documented normal, every number is an impression.",
      },
    ],
  },
  {
    slug: "ccnp-branch-design-project",
    titleAr:
      "مشروع تصميم فرع متكامل (Branch Design Project): WAN وأمن وصوت ولاسلكي ومراقبة",
    titleEn:
      "Integrated branch design project: WAN, security, voice, wireless, and monitoring",
    summaryAr:
      "مشروع الوحدة الثالثة: فرع جديد بمئة موظف وصوت ولاسلكي وضيوف وأنظمة أعمال ونسخ ليلي. تدمج WAN مزدوجًا وأنفاقًا مشفرة وحافة مناطق وAAA وجودة خدمة ولاسلكيًا مؤسسيًا ومراقبة بخطوط أساس، في تصميم موثق ونموذج Packet Tracer يتحمل سقوط رابط وازدحام ذروة ومحاولة دخيل، بروبرك 100.",
    summaryEn:
      "Unit three's project: a new branch with 100 employees, voice, wireless, guests, business systems, and nightly backup. You integrate dual WAN, encrypted tunnels, zoned edge, AAA, QoS, enterprise wireless, and baseline monitoring into a documented design and Packet Tracer model surviving link failure, peak congestion, and an intruder attempt, with a 100-point rubric.",
    duration: "150 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4364",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
      "إتمام دروس الوحدة الثالثة الثمانية السابقة ومختبراتها.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
      "Completion of the previous eight unit-three lessons and their labs.",
    ],
    objectivesAr: [
      "تصميم فرع برابطين مستقلين وأنفاق مشفرة وسياسة مسار تطبيق.",
      "دمج حافة مناطق وAAA ولاسلكي مؤسسي بفصل ضيوف.",
      "بناء QoS تصنيفًا وطوابير تحمي صوتًا عند ذروة مخططة.",
      "مراقبة بخطوط أساس وتنبيهات قابلة تصرف وسجلات مركزية.",
      "نموذج Packet Tracer واختبارات سقوط وازدحام ودخيل بروبرك 100.",
    ],
    objectivesEn: [
      "Design a branch with dual independent links, encrypted tunnels, and application path policy.",
      "Integrate zoned edge, AAA, and enterprise wireless with guest separation.",
      "Build QoS classification and queues protecting voice under planned peak.",
      "Monitor with baselines, actionable alerts, and central logs.",
      "Packet Tracer model with failure, congestion, and intruder tests, 100-point rubric.",
    ],
    explanationAr: [
      "الفرع: مئة موظف، صوت لاسلكي وسلكي، اجتماعات فيديو، نظام أعمال سحابي ومحلي، ضيوف يوميون، نسخ ليلي ضخم، ومهندسون يديرون عن بعد. متطلبات: لا إغلاق عمل بسقوط رابط، صوت واضح بذروة ظهر، ضيوف إنترنت فقط، إدارة أجهزة بهوية فردية وسجل، واكتشاف شذوذ قبل شكاوى. كل متطلب يترجم طبقة تصميم واختبار قبول بنتيجة متوقعة.",
      "طبقاتك: رابطان مستقلان وSD-WAN أو سياسة مسار، أنفاق مشفرة للمقر، حافة مناطق وDMZ صغيرة وترشيح انتحال، AAA بأدوار، QoS فئات وطوابير محسوبة على سعة أضعف رابط احتياطي، لاسلكي WLC بهوية وفصل ضيوف وتجوال، مراقبة ثلاث عيون وخطوط أساس من أول أسبوع تشغيل تجريبي. نقطة دقيقة: QoS يحسب على سعة احتياطي عند سقوط أساسي لا على مجموع رابطين يختفي نصفه.",
      "روبرك: WAN وأنفاق واستمرار 25، أمن حافة وهوية ولاسلكي 25، QoS ذروة مقاسة 20، مراقبة وخطوط أساس وتنبيه 15، توثيق وقرارات ومخاطر 15. فرع محترف يتحمل ويشرح ويكشف شذوذه بنفسه.",
    ],
    explanationEn: [
      "The branch: 100 employees, wireless and wired voice, video meetings, cloud and local business systems, daily guests, huge nightly backup, engineers managing remotely. Requirements: no business closure on link failure, clear voice at midday peak, guests internet-only, device management by individual identity with logs, anomaly detection before complaints. Every requirement translates to a design layer and acceptance test with expected result.",
      "Your layers: dual independent links with SD-WAN or path policy, encrypted tunnels to HQ, zoned edge with small DMZ and anti-spoofing, AAA roles, QoS classes and queues calculated on the weaker backup link's capacity, WLC wireless with identity, guest separation, and roaming, three-eye monitoring with baselines from the first trial week. A subtle point: QoS calculates on backup capacity when primary falls, not on two links' sum half of which vanishes.",
      "Rubric: WAN/tunnels/continuity 25, edge security/identity/wireless 25, measured peak QoS 20, monitoring/baselines/alerts 15, documentation/decisions/risks 15. A professional branch survives, explains itself, and detects its own anomalies.",
    ],
    sections: [
      {
        title: {
          ar: "اختبارات قبول فرع (Branch Acceptance Tests)",
          en: "Branch acceptance tests",
        },
        paragraphs: {
          ar: [
            "سقوط رابط أساسي بلا إغلاق وصوت مستمر، ذروة ظهر بازدحام مخطط وصوت واضح بقياس اهتزاز وفقدان، ضيف يعجز عن داخلي ويصل إنترنت، دخيل بلا هوية يعزل، مهندس مراقب يعجز عن تغيير ويسجل، حركة شاذة تكشف بتدفقات قبل شكوى. كل اختبار بنتيجة متوقعة وزمن وقياس.",
            "ابنِ طبقات وتحقق بعد كل طبقة، ولا تفتتح فرعًا بلا خط أساس أسبوع تجريبي ونسخ تهيئة احتياطية وخطة تراجع لكل طبقة.",
          ],
          en: [
            "Primary link failure without closure and continuous voice; midday peak with planned congestion and clear voice by jitter/loss measurement; guest cannot reach inside but reaches internet; identity-less intruder isolated; observer engineer cannot change and is logged; anomalous traffic detected by flows before complaint. Every test with expected result, time, and measurement.",
            "Build in layers verifying after each; never open a branch without a trial-week baseline, configuration backups, and per-layer rollback plan.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Branch acceptance tests (expected first)\n1. Primary down: business+voice continue on backup QoS\n2. Noon congestion: voice jitter<30ms loss<1% measured\n3. Guest: internet only; intruder no identity: isolated\n4. Observer AAA: change denied + accounted\n5. Anomaly planted: flow alert before user complaint",
          explanation: {
            ar: "اختبارات سقوط وذروة ودخيل وشذوذ بنتائج متوقعة وقياسات.",
            en: "Failure, peak, intruder, anomaly tests with expected results and measurements.",
          },
          expectedOutput:
            "Acceptance log: 5/5 passed — backup carried voice+ERP, jitter 11ms at noon, planted anomaly alerted from flows",
        },
        table: {
          title: { ar: "روبرك المشروع (Project Rubric)", en: "Project rubric" },
          headers: {
            ar: ["المعيار (Criterion)", "النقاط (Points)", "الدليل (Evidence)"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "WAN وأنفاق واستمرار",
                "25",
                "سقوط رابط موثق بلا إغلاق",
              ],
              cellsEn: [
                "WAN, tunnels, continuity",
                "25",
                "Documented link failure without closure",
              ],
            },
            {
              cellsAr: [
                "أمن وهوية ولاسلكي",
                "25",
                "فصل ضيوف وأدوار AAA وتجوال",
              ],
              cellsEn: [
                "Security, identity, wireless",
                "25",
                "Guest separation, AAA roles, roaming",
              ],
            },
            {
              cellsAr: ["QoS ذروة مقاسة", "20", "اهتزاز وفقدان صوت عند ازدحام"],
              cellsEn: [
                "Measured peak QoS",
                "20",
                "Voice jitter/loss under congestion",
              ],
            },
            {
              cellsAr: ["مراقبة وخطوط أساس", "15", "كشف شذوذ وتنبيه قابل تصرف"],
              cellsEn: [
                "Monitoring and baselines",
                "15",
                "Anomaly detection, actionable alert",
              ],
            },
            {
              cellsAr: ["توثيق وقرارات", "15", "قرارات ومخاطر وتراجع"],
              cellsEn: [
                "Documentation and decisions",
                "15",
                "Decisions, risks, rollback",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: نموذج الفرع (Packet Tracer Lab)",
          en: "Packet Tracer lab: the branch model",
        },
        paragraphs: {
          ar: [
            "ابنِ في Packet Tracer فرعًا برابطين ونفق مشفر وحافة مناطق ولاسلكي بمتحكم وQoS ومراقبة. هيّئ طبقة طبقة مع تحقق بعد كل طبقة، ثم شغّل اختبارات القبول الخمسة: سقوط رابط، ذروة ازدحام، ضيف، دخيل، شذوذ، وسجل قياسات كل اختبار مقابل متوقعه.",
            "أي فشل يشخص من آخر طبقة تغيرت ويصلح ويعاد وحده ثم سابقيه. احفظ ملف محاكاة وسجل اختبارات مع تقرير مشروع.",
          ],
          en: [
            "Build in Packet Tracer a branch with dual links, encrypted tunnel, zoned edge, controller wireless, QoS, and monitoring. Configure layer by layer verifying after each, then run five acceptance tests—link failure, peak congestion, guest, intruder, anomaly—recording each measurement versus expected.",
            "Any failure is diagnosed from the last changed layer, fixed, rerun alone, then previous tests. Save simulation file and test log with the project report.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "QoS على مجموع رابطين (QoS on Combined Links)",
          en: "QoS on combined links",
        },
        body: {
          ar: "حساب فئات على سعة رابطين معًا ينهار عند سقوط أحدهما وهي لحظة الحاجة القصوى لسياسة.",
          en: "Calculating classes on both links' combined capacity collapses when one falls—the moment policy is needed most.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "افتتاح بلا خط أساس (Opening Without Baseline)",
          en: "Opening without baseline",
        },
        body: {
          ar: "بلا أسبوع تجريبي وقياسات طبيعية لا يعرف فريق شذوذًا من ذروة عمل عادية.",
          en: "Without a trial week and normal measurements, the team cannot tell anomaly from ordinary business peak.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إدارة فرع عن بعد بلا AAA (Remote Management Without AAA)",
          en: "Remote branch management without AAA",
        },
        body: {
          ar: "مهندسون عن بعد بكلمة مشتركة وقناة صريحة خطر فرع كامل من أي شبكة وسيطة.",
          en: "Remote engineers with a shared password and plaintext channel endanger the whole branch from any intermediary network.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ نموذج فرع (Branch Model)",
          en: "Exercise 1: implement branch model",
        },
        prompt: {
          ar: "نفّذ في Packet Tracer فرعًا برابطين ونفق وحافة ولاسلكي وQoS ومراقبة، وشغّل اختبارات القبول الخمسة وسجل قياساتها.",
          en: "Implement in Packet Tracer a branch with dual links, tunnel, edge, wireless, QoS, and monitoring; run five acceptance tests recording measurements.",
        },
        requirements: {
          ar: [
            "نموذج يعمل بتحقق طبقي",
            "سجل اختبارات مقابل متوقع بقياسات",
            "قرارات ومخاطر وتراجع وخط أساس",
          ],
          en: [
            "Working model with layered verification",
            "Test log versus expected with measurements",
            "Decisions, risks, rollback, baseline",
          ],
        },
        hint: {
          ar: "QoS على سعة احتياطي لا مجموع رابطين.",
          en: "QoS on backup capacity, not combined links.",
        },
        solution: {
          language: "text",
          code: "Deliverables: design doc, link/policy tables, Packet Tracer file,\nQoS calculations on backup capacity, AAA/wireless plan,\nacceptance log with measurements, baseline week plan",
          explanation: {
            ar: "فرع مثبت بسقوط وذروة ودخيل وشذوذ لا بانطباع افتتاح.",
            en: "A branch proven by failure, peak, intruder, anomaly—not opening impressions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مراجعة فرع قائم (Existing Branch Review)",
          en: "Exercise 2: existing branch review",
        },
        prompt: {
          ar: "فرع برابط واحد وWi-Fi بكلمة مشتركة وضيوف على إنتاج وQoS بلا حد أولوية ومراقبة غائبة. رتب خطورة وخطة إصلاح مرحلية بلا إغلاق.",
          en: "A branch with one link, shared-password Wi-Fi, guests on production, unbounded priority QoS, and no monitoring. Order severity and phased fix plan without closure.",
        },
        requirements: {
          ar: [
            "خطورة وأثر كل ملاحظة",
            "إصلاح مرحلي بلا إغلاق عمل",
            "اختبار إثبات بعد كل مرحلة",
          ],
          en: [
            "Severity and impact per finding",
            "Phased fixes without business closure",
            "Proof test after each phase",
          ],
        },
        hint: {
          ar: "ابدأ بفصل ضيوف وهوية قبل شراء رابط ثانٍ أطول زمنًا.",
          en: "Start with guest separation and identity before the longer second-link purchase.",
        },
        solution: {
          language: "text",
          code: "Critical: guest VRF/SSID separation + WPA3-Ent identity\nHigh: second independent link + encrypted tunnel + AAA\nHigh: QoS bound priority, calculate on backup capacity\nMedium: monitoring 3 eyes + baseline week + actionable alerts",
          explanation: {
            ar: "إصلاح مرحلي يغلق أخطر أبواب أولًا بلا إغلاق عمل.",
            en: "Phased fixes close the most dangerous doors first without closing business.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فرع متكامل طبقات مترابطة واختبارات قبول بنتائج متوقعة.",
      "QoS يحسب على سعة احتياطي لحظة سقوط أساسي.",
      "هوية وفصل ضيوف ومراقبة خط أساس من أول أسبوع.",
      "استمرار وذروة ودخيل وشذوذ اختبارات إثبات لا ادعاءات.",
    ],
    takeawaysEn: [
      "An integrated branch is interlocking layers with acceptance tests and expected results.",
      "QoS calculates on backup capacity at primary-failure moment.",
      "Identity, guest separation, baseline monitoring from week one.",
      "Continuity, peak, intruder, anomaly are proof tests, not claims.",
    ],
    glossary: [
      {
        term: "أسبوع تجريبي (Trial Week)",
        definition: {
          ar: "تشغيل مراقب لبناء خط أساس قبل افتتاح كامل.",
          en: "Monitored operation building baseline before full opening.",
        },
      },
      {
        term: "سعة احتياطي (Backup Capacity)",
        definition: {
          ar: "سعة رابط بديل تحسب عليها سياسات عند سقوط أساسي.",
          en: "Alternative link capacity policies calculate on when primary falls.",
        },
      },
      {
        term: "اختبار دخيل (Intruder Test)",
        definition: {
          ar: "محاولة وصول بلا هوية لإثبات عزل وفصل.",
          en: "Identity-less access attempt proving isolation and separation.",
        },
      },
      {
        term: "ذروة مخططة (Planned Peak)",
        definition: {
          ar: "ازدحام مولد عمدًا لقياس QoS قبل إنتاج حقيقي.",
          en: "Deliberately generated congestion measuring QoS before real production.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Branch project: dual WAN, tunnels, zoned edge, AAA, QoS on backup\n! wireless identity + guest isolation + baseline monitoring; prove by tests",
    quiz: [
      {
        questionAr: "QoS فرع برابطين يحسب فئاته أساسًا على:",
        questionEn: "Dual-link branch QoS calculates classes mainly on:",
        optionsAr: [
          "سعة احتياطي عند سقوط أساسي",
          "سرعة لاسلكي",
          "عدد مستخدمين فقط",
          "مجموع رابطين",
        ],
        optionsEn: [
          "Backup capacity when primary falls",
          "Wireless speed",
          "User count only",
          "Combined links",
        ],
        answer: 0,
        explanationAr: "لحظة سقوط هي لحظة حاجة قصوى لسياسة صادقة.",
        explanationEn: "Failure moment is when honest policy is needed most.",
      },
      {
        questionAr: "افتتاح فرع بلا خط أساس أسبوع تجريبي يفقد:",
        questionEn: "Opening a branch without trial-week baseline loses:",
        optionsAr: [
          "سرعة روابط",
          "معرفة طبيعي لتمييز شذوذ وذروة عادية",
          "تشفير",
          "تجوال",
        ],
        optionsEn: [
          "Link speed",
          "Knowing normal to distinguish anomaly from ordinary peak",
          "Encryption",
          "Roaming",
        ],
        answer: 1,
        explanationAr: "مراقبة بلا ذاكرة طبيعية تنبيهات انطباعية.",
        explanationEn:
          "Monitoring without normal memory is impressionistic alerting.",
      },
      {
        questionAr: "أخطر ملاحظة مراجعة فرع؟",
        questionEn: "Most dangerous branch review finding?",
        optionsAr: [
          "قناة مزدحمة قليلًا",
          "اسم SSID",
          "ضيوف على شبكة إنتاج بلا فصل",
          "لون نقاط وصول",
        ],
        optionsEn: [
          "Slightly busy channel",
          "SSID name",
          "Guests on production network without separation",
          "AP color",
        ],
        answer: 2,
        explanationAr: "زائر يجاور خوادم شركة من هاتفه باب مفتوح.",
        explanationEn:
          "A visitor beside company servers from their phone is an open door.",
      },
      {
        questionAr: "إثبات جودة صوت فرع يكون بـ:",
        questionEn: "Branch voice quality is proven by:",
        optionsAr: [
          "عدد نقاط",
          "سرعة رابط اسمية",
          "إشارة قوية",
          "قياس اهتزاز وفقدان عند ذروة ازدحام مخططة",
        ],
        optionsEn: [
          "AP count",
          "Nominal link speed",
          "Strong signal",
          "Jitter/loss measurement under planned peak congestion",
        ],
        answer: 3,
        explanationAr: "ذروة مقاسة لا انطباع هدوء صباحي.",
        explanationEn: "Measured peak, not quiet-morning impression.",
      },
    ],
  },
];
