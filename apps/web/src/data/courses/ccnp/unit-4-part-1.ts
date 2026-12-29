import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit4Part1Lessons: CourseLesson[] = [
  {
    slug: "ccnp-virtualization-vxlan-evpn",
    titleAr: "افتراضية شبكات وVXLAN وEVPN: مراكز بيانات بطبقة فوقية مرنة",
    titleEn:
      "Network virtualization, VXLAN, and EVPN: flexible data-center overlays",
    summaryAr:
      "مراكز بيانات حديثة لا تمد VLANs فيزيائية عبر مبانٍ: ندرس افتراضية شبكات وطبقات تحتية وفوقية (Underlay/Overlay)، وVXLAN بتغليف UDP ومعرّفات VNI واسعة، وEVPN بتحكم BGP لعناوين MAC/IP وتجاوز فيضان، وتصميم ورقة وعمود (Leaf-Spine)، مع مختبر Packet Tracer يبني طبقة تحتية موجهة ويناقش حدود محاكاة فوقية بمفاهيم موثقة.",
    summaryEn:
      "Modern data centers do not stretch physical VLANs across buildings: network virtualization with underlay/overlay, VXLAN UDP encapsulation with wide VNI identifiers, EVPN BGP control for MAC/IP addresses avoiding flooding, and leaf-spine design, with a Packet Tracer lab building a routed underlay and documenting overlay simulation limits conceptually.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc7348",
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
      "شرح طبقة تحتية موجهة وفوقية افتراضية وفصل مسؤولياتهما.",
      "شرح VXLAN وتغليف ومعرّف VNI ونقطة إنهاء VTEP.",
      "شرح EVPN وتحكم BGP بعناوين بدل فيضان تعلم تقليدي.",
      "تصميم ورقة وعمود Leaf-Spine بسعة وتكرار محسوبين.",
      "بناء طبقة تحتية في Packet Tracer وتوثيق مفاهيم فوقية وحدود محاكاة.",
    ],
    objectivesEn: [
      "Explain routed underlay and virtual overlay and their separated responsibilities.",
      "Explain VXLAN encapsulation, VNI identifier, and VTEP endpoint.",
      "Explain EVPN BGP control of addresses instead of traditional flood learning.",
      "Design leaf-spine with calculated capacity and redundancy.",
      "Build an underlay in Packet Tracer documenting overlay concepts and simulation limits.",
    ],
    explanationAr: [
      "VLAN تقليدية حدها 4094 شبكة ومدها عبر مركز بيانات يصنع حلقات وفيضانًا ومجالات عطل واسعة. افتراضية شبكات تفصل طبقة تحتية (Underlay) موجهة IP بسيطة مستقرة تنقل حزمًا بين أجهزة، عن طبقة فوقية (Overlay) افتراضية تحمل شبكات مستأجرين وتطبيقات فوقها بعناوين ومعرّفات مستقلة. تحتية لا تتغير عند إضافة مستأجر، وفوقية تتوسع برمجيًا بسرعة عمل.",
      "VXLAN يغلف إطار Ethernet داخل UDP/IP بمعرّف شبكة افتراضية VNI من 24 بت: ملايين شبكات افتراضية فوق تحتية موجهة، ونقاط إنهاء VTEP عند حواف أوراق أو مضيفين افتراضيين تغلف وتفك. ثمن تغليف حجم إضافي يراعى في MTU تحتية، واكتشاف وجهات بفيضان تقليدي أو تحكم EVPN ذكي.",
      "EVPN يستخدم BGP مستوى تحكم يعلن عناوين MAC/IP ومواقعها، فتعرف أوراق أين يسكن كل جهاز بلا فيضان تعلم، وتدعم تعدد مسارات وتجوال أجهزة افتراضية وفصل مستأجرين. تصميم ورقة وعمود (Leaf-Spine): كل ورقة تصل بكل عمود، مسارات متساوية كثيرة ECMP، وسعة تتوسع بإضافة عمود أو ورقة بلا إعادة تصميم قلب.",
    ],
    explanationEn: [
      "Traditional VLANs cap at 4094 networks, and stretching them across a data center creates loops, flooding, and wide fault domains. Network virtualization separates a simple stable routed IP underlay carrying packets between devices from a virtual overlay carrying tenant/application networks above it with independent addresses and identifiers. Underlay does not change when a tenant is added; overlay scales in software at business speed.",
      "VXLAN encapsulates Ethernet frames inside UDP/IP with a 24-bit virtual network identifier (VNI): millions of virtual networks over a routed underlay, VTEP endpoints at leaf edges or hypervisors encapsulating and decapsulating. Encapsulation overhead must be accounted in underlay MTU, and destination discovery is by traditional flooding or intelligent EVPN control.",
      "EVPN uses BGP as control plane advertising MAC/IP addresses and locations, so leaves know where each device lives without flood learning, supporting multipath, virtual-machine mobility, and tenant separation. Leaf-spine design: every leaf connects to every spine, many equal ECMP paths, capacity scaling by adding spine or leaf without redesigning a core.",
    ],
    sections: [
      {
        title: {
          ar: "ورقة وعمود بسعة محسوبة (Leaf-Spine Capacity)",
          en: "Leaf-spine with calculated capacity",
        },
        paragraphs: {
          ar: [
            "كل ورقة روابط صاعدة لكل عمود بسرعات متساوية، ونسبة اشتراك زائد (Oversubscription) محسوبة: سعة خوادم ورقة مقابل صعودها، بحد مقبول لتطبيقات مركز. إضافة عمود تزيد سعة صعود كل أوراق، وإضافة ورقة تزيد منافذ خوادم، بلا قلب واحد يخنق نموًا.",
            "تحتية ببروتوكول توجيه بسيط وECMP وMTU كبير يستوعب تغليفًا، وفوقية EVPN بمسارات مستأجرين منفصلة وسياسات. عطل ورقة يؤثر خوادمها فقط، وعطل عمود يقلل سعة لا يقطع اتصالًا.",
          ],
          en: [
            "Every leaf uplinks to every spine at equal speeds, with calculated oversubscription ratio: leaf server capacity versus its uplink, within an acceptable bound for data-center applications. Adding a spine increases every leaf's uplink capacity; adding a leaf adds server ports—no single core choking growth.",
            "Underlay with simple routing protocol, ECMP, and large MTU accommodating encapsulation; EVPN overlay with separated tenant routes and policy. A leaf failure affects only its servers; a spine failure reduces capacity without cutting connectivity.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Leaf-spine capacity sketch\nLeaf: 48x25G server ports = 1200G downlink\nUplinks: 8x100G to 8 spines = 800G (1.5:1 oversubscription)\nUnderlay MTU 9216 for VXLAN overhead, ECMP all spines\nEVPN: MAC/IP routes per tenant VRF/VNI, no flood learning",
          explanation: {
            ar: "سعة محسوبة وMTU تغليف وتحكم EVPN بلا فيضان تعلم.",
            en: "Calculated capacity, encapsulation MTU, EVPN control without flood learning.",
          },
          expectedOutput:
            "Design check: 1.5:1 oversubscription accepted for workload, MTU 9216 end-to-end, EVPN routes per VNI verified",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: طبقة تحتية موجهة (Packet Tracer Lab)",
          en: "Packet Tracer lab: routed underlay",
        },
        paragraphs: {
          ar: [
            "ابنِ في Packet Tracer ورقتين وعمودين بطبقة تحتية موجهة وECMP وخوادم على أوراق، وتحقق من مسارات متساوية وسقوط عمود يقلل سعة بلا قطع. وثّق مفاهيم VXLAN/EVPN فوقية بمخطط VNI وVTEP ومسارات MAC/IP متوقعة، مع تصريح صريح بحدود محاكاة أداة لطبقة فوقية كاملة.",
            "احسب نسبة اشتراك زائد لنموذجك وMTU لازمًا لتغليف، وناقش فرق فيضان تعلم تقليدي عن تحكم EVPN في جدول مقارنة.",
          ],
          en: [
            "Build in Packet Tracer two leaves and two spines with routed underlay, ECMP, and servers on leaves; verify equal paths and a spine failure reducing capacity without cutting. Document VXLAN/EVPN overlay concepts with a VNI/VTEP diagram and expected MAC/IP routes, explicitly stating tool simulation limits for a full overlay.",
            "Calculate your model's oversubscription ratio and MTU needed for encapsulation, discussing flood learning versus EVPN control in a comparison table.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "حدود محاكاة صريحة (Simulation Limits)",
            en: "Explicit simulation limits",
          },
          body: {
            ar: "محاكي تعليمي قد لا ينفذ EVPN كاملًا؛ بناء تحتية حقيقية وتوثيق فوقية بمخطط ومسارات متوقعة صدق تعليمي لا ادعاء تنفيذ.",
            en: "An educational simulator may not implement full EVPN; building a real underlay and documenting overlay by diagram and expected routes is educational honesty, not claimed implementation.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مد VLAN عبر مركز كامل (Stretched VLAN)",
          en: "Stretched VLAN across a data center",
        },
        body: {
          ar: "مجال فيضان وعطل واحد واسع وحلقات محتملة؛ فوقية افتراضية فوق تحتية موجهة بديل حديث.",
          en: "One wide flood/fault domain and possible loops; virtual overlay over routed underlay is the modern alternative.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "MTU تحتية ينسى تغليفًا (Forgotten Overhead)",
          en: "Forgotten encapsulation overhead",
        },
        body: {
          ar: "تغليف VXLAN يضيف بايتات فتتجزأ أو تسقط حزم كبيرة إن لم يكبر MTU تحتية.",
          en: "VXLAN encapsulation adds bytes, fragmenting or dropping large packets if underlay MTU is not raised.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مستأجرون بلا فصل فوقي (Unseparated Tenants)",
          en: "Unseparated tenants",
        },
        body: {
          ar: "شبكات افتراضية بلا VRF وسياسات فصل تجعل مستأجرًا يجاور بيانات غيره منطقيًا.",
          en: "Virtual networks without VRF and separation policy put a tenant logically beside others' data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم مركز بيانات ورقة وعمود (Leaf-Spine Design)",
          en: "Exercise 1: leaf-spine data-center design",
        },
        prompt: {
          ar: "مركز بـ20 ورقة وخوادم افتراضية ومستأجرين داخليين. صمّم أعمدة وسعة واشتراكًا زائدًا وVXLAN/EVPN وفصل مستأجرين وMTU.",
          en: "A center with 20 leaves, virtual servers, and internal tenants. Design spines, capacity, oversubscription, VXLAN/EVPN, tenant separation, and MTU.",
        },
        requirements: {
          ar: [
            "حساب سعة صعود واشتراك زائد",
            "VNI/VRF لكل مستأجر وسياسة فصل",
            "سقوط ورقة وعمود بأثر محسوب",
          ],
          en: [
            "Uplink capacity and oversubscription calculation",
            "VNI/VRF per tenant with separation policy",
            "Leaf/spine failure with calculated impact",
          ],
        },
        hint: {
          ar: "كل ورقة لكل عمود وECMP بمسارات متساوية.",
          en: "Every leaf to every spine, ECMP equal paths.",
        },
        solution: {
          language: "text",
          code: "20 leaves x 8x100G uplinks to 8 spines, 1.5:1 oversubscription\nVXLAN VNI per tenant network, EVPN MAC/IP control, MTU 9216 underlay\nSpine loss: capacity -12.5%, no disconnect; leaf loss: its servers only",
          explanation: {
            ar: "سعة وفصل وأثر عطل محسوب قبل شراء أجهزة.",
            en: "Capacity, separation, and failure impact calculated before buying devices.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص حزم كبيرة تسقط فوقية (Large Packet Drops)",
          en: "Exercise 2: diagnose large-packet overlay drops",
        },
        prompt: {
          ar: "تطبيقات صغيرة تعمل ونقل ملفات كبير يتعثر عبر VXLAN. شخّص MTU وتغليفًا وتجزئة واكتب إصلاحًا وتحققًا.",
          en: "Small applications work, large file transfer stumbles over VXLAN. Diagnose MTU, encapsulation, fragmentation; write fix and verification.",
        },
        requirements: {
          ar: [
            "حساب عبء تغليف وMTU لازم",
            "فحص تجزئة وإسقاط بلا تجزئة DF",
            "إصلاح تحتية وإثبات نقل كبير",
          ],
          en: [
            "Calculate encapsulation overhead and required MTU",
            "Check fragmentation and DF drops",
            "Fix underlay and prove large transfer",
          ],
        },
        hint: {
          ar: "عبء VXLAN يقارب 50 بايت فوق إطار أصلي.",
          en: "VXLAN overhead is about 50 bytes over the original frame.",
        },
        solution: {
          language: "text",
          code: "Original 1500 + VXLAN/UDP/IP/Ethernet ~50 = 1550 > underlay 1500\nFix: underlay MTU 9216 end-to-end, verify jumbo ping DF set\nRetest large transfer throughput and drop counters",
          explanation: {
            ar: "MTU تحتية أكبر يستوعب تغليفًا بلا تجزئة خانقة.",
            en: "Larger underlay MTU accommodates encapsulation without choking fragmentation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحتية موجهة مستقرة وفوقية افتراضية مرنة منفصلتا مسؤولية.",
      "VXLAN معرّفات ملايين شبكات وEVPN تحكم بلا فيضان تعلم.",
      "ورقة وعمود مسارات متساوية وسعة تتوسع بلا قلب خانق.",
      "MTU تغليف وفصل مستأجرين حسابات تصميم إلزامية.",
    ],
    takeawaysEn: [
      "Stable routed underlay and flexible virtual overlay, separated responsibilities.",
      "VXLAN millions of network IDs; EVPN control without flood learning.",
      "Leaf-spine equal paths and capacity scaling without a choking core.",
      "Encapsulation MTU and tenant separation are mandatory design calculations.",
    ],
    glossary: [
      {
        term: "الطبقة التحتية (Underlay)",
        definition: {
          ar: "شبكة IP موجهة بسيطة تنقل حزمًا بين أجهزة.",
          en: "Simple routed IP network carrying packets between devices.",
        },
      },
      {
        term: "الطبقة الفوقية (Overlay)",
        definition: {
          ar: "شبكات افتراضية مستأجرين فوق تحتية بمعرّفات مستقلة.",
          en: "Tenant virtual networks above underlay with independent identifiers.",
        },
      },
      {
        term: "معرّف شبكة افتراضية (VNI)",
        definition: {
          ar: "رقم VXLAN من 24 بت يميز شبكة فوقية.",
          en: "24-bit VXLAN number identifying an overlay network.",
        },
      },
      {
        term: "نقطة إنهاء (VTEP)",
        definition: {
          ar: "جهاز يغلف ويفك حركة VXLAN عند حافة فوقية.",
          en: "Device encapsulating/decapsulating VXLAN at overlay edge.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Overlay: routed underlay + VXLAN VNI + EVPN MAC/IP control\n! leaf-spine ECMP, MTU for overhead, tenant VRF separation",
    quiz: [
      {
        questionAr: "VXLAN يحل حد VLAN الأساسي بـ:",
        questionEn: "VXLAN solves VLAN's core limit by:",
        optionsAr: [
          "معرّف VNI من 24 بت لملايين شبكات افتراضية",
          "كابلات أطول",
          "NAT",
          "تشفير",
        ],
        optionsEn: [
          "24-bit VNI for millions of virtual networks",
          "Longer cables",
          "NAT",
          "Encryption",
        ],
        answer: 0,
        explanationAr: "وفرة معرّفات فوق تحتية موجهة بلا مد فيزيائي.",
        explanationEn:
          "Identifier abundance over routed underlay without physical stretching.",
      },
      {
        questionAr: "EVPN يعلن عناوين MAC/IP عبر BGP ليحقق:",
        questionEn: "EVPN advertises MAC/IP via BGP to achieve:",
        optionsAr: [
          "فيضان أكبر",
          "معرفة مواقع بلا فيضان تعلم وتعدد مسارات",
          "تشفير كامل",
          "إلغاء تحتية",
        ],
        optionsEn: [
          "More flooding",
          "Location knowledge without flood learning, multipath",
          "Full encryption",
          "Removing underlay",
        ],
        answer: 1,
        explanationAr: "مستوى تحكم ذكي بدل تعلم بالفيضان.",
        explanationEn: "Intelligent control plane instead of flood learning.",
      },
      {
        questionAr: "حزم كبيرة تسقط عبر VXLAN وصغيرة تعمل. فحص أول؟",
        questionEn: "Large packets drop over VXLAN, small work. First check?",
        optionsAr: ["قناة لاسلكي", "DNS", "MTU تحتية وعبء تغليف", "كلمة مرور"],
        optionsEn: [
          "Wireless channel",
          "DNS",
          "Underlay MTU and encapsulation overhead",
          "Password",
        ],
        answer: 2,
        explanationAr: "تغليف يضيف بايتات تتجاوز MTU تقليديًا.",
        explanationEn: "Encapsulation adds bytes exceeding traditional MTU.",
      },
      {
        questionAr: "سقوط عمود واحد في ورقة وعمود أثره الصحيح تصميمًا؟",
        questionEn: "One spine failure in leaf-spine correctly causes:",
        optionsAr: [
          "فقدان مستأجرين",
          "حلقة",
          "قطع مركز كامل",
          "تقليل سعة بلا قطع اتصال",
        ],
        optionsEn: [
          "Tenant loss",
          "Loop",
          "Full center cut",
          "Capacity reduction without disconnect",
        ],
        answer: 3,
        explanationAr: "مسارات متساوية كثيرة تمتص عطل عمود.",
        explanationEn: "Many equal paths absorb a spine failure.",
      },
    ],
  },
  {
    slug: "ccnp-network-apis-yang",
    titleAr: "واجهات برمجة شبكات (Network APIs): REST وNETCONF وRESTCONF وYANG",
    titleEn: "Network APIs: REST, NETCONF, RESTCONF, and YANG",
    summaryAr:
      "إدارة شبكات بأوامر يدوية لا تتوسع ولا تتدقق: ندرس واجهات REST وJSON، وNETCONF بمعاملات وترشيح XML، وRESTCONF فوق HTTPS، ونماذج YANG تعرّف بنية تهيئة وحالة، وبيانات تشغيلية وقياس عن بعد (Telemetry) تدفقية، مع مختبر Packet Tracer ومحاكاة طلبات API موثقة بطلب واستجابة وتحقق حالة.",
    summaryEn:
      "Manual-command network management does not scale or audit: REST APIs and JSON, NETCONF transactions and XML filtering, RESTCONF over HTTPS, YANG models defining configuration and state structure, and streaming telemetry, with a Packet Tracer lab and documented simulated API requests with request/response and state verification.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8040",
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
      "شرح REST وJSON وعمليات قراءة وكتابة على موارد شبكة.",
      "التمييز بين NETCONF وRESTCONF وCLI في معاملات وأخطاء وبنية.",
      "قراءة نموذج YANG وفهم تهيئة وحالة وأنواع قيود.",
      "استخدام قياس عن بعد تدفقي بدل استطلاع دوري أعمى.",
      "محاكاة طلبات API موثقة في Packet Tracer وتحقق حالة قبل وبعد.",
    ],
    objectivesEn: [
      "Explain REST, JSON, and read/write operations on network resources.",
      "Distinguish NETCONF, RESTCONF, and CLI in transactions, errors, structure.",
      "Read a YANG model understanding config, state, types, and constraints.",
      "Use streaming telemetry instead of blind periodic polling.",
      "Simulate documented API requests in Packet Tracer verifying state before and after.",
    ],
    explanationAr: [
      "CLI مصمم لإنسان يقرأ نصًا حرًا يتغير بين إصدارات، وأتمتة تحلله هشة. واجهات برمجة (APIs) تعرض موارد شبكة ببنية بيانات معروفة: REST بعمليات HTTP وJSON لقراءة وكتابة موارد، وNETCONF بروتوكول إدارة بمعاملات ذرية وترشيح دقيق وتراجع عند خطأ، وRESTCONF واجهة REST فوق نماذج YANG نفسها بـHTTPS وJSON/XML. بنية معروفة تعني اختبارًا وتدقيقًا وتكرارًا آمنًا.",
      "YANG لغة نمذجة تعرّف شجرة تهيئة وحالة جهاز: عقد وأنواع وقيود وعلاقات، فيعرف برنامج قبل إرسال ما هو صالح وما سيُرفض ولماذا. تهيئة مقصودة (Intended Config) وحالة تشغيلية فعلية (Operational State) منفصلتان: ما طلبته وما يعمل فعلًا قد يختلفان بعطل أو تدخل، ومراقبة الفرق كشف انحراف (Drift) أساسي.",
      "قياس عن بعد تدفقي (Streaming Telemetry) يدفع جهاز قياساته باستمرار بنماذج YANG إلى مجمع، بدل استطلاع SNMP دوري يفقد ذروات بين عينات. بيانات غنية سريعة تحتاج مجمعًا وتخزينًا وسياسة احتفاظ، لا فيضانًا بلا سؤال تشغيلي يجيب عنه.",
    ],
    explanationEn: [
      "CLI is designed for humans reading free text that changes between versions; automation parsing it is fragile. APIs expose network resources with known data structure: REST with HTTP operations and JSON reading/writing resources; NETCONF management protocol with atomic transactions, precise filtering, and rollback on error; RESTCONF a REST interface over the same YANG models via HTTPS and JSON/XML. Known structure means testing, auditing, and safe repetition.",
      "YANG is a modeling language defining a device's configuration and state tree: nodes, types, constraints, relationships, so a program knows before sending what is valid, what will be rejected, and why. Intended config and operational state are separate: what you requested and what actually runs can differ by fault or intervention, and monitoring the difference is essential drift detection.",
      "Streaming telemetry pushes device measurements continuously by YANG models to a collector, instead of periodic SNMP polling missing peaks between samples. Rich fast data needs collector, storage, and retention policy—not flooding without an operational question it answers.",
    ],
    sections: [
      {
        title: {
          ar: "معاملة آمنة قابلة تراجع (Safe Transaction)",
          en: "Safe transaction with rollback",
        },
        paragraphs: {
          ar: [
            "تغيير API احترافي: اقرأ حالة قبل، تحقق من نموذج وقيود، طبّق معاملة ذرية أو مرشحًا، اقرأ حالة بعد، وقارن بمقصود، وتراجع تلقائيًا عند اختلاف أو خطأ. مفاتيح وصول بأقل امتياز وتدوير وسرية خزنة، وسجل من طلب ماذا ومتى ونتيجة.",
            "بيئة مختبر أو محاكاة أولًا لكل تغيير جماعي، وحدود معدل ومهلات واعادة محاولة بتراجع أسي حتى لا تتحول أتمتة عطلًا جماعيًا أسرع من إنسان.",
          ],
          en: [
            "A professional API change: read state before, validate model and constraints, apply an atomic or candidate transaction, read state after, compare with intended, and roll back automatically on difference or error. Least-privilege access keys, rotation, vault secrecy, and logs of who requested what, when, and result.",
            "Lab or simulation environment first for every bulk change, with rate limits, timeouts, and exponential-backoff retries so automation does not become a faster-than-human mass outage.",
          ],
        },
        code: {
          language: "http",
          snippet:
            'GET /restconf/data/ietf-interfaces:interfaces/interface=Gi0%2F1\nAccept: application/yang-data+json\nAuthorization: Bearer <vault-token>\n\n{"ietf-interfaces:interface":{"name":"Gi0/1","enabled":true,\n "oper-status":"up","speed":1000000000}}',
          explanation: {
            ar: "قراءة مورد واجهة بنموذج YANG واستجابة JSON بنيوية قابلة اختبار.",
            en: "Reading an interface resource by YANG model with structured JSON response, testable.",
          },
          expectedOutput:
            "HTTP/1.1 200 OK\nContent-Type: application/yang-data+json",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: طلبات موثقة (Packet Tracer Lab)",
          en: "Packet Tracer lab: documented requests",
        },
        paragraphs: {
          ar: [
            "ابنِ شبكة صغيرة في Packet Tracer ووثّق طلبات API محاكاة لقراءة واجهات وتغيير وصف أو حالة منفذ: طلب واستجابة وحالة قبل وبعد وخطأ متعمد ببيانات غير صالحة ورفضه بنموذج. صرّح بحدود محاكاة أداة لواجهات أجهزة حقيقية وقارن بCLI مكافئ.",
            "اكتب سكربت قراءة JSON يحلل استجابة محفوظة ويتحقق من حالة واجهة، واختبره على استجابة سليمة وأخرى خطأ.",
          ],
          en: [
            "Build a small Packet Tracer network and document simulated API requests reading interfaces and changing a port description or state: request, response, before/after state, and a deliberate invalid-data error rejected by model. State tool simulation limits for real device APIs and compare with equivalent CLI.",
            "Write a JSON-reading script parsing a saved response and verifying interface state; test it on healthy and error responses.",
          ],
        },
        table: {
          title: {
            ar: "واجهات إدارة (Management Interfaces)",
            en: "Management interfaces",
          },
          headers: {
            ar: [
              "الواجهة (Interface)",
              "البنية (Structure)",
              "القوة (Strength)",
            ],
            en: ["Interface", "Structure", "Strength"],
          },
          rows: [
            {
              cellsAr: ["CLI", "نص حر لإنسان", "تفاعل وتشخيص يدوي"],
              cellsEn: [
                "CLI",
                "Free text for humans",
                "Manual interaction and diagnosis",
              ],
            },
            {
              cellsAr: ["NETCONF", "XML ونماذج YANG", "معاملات ذرية وتراجع"],
              cellsEn: [
                "NETCONF",
                "XML and YANG models",
                "Atomic transactions and rollback",
              ],
            },
            {
              cellsAr: ["RESTCONF", "HTTP وJSON/XML وYANG", "تكامل ويب مألوف"],
              cellsEn: [
                "RESTCONF",
                "HTTP, JSON/XML, YANG",
                "Familiar web integration",
              ],
            },
            {
              cellsAr: [
                "Telemetry",
                "تدفق نماذج قياس",
                "ذروات لحظية بلا استطلاع أعمى",
              ],
              cellsEn: [
                "Telemetry",
                "Streaming measurement models",
                "Instant peaks without blind polling",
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
          ar: "تحليل نص CLI هش (Fragile CLI Parsing)",
          en: "Fragile CLI parsing",
        },
        body: {
          ar: "سكربت يعتمد صياغة عرض تتغير بإصدار فينكسر صامتًا أو يقرأ قيمة خاطئة بثقة.",
          en: "A script depending on show wording that changes by version breaks silently or reads a wrong value confidently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مفتاح API بصلاحية كاملة دائم (All-Power Key)",
          en: "All-power permanent API key",
        },
        body: {
          ar: "تسرب مفتاح أتمتة شامل يفتح شبكة كاملة؛ أقل امتياز وتدوير وسرية خزنة ومراقبة استخدام.",
          en: "A leaked all-power automation key opens the whole network; least privilege, rotation, vault secrecy, usage monitoring.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "كتابة جماعية بلا مختبر وتراجع (Bulk Write Without Lab)",
          en: "Bulk write without lab or rollback",
        },
        body: {
          ar: "أتمتة خاطئة تنشر عطلًا لمئات أجهزة أسرع من أي إنسان يوقفه؛ مختبر ومعاملة وتراجع شرط.",
          en: "Wrong automation spreads a fault to hundreds of devices faster than any human stops it; lab, transaction, rollback are conditions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم API تغيير آمن (Safe Change API)",
          en: "Exercise 1: safe change API design",
        },
        prompt: {
          ar: "صمّم تغيير وصف واجهات 100 جهاز عبر API: قراءة قبل، تحقق نموذج، معاملة، تحقق بعد، تراجع، سجل، حدود معدل.",
          en: "Design changing interface descriptions on 100 devices via API: read before, model validation, transaction, verify after, rollback, log, rate limits.",
        },
        requirements: {
          ar: [
            "خطوات معاملة وتراجع تلقائي محدد",
            "مفاتيح أقل امتياز وسجل تدقيق",
            "مختبر وحدود معدل ومهلات",
          ],
          en: [
            "Transaction steps and defined automatic rollback",
            "Least-privilege keys and audit log",
            "Lab, rate limits, timeouts",
          ],
        },
        hint: {
          ar: "اقرأ وقارن بعد كل كتابة، لا تثق باستجابة نجاح وحدها.",
          en: "Read and compare after every write; never trust success response alone.",
        },
        solution: {
          language: "text",
          code: "Read state -> validate YANG -> candidate/commit -> read verify\nMismatch/error -> automatic rollback + alert with diff\nKeys least-privilege vaulted, rate-limited, fully audited",
          explanation: {
            ar: "معاملة مقروءة قبل وبعد قابلة تراجع وتدقيق.",
            en: "A transaction read before/after, rollback-capable and auditable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص رفض API (API Rejection)",
          en: "Exercise 2: diagnose API rejection",
        },
        prompt: {
          ar: "طلب تغيير واجهة يُرفض 400 رغم CLI يقبل ما يشبهه. شخّص نموذج YANG وقيود نوع وصلاحية مفتاح واكتب إصلاحًا.",
          en: "An interface change request is rejected 400 though CLI accepts similar. Diagnose YANG model, type constraints, key permission; write a fix.",
        },
        requirements: {
          ar: [
            "قراءة جسم خطأ بنيوي لا رمز فقط",
            "مقارنة قيمة بنوع وقيد نموذج",
            "إصلاح وإثبات حالة بعد",
          ],
          en: [
            "Read structured error body, not only code",
            "Compare value with model type/constraint",
            "Fix and prove after-state",
          ],
        },
        hint: {
          ar: "خطأ API البنيوي يخبر عقدة وقيدًا منتهكًا بدقة.",
          en: "Structured API error names the exact node and violated constraint.",
        },
        solution: {
          language: "http",
          code: 'HTTP/1.1 400 Bad Request\n{"error":{"node":"speed","constraint":"range 0..1000000000",\n "value":10000000000}}\nFix value within YANG range, re-read state to verify',
          explanation: {
            ar: "نموذج يرفض قبل تطبيق خاطئ على جهاز إنتاج.",
            en: "Model rejects before wrong application on a production device.",
          },
        },
      },
    ],
    takeawaysAr: [
      "API بنية معروفة قابلة اختبار وتدقيق وتكرار آمن.",
      "NETCONF معاملات وتراجع وRESTCONF ويب فوق YANG.",
      "YANG نموذج تهيئة وحالة وقيود يعرفها برنامج قبل إرسال.",
      "قياس تدفقي يرى ذروات يفقدها استطلاع دوري.",
    ],
    takeawaysEn: [
      "APIs are known structure: testable, auditable, safely repeatable.",
      "NETCONF transactions and rollback; RESTCONF web over YANG.",
      "YANG models config, state, and constraints a program knows before sending.",
      "Streaming telemetry sees peaks periodic polling misses.",
    ],
    glossary: [
      {
        term: "نموذج YANG (YANG Model)",
        definition: {
          ar: "تعريف شجرة تهيئة وحالة بأنواع وقيود وعلاقات.",
          en: "Definition of config/state tree with types, constraints, relationships.",
        },
      },
      {
        term: "معاملة ذرية (Atomic Transaction)",
        definition: {
          ar: "تغيير يطبق كله أو لا شيء عند خطأ.",
          en: "A change applying all or nothing on error.",
        },
      },
      {
        term: "انحراف (Drift)",
        definition: {
          ar: "فرق تهيئة مقصودة عن حالة تشغيلية فعلية.",
          en: "Difference between intended config and actual operational state.",
        },
      },
      {
        term: "قياس تدفقي (Streaming Telemetry)",
        definition: {
          ar: "دفع قياسات مستمر بنماذج إلى مجمع.",
          en: "Continuous pushing of measurements by models to a collector.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Network APIs: structured resources, YANG models, transactions\n! read-verify-rollback, least-privilege keys, lab before bulk",
    quiz: [
      {
        questionAr: "أتمتة تحلل نص CLI تنكسر بإصدار جديد لأن:",
        questionEn:
          "Automation parsing CLI text breaks on new version because:",
        optionsAr: [
          "نص حر لإنسان يتغير صياغته بلا عقد بنية",
          "JSON أبطأ",
          "أجهزة ترفض",
          "CLI أسرع",
        ],
        optionsEn: [
          "Free human text changes wording without structure contract",
          "JSON is slower",
          "Devices refuse",
          "CLI is faster",
        ],
        answer: 0,
        explanationAr: "API بنية معروفة عقد ثابت لبرنامج.",
        explanationEn: "API known structure is a stable contract for programs.",
      },
      {
        questionAr: "NETCONF يتميز تشغيليًا بـ:",
        questionEn: "NETCONF operationally features:",
        optionsAr: [
          "نص حر",
          "معاملات ذرية وتراجع عند خطأ",
          "بلا مصادقة",
          "UDP فقط",
        ],
        optionsEn: [
          "Free text",
          "Atomic transactions and rollback on error",
          "No authentication",
          "UDP only",
        ],
        answer: 1,
        explanationAr: "تغيير كله أو لا شيء يحمي إنتاجًا.",
        explanationEn: "All-or-nothing change protects production.",
      },
      {
        questionAr: "YANG يعرّف أساسًا:",
        questionEn: "YANG mainly defines:",
        optionsAr: [
          "قنوات لاسلكي",
          "كابلات",
          "شجرة تهيئة وحالة بأنواع وقيود",
          "كلمات مرور",
        ],
        optionsEn: [
          "Wireless channels",
          "Cables",
          "Config/state tree with types and constraints",
          "Passwords",
        ],
        answer: 2,
        explanationAr: "نموذج يعرف برنامج صلاحيته قبل إرسال.",
        explanationEn: "A model whose validity a program knows before sending.",
      },
      {
        questionAr: "قياس تدفقي يتفوق استطلاعًا دوريًا في:",
        questionEn: "Streaming telemetry beats periodic polling in:",
        optionsAr: [
          "إلغاء مجمع",
          "تقليل بيانات دائمًا",
          "حفظ أسرار",
          "رؤية ذروات لحظية بين عينات",
        ],
        optionsEn: [
          "Removing collector",
          "Always less data",
          "Secret keeping",
          "Seeing instant peaks between samples",
        ],
        answer: 3,
        explanationAr: "دفع مستمر يكشف ما يفوت عينات متباعدة.",
        explanationEn: "Continuous push reveals what spaced samples miss.",
      },
    ],
  },
  {
    slug: "ccnp-python-network-automation",
    titleAr:
      "أتمتة شبكات بPython: Netmiko وNAPALM وAnsible ومهام آمنة قابلة تكرار",
    titleEn:
      "Network automation with Python: Netmiko, NAPALM, Ansible, and safe repeatable tasks",
    summaryAr:
      "مهندس شبكة حديث يكتب كودًا آمنًا: ندرس Python لأتمتة أجهزة، وNetmiko لاتصال CLI منظم، وNAPALM بواجهة موحدة وتهيئة مرشحة ومقارنة وتراجع، وAnsible بمهام تعريفية وقابلية تكرار (Idempotence)، وأسرار وخزائن واختبار وحدات ومحاكاة، مع مختبر Packet Tracer وسكربت يقرأ حالة ويولد تقريرًا بلا تغيير خطر.",
    summaryEn:
      "A modern network engineer writes safe code: Python for device automation, Netmiko for organized CLI connection, NAPALM with unified interface, candidate configuration, diff, and rollback, Ansible with declarative idempotent tasks, secrets/vaults, unit testing and simulation, with a Packet Tracer lab and a script reading state and generating a report without risky change.",
    duration: "100 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8040",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
      "أساسيات Python: متغيرات وقوائم وقواميس ودوال ومعالجة أخطاء.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
      "Python basics: variables, lists, dictionaries, functions, error handling.",
    ],
    objectivesAr: [
      "كتابة سكربت Python يقرأ حالة أجهزة ويولد تقريرًا منظمًا.",
      "استخدام Netmiko باتصال آمن ومهلات ومعالجة أخطاء لكل جهاز.",
      "استخدام NAPALM بتهيئة مرشحة ومقارنة وتراجع قبل اعتماد.",
      "بناء مهمة Ansible تعريفية قابلة تكرار بلا تغيير عند إعادة تشغيل.",
      "تشغيل أتمتة قراءة في مختبر Packet Tracer وتوثيق حدود محاكاة.",
    ],
    objectivesEn: [
      "Write a Python script reading device state and generating a structured report.",
      "Use Netmiko with secure connection, timeouts, and per-device error handling.",
      "Use NAPALM candidate configuration, diff, and rollback before commit.",
      "Build a declarative Ansible task idempotent with no change on rerun.",
      "Run read automation in a Packet Tracer lab documenting simulation limits.",
    ],
    explanationAr: [
      "أتمتة تبدأ قراءة لا كتابة: جرد أجهزة ونسخ تهيئة وتقارير امتثال بلا خطر، ثم تغييرات صغيرة مختبرة بتراجع. Python لغة مهندس شبكة لأدوات اتصال وتحليل بيانات ومكتبات ناضجة. Netmiko ينظم اتصال SSH وCLI بأنواع أجهزة ومهلات، لكنه يبقى نصًا يحتاج تحليلًا حذرًا واختبار صياغات.",
      "NAPALM يوحد واجهة مصنّعين كثر: قراءة حقائق وواجهات وجيران ببنية موحدة، وتهيئة مرشحة تقارن (Diff) قبل اعتماد وتراجع عند خطأ. Ansible تعريفي: تصف حالة مقصودة فيحققها ويثبت قابلية تكرار (Idempotence) بإعادة تشغيل بلا تغيير إن تحققت. أدوات مختلفة لمهام مختلفة: سكربت مخصص، وواجهة موحدة، وتنسيق أسطول تعريفي.",
      "سلامة كود شبكة: أسرار خزنة لا شيفرة، وقائمة أجهزة مقصودة صريحة لا اكتشاف عشوائي، ووضع فحص (Check Mode) ومقارنة قبل كتابة، وحدود تزامن ومهلات وإعادة محاولة، وسجل لكل جهاز ونتيجة، واختبارات وحدات ببيانات محاكاة قبل إنتاج. أتمتة بلا هذه ضوابط عطل جماعي مبرمج.",
    ],
    explanationEn: [
      "Automation starts reading, not writing: device inventory, configuration backups, compliance reports without risk, then small tested changes with rollback. Python is the network engineer's language for connection tools, data analysis, and mature libraries. Netmiko organizes SSH/CLI connection with device types and timeouts, but remains text needing careful parsing and wording tests.",
      "NAPALM unifies many vendors' interfaces: reading facts, interfaces, neighbors in unified structure, and candidate configuration compared by diff before commit with rollback on error. Ansible is declarative: describe intended state, it achieves it and proves idempotence by rerunning with no change if already achieved. Different tools for different tasks: custom script, unified interface, declarative fleet orchestration.",
      "Network-code safety: vault secrets not code, explicit intended device list not random discovery, check mode and diff before writing, concurrency limits, timeouts, retries, per-device result logging, and unit tests with simulated data before production. Automation without these controls is a programmed mass outage.",
    ],
    sections: [
      {
        title: {
          ar: "أتمتة قراءة أولًا (Read-First Automation)",
          en: "Read-first automation",
        },
        paragraphs: {
          ar: [
            "أول سكربت إنتاجي يجمع نسخ تهيئة وحقائق واجهات وجيران ويقارن امتثالًا بمعيار، بلا أي كتابة. يبني ثقة وبيانات وخط أساس، ويكشف أجهزة شاذة، ويختبر اتصالًا وأسرارًا ومهلات بأمان. كتابة لاحقة صغيرة النطاق بفحص ومقارنة وتراجع ونافذة تغيير.",
            "كل تشغيل بتقرير: نجاح وفشل لكل جهاز وسبب ووقت، ولا فشل صامت يخفي نصف أسطول. إعادة تشغيل قراءة آمنة دائمًا وقابلة تكرار بطبيعتها.",
          ],
          en: [
            "The first production script collects configuration backups, interface/neighbor facts, and compares compliance with a standard, writing nothing. It builds trust, data, and baseline, exposes anomalous devices, and tests connectivity, secrets, and timeouts safely. Later writing is small-scope with check, diff, rollback, and a change window.",
            "Every run reports success and failure per device with reason and time; no silent failure hiding half the fleet. Read reruns are always safe and inherently repeatable.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from netmiko import ConnectHandler\nimport os, json\n\ndef collect(device):\n    try:\n        with ConnectHandler(**device, timeout=10) as conn:\n            return {"host": device["host"], "ok": True,\n                    "version": conn.send_command("show version | include Version")}\n    except Exception as exc:\n        return {"host": device["host"], "ok": False, "error": str(exc)}\n\ndevices = [{"device_type": "cisco_ios", "host": "10.200.0.1",\n            "username": os.environ["NET_USER"],\n            "password": os.environ["NET_PASS"]}]\nprint(json.dumps([collect(d) for d in devices], indent=2))',
          explanation: {
            ar: "قراءة آمنة بأسرار بيئة خزنة ومهلة ومعالجة خطأ لكل جهاز وتقرير JSON.",
            en: "Safe reading with vault environment secrets, timeout, per-device error handling, JSON report.",
          },
          expectedOutput:
            '[\n  {"host": "10.200.0.1", "ok": true, "version": "Version 17.9"}\n]',
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: تقرير حالة (Packet Tracer Lab)",
          en: "Packet Tracer lab: state report",
        },
        paragraphs: {
          ar: [
            "ابنِ شبكة صغيرة في Packet Tracer ووثّق أجهزة وحقائقها المتوقعة، ثم اكتب سكربت Python يحلل بيانات حالة محفوظة بصيغة JSON ويولد تقرير امتثال: واجهات ساقطة، ونسخ برامج قديمة، وجيران مفقودون. صرّح بحدود اتصال محاكي بأدوات حقيقية واختبر سكربت ببيانات سليمة وشاذة.",
            "أضف مهمة Ansible تعريفية مقترحة بفحص ومقارنة دون تنفيذ خطر، ووثّق قابلية تكرارها المتوقعة.",
          ],
          en: [
            "Build a small Packet Tracer network documenting devices and expected facts, then write a Python script analyzing saved JSON state data generating a compliance report: down interfaces, old software versions, missing neighbors. State simulator limits with real tools and test the script on healthy and anomalous data.",
            "Add a proposed declarative Ansible task with check and diff without risky execution, documenting its expected idempotence.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أسرار لا تسكن شيفرة (Secrets Never in Code)",
            en: "Secrets never live in code",
          },
          body: {
            ar: "كلمة مرور في مستودع كود تسرب دائم بتاريخ Git؛ خزنة وبيئة تشغيل وتدوير وأقل امتياز.",
            en: "A password in a code repository is permanent leakage in Git history; vault, runtime environment, rotation, least privilege.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كتابة جماعية أول أتمتة (Bulk Write First)",
          en: "Bulk write as first automation",
        },
        body: {
          ar: "أول سكربت يغير مئات أجهزة بلا قراءة ومختبر وتراجع وصفة عطل جماعي سريع.",
          en: "A first script changing hundreds of devices without reading, lab, and rollback is a fast mass-outage recipe.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فشل صامت نصف أسطول (Silent Half-Fleet Failure)",
          en: "Silent half-fleet failure",
        },
        body: {
          ar: "سكربت يبتلع أخطاء ويعلن نجاحًا عامًا يخفي أجهزة لم تصلها سياسة أمن حرجة.",
          en: "A script swallowing errors and declaring general success hides devices a critical security policy never reached.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أسرار في مستودع (Secrets in Repository)",
          en: "Secrets in repository",
        },
        body: {
          ar: "حذف كلمة من ملف لا يمحو تاريخ Git؛ تدوير فوري وخزنة ومسح مستودع واجب عند تسرب.",
          en: "Deleting a password from a file does not erase Git history; immediate rotation, vault, and repository scan are required on leak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سكربت تقرير امتثال (Compliance Report Script)",
          en: "Exercise 1: compliance report script",
        },
        prompt: {
          ar: "اكتب سكربت Python يقرأ بيانات أجهزة JSON ويبلغ عن واجهات ساقطة وبرامج قديمة وجيران مفقودين، باختبارات بيانات سليمة وشاذة.",
          en: "Write a Python script reading device JSON data reporting down interfaces, old software, and missing neighbors, with healthy and anomalous data tests.",
        },
        requirements: {
          ar: [
            "معالجة خطأ لكل جهاز وتقرير منظم",
            "اختبارات بيانات سليمة وشاذة وناقصة",
            "لا أسرار في شيفرة ولا كتابة أجهزة",
          ],
          en: [
            "Per-device error handling and structured report",
            "Healthy, anomalous, and missing-data tests",
            "No secrets in code and no device writing",
          ],
        },
        hint: {
          ar: "قراءة وتقرير أولًا، كتابة لاحقًا بضوابط.",
          en: "Reading and reporting first; writing later with controls.",
        },
        solution: {
          language: "python",
          code: 'def report(devices):\n    issues = []\n    for d in devices:\n        for iface in d.get("interfaces", []):\n            if iface["status"] != "up":\n                issues.append(f"{d[\'host\']} {iface[\'name\']} down")\n    return issues or ["all healthy"]',
          explanation: {
            ar: "سكربت قراءة مختبر ببيانات شاذة قبل أي إنتاج.",
            en: "A read script tested with anomalous data before any production.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مهمة Ansible قابلة تكرار (Idempotent Ansible)",
          en: "Exercise 2: idempotent Ansible task",
        },
        prompt: {
          ar: "صمّم مهمة Ansible تضمن وصف واجهة إدارة وبانر تحذير على أجهزة، بفحص ومقارنة وإعادة تشغيل بلا تغيير.",
          en: "Design an Ansible task ensuring management interface description and warning banner on devices, with check, diff, and rerun without change.",
        },
        requirements: {
          ar: [
            "حالة مقصودة تعريفية لا خطوات عمياء",
            "وضع فحص ومقارنة قبل تطبيق",
            "إثبات قابلية تكرار بإعادة تشغيل",
          ],
          en: [
            "Declarative intended state, not blind steps",
            "Check mode and diff before applying",
            "Idempotence proven by rerun",
          ],
        },
        hint: {
          ar: "إعادة تشغيل بلا تغيير دليل حالة مقصودة محققة.",
          en: "Rerun without change proves intended state achieved.",
        },
        solution: {
          language: "yaml",
          code: "- name: Ensure management banner\n  cisco.ios.ios_banner:\n    banner: login\n    text: Authorized access only\n    state: present\n  check_mode: false  # run with --check --diff first",
          explanation: {
            ar: "تعريفي قابل فحص وتكرار وتدقيق أسطول.",
            en: "Declarative, checkable, repeatable, fleet-auditable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أتمتة تبدأ قراءة وتقريرًا ثم كتابة صغيرة مختبرة بتراجع.",
      "Netmiko اتصال منظم وNAPALM وحدة ومقارنة وAnsible تعريفي قابل تكرار.",
      "أسرار خزنة وقائمة مقصودة وفحص ومقارنة وسجل لكل جهاز.",
      "اختبارات بيانات محاكاة قبل إنتاج شرط سلامة كود شبكة.",
    ],
    takeawaysEn: [
      "Automation starts reading/reporting, then small tested writing with rollback.",
      "Netmiko organized connection, NAPALM unity/diff, Ansible declarative idempotent.",
      "Vault secrets, intended list, check/diff, per-device logging.",
      "Simulated-data tests before production are network-code safety conditions.",
    ],
    glossary: [
      {
        term: "قابلية التكرار (Idempotence)",
        definition: {
          ar: "إعادة تشغيل بلا تغيير إن تحققت حالة مقصودة.",
          en: "Rerunning without change if intended state is achieved.",
        },
      },
      {
        term: "تهيئة مرشحة (Candidate Config)",
        definition: {
          ar: "تغيير مقترح يقارن قبل اعتماد أو تراجع.",
          en: "Proposed change compared before commit or rollback.",
        },
      },
      {
        term: "وضع الفحص (Check Mode)",
        definition: {
          ar: "محاكاة مهمة تعرض تغييرات دون تنفيذها.",
          en: "Task simulation showing changes without executing them.",
        },
      },
      {
        term: "خزنة أسرار (Secrets Vault)",
        definition: {
          ar: "حفظ اعتمادات مشفرًا بوصول مقيد وتدوير.",
          en: "Encrypted credential storage with restricted access and rotation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Automation: read first, check/diff, rollback, vault secrets\n! per-device report; test with simulated data before production",
    quiz: [
      {
        questionAr: "أول أتمتة إنتاجية آمنة غالبًا؟",
        questionEn: "Safest first production automation usually?",
        optionsAr: [
          "قراءة جرد ونسخ وتقرير امتثال بلا كتابة",
          "حذف مسارات",
          "ترقية برامج كلها",
          "تغيير جماعي",
        ],
        optionsEn: [
          "Inventory, backup, compliance report reading without writing",
          "Delete routes",
          "Upgrade all software",
          "Bulk change",
        ],
        answer: 0,
        explanationAr: "قراءة تبني ثقة وبيانات بلا خطر تغيير.",
        explanationEn: "Reading builds trust and data without change risk.",
      },
      {
        questionAr: "قابلية تكرار Idempotence تثبت بـ:",
        questionEn: "Idempotence is proven by:",
        optionsAr: [
          "تشغيل أسرع",
          "إعادة تشغيل بلا تغيير عند تحقق حالة مقصودة",
          "أخطاء أقل",
          "كود أقصر",
        ],
        optionsEn: [
          "Faster run",
          "Rerun without change when intended state achieved",
          "Fewer errors",
          "Shorter code",
        ],
        answer: 1,
        explanationAr: "حالة تعريفية مستقرة لا خطوات تتراكم آثارها.",
        explanationEn:
          "Stable declarative state, not steps accumulating effects.",
      },
      {
        questionAr: "كلمة مرور اكتشفت في مستودع كود. إجراء صحيح؟",
        questionEn: "Password discovered in code repository. Correct action?",
        optionsAr: [
          "تغيير اسم ملف",
          "حذف سطر فقط",
          "تدوير فوري وخزنة ومسح تاريخ وتدقيق استخدام",
          "تجاهل إن كان خاصًا",
        ],
        optionsEn: [
          "Rename file",
          "Delete line only",
          "Immediate rotation, vault, history scan, usage audit",
          "Ignore if private",
        ],
        answer: 2,
        explanationAr: "تاريخ Git ذاكرة تسرب لا يمحوه حذف حالي.",
        explanationEn:
          "Git history is leak memory current deletion does not erase.",
      },
      {
        questionAr: "NAPALM يميزه عن Netmiko أساسًا:",
        questionEn: "NAPALM differs from Netmiko mainly by:",
        optionsAr: [
          "بلا اتصال",
          "سرعة كابل",
          "لغة أخرى",
          "واجهة موحدة مصنّعين وتهيئة مرشحة ومقارنة وتراجع",
        ],
        optionsEn: [
          "No connection",
          "Cable speed",
          "Another language",
          "Unified multi-vendor interface, candidate config, diff, rollback",
        ],
        answer: 3,
        explanationAr: "توحيد وبنية بدل نص CLI منظم فقط.",
        explanationEn:
          "Unification and structure instead of merely organized CLI text.",
      },
    ],
  },
  {
    slug: "ccnp-config-management-git",
    titleAr:
      "إدارة تهيئة وGit (Configuration Management): مصدر حقيقة واحد وتغييرات مراجعة",
    titleEn:
      "Configuration management and Git: one source of truth and reviewed changes",
    summaryAr:
      "تهيئات أجهزة متناثرة بلا تاريخ تعني لا أحد يعرف ما تغير ومتى ولماذا. ندرس مصدر حقيقة واحدًا (Source of Truth) وGit بفروع وطلبات مراجعة، وقوالب تهيئة ومتغيرات، وكشف انحراف بين مقصود وفعلي، ونسخًا احتياطية واستعادة مختبرة، مع مختبر Packet Tracer ونسخ تهيئة ومقارنة تغيير وتراجع موثق.",
    summaryEn:
      "Scattered device configurations without history mean nobody knows what changed, when, or why. We study a single source of truth, Git branches and review requests, configuration templates and variables, drift detection between intended and actual, backups and tested restore, with a Packet Tracer lab backing up configuration, diffing a change, and documenting rollback.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8040",
    prerequisitesAr: [
      "إتمام أساسيات الشبكات (Networking Fundamentals) أو معرفة مكافئة بمستوى CCNA: عنونة IPv4/IPv6 وتقسيم فرعي (Subnetting) وVLAN والتوجيه الثابت وبروتوكولات أساسية.",
      "راحة مع سطر أوامر أجهزة الشبكة (CLI) وأوامر العرض (show) والتحقق قبل التغيير وبعده.",
      "تثبيت محاكي Packet Tracer أو ما يعادله لبناء مختبرات هذا الكورس وتوثيق نتائجها.",
      "أساسيات Git: مستودع والتزام وفروع ومقارنة فروق.",
    ],
    prerequisitesEn: [
      "Completion of Networking Fundamentals or equivalent CCNA-level knowledge: IPv4/IPv6 addressing, subnetting, VLANs, static routing, and core protocols.",
      "Comfort with network-device CLI and show/verification commands before and after every change.",
      "Packet Tracer or an equivalent simulator installed to build and document this course's labs.",
      "Git basics: repository, commit, branches, and diffs.",
    ],
    objectivesAr: [
      "بناء مصدر حقيقة تهيئة واحد بقوالب ومتغيرات أجهزة ومواقع.",
      "استخدام Git بفروع ومراجعة وتاريخ تغييرات قابل تدقيق.",
      "كشف انحراف بين تهيئة مقصودة وفعلية وتقريره دوريًا.",
      "نسخ احتياطي تهيئات واستعادة مختبرة بزمن محسوب.",
      "نسخ ومقارنة وتراجع تهيئة في Packet Tracer بتوثيق كامل.",
    ],
    objectivesEn: [
      "Build one configuration source of truth with templates and device/site variables.",
      "Use Git branches, review, and auditable change history.",
      "Detect drift between intended and actual configuration and report it periodically.",
      "Back up configurations and test restore with measured time.",
      "Back up, diff, and roll back configuration in Packet Tracer with full documentation.",
    ],
    explanationAr: [
      "كل جهاز يحمل تهيئته الحالية فقط، بلا سبب ولا تاريخ ولا بديل مراجع. مصدر حقيقة واحد (Source of Truth) يقلب العلاقة: تهيئة مقصودة تولد من قوالب ومتغيرات أجهزة ومواقع في مستودع Git، وتراجع ككود، وتنشر بأتمتة مختبرة، وتقارن دوريًا بفعلية أجهزة لكشف انحراف تدخل يدوي أو عطل. جهاز يصبح تنفيذًا لمصدر لا مصدرًا وحيدًا لنفسه.",
      "قوالب (Templates) تفصل بنية مشتركة عن متغيرات: قالب مبدّل وصول بVLANs وحمايات موحدة، ومتغيرات موقع وأسماء وعناوين لكل جهاز. تغيير معيار مرة واحدة يولد تهيئات أسطول كله بمقارنة فروق مراجعة قبل نشر. متغيرات خاطئة بلا تحقق مخطط تنشر خطأ موحدًا بسرعة، فتحقق آلي واختبار توليد شرط.",
      "نسخ احتياطية مجدولة بتهيئات فعلية وتاريخ وإصدارات، واستعادة مختبرة دوريًا بزمن محسوب وخطوات موثقة، لأن نسخة لم تستعد يومًا أمل لا خطة. تغيير إنتاج بفرع وطلب مراجعة وتذكرة ونافذة وتراجع محدد قبل تنفيذ، وسجل نشر لكل جهاز ونتيجة.",
    ],
    explanationEn: [
      "Each device holds only its current configuration, without reason, history, or reviewed alternative. A single source of truth inverts the relationship: intended configuration generated from templates and device/site variables in a Git repository, reviewed as code, deployed by tested automation, and periodically compared with actual devices to detect manual-intervention or fault drift. A device becomes an execution of the source, not sole source of itself.",
      "Templates separate shared structure from variables: an access-switch template with unified VLANs and protections, and site/name/address variables per device. Changing a standard once generates the whole fleet's configurations with reviewed diffs before deployment. Wrong variables without schema validation deploy a unified error fast, so automated validation and generation testing are conditions.",
      "Scheduled backups of actual configurations with history and versions, and periodically tested restore with measured time and documented steps, because a backup never restored is hope, not a plan. Production change by branch, review request, ticket, window, and defined rollback before execution, with deployment log per device and result.",
    ],
    sections: [
      {
        title: {
          ar: "انحراف يكشف قبل حادث (Drift Detection)",
          en: "Drift detection before incident",
        },
        paragraphs: {
          ar: [
            "مقارنة دورية آلية بين مقصود مصدر حقيقة وفعلي أجهزة تبلغ عن فروق مصنفة: أمني حرج، وتشغيلي، وتجميلي. انحراف إما تدخل طارئ مشروع يوثق ويعتمد في مصدر، أو تغيير غير مصرح يعاد أو يحقق فيه. صمت انحراف يعني مصدر حقيقة كاذبًا يثق به فريق عند استعادة.",
            "تقرير انحراف أسبوعي بمالك ومهلة معالجة، وقياس نسبة أجهزة مطابقة كمؤشر صحة تشغيل لا زخرفة لوحة.",
          ],
          en: [
            "Periodic automated comparison between source-of-truth intended and device actual reports classified differences: security-critical, operational, cosmetic. Drift is either legitimate emergency intervention documented and approved into the source, or unauthorized change reverted or investigated. Silent drift means a false source of truth the team trusts during restore.",
            "Weekly drift report with owner and remediation deadline, and percentage of compliant devices measured as an operational health indicator, not dashboard decoration.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'git checkout -b change/branch-qos-2026-12\n# edit templates/vars, generate configs, review diff\ngit diff --stat\ngit commit -m "Branch QoS: voice priority bounded, ticket NET-1234"\n# open review request; deploy in window with rollback commit ready',
          explanation: {
            ar: "فرع ومراجعة فروق وتذكرة وتراجع جاهز قبل نشر إنتاج.",
            en: "Branch, diff review, ticket, and ready rollback before production deployment.",
          },
          expectedOutput:
            "templates/access-switch.j2 | 12 +++++++++---\nvars/branch-01.yml         |  4 ++--\n2 files changed, 14 insertions(+), 4 deletions(-)",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: نسخ ومقارنة وتراجع (Packet Tracer Lab)",
          en: "Packet Tracer lab: backup, diff, and rollback",
        },
        paragraphs: {
          ar: [
            "ابنِ مبدّلًا وموجّهًا في Packet Tracer وانسخ تهيئتيهما احتياطيًا بتوثيق وقت وإصدار، ثم طبّق تغييرًا مخططًا وقارن فروق قبل وبعد، ثم ازرع انحرافًا يدويًا غير موثق واكشفه بمقارنة مصدر، ثم تراجع لنسخة سابقة وتحقق من عودة خدمة وقس زمن استعادة.",
            "وثّق سجل تغيير كامل: سبب ومراجع ونافذة ونتيجة وتراجع، وناقش فرق نسخة احتياطية عن مصدر حقيقة مولد.",
          ],
          en: [
            "Build a switch and router in Packet Tracer, back up both configurations documenting time and version, apply a planned change and diff before/after, plant undocumented manual drift and detect it by source comparison, then roll back to the prior version, verify service return, and measure restore time.",
            "Document a complete change log: reason, reviewer, window, result, rollback; discuss backup versus generated source of truth difference.",
          ],
        },
        table: {
          title: {
            ar: "مصدر حقيقة مقابل نسخ (Source vs Backup)",
            en: "Source of truth versus backup",
          },
          headers: {
            ar: [
              "الجانب (Aspect)",
              "مصدر حقيقة (Source of Truth)",
              "نسخة احتياطية (Backup)",
            ],
            en: ["Aspect", "Source of truth", "Backup"],
          },
          rows: [
            {
              cellsAr: ["الاتجاه", "مقصود يولد وينشر", "فعلي يحفظ لاستعادة"],
              cellsEn: [
                "Direction",
                "Intended generated and deployed",
                "Actual saved for restore",
              ],
            },
            {
              cellsAr: ["التاريخ", "مراجعة Git وتذاكر", "إصدارات زمنية"],
              cellsEn: ["History", "Git review and tickets", "Time versions"],
            },
            {
              cellsAr: ["كشف انحراف", "مقارنة مقصود بفعلي", "لا يكشف وحده"],
              cellsEn: [
                "Drift detection",
                "Intended vs actual comparison",
                "Does not detect alone",
              ],
            },
            {
              cellsAr: ["الاستعادة", "توليد ونشر من مصدر", "استرجاع ملف محفوظ"],
              cellsEn: [
                "Restore",
                "Generate and deploy from source",
                "Retrieve saved file",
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
          ar: "تعديل يدوي بلا تحديث مصدر (Manual Edit, Stale Source)",
          en: "Manual edit, stale source",
        },
        body: {
          ar: "إصلاح طارئ على جهاز لا يوثق في مصدر حقيقة يعاد كسره عند نشر تالٍ أو استعادة.",
          en: "An emergency device fix not documented in the source is re-broken at next deployment or restore.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسخ لم تستعد أبدًا (Untested Backups)",
          en: "Untested backups",
        },
        body: {
          ar: "نسخة احتياطية بلا استعادة مختبرة قد تكون ناقصة أو تالفة وتكتشف يوم كارثة فقط.",
          en: "A backup without tested restore may be incomplete or corrupt, discovered only on disaster day.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "أسرار في قوالب ومتغيرات (Secrets in Templates)",
          en: "Secrets in templates and variables",
        },
        body: {
          ar: "مفاتيح وكلمات في مستودع تهيئة تسرب بتاريخ Git؛ خزنة ومراجع سرية لا قيم صريحة.",
          en: "Keys and passwords in a configuration repository leak through Git history; vault and secret references, not plaintext values.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مصدر حقيقة أسطول (Fleet Source of Truth)",
          en: "Exercise 1: fleet source of truth",
        },
        prompt: {
          ar: "صمّم مستودع تهيئة ل100 مبدّل وصول و20 موجّهًا: قوالب ومتغيرات وتحقق توليد ومراجعة ونشر وانحراف أسبوعي.",
          en: "Design a configuration repository for 100 access switches and 20 routers: templates, variables, generation validation, review, deployment, weekly drift.",
        },
        requirements: {
          ar: [
            "بنية قوالب ومتغيرات موقع وجهاز",
            "تحقق مخطط واختبار توليد قبل مراجعة",
            "نشر مرحلي وتراجع وتقرير انحراف",
          ],
          en: [
            "Template and site/device variable structure",
            "Schema validation and generation test before review",
            "Phased deployment, rollback, drift report",
          ],
        },
        hint: {
          ar: "معيار واحد بقالب ومتغيرات لا نسخ ملفات متناثرة.",
          en: "One standard by template and variables, not scattered file copies.",
        },
        solution: {
          language: "text",
          code: "templates/ + vars/sites/ + vars/devices/ in Git\nCI: schema validate + generate + diff review\nDeploy phased with rollback; weekly drift report owner/deadline",
          explanation: {
            ar: "مصدر واحد يولد ويراجع وينشر ويكشف انحرافًا.",
            en: "One source generates, reviews, deploys, and detects drift.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص انحراف أمني (Security Drift)",
          en: "Exercise 2: diagnose security drift",
        },
        prompt: {
          ar: "مقارنة دورية أظهرت منفذ إدارة مفتوحًا بلا AAA على مبدّل فرع. شخّص مصدر انحراف واكتب احتواء وتصحيح مصدر ومنع تكرار.",
          en: "Periodic comparison shows an open management port without AAA on a branch switch. Diagnose drift source; write containment, source correction, and recurrence prevention.",
        },
        requirements: {
          ar: [
            "احتواء فوري بلا قطع عمل فرع",
            "تحقيق سجل تغيير ومنفذ ووقت",
            "تحديث مصدر أو إعادة جهاز لمقصود",
          ],
          en: [
            "Immediate containment without cutting branch business",
            "Investigate change log, executor, time",
            "Update source or return device to intended",
          ],
        },
        hint: {
          ar: "انحراف أمني حدث يستحق تحقيقًا لا إصلاحًا صامتًا فقط.",
          en: "Security drift is an incident deserving investigation, not only silent fixing.",
        },
        solution: {
          language: "text",
          code: "Contain: restrict mgmt ACL to jump host, preserve logs\nInvestigate: AAA accounting + Git history + ticket search\nCorrect: restore intended via source deployment, weekly drift alert",
          explanation: {
            ar: "احتواء وتحقيق وتصحيح مصدر يمنع عودة انحراف.",
            en: "Containment, investigation, and source correction prevent drift return.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مصدر حقيقة واحد يولد تهيئة ويراجعها ككود وينشرها بأتمتة.",
      "قوالب ومتغيرات وتحقق مخطط يمنع خطأ موحدًا سريعًا.",
      "انحراف مقصود وفعلي يكشف دوريًا ويعالج بمالك ومهلة.",
      "نسخ احتياطية تستعاد مختبرة بزمن محسوب لا أمل محفوظ.",
    ],
    takeawaysEn: [
      "One source of truth generates configuration, reviews it as code, deploys by automation.",
      "Templates, variables, and schema validation prevent fast unified error.",
      "Intended/actual drift detected periodically, handled with owner and deadline.",
      "Backups restored by test with measured time, not stored hope.",
    ],
    glossary: [
      {
        term: "مصدر الحقيقة (Source of Truth)",
        definition: {
          ar: "مرجع مقصود واحد تولد منه تهيئة وتنشر وتقارن.",
          en: "Single intended reference configuration is generated, deployed, and compared from.",
        },
      },
      {
        term: "القالب (Template)",
        definition: {
          ar: "بنية تهيئة مشتركة تملأ بمتغيرات جهاز وموقع.",
          en: "Shared configuration structure filled with device/site variables.",
        },
      },
      {
        term: "طلب مراجعة (Review Request)",
        definition: {
          ar: "تغيير مقترح يفحصه زميل قبل دمج ونشر.",
          en: "Proposed change a peer examines before merge and deployment.",
        },
      },
      {
        term: "استعادة مختبرة (Tested Restore)",
        definition: {
          ar: "استرجاع نسخة تجريبيًا بزمن وخطوات موثقة.",
          en: "Trial retrieval of a backup with documented time and steps.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Config management: Git source of truth, templates+vars, drift reports\n! tested restore, reviewed changes, secrets in vault only",
    quiz: [
      {
        questionAr: "تعديل طارئ على جهاز لم يحدث في مصدر حقيقة. خطره؟",
        questionEn:
          "Emergency device edit not updated in source of truth. Its risk?",
        optionsAr: [
          "يعاد كسره عند نشر أو استعادة تالية",
          "يسرع شبكة",
          "يلغي انحراف",
          "لا خطر",
        ],
        optionsEn: [
          "Re-broken at next deployment or restore",
          "Speeds network",
          "Cancels drift",
          "No risk",
        ],
        answer: 0,
        explanationAr: "مصدر كاذب أخطر من غياب مصدر عند ثقة فريق به.",
        explanationEn:
          "A false source is more dangerous than none when the team trusts it.",
      },
      {
        questionAr: "نسخة احتياطية موثوقة تثبت بـ:",
        questionEn: "A trustworthy backup is proven by:",
        optionsAr: [
          "حجم ملف",
          "استعادة مختبرة بزمن وخطوات موثقة",
          "اسم حديث",
          "ضغط جيد",
        ],
        optionsEn: [
          "File size",
          "Tested restore with documented time and steps",
          "Recent name",
          "Good compression",
        ],
        answer: 1,
        explanationAr: "ما لم يستعد قد لا يستعاد يوم حاجة.",
        explanationEn: "What was never restored may not restore on need day.",
      },
      {
        questionAr: "قوالب ومتغيرات تفيد أساسًا في:",
        questionEn: "Templates and variables mainly help:",
        optionsAr: [
          "زيادة أجهزة",
          "تشفير",
          "معيار واحد يولد أسطولًا بفروق موقع وجهاز",
          "إلغاء مراجعة",
        ],
        optionsEn: [
          "More devices",
          "Encryption",
          "One standard generating a fleet with site/device differences",
          "Canceling review",
        ],
        answer: 2,
        explanationAr: "تغيير معيار مرة ينتشر بمراجعة فروق.",
        explanationEn: "Changing a standard once spreads by reviewed diffs.",
      },
      {
        questionAr: "انحراف أمني مكتشف بمقارنة دورية يجب أن:",
        questionEn: "Security drift found by periodic comparison must be:",
        optionsAr: [
          "يتجاهل",
          "ينشر للجميع",
          "يصلح صامتًا فقط",
          "يحتوى ويحقق فيه ويصحح مصدره ويمنع تكراره",
        ],
        optionsEn: [
          "Ignored",
          "Broadcast to all",
          "Silently fixed only",
          "Contained, investigated, source-corrected, recurrence prevented",
        ],
        answer: 3,
        explanationAr: "انحراف أمني حدث لا ملاحظة تجميلية.",
        explanationEn: "Security drift is an incident, not a cosmetic note.",
      },
    ],
  },
  {
    slug: "ccnp-troubleshooting-methodology",
    titleAr:
      "منهجية استكشاف أخطاء (Troubleshooting Methodology): طبقات وفرضيات وأدلة بلا تخمين",
    titleEn:
      "Troubleshooting methodology: layers, hypotheses, and evidence without guessing",
    summaryAr:
      "مهندس محترف لا يبدل كابلات عشوائيًا: ندرس منهجيات طبقات OSI وdivide-and-conquer ومقارنة عامل/معطل وتتبع مسار، وصياغة فرضية قابلة دحض واختبار واحد متغير، وتوثيق خط زمني وأدلة، وتصعيد بمعلومات كاملة، مع مختبر Packet Tracer بعطل مزروع يشخص بمنهج مكتوب قبل لمس إعدادات.",
    summaryEn:
      "A professional engineer does not swap cables randomly: OSI-layer, divide-and-conquer, working-versus-broken comparison, and path-tracing methodologies, formulating a falsifiable hypothesis and one-variable tests, documenting timeline and evidence, and escalating with complete information, with a Packet Tracer lab with a planted fault diagnosed by written method before touching settings.",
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
      "اختيار منهجية تشخيص بحسب أعراض: طبقات أو تقسيم أو مقارنة أو مسار.",
      "صياغة فرضية قابلة دحض واختبار متغير واحد بنتيجة متوقعة.",
      "جمع أدلة قبل تغيير وحفظ حالة أصلية لتراجع آمن.",
      "توثيق خط زمني وقرارات وتصعيد بمعلومات كاملة قابلة متابعة.",
      "تشخيص عطل مزروع في Packet Tracer بمنهج مكتوب وقياس زمن.",
    ],
    objectivesEn: [
      "Choose diagnostic methodology by symptoms: layers, divide, compare, or path.",
      "Formulate a falsifiable hypothesis and one-variable test with expected result.",
      "Gather evidence before changing and preserve original state for safe rollback.",
      "Document timeline and decisions; escalate with complete followable information.",
      "Diagnose a planted Packet Tracer fault by written method with timed measurement.",
    ],
    explanationAr: [
      "تشخيص عشوائي يغير أشياء كثيرة معًا فيصلح أحيانًا بلا فهم ويكسر غالبًا بلا تراجع. منهجية تبدأ بتعريف مشكلة دقيق: من متأثر؟ منذ متى؟ ما تغير؟ ما يعمل وما لا يعمل؟ ثم منهج: طبقات OSI من فيزيائي إلى تطبيق أو عكسها بحسب أعراض، أو تقسيم وغزو (Divide and Conquer) من طبقة وسطى، أو مقارنة عامل بمعطل بفروق، أو تتبع مسار حزمة من مصدر لوجهة محطة محطة.",
      "فرضية قابلة دحض: «بوابة قسم خاطئة لأن ping داخل قسم يعمل وخارجه يفشل» تختبر بفحص بوابة وجدول ومسار، بنتيجة متوقعة قبل اختبار. متغير واحد كل مرة، وأدلة قبل تغيير، وحالة أصلية محفوظة، وتراجع جاهز. اختبار لا يميز فرضيات لا قيمة له مهما كان سريعًا.",
      "توثيق خط زمني بأوقات وأعراض واختبارات ونتائج وقرارات يحول حادثًا إلى معرفة فريق ويمنع إعادة اختبارات. تصعيد احترافي بملخص أثر وفرضيات مستبعدة بأدلة وحالة حالية وخطوة مقترحة، لا «شبكة لا تعمل تعالوا». بعد إصلاح تحقق خدمة ومراقبة ومنع تكرار ودرس مستفاد.",
    ],
    explanationEn: [
      "Random diagnosis changes many things at once, sometimes fixing without understanding and often breaking without rollback. Methodology starts with precise problem definition: who is affected? Since when? What changed? What works and what does not? Then a method: OSI layers physical-to-application or reverse by symptoms, divide-and-conquer from a middle layer, working-versus-broken comparison by differences, or tracing a packet path source-to-destination station by station.",
      "A falsifiable hypothesis—department gateway is wrong because intra-department ping works and outside fails—tests by checking gateway, table, and path, with expected result before the test. One variable at a time, evidence before change, original state preserved, rollback ready. A test that does not distinguish hypotheses is worthless however fast.",
      "Documenting a timeline with times, symptoms, tests, results, and decisions turns an incident into team knowledge and prevents repeated tests. Professional escalation with impact summary, hypotheses excluded by evidence, current state, and proposed next step—not network broken, come. After fixing: service verification, monitoring, recurrence prevention, lesson learned.",
    ],
    sections: [
      {
        title: {
          ar: "أسئلة تعريف مشكلة (Problem Definition)",
          en: "Problem definition questions",
        },
        paragraphs: {
          ar: [
            "من وكم متأثر؟ بداية دقيقة أم تدريجية؟ تغيير أخير معروف؟ نطاق: مستخدم وجهاز وقسم ومبنى وفرع؟ يعمل جزئيًا بأي نمط زمني أو وجهات؟ إجابات تضيق بحثًا من شبكة كاملة إلى طبقة ومحطة وفرضيات قليلة قبل أول أمر عرض.",
            "أدوات أدلة بترتيب: حالة واجهات وسجلات وجداول ومسار وتدفقات وقياس جودة، كلها قراءة قبل كتابة. تغيير تشخيصي واحد موثق بتراجع فوري إن لم يثبت فرضية.",
          ],
          en: [
            "Who and how many affected? Sharp or gradual start? Known recent change? Scope: user, device, department, building, branch? Partially working in what time or destination pattern? Answers narrow search from a whole network to a layer, station, and few hypotheses before the first show command.",
            "Evidence tools in order: interface state, logs, tables, path, flows, quality measurement—all reading before writing. One documented diagnostic change with immediate rollback if it does not prove the hypothesis.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Troubleshooting log template\nImpact: who/how many/since when/what changed\nWorks vs broken: scope and pattern\nHypothesis: falsifiable, expected test result\nTest (one variable): evidence before/after\nDecision: proven/rejected, rollback if needed, next hypothesis",
          explanation: {
            ar: "سجل تشخيص بفرضية ونتيجة متوقعة ومتغير واحد وتراجع.",
            en: "Diagnosis log with hypothesis, expected result, one variable, rollback.",
          },
          expectedOutput:
            "Log complete: impact, scope, falsifiable hypothesis, one-variable test with before/after evidence, decision recorded",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: عطل مزروع (Packet Tracer Lab)",
          en: "Packet Tracer lab: planted fault",
        },
        paragraphs: {
          ar: [
            "ابنِ شبكة أقسام ببوابات وتوجيه وخدمات، وازرع عطلًا واحدًا من قائمة سرية: بوابة خاطئة، أو قائمة منع، أو VLAN جذع ناقصة، أو مسار مفقود. شخّص بمنهج مكتوب وفرضيات واختبارات متغير واحد دون تغييرات عشوائية، وقس زمن وصول لسبب جذري وإصلاح وتحقق خدمة.",
            "وثّق خطًا زمنيًا كاملًا وفرضيات مستبعدة بأدلة، وناقش أي اختبار كان الأعلى قيمة تمييزية ولماذا.",
          ],
          en: [
            "Build a department network with gateways, routing, and services; plant one fault from a secret list: wrong gateway, deny list, missing trunk VLAN, or missing route. Diagnose by written method, hypotheses, and one-variable tests without random changes; measure time to root cause, fix, and service verification.",
            "Document a full timeline and hypotheses excluded by evidence; discuss which test had highest discriminating value and why.",
          ],
        },
        table: {
          title: {
            ar: "منهجيات تشخيص (Methodologies)",
            en: "Diagnostic methodologies",
          },
          headers: {
            ar: ["المنهجية (Method)", "تبدأ (Starts)", "تناسب (Fits)"],
            en: ["Method", "Starts", "Fits"],
          },
          rows: [
            {
              cellsAr: [
                "طبقات Layers",
                "فيزيائي أو تطبيق",
                "عطل طبقة مجهولة واسعة",
              ],
              cellsEn: [
                "Layers",
                "Physical or application",
                "Wide unknown-layer fault",
              ],
            },
            {
              cellsAr: [
                "تقسيم Divide",
                "طبقة وسطى كشبكة",
                "تضييق سريع بنصف بحث",
              ],
              cellsEn: [
                "Divide and conquer",
                "Middle layer like network",
                "Fast narrowing by half",
              ],
            },
            {
              cellsAr: [
                "مقارنة Compare",
                "عامل مقابل معطل",
                "مستخدم/فرع واحد شاذ",
              ],
              cellsEn: [
                "Compare",
                "Working vs broken",
                "One anomalous user/branch",
              ],
            },
            {
              cellsAr: [
                "تتبع مسار Path",
                "مصدر إلى وجهة",
                "اتصال وجهة محددة يفشل",
              ],
              cellsEn: [
                "Path tracing",
                "Source to destination",
                "Specific destination connectivity fails",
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
          ar: "تغييرات كثيرة معًا (Many Changes at Once)",
          en: "Many changes at once",
        },
        body: {
          ar: "إصلاح بلا معرفة سبب يعود عطلًا، وكسر بلا معرفة أي تغيير سببه يطيل حادثًا.",
          en: "Fixing without knowing cause returns as fault; breaking without knowing which change caused it prolongs incident.",
        },
      },
      {
        kind: "warning",
        title: { ar: "إعادة تشغيل أولًا (Reboot First)", en: "Reboot first" },
        body: {
          ar: "إعادة تشغيل تمحو أدلة وسجلات وحالة عطل وتعيد مشكلة دورية بلا سبب جذري.",
          en: "Reboot erases evidence, logs, and fault state, returning a periodic problem without root cause.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إصلاح بتعطيل أمن (Fix by Disabling Security)",
          en: "Fix by disabling security",
        },
        body: {
          ar: "إيقاف جدار أو مصادقة لاختبار ثم نسيان إعادته يحول تشخيصًا إلى ثغرة إنتاج.",
          en: "Disabling firewall or authentication to test then forgetting to restore turns diagnosis into a production hole.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تشخيص أعراض مكتوبة (Written Symptoms)",
          en: "Exercise 1: diagnose written symptoms",
        },
        prompt: {
          ar: "أعراض: قسم يصل داخليًا ولا يصل إنترنت، أقسام أخرى تعمل، بدأ بعد تغيير حافة. اكتب تعريف مشكلة وفرضيات مرتبة واختبارات تمييزية بنتائج متوقعة.",
          en: "Symptoms: a department reaches internally, not internet; other departments work; started after edge change. Write problem definition, ordered hypotheses, and discriminating tests with expected results.",
        },
        requirements: {
          ar: [
            "نطاق ونمط وتغيير أخير محددة",
            "فرضيات قابلة دحض مرتبة احتمالًا",
            "اختبار متغير واحد لكل فرضية",
          ],
          en: [
            "Scope, pattern, recent change defined",
            "Falsifiable hypotheses ordered by likelihood",
            "One-variable test per hypothesis",
          ],
        },
        hint: {
          ar: "قارن قسمًا عاملًا بمعطل في بوابة وسياسة وترجمة.",
          en: "Compare working vs broken department in gateway, policy, translation.",
        },
        solution: {
          language: "text",
          code: "Hypotheses: 1) edge policy/NAT for this subnet 2) gateway route missing\n3) ACL deny new rule. Tests: traceroute, NAT translations, ACL counters\nExpected: stop point identifies layer and station",
          explanation: {
            ar: "أعراض ونمط وتغيير أخير تضيق فرضيات قبل أوامر.",
            en: "Symptoms, pattern, and recent change narrow hypotheses before commands.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تصعيد احترافي (Professional Escalation)",
          en: "Exercise 2: professional escalation",
        },
        prompt: {
          ar: "اكتب تصعيد حادث لفريق أعلى: أثر وخط زمني وفرضيات مستبعدة بأدلة وحالة حالية وخطوة مقترحة ومخاطرها.",
          en: "Write an incident escalation to a senior team: impact, timeline, hypotheses excluded by evidence, current state, proposed step and risks.",
        },
        requirements: {
          ar: [
            "أثر عمل وعدد متأثرين وبداية دقيقة",
            "مستبعد بأدلة لا انطباعات",
            "خطوة مقترحة بتراجع ومخاطر",
          ],
          en: [
            "Business impact, affected count, precise start",
            "Excluded by evidence, not impressions",
            "Proposed step with rollback and risks",
          ],
        },
        hint: {
          ar: "تصعيد جيد يوفر إعادة اختباراتك كلها.",
          en: "Good escalation saves repeating all your tests.",
        },
        solution: {
          language: "text",
          code: "Impact: Branch sales 40 users, since 09:12 after edge change NET-88\nExcluded: gateway (ping ok), DNS (IP fails too), link (errors zero)\nCurrent: traceroute stops at edge; propose ACL counter review, rollback ready",
          explanation: {
            ar: "تصعيد بأدلة يحول مساعدة إلى استمرار لا بداية جديدة.",
            en: "Evidence escalation turns help into continuation, not a new start.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تعريف مشكلة دقيق يضيق بحثًا قبل أول أمر عرض.",
      "فرضية قابلة دحض ومتغير واحد ونتيجة متوقعة وتراجع جاهز.",
      "أدلة قراءة قبل كتابة وتوثيق خط زمني كامل.",
      "تصعيد بأثر ومستبعد بأدلة وخطوة مقترحة بمخاطرها.",
    ],
    takeawaysEn: [
      "Precise problem definition narrows search before the first show command.",
      "Falsifiable hypothesis, one variable, expected result, ready rollback.",
      "Reading evidence before writing, full timeline documentation.",
      "Escalation with impact, evidence-excluded hypotheses, proposed step and risks.",
    ],
    glossary: [
      {
        term: "فرضية قابلة دحض (Falsifiable Hypothesis)",
        definition: {
          ar: "تفسير محدد يمكن لاختبار إثبات خطئه.",
          en: "Specific explanation a test can prove wrong.",
        },
      },
      {
        term: "تقسيم وغزو (Divide and Conquer)",
        definition: {
          ar: "بدء طبقة وسطى لتضييق بحث بنصف كل اختبار.",
          en: "Starting at a middle layer narrowing search by half per test.",
        },
      },
      {
        term: "سبب جذري (Root Cause)",
        definition: {
          ar: "سبب أصلي إصلاحه يمنع تكرار عرض لا يخفيه فقط.",
          en: "Original cause whose fix prevents symptom recurrence, not only hides it.",
        },
      },
      {
        term: "خط زمني (Timeline)",
        definition: {
          ar: "تسلسل أوقات وأعراض واختبارات وقرارات حادث.",
          en: "Sequence of incident times, symptoms, tests, and decisions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Troubleshoot: define, hypothesize, one-variable test, evidence, rollback\n! document timeline; escalate with excluded hypotheses and proposed step",
    quiz: [
      {
        questionAr: "أول خطوة منهجية عند بلاغ شبكة لا تعمل؟",
        questionEn: "First methodological step on a network-down report?",
        optionsAr: [
          "تعريف مشكلة: من متأثر ومنذ متى وما تغير وما يعمل",
          "تبديل كابلات",
          "تعطيل جدار",
          "إعادة تشغيل كل شيء",
        ],
        optionsEn: [
          "Define problem: who affected, since when, what changed, what works",
          "Swap cables",
          "Disable firewall",
          "Reboot everything",
        ],
        answer: 0,
        explanationAr: "تعريف دقيق يضيق بحثًا من شبكة كاملة لفرضيات قليلة.",
        explanationEn:
          "Precise definition narrows search from whole network to few hypotheses.",
      },
      {
        questionAr: "اختبار تشخيصي قيم هو الذي:",
        questionEn: "A valuable diagnostic test is one that:",
        optionsAr: [
          "سريع فقط",
          "يميز فرضيات بنتيجة متوقعة قبل تنفيذه",
          "يغير أشياء كثيرة",
          "يعيد تشغيل",
        ],
        optionsEn: [
          "Is only fast",
          "Distinguishes hypotheses with expected result before execution",
          "Changes many things",
          "Reboots",
        ],
        answer: 1,
        explanationAr: "قيمة اختبار بقدرته على دحض فرضية لا بسرعته.",
        explanationEn:
          "Test value is its power to falsify a hypothesis, not speed.",
      },
      {
        questionAr: "تغييرات كثيرة معًا أثناء تشخيص خطورتها:",
        questionEn: "Many simultaneous changes during diagnosis risk:",
        optionsAr: [
          "أمن أعلى",
          "سرعة زائدة",
          "إصلاح أو كسر بلا معرفة سبب وتراجع صعب",
          "توثيق أفضل",
        ],
        optionsEn: [
          "Higher security",
          "Excess speed",
          "Fix or break without knowing cause, hard rollback",
          "Better documentation",
        ],
        answer: 2,
        explanationAr: "متغير واحد يجعل سبب ونتيجة قابلين عزو.",
        explanationEn: "One variable makes cause and effect attributable.",
      },
      {
        questionAr: "تصعيد احترافي يتضمن أساسًا:",
        questionEn: "Professional escalation mainly includes:",
        optionsAr: [
          "طلب إعادة تشغيل",
          "لوم مزود",
          "شكوى عامة",
          "أثر وخط زمني ومستبعد بأدلة وحالة وخطوة مقترحة",
        ],
        optionsEn: [
          "Reboot request",
          "Provider blame",
          "General complaint",
          "Impact, timeline, evidence-excluded, state, proposed step",
        ],
        answer: 3,
        explanationAr: "مساعدة تستمر من حيث انتهيت لا تبدأ من صفر.",
        explanationEn: "Help continues where you ended, not from zero.",
      },
    ],
  },
];
