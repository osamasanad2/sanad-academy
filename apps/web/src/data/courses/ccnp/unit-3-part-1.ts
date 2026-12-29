import type { CourseLesson } from "@/data/course-types";

export const ccnpUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "ccnp-wan-mpls-sdwan",
    titleAr: "شبكات واسعة مؤسسية (WAN): MPLS وSD-WAN وروابط فروع ذكية",
    titleEn: "Enterprise WAN: MPLS, SD-WAN, and smart branch links",
    summaryAr:
      "ربط الفروع بالمقر قرار تكلفة وأداء ومرونة: ندرس خطوطًا مؤجرة وMPLS VPN بوسومه وفصل عملائه، وإنترنت عامًا بأنفاق مشفرة، وSD-WAN بتحكم مركزي وسياسات تطبيق وقياس جودة روابط لحظي، وتصميم فرع برابطين ومسارات ذكية، مع مختبر Packet Tracer يربط فرعين بالمقر عبر مسارين ويختار بحسب الجودة.",
    summaryEn:
      "Connecting branches to headquarters is a cost, performance, and flexibility decision: leased lines, MPLS VPN with labels and customer separation, public internet with encrypted tunnels, and SD-WAN with central control, application policy, and live link-quality measurement, plus dual-link branch design with smart paths, and a Packet Tracer lab connecting two branches over two paths choosing by quality.",
    duration: "90 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4364",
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
      "مقارنة خطوط مؤجرة وMPLS وإنترنت وSD-WAN بتكلفة وأداء ومرونة.",
      "شرح MPLS VPN ووسوم وفصل عملاء بجداول VRF عند المزود.",
      "شرح SD-WAN: تحكم مركزي وسياسة تطبيق وقياس جودة روابط.",
      "تصميم فرع برابطين ومسارات بحسب حساسية التطبيق للتأخير.",
      "ربط فرعين بالمقر بمسارين في Packet Tracer واختبار تدهور رابط.",
    ],
    objectivesEn: [
      "Compare leased lines, MPLS, internet, and SD-WAN by cost, performance, flexibility.",
      "Explain MPLS VPN, labels, and customer separation via provider VRFs.",
      "Explain SD-WAN: central control, application policy, link-quality measurement.",
      "Design a dual-link branch with paths by application delay sensitivity.",
      "Connect two branches to HQ over two paths in Packet Tracer and test link degradation.",
    ],
    explanationAr: [
      "شبكة واسعة (WAN) تربط مواقع متباعدة بروابط تملكها شركات اتصالات: خط مؤجر (Leased Line) مخصص مضمون غالٍ بطيء التوسع، وMPLS VPN شبكة مزود خاصة بوسوم (Labels) تفصل عملاءه بجداول VRF وجودة خدمة تعاقدية، وإنترنت عام رخيص سريع التوسع بلا ضمانات يحتاج أنفاقًا مشفرة، وSD-WAN طبقة تحكم ذكية فوق روابط مختلطة تختار مسار كل تطبيق بحسب جودة مقاسة لحظيًا.",
      "MPLS يبدّل بالوسوم لا ببحث IP في قلب المزود، وحوافه (PE) تحمل VRF لكل عميل فتتداخل عناوين عملاء بلا تصادم، وبروتوكول BGP داخلي للمزود ينقل مسارات العملاء بوسوم. للعميل يبدو سحابة خاصة: يسلّم مساراته عند الحافة ويستلم مسارات مواقعه، بجودة تعاقدية وتكلفة مرتفعة لكل ميغابت مقارنة بالإنترنت.",
      "SD-WAN يفصل التحكم عن التمرير: وحدة تحكم مركزية توزع سياسات، وأجهزة فروع تقيس تأخير وفقدان واهتزاز كل رابط باستمرار، فيسلك الصوت أنظف رابط ولو كان إنترنت، والنسخ الاحتياطي أرخص رابط، وتتحول الحركة عند تدهور جودة قبل سقوط رابط كامل. تصميم حديث شائع: MPLS أساسي لتطبيقات حرجة وإنترنت SD-WAN احتياطي ونمو، أو إنترنت مزدوج كامل بسياسات صارمة.",
    ],
    explanationEn: [
      "A WAN connects distant sites over carrier-owned links: a leased line is dedicated, guaranteed, expensive, slow to scale; MPLS VPN is a provider private network with labels separating customers by VRF tables and contractual QoS; public internet is cheap and fast-scaling without guarantees, needing encrypted tunnels; SD-WAN is a smart control layer over mixed links choosing each application's path by live measured quality.",
      "MPLS switches by labels, not IP lookup, in the provider core; its edge (PE) routers hold a VRF per customer so customer addresses overlap without collision, and provider-internal BGP carries customer routes with labels. To the customer it looks like a private cloud: hand routes at the edge, receive site routes, with contractual quality at high cost per megabit versus internet.",
      "SD-WAN separates control from forwarding: a central controller distributes policy, branch devices continuously measure each link's delay, loss, and jitter, so voice takes the cleanest link even if internet, backup the cheapest, and traffic moves on quality degradation before full link failure. A common modern design: MPLS primary for critical applications with SD-WAN internet backup and growth, or full dual internet with strict policy.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار رابط فرع بمعايير عمل (Branch Link Choice)",
          en: "Choosing branch links by business criteria",
        },
        paragraphs: {
          ar: [
            "ابدأ بالتطبيقات لا بالروابط: صوت وفيديو يحتاجان تأخيرًا واهتزازًا منخفضين، وأنظمة أعمال تحتاج استمرارًا، ونسخ احتياطي يحتاج سعة رخيصة. ثم ترجم إلى روابط: أساسي بجودة مضمونة أو مقاسة، واحتياطي مستقل فيزيائيًا عن الأساسي (مزود ومسار حفر مختلفان)، وسياسة مسار لكل تطبيق موثقة.",
            "تكلفة الرابط ليست فاتورته فقط: زمن تركيب، ومرونة ترقية، ودعم، وخروج من عقد. قرار WAN عقد سنوات، فيوثق بمعايير وبدائل مرفوضة وأسبابها.",
          ],
          en: [
            "Start with applications, not links: voice/video need low delay and jitter, business systems need continuity, backup needs cheap capacity. Then translate to links: primary with guaranteed or measured quality, backup physically independent of primary (different provider and trench path), and documented per-application path policy.",
            "Link cost is not only its invoice: installation time, upgrade flexibility, support, contract exit. A WAN decision is a multi-year contract, documented with criteria, rejected alternatives, and reasons.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Branch link policy (documented before contracts)\nVoice/Video  -> cleanest measured link (delay<150ms, jitter<30ms)\nBusiness ERP -> primary MPLS, failover SD-WAN internet\nBackup/Update-> cheapest internet link, off-peak window\nBackup link must differ in provider AND physical path",
          explanation: {
            ar: "سياسة مسار لكل تطبيق قبل توقيع عقود روابط.",
            en: "Per-application path policy before signing link contracts.",
          },
          expectedOutput:
            "Policy applied: Voice on measured-cleanest link (delay 42ms, jitter 6ms); ERP on MPLS; backup path provider-diverse",
        },
        table: {
          title: { ar: "خيارات WAN (WAN Options)", en: "WAN options" },
          headers: {
            ar: [
              "الخيار (Option)",
              "الجودة (Quality)",
              "التكلفة/المرونة (Cost/Flexibility)",
            ],
            en: ["Option", "Quality", "Cost/flexibility"],
          },
          rows: [
            {
              cellsAr: ["خط مؤجر Leased", "مضمونة مخصصة", "عالية، توسع بطيء"],
              cellsEn: [
                "Leased line",
                "Guaranteed dedicated",
                "High, slow scaling",
              ],
            },
            {
              cellsAr: ["MPLS VPN", "تعاقدية بفئات خدمة", "مرتفعة لكل ميغابت"],
              cellsEn: [
                "MPLS VPN",
                "Contractual service classes",
                "High per megabit",
              ],
            },
            {
              cellsAr: ["إنترنت + أنفاق", "بلا ضمان، تقاس", "رخيصة، توسع سريع"],
              cellsEn: [
                "Internet + tunnels",
                "Unguaranteed, measured",
                "Cheap, fast scaling",
              ],
            },
            {
              cellsAr: [
                "SD-WAN فوق مختلط",
                "سياسة تطبيق لحظية",
                "متوسطة، مرونة عالية",
              ],
              cellsEn: [
                "SD-WAN over mixed",
                "Live application policy",
                "Medium, high flexibility",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: فرعان بمسارين (Packet Tracer Lab)",
          en: "Packet Tracer lab: two branches, two paths",
        },
        paragraphs: {
          ar: [
            "ابنِ مقرًا وفرعين، كل فرع برابطين (أساسي واحتياطي) وتوجيه ديناميكي وسياسة مسار صوت. قس تأخير كل مسار، ثم دهور الأساسي برفع تأخيره أو فقدانه وراقب انتقال الصوت أو الحركة للاحتياطي بحسب سياستك، ثم أعد الجودة وراقب الرجوع المنظم.",
            "وثّق قياسات قبل التدهور وأثناءه وبعده، وناقش فرق انتقال عند سقوط كامل مقابل تدهور جودة جزئي.",
          ],
          en: [
            "Build headquarters and two branches, each branch dual-linked (primary/backup) with dynamic routing and voice path policy. Measure each path's delay, degrade the primary by raising delay or loss, watch voice or traffic move to backup per your policy, then restore quality and watch orderly return.",
            "Document measurements before, during, and after degradation, discussing full-failure versus partial-quality-degradation transition.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "احتياطي بنفس الحفرة (Same-Trench Backup)",
            en: "Same-trench backup",
          },
          body: {
            ar: "رابطان من مزودين مختلفين في مسار حفر واحد يسقطان معًا عند قطع كابل؛ الاستقلال الفيزيائي جزء من العقد والتحقق الميداني.",
            en: "Two links from different providers in one trench fall together at a cable cut; physical independence is part of contract and field verification.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "رابط واحد لفرع حرج (Single-Link Branch)",
          en: "Single-link critical branch",
        },
        body: {
          ar: "فرع بلا احتياطي يعني كل قطع كابل إغلاق عمل كامل حتى إصلاح مزود لا تتحكم بزمنه.",
          en: "A branch without backup means every cable cut closes business until a provider repair you do not control.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "سياسة تطبيق بلا قياس (Policy Without Measurement)",
          en: "Policy without measurement",
        },
        body: {
          ar: "تفضيل رابط بالاسم دون قياس جودة لحظي يبقي الصوت على رابط متدهور يبدو حيًا.",
          en: "Preferring a link by name without live quality measurement keeps voice on a degraded link that looks up.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إنترنت فرع بلا تشفير (Unencrypted Branch Internet)",
          en: "Unencrypted branch internet",
        },
        body: {
          ar: "حركة فروع عبر إنترنت عام بلا أنفاق مشفرة مكشوفة لكل وسيط على الطريق.",
          en: "Branch traffic over public internet without encrypted tunnels is exposed to every intermediary on the path.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم WAN لعشرة فروع (Ten-Branch WAN)",
          en: "Exercise 1: ten-branch WAN design",
        },
        prompt: {
          ar: "عشرة فروع بأحجام مختلفة وصوت وأنظمة ونسخ ليلي وميزانية محدودة. صمّم روابط وسياسات تطبيق واحتياطًا مستقلًا وخطة ترقية.",
          en: "Ten branches of varying sizes with voice, business systems, nightly backup, and limited budget. Design links, application policy, independent backup, and upgrade plan.",
        },
        requirements: {
          ar: [
            "تصنيف فروع بحسب حرجية وسعة",
            "سياسة مسار لكل تطبيق موثقة",
            "استقلال فيزيائي للاحتياطي متحقق منه",
          ],
          en: [
            "Branch classification by criticality and capacity",
            "Documented per-application path policy",
            "Verified physical backup independence",
          ],
        },
        hint: {
          ar: "فروع كبيرة MPLS وإنترنت، وصغيرة إنترنت مزدوج SD-WAN.",
          en: "Large branches MPLS plus internet; small dual-internet SD-WAN.",
        },
        solution: {
          language: "text",
          code: "Large: MPLS primary (ERP/voice) + SD-WAN internet (backup/growth)\nSmall: dual internet SD-WAN, voice to cleanest measured link\nAll: backup provider+trench independent, QoS policy central",
          explanation: {
            ar: "تصميم طبقي بحسب حرجية الفرع لا قالب واحد للجميع.",
            en: "Tiered design by branch criticality, not one template for all.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص صوت فرع متقطع (Choppy Branch Voice)",
          en: "Exercise 2: diagnose choppy branch voice",
        },
        prompt: {
          ar: "صوت فرع متقطع ظهرًا فقط ورابطه الأساسي حي. شخّص بقياس تأخير واهتزاز وفقدان وسياسة مسار، واكتب إصلاحًا.",
          en: "Branch voice choppy only at midday while its primary link is up. Diagnose by delay/jitter/loss measurement and path policy; write a fix.",
        },
        requirements: {
          ar: [
            "قياس جودة بزمن الذروة لا خارجها",
            "فحص سياسة مسار الصوت وقياسها",
            "إصلاح بمسار أنظف أو QoS موثق",
          ],
          en: [
            "Quality measurement at peak, not off-peak",
            "Voice path policy and its measurement check",
            "Fix by cleaner path or documented QoS",
          ],
        },
        hint: {
          ar: "رابط حي لا يعني رابطًا صالحًا للصوت.",
          en: "An up link does not mean a voice-worthy link.",
        },
        solution: {
          language: "text",
          code: "Measure: delay 220ms jitter 80ms loss 4% at noon on primary\nFix: SD-WAN policy voice->cleanest link (jitter<30ms), QoS priority queue\nVerify: call quality + measurements at next noon peak",
          explanation: {
            ar: "قياس ذروة وسياسة تطبيق يحلان تقطعًا لا يراه فحص سقوط.",
            en: "Peak measurement and application policy fix choppiness failure checks miss.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ابدأ بالتطبيقات وحساسيتها ثم ترجمها روابط وسياسات.",
      "MPLS فصل وجودة تعاقدية، وSD-WAN سياسة تطبيق بقياس لحظي.",
      "احتياطي مستقل مزودًا وحفرة شرط استمرار حقيقي.",
      "تدهور جودة جزئي أخطر صمتًا من سقوط كامل واضح.",
    ],
    takeawaysEn: [
      "Start with applications and sensitivities, then translate to links and policy.",
      "MPLS is separation and contractual quality; SD-WAN is application policy by live measurement.",
      "Backup independent in provider and trench is a true continuity condition.",
      "Partial quality degradation is silently more dangerous than clear full failure.",
    ],
    glossary: [
      {
        term: "الوسم (Label)",
        definition: {
          ar: "معرّف قصير يبدّل به MPLS في قلب المزود.",
          en: "Short identifier MPLS switches by in the provider core.",
        },
      },
      {
        term: "التحكم المركزي (Central Control)",
        definition: {
          ar: "وحدة SD-WAN توزع سياسات على أجهزة فروع.",
          en: "SD-WAN controller distributing policy to branch devices.",
        },
      },
      {
        term: "الاهتزاز (Jitter)",
        definition: {
          ar: "تفاوت تأخير الحزم، قاتل الصوت والفيديو.",
          en: "Packet delay variation, killer of voice and video.",
        },
      },
      {
        term: "الاستقلال الفيزيائي (Physical Independence)",
        definition: {
          ar: "اختلاف مسار حفر ومزود بين أساسي واحتياطي.",
          en: "Different trench path and provider between primary and backup.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! WAN: applications first, dual independent links, measured quality policy\n! voice to cleanest link; verify at peak, not off-peak",
    quiz: [
      {
        questionAr: "فرع صوت متقطع ظهرًا ورابطه حي. الفحص الأهم؟",
        questionEn:
          "Branch voice choppy at midday, link up. Most important check?",
        optionsAr: [
          "قياس تأخير واهتزاز وفقدان بزمن الذروة",
          "لون كابل",
          "عدد VLANs",
          "حالة واجهة",
        ],
        optionsEn: [
          "Delay/jitter/loss measurement at peak",
          "Cable color",
          "VLAN count",
          "Interface state",
        ],
        answer: 0,
        explanationAr: "جودة جزئية متدهورة لا تظهر بفحص سقوط.",
        explanationEn:
          "Partial quality degradation does not show in failure checks.",
      },
      {
        questionAr: "MPLS VPN يفصل عملاء المزود أساسًا بـ:",
        questionEn: "MPLS VPN separates provider customers mainly by:",
        optionsAr: [
          "VLAN ضيوف",
          "جداول VRF ووسوم عند الحواف",
          "NAT فقط",
          "كلمات مرور",
        ],
        optionsEn: [
          "Guest VLAN",
          "VRF tables and edge labels",
          "NAT only",
          "Passwords",
        ],
        answer: 1,
        explanationAr: "VRF لكل عميل ووسوم تنقل مساراته منفصلة.",
        explanationEn:
          "A VRF per customer and labels carrying its routes separately.",
      },
      {
        questionAr: "احتياطي رابط فرع موثوق يشترط:",
        questionEn: "A trustworthy branch backup link requires:",
        optionsAr: [
          "عقد أقصر",
          "نفس مزود وحفرة",
          "استقلال مزود ومسار فيزيائي عن الأساسي",
          "سرعة أعلى دائمًا",
        ],
        optionsEn: [
          "Shorter contract",
          "Same provider and trench",
          "Provider and physical-path independence from primary",
          "Always higher speed",
        ],
        answer: 2,
        explanationAr: "قطع واحد لا يجب أن يسقط الأساسي والاحتياطي معًا.",
        explanationEn: "One cut must not drop primary and backup together.",
      },
      {
        questionAr: "SD-WAN يختار مسار تطبيق بناءً على:",
        questionEn: "SD-WAN chooses an application path based on:",
        optionsAr: [
          "أقصر كابل",
          "ترتيب أبجدي",
          "اسم رابط فقط",
          "جودة مقاسة لحظيًا وسياسة تطبيق",
        ],
        optionsEn: [
          "Shortest cable",
          "Alphabetical order",
          "Link name only",
          "Live measured quality and application policy",
        ],
        answer: 3,
        explanationAr: "قياس مستمر وسياسة مركزية جوهر SD-WAN.",
        explanationEn:
          "Continuous measurement and central policy are SD-WAN's essence.",
      },
    ],
  },
  {
    slug: "ccnp-gre-ipsec-dmvpn",
    titleAr:
      "أنفاق مشفرة (GRE over IPsec) وDMVPN: فروع آمنة عبر إنترنت بلا شبكة كاملة يدوية",
    titleEn:
      "GRE over IPsec and DMVPN: secure branches over internet without manual full mesh",
    summaryAr:
      "نفق GRE يحمل بروتوكولات توجيه وبثًا متعددًا لكنه لا يشفر، وIPsec يشفر لكنه لا يحمل كل شيء بسهولة؛ دمجهما حل كلاسيكي. ندرس IKE ومراحل التفاوض وESP، وDMVPN بمركز وفروع وبروتوكول NHRP وأنفاق فرع-لفرع عند الطلب، ومفاتيح وشهادات، مع مختبر Packet Tracer يبني مركزًا وفرعين بنفق مشفر ويتحقق من التشفير والمسارات.",
    summaryEn:
      "A GRE tunnel carries routing protocols and multicast but does not encrypt; IPsec encrypts but does not carry everything easily; combining them is the classic solution. We study IKE negotiation phases and ESP, DMVPN hub-and-spoke with NHRP and on-demand spoke-to-spoke tunnels, keys and certificates, with a Packet Tracer lab building a hub and two spokes with encrypted tunnels verifying encryption and routes.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc4301",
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
      "شرح فرق GRE وIPsec ولماذا يدمجان لحركة فروع موجهة مشفرة.",
      "شرح IKE مرحلتين وESP وتشفير ومصادقة وسلامة.",
      "بناء DMVPN مركز وفروع بـNHRP وأنفاق عند الطلب.",
      "اختيار مفاتيح مشتركة أو شهادات بحسب حجم ونطاق ثقة.",
      "بناء نفق مشفر في Packet Tracer وإثبات تشفير ومسارات ديناميكية.",
    ],
    objectivesEn: [
      "Explain GRE vs IPsec and why they combine for routed encrypted branch traffic.",
      "Explain IKE two phases and ESP encryption, authentication, integrity.",
      "Build DMVPN hub-and-spoke with NHRP and on-demand tunnels.",
      "Choose pre-shared keys or certificates by scale and trust scope.",
      "Build an encrypted tunnel in Packet Tracer proving encryption and dynamic routes.",
    ],
    explanationAr: [
      "نفق GRE يغلف حزمًا داخل حزم فيصنع واجهة افتراضية تحمل بروتوكولات توجيه وبثًا متعددًا وحركة غير IP، لكنه نص صريح يقرأه كل وسيط. IPsec يشفر ويصادق ببروتوكول ESP ويتفاوض بمفاتيح عبر IKE، لكن وضعه النقلي أو النفقـي التقليدي لا يحمل بروتوكولات توجيه ديناميكية بمرونة واجهة. الدمج GRE over IPsec يعطي واجهة موجهة مشفرة: توجيه ديناميكي داخل نفق آمن عبر إنترنت رخيص.",
      "عشرات فروع بشبكة أنفاق كاملة يدوية كابوس تهيئة: كل فرع جديد يلمس الجميع. DMVPN يحلها بمركز (Hub) وفروع (Spokes) تسجل عناوينها ببروتوكول NHRP عند المركز، وأنفاق فرع-لفرع تُبنى عند الطلب عند حاجة حركة مباشرة ثم تنتهي، وبروتوكول توجيه واحد فوق واجهة نفق متعددة النقاط (mGRE). إضافة فرع تهيئة فرع ومركز فقط.",
      "هوية النفق بمفتاح مشترك (Pre-Shared Key) بسيطة لعدد صغير وخطرة إن تسربت لتشمل الجميع، وشهادات رقمية قابلة للإلغاء والتوسع لمئات فروع ببنية PKI. خوارزميات حديثة قوية وسرية أمامية (Perfect Forward Secrecy) بمجموعات Diffie-Hellman قوية، وسياسات IKE متطابقة الطرفين شرط قيام نفق أصلًا.",
    ],
    explanationEn: [
      "A GRE tunnel encapsulates packets in packets creating a virtual interface carrying routing protocols, multicast, and non-IP traffic, but plaintext every intermediary reads. IPsec encrypts and authenticates with ESP and negotiates keys via IKE, but its traditional transport/tunnel modes do not carry dynamic routing protocols with interface flexibility. GRE over IPsec gives an encrypted routed interface: dynamic routing inside a secure tunnel over cheap internet.",
      "Dozens of branches with manual full-mesh tunnels are a configuration nightmare: each new branch touches everyone. DMVPN solves it with a hub and spokes registering addresses via NHRP at the hub, spoke-to-spoke tunnels built on demand when direct traffic needs them then expiring, and one routing protocol over a multipoint GRE interface. Adding a branch configures branch and hub only.",
      "Tunnel identity by pre-shared key is simple for few sites and dangerous if leaked to cover everyone; digital certificates are revocable and scalable to hundreds of branches with PKI. Modern strong algorithms and perfect forward secrecy with strong Diffie-Hellman groups, and matching IKE policies on both ends as a precondition for any tunnel.",
    ],
    sections: [
      {
        title: {
          ar: "تفاوض نفق بلا مفاجآت (Tunnel Negotiation)",
          en: "Tunnel negotiation without surprises",
        },
        paragraphs: {
          ar: [
            "IKE مرحلة أولى تبني قناة إدارة آمنة بهوية وخوارزميات متفق عليها، ومرحلة ثانية تبني جمعيات أمن (Security Associations) لحركة البيانات بمفاتيح دورية التجديد. عدم تطابق سياسة أو مفتاح أو شبكات مثيرة (Interesting Traffic) يعني نفقًا لا يقوم أو حركة تسلك صريحة دون تشفير إن غاب ترشيح صارم.",
            "التحقق بثلاث طبقات: جمعيات IKE وIPsec قائمة، وعدادات تشفير وفك تتزايد، ومسارات ديناميكية عبر واجهة النفق وping مشفر فعليًا. نفق قائم بلا عدادات حركة وهم أمن.",
          ],
          en: [
            "IKE phase one builds a secure management channel with agreed identity and algorithms; phase two builds security associations for data traffic with periodically renewed keys. Mismatched policy, key, or interesting traffic means a tunnel that never rises, or traffic flowing plaintext without strict filtering.",
            "Verify in three layers: IKE/IPsec associations up, encrypt/decrypt counters increasing, dynamic routes over the tunnel interface and actually encrypted ping. An up tunnel with no traffic counters is security illusion.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "crypto ikev2 proposal STRONG\n encryption aes-cbc-256\n integrity sha256\n group 19\ncrypto ipsec transform-set TS esp-aes 256 esp-sha256-hmac\n mode transport\ninterface Tunnel0\n ip address 10.255.0.2 255.255.255.0\n tunnel source GigabitEthernet0/0\n tunnel destination 203.0.113.1\n tunnel protection ipsec profile DMVPN-PROFILE\n! Verify\nshow crypto ikev2 sa\nshow crypto ipsec sa",
          explanation: {
            ar: "اقتراح قوي وحماية واجهة نفق وتحقق بجمعيات وعدادات.",
            en: "Strong proposal, tunnel interface protection, association/counter verification.",
          },
          expectedOutput:
            "Interface: Tunnel0\n  Crypto map tag: not set, local addr: 198.51.100.2\n  #pkts encaps: 1240, #pkts encrypt: 1240, #pkts digest: 1240",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: مركز وفرعان (Packet Tracer Lab)",
          en: "Packet Tracer lab: hub and two spokes",
        },
        paragraphs: {
          ar: [
            "ابنِ مركزًا وفرعين عبر إنترنت محاكى بأنفاق GRE محمية IPsec وتوجيه ديناميكي عبرها. تحقق من جيرة توجيه وping بين فروع عبر المركز وعدادات تشفير، ثم أضف فرعًا ثالثًا بتهيئة فرع ومركز فقط ووثّق سهولة التوسع مقارنة بشبكة كاملة يدوية.",
            "جرّب كسر مفتاح مشترك في فرع وراقب سقوط نفقـه وحده وبقاء الآخر، ثم أصلح ووثّق رسائل IKE التشخيصية.",
          ],
          en: [
            "Build a hub and two spokes over simulated internet with IPsec-protected GRE tunnels and dynamic routing across them. Verify routing adjacency, branch-to-branch ping via hub, and encryption counters, then add a third branch configuring branch and hub only, documenting scaling ease versus manual full mesh.",
            "Break a pre-shared key on one spoke, watch only its tunnel fall while the other survives, then fix and document IKE diagnostic messages.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "نفق بلا عدادات وهم (Counters Prove Encryption)",
            en: "Counters prove encryption",
          },
          body: {
            ar: "حالة نفق قائم لا تثبت أن حركة الإنتاج تمر مشفرة؛ عدادات تشفير متزايدة مع ping إنتاجي هي الإثبات.",
            en: "An up tunnel state does not prove production traffic passes encrypted; increasing encryption counters with production ping are the proof.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "GRE وحده عبر إنترنت (GRE Alone)",
          en: "GRE alone over internet",
        },
        body: {
          ar: "نفق GRE بلا IPsec نص صريح يقرأه كل وسيط، واجهة موجهة مكشوفة لا حل أمني.",
          en: "GRE without IPsec is plaintext every intermediary reads: an exposed routed interface, not a security solution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مفتاح مشترك واحد للجميع (One Key for All)",
          en: "One shared key for all",
        },
        body: {
          ar: "تسرب مفتاح فرع واحد يفتح هوية كل الفروع؛ مفاتيح فردية أو شهادات قابلة للإلغاء.",
          en: "One branch key leaking opens every branch's identity; individual keys or revocable certificates.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خوارزميات ضعيفة قديمة (Weak Algorithms)",
          en: "Weak legacy algorithms",
        },
        body: {
          ar: "DES وMD5 ومجموعات DH صغيرة كسرها عملي اليوم؛ AES وSHA-256 ومجموعات قوية حد أدنى.",
          en: "DES, MD5, and small DH groups are practically breakable today; AES, SHA-256, and strong groups are the minimum.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم DMVPN لثلاثين فرعًا (Thirty-Branch DMVPN)",
          en: "Exercise 1: DMVPN for thirty branches",
        },
        prompt: {
          ar: "ثلاثون فرعًا ومركزان احتياطيان وحركة فرع-لفرع أحيانًا. صمّم DMVPN بهوية وشهادات وتوجيه وسياسة أنفاق عند الطلب.",
          en: "Thirty branches, dual hubs, occasional branch-to-branch traffic. Design DMVPN identity, certificates, routing, and on-demand tunnel policy.",
        },
        requirements: {
          ar: [
            "مركزان وتسجيل NHRP وتوجيه فوق mGRE",
            "شهادات وإلغاء بدل مفتاح شامل",
            "خطة إضافة فرع جديد بخطوات محدودة",
          ],
          en: [
            "Dual hubs, NHRP registration, routing over mGRE",
            "Certificates and revocation instead of one key",
            "New-branch addition in limited steps",
          ],
        },
        hint: {
          ar: "فرع جديد يهيأ نفسه ويسجل عند مركزين فقط.",
          en: "A new branch configures itself and registers at two hubs only.",
        },
        solution: {
          language: "text",
          code: "Dual hub DMVPN, mGRE + NHRP, EIGRP/OSPF over tunnel\nCertificates per branch (revocable), AES-256/SHA-256/PFS\nSpoke-to-spoke on demand, hub fallback always available",
          explanation: {
            ar: "توسع خطي بلا لمس فروع قائمة.",
            en: "Linear scaling without touching existing branches.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص نفق لا يقوم (Tunnel Down)",
          en: "Exercise 2: diagnose tunnel not rising",
        },
        prompt: {
          ar: "نفق فرع لا يقوم بعد تغيير مزود إنترنت. شخّص: وصول، سياسة IKE، مفتاح/شهادة، شبكات مثيرة، NAT-T.",
          en: "A branch tunnel will not rise after an internet provider change. Diagnose: reachability, IKE policy, key/certificate, interesting traffic, NAT-T.",
        },
        requirements: {
          ar: [
            "فحص مرحلتي IKE بترتيب",
            "أثر NAT جديد على UDP 500/4500",
            "إصلاح وإثبات بعدادات تشفير",
          ],
          en: [
            "Check IKE phases in order",
            "New NAT effect on UDP 500/4500",
            "Fix proven by encryption counters",
          ],
        },
        hint: {
          ar: "مزود جديد قد يعني NAT جديدًا يحتاج عبور NAT-T.",
          en: "A new provider may mean new NAT needing NAT-T traversal.",
        },
        solution: {
          language: "ios",
          code: "show crypto ikev2 sa\nshow crypto ipsec sa\nshow logging | include IKE|IPSEC\n! Align proposal/key, allow UDP 500/4500 + ESP, verify counters increase",
          explanation: {
            ar: "تشخيص بمراحل التفاوض يحدد موضع الكسر بدقة.",
            en: "Diagnosis by negotiation phases pinpoints the break.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GRE واجهة موجهة وIPsec تشفير، ودمجهما حل فروع كلاسيكي.",
      "DMVPN مركز وفروع وNHRP وأنفاق عند الطلب لتوسع خطي.",
      "شهادات قابلة للإلغاء تتوسع بأمان أكثر من مفتاح شامل.",
      "عدادات تشفير متزايدة إثبات، وحالة نفق وحدها وهم.",
    ],
    takeawaysEn: [
      "GRE is a routed interface, IPsec is encryption; combined they are the classic branch solution.",
      "DMVPN hub/spoke, NHRP, and on-demand tunnels scale linearly.",
      "Revocable certificates scale more safely than one shared key.",
      "Increasing encryption counters are proof; tunnel state alone is illusion.",
    ],
    glossary: [
      {
        term: "نفق GRE (GRE Tunnel)",
        definition: {
          ar: "واجهة افتراضية تغلف حزمًا داخل حزم بلا تشفير.",
          en: "Virtual interface encapsulating packets in packets without encryption.",
        },
      },
      {
        term: "جمعية أمن (Security Association)",
        definition: {
          ar: "اتفاق مفاتيح وخوارزميات لحركة محمية باتجاه واحد.",
          en: "Key/algorithm agreement for protected traffic in one direction.",
        },
      },
      {
        term: "تسجيل NHRP (NHRP Registration)",
        definition: {
          ar: "إعلان فرع عنوانه الحقيقي عند مركز DMVPN.",
          en: "A spoke announcing its real address at the DMVPN hub.",
        },
      },
      {
        term: "سرية أمامية (Perfect Forward Secrecy)",
        definition: {
          ar: "مفاتيح جلسة لا يكشفها تسرب مفتاح طويل الأجل لاحقًا.",
          en: "Session keys not exposed by later long-term key leakage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! GRE over IPsec / DMVPN: routed + encrypted, hub-spoke, NHRP\n! prove encryption by counters, not tunnel state alone",
    quiz: [
      {
        questionAr: "لماذا يدمج GRE مع IPsec لحركة فروع؟",
        questionEn: "Why combine GRE with IPsec for branch traffic?",
        optionsAr: [
          "GRE واجهة تحمل توجيهًا وIPsec يشفرها",
          "كلاهما يشفر",
          "لإلغاء IKE",
          "GRE يشفر وIPsec يوجه",
        ],
        optionsEn: [
          "GRE interface carries routing, IPsec encrypts it",
          "Both encrypt",
          "To eliminate IKE",
          "GRE encrypts, IPsec routes",
        ],
        answer: 0,
        explanationAr: "كل بروتوكول يكمل نقص الآخر.",
        explanationEn: "Each protocol completes the other's gap.",
      },
      {
        questionAr: "DMVPN يضيف فرعًا جديدًا بتهيئة:",
        questionEn: "DMVPN adds a new branch by configuring:",
        optionsAr: [
          "كل الفروع",
          "الفرع الجديد والمركز فقط",
          "المزود",
          "DNS فقط",
        ],
        optionsEn: [
          "All branches",
          "New branch and hub only",
          "The provider",
          "DNS only",
        ],
        answer: 1,
        explanationAr: "تسجيل NHRP يلغي شبكة أنفاق يدوية كاملة.",
        explanationEn: "NHRP registration eliminates manual full-mesh tunnels.",
      },
      {
        questionAr: "نفق قائم وعدادات تشفير صفر رغم ping ناجح. الاستنتاج؟",
        questionEn:
          "Tunnel up, encryption counters zero despite successful ping. Conclusion?",
        optionsAr: [
          "IKE أسرع",
          "تشفير مثالي",
          "حركة تسلك صريحة خارج النفق غالبًا",
          "عدادات معطلة دائمًا",
        ],
        optionsEn: [
          "IKE faster",
          "Perfect encryption",
          "Traffic likely flows plaintext outside the tunnel",
          "Counters always broken",
        ],
        answer: 2,
        explanationAr: "إثبات التشفير عدادات متزايدة مع حركة إنتاج.",
        explanationEn:
          "Encryption proof is increasing counters with production traffic.",
      },
      {
        questionAr: "مفتاح مشترك واحد لثلاثين فرعًا خطره:",
        questionEn: "One pre-shared key for thirty branches risks:",
        optionsAr: [
          "نفاد عناوين",
          "حلقات STP",
          "بطء تفاوض",
          "تسرب فرع يفتح هوية الجميع",
        ],
        optionsEn: [
          "Address exhaustion",
          "STP loops",
          "Slow negotiation",
          "One branch leak opens everyone's identity",
        ],
        answer: 3,
        explanationAr: "شهادات فردية قابلة للإلغاء تحد أثر التسرب.",
        explanationEn: "Individual revocable certificates bound leak impact.",
      },
    ],
  },
  {
    slug: "ccnp-nat-acl-firewall-zones",
    titleAr:
      "ترجمة عناوين وقوائم تحكم وجدار مناطق (NAT, ACL, Zone Firewall): حافة مؤسسة محصنة",
    titleEn: "NAT, ACLs, and zone firewall: a hardened enterprise edge",
    summaryAr:
      "حافة المؤسسة بوابة عالمين: ندرس NAT بأنواعه وPAT وحدوده مع تطبيقات، وقوائم تحكم ACL بترتيبها ومواضعها وترشيح مضاد للانتحال، وجدار ناري مناطقي (Zone-Based Firewall) بسياسات بين مناطق موثوقة وغير موثوقة وفحص حالة، مع مختبر Packet Tracer يبني حافة بترجمة وسياسات ويختبر منعًا وسماحًا موثقين.",
    summaryEn:
      "The enterprise edge gates two worlds: NAT types and PAT with application limits, ACLs with order, placement, and anti-spoofing filtering, and zone-based firewall with policies between trusted/untrusted zones and stateful inspection, with a Packet Tracer lab building an edge with translation and policies testing documented deny and allow.",
    duration: "95 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc3022",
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
      "تطبيق PAT لخروج مستخدمين وNAT ثابت لخوادم منشورة بوعي بمخاطر نشر.",
      "بناء ACL مرتبة بموضع صحيح وترشيح مضاد لانتحال عناوين.",
      "تصميم جدار مناطقي بسياسات بين مناطق وفحص حالة للعودة.",
      "التمييز بين ترشيح عديم حالة وفحص حالة وموضع كل منهما.",
      "بناء حافة محصنة في Packet Tracer واختبار سماح ومنع موثقين.",
    ],
    objectivesEn: [
      "Apply PAT for user egress and static NAT for published servers aware of exposure risks.",
      "Build ordered ACLs with correct placement and anti-spoofing filtering.",
      "Design zone firewall policies between zones with stateful return inspection.",
      "Distinguish stateless filtering from stateful inspection and each one's place.",
      "Build a hardened edge in Packet Tracer testing documented allow and deny.",
    ],
    explanationAr: [
      "ترجمة العناوين NAT تخفي عناوين داخلية خلف عامة: PAT يشارك عنوانًا عامًا واحدًا بمنافذ لآلاف مستخدمين صادرين، وNAT ثابت ينشر خادمًا داخليًا بعنوان عام ثابت — نشر يعني سطح هجوم يجب أن يحميه جدار وتصحيح ومراقبة. NAT ليس جدارًا: يمنع واردًا غير مطلوب عرضًا لكنه لا يفحص محتوى ولا يقرر سياسة تطبيق.",
      "قوائم التحكم ACL قواعد مرتبة أول تطابق يحسم: اسمح محددًا قبل امنع عامًا، وضعها قريبًا من مصدر الحركة الممنوعة توفيرًا لروابط، وترشيح مضاد للانتحال (Anti-Spoofing) يرفض حزمًا واردة من إنترنت بعناوين مصدر داخلية أو خاصة، وحركة صادرة بعناوين ليست لنا. قائمة بلا سجل وعدادات عمياء عند التشخيص والتدقيق.",
      "جدار ناري مناطقي يقسم الواجهات مناطق ثقة (داخل/خارج/DMZ) وسياسات بينها بفحص حالة (Stateful Inspection): خروج مسموح يفتح عودة جلسته تلقائيًا، ووارد غير مطلوب يُرفض، وخوادم منشورة في DMZ معزولة عن داخل حتى لو اخترقت. مناطق وسياسات أوضح من قوائم واجهات متناثرة وأقرب لتفكير الأمن الحديث.",
    ],
    explanationEn: [
      "NAT hides internal addresses behind public ones: PAT shares one public address by ports for thousands of outbound users; static NAT publishes an internal server at a fixed public address—publishing means attack surface a firewall, patching, and monitoring must protect. NAT is not a firewall: it incidentally blocks unsolicited inbound but inspects no content and decides no application policy.",
      "ACLs are ordered rules, first match decides: specific allow before general deny, placed close to denied traffic's source to save links, and anti-spoofing filtering rejects internet-inbound packets with internal/private source addresses and outbound packets with addresses not ours. A list without logging and counters is blind during diagnosis and audit.",
      "A zone-based firewall divides interfaces into trust zones (inside/outside/DMZ) with policies between them and stateful inspection: allowed outbound automatically opens its session's return, unsolicited inbound is denied, and published servers sit in a DMZ isolated from inside even if compromised. Zones and policies are clearer than scattered interface lists and closer to modern security thinking.",
    ],
    sections: [
      {
        title: {
          ar: "حافة بمناطق وسياسات (Zoned Edge)",
          en: "A zoned edge with policies",
        },
        paragraphs: {
          ar: [
            "داخل يخرج لإنترنت بتطبيقات معتمدة وعودة حالة فقط، وخارج يصل DMZ بخدمات منشورة محددة فقط، وDMZ لا يبدأ اتصالًا لداخل إلا خدمة موثقة ضيقة، وإدارة أجهزة من شبكة إدارة فقط. كل سياسة بوصف ومالك وتاريخ مراجعة، وقاعدة منع أخيرة مسجلة.",
            "ترجمة PAT لخروج داخل، وثابت أو إعادة توجيه منفذ لخدمة DMZ، وترشيح انتحال على واجهة خارج قبل أي سياسة. اختبر سماحًا ومنعًا لكل سياسة وسجل عداداتها.",
          ],
          en: [
            "Inside exits to internet with approved applications and stateful return only; outside reaches DMZ published services only; DMZ never initiates inside except a narrow documented service; device management from management network only. Every policy with description, owner, review date, and a logged final deny.",
            "PAT for inside egress, static or port-forward for DMZ service, anti-spoofing filtering on the outside interface before any policy. Test allow and deny per policy and record counters.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "ip access-list extended ANTI-SPOOF-IN\n deny ip 10.0.0.0 0.255.255.255 any log\n deny ip 192.168.0.0 0.0.255.255 any log\n permit ip any any\ninterface GigabitEthernet0/0\n ip access-group ANTI-SPOOF-IN in\n ip nat outside\ninterface GigabitEthernet0/1\n ip nat inside\nip nat inside source list INSIDE-NETS interface Gi0/0 overload\n! Verify\nshow ip nat translations\nshow access-lists",
          explanation: {
            ar: "ترشيح انتحال وPAT وتحقق بترجمات وعدادات قوائم.",
            en: "Anti-spoofing, PAT, translation and ACL counter verification.",
          },
          expectedOutput:
            "Pro Inside global      Inside local       Outside local      Outside global\ntcp 203.0.113.1:52341  10.10.10.50:52341  198.51.100.10:443 198.51.100.10:443",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: حافة محصنة (Packet Tracer Lab)",
          en: "Packet Tracer lab: hardened edge",
        },
        paragraphs: {
          ar: [
            "ابنِ داخلًا وDMZ بخادم ويب وخارجًا بمستخدم إنترنت وموجّه حافة بترجمة وسياسات مناطق أو ACLs. اختبر: داخل يتصفح خارجًا وعودته، خارج يصل ويب DMZ فقط، خارج يعجز عن داخل، DMZ يعجز عن بدء اتصال داخل، وحزمة منتحلة المصدر تُرفض وتُسجل.",
            "وثّق جدول اختبارات سماح/منع مقابل متوقع وعدادات قوائم وترجمات لكل حالة.",
          ],
          en: [
            "Build inside, DMZ with web server, outside with internet user, and an edge router with translation and zone/ACL policies. Test: inside browses outside with return, outside reaches DMZ web only, outside cannot reach inside, DMZ cannot initiate inside, and a spoofed-source packet is denied and logged.",
            "Document an allow/deny test table versus expected, with ACL counters and translations per case.",
          ],
        },
        table: {
          title: { ar: "مناطق ثقة (Trust Zones)", en: "Trust zones" },
          headers: {
            ar: [
              "المنطقة (Zone)",
              "الثقة (Trust)",
              "سياسة افتراضية (Default Policy)",
            ],
            en: ["Zone", "Trust", "Default policy"],
          },
          rows: [
            {
              cellsAr: ["داخل Inside", "عالية", "خروج معتمد وعودة حالة"],
              cellsEn: ["Inside", "High", "Approved egress, stateful return"],
            },
            {
              cellsAr: ["DMZ", "متوسطة منشورة", "خدمات محددة واردًا فقط"],
              cellsEn: [
                "DMZ",
                "Medium published",
                "Specific services inbound only",
              ],
            },
            {
              cellsAr: ["خارج Outside", "منعدمة", "منع إلا منشور DMZ"],
              cellsEn: ["Outside", "None", "Deny except DMZ published"],
            },
            {
              cellsAr: [
                "إدارة Management",
                "مقيدة بفريق شبكة",
                "أجهزة شبكة فقط",
              ],
              cellsEn: [
                "Management",
                "Network-team restricted",
                "Network devices only",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "NAT يظن جدارًا (NAT as Firewall)", en: "NAT as firewall" },
        body: {
          ar: "ترجمة بلا سياسة فحص تترك تطبيقات صادرة خطرة وخدمات منشورة مكشوفة بلا حماية حقيقية.",
          en: "Translation without inspection policy leaves dangerous outbound applications and published services truly unprotected.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قائمة بترتيب خاطئ (Wrong ACL Order)",
          en: "Wrong ACL order",
        },
        body: {
          ar: "منع عام قبل سماح محدد يلغي السماح صامتًا لأن أول تطابق يحسم دائمًا.",
          en: "General deny before specific allow silently cancels the allow because first match always decides.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خادم منشور داخل الشبكة (Published Inside)",
          en: "Published server inside",
        },
        body: {
          ar: "خادم ويب عام داخل شبكة الإنتاج اختراقه جسر مباشر لأقسام الشركة كلها؛ مكانه DMZ.",
          en: "A public web server inside production is a direct bridge to all departments when compromised; its place is the DMZ.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم حافة شركة (Company Edge)",
          en: "Exercise 1: company edge design",
        },
        prompt: {
          ar: "صمّم حافة: مستخدمون يخرجون، ويب وبريد منشوران، VPN موظفين، إدارة مقيدة، ضيوف إنترنت فقط. مناطق وترجمة وسياسات واختبارات.",
          en: "Design an edge: users egress, web and mail published, employee VPN, restricted management, guests internet-only. Zones, translation, policies, and tests.",
        },
        requirements: {
          ar: [
            "خريطة مناطق وسياسات بينها",
            "ترجمة خروج ونشر بحدود ضيقة",
            "اختبارات سماح/منع لكل سياسة",
          ],
          en: [
            "Zone map and inter-zone policies",
            "Egress/publishing translation with narrow limits",
            "Allow/deny tests per policy",
          ],
        },
        hint: {
          ar: "منشور في DMZ وإدارة من شبكة إدارة فقط.",
          en: "Published in DMZ; management from management network only.",
        },
        solution: {
          language: "text",
          code: "Inside->Outside approved apps + stateful return (PAT)\nOutside->DMZ 443/25 only (static NAT), DMZ->Inside denied\nGuests->Internet only (separate VRF/zone), Mgmt->devices only",
          explanation: {
            ar: "مناطق واضحة وسياسات ضيقة قابلة لاختبار سماح ومنع.",
            en: "Clear zones and narrow policies testable by allow and deny.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص خدمة منشورة لا تصل (Published Service Down)",
          en: "Exercise 2: diagnose published service unreachable",
        },
        prompt: {
          ar: "موقع DMZ لا يصل من إنترنت بعد تغيير حافة. شخّص: ترجمة ثابتة، سياسة منطقة، ترشيح انتحال، عودة خادم.",
          en: "A DMZ site unreachable from internet after edge change. Diagnose: static translation, zone policy, anti-spoofing, server return path.",
        },
        requirements: {
          ar: [
            "فحص ترجمات وعدادات قوائم بترتيب",
            "تمييز منع سياسة من غياب ترجمة",
            "إصلاح ضيق وإثبات خارجي",
          ],
          en: [
            "Check translations and ACL counters in order",
            "Distinguish policy deny from missing translation",
            "Narrow fix proven externally",
          ],
        },
        hint: {
          ar: "عداد قائمة يتحرك يعني منعًا، وصفر يعني لا وصول أصلًا.",
          en: "A moving ACL counter means denial; zero means no arrival at all.",
        },
        solution: {
          language: "ios",
          code: "show ip nat translations\nshow access-lists\nshow zone-pair security\n! Fix narrowest rule, retest from outside, watch counters",
          explanation: {
            ar: "عدادات وترجمات تحدد طبقة الكسر قبل تغيير قواعد.",
            en: "Counters and translations locate the break layer before rule changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "NAT ترجمة لا جدار، وPAT خروج وثابت نشر بمخاطره.",
      "ACL أول تطابق يحسم وموضعها وترشيح انتحالها قرارات أمن.",
      "مناطق ثقة وفحص حالة وDMZ معزولة تصميم حافة حديث.",
      "اختبر سماحًا ومنعًا لكل سياسة بعدادات موثقة.",
    ],
    takeawaysEn: [
      "NAT is translation, not a firewall; PAT egress, static publishing with its risks.",
      "ACL first match decides; placement and anti-spoofing are security decisions.",
      "Trust zones, stateful inspection, and isolated DMZ are modern edge design.",
      "Test allow and deny per policy with documented counters.",
    ],
    glossary: [
      {
        term: "مشاركة منافذ (PAT)",
        definition: {
          ar: "عنوان عام واحد بمنافذ لآلاف مستخدمين صادرين.",
          en: "One public address by ports for thousands of outbound users.",
        },
      },
      {
        term: "فحص حالة (Stateful Inspection)",
        definition: {
          ar: "فتح عودة جلسة مسموحة تلقائيًا ورفض غير مطلوب.",
          en: "Automatically opening allowed session return, denying unsolicited.",
        },
      },
      {
        term: "منطقة منزوعة (DMZ)",
        definition: {
          ar: "شبكة خوادم منشورة معزولة عن داخل وخارج بسياسات.",
          en: "Published-server network isolated from inside/outside by policy.",
        },
      },
      {
        term: "ترشيح انتحال (Anti-Spoofing)",
        definition: {
          ar: "رفض حزم بمصادر مستحيلة على واجهة وصولها.",
          en: "Rejecting packets with impossible sources on their arrival interface.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! Edge: zones + stateful policy + PAT/static NAT + anti-spoofing\n! test allow AND deny per policy with counters",
    quiz: [
      {
        questionAr: "خادم ويب عام مكانه الصحيح؟",
        questionEn: "A public web server's correct place?",
        optionsAr: [
          "DMZ معزولة بسياسات ضيقة",
          "شبكة ضيوف",
          "شبكة إدارة",
          "داخل الإنتاج",
        ],
        optionsEn: [
          "Isolated DMZ with narrow policies",
          "Guest network",
          "Management network",
          "Inside production",
        ],
        answer: 0,
        explanationAr: "اختراق منشور لا يجب أن يكون جسرًا لداخل.",
        explanationEn: "A compromised published server must not bridge inside.",
      },
      {
        questionAr: "قاعدة منع عامة قبل سماح محدد في ACL نتيجتها؟",
        questionEn: "General deny before specific allow in an ACL results in:",
        optionsAr: [
          "السماح يعمل لاحقًا",
          "المنع يحسم أولًا فيلغي السماح",
          "توازن تلقائي",
          "تسجيل فقط",
        ],
        optionsEn: [
          "Allow works later",
          "Deny decides first, canceling allow",
          "Automatic balance",
          "Logging only",
        ],
        answer: 1,
        explanationAr: "أول تطابق يحسم دائمًا في ACL.",
        explanationEn: "First match always decides in an ACL.",
      },
      {
        questionAr: "حزمة واردة من إنترنت بمصدر 10.10.10.5 يجب أن:",
        questionEn: "An internet-inbound packet sourced 10.10.10.5 must be:",
        optionsAr: ["تخزن", "تترجم", "ترفض بترشيح انتحال وتسجل", "توجه لداخل"],
        optionsEn: [
          "Stored",
          "Translated",
          "Denied by anti-spoofing and logged",
          "Routed inside",
        ],
        answer: 2,
        explanationAr: "مصدر داخلي من خارج مستحيل شرعيًا.",
        explanationEn:
          "An internal source from outside is legitimately impossible.",
      },
      {
        questionAr: "فحص حالة يميز جدار مناطق عن ACL عديمة حالة بـ:",
        questionEn:
          "Stateful inspection distinguishes zone firewall from stateless ACL by:",
        optionsAr: [
          "تشفير",
          "ترجمة",
          "سرعة كابل",
          "فتح عودة جلسة مسموحة ورفض غير مطلوب تلقائيًا",
        ],
        optionsEn: [
          "Encryption",
          "Translation",
          "Cable speed",
          "Opening allowed session return and denying unsolicited automatically",
        ],
        answer: 3,
        explanationAr: "ذاكرة جلسات تصنع سياسة اتجاهية ذكية.",
        explanationEn: "Session memory makes intelligent directional policy.",
      },
    ],
  },
  {
    slug: "ccnp-aaa-management-security",
    titleAr: "مصادقة وتفويض ومحاسبة (AAA) وأمن إدارة الأجهزة: من دخل وماذا فعل",
    titleEn:
      "AAA and device management security: who entered and what they did",
    summaryAr:
      "أجهزة شبكة بكلمة مرور مشتركة واحدة كارثة تدقيق وأمن. ندرس AAA بمكوناته الثلاثة، وRADIUS وTACACS+ وفرقهما، ومستويات امتياز وأوامر مصرحة، وإدارة آمنة SSH وHTTPS وSNMPv3، وسجلات وتدقيق تغييرات، مع مختبر Packet Tracer يصادق مهندسين بأدوار مختلفة ويرفض أوامر خارج صلاحية.",
    summaryEn:
      "Network devices with one shared password are an audit and security disaster. We study AAA's three components, RADIUS vs TACACS+, privilege levels and authorized commands, secure management via SSH, HTTPS, and SNMPv3, and change logging/auditing, with a Packet Tracer lab authenticating engineers with different roles and rejecting out-of-scope commands.",
    duration: "85 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8907",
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
      "شرح مصادقة وتفويض ومحاسبة وأسئلة كل مكون.",
      "التمييز بين RADIUS وTACACS+ في إدارة أجهزة ووصول مستخدمين.",
      "تطبيق أدوار مهندس مراقب ومنفذ ومسؤول بأوامر مصرحة.",
      "تأمين إدارة بـSSH وSNMPv3 وإيقاف بروتوكولات صريحة.",
      "مصادقة أدوار مختلفة في Packet Tracer ورفض أمر خارج صلاحية.",
    ],
    objectivesEn: [
      "Explain authentication, authorization, accounting and each component's question.",
      "Distinguish RADIUS and TACACS+ for device management vs user access.",
      "Apply observer, operator, and admin engineer roles with authorized commands.",
      "Secure management with SSH and SNMPv3, disabling plaintext protocols.",
      "Authenticate different roles in Packet Tracer and reject an out-of-scope command.",
    ],
    explanationAr: [
      "AAA ثلاث أسئلة منفصلة: مصادقة (Authentication) من أنت؟ وتفويض (Authorization) ماذا يسمح لك؟ ومحاسبة (Accounting) ماذا فعلت ومتى؟ كلمة مرور مشتركة تجيب نصف الأول وتفشل الباقي: لا يعرف من غيّر مسارًا ليلًا ولا يمكن إلغاء مهندس غادر دون تغيير كلمة الجميع. حسابات فردية مركزية بأدوار وسجلات أساس تشغيل مؤسسي قابل للتدقيق.",
      "RADIUS يجمع مصادقة وتفويضًا ويشفر كلمة المرور فقط، منتشر لوصول مستخدمين و802.1X وVPN. TACACS+ يفصل المكونات الثلاثة ويشفر الحمولة كلها ويصرح أمرًا بأمر، فهو خيار إدارة أجهزة الشبكة الدقيقة. اختيار بحسب وظيفة: مستخدمون وشبكة وصول RADIUS، ومهندسون وأوامر أجهزة TACACS+ غالبًا، وكلاهما بتكرار خوادم وسلوك فشل مدروس لا قفل جماعي.",
      "إدارة آمنة قنوات مشفرة فقط: SSH بدل Telnet، وHTTPS بدل HTTP، وSNMPv3 بمصادقة وتشفير بدل مجتمعات صريحة، وقوائم وصول لواجهات إدارة من شبكة إدارة فقط، ونسخ احتياطية تهيئة مجدولة ومقارنة تغييرات. كل تغيير بتذكرة وسجل ومنفذ ومراجع عند الحرج.",
    ],
    explanationEn: [
      "AAA is three separate questions: authentication—who are you? Authorization—what may you do? Accounting—what did you do and when? A shared password half-answers the first and fails the rest: nobody knows who changed a route at night, and a departed engineer cannot be revoked without changing everyone's password. Central individual accounts with roles and logs are auditable enterprise operations.",
      "RADIUS combines authentication and authorization and encrypts only the password, widespread for user access, 802.1X, and VPN. TACACS+ separates the three components, encrypts the whole payload, and authorizes command by command, making it the choice for fine-grained network-device management. Choose by function: users and access networks RADIUS; engineers and device commands usually TACACS+; both with server redundancy and considered failure behavior, not mass lockout.",
      "Secure management means encrypted channels only: SSH instead of Telnet, HTTPS instead of HTTP, SNMPv3 with authentication and encryption instead of plaintext communities, access lists to management interfaces from the management network only, and scheduled configuration backups with change comparison. Every change with ticket, log, executor, and reviewer when critical.",
    ],
    sections: [
      {
        title: {
          ar: "أدوار بأقل امتياز (Least-Privilege Roles)",
          en: "Least-privilege roles",
        },
        paragraphs: {
          ar: [
            "مراقب يرى عروضًا وسجلات ولا يغير، ومنفذ يطبق تغييرات معتمدة بنطاق أوامر محدد، ومسؤول كامل لعدد قليل مسمى. تفويض أوامر TACACS+ يفرض الدور على الجهاز نفسه لا باتفاق شفهي، ومحاسبة تسجل كل أمر بمنفذه ووقته ونتيجته.",
            "حساب طوارئ محلي (Break-Glass) بكلمة قوية في خزنة لعطل خوادم AAA، واستخدامه حدث أمني يستدعي مراجعة فورية لا عادة يومية.",
          ],
          en: [
            "An observer sees shows and logs without changing; an operator applies approved changes within a defined command scope; full admin for a few named people. TACACS+ command authorization enforces role on the device itself, not by verbal agreement, and accounting records every command with executor, time, and result.",
            "A local break-glass account with a strong vaulted password for AAA server failure; its use is a security event demanding immediate review, not a daily habit.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "aaa new-model\naaa authentication login default group tacacs+ local\naaa authorization commands 15 default group tacacs+ local\naaa accounting commands 15 default start-stop group tacacs+\nline vty 0 4\n transport input ssh\n access-class MGMT-ONLY in\n! Verify\nshow users\nshow aaa sessions",
          explanation: {
            ar: "مصادقة وتفويض أوامر ومحاسبة عبر TACACS+ وSSH من شبكة إدارة فقط.",
            en: "Authentication, command authorization, accounting via TACACS+, SSH from management network only.",
          },
          expectedOutput:
            "Line       User       Host(s)              Idle       Location\n*  2 vty 0  netadmin   idle                 00:00:12   10.200.0.10",
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: أدوار مهندسين (Packet Tracer Lab)",
          en: "Packet Tracer lab: engineer roles",
        },
        paragraphs: {
          ar: [
            "ابنِ موجّهًا وخادم AAA بحسابين: مراقب ومسؤول. سجل دخول المراقب وحاول أمر تغيير وراقب الرفض والتسجيل، ثم المسؤول ونفذ التغيير وراقب قبوله ومحاسبته، ثم عطّل خادم AAA واختبر حساب طوارئ محليًا وسلوك فشل موثقًا.",
            "وثّق سجلات محاسبة لكل محاولة وناقش فرق رفض مصادقة عن رفض تفويض في التشخيص.",
          ],
          en: [
            "Build a router and AAA server with two accounts: observer and admin. Log in as observer, attempt a change command, watch rejection and logging; then as admin execute it and watch acceptance and accounting; then disable the AAA server and test local break-glass and documented failure behavior.",
            "Document accounting logs per attempt and discuss authentication rejection versus authorization rejection in diagnosis.",
          ],
        },
        table: {
          title: {
            ar: "RADIUS مقابل TACACS+ (RADIUS vs TACACS+)",
            en: "RADIUS vs TACACS+",
          },
          headers: {
            ar: ["الجانب (Aspect)", "RADIUS", "TACACS+"],
            en: ["Aspect", "RADIUS", "TACACS+"],
          },
          rows: [
            {
              cellsAr: [
                "الاستخدام الشائع",
                "وصول مستخدمين و802.1X",
                "إدارة أجهزة وأوامر",
              ],
              cellsEn: [
                "Common use",
                "User access and 802.1X",
                "Device management and commands",
              ],
            },
            {
              cellsAr: ["التشفير", "كلمة المرور فقط", "الحمولة كلها"],
              cellsEn: ["Encryption", "Password only", "Whole payload"],
            },
            {
              cellsAr: ["تفويض أوامر", "محدود", "أمرًا بأمر"],
              cellsEn: [
                "Command authorization",
                "Limited",
                "Command by command",
              ],
            },
            {
              cellsAr: ["النقل", "UDP غالبًا", "TCP"],
              cellsEn: ["Transport", "Usually UDP", "TCP"],
            },
          ],
        },
      },
      {
        title: {
          ar: "سيناريو سهل أولًا: حماية عقل الجهاز — CoPP وuRPF ومستويات الحركة الثلاثة (Control-Plane Policing & uRPF)",
          en: "Easy scenario first: protecting the device's brain — CoPP, uRPF, and the three traffic planes",
        },
        paragraphs: {
          ar: [
            "جهاز واحد في مختبرك يستقبل نوعين من الحركة: حركة تمرّ عبره (Data Plane) وحركة موجّهة إليه هو — تسجيل دخول، OSPF، SNMP — وهي مستوى التحكم والإدارة (Control/Management Plane). لو أغرق أحدهما عقل الجهاز (CPU) بطلبات موجّهة إليه، توقّف التوجيه كله رغم سلامة الروابط. CoPP (Control Plane Policing) يضع سقف معدل لكل نوع حركة تحكم، وuRPF (Unicast Reverse Path Forwarding) يرفض حزمة مصدرها مستحيل من تلك الواجهة — كحزمة تدّعي أنها من شبكتك الداخلية قادمة من الإنترنت.",
            "شرح سطرًا سطرًا: (1) class-map يصنّف حركة التحكم المشروعة كـBGP وOSPF. (2) policy-map يحدّ معدلها بـpolice حتى لا تخنق المعالج. (3) control-plane ثم service-policy input يطبّق السياسة على عقل الجهاز نفسه. (4) ip verify unicast source reachable-via rx على واجهة الإنترنت يفعّل uRPF الصارم: المصدر يجب أن يكون قابلًا للوصول عودةً من الواجهة نفسها. في مختبرك أرسل سيل ICMP إلى الجهاز نفسه وراقب عدّادات police تسقط الفائض بينما يستمر التوجيه.",
            "ثم توسّع: افصل الإدارة في VRF إدارة خاص وقائمة ACL لمحطات الإدارة فقط، وعطّل الخدمات غير المستخدمة، واجعل SNMPv3 وSSH وحدهما أبواب الإدارة. تقسيم المستويات الثلاثة هو أساس تحصين أي جهاز شبكة.",
          ],
          en: [
            "One device in your lab receives two kinds of traffic: traffic passing through it (data plane) and traffic addressed to itself — logins, OSPF, SNMP — the control/management plane. Flood the device's CPU with traffic to itself and all forwarding stops despite healthy links. CoPP rate-limits each control-traffic class, and uRPF drops packets whose source is impossible on that interface — like a packet claiming to be from your LAN arriving from the Internet.",
            "Line by line: (1) class-map classifies legitimate control traffic such as BGP and OSPF. (2) policy-map police-limits its rate so it cannot choke the CPU. (3) control-plane with service-policy input applies the policy to the device's own brain. (4) ip verify unicast source reachable-via rx on the Internet interface enables strict uRPF: the source must be reachable back via that same interface. In your lab, flood the device itself with ICMP and watch police counters drop the excess while forwarding continues.",
            "Then expand: separate management into a dedicated management VRF with an ACL for admin stations only, disable unused services, and let SNMPv3 and SSH be the only management doors. Separating the three planes is the foundation of network-device hardening.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "class-map match-any CM-CONTROL\n match protocol bgp\n match protocol ospf\npolicy-map PM-COPP\n class CM-CONTROL\n  police 1000000 conform-action transmit exceed-action drop\ncontrol-plane\n service-policy input PM-COPP\ninterface GigabitEthernet0/1\n description Internet edge\n ip verify unicast source reachable-via rx\n! Verify\nshow policy-map control-plane\nshow ip interface GigabitEthernet0/1 | include uRPF",
          explanation: {
            ar: "exceeded تعني أن الفائض أُسقط حمايةً للمعالج، وuRPF الصارم مفعّل على الحافة.",
            en: "Exceeded means excess was dropped to protect the CPU, and strict uRPF is on at the edge.",
          },
          expectedOutput:
            "Control Plane\n\n Service-policy input: PM-COPP\n\n  Class-map: CM-CONTROL (match-any)\n    police: rate 1000000 bps, burst 31250 bytes\n      conformed 4210 packets, exceeded 137 packets\n\n  uRPF is enabled (strict mode)",
        },
        callout: {
          kind: "security",
          title: {
            ar: "سطح الهجوم والدفاع — مختبر مصرح فقط (Attack Surface & Defense — Authorized Lab Only)",
            en: "Attack surface & defense — authorized lab only",
          },
          body: {
            ar: "سطح الهجوم: إغراق مستوى التحكم أو تزوير المصدر (IP Spoofing) لتعطيل الجهاز أو تجاوز ACLs. الدفاع: CoPP وuRPF وإدارة منفصلة وخدمات مقيدة. اختبر الإغراق فقط على أجهزتك في مختبر معزول مصرح.",
            en: "Attack surface: control-plane flooding or IP spoofing to disable the device or bypass ACLs. Defense: CoPP, uRPF, separate management, restricted services. Test flooding only on your own devices in an isolated authorized lab.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كلمة مرور مشتركة للفريق (Shared Password)",
          en: "Shared team password",
        },
        body: {
          ar: "لا تدقيق ولا إلغاء فردي ولا أدوار؛ مغادرة مهندس تعني تغيير كلمة شبكة كاملة أو بقاء خطر.",
          en: "No audit, no individual revocation, no roles; an engineer leaving means changing the whole network's password or keeping the risk.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "Telnet وSNMP صريح (Plaintext Management)",
          en: "Plaintext management",
        },
        body: {
          ar: "اعتمادات وتهيئات تسافر صريحة لأي متنصت على مسار إدارة؛ SSH وSNMPv3 حد أدنى.",
          en: "Credentials and configurations travel plaintext to any listener on the management path; SSH and SNMPv3 are the minimum.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "حساب طوارئ مستخدم يوميًا (Daily Break-Glass)",
          en: "Daily break-glass use",
        },
        body: {
          ar: "تجاوز AAA بحساب محلي عادة يلغي الأدوار والمحاسبة ويخفي تغييرات عن التدقيق.",
          en: "Bypassing AAA with a local account habitually cancels roles and accounting, hiding changes from audit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم AAA لفريق شبكة (Network Team AAA)",
          en: "Exercise 1: network team AAA design",
        },
        prompt: {
          ar: "فريق 12 مهندسًا بثلاثة أدوار و200 جهاز وخوادم مكررة وحساب طوارئ. صمّم مصادقة وتفويض أوامر ومحاسبة وسلوك فشل.",
          en: "A 12-engineer team, three roles, 200 devices, redundant servers, and break-glass. Design authentication, command authorization, accounting, and failure behavior.",
        },
        requirements: {
          ar: [
            "أدوار وأوامر كل دور محددة",
            "تكرار خوادم وسلوك فشل بلا قفل جماعي",
            "محاسبة ومراجعة تغييرات دورية",
          ],
          en: [
            "Roles and each role's commands defined",
            "Server redundancy and failure behavior without mass lockout",
            "Accounting and periodic change review",
          ],
        },
        hint: {
          ar: "مراقب ومنفذ ومسؤول بأقل امتياز ممكن.",
          en: "Observer, operator, admin with least privilege possible.",
        },
        solution: {
          language: "text",
          code: "Observer: show/debug limited, no config\nOperator: approved change command sets, ticket required\nAdmin: full, named few, all commands accounted\nDual TACACS+, break-glass vaulted + alert on use",
          explanation: {
            ar: "أدوار مفروضة على الجهاز ومحاسبة لكل أمر.",
            en: "Roles enforced on device and accounting for every command.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص رفض دخول مهندس (Engineer Login Rejected)",
          en: "Exercise 2: diagnose engineer login rejection",
        },
        prompt: {
          ar: "مهندس يُرفض دخوله أجهزة جديدة ويعمل على قديمة. شخّص: خادم AAA، سر مشترك، قوائم إدارة، تفويض أوامر.",
          en: "An engineer is rejected on new devices but works on old ones. Diagnose: AAA server, shared secret, management ACLs, command authorization.",
        },
        requirements: {
          ar: [
            "تمييز فشل مصادقة من تفويض",
            "فحص وصول جهاز لخادم AAA وسره",
            "إصلاح وإثبات دخول ومحاسبة",
          ],
          en: [
            "Distinguish authentication from authorization failure",
            "Check device-to-AAA reachability and secret",
            "Fix proven by login and accounting",
          ],
        },
        hint: {
          ar: "أجهزة جديدة غالبًا سر أو قائمة إدارة ناقصة.",
          en: "New devices usually mean missing secret or management ACL entry.",
        },
        solution: {
          language: "ios",
          code: "show aaa servers\nshow logging | include AAA|TACACS\nping <aaa-server> source <mgmt-interface>\n! Align secret/ACL, test login, verify accounting record created",
          explanation: {
            ar: "سجلات AAA تخبر مرحلة الرفض بدقة.",
            en: "AAA logs tell the rejection stage precisely.",
          },
        },
      },
    ],
    takeawaysAr: [
      "AAA من أنت وماذا يسمح وماذا فعلت، ثلاث أسئلة منفصلة.",
      "TACACS+ لأوامر أجهزة وRADIUS لوصول مستخدمين غالبًا.",
      "أدوار أقل امتياز ومحاسبة كل أمر وحساب طوارئ مراقب.",
      "إدارة مشفرة فقط من شبكة إدارة مقيدة.",
    ],
    takeawaysEn: [
      "AAA: who are you, what may you do, what did you do—three separate questions.",
      "TACACS+ for device commands, RADIUS for user access, usually.",
      "Least-privilege roles, accounting per command, monitored break-glass.",
      "Encrypted management only from a restricted management network.",
    ],
    glossary: [
      {
        term: "المصادقة (Authentication)",
        definition: {
          ar: "إثبات هوية من يدخل جهازًا أو شبكة.",
          en: "Proving identity of who enters a device or network.",
        },
      },
      {
        term: "التفويض (Authorization)",
        definition: {
          ar: "تحديد ما يسمح للهوية المثبتة بفعله.",
          en: "Defining what a proven identity may do.",
        },
      },
      {
        term: "المحاسبة (Accounting)",
        definition: {
          ar: "تسجيل ما فُعل ومتى وبواسطة من.",
          en: "Recording what was done, when, and by whom.",
        },
      },
      {
        term: "حساب الطوارئ (Break-Glass)",
        definition: {
          ar: "حساب محلي قوي لعطل AAA واستخدامه حدث أمني.",
          en: "Strong local account for AAA failure; its use is a security event.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! AAA: individual accounts, least-privilege roles, command accounting\n! SSH/SNMPv3 only from management network; break-glass monitored",
    quiz: [
      {
        questionAr: "مهندس دخل بنجاح لكن أمر تغيير رُفض. الفشل في:",
        questionEn:
          "An engineer logged in but a change command was rejected. Failure in:",
        optionsAr: ["تفويض أوامر", "محاسبة", "تشفير", "مصادقة"],
        optionsEn: [
          "Command authorization",
          "Accounting",
          "Encryption",
          "Authentication",
        ],
        answer: 0,
        explanationAr: "الهوية ثبتت والصلاحية لم تشمل الأمر.",
        explanationEn:
          "Identity proven; permission did not include the command.",
      },
      {
        questionAr: "TACACS+ يفضّل لإدارة أجهزة لأنه:",
        questionEn: "TACACS+ is preferred for device management because:",
        optionsAr: [
          "أسرع كابل",
          "يفصل AAA ويشفر الحمولة ويصرح أمرًا بأمر",
          "بلا خادم",
          "يستخدم UDP",
        ],
        optionsEn: [
          "Faster cable",
          "Separates AAA, encrypts payload, authorizes per command",
          "Serverless",
          "Uses UDP",
        ],
        answer: 1,
        explanationAr: "دقة أوامر وتدقيق ما تحتاجه إدارة أجهزة.",
        explanationEn:
          "Command granularity and audit are what device management needs.",
      },
      {
        questionAr: "حساب طوارئ محلي يجب أن يكون:",
        questionEn: "A local break-glass account must be:",
        optionsAr: [
          "بلا كلمة",
          "كلمة سهلة للفريق",
          "قويًا في خزنة واستخدامه حدثًا مراقبًا",
          "مستخدمًا يوميًا",
        ],
        optionsEn: [
          "Passwordless",
          "Easy team password",
          "Strong, vaulted, its use a monitored event",
          "Used daily",
        ],
        answer: 2,
        explanationAr: "طوارئ حقيقية لا تجاوز عادة للأدوار.",
        explanationEn: "True emergency, not habitual role bypass.",
      },
      {
        questionAr: "إدارة Telnet على أجهزة إنتاج خطرها الأساسي:",
        questionEn: "Telnet management on production devices mainly risks:",
        optionsAr: [
          "نفاد منافذ",
          "حلقات",
          "بطء",
          "اعتمادات وتهيئات صريحة لأي متنصت",
        ],
        optionsEn: [
          "Port exhaustion",
          "Loops",
          "Slowness",
          "Plaintext credentials/configs to any listener",
        ],
        answer: 3,
        explanationAr: "SSH حد أدنى لإدارة حديثة.",
        explanationEn: "SSH is the modern management minimum.",
      },
    ],
  },
  {
    slug: "ccnp-qos-classification-marking",
    titleAr:
      "جودة الخدمة 1 (QoS): تصنيف ووسم وحدود ثقة لحركة صوت وفيديو وبيانات",
    titleEn:
      "QoS part 1: classification, marking, and trust boundaries for voice, video, and data",
    summaryAr:
      "رابط مزدحم يعامل صوتًا ونسخًا احتياطيًا بسواء يخنق الصوت. ندرس نموذج DiffServ وفئات DSCP وPHB، وتصنيفًا بعناوين ومنافذ وتطبيقات، ووسمًا عند حدود ثقة، وعدم ثقة بوسوم مستخدمين، وخريطة فئات مؤسسية، مع مختبر Packet Tracer يصنف صوتًا وبيانات ويوسمهما عند الحافة ويتحقق من الوسوم.",
    summaryEn:
      "A congested link treating voice and backup alike chokes voice. We study DiffServ, DSCP classes and PHBs, classification by addresses, ports, and applications, marking at trust boundaries, distrusting user markings, and an enterprise class map, with a Packet Tracer lab classifying and marking voice and data at the edge and verifying marks.",
    duration: "90 دقيقة",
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
      "شرح DiffServ وفئات DSCP وسلوك كل قفزة PHB.",
      "تصنيف حركة بعناوين ومنافذ وبروتوكولات وتطبيقات معروفة.",
      "وسم عند حدود ثقة ورفض وسوم مستخدمين غير موثوقة.",
      "بناء خريطة فئات صوت وفيديو وأعمال وافتراضي وأرشيفي.",
      "تصنيف ووسم في Packet Tracer والتحقق من DSCP في الحزم.",
    ],
    objectivesEn: [
      "Explain DiffServ, DSCP classes, and per-hop behavior.",
      "Classify traffic by addresses, ports, protocols, and known applications.",
      "Mark at trust boundaries and reject untrusted user markings.",
      "Build a class map: voice, video, business, default, scavenger.",
      "Classify and mark in Packet Tracer and verify DSCP in packets.",
    ],
    explanationAr: [
      "جودة الخدمة لا تصنع سعة، بل تقرر من يتألم عند الازدحام: صوت حساس لتأخير واهتزاز وفقدان، وفيديو حساس لسعة واهتزاز، وأنظمة أعمال حساسة لاستمرار، ونسخ احتياطي يحتمل تأجيلًا. نموذج DiffServ يوسم كل حزمة بقيمة DSCP في ترويسة IP، وكل قفزة تطبق سلوكًا (PHB) بحسب الوسم: أولوية صارمة لصوت EF، وضمانات متدرجة AF لأعمال، وافتراضي BE، وأرشيفي CS1 لما يحتمل الإسقاط أولًا.",
      "تصنيف ووسم عند أقرب حد ثقة (Trust Boundary) للمصدر: مبدّل وصول يثق بهاتف معروف ويوسم صوته، ويعيد وسم حركة حاسوب مستخدم مهما ادعى من أولوية، لأن كل مستخدم سيوسم نفسه الأهم إن سمح له. أجهزة قلب الشبكة تثق بوسوم الحافة وتطبق طوابير بلا إعادة تصنيف مكلفة عند كل قفزة.",
      "خريطة فئات مؤسسية قليلة واضحة أفضل من عشرين فئة متداخلة: صوت، وفيديو تفاعلي، وأعمال حرجة، وافتراضي، وأرشيفي. كل فئة بتعريف تصنيف ووسم DSCP ومعاملة طابور وحد أقصى، موثقة ومتسقة من وصول إلى WAN إلى مزود إن أمكن.",
    ],
    explanationEn: [
      "QoS does not create capacity; it decides who suffers under congestion: voice sensitive to delay, jitter, loss; video to bandwidth and jitter; business systems to continuity; backup tolerating deferral. DiffServ marks each packet with a DSCP value in the IP header, and each hop applies per-hop behavior by mark: strict priority EF for voice, graduated AF assurances for business, default BE, scavenger CS1 for what drops first.",
      "Classification and marking happen at the trust boundary closest to source: an access switch trusts a known phone and marks its voice, and remarks a user computer's traffic whatever priority it claims, because every user would mark themselves most important if allowed. Core devices trust edge marks and apply queues without costly reclassification at every hop.",
      "A few clear enterprise classes beat twenty overlapping ones: voice, interactive video, critical business, default, scavenger. Each class with classification definition, DSCP mark, queue treatment, and maximum bound, documented and consistent from access to WAN to provider where possible.",
    ],
    sections: [
      {
        title: {
          ar: "حدود ثقة لا تسمح بادعاء أولوية (Trust Boundaries)",
          en: "Trust boundaries against priority claims",
        },
        paragraphs: {
          ar: [
            "هاتف مؤسسي معروف بهوية ومنفذ صوت يوثق بوسمه أو يعاد وسمه EF بحد معدل صارم، وحاسوب خلف الهاتف يعاد وسمه افتراضيًا، وضيف أرشيفيًا. حد معدل فئة أولوية يحمي الشبكة من فيضان صوت مزيف يخنق كل شيء باسم الأولوية.",
            "تحقق بوسوم حزم حقيقية عند نقاط متتالية: حافة وقلب وWAN، فوسم يختفي عند حد مزود أو جهاز قديم يعني معاملة افتراضية صامتة لصوتك الحرج.",
          ],
          en: [
            "A known enterprise phone by identity and voice port is trusted or remarked EF with a strict rate bound; a computer behind the phone is remarked default; a guest scavenger. A priority-class rate bound protects the network from fake voice flooding choking everything in priority's name.",
            "Verify marks on real packets at successive points—edge, core, WAN—because a mark vanishing at a provider boundary or old device means silent default treatment for your critical voice.",
          ],
        },
        code: {
          language: "ios",
          snippet:
            "class-map match-any VOICE\n match ip dscp ef\nclass-map match-any BUSINESS\n match access-group name ERP-SERVERS\npolicy-map EDGE-MARK\n class VOICE\n  set ip dscp ef\n  police 1000000 conform-action transmit exceed-action drop\n class BUSINESS\n  set ip dscp af31\n class class-default\n  set ip dscp default\n! Verify\nshow policy-map interface Gi0/5",
          explanation: {
            ar: "تصنيف ووسم وحد معدل أولوية عند حافة ثقة وتحقق بعدادات سياسة.",
            en: "Classification, marking, priority rate bound at trust edge, policy counter verification.",
          },
          expectedOutput:
            "Class-map: VOICE (match-any)\n  1240 packets, 198400 bytes\n  police: conformed 1240 packets, exceeded 0 packets",
        },
        table: {
          title: { ar: "خريطة فئات (Class Map)", en: "Enterprise class map" },
          headers: {
            ar: ["الفئة (Class)", "DSCP", "المعاملة (Treatment)"],
            en: ["Class", "DSCP", "Treatment"],
          },
          rows: [
            {
              cellsAr: ["صوت Voice", "EF (46)", "أولوية صارمة بحد معدل"],
              cellsEn: ["Voice", "EF (46)", "Strict priority, rate-bounded"],
            },
            {
              cellsAr: ["فيديو تفاعلي Video", "AF41", "ضمان سعة واهتزاز منخفض"],
              cellsEn: [
                "Interactive video",
                "AF41",
                "Bandwidth assurance, low jitter",
              ],
            },
            {
              cellsAr: ["أعمال حرجة Business", "AF31", "ضمان متدرج"],
              cellsEn: ["Critical business", "AF31", "Graduated assurance"],
            },
            {
              cellsAr: ["افتراضي Default", "BE (0)", "جهد أفضل"],
              cellsEn: ["Default", "BE (0)", "Best effort"],
            },
            {
              cellsAr: ["أرشيفي Scavenger", "CS1", "يسقط أولًا عند ازدحام"],
              cellsEn: ["Scavenger", "CS1", "Drops first under congestion"],
            },
          ],
        },
      },
      {
        title: {
          ar: "مختبر محاكاة Packet Tracer: تصنيف ووسم عند حافة (Packet Tracer Lab)",
          en: "Packet Tracer lab: classify and mark at the edge",
        },
        paragraphs: {
          ar: [
            "ابنِ مبدّل وصول بهاتف وحاسوب خلفه ومستخدم ضيف وموجّه حافة. صنّف ووسم صوتًا EF وأعمالًا AF31 وافتراضيًا وأرشيفيًا، واجعل حاسوبًا يدعي EF لنسخ احتياطي وراقب إعادة وسمه عند حد الثقة، وتحقق من DSCP في حزم عند حافة وقلب.",
            "وثّق عدادات سياسة لكل فئة ووسومًا قبل حد ثقة وبعده، وفسّر من يوثق بوسمه ومن يعاد وسمه ولماذا.",
          ],
          en: [
            "Build an access switch with a phone, computer behind it, guest user, and edge router. Classify and mark voice EF, business AF31, default, and scavenger; make a computer claim EF for backup and watch it remarked at the trust boundary; verify DSCP in packets at edge and core.",
            "Document policy counters per class and marks before/after the trust boundary, explaining whose mark is trusted, whose remarked, and why.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ثقة بوسوم مستخدمين (Trusting User Marks)",
          en: "Trusting user markings",
        },
        body: {
          ar: "حاسوب يوسم نسخًا احتياطيًا EF فيسرق أولوية صوت الشركة كلها إن وثق الحافة بادعائه.",
          en: "A computer marking backup EF steals the whole company's voice priority if the edge trusts its claim.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أولوية بلا حد معدل (Unbounded Priority)",
          en: "Unbounded priority",
        },
        body: {
          ar: "طابور أولوية صارمة بلا سقف يخنق بقية الحركة عند فيضان أو خطأ تصنيف.",
          en: "A strict-priority queue without a ceiling chokes all other traffic on flood or classification error.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فئات كثيرة متداخلة (Too Many Classes)",
          en: "Too many overlapping classes",
        },
        body: {
          ar: "عشرون فئة بتعريفات متصارعة لا يفهمها تشغيل ولا تختبر؛ قليل واضح متسق أفضل.",
          en: "Twenty classes with conflicting definitions operations cannot understand or test; few, clear, consistent is better.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خريطة فئات مؤسسة (Enterprise Classes)",
          en: "Exercise 1: enterprise class map",
        },
        prompt: {
          ar: "صمّم خريطة فئات لصوت وفيديو اجتماعات ونظام أعمال وبريد ونسخ ليلي وضيوف: تصنيف وDSCP ومعاملة وحدود ثقة.",
          en: "Design classes for voice, meeting video, business system, mail, nightly backup, and guests: classification, DSCP, treatment, trust boundaries.",
        },
        requirements: {
          ar: [
            "تعريف تصنيف قابل لتنفيذ عند حافة",
            "وسم ومعاملة وحد لكل فئة",
            "حدود ثقة وإعادة وسم مستخدمين",
          ],
          en: [
            "Edge-implementable classification definitions",
            "Mark, treatment, bound per class",
            "Trust boundaries and user remarking",
          ],
        },
        hint: {
          ar: "خمس فئات واضحة تكفي معظم مؤسسات.",
          en: "Five clear classes suffice for most enterprises.",
        },
        solution: {
          language: "text",
          code: "Voice EF priority policed | Video AF41 assured\nERP AF31 | Mail/default BE | Backup+Guests CS1 scavenger\nTrust: phones only; PCs remarked at access switch",
          explanation: {
            ar: "خريطة قليلة متسقة من وصول إلى WAN.",
            en: "Few consistent classes from access to WAN.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشخيص صوت يعامل افتراضيًا (Voice Treated Default)",
          en: "Exercise 2: diagnose voice treated as default",
        },
        prompt: {
          ar: "صوت متقطع عند ازدحام رغم سياسة QoS معلنة. شخّص وسمًا عند حافة وقلب وWAN وحدود ثقة ومعدل أولوية.",
          en: "Voice choppy under congestion despite declared QoS policy. Diagnose marking at edge, core, WAN, trust boundaries, and priority rate.",
        },
        requirements: {
          ar: [
            "تتبع DSCP حزمة صوت عبر نقاط",
            "فحص إعادة وسم أو حد معدل خانق",
            "إصلاح وإثبات بازدحام مخطط",
          ],
          en: [
            "Trace a voice packet's DSCP across points",
            "Check remarking or choking rate bound",
            "Fix proven under planned congestion",
          ],
        },
        hint: {
          ar: "وسم يختفي عند حد يعني معاملة افتراضية صامتة.",
          en: "A mark vanishing at a boundary means silent default treatment.",
        },
        solution: {
          language: "text",
          code: "Capture/verify DSCP: access EF -> core EF -> WAN BE (provider remark)\nFix: provider QoS class agreement or remark mapping at edge\nTest under generated congestion, measure jitter/loss",
          explanation: {
            ar: "تتبع وسم عبر حدود يكشف نقطة فقدان المعاملة.",
            en: "Tracing marks across boundaries reveals where treatment is lost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "QoS تقرر من يتألم عند ازدحام لا تصنع سعة.",
      "تصنيف ووسم عند حد ثقة وإعادة وسم ادعاءات مستخدمين.",
      "فئات قليلة واضحة بوسم ومعاملة وحد لكل منها.",
      "أولوية صارمة بحد معدل تحمي بقية الحركة.",
    ],
    takeawaysEn: [
      "QoS decides who suffers under congestion; it creates no capacity.",
      "Classify and mark at trust boundary; remark user claims.",
      "Few clear classes with mark, treatment, and bound each.",
      "Strict priority with rate bound protects other traffic.",
    ],
    glossary: [
      {
        term: "وسم DSCP (DSCP Mark)",
        definition: {
          ar: "قيمة ترويسة IP تحدد فئة معاملة الحزمة.",
          en: "IP header value defining a packet's treatment class.",
        },
      },
      {
        term: "حد الثقة (Trust Boundary)",
        definition: {
          ar: "نقطة تقبل وسومًا أو تعيد وسمها بسياسة.",
          en: "Point accepting marks or remarking them by policy.",
        },
      },
      {
        term: "سلوك قفزة (PHB)",
        definition: {
          ar: "معاملة كل جهاز لحزمة بحسب وسمها.",
          en: "Each device's treatment of a packet by its mark.",
        },
      },
      {
        term: "الأرشيفي (Scavenger)",
        definition: {
          ar: "فئة تسقط أولًا لحركة تحتمل التأجيل.",
          en: "Class dropping first for deferrable traffic.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "! QoS: classify/mark at trust edge, remark user claims, bound priority\n! verify DSCP across edge/core/WAN under congestion",
    quiz: [
      {
        questionAr: "حاسوب مستخدم يوسم نسخًا احتياطيًا EF. معاملة حافة صحيحة؟",
        questionEn: "A user computer marks backup EF. Correct edge treatment?",
        optionsAr: [
          "إعادة وسم افتراضي أو أرشيفي عند حد الثقة",
          "حذف حاسوب",
          "أولوية مضاعفة",
          "ثقة كاملة",
        ],
        optionsEn: [
          "Remark default or scavenger at trust boundary",
          "Remove computer",
          "Double priority",
          "Full trust",
        ],
        answer: 0,
        explanationAr: "أولوية يدعيها مستخدم لا تثق بها شبكة مؤسسية.",
        explanationEn:
          "User-claimed priority is not trusted by an enterprise network.",
      },
      {
        questionAr: "فئة صوت EF تحتاج حد معدل لأن:",
        questionEn: "Voice EF class needs a rate bound because:",
        optionsAr: [
          "الصوت بطيء",
          "فيضان أو خطأ تصنيف بأولوية صارمة يخنق الجميع",
          "DSCP ينفد",
          "الهواتف كثيرة",
        ],
        optionsEn: [
          "Voice is slow",
          "Flood or misclassification at strict priority chokes everyone",
          "DSCP runs out",
          "Too many phones",
        ],
        answer: 1,
        explanationAr: "أولوية بلا سقف خطر على بقية الحركة.",
        explanationEn: "Priority without ceiling endangers other traffic.",
      },
      {
        questionAr: "QoS عند رابط غير مزدحم أثرها غالبًا:",
        questionEn: "QoS on an uncongested link usually:",
        optionsAr: [
          "يلغي تأخير فيزيائي",
          "يضاعف سعة",
          "لا أثر يذكر لأن لا تنافس على طوابير",
          "يبـطئ صوتًا",
        ],
        optionsEn: [
          "Cancels physical delay",
          "Doubles capacity",
          "Little effect: no queue contention",
          "Slows voice",
        ],
        answer: 2,
        explanationAr: "QoS إدارة ازدحام لا صناعة سعة.",
        explanationEn: "QoS manages congestion, does not create capacity.",
      },
      {
        questionAr: "وسم صوت يختفي عند حد مزود WAN يعني:",
        questionEn: "Voice mark vanishing at provider WAN boundary means:",
        optionsAr: [
          "تشفير",
          "تقارب أسرع",
          "معاملة أفضل",
          "معاملة افتراضية صامتة داخل مزود",
        ],
        optionsEn: [
          "Encryption",
          "Faster convergence",
          "Better treatment",
          "Silent default treatment inside provider",
        ],
        answer: 3,
        explanationAr: "اتفاق فئات مزود أو خريطة إعادة وسم لازم.",
        explanationEn: "Provider class agreement or remark mapping is needed.",
      },
    ],
  },
];
