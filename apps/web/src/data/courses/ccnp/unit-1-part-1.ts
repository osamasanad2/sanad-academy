import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "ccnp-enterprise-architecture",
    titleAr:
      "معمارية الشبكة المؤسسية (Enterprise Architecture): تصميم حرم جامعي قابل للتوسع والتحمل",
    titleEn:
      "Enterprise network architecture: a scalable, resilient campus design",
    summaryAr:
      "مدخل كورس CCNP الاحترافي: ننتقل من «شبكة تعمل» إلى «شبكة مصممة». ندرس نموذج الطبقات الثلاث (Three-Tier Model) ونموذج الطبقتين المنهارتين (Collapsed Core)، ومبادئ التصميم الهرمي (Hierarchical Design): القابلية للتوسع (Scalability) والتكرار (Redundancy) والأداء والأمن وقابلية الإدارة، وكيف تُترجم متطلبات العمل إلى مخطط (Topology) وعنونة وسياسات، مع أول مختبر محاكاة كامل في Packet Tracer يبني حرمًا مصغرًا بطبقاته الثلاث.",
    summaryEn:
      "The entry to this professional CCNP course: from a network that works to a network that is designed. We study the three-tier model and collapsed core, hierarchical design principles—scalability, redundancy, performance, security, manageability—and how business requirements become topology, addressing, and policy, with a first full Packet Tracer simulation building a miniature three-tier campus.",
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
      "شرح أدوار طبقات الوصول (Access) والتوزيع (Distribution) والنواة (Core) وحدود كل طبقة.",
      "الاختيار بين النموذج الثلاثي والمنهار بناءً على الحجم والتكلفة ونقطة الفشل الواحدة.",
      "تطبيق مبادئ التصميم الهرمي: تلخيص المسارات (Summarization) وحدود البث (Broadcast Boundaries) والسياسات عند التوزيع.",
      "ترجمة متطلبات عمل مكتوبة إلى مخطط وعنونة موثقة قبل لمس أي جهاز.",
      "بناء حرم مصغر ثلاثي الطبقات في Packet Tracer والتحقق من الاتصال بين أقسامه.",
    ],
    objectivesEn: [
      "Explain the roles and boundaries of access, distribution, and core layers.",
      "Choose between three-tier and collapsed-core designs by size, cost, and single points of failure.",
      "Apply hierarchical principles: route summarization, broadcast boundaries, and policy at distribution.",
      "Translate written business requirements into a documented topology and addressing plan before touching a device.",
      "Build a miniature three-tier campus in Packet Tracer and verify inter-department connectivity.",
    ],
    explanationAr: [
      "الشبكة المسطحة (Flat Network) تعمل حتى تنهار: كل مبدّل يعرف كل شيء، وكل عطل ينتشر في كل مكان، وكل إضافة تتطلب لمس الجميع. التصميم الهرمي (Hierarchical Design) يقسم الشبكة إلى طبقات لكل منها وظيفة واحدة واضحة، فتصبح الأعطال محلية، والتوسع بإضافة وحدات متماثلة (Modular Blocks)، والسياسات في مكان واحد معروف. هذه هي قفزة CCNP الأولى: التفكير كمصمم قبل التفكير كمنفّذ أوامر.",
      "طبقة الوصول (Access Layer) تصل المستخدمين والأجهزة الطرفية: منافذ، وVLANs، وأمن منافذ، وتغذية PoE. طبقة التوزيع (Distribution Layer) هي عقل الحرم: التوجيه بين VLANs، وبوابات التكرار (FHRP)، وقوائم التحكم (ACLs)، وجودة الخدمة (QoS)، وتلخيص المسارات نحو النواة. طبقة النواة (Core Layer) نقل سريع فقط: لا سياسات معقدة ولا تصفية، بل تمرير بأقصى سرعة وبأقل تأخير بين مباني الحرم ومراكز البيانات.",
      "في الحرم الصغير والمتوسط تُدمج التوزيع والنواة في طبقة واحدة تسمى النواة المنهارة (Collapsed Core) توفيرًا للتكلفة، مع بقاء التكرار بمبدّلين. القرار ليس ذوقًا: عدد المستخدمين، وحركة المرور بين الأقسام، وميزانية الأجهزة، وزمن التعافي المطلوب. المصمم المحترف يوثق القرار وسببه، لأن من يرث الشبكة بعدك يحتاج فهم «لماذا» لا «ماذا» فقط.",
    ],
    explanationEn: [
      "A flat network works until it collapses: every switch knows everything, every fault spreads everywhere, and every addition touches everyone. Hierarchical design splits the network into layers with one clear job each, so faults stay local, growth adds identical modular blocks, and policy lives in one known place. This is the first CCNP leap: thinking like a designer before thinking like a command typist.",
      "The access layer connects users and endpoints: ports, VLANs, port security, PoE. The distribution layer is the campus brain: inter-VLAN routing, first-hop redundancy (FHRP), ACLs, QoS, and route summarization toward the core. The core layer is fast transport only: no complex policy or filtering, just maximum-speed, minimum-latency forwarding between campus buildings and data centers.",
      "In small and medium campuses, distribution and core merge into a collapsed core to save cost, keeping redundancy with two switches. The decision is not taste: user count, inter-department traffic, device budget, and required recovery time decide it. A professional designer documents the decision and its reason, because whoever inherits the network needs the why, not only the what.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما CCNP؟",
            "en": "From zero, no background 1: what is CCNP?"
          },
          "paragraphs": {
            "ar": [
              "شبكات مؤسسات متقدمة بعد CCNA، لكننا نبدأ بمراجعة الأساسيات لمن نسيها.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات CCNP خطوة بخطوة",
            "en": "From zero 2: set up CCNP tools step by step"
          },
          "paragraphs": {
            "ar": [
              "Packet Tracer أو مختبر محاكاة، ومراجعة CCNA عند الحاجة دون خجل.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في CCNP",
            "en": "From zero 3: your first practical success in CCNP"
          },
          "paragraphs": {
            "ar": [
              "راجع شبكة صغيرة ووثّق عناوينها ومساراتها قبل أي تعقيد.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: مراجعة الأساسيات ثم التوجيه المتقدم والتبديل ثم الأتمتة والأمن ومعالجة الأعطال ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "مبادئ التصميم الهرمي الخمسة (Hierarchical Design Principles)",
          en: "Five hierarchical design principles",
        },
        paragraphs: {
          ar: [
            "القابلية للتوسع (Scalability): إضافة مبنى جديد تعني تكرار وحدة وصول وتوزيع جاهزة لا إعادة تصميم. التكرار (Redundancy): لا نقطة فشل واحدة (Single Point of Failure) في أي مسار حرج، بروابط وأجهزة مزدوجة. الأداء (Performance): تجميع الروابط (Link Aggregation) ومسارات متوازية حيث الحركة كثيفة. الأمن (Security): السياسات عند التوزيع والحواف لا في النواة. قابلية الإدارة (Manageability): عنونة منتظمة وتلخيص مسارات وتسمية موحدة تجعل التشخيص ممكنًا تحت الضغط.",
            "قاعدة عملية: حدود البث (Broadcast Domains) تنتهي عند طبقة التوزيع، وكل وحدة توزيع تلخّص عناوين أقسامها في مسار واحد نحو النواة. هكذا تبقى جداول التوجيه صغيرة، ويبقى عطل قسم واحد داخل قسمه.",
          ],
          en: [
            "Scalability: a new building repeats a ready access/distribution block instead of redesigning. Redundancy: no single point of failure on any critical path, with dual links and devices. Performance: link aggregation and parallel paths where traffic is dense. Security: policy at distribution and edges, not in the core. Manageability: regular addressing, summarization, and uniform naming that keep diagnosis possible under pressure.",
            "A practical rule: broadcast domains end at distribution, and each distribution block summarizes its departments into one route toward the core. Routing tables stay small, and one department's fault stays inside it.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة النماذج (Model Comparison)",
            en: "Model comparison",
          },
          headers: {
            ar: [
              "المعيار (Criterion)",
              "ثلاثي الطبقات (Three-Tier)",
              "نواة منهارة (Collapsed Core)",
            ],
            en: ["Criterion", "Three-tier", "Collapsed core"],
          },
          rows: [
            {
              cellsAr: ["الحجم المناسب", "حرم كبير، مبانٍ كثيرة"],
              cellsEn: ["Fit", "Large campus, many buildings"],
            },
            {
              cellsAr: ["التكلفة", "أعلى: أجهزة نواة منفصلة"],
              cellsEn: ["Cost", "Higher: separate core devices"],
            },
            {
              cellsAr: ["نقطة الفشل", "موزعة بين الطبقات"],
              cellsEn: ["Failure point", "Spread across layers"],
            },
            {
              cellsAr: ["التعقيد التشغيلي", "أعلى لكنه أوضح الأدوار"],
              cellsEn: [
                "Operational complexity",
                "Higher, but roles are clearer",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "صمّم على الورق أولًا (Design on Paper First)",
            en: "Design on paper first",
          },
          body: {
            ar: "قبل أي أمر: مخطط، وجدول عنونة، وقائمة VLANs، وسياسات مرور بين الأقسام. كل دقيقة تصميم توفر ساعة تشخيص.",
            en: "Before any command: a diagram, an addressing table, a VLAN list, and inter-department traffic policy. Every design minute saves a diagnosis hour.",
          },
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: حرم مصغر ثلاثي الطبقات (Packet Tracer Lab)",
          en: "Packet Tracer lab: a miniature three-tier campus",
        },
        paragraphs: {
          ar: [
            "ابنِ في Packet Tracer: مبدّلا وصول (Access) لكل منهما قسمان (VLAN 10 للمبيعات Sales، وVLAN 20 للهندسة Engineering)، ومبدّلا توزيع (Distribution) متعددا الطبقات يصلان بمبدّلي الوصول بروابط مزدوجة، وموجّه نواة (Core) واحد يمثل بقية الحرم. عيّن عناوين من كتلة 10.10.0.0/16 بحيث يلخّص كل قسم في /24 واحد، ووثّق الجدول قبل التهيئة.",
            "هيّئ الجذوع (Trunks) بين الوصول والتوزيع، وواجهات VLAN (SVIs) على التوزيع كبوابات، ومسارًا افتراضيًا نحو النواة. تحقق بـ ping بين جهازي قسمين مختلفين، وبـ show spanning-tree وshow ip route، ثم عطّل رابطًا واحدًا وراقب استمرار الاتصال: هذا هو التكرار يعمل أمامك. احفظ ملف المحاكاة ونتائج التحقق في تقرير المختبر.",
          ],
          en: [
            "Build in Packet Tracer: two access switches, each with two departments (VLAN 10 Sales, VLAN 20 Engineering), two multilayer distribution switches dual-linked to access, and one core router representing the rest of campus. Assign addresses from 10.10.0.0/16 so each department summarizes into one /24, and document the table before configuring.",
            "Configure trunks between access and distribution, SVIs on distribution as gateways, and a default route toward the core. Verify with ping between departments, show spanning-tree, and show ip route, then disable one link and watch connectivity survive: redundancy working in front of you. Save the simulation file and verification output in your lab report.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "! Distribution switch: gateways + summarization toward core\ninterface Vlan10\n ip address 10.10.10.1 255.255.255.0\ninterface Vlan20\n ip address 10.10.20.1 255.255.255.0\nip route 0.0.0.0 0.0.0.0 10.10.255.1\n! Verify\nshow ip interface brief\nshow ip route",
          explanation: {
            ar: "البوابات عند التوزيع، والتلخيص نحو النواة، والتحقق قبل إعلان النجاح.",
            en: "Gateways at distribution, summarization toward the core, verification before declaring success.",
          },
          expectedOutput:
            "Gateway of last resort is 10.10.255.1 to network 0.0.0.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "سياسات في النواة (Policy in the Core)",
          en: "Policy in the core",
        },
        body: {
          ar: "وضع ACLs معقدة وتصفية في طبقة النواة يبطئ النقل ويصعّب التشخيص؛ النواة للنقل السريع والسياسات عند التوزيع والحواف.",
          en: "Complex ACLs and filtering in the core slow transport and complicate diagnosis; the core is for fast transport, policy belongs at distribution and edges.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عنونة عشوائية (Random Addressing)",
          en: "Random addressing",
        },
        body: {
          ar: "عناوين بلا خطة تمنع تلخيص المسارات وتجعل كل جدول توجيه قائمة استثناءات؛ خصّص كتلة لكل مبنى وقسم من اليوم الأول.",
          en: "Unplanned addressing prevents route summarization and turns every routing table into an exception list; allocate a block per building and department from day one.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "ثقة ضمنية بين الأقسام (Implicit Inter-Department Trust)",
          en: "Implicit inter-department trust",
        },
        body: {
          ar: "مجرد فصل VLANs لا يعني أمنًا؛ دون سياسات عند التوزيع يستطيع أي قسم الوصول إلى أي قسم عبر البوابات.",
          en: "VLAN separation alone is not security; without distribution policy, any department can reach any other through the gateways.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم حرم شركة من 3 مبانٍ (Campus Design)",
          en: "Exercise 1: design a three-building campus",
        },
        prompt: {
          ar: "شركة من 3 مبانٍ، في كل مبنى 4 أقسام و200 مستخدم، ومركز بيانات واحد. صمّم المعمارية والعنونة على الورق ثم ابنِ نموذجًا مصغرًا في Packet Tracer بمبنى واحد كامل.",
          en: "A company with 3 buildings, 4 departments and 200 users per building, and one data center. Design the architecture and addressing on paper, then build a one-building model in Packet Tracer.",
        },
        requirements: {
          ar: [
            "اختيار النموذج (ثلاثي/منهار) مع تبرير مكتوب",
            "جدول عنونة يلخّص كل مبنى في مسار واحد",
            "مخطط يوضح الروابط المزدوجة ونقاط الفشل المتبقية",
            "نموذج Packet Tracer يعمل مع نتائج ping موثقة",
          ],
          en: [
            "Model choice (three-tier/collapsed) with written justification",
            "Addressing table summarizing each building into one route",
            "Diagram showing dual links and remaining failure points",
            "Working Packet Tracer model with documented ping results",
          ],
        },
        hint: {
          ar: "ابدأ بكتلة /16 لكل مبنى وقسّمها /24 لكل قسم.",
          en: "Start with a /16 per building and split it into /24 per department.",
        },
        solution: {
          language: "text",
          code: "Building A: 10.1.0.0/16 -> summary 10.1.0.0/16\n  Sales 10.1.10.0/24 | Eng 10.1.20.0/24 | HR 10.1.30.0/24 | IT 10.1.40.0/24\nBuilding B: 10.2.0.0/16 | Building C: 10.3.0.0/16\nModel: collapsed core (2 distribution switches per building)\n  -> dual 10G uplinks to data-center core pair",
          explanation: {
            ar: "كل مبنى يلخّص في مسار واحد نحو النواة، والتكرار مزدوج في كل طبقة.",
            en: "Each building summarizes into one route toward the core, with dual redundancy at every layer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص شبكة مسطحة (Flat Network Diagnosis)",
          en: "Exercise 2: diagnose a flat network",
        },
        prompt: {
          ar: "شبكة شركة: 40 مبدّلًا مسطحًا في VLAN واحد، وبطء عام عند الذروة، وعطل واحد أسقط الشركة كلها. اكتب خطة تحويل هرمية مرحلية دون إيقاف العمل.",
          en: "A company network: 40 flat switches in one VLAN, general peak-hour slowness, and one fault that dropped the whole company. Write a phased hierarchical migration plan with no downtime.",
        },
        requirements: {
          ar: [
            "تحديد أسباب البطء والانهيار بحدود البث والحلقات",
            "مراحل تحويل: عنونة، VLANs، توزيع، نواة",
            "نقطة تراجع (Rollback) لكل مرحلة",
          ],
          en: [
            "Identify slowness/collapse causes: broadcast domains and loops",
            "Migration phases: addressing, VLANs, distribution, core",
            "A rollback point for every phase",
          ],
        },
        hint: {
          ar: "قسّم أولًا بحدود بث صغيرة قبل شراء أي جهاز نواة.",
          en: "First carve small broadcast domains before buying any core device.",
        },
        solution: {
          language: "text",
          code: "Phase 1: audit + addressing plan (no changes)\nPhase 2: VLAN per department, gateways on new distribution pair\nPhase 3: dual uplinks, STP root at distribution, summarization\nPhase 4: core pair, remove flat links; rollback = restore old trunks",
          explanation: {
            ar: "التحويل المرحلي مع تراجع موثق يحمي العمل أثناء الإصلاح.",
            en: "Phased migration with documented rollback protects the business during the fix.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصميم الهرمي يجعل الأعطال محلية والتوسع تكرار وحدات جاهزة.",
      "الوصول للمستخدمين، والتوزيع للسياسات والبوابات، والنواة للنقل السريع فقط.",
      "العنونة المخططة للتلخيص قرار تصميمي لا تفصيل تنفيذي.",
      "وثّق «لماذا» كل قرار؛ الشبكة تُورث ولا تُعاد كتابتها من الصفر.",
    ],
    takeawaysEn: [
      "Hierarchical design keeps faults local and growth a matter of repeating ready blocks.",
      "Access serves users, distribution owns policy and gateways, the core only transports fast.",
      "Summarization-friendly addressing is a design decision, not an implementation detail.",
      "Document the why of every decision; networks are inherited, not rewritten from scratch.",
    ],
    glossary: [
      {
        term: "التصميم الهرمي (Hierarchical Design)",
        definition: {
          ar: "تقسيم الشبكة طبقات بوظائف واضحة لتوسع وتشخيص أسهل.",
          en: "Layering a network into clear roles for easier scaling and diagnosis.",
        },
      },
      {
        term: "النواة المنهارة (Collapsed Core)",
        definition: {
          ar: "دمج التوزيع والنواة في طبقة واحدة للحرم الصغير والمتوسط.",
          en: "Merging distribution and core into one layer for small/medium campuses.",
        },
      },
      {
        term: "تلخيص المسارات (Route Summarization)",
        definition: {
          ar: "الإعلان عن كتلة عناوين واحدة بدل شبكات فرعية كثيرة.",
          en: "Advertising one address block instead of many subnets.",
        },
      },
      {
        term: "نقطة فشل واحدة (Single Point of Failure)",
        definition: {
          ar: "مكون واحد يعطّل الخدمة كلها عند سقوطه.",
          en: "One component whose failure drops the whole service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Campus design checklist (before any CLI)\n! 1) Diagram: access / distribution / core + dual links\n! 2) Addressing: one summarizable block per building\n! 3) VLAN plan + gateway (SVI) placement at distribution\n! 4) Policy points: ACL/QoS at distribution, never core\n! 5) Verify in Packet Tracer, then document the why",
    quiz: [
      {
        questionAr:
          "شركة صغيرة بمبنى واحد و80 مستخدمًا وميزانية محدودة: ما النموذج الأنسب غالبًا؟",
        questionEn:
          "A small company, one building, 80 users, tight budget: which model usually fits best?",
        optionsAr: [
          "نواة منهارة بمبدّلي توزيع متكررين",
          "ثلاثي الطبقات بنواة منفصلة مزدوجة",
          "شبكة مسطحة بمبدّل واحد كبير",
          "نواة فقط دون طبقة وصول",
        ],
        optionsEn: [
          "Collapsed core with two redundant distribution switches",
          "Three-tier with a separate dual core",
          "Flat network with one large switch",
          "Core only, no access layer",
        ],
        answer: 0,
        explanationAr:
          "الحجم الصغير لا يبرر تكلفة نواة منفصلة، والتكرار يبقى بمبدّلين.",
        explanationEn:
          "Small size does not justify a separate core's cost; redundancy stays with two switches.",
      },
      {
        questionAr: "أين تُوضع سياسات ACL وQoS وبوابات VLAN في التصميم الهرمي؟",
        questionEn:
          "Where do ACL/QoS policy and VLAN gateways belong in hierarchical design?",
        optionsAr: [
          "عند المستخدمين أنفسهم",
          "في طبقة التوزيع",
          "في مزود الخدمة",
          "في طبقة النواة لتسريعها",
        ],
        optionsEn: [
          "On the users themselves",
          "In the distribution layer",
          "At the service provider",
          "In the core, to speed it up",
        ],
        answer: 1,
        explanationAr:
          "التوزيع عقل الحرم وموضع السياسات، والنواة نقل سريع فقط.",
        explanationEn:
          "Distribution is the campus brain and policy point; the core is fast transport only.",
      },
      {
        questionAr:
          "عنونة مبنى بكتلة 10.4.0.0/16 وأقسامه /24 داخلها تتيح أساسًا:",
        questionEn:
          "Addressing a building as 10.4.0.0/16 with /24 departments inside primarily enables:",
        optionsAr: [
          "إلغاء بروتوكول STP",
          "إلغاء الحاجة إلى بوابات",
          "تلخيص المسارات نحو النواة في مسار واحد",
          "تشفير الحركة تلقائيًا",
        ],
        optionsEn: [
          "Eliminating STP",
          "Removing the need for gateways",
          "Summarizing routes toward the core into one route",
          "Automatic traffic encryption",
        ],
        answer: 2,
        explanationAr:
          "الكتلة المنتظمة تُلخّص في إعلان واحد فتصغر الجداول ويُعزل العطل.",
        explanationEn:
          "A regular block summarizes into one advertisement, shrinking tables and isolating faults.",
      },
      {
        questionAr:
          "عطل مبدّل وصول واحد أسقط الشركة كلها. ما الخلل التصميمي الأرجح؟",
        questionEn:
          "One access switch fault dropped the whole company. The most likely design flaw?",
        optionsAr: [
          "استخدام VLANs كثيرة",
          "بوابات عند التوزيع",
          "سرعة روابط عالية جدًا",
          "غياب التكرار وحدود البث في شبكة مسطحة",
        ],
        optionsEn: [
          "Too many VLANs",
          "Gateways at distribution",
          "Link speeds too high",
          "No redundancy or broadcast boundaries in a flat network",
        ],
        answer: 3,
        explanationAr: "الشبكة المسطحة بلا تكرار تنشر كل عطل إلى الجميع.",
        explanationEn:
          "A flat network without redundancy spreads every fault to everyone.",
      },
    ],
  },
  {
    slug: "ccnp-vlan-trunking-vtp",
    titleAr:
      "شبكات VLAN والجذوع (Trunking) وبروتوكول VTP: فصل منطقي بلا أخطاء نشر",
    titleEn:
      "VLANs, trunking, and VTP: logical separation without propagation mistakes",
    summaryAr:
      "نعمّق أساس التبديل المؤسسي: أنواع VLANs (البيانات والصوت والإدارة والأصلية Native)، ووسم 802.1Q، وجذوع (Trunks) مقيدة بقوائم مسموحة (Allowed VLANs)، وبروتوكول VTP بنسخه ومخاطره التاريخية ولماذا تفضّل مؤسسات كثيرة الوضع الشفاف (Transparent) أو الإيقاف، مع مختبر Packet Tracer يبني جذعًا آمنًا ويختبر خطأ VLAN أصلية غير متطابقة.",
    summaryEn:
      "Deepening the enterprise switching foundation: VLAN types (data, voice, management, native), 802.1Q tagging, trunks restricted by allowed-VLAN lists, and VTP versions, its historical risks, and why many enterprises prefer transparent mode or off—with a Packet Tracer lab building a safe trunk and testing a native-VLAN mismatch.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc2674",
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
      "التمييز بين VLAN البيانات والصوت والإدارة والأصلية وموضع كل منها.",
      "تهيئة جذع 802.1Q مقيد بقائمة VLANs مسموحة وتقليم (Pruning) واعٍ.",
      "شرح أوضاع VTP (خادم/عميل/شفاف/إيقاف) ورقم المراجعة (Revision Number) وخطر مسح VLANs.",
      "تشخيص عدم تطابق VLAN الأصلية وتسرب الحركة بين شبكتين.",
      "بناء جذع آمن بين مبدّلين في Packet Tracer والتحقق منه بأوامر العرض.",
    ],
    objectivesEn: [
      "Distinguish data, voice, management, and native VLANs and where each belongs.",
      "Configure an 802.1Q trunk restricted by an allowed-VLAN list with conscious pruning.",
      "Explain VTP modes (server/client/transparent/off), revision numbers, and the VLAN-wipe risk.",
      "Diagnose a native-VLAN mismatch and traffic leaking between networks.",
      "Build a safe trunk between two switches in Packet Tracer and verify it with show commands.",
    ],
    explanationAr: [
      "شبكة VLAN تقسم مبدّلًا فيزيائيًا واحدًا إلى شبكات منطقية منفصلة بحدود بث مستقلة: المبيعات لا تسمع بث الهندسة، وسياسة بينهما تُفرض عند بوابة التوزيع. الأنواع وظيفية: بيانات (Data) للمستخدمين، وصوت (Voice) للهواتف بجودة خدمة وأولوية، وإدارة (Management) لواجهات إدارة الأجهزة بعيدًا عن حركة المستخدمين، وأصلية (Native) للحركة غير الموسومة على الجذع — وهي أخطرها إن أُهملت.",
      "الجذع (Trunk) رابط يحمل VLANs كثيرة موسومة بمعيار 802.1Q: وسم 4 بايت يضيف رقم VLAN وأولوية 802.1p. الخطأ المؤسسي الشهير ترك الجذع مفتوحًا لكل VLANs؛ الصواب تقييده بقائمة مسموحة (Allowed List) لما يحتاجه الطرف الآخر فقط، فيقل البث المجهول وتضيق أسطح الهجوم والقفز بين VLANs (VLAN Hopping). وVLAN الأصلية يجب أن تتطابق في الطرفين وأن تكون غير مستخدمة للبيانات، وإلا تسربت حركة شبكة إلى أخرى صامتًا.",
      "بروتوكول VTP يزامن تعريفات VLANs من خادم إلى عملاء برقم مراجعة (Revision) متزايد. خطره التاريخي: مبدّل قديم برقم مراجعة أعلى يُوصل بالشبكة فيفرض قائمته الفارغة ويمسح VLANs الشركة. لذلك تفضّل مؤسسات كثيرة الوضع الشفاف (Transparent) أو الإيقاف (Off) مع إدارة مركزية بالأتمتة، أو VTPv3 بميزات حماية. القاعدة: لا بروتوكول مزامنة بلا فهم لاتجاه الثقة.",
    ],
    explanationEn: [
      "A VLAN splits one physical switch into logical networks with independent broadcast domains: Sales does not hear Engineering's broadcasts, and policy between them is enforced at the distribution gateway. Types are functional: data for users, voice for phones with QoS priority, management for device interfaces away from user traffic, and native for untagged trunk traffic—the most dangerous if neglected.",
      "A trunk carries many VLANs tagged with 802.1Q: a 4-byte tag adding VLAN ID and 802.1p priority. The classic enterprise mistake is leaving a trunk open to all VLANs; restrict it with an allowed list to only what the far side needs, reducing unknown flooding and narrowing attack surface and VLAN hopping. The native VLAN must match on both ends and carry no user data, or one network's traffic silently leaks into another.",
      "VTP synchronizes VLAN definitions from a server to clients with an increasing revision number. Its historical danger: an old switch with a higher revision plugged into the network imposes its empty list and wipes the company's VLANs. Many enterprises therefore prefer transparent mode or off with automation-managed definitions, or VTPv3 protections. The rule: no synchronization protocol without understanding the direction of trust.",
    ],
    sections: [
      {
        title: {
          ar: "جذع آمن خطوة بخطوة (Hardened Trunk)",
          en: "A hardened trunk, step by step",
        },
        paragraphs: {
          ar: [
            "منفذ الوصول للمستخدم يُهيأ وضع وصول (Access) صريحًا مع إيقاف التفاوض التلقائي (DTP) حتى لا يتحول جذعًا بيد مهاجم. الجذع بين المبدّلات يُهيأ صريحًا أيضًا، بقائمة مسموحة، وVLAN أصلية مخصصة غير مستخدمة، ووصف (Description) يوثق الطرف الآخر. كل منفذ غير مستخدم يُغلق ويُوضع في VLAN ميتة (Parking VLAN).",
            "التحقق جزء من التهيئة: show interfaces trunk يعرض الوضع والقائمة والأصلية، وshow vlan brief يعرض التعريفات والمنافذ. من يهيئ دون تحقق يسلّم أخطاء صامتة.",
          ],
          en: [
            "A user access port is set explicitly to access mode with DTP negotiation disabled so an attacker cannot turn it into a trunk. A switch-to-switch trunk is also explicit, with an allowed list, a dedicated unused native VLAN, and a description documenting the far end. Unused ports are shut down into a parking VLAN.",
            "Verification is part of configuration: show interfaces trunk shows mode, allowed list, and native VLAN; show vlan brief shows definitions and ports. Configuring without verifying delivers silent errors.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "interface GigabitEthernet0/1\n description TRUNK to DIST-1 Gi0/1\n switchport trunk encapsulation dot1q\n switchport mode trunk\n switchport trunk native vlan 999\n switchport trunk allowed vlan 10,20,30\n switchport nonegotiate\n! User port\ninterface GigabitEthernet0/5\n switchport mode access\n switchport access vlan 10\n switchport voice vlan 110\n spanning-tree portfast",
          explanation: {
            ar: "جذع صريح مقيد وأصلية مخصصة، ومنفذ مستخدم لا يتفاوض.",
            en: "An explicit restricted trunk with a dedicated native VLAN, and a user port that does not negotiate.",
          },
          expectedOutput:
            "Port        Mode  Encapsulation  Status    Native vlan\nGi0/1       on    802.1q         trunking  999",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: جذع وخطأ أصلية (Packet Tracer Lab)",
          en: "Packet Tracer lab: trunk and native-VLAN fault",
        },
        paragraphs: {
          ar: [
            "ابنِ مبدّلين ومستخدمين في VLAN 10 و20 على كل مبدّل، وجذعًا مقيدًا بينهما بأصلية 999. تحقق من الاتصال داخل كل VLAN عبر الجذع، ثم غيّر الأصلية في طرف واحد فقط إلى 1 وراقب رسائل عدم التطابق وسلوك الحركة غير الموسومة، ثم أصلح ووثّق الفرق.",
            "جرّب أيضًا حذف VLAN 20 من القائمة المسموحة ولاحظ انقطاعها وحدها دون بقية الشبكة: هذا هو التقليم الواعي يعمل. احفظ مخرجات show interfaces trunk قبل كل تغيير وبعده في تقريرك.",
          ],
          en: [
            "Build two switches with users in VLAN 10 and 20 on each, and a restricted trunk between them with native 999. Verify connectivity inside each VLAN across the trunk, then change the native VLAN on one side only to 1 and observe mismatch messages and untagged-traffic behavior, then fix it and document the difference.",
            "Also remove VLAN 20 from the allowed list and watch it alone drop while the rest survives: conscious pruning at work. Save show interfaces trunk output before and after each change in your report.",
          ],
        },
        callout: {
          kind: "security",
          title: { ar: "قفز VLAN (VLAN Hopping)", en: "VLAN hopping" },
          body: {
            ar: "منفذ يتفاوض تلقائيًا أو أصلية تحمل بيانات مستخدمين يفتحان باب قفز بين شبكات مفصولة؛ الصراحة والتقييد يغلقانه.",
            en: "An auto-negotiating port or a native VLAN carrying user data opens hopping between separated networks; explicit modes and restriction close it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "جذع مفتوح لكل شيء (Open Trunk)", en: "Open trunk" },
        body: {
          ar: "ترك القائمة المسموحة افتراضية ينشر بث كل VLANs إلى كل مبدّل ويوسع أثر أي عطل أو هجوم.",
          en: "Leaving the allowed list at default floods every VLAN's broadcasts to every switch and widens any fault or attack.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "VTP برقم مراجعة مجهول (Unknown VTP Revision)",
          en: "Unknown VTP revision",
        },
        body: {
          ar: "توصيل مبدّل مستعمل دون فحص وضعه ومراجعته قد يمسح تعريفات VLANs في النطاق كله.",
          en: "Plugging in a used switch without checking its mode and revision can wipe VLAN definitions across the domain.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إدارة على VLAN المستخدمين (Management on User VLAN)",
          en: "Management on the user VLAN",
        },
        body: {
          ar: "واجهات إدارة الأجهزة على شبكة المستخدمين تعني أن أي جهاز مخترق يجاور مفاتيح الشبكة كلها.",
          en: "Device management interfaces on the user network put any compromised endpoint next to the keys of the whole network.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطة VLANs لشركة (VLAN Plan)",
          en: "Exercise 1: a company VLAN plan",
        },
        prompt: {
          ar: "صمّم خطة VLANs لشركة: مبيعات وهندسة ومالية وموارد بشرية وصوت وإدارة وضيوف وأصلية وميتة، بأرقام منتظمة وسياسة مرور بينها، وهيّئها على مبدّلين في Packet Tracer.",
          en: "Design a VLAN plan for a company: sales, engineering, finance, HR, voice, management, guests, native, and parking, with regular numbering and inter-VLAN policy, and configure it on two switches in Packet Tracer.",
        },
        requirements: {
          ar: [
            "جدول أرقام وأسماء وعناوين لكل VLAN",
            "سياسة: من يصل إلى من ومن يُمنع",
            "جذع مقيد موثق بمخرجات تحقق",
          ],
          en: [
            "Table of IDs, names, and subnets per VLAN",
            "Policy: who reaches whom and who is denied",
            "Restricted trunk documented with verification output",
          ],
        },
        hint: {
          ar: "رقّم بالعشرات واترك فجوات للنمو: 10، 20، 30...",
          en: "Number by tens and leave growth gaps: 10, 20, 30...",
        },
        solution: {
          language: "text",
          code: "10 Sales 10.10.10.0/24 | 20 Eng 10.10.20.0/24 | 30 Finance (isolated)\n40 HR | 110 Voice | 200 Management | 250 Guests (internet only)\n999 Native (unused) | 998 Parking (shutdown ports)\nPolicy: Guests -> internet only; Finance <- HR denied; all -> Mgmt denied",
          explanation: {
            ar: "أرقام منتظمة وسياسة مكتوبة قبل التهيئة تمنعان الفوضى اللاحقة.",
            en: "Regular numbering and written policy before configuration prevent later chaos.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص تسرب بين شبكتين (Leak Diagnosis)",
          en: "Exercise 2: diagnose a leak between networks",
        },
        prompt: {
          ar: "مستخدمون في VLAN 10 يرون بثًا من VLAN 20 بعد إضافة مبدّل جديد. شخّص بمنهج مرتب واكتب أوامر الفحص والإصلاح.",
          en: "Users in VLAN 10 see broadcasts from VLAN 20 after a new switch was added. Diagnose methodically and write the inspection and fix commands.",
        },
        requirements: {
          ar: [
            "فحص الأصلية في طرفي كل جذع",
            "فحص وضع المنافذ والتفاوض",
            "إصلاح وتوثيق منع التكرار",
          ],
          en: [
            "Check native VLAN on both ends of every trunk",
            "Check port modes and negotiation",
            "Fix and document recurrence prevention",
          ],
        },
        hint: {
          ar: "ابدأ برسائل عدم تطابق الأصلية في السجلات.",
          en: "Start with native-mismatch messages in the logs.",
        },
        solution: {
          language: "ios",
          code: "show interfaces trunk\nshow logging | include NATIVE\n! Fix both ends to the same dedicated native VLAN\ninterface Gi0/1\n switchport trunk native vlan 999\n switchport nonegotiate",
          explanation: {
            ar: "عدم تطابق الأصلية يسرّب الحركة غير الموسومة بين شبكتين.",
            en: "A native mismatch leaks untagged traffic between two networks.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VLAN فصل منطقي بحدود بث، والسياسة بين الشبكات عند البوابة.",
      "الجذع الآمن صريح ومقيد بقائمة وأصلية مخصصة غير مستخدمة.",
      "VTP مزامنة خطرة الاتجاه؛ الشفاف أو الإيقاف خيار مؤسسي شائع.",
      "تحقق بـ show interfaces trunk بعد كل تغيير جذع.",
    ],
    takeawaysEn: [
      "A VLAN is logical separation with broadcast boundaries; inter-network policy lives at the gateway.",
      "A safe trunk is explicit, allowed-list restricted, with a dedicated unused native VLAN.",
      "VTP synchronization trusts in a dangerous direction; transparent or off is a common enterprise choice.",
      "Verify with show interfaces trunk after every trunk change.",
    ],
    glossary: [
      {
        term: "الجذع (Trunk)",
        definition: {
          ar: "رابط يحمل VLANs كثيرة موسومة بين مبدّلين.",
          en: "A link carrying many tagged VLANs between switches.",
        },
      },
      {
        term: "الشبكة الأصلية (Native VLAN)",
        definition: {
          ar: "VLAN الحركة غير الموسومة على الجذع.",
          en: "The VLAN of untagged traffic on a trunk.",
        },
      },
      {
        term: "رقم المراجعة (Revision Number)",
        definition: {
          ar: "عداد VTP الذي يقرر أي قائمة VLANs تسود.",
          en: "The VTP counter deciding which VLAN list wins.",
        },
      },
      {
        term: "قفز الشبكات (VLAN Hopping)",
        definition: {
          ar: "عبور مهاجم حدود VLAN دون بوابة.",
          en: "An attacker crossing VLAN boundaries without a gateway.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Hardened trunk checklist\n! explicit mode + nonegotiate, allowed list, native 999 unused\n! description with far-end device/port, verify: show interfaces trunk",
    quiz: [
      {
        questionAr:
          "مبدّل مستعمل وُصل بالشبكة فاختفت تعريفات VLANs من مبدّلات كثيرة. السبب الأرجح؟",
        questionEn:
          "A used switch was plugged in and VLAN definitions vanished from many switches. Most likely cause?",
        optionsAr: [
          "VTP برقم مراجعة أعلى فرض قائمته",
          "تعارض عناوين IP",
          "عطل كابل",
          "فيضان STP",
        ],
        optionsEn: [
          "VTP with a higher revision imposed its list",
          "IP address conflict",
          "Cable fault",
          "STP flooding",
        ],
        answer: 0,
        explanationAr: "مراجعة VTP الأعلى تسود مهما كان مصدرها.",
        explanationEn: "The higher VTP revision wins regardless of its source.",
      },
      {
        questionAr: "لماذا تُقيّد قائمة VLANs المسموحة على الجذع؟",
        questionEn: "Why restrict the trunk allowed-VLAN list?",
        optionsAr: [
          "لزيادة سرعة الكابل",
          "لتقليل البث وتضييق سطح الهجوم والعطل",
          "لإلغاء الحاجة إلى STP",
          "لتشفير الوسم",
        ],
        optionsEn: [
          "To increase cable speed",
          "To reduce flooding and narrow attack/fault surface",
          "To eliminate STP",
          "To encrypt the tag",
        ],
        answer: 1,
        explanationAr: "لا تحمل الجذع إلا ما يحتاجه الطرف الآخر.",
        explanationEn: "Carry on a trunk only what the far side needs.",
      },
      {
        questionAr:
          "حركة غير موسومة من VLAN 10 ظهرت داخل VLAN 20. الفحص الأول؟",
        questionEn:
          "Untagged traffic from VLAN 10 appeared inside VLAN 20. First check?",
        optionsAr: [
          "حجم MTU",
          "سرعة المنفذ",
          "تطابق VLAN الأصلية في طرفي الجذع",
          "خادم DNS",
        ],
        optionsEn: [
          "MTU size",
          "Port speed",
          "Native VLAN match on both trunk ends",
          "DNS server",
        ],
        answer: 2,
        explanationAr:
          "عدم تطابق الأصلية يسلّم الحركة غير الموسومة لشبكة الطرف الآخر.",
        explanationEn:
          "A native mismatch delivers untagged traffic into the other side's network.",
      },
      {
        questionAr: "منفذ مستخدم يتفاوض تلقائيًا على وضع الجذع خطر لأنه:",
        questionEn:
          "A user port auto-negotiating trunk mode is dangerous because:",
        optionsAr: [
          "يستهلك PoE أكثر",
          "يلغي الصوت",
          "يبطئ الهاتف",
          "قد يتحول جذعًا بيد مهاجم فيقفز بين VLANs",
        ],
        optionsEn: [
          "It uses more PoE",
          "It disables voice",
          "It slows the phone",
          "An attacker can turn it into a trunk and hop VLANs",
        ],
        answer: 3,
        explanationAr: "الوضع الصريح مع إيقاف التفاوض يغلق باب القفز.",
        explanationEn:
          "Explicit mode with negotiation off closes the hopping door.",
      },
    ],
  },
  {
    slug: "ccnp-stp-rstp-mst",
    titleAr: "شجرة الامتداد (Spanning Tree): STP وRSTP وMST ومنع الحلقات بذكاء",
    titleEn: "Spanning tree: STP, RSTP, and MST—preventing loops intelligently",
    summaryAr:
      "الحلقات في التبديل قاتلة صامتة: إطار بث واحد يدور ويتضاعف حتى تختنق الشبكة. ندرس منطق STP وانتخاب الجذر (Root Bridge) وتكلفة المسار وأدوار المنافذ، وتسريع RSTP بحالاته وروابطه النقطية، وتعدد MST لمشاركة الحمل بين VLANs، وحمايات BPDU Guard وRoot Guard وLoop Guard، مع مختبر Packet Tracer يزرع حلقة ويراقب الشفاء.",
    summaryEn:
      "Switching loops are silent killers: one broadcast frame circles and multiplies until the network chokes. We study STP logic, root bridge election, path cost and port roles, RSTP speed with its states and point-to-point links, MST load sharing across VLANs, and BPDU Guard, Root Guard, and Loop Guard protections, with a Packet Tracer lab that plants a loop and watches recovery.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc6326",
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
      "شرح انتخاب جذر STP وأدوار المنافذ (جذر/معيّن/محجوب) وتكلفة المسار.",
      "التمييز بين STP الكلاسيكي وRSTP في زمن التقارب وآلية الاقتراح والاتفاق.",
      "تصميم MST بمثيلات (Instances) توزع VLANs على جذور مختلفة لمشاركة الحمل.",
      "تطبيق حمايات BPDU Guard وRoot Guard وLoop Guard في مواضعها الصحيحة.",
      "زرع حلقة في Packet Tracer وقياس زمن الشفاء قبل الحمايات وبعدها.",
    ],
    objectivesEn: [
      "Explain STP root election, port roles (root/designated/blocked), and path cost.",
      "Distinguish classic STP from RSTP in convergence time and proposal/agreement.",
      "Design MST instances spreading VLANs over different roots for load sharing.",
      "Apply BPDU Guard, Root Guard, and Loop Guard in their correct places.",
      "Plant a loop in Packet Tracer and measure recovery before and after protections.",
    ],
    explanationAr: [
      "إطارات Ethernet لا تحمل عمرًا (TTL)، فإطار بث في حلقة يدور إلى الأبد ويتضاعف عند كل مبدّل حتى يمتلئ كل رابط: عاصفة بث (Broadcast Storm) تسقط الشبكة في ثوانٍ. بروتوكول شجرة الامتداد (Spanning Tree Protocol) يمنع ذلك ببناء شجرة منطقية بلا حلقات فوق المخطط الفيزيائي المكرر: روابط احتياطية موجودة لكنها محجوبة حتى الحاجة.",
      "يُنتخب جذر (Root Bridge) بأقل معرّف (أولوية ثم MAC)، وكل مبدّل يختار منفذ جذر (Root Port) بأقل تكلفة مسار إلى الجذر، وكل مقطع له منفذ معيّن (Designated) واحد، وما عداه محجوب. التصميم المحترف لا يترك الانتخاب للصدفة: الجذر عند التوزيع بأولوية منخفضة مقصودة، وجذر ثانوي جاهز، وتكاليف مدروسة تجعل المسارات متوقعة.",
      "RSTP يختصر التقارب من عشرات الثواني إلى ثوانٍ أو أقل بآلية اقتراح واتفاق (Proposal/Agreement) على الروابط النقطية ومنافذ حافة (Edge Ports) للمستخدمين. وMST يجمع VLANs كثيرة في مثيلات قليلة، كل مثيل بجذر مختلف، فتتشارك الروابط الحمل بدل حجب نصفها دائمًا. الحمايات تكمل الصورة: BPDU Guard يغلق منفذ مستخدم ظهر عليه مبدّل غريب، وRoot Guard يمنع جذرًا دخيلًا، وLoop Guard يمنع فتح منفذ محجوب عند فقدان BPDUs.",
    ],
    explanationEn: [
      "Ethernet frames carry no TTL, so a broadcast frame in a loop circles forever, multiplying at every switch until every link fills: a broadcast storm that drops the network in seconds. Spanning Tree Protocol prevents this by building a loop-free logical tree over the redundant physical topology: backup links exist but stay blocked until needed.",
      "A root bridge is elected by lowest ID (priority then MAC); each switch picks a root port with the lowest path cost to the root, each segment gets one designated port, and the rest block. Professional design never leaves election to chance: the root sits at distribution with deliberately low priority, a secondary root stands ready, and tuned costs make paths predictable.",
      "RSTP cuts convergence from tens of seconds to seconds or less with proposal/agreement on point-to-point links and edge ports for users. MST groups many VLANs into few instances, each with a different root, so links share load instead of half staying blocked forever. Protections complete the picture: BPDU Guard shuts a user port where a foreign switch appears, Root Guard prevents an intruding root, and Loop Guard stops a blocked port opening when BPDUs vanish.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم جذور متوقعة (Deterministic Roots)",
          en: "Deterministic root design",
        },
        paragraphs: {
          ar: [
            "عيّن جذرًا أساسيًا وثانويًا لكل VLAN أو مثيل MST عند مبدّلي التوزيع، بأولويات 4096 و8192 مثلًا، ووزّع VLANs بينهما لمشاركة الحمل. راقب show spanning-tree root للتأكد أن الواقع يطابق التصميم، فجذر عند مبدّل وصول قديم يعني مسارات ملتوية وبطئًا غامضًا.",
            "منافذ المستخدمين حافة (PortFast/Edge) مع BPDU Guard، والروابط بين المبدّلات نقطية مزدوجة الاتجاه ليعمل RSTP بسرعته. أي منفذ نصف مزدوج أو وسيط غريب يعيدك إلى زمن STP البطيء.",
          ],
          en: [
            "Assign primary and secondary roots per VLAN or MST instance at the two distribution switches, priorities 4096 and 8192 for example, splitting VLANs between them for load sharing. Watch show spanning-tree root to confirm reality matches design; a root on an old access switch means twisted paths and mysterious slowness.",
            "User ports are edge (PortFast) with BPDU Guard, and inter-switch links are full-duplex point-to-point so RSTP runs at speed. Any half-duplex port or foreign intermediary returns you to slow STP timing.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "spanning-tree mode rapid-pvst\nspanning-tree vlan 10,20 root primary\nspanning-tree vlan 30,40 root secondary\ninterface GigabitEthernet0/5\n spanning-tree portfast\n spanning-tree bpduguard enable\n! Verify\nshow spanning-tree root\nshow spanning-tree summary",
          explanation: {
            ar: "جذور مقصودة عند التوزيع وحماية على منافذ المستخدمين.",
            en: "Deliberate roots at distribution and protection on user ports.",
          },
          expectedOutput:
            "Root ID    Priority    4116\n           Address     001a.2b3c.4d5e\n           This bridge is the root",
        },
        table: {
          title: { ar: "حمايات STP (STP Protections)", en: "STP protections" },
          headers: {
            ar: ["الحماية (Protection)", "الموضع (Where)", "الفعل (Action)"],
            en: ["Protection", "Where", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "BPDU Guard",
                "منافذ المستخدمين (Edge)",
                "إغلاق المنفذ عند ظهور BPDU",
              ],
              cellsEn: [
                "BPDU Guard",
                "User edge ports",
                "Shut the port when a BPDU appears",
              ],
            },
            {
              cellsAr: [
                "Root Guard",
                "منافذ نحو الوصول",
                "منع جذر دخيل من تلك الجهة",
              ],
              cellsEn: [
                "Root Guard",
                "Ports toward access",
                "Prevent an intruding root from that side",
              ],
            },
            {
              cellsAr: [
                "Loop Guard",
                "منافذ محجوبة احتياطية",
                "إبقاء الحجب عند فقدان BPDUs",
              ],
              cellsEn: [
                "Loop Guard",
                "Blocked backup ports",
                "Keep blocking when BPDUs are lost",
              ],
            },
            {
              cellsAr: ["UDLD", "روابط ألياف", "كشف رابط أحادي الاتجاه"],
              cellsEn: ["UDLD", "Fiber links", "Detect unidirectional links"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: حلقة وشفاء (Packet Tracer Lab)",
          en: "Packet Tracer lab: loop and recovery",
        },
        paragraphs: {
          ar: [
            "ابنِ مثلث مبدّلات (توزيعان ووصل) بروابط مزدوجة ومستخدمين، وفعّل RSTP بجذور مقصودة عند التوزيع. راقب المنفذ المحجوب بـ show spanning-tree، ثم عطّل الرابط النشط وقس زمن عودة ping، ثم أعد الرابط وراقب عودة الشجرة لتصميمها.",
            "أضف مبدّلًا غريبًا على منفذ مستخدم مع BPDU Guard ولاحظ إغلاق المنفذ وتسجيل الحدث، ثم وثّق الحالات الثلاث: طبيعي، سقوط، دخيل.",
          ],
          en: [
            "Build a switch triangle (two distribution, one access) with dual links and users, RSTP with deliberate roots at distribution. Observe the blocked port with show spanning-tree, disable the active link and measure ping recovery, then restore it and watch the tree return to design.",
            "Add a rogue switch on a user port with BPDU Guard and observe port shutdown and event logging, then document the three states: normal, failure, intruder.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "جذر بالصدفة (Accidental Root)", en: "Accidental root" },
        body: {
          ar: "ترك الأولويات افتراضية يجعل أقدم مبدّل بأقل MAC جذرًا للشبكة كلها ومساراتها ملتوية عبره.",
          en: "Leaving priorities at default makes the oldest switch with the lowest MAC root of everything, twisting all paths through it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "PortFast على رابط مبدّل (PortFast on Switch Link)",
          en: "PortFast on a switch link",
        },
        body: {
          ar: "منفذ حافة نحو مبدّل آخر يفتح فورًا قبل حساب الشجرة فيزرع حلقة مؤقتة قد تتحول عاصفة.",
          en: "An edge port toward another switch forwards immediately before tree calculation, planting a temporary loop that can become a storm.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مبدّل غريب على منفذ مستخدم (Rogue Switch)",
          en: "Rogue switch on a user port",
        },
        body: {
          ar: "دون BPDU Guard يستطيع أي شخص توصيل مبدّل وإعادة تشكيل الشجرة أو صنع حلقة تسقط القسم.",
          en: "Without BPDU Guard anyone can plug in a switch and reshape the tree or create a loop that drops the department.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مشاركة حمل بمثيلين (Load Sharing)",
          en: "Exercise 1: load sharing with two instances",
        },
        prompt: {
          ar: "صمّم توزيع 6 VLANs على مبدّلي توزيع بحيث يحمل كل رابط نصف الحركة تقريبًا، وهيّئه RSTP أو MST في Packet Tracer وتحقق من الجذور والمنافذ المحجوبة.",
          en: "Design distribution of 6 VLANs over two distribution switches so each link carries about half the traffic, configure RSTP or MST in Packet Tracer, and verify roots and blocked ports.",
        },
        requirements: {
          ar: [
            "جدول VLAN/جذر أساسي/جذر ثانوي",
            "مخرجات show spanning-tree root",
            "محاكاة سقوط رابط وقياس الشفاء",
          ],
          en: [
            "VLAN/primary-root/secondary-root table",
            "show spanning-tree root output",
            "Link-failure simulation with recovery timing",
          ],
        },
        hint: {
          ar: "قسّم VLANs الزوجية والفردية بين الجذرين.",
          en: "Split even and odd VLANs between the two roots.",
        },
        solution: {
          language: "ios",
          code: "! DIST-1\nspanning-tree vlan 10,30,50 root primary\nspanning-tree vlan 20,40,60 root secondary\n! DIST-2 (mirror)\nspanning-tree vlan 20,40,60 root primary\nspanning-tree vlan 10,30,50 root secondary",
          explanation: {
            ar: "كل مبدّل توزيع جذر لنصف الشبكات واحتياطي للنصف الآخر.",
            en: "Each distribution switch roots half the VLANs and backs up the other half.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص عاصفة بث (Broadcast Storm)",
          en: "Exercise 2: diagnose a broadcast storm",
        },
        prompt: {
          ar: "شبكة بطيئة جدًا، أضواء المنافذ تومض بجنون، ومعالجات المبدّلات مشبعة بعد نقل مكتب. اكتب خطة تشخيص وإيقاف آمنة.",
          en: "A very slow network, port lights blinking madly, switch CPUs saturated after an office move. Write a safe diagnosis and containment plan.",
        },
        requirements: {
          ar: [
            "تحديد مصدر الحلقة بمنهج لا بعشوائية فصل",
            "إيقاف العاصفة بأقل قطع ممكن",
            "منع التكرار بحمايات وحدود عاصفة (Storm Control)",
          ],
          en: [
            "Locate the loop source methodically, not by random unplugging",
            "Stop the storm with minimal disconnection",
            "Prevent recurrence with protections and storm control",
          ],
        },
        hint: {
          ar: "ابحث عن كابل يصل منفذي حائط ببعضهما في المكتب المنقول.",
          en: "Look for a cable joining two wall ports in the moved office.",
        },
        solution: {
          language: "text",
          code: "1) show interfaces counters: find ports with broadcast flood\n2) Trace to the new office; disconnect the loop cable\n3) Enable BPDU Guard + storm-control broadcast level 20 on edge ports\n4) Document root placement; verify show spanning-tree root",
          explanation: {
            ar: "الحلقة عند الحافة تُعالج بحماية الحافة لا بإعادة تشغيل الشبكة.",
            en: "An edge loop is fixed with edge protection, not by rebooting the network.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا TTL في Ethernet، فالحلقة عاصفة بث حتى يتدخل STP.",
      "الجذر يُصمم عند التوزيع ولا يُترك لانتخاب الصدفة.",
      "RSTP سريع بالاقتراح والاتفاق، وMST يشارك الحمل بمثيلات.",
      "BPDU Guard على الحافة خط الدفاع الأول ضد الحلقات البشرية.",
    ],
    takeawaysEn: [
      "Ethernet has no TTL, so a loop is a broadcast storm until STP intervenes.",
      "The root is designed at distribution, never left to chance election.",
      "RSTP is fast via proposal/agreement; MST shares load with instances.",
      "BPDU Guard at the edge is the first defense against human-made loops.",
    ],
    glossary: [
      {
        term: "الجذر (Root Bridge)",
        definition: {
          ar: "المبدّل مرجع حساب الشجرة كلها.",
          en: "The switch that is the reference for the whole tree.",
        },
      },
      {
        term: "عاصفة بث (Broadcast Storm)",
        definition: {
          ar: "تضاعف إطارات البث في حلقة حتى الاختناق.",
          en: "Broadcast frames multiplying in a loop until choking.",
        },
      },
      {
        term: "منفذ حافة (Edge Port)",
        definition: {
          ar: "منفذ مستخدم يفتح فورًا دون انتظار الشجرة.",
          en: "A user port forwarding immediately without waiting for the tree.",
        },
      },
      {
        term: "المثيل (MST Instance)",
        definition: {
          ar: "مجموعة VLANs تشترك شجرة وجذرًا واحدًا.",
          en: "A group of VLANs sharing one tree and root.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! STP design: roots at distribution, RSTP everywhere\n! edge ports = PortFast + BPDU Guard; verify: show spanning-tree root",
    quiz: [
      {
        questionAr: "لماذا حلقة التبديل أخطر من حلقة التوجيه؟",
        questionEn:
          "Why is a switching loop more dangerous than a routing loop?",
        optionsAr: [
          "لغياب TTL في Ethernet فتتضاعف الإطارات بلا نهاية",
          "لأن المبدّلات أبطأ",
          "لغياب عناوين MAC",
          "لأن الكابلات أطول",
        ],
        optionsEn: [
          "Ethernet has no TTL, so frames multiply endlessly",
          "Switches are slower",
          "MAC addresses are absent",
          "Cables are longer",
        ],
        answer: 0,
        explanationAr: "حزمة IP تموت بانتهاء TTL، وإطار Ethernet لا يموت.",
        explanationEn:
          "An IP packet dies when TTL expires; an Ethernet frame never does.",
      },
      {
        questionAr: "جذر STP الحالي مبدّل وصول قديم. الإصلاح التصميمي؟",
        questionEn:
          "The current STP root is an old access switch. The design fix?",
        optionsAr: [
          "إعادة تشغيله أسبوعيًا",
          "تعيين أولويات جذر مقصودة عند التوزيع",
          "إلغاء STP",
          "زيادة سرعة روابط الوصول",
        ],
        optionsEn: [
          "Reboot it weekly",
          "Set deliberate root priorities at distribution",
          "Disable STP",
          "Raise access link speeds",
        ],
        answer: 1,
        explanationAr: "الجذر قرار تصميمي عند التوزيع لا نتيجة انتخاب صدفة.",
        explanationEn:
          "The root is a design decision at distribution, not a chance election result.",
      },
      {
        questionAr: "أي حماية تغلق منفذ مستخدم ظهر عليه مبدّل غريب؟",
        questionEn:
          "Which protection shuts a user port where a foreign switch appears?",
        optionsAr: ["Root Guard", "Loop Guard", "BPDU Guard", "UDLD"],
        optionsEn: ["Root Guard", "Loop Guard", "BPDU Guard", "UDLD"],
        answer: 2,
        explanationAr: "BPDU Guard يفترض أن منفذ المستخدم لا يرى BPDUs أبدًا.",
        explanationEn: "BPDU Guard assumes a user port should never see BPDUs.",
      },
      {
        questionAr: "فائدة MST الأساسية في حرم بعشرات VLANs؟",
        questionEn: "MST's main benefit in a campus with dozens of VLANs?",
        optionsAr: [
          "إلغاء الجذوع",
          "زيادة MTU",
          "تشفير الإطارات",
          "مثيلات قليلة تشارك الحمل بدل شجرة لكل VLAN",
        ],
        optionsEn: [
          "Eliminating trunks",
          "Raising MTU",
          "Frame encryption",
          "Few instances sharing load instead of a tree per VLAN",
        ],
        answer: 3,
        explanationAr:
          "مثيلات قليلة بجذور مختلفة تعني حسابًا أقل وروابط مستغلة.",
        explanationEn:
          "Few instances with different roots mean less computation and utilized links.",
      },
    ],
  },
  {
    slug: "ccnp-etherchannel-lacp",
    titleAr:
      "تجميع الروابط (EtherChannel) وبروتوكول LACP: عرض نطاق وتكرار بلا حلقات",
    titleEn: "EtherChannel and LACP: bandwidth and redundancy without loops",
    summaryAr:
      "بدل رابط واحد محجوب بنصف السعة، يجمع EtherChannel روابط فيزيائية كثيرة في رابط منطقي واحد يراه STP منفذًا واحدًا. ندرس LACP وPAgP والوضع الثابت، وتوزيع الحمل بالتجزئة (Hashing) وحدوده، وشروط التطابق الصارمة، وتجميع متعدد الهيكل (Multichassis) بمفاهيمه، مع مختبر Packet Tracer يجمع رابطين ويقيس سلوك سقوط أحدهما.",
    summaryEn:
      "Instead of one link with half the capacity blocked, EtherChannel bundles physical links into one logical link that STP sees as a single port. We study LACP, PAgP, and static mode, hash-based load distribution and its limits, strict matching conditions, and multichassis aggregation concepts, with a Packet Tracer lab bundling two links and observing one failing.",
    duration: "80 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc6326",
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
      "شرح كيف يرى STP الحزمة (Bundle) منفذًا واحدًا فلا يحجب أعضاءها.",
      "الاختيار بين LACP وPAgP والثابت ومتى يكون التفاوض حماية لا رفاهية.",
      "فهم توزيع الحمل بالتجزئة ولماذا لا يتضاعف تدفق واحد (Single Flow).",
      "تطبيق شروط تطابق السرعة والازدواج وVLANs والإعدادات بين الأعضاء.",
      "بناء حزمة LACP في Packet Tracer واختبار سقوط عضو واستمرار الخدمة.",
    ],
    objectivesEn: [
      "Explain how STP sees a bundle as one port and does not block its members.",
      "Choose between LACP, PAgP, and static, and when negotiation is protection, not luxury.",
      "Understand hash-based load distribution and why a single flow does not double.",
      "Apply matching conditions: speed, duplex, VLANs, and settings across members.",
      "Build an LACP bundle in Packet Tracer and test member failure with service continuity.",
    ],
    explanationAr: [
      "روابط مزدوجة بين مبدّلين دون تجميع تعني أن STP يحجب نصفها: تدفع ثمن سعة لا تستخدمها. EtherChannel يجمع حتى ثمانية روابط في قناة منطقية واحدة (Port-Channel) يراها STP منفذًا واحدًا، فتعمل كلها معًا، وسقوط عضو يقلل السعة ولا يقطع الخدمة. هذا هو أساس روابط الصعود (Uplinks) في الحرم الحديث.",
      "التفاوض يحمي من خطأ التوصيل: LACP معيار مفتوح (IEEE 802.3ad) بوضعي نشط وسلبي (Active/Passive)، وPAgP خاص بمصنّع واحد، والوضع الثابت (On) بلا تفاوض فلا يكشف كابلًا موصولًا بجهاز خاطئ. القاعدة المؤسسية: LACP نشط في الطرفين أو نشط/سلبي، والثابت فقط حيث يفرضه الطرف الآخر وموثق سببه.",
      "توزيع الحمل بالتجزئة (Hashing) على عناوين MAC أو IP أو منافذ: كل تدفق (Flow) يلزم عضوًا واحدًا حفاظًا على الترتيب، فنسخة احتياطية واحدة بين خادمين لا تتجاوز سرعة عضو واحد مهما كبرت الحزمة. فهم هذا يمنع وعودًا كاذبة بسعة مضاعفة، ويوجّه اختيار مفاتيح التجزئة بحسب طبيعة الحركة: كثيرة المصادر أو كثيرة الوجهات.",
    ],
    explanationEn: [
      "Dual links between switches without aggregation mean STP blocks half of them: you pay for capacity you cannot use. EtherChannel bundles up to eight links into one logical port-channel that STP sees as a single port, so all work together and a member failure reduces capacity without cutting service. This is the foundation of modern campus uplinks.",
      "Negotiation protects against cabling mistakes: LACP is the open standard (IEEE 802.3ad) with active/passive modes, PAgP is single-vendor, and static On has no negotiation and cannot detect a cable landed on the wrong device. The enterprise rule: LACP active/active or active/passive, static only where the far side forces it with a documented reason.",
      "Load distribution hashes on MAC/IP addresses or ports: each flow sticks to one member to preserve ordering, so a single backup stream between two servers never exceeds one member's speed however large the bundle. Understanding this prevents false promises of doubled capacity and guides hash-key choice by traffic shape: many sources or many destinations.",
    ],
    sections: [
      {
        title: {
          ar: "شروط الحزمة الصارمة (Bundle Conditions)",
          en: "Strict bundle conditions",
        },
        paragraphs: {
          ar: [
            "كل الأعضاء بنفس السرعة والازدواج ووضع الجذع وقائمة VLANs والأصلية وإعدادات STP، وإلا رفض LACP العضو المخالف أو علّقه (Suspended). التهيئة الصحيحة على واجهة القناة المنطقية (Port-Channel) لا على الأعضاء فرادى، بعد وضع الأعضاء في مجموعة القناة، ووصف يوثق الطرفين.",
            "التحقق بـ show etherchannel summary: الحرف P يعني عضوًا عاملًا في الحزمة، وD يعني ساقطًا، وs يعني معلّقًا لعدم تطابق. لا تعلن نجاحًا قبل رؤية كل الأعضاء P.",
          ],
          en: [
            "All members share speed, duplex, trunk mode, allowed VLANs, native VLAN, and STP settings, or LACP rejects/suspends the mismatched member. Correct configuration goes on the logical port-channel interface, not individual members, after placing members in the channel group, with descriptions documenting both ends.",
            "Verify with show etherchannel summary: P means a working bundled member, D down, s suspended for mismatch. Never declare success before every member shows P.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "interface range GigabitEthernet0/1-2\n channel-group 1 mode active\ninterface Port-Channel1\n description BUNDLE to DIST-1 (2x1G LACP)\n switchport mode trunk\n switchport trunk allowed vlan 10,20,30\n switchport trunk native vlan 999\n! Verify\nshow etherchannel summary\nshow interfaces Port-Channel1",
          explanation: {
            ar: "الأعضاء في المجموعة، والإعدادات على القناة المنطقية، والتحقق بالحرف P.",
            en: "Members in the group, settings on the logical channel, verification by the P flag.",
          },
          expectedOutput:
            "Group  Port-channel  Protocol    Ports\n1      Po1(SU)         LACP        Gi0/1(P) Gi0/2(P)",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: حزمة وسقوط عضو (Packet Tracer Lab)",
          en: "Packet Tracer lab: bundle and member failure",
        },
        paragraphs: {
          ar: [
            "ابنِ مبدّل وصول ومبدّل توزيع برابطين مجمعين LACP وجذع مقيد، ومستخدمين في VLANين. شغّل ping مستمرًا عبر الحزمة، ثم عطّل عضوًا واحدًا وراقب استمرار الاتصال وتغير show etherchannel summary، ثم أعد العضو وراقب عودته تلقائيًا.",
            "جرّب كسر شرط تطابق واحد (قائمة VLANs مختلفة على عضو) ولاحظ التعليق، ثم أصلح من واجهة القناة المنطقية. وثّق الحالات الثلاث في تقريرك.",
          ],
          en: [
            "Build an access and a distribution switch with two LACP-bundled links, a restricted trunk, and users in two VLANs. Run a continuous ping across the bundle, disable one member, watch connectivity survive and show etherchannel summary change, then restore it and watch automatic return.",
            "Break one matching condition (different allowed VLANs on a member), observe suspension, then fix it from the logical channel interface. Document all three states in your report.",
          ],
        },
        table: {
          title: {
            ar: "أوضاع التجميع (Aggregation Modes)",
            en: "Aggregation modes",
          },
          headers: {
            ar: ["الوضع (Mode)", "البروتوكول (Protocol)", "ملاحظة (Note)"],
            en: ["Mode", "Protocol", "Note"],
          },
          rows: [
            {
              cellsAr: ["Active/Active", "LACP", "مفضل: الطرفان يتفاوضان"],
              cellsEn: [
                "Active/Active",
                "LACP",
                "Preferred: both sides negotiate",
              ],
            },
            {
              cellsAr: ["Active/Passive", "LACP", "يعمل: طرف يبدأ"],
              cellsEn: ["Active/Passive", "LACP", "Works: one side initiates"],
            },
            {
              cellsAr: ["Passive/Passive", "LACP", "لا يعمل: لا أحد يبدأ"],
              cellsEn: ["Passive/Passive", "LACP", "Fails: nobody initiates"],
            },
            {
              cellsAr: ["On/On", "ثابت (Static)", "بلا حماية من خطأ توصيل"],
              cellsEn: ["On/On", "Static", "No cabling-mistake protection"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وعد بسعة مضاعفة لتدفق واحد (Single-Flow Promise)",
          en: "Single-flow promise",
        },
        body: {
          ar: "نسخ ملف واحد بين خادمين عبر حزمة 4×1G لا يصل 4G؛ التجزئة تلزم التدفق عضوًا واحدًا.",
          en: "Copying one file between two servers over a 4×1G bundle never reaches 4G; hashing pins the flow to one member.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تهيئة الأعضاء فرادى (Configuring Members)",
          en: "Configuring members individually",
        },
        body: {
          ar: "إعدادات مختلفة على أعضاء الحزمة تعلّقهم أو تكسر الجذع؛ هيّئ القناة المنطقية دائمًا.",
          en: "Different settings on bundle members suspend them or break the trunk; always configure the logical channel.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "حزمة ثابتة بلا تفاوض (Static Bundle)",
          en: "Static bundle",
        },
        body: {
          ar: "كابل موصول بمبدّل خاطئ في وضع On قد يصنع حلقة فورية دون أي كشف.",
          en: "A cable landed on the wrong switch in On mode can create an instant loop with no detection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم صعود مبنى (Building Uplink)",
          en: "Exercise 1: design a building uplink",
        },
        prompt: {
          ar: "مبنى بحركة ذروة 1.6Gbps بين الوصول والتوزيع. صمّم الحزمة: عدد الأعضاء وسرعتهم ومفتاح التجزئة، مع بقاء الخدمة عند سقوط عضو.",
          en: "A building with 1.6Gbps peak traffic between access and distribution. Design the bundle: member count, speed, and hash key, keeping service alive on member failure.",
        },
        requirements: {
          ar: [
            "حساب السعة بعد سقوط عضو واحد",
            "اختيار مفتاح تجزئة مبرر بشكل الحركة",
            "تهيئة LACP كاملة موثقة",
          ],
          en: [
            "Capacity calculation after one member failure",
            "Hash-key choice justified by traffic shape",
            "Complete documented LACP configuration",
          ],
        },
        hint: {
          ar: "صمّم للسقوط لا للذروة فقط: N+1.",
          en: "Design for failure, not only peak: N+1.",
        },
        solution: {
          language: "text",
          code: "Peak 1.6G -> 3x1G LACP bundle (2G after one failure > 1.6G)\nHash: src-dst IP (many users to many servers)\nchannel-group 1 mode active on both ends; config on Port-Channel1",
          explanation: {
            ar: "ثلاثة أعضاء يتحملون سقوط واحد فوق الذروة.",
            en: "Three members survive one failure above peak.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص عضو معلّق (Suspended Member)",
          en: "Exercise 2: diagnose a suspended member",
        },
        prompt: {
          ar: "حزمة من رابطين أحدهما P والآخر s. شخّص بمنهج واكتب أوامر المقارنة والإصلاح دون قطع الخدمة.",
          en: "A two-link bundle with one member P and the other s. Diagnose methodically and write comparison and fix commands without cutting service.",
        },
        requirements: {
          ar: [
            "مقارنة إعدادات العضوين والطرف الآخر",
            "تحديد شرط التطابق المكسور",
            "إصلاح على القناة المنطقية وتحقق",
          ],
          en: [
            "Compare both members and the far end",
            "Identify the broken matching condition",
            "Fix on the logical channel and verify",
          ],
        },
        hint: {
          ar: "قارن show running-config interface للعضوين سطرًا بسطر.",
          en: "Compare show running-config interface for both members line by line.",
        },
        solution: {
          language: "ios",
          code: "show etherchannel summary\nshow running-config interface Gi0/1\nshow running-config interface Gi0/2\n! Align settings on Port-Channel, re-check for (P) on both",
          explanation: {
            ar: "التعليق رسالة عدم تطابق، لا عطل كابل غالبًا.",
            en: "Suspension signals mismatch, usually not a cable fault.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحزمة منفذ منطقي واحد عند STP فتعمل كل روابطها معًا.",
      "LACP تفاوض وحماية، والثابت استثناء موثق.",
      "التجزئة توزع التدفقات لا التدفق الواحد.",
      "التهيئة على القناة المنطقية والتحقق بحرف P لكل عضو.",
    ],
    takeawaysEn: [
      "A bundle is one logical port to STP, so all its links work together.",
      "LACP is negotiation and protection; static is a documented exception.",
      "Hashing distributes flows, not a single flow.",
      "Configure the logical channel and verify P on every member.",
    ],
    glossary: [
      {
        term: "قناة المنفذ (Port-Channel)",
        definition: {
          ar: "الواجهة المنطقية التي تمثل الحزمة كلها.",
          en: "The logical interface representing the whole bundle.",
        },
      },
      {
        term: "التجزئة (Hashing)",
        definition: {
          ar: "حساب يوزع التدفقات على أعضاء الحزمة.",
          en: "The calculation distributing flows across bundle members.",
        },
      },
      {
        term: "العضو المعلّق (Suspended Member)",
        definition: {
          ar: "عضو مرفوض لعدم تطابق إعداداته.",
          en: "A member rejected for mismatched settings.",
        },
      },
      {
        term: "التجميع متعدد الهيكل (Multichassis Aggregation)",
        definition: {
          ar: "حزمة تنتهي على جهازين فيزيائيين كجهاز منطقي واحد.",
          en: "A bundle terminating on two physical devices as one logical device.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! EtherChannel: LACP active, config on Port-Channel\n! verify every member (P): show etherchannel summary",
    quiz: [
      {
        questionAr:
          "حزمة 4×1G ونسخة احتياطية واحدة بين خادمين تصل سرعتها القصوى تقريبًا:",
        questionEn:
          "A 4×1G bundle and one backup stream between two servers reach at most about:",
        optionsAr: [
          "1Gbps لأن التدفق يلزم عضوًا واحدًا",
          "2Gbps دائمًا",
          "10Gbps",
          "4Gbps",
        ],
        optionsEn: [
          "1Gbps because the flow sticks to one member",
          "Always 2Gbps",
          "10Gbps",
          "4Gbps",
        ],
        answer: 0,
        explanationAr: "التجزئة توزع تدفقات كثيرة، لا تدفقًا واحدًا.",
        explanationEn: "Hashing distributes many flows, not one flow.",
      },
      {
        questionAr: "وضعا LACP في الطرفين Passive/Passive نتيجتهما:",
        questionEn: "LACP Passive/Passive on both ends results in:",
        optionsAr: [
          "حزمة أسرع",
          "لا حزمة: لا أحد يبدأ التفاوض",
          "حزمة ثابتة",
          "حلقة فورية",
        ],
        optionsEn: [
          "A faster bundle",
          "No bundle: nobody initiates negotiation",
          "A static bundle",
          "An instant loop",
        ],
        answer: 1,
        explanationAr: "يحتاج التفاوض طرفًا نشطًا واحدًا على الأقل.",
        explanationEn: "Negotiation needs at least one active side.",
      },
      {
        questionAr: "عضو حزمة بحالة s في ملخص EtherChannel يعني:",
        questionEn:
          "A bundle member flagged s in the EtherChannel summary means:",
        optionsAr: [
          "جذر STP",
          "عامل بسرعة مضاعفة",
          "معلّق لعدم تطابق إعدادات",
          "مخصص للصوت",
        ],
        optionsEn: [
          "STP root",
          "Working at double speed",
          "Suspended for settings mismatch",
          "Reserved for voice",
        ],
        answer: 2,
        explanationAr: "s تعليق بسبب كسر شرط تطابق.",
        explanationEn: "s is suspension from a broken matching condition.",
      },
      {
        questionAr: "لماذا يفضّل LACP على الوضع الثابت On؟",
        questionEn: "Why prefer LACP over static On?",
        optionsAr: [
          "يلغي STP",
          "يشفر الحركة",
          "أسرع فيزيائيًا",
          "يكشف خطأ التوصيل وعدم التطابق قبل الحلقة",
        ],
        optionsEn: [
          "It eliminates STP",
          "It encrypts traffic",
          "Physically faster",
          "It detects miscabling and mismatch before a loop",
        ],
        answer: 3,
        explanationAr: "التفاوض فحص سلامة قبل التفعيل.",
        explanationEn: "Negotiation is a safety check before activation.",
      },
    ],
  },
  {
    slug: "ccnp-fhrp-hsrp-vrrp",
    titleAr:
      "تكرار البوابة الأولى (FHRP): HSRP وVRRP وGLBP بلا انقطاع عند سقوط بوابة",
    titleEn:
      "First-hop redundancy (FHRP): HSRP, VRRP, and GLBP with no gateway outage",
    summaryAr:
      "بوابة واحدة لكل قسم تعني أن سقوط مبدّل توزيع واحد يعزل القسم كله رغم سلامة بقية الشبكة. ندرس بروتوكولات تكرار البوابة الأولى (FHRP): HSRP بأولوياته وتتبعه (Tracking) واستباقه (Preempt)، وVRRP المعياري، وGLBP ومشاركة الحمل، ومحاذاة جذر STP مع البوابة النشطة، مع مختبر Packet Tracer يسقط البوابة النشطة ويراقب انتقال العنوان الافتراضي.",
    summaryEn:
      "One gateway per department means one distribution switch failure isolates the whole department despite a healthy rest of network. We study first-hop redundancy protocols: HSRP with priority, tracking, and preempt; standard VRRP; GLBP load sharing; and aligning the STP root with the active gateway, with a Packet Tracer lab dropping the active gateway and watching the virtual address move.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc5798",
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
      "شرح العنوان الافتراضي (Virtual IP/MAC) وكيف لا يشعر المستخدم بسقوط بوابة.",
      "تهيئة HSRP بأولوية واستباق وتتبع رابط صعود (Uplink Tracking).",
      "التمييز بين HSRP وVRRP وGLBP في المعيارية ومشاركة الحمل.",
      "محاذاة جذر STP مع البوابة النشطة لكل VLAN لتجنب مسارات ملتوية.",
      "إسقاط البوابة النشطة في Packet Tracer وقياس زمن الانتقال.",
    ],
    objectivesEn: [
      "Explain the virtual IP/MAC and how users never notice a gateway failure.",
      "Configure HSRP with priority, preempt, and uplink tracking.",
      "Distinguish HSRP, VRRP, and GLBP by standardization and load sharing.",
      "Align the STP root with the active gateway per VLAN to avoid twisted paths.",
      "Drop the active gateway in Packet Tracer and measure failover time.",
    ],
    explanationAr: [
      "كل جهاز يهيأ ببوابة افتراضية واحدة (Default Gateway)؛ إن سقط صاحبها انعزل القسم ولو كانت الشبكة كلها سليمة. بروتوكولات FHRP تصنع بوابة افتراضية (Virtual Gateway) بعنوان IP وMAC افتراضيين يملكهما مبدّلا توزيع معًا: النشط (Active) يرد ويمرر، والاحتياطي (Standby) يراقب بنبضات (Hello) ويستلم العنوان عند صمت النشط، فلا يتغير شيء عند المستخدمين.",
      "HSRP بروتوكول واسع الانتشار بأولوية (Priority) واستباق (Preempt) يعيد النشاط للأقوى عند عودته، وتتبع (Tracking) يخفض الأولوية عند سقوط رابط الصعود فينتقل النشاط قبل أن يعزل القسم. VRRP المعيار المفتوح بمفاهيم قريبة (Master/Backup). GLBP يضيف مشاركة حمل حقيقية بتوزيع عناوين MAC افتراضية كثيرة على البوابات، بدل نشط واحد يحمل كل شيء واحتياطي نائم.",
      "المحاذاة هي سر الأداء: جذر STP لكل VLAN والبوابة النشطة لها على مبدّل التوزيع نفسه، وإلا عبرت الحركة رابط التوزيع البيني ذهابًا وعودة بلا داعٍ. ووزّع VLANs بين المبدّلين: نصفها نشط هنا ونصفها هناك، فيعمل الجهازان ويتحمل كل منهما سقوط الآخر.",
    ],
    explanationEn: [
      "Every host is configured with one default gateway; if its owner falls, the department is isolated even if the whole network is healthy. FHRP protocols create a virtual gateway with virtual IP and MAC owned jointly by two distribution switches: the active answers and forwards, the standby watches with hellos and takes the address when the active goes silent, so users see no change.",
      "HSRP is widely deployed with priority, preempt returning activity to the stronger device when it recovers, and tracking that lowers priority when an uplink fails so activity moves before isolation. VRRP is the open standard with similar concepts (master/backup). GLBP adds true load sharing by distributing multiple virtual MACs across gateways, instead of one active carrying everything and a sleeping standby.",
      "Alignment is the performance secret: the STP root for each VLAN and its active gateway on the same distribution switch, or traffic crosses the inter-distribution link back and forth needlessly. Split VLANs between the switches—half active here, half there—so both devices work and each survives the other's failure.",
    ],
    sections: [
      {
        title: {
          ar: "HSRP بتتبع واستباق (HSRP with Tracking and Preempt)",
          en: "HSRP with tracking and preempt",
        },
        paragraphs: {
          ar: [
            "الأولوية الأعلى نشطة، والاستباق يعيدها عند عودة الجهاز الأقوى بعد إصلاحه، لكن بتأخير (Delay) حتى تستقر المسارات. تتبع رابط الصعود يخفض الأولوية بمقدار يكفي للتنازل عند سقوطه: بوابة نشطة بلا مخرج نحو النواة أسوأ من احتياطي سليم. المصادقة (Authentication) على رسائل HSRP تحمي من بوابة دخيلة.",
            "التحقق بـ show standby brief: النشط والاحتياطي والعنوان الافتراضي لكل مجموعة. أي مجموعة بلا احتياطي معروف هي نقطة فشل مقنّعة.",
          ],
          en: [
            "Highest priority is active; preempt restores it when the stronger device returns after repair, with a delay until routes stabilize. Uplink tracking lowers priority enough to abdicate when the uplink falls: an active gateway with no exit toward the core is worse than a healthy standby. HSRP authentication protects against an intruding gateway.",
            "Verify with show standby brief: active, standby, and virtual address per group. Any group without a known standby is a disguised single point of failure.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "interface Vlan10\n ip address 10.10.10.2 255.255.255.0\n standby 10 ip 10.10.10.1\n standby 10 priority 110\n standby 10 preempt delay minimum 60\n standby 10 track GigabitEthernet0/1 decrement 20\n! Verify\nshow standby brief",
          explanation: {
            ar: "عنوان افتراضي 10.10.10.1 وأولوية وتتبع صعود واستباق مؤجل.",
            en: "Virtual address 10.10.10.1 with priority, uplink tracking, and delayed preempt.",
          },
          expectedOutput:
            "Interface   Grp  Pri P State   Active          Standby         Virtual IP\nVl10        10   110 P Active  local           10.10.10.3      10.10.10.1",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: سقوط بوابة (Packet Tracer Lab)",
          en: "Packet Tracer lab: gateway failure",
        },
        paragraphs: {
          ar: [
            "ابنِ مبدّلي توزيع ببوابات HSRP لقسمين متقاطعين (قسم نشط هنا وقسم نشط هناك) ومستخدمين ببوابة افتراضية هي العنوان الافتراضي. شغّل ping مستمرًا نحو خادم بعيد، ثم عطّل مبدّل التوزيع النشط وراقب عدد الحزم الضائعة وزمن عودة الاتصال وshow standby brief في الناجي.",
            "كرر التجربة بسقوط رابط الصعود فقط مع التتبع مفعّلًا ثم معطّلًا، وقارن: تتبع يعمل يعني انتقالًا منظمًا، وغيابه يعني بوابة نشطة معزولة. وثّق القياسات الثلاثة.",
          ],
          en: [
            "Build two distribution switches with crossed HSRP gateways (one department active here, the other there) and hosts using the virtual address as gateway. Run continuous ping to a distant server, disable the active distribution switch, and watch lost packets, recovery time, and show standby brief on the survivor.",
            "Repeat with only the uplink failing, tracking enabled then disabled, and compare: working tracking means an orderly handover; its absence means an isolated active gateway. Document all three measurements.",
          ],
        },
        table: {
          title: { ar: "مقارنة FHRP (FHRP Comparison)", en: "FHRP comparison" },
          headers: {
            ar: [
              "البروتوكول (Protocol)",
              "المعيار (Standard)",
              "مشاركة الحمل (Load Sharing)",
            ],
            en: ["Protocol", "Standard", "Load sharing"],
          },
          rows: [
            {
              cellsAr: [
                "HSRP",
                "خاص واسع الانتشار",
                "بتوزيع VLANs بين المبدّلين",
              ],
              cellsEn: [
                "HSRP",
                "Proprietary, widespread",
                "By splitting VLANs across switches",
              ],
            },
            {
              cellsAr: ["VRRP", "مفتوح (RFC 5798)", "بتوزيع VLANs أيضًا"],
              cellsEn: ["VRRP", "Open (RFC 5798)", "Also by splitting VLANs"],
            },
            {
              cellsAr: ["GLBP", "خاص", "حقيقية: MACs افتراضية كثيرة"],
              cellsEn: ["GLBP", "Proprietary", "True: multiple virtual MACs"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بوابة نشطة معزولة (Isolated Active)",
          en: "Isolated active gateway",
        },
        body: {
          ar: "دون تتبع صعود تبقى البوابة نشطة بعد سقوط مخرجها نحو النواة فتجمع حركة قسم نحو لا مكان.",
          en: "Without uplink tracking the gateway stays active after losing its core exit, collecting department traffic toward nowhere.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "جذر STP عكس البوابة (Misaligned Root)",
          en: "Misaligned STP root",
        },
        body: {
          ar: "جذر في مبدّل وبوابة نشطة في آخر يعني عبور الحركة رابط التوزيع البيني مرتين بلا داعٍ.",
          en: "Root on one switch and active gateway on the other makes traffic cross the inter-distribution link twice needlessly.",
        },
      },
      {
        kind: "security",
        title: { ar: "بوابة دخيلة (Rogue Gateway)", en: "Rogue gateway" },
        body: {
          ar: "دون مصادقة HSRP يستطيع جهاز دخيل بأولوية عالية سرقة دور النشط واعتراض حركة القسم.",
          en: "Without HSRP authentication an intruding device with high priority can steal the active role and intercept department traffic.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بوابات متقاطعة لأربعة أقسام (Crossed Gateways)",
          en: "Exercise 1: crossed gateways for four departments",
        },
        prompt: {
          ar: "صمّم HSRP لأربعة أقسام على مبدّلي توزيع بحيث يعمل الاثنان ويتحمل كل منهما الآخر، مع محاذاة جذور STP وتتبع صعود، وهيّئه في Packet Tracer.",
          en: "Design HSRP for four departments on two distribution switches so both work and each survives the other, with STP root alignment and uplink tracking, and configure it in Packet Tracer.",
        },
        requirements: {
          ar: [
            "جدول قسم/نشط/احتياطي/جذر STP",
            "أولويات وتتبع واستباق مؤجل",
            "اختبار سقوط موثق بزمن انتقال",
          ],
          en: [
            "Department/active/standby/STP-root table",
            "Priorities, tracking, delayed preempt",
            "Documented failure test with failover time",
          ],
        },
        hint: {
          ar: "قسمان نشطان هنا وقسمان هناك، والجذر يتبع النشط.",
          en: "Two departments active here, two there; root follows active.",
        },
        solution: {
          language: "ios",
          code: "! DIST-1 active for VLAN 10,20 ; standby for 30,40\ninterface Vlan10\n standby 10 ip 10.10.10.1\n standby 10 priority 110\n standby 10 preempt delay minimum 60\n standby 10 track Gi0/1 decrement 20\nspanning-tree vlan 10,20 root primary",
          explanation: {
            ar: "محاذاة الجذر والبوابة وتقاطع النشاط يستغلان الجهازين معًا.",
            en: "Root/gateway alignment and crossed activity utilize both devices.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص انقطاع عند سقوط صعود (Uplink Diagnosis)",
          en: "Exercise 2: diagnose outage on uplink failure",
        },
        prompt: {
          ar: "سقط رابط صعود مبدّل التوزيع النشط فانقطع القسم رغم سلامة الاحتياطي. شخّص واكتب الإصلاح والتحقق.",
          en: "The active distribution switch's uplink fell and the department dropped despite a healthy standby. Diagnose and write the fix and verification.",
        },
        requirements: {
          ar: [
            "فحص حالة HSRP والأولويات",
            "إضافة تتبع صعود بمقدار تنازل كافٍ",
            "اختبار سقوط متكرر موثق",
          ],
          en: [
            "Check HSRP state and priorities",
            "Add uplink tracking with sufficient decrement",
            "Repeated documented failure test",
          ],
        },
        hint: {
          ar: "الأولوية 110 تنازلها يحتاج خفضًا أكبر من 10.",
          en: "Priority 110 needs a decrement larger than 10 to abdicate.",
        },
        solution: {
          language: "ios",
          code: "show standby brief\ninterface Vlan10\n standby 10 track Gi0/1 decrement 20\n! 110-20=90 < standby 100 -> orderly handover",
          explanation: {
            ar: "التتبع يحول سقوط الصعود إلى انتقال منظم لا انقطاع.",
            en: "Tracking turns uplink failure into orderly handover, not outage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العنوان الافتراضي يخفي سقوط البوابة عن المستخدمين.",
      "التتبع والاستباق المؤجل يجعلان الانتقال منظمًا لا عشوائيًا.",
      "حاذِ جذر STP مع البوابة النشطة ووزّع VLANs بين المبدّلين.",
      "GLBP يشارك الحمل حقيقيًا، وVRRP الخيار المعياري المفتوح.",
    ],
    takeawaysEn: [
      "The virtual address hides gateway failure from users.",
      "Tracking and delayed preempt make handover orderly, not random.",
      "Align STP root with the active gateway and split VLANs across switches.",
      "GLBP shares load truly; VRRP is the open-standard option.",
    ],
    glossary: [
      {
        term: "العنوان الافتراضي (Virtual IP)",
        definition: {
          ar: "عنوان بوابة مشترك يستلمه الاحتياطي عند السقوط.",
          en: "A shared gateway address the standby takes over on failure.",
        },
      },
      {
        term: "الاستباق (Preempt)",
        definition: {
          ar: "استعادة الأقوى دور النشط عند عودته.",
          en: "The stronger device reclaiming active role on return.",
        },
      },
      {
        term: "التتبع (Tracking)",
        definition: {
          ar: "خفض الأولوية عند سقوط رابط أو مسار مراقب.",
          en: "Lowering priority when a watched link or route fails.",
        },
      },
      {
        term: "النبضة (Hello)",
        definition: {
          ar: "رسالة دورية تثبت حياة البوابة النشطة.",
          en: "A periodic message proving the active gateway is alive.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! FHRP: virtual gateway, priority + preempt(delay) + uplink tracking\n! align STP root with active; verify: show standby brief",
    quiz: [
      {
        questionAr:
          "سقط رابط صعود البوابة النشطة وبقيت نشطة فانقطع القسم. الناقص؟",
        questionEn:
          "The active gateway's uplink fell, it stayed active, and the department dropped. What is missing?",
        optionsAr: [
          "تتبع صعود يخفض الأولوية فيتنازل للاحتياطي",
          "سرعة رابط أعلى",
          "خادم DHCP ثانٍ",
          "VLAN إضافية",
        ],
        optionsEn: [
          "Uplink tracking lowering priority to abdicate to standby",
          "Higher link speed",
          "A second DHCP server",
          "An extra VLAN",
        ],
        answer: 0,
        explanationAr: "بوابة بلا مخرج يجب أن تتنازل قبل عزل قسمها.",
        explanationEn:
          "A gateway with no exit must abdicate before isolating its department.",
      },
      {
        questionAr: "لماذا يُحاذى جذر STP مع البوابة النشطة لكل VLAN؟",
        questionEn: "Why align the STP root with the active gateway per VLAN?",
        optionsAr: [
          "لتشفير الحركة",
          "لتجنب عبور الحركة رابط التوزيع البيني بلا داعٍ",
          "لإلغاء HSRP",
          "لزيادة الأولوية",
        ],
        optionsEn: [
          "To encrypt traffic",
          "To avoid traffic crossing the inter-distribution link needlessly",
          "To eliminate HSRP",
          "To raise priority",
        ],
        answer: 1,
        explanationAr: "المسار المباشر إلى البوابة النشطة أقصر وأوضح تشخيصًا.",
        explanationEn:
          "The direct path to the active gateway is shorter and clearer to diagnose.",
      },
      {
        questionAr: "أي بروتوكول FHRP يشارك الحمل بتوزيع MACs افتراضية كثيرة؟",
        questionEn:
          "Which FHRP shares load by distributing multiple virtual MACs?",
        optionsAr: ["HSRP", "VRRP", "GLBP", "STP"],
        optionsEn: ["HSRP", "VRRP", "GLBP", "STP"],
        answer: 2,
        explanationAr:
          "GLBP يوزع المستخدمين على بوابات كثيرة بعناوين MAC مختلفة.",
        explanationEn:
          "GLBP spreads hosts across gateways with different virtual MACs.",
      },
      {
        questionAr:
          "فائدة تأخير الاستباق (Preempt Delay) عند عودة البوابة الأقوى؟",
        questionEn:
          "Benefit of preempt delay when the stronger gateway returns?",
        optionsAr: [
          "تشفير النبضات",
          "إلغاء التتبع",
          "منع عودتها نهائيًا",
          "انتظار استقرار المسارات قبل استلام النشاط",
        ],
        optionsEn: [
          "Encrypting hellos",
          "Canceling tracking",
          "Preventing its return forever",
          "Waiting for routes to stabilize before taking activity",
        ],
        answer: 3,
        explanationAr:
          "استلام فوري قبل استقرار التوجيه يعني انتقالًا ثانيًا مضطربًا.",
        explanationEn:
          "Instant takeover before routing stabilizes means a second disruptive handover.",
      },
    ],
  },
];
