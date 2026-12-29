import type { CourseLesson } from "@/data/course-types";

export const azureUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "azure-hybrid-connectivity-private-endpoints",
    titleAr:
      "الاتصال الهجين والروابط الخاصة: VPN وExpressRoute وPrivate Link (Hybrid Connectivity & Private Endpoints)",
    titleEn:
      "Hybrid connectivity and private links: VPN, ExpressRoute, and Private Link",
    summaryAr:
      "ربط Azure بالعالم بأمان: بوابة شبكة افتراضية خاصة (VPN Gateway) وخط خاص (ExpressRoute) وشبكة افتراضية واسعة (Virtual WAN)، ونقاط نهاية خاصة (Private Endpoints) وخدمة ربط خاص (Private Link) لقواعد وتخزين بلا إنترنت، وجدار ناري Azure وباستيون ونقاط نهاية خدمة (Service Endpoints).",
    summaryEn:
      "Connecting Azure to the world securely: VPN Gateway, ExpressRoute private line, Virtual WAN, Private Endpoints and Private Link for databases and storage without internet, Azure Firewall, Bastion, and Service Endpoints.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
    prerequisitesAr: [
      "إكمال وحدة الأساس والهوية والحوكمة والحوسبة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the foundations, identity, governance, and compute unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "اختيار VPN أو ExpressRoute بحسب أداء وموثوقية وكلفة ومهلة.",
      "ربط مقر بشركة بـAzure ببوابة VPN موقع لموقع (Site-to-Site).",
      "استخدام نقطة نهاية خاصة (Private Endpoint) لخدمة PaaS بعنوان خاص.",
      "التمييز بين Private Link ونقطة نهاية خدمة (Service Endpoint).",
      "تصميم خروج مفحوص بجدار ناري وباستيون بلا منافذ إدارة مكشوفة.",
    ],
    objectivesEn: [
      "Choose VPN or ExpressRoute by performance, reliability, cost, lead time.",
      "Connect headquarters to Azure with site-to-site VPN gateway.",
      "Use a Private Endpoint for a PaaS service with a private address.",
      "Distinguish Private Link from Service Endpoint.",
      "Design inspected egress with firewall and Bastion, no exposed management ports.",
    ],
    explanationAr: [
      "بوابة الشبكة الافتراضية الخاصة (VPN Gateway) نفق IPsec مشفر عبر الإنترنت بين مقر وAzure موقع لموقع (Site-to-Site)، أو من جهاز فرد نقطة لموقع (Point-to-Site) بهوية Entra وشهادات. سريعة الإنشاء ورخيصة نسبيًا، وأداؤها رهن إنترنت الطرفين. بوابة في شبكة فرعية مخصصة (Gateway Subnet) وتحتاج عناوين بلا تعارض وتخطيط توجيه BGP أو ثابت بحسب تعقيد الفروع.",
      "الخط الخاص (ExpressRoute) اتصال خاص عبر مزود اتصال إلى عمود مايكروسوفت الفقري لا يمر بالإنترنت العام: زمن استجابة متوقع وإنتاجية عالية واتفاقية خدمة أقوى، مقابل كلفة ومهلة إنشاء أسابيع وتنسيق مزود. يناسب بنوكًا وأحمالًا حساسة للأداء وبيانات ضخمة تنتقل باستمرار، وغالبًا يبقى VPN احتياطيًا له. قراره اقتصادي وتنظيمي بقدر ما هو تقني.",
      "خدمة الربط الخاص (Private Link) تمنح خدمة PaaS كنقطة نهاية خاصة (Private Endpoint) بعنوان IP خاص داخل شبكتك: تطبيقك يصل لقاعدة Azure SQL أو تخزين أو خزنة مفاتيح عبر شبكة خاصة وDNS خاص، وتغلق الوصول العام للخدمة تمامًا. نقطة نهاية خدمة (Service Endpoint) أقدم وأبسط: تمد هوية شبكتك الفرعية لخدمة ما زالت بعنوان عام، بلا عنوان خاص في شبكتك وبلا عمل عبر تناظر أو محلي بنفس القوة.",
      "جدار ناري Azure (Azure Firewall) فحص مركزي لحركة خارجة وداخلة بقواعد شبكة وتطبيق وFQDN وتصنيفات تهديد وترجمة عناوين، في شبكة محور تجبر جداول التوجيه المتحدثين عبره. حماية DDoS قياسية (DDoS Protection) تخفف هجمات إغراق على واجهات عامة بتنبيه وتقارير. باستيون للإدارة، وجدار للخروج، وWAF لطلبات ويب، وNSG لطبقات: كل أداة بطبقتها لا بديلًا عن أخواتها.",
    ],
    explanationEn: [
      "A VPN Gateway is an encrypted IPsec tunnel over the internet between headquarters and Azure site-to-site, or from an individual device point-to-site with Entra identity and certificates. Fast to create and relatively cheap, performance depends on both internet links. The gateway sits in a dedicated Gateway Subnet and needs non-overlapping addresses and BGP or static routing by branch complexity.",
      "ExpressRoute is a private connection through a connectivity provider to the Microsoft backbone, bypassing public internet: predictable latency, high throughput, stronger SLA, for cost and weeks of provisioning with provider coordination. It suits banks, performance-sensitive workloads, and constant large data movement, often with VPN as backup. The decision is economic and regulatory as much as technical.",
      "Private Link gives a PaaS service a Private Endpoint with a private IP inside your VNet: your app reaches Azure SQL, storage, or Key Vault over private networking and private DNS, and you disable the service public access entirely. A Service Endpoint is older and simpler: it extends your subnet identity to a service still on a public address, with no private address in your VNet and weaker on-premises and peering reach.",
      "Azure Firewall centrally inspects egress and ingress with network, application, and FQDN rules, threat categories, and NAT, in a hub VNet route tables force spokes through. DDoS Protection mitigates flood attacks on public fronts with alerts and reports. Bastion for management, firewall for egress, WAF for web requests, NSG for tiers: each tool at its layer, none replacing the others.",
    ],
    sections: [
      {
        title: {
          ar: "VPN أم ExpressRoute؟ (VPN or ExpressRoute?)",
          en: "VPN or ExpressRoute?",
        },
        paragraphs: {
          ar: [
            "ابدأ بـVPN لسرعة وكلفة ومرونة فروع صغيرة، وانتقل أو أضف ExpressRoute عندما يثبت قياس أن زمن استجابة إنترنت أو إنتاجيته أو تنظيم يفرض خطًا خاصًا. صمم احتياطيًا: بوابة VPN نشطة نشطة (Active-Active) لمنطقتي توافر، وExpressRoute بدائرتين عبر موقعي تناظر، واختبر سقوط مسار قبل أن يختبره عطل مزود. وثّق عناوين محلية وسحابية في مخطط واحد حتى لا يتعارض فرع جديد مع شبكة قائمة.",
          ],
          en: [
            "Start with VPN for speed, cost, and small-branch flexibility; add ExpressRoute when measurement proves internet latency, throughput, or regulation demands a private line. Design backup: active-active VPN gateway across AZs, ExpressRoute with dual circuits through two peering locations, and test path failure before a provider outage tests it. Document on-premises and cloud addresses in one plan so a new branch never overlaps an existing VNet.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network vnet-gateway list -g rg-network --output table\naz network express-route list -g rg-network --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الاتصال الهجين والروابط الخاصة: VPN وExpressRoute وPrivate Link.",
            en: "A runnable, reviewable practical example for: Hybrid connectivity and private links: VPN, ExpressRoute, and Private Link.",
          },
          expectedOutput: "vpngw-hub  Succeeded",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "خط خاص بلا مسار احتياطي مختبر نقطة فشل غالية لا ضمان موثوقية.",
            en: "A private line without a tested backup path is an expensive single point of failure, not a reliability guarantee.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي اتصال خاص؟ (Decision Guide)",
            en: "Decision: which private connectivity?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "VPN موقع لموقع",
                "ربط مقر سريع رخيص عبر إنترنت مشفر",
                "أداء رهن إنترنت الطرفين",
              ],
              cellsEn: [
                "Site-to-site VPN",
                "Fast cheap headquarters link over encrypted internet",
                "Performance depends on both internet links",
              ],
            },
            {
              cellsAr: [
                "ExpressRoute",
                "أداء متوقع وتنظيم وبيانات ضخمة",
                "كلفة ومهلة مزود أسابيع",
              ],
              cellsEn: [
                "ExpressRoute",
                "Predictable performance, regulation, large data",
                "Cost and provider lead time weeks",
              ],
            },
            {
              cellsAr: [
                "Private Endpoint",
                "خدمة PaaS بعنوان خاص وإغلاق عام",
                "DNS خاص وربط شبكات دقيق",
              ],
              cellsEn: [
                "Private Endpoint",
                "PaaS service private address, public closed",
                "Private DNS and precise VNet links",
              ],
            },
            {
              cellsAr: [
                "Service Endpoint",
                "تمديد هوية شبكة فرعية لخدمة عامة العنوان",
                "لا عنوان خاص ولا إغلاق كامل",
              ],
              cellsEn: [
                "Service Endpoint",
                "Extend subnet identity to public-address service",
                "No private address or full closure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نقاط نهاية خاصة وDNS خاص (Private Endpoints & DNS)",
          en: "Private endpoints and private DNS",
        },
        paragraphs: {
          ar: [
            "إنشاء نقطة نهاية خاصة نصف العمل؛ النصف الآخر DNS: منطقة خاصة باسم الخدمة القياسي كـprivatelink.database.windows.net مرتبطة بشبكة التطبيق والمحور، فيحل اسم القاعدة لعنوان خاص لا عام. عطّل وصولًا عامًا للخدمة بعد التحقق، واختبر من شبكة التطبيق نفسها بحل اسم واتصال منفذ، لا من جهازك الخارجي. نقطة نهاية في شبكة متحدثة ومنطقة DNS مرتبطة بالمحور فقط عطل كلاسيكي يبدو غامضًا وهو ربط ناقص.",
          ],
          en: [
            "Creating a Private Endpoint is half the work; DNS is the other half: a private zone with the standard service name such as privatelink.database.windows.net linked to app and hub VNets, so the database name resolves private, not public. Disable service public access after verification, and test name resolution and port connection from the app VNet itself, not your external device. An endpoint in a spoke with DNS zone linked only to hub is the classic mysterious failure that is simply a missing link.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network private-endpoint create -g rg-shop-prod -n pe-sql-shop \\\n  --vnet-name vnet-shop-prod --subnet snet-data \\\n  --private-connection-resource-id $SQL_SERVER_ID --group-id sqlServer \\\n  --connection-name pe-sql-shop-conn\naz network private-dns zone list -g rg-network --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الاتصال الهجين والروابط الخاصة: VPN وExpressRoute وPrivate Link.",
            en: "A runnable, reviewable practical example for: Hybrid connectivity and private links: VPN, ExpressRoute, and Private Link.",
          },
          expectedOutput: "pe-sql-shop  Succeeded",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "خدمة بنقطة نهاية خاصة ووصول عام مفتوح بابان أحدهما بلا قفل.",
            en: "A service with a Private Endpoint and public access open has two doors, one unlocked.",
          },
        },
      },
      {
        title: {
          ar: "خروج مفحوص وإدارة آمنة (Inspected Egress & Bastion)",
          en: "Inspected egress and secure management",
        },
        paragraphs: {
          ar: [
            "اجبر خروج شبكات التطبيق عبر جدار محور بقواعد FQDN لوجهات معروفة كتحديثات وحزم وواجهات دفع، وارفض الباقي وسجل المحاولات، فينكشف تسريب بيانات أو برمجية خبيثة تتصل بخادمها. إدارة آلات عبر Bastion بهوية Entra وتسجيل جلسة، ووصول مطورين عن بعد بـVPN نقطة لموقع ووصول مشروط لا بمنافذ مفتوحة. كل مسار دخول وخروج معروف وموثق ومراقب هو تعريف شبكة مؤسسية ناضجة.",
          ],
          en: [
            "Force app subnet egress through a hub firewall with FQDN rules for known destinations such as updates, packages, and payment APIs, deny and log the rest, exposing data exfiltration or malware calling home. Manage VMs via Bastion with Entra identity and session recording, remote developers via point-to-site VPN and Conditional Access, never open ports. Every ingress and egress path known, documented, and monitored defines a mature enterprise network.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az network firewall list -g rg-network --output table\naz network bastion list -g rg-network --output table\naz monitor log-analytics query --workspace $ID --analytics-query "AzureDiagnostics | take 5"',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الاتصال الهجين والروابط الخاصة: VPN وExpressRoute وPrivate Link.",
            en: "A runnable, reviewable practical example for: Hybrid connectivity and private links: VPN, ExpressRoute, and Private Link.",
          },
          expectedOutput: "fw-hub  Succeeded",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "خروج إنترنت حر من كل تطبيق قناة تسريب وقيادة برمجيات خبيثة مفتوحة.",
            en: "Free internet egress from every app is an open exfiltration and malware command channel.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقطة نهاية خاصة ووصول عام مفتوح",
          en: "Mistake: Private Endpoint with public access open",
        },
        body: {
          ar: "يبقى باب إنترنت للخدمة؛ عطّل العام بعد اختبار الخاص وDNS.",
          en: "An internet door to the service remains; disable public after testing private and DNS.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DNS خاص غير مرتبط بشبكة التطبيق",
          en: "Mistake: private DNS not linked to app VNet",
        },
        body: {
          ar: "يحل الاسم لعنوان عام أو يفشل؛ اربط المنطقة بكل شبكة مستهلكة ومحور.",
          en: "Name resolves public or fails; link the zone to every consumer VNet and hub.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ExpressRoute وحيد بلا احتياطي مختبر",
          en: "Mistake: single ExpressRoute without tested backup",
        },
        body: {
          ar: "عطل مزود أو صيانة يقطع مقرًا كاملًا؛ مسار ثانٍ وتمرين سقوط.",
          en: "Provider outage or maintenance cuts headquarters; second path and failure drill.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اربط مقرًا وفرعين (Connect HQ and Branches)",
          en: "Exercise: connect headquarters and branches",
        },
        prompt: {
          ar: "مقر رئيسي وفرعان صغيران وبنك حساس أداء: اختر VPN وExpressRoute ومحورًا واحتياطيًا وبرر.",
          en: "Headquarters, two small branches, performance-sensitive banking: choose VPN, ExpressRoute, hub, backup, justify.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nHub VNet: firewall, Bastion, DNS, VPN gateway active-active\nHQ + bank workload -> ExpressRoute dual circuit, VPN backup\nBranches -> site-to-site VPN to hub, spokes per environment\nTest: drop primary path in maintenance window, measure failover\nEOF",
          explanation: {
            ar: "اتصال هجين بأداء واحتياطي بحسب حساسية كل موقع.",
            en: "Hybrid connectivity with performance and backup by site sensitivity.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اجعل قاعدة خاصة تمامًا (Make a Database Fully Private)",
          en: "Exercise: make a database fully private",
        },
        prompt: {
          ar: "قاعدة Azure SQL عامة: أنشئ نقطة نهاية خاصة وDNS خاصًا واختبر من التطبيق ثم عطّل الوصول العام.",
          en: "A public Azure SQL database: create Private Endpoint and private DNS, test from app, disable public access.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az network private-endpoint create -g rg-shop-prod -n pe-sql-shop \\\n  --vnet-name vnet-shop-prod --subnet snet-data \\\n  --private-connection-resource-id $SQL_ID --group-id sqlServer --connection-name conn\n# link privatelink.database.windows.net to app VNet, test nslookup + connection\naz sql server update -g rg-shop-prod -n sql-shop --enable-public-network false",
          explanation: {
            ar: "قاعدة بلا باب إنترنت واسم يحل خاصًا من التطبيق.",
            en: "A database with no internet door and a name resolving privately from the app.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VPN سريع رخيص عبر إنترنت مشفر، وExpressRoute خاص متوقع الأداء.",
      "Private Endpoint عنوان خاص لخدمة PaaS مع إغلاق وصولها العام.",
      "DNS خاص نصف نجاح كل اتصال خاص.",
      "جدار محور يفحص خروجًا، وباستيون يدير بلا منافذ مكشوفة.",
      "كل مسار احتياطي يُختبر قبل أن يحتاجه عطل حقيقي.",
    ],
    takeawaysEn: [
      "VPN is fast and cheap over encrypted internet; ExpressRoute is private predictable performance.",
      "Private Endpoint gives PaaS a private address with public access closed.",
      "Private DNS is half of every private connection success.",
      "Hub firewall inspects egress; Bastion manages with no exposed ports.",
      "Every backup path is tested before a real outage needs it.",
    ],
    glossary: [
      {
        term: "بوابة شبكة افتراضية خاصة (VPN Gateway)",
        definition: {
          ar: "بوابة نفق IPsec مشفر بين مقر وAzure عبر إنترنت.",
          en: "Encrypted IPsec tunnel gateway between headquarters and Azure over internet.",
        },
      },
      {
        term: "الخط الخاص (ExpressRoute)",
        definition: {
          ar: "خط اتصال خاص عبر مزود لعمود مايكروسوفت الفقري.",
          en: "Private provider line to the Microsoft backbone.",
        },
      },
      {
        term: "الربط الخاص (Private Link)",
        definition: {
          ar: "تقنية وصول خاص لخدمات Azure بعناوين شبكتك.",
          en: "Private access technology to Azure services with your VNet addresses.",
        },
      },
      {
        term: "نقطة نهاية خاصة (Private Endpoint)",
        definition: {
          ar: "واجهة شبكة بعنوان خاص داخل شبكتك لخدمة PaaS.",
          en: "Network interface with private address in your VNet for a PaaS service.",
        },
      },
      {
        term: "جدار ناري Azure (Azure Firewall)",
        definition: {
          ar: "جدار مركزي مفحوص لقواعد شبكة وتطبيق وFQDN.",
          en: "Central inspected firewall for network, application, FQDN rules.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: hybrid and private connectivity\naz network vnet-gateway list -g rg-network --output table\naz network private-endpoint list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "بنك يحتاج زمن استجابة متوقعًا واتصالًا لا يمر بالإنترنت العام لمقره. الاختيار؟",
        questionEn:
          "A bank needs predictable latency and a headquarters connection avoiding public internet. Choice?",
        optionsAr: [
          "VPN فقط عبر إنترنت منزلي",
          "ExpressRoute عبر مزود مع VPN احتياطي مختبر",
          "عنوان عام لقاعدة البيانات",
          "تناظر شبكات سحابية فقط",
        ],
        optionsEn: [
          "VPN only over home internet",
          "ExpressRoute through a provider with tested VPN backup",
          "Public database address",
          "Cloud VNet peering only",
        ],
        answer: 1,
        explanationAr:
          "الخط الخاص أداء متوقع وتنظيم، والاحتياطي يحمي من عطل مزود.",
        explanationEn:
          "Private line gives predictable performance and regulation; backup guards provider failure.",
      },
      {
        questionAr:
          "تطبيق يجب أن يصل لخزنة مفاتيح بلا أي وصول عام للخزنة. الآلية؟",
        questionEn:
          "An app must reach Key Vault with no public vault access at all. Mechanism?",
        optionsAr: [
          "جدار NSG على التطبيق فقط",
          "مفتاح خزنة أطول",
          "رابط SAS عام",
          "نقطة نهاية خاصة وDNS خاص ثم تعطيل الوصول العام",
        ],
        optionsEn: [
          "Only app NSG",
          "Longer vault key",
          "Public SAS link",
          "Private Endpoint and private DNS, then disable public access",
        ],
        answer: 3,
        explanationAr:
          "Private Link يعطي الخزنة عنوانًا خاصًا داخل شبكتك ويغلق باب الإنترنت.",
        explanationEn:
          "Private Link gives the vault a private address in your VNet and closes the internet door.",
      },
      {
        questionAr:
          "نقطة نهاية خاصة أُنشئت لكن التطبيق يحل اسم القاعدة لعنوان عام. السبب الأرجح؟",
        questionEn:
          "A Private Endpoint exists but the app resolves the database name to a public address. Likeliest cause?",
        optionsAr: [
          "منطقة DNS الخاصة غير مرتبطة بشبكة التطبيق أو سجلها ناقص",
          "قرص الآلة ممتلئ",
          "شهادة TLS منتهية",
          "حجم آلة صغير",
        ],
        optionsEn: [
          "Private DNS zone not linked to app VNet or record missing",
          "VM disk full",
          "TLS certificate expired",
          "Small VM size",
        ],
        answer: 0,
        explanationAr:
          "DNS الخاص نصف الاتصال الخاص وربطه بكل شبكة مستهلكة شرط.",
        explanationEn:
          "Private DNS is half of private connectivity; linking every consumer VNet is required.",
      },
      {
        questionAr:
          "فرع صغير يحتاج ربطًا سريعًا رخيصًا هذا الأسبوع بأداء إنترنت مقبول. الاختيار؟",
        questionEn:
          "A small branch needs fast cheap connection this week with acceptable internet performance. Choice?",
        optionsAr: [
          "ExpressRoute بمهلة أسابيع",
          "لا ربط، بريد ملفات",
          "VPN موقع لموقع إلى شبكة محور",
          "منافذ إدارة مفتوحة",
        ],
        optionsEn: [
          "ExpressRoute with weeks lead time",
          "No link, email files",
          "Site-to-site VPN to a hub VNet",
          "Open management ports",
        ],
        answer: 2,
        explanationAr: "VPN أسرع إنشاء وأرخص لفرع صغير غير حساس أداء.",
        explanationEn:
          "VPN is fastest and cheapest for a small non-performance-sensitive branch.",
      },
    ],
  },
  {
    slug: "azure-dns-front-door-cdn",
    titleAr:
      "DNS وتوزيع المحتوى العالمي: Azure DNS وFront Door وCDN وشهادات TLS (DNS, Front Door, CDN & TLS)",
    titleEn:
      "DNS and global content delivery: Azure DNS, Front Door, CDN, and TLS certificates",
    summaryAr:
      "أسماء وتسليم عالمي: مناطق Azure DNS وسجلاتها، وDNS خاص للموارد الداخلية، وAzure Front Door بتخزين مؤقت (Caching) وتوجيه أقرب منطقة سليمة، وشبكة توزيع محتوى (CDN)، وشهادات TLS من خزنة مفاتيح بتجديد تلقائي، وحماية WAF عند الحافة.",
    summaryEn:
      "Names and global delivery: Azure DNS zones and records, private DNS for internal resources, Azure Front Door with caching and nearest-healthy-Region routing, CDN, TLS certificates from Key Vault with auto-renewal, and edge WAF protection.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/dns/dns-overview",
    prerequisitesAr: [
      "إكمال وحدة الأساس والهوية والحوكمة والحوسبة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the foundations, identity, governance, and compute unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "إدارة منطقة DNS وسجلات A وCNAME وTXT وMX بلا قطع خدمة.",
      "التمييز بين DNS عام وخاص وربط مناطق خاصة بشبكات مستهلكة.",
      "ضبط Front Door بتخزين مؤقت وقواعد مسار وفحص صحة مناطق.",
      "اختيار CDN لمحتوى ثابت وFront Door لتطبيق عالمي ديناميكي.",
      "أتمتة شهادات TLS وتجديدها وتنبيه قبل انتهائها.",
    ],
    objectivesEn: [
      "Manage a DNS zone and A, CNAME, TXT, MX records without outage.",
      "Distinguish public and private DNS and link private zones to consumer VNets.",
      "Configure Front Door caching, route rules, and Region health probes.",
      "Choose CDN for static content and Front Door for global dynamic apps.",
      "Automate TLS certificates, renewal, and pre-expiry alerts.",
    ],
    explanationAr: [
      "Azure DNS خدمة أسماء موثوقة (Authoritative DNS) لمناطقك العامة: سجلات A لعنوان IPv4 وAAAA لIPv6 وCNAME لاسم بديل وTXT للتحقق وSPF وMX للبريد وCAA لجهات إصدار شهادات مسموحة. قيمة TTL مدة تخزين إجابة عند محللات العالم: قصيرة قبل تغيير مخطط لتسريع انتشار، وطويلة لاستقرار وكلفة أقل. نقل منطقة بلا خفض TTL مسبقًا يجعل تغييرًا بسيطًا انتظارًا عالميًا طويلًا.",
      "مناطق DNS خاصة (Private DNS Zones) تحل أسماء موارد خاصة داخل شبكات افتراضية مرتبطة فقط، كقاعدة بنقطة نهاية خاصة أو خدمة داخلية باسم ثابت. ربط منطقة بشبكة محور لا يكفي متحدثين ما لم يرتبطوا أو يمر DNS عبر محلل خاص مركزي (DNS Private Resolver) يربط محليًا وسحابيًا. اسم واحد قد يحل عامًا خارجًا وخاصًا داخلًا بتصميم مقصود يجب توثيقه حتى لا يبدو تناقضًا عند تشخيص.",
      "Azure Front Door واجهة عالمية عند الحافة لHTTP وHTTPS: تخزين محتوى ثابت (Caching) قرب مستخدمين، وضغط، وتوجيه كل طلب لأقرب منطقة خلفية سليمة بفحص صحة، وقواعد إعادة كتابة وتوجيه، وWAF عالمي. محتوى ديناميكي لا يُخزن لكنه يستفيد من اتصال حافة سريع وTLS منتهٍ قريبًا ومسار عمود فقري لمايكروسوفت بدل إنترنت عام متعرج. مفاتيح تخزين مؤقت خاطئة قد تسرّب صفحة مستخدم لآخر، فلا تخزن محتوى خاصًا أبدًا.",
      "شبكة توزيع محتوى Azure (Azure CDN) تركز على تسليم ثابت عالي الحجم كفيديو وبرمجيات وصور بملفات تعريف تخزين وقواعد انتهاء وتطهير (Purge). Front Door أوسع تطبيقًا عالميًا بتوجيه ديناميكي وWAF وفحص مناطق، وكثير من الأنظمة تستخدم Front Door وحده لواجهة ويب عالمية. شهادات TLS لاسمك المخصص من خزنة مفاتيح أو شهادة مدارة (Managed Certificate) بتجديد تلقائي وتنبيه انتهاء، لأن شهادة منتهية عند الحافة تسقط العالم كله دفعة واحدة.",
    ],
    explanationEn: [
      "Azure DNS is authoritative DNS for your public zones: A for IPv4, AAAA for IPv6, CNAME for alias, TXT for verification and SPF, MX for mail, CAA for allowed certificate issuers. TTL is how long resolvers cache an answer: short before a planned change for fast propagation, long for stability and lower cost. Moving a zone without lowering TTL first turns a simple change into a long global wait.",
      "Private DNS Zones resolve private resource names inside linked VNets only, such as a database Private Endpoint or internal service by stable name. Linking a zone to hub does not serve spokes unless they link or DNS flows through a central DNS Private Resolver bridging on-premises and cloud. One name may resolve public outside and private inside by intentional design that must be documented so diagnosis does not see contradiction.",
      "Azure Front Door is a global edge front for HTTP and HTTPS: caching static content near users, compression, routing each request to nearest healthy backend Region by health probes, rewrite and redirect rules, and global WAF. Dynamic content is not cached but benefits from fast edge connection, nearby TLS termination, and Microsoft backbone path instead of winding public internet. Wrong cache keys can leak one user page to another; never cache private content.",
      "Azure CDN focuses on high-volume static delivery such as video, software, and images with caching profiles, expiry, and purge. Front Door is broader global application routing with dynamic routing, WAF, and Region probes, and many systems use Front Door alone for a global web front. TLS certificates for your custom domain come from Key Vault or managed certificates with auto-renewal and expiry alerts, because an expired edge certificate drops the whole world at once.",
    ],
    sections: [
      {
        title: {
          ar: "نقل DNS وتغييرات آمنة (Safe DNS Changes)",
          en: "Safe DNS changes and migration",
        },
        paragraphs: {
          ar: [
            "قبل نقل منطقة أو تغيير وجهة إنتاج: اخفض TTL قبلها بيوم، ووثق كل سجل حالي بلقطة، وغيّر في نافذة مراقبة، وتحقق من محللات خارجية متعددة لا من جهازك المخزن مؤقتًا. سجلات تحقق TXT وCAA وSPF وDKIM وDMARC تحمي بريدًا وشهادات، وحذفها العرضي أثناء تنظيف منطقة يكسر بريدًا وشهادات بصمت. عامل منطقة DNS كشيفرة إنتاج: مراجعة ونسخ احتياطي وسجل تغيير.",
          ],
          en: [
            "Before moving a zone or changing production destination: lower TTL a day ahead, snapshot every current record, change in a monitored window, verify from multiple external resolvers not your caching device. TXT verification, CAA, SPF, DKIM, and DMARC records protect mail and certificates; accidentally deleting them while cleaning a zone silently breaks mail and certificates. Treat a DNS zone as production code: review, backup, change log.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az network dns zone list -g rg-dns --output table\naz network dns record-set list -g rg-dns -z example.com --output table\naz network dns record-set a update -g rg-dns -z example.com -n www --set ttl=300",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: DNS وتوزيع المحتوى العالمي: Azure DNS وFront Door وCDN وشهادات TLS.",
            en: "A runnable, reviewable practical example for: DNS and global content delivery: Azure DNS, Front Door, CDN, and TLS certificates.",
          },
          expectedOutput: "www  ttl 300",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "TTL طويل قبل تغيير عاجل يجعل إصلاحك صحيحًا وغير مرئي للعالم ساعات.",
            en: "Long TTL before an urgent change makes your fix correct and invisible to the world for hours.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي تسليم عالمي؟ (Decision Guide)",
            en: "Decision: which global delivery?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Azure DNS فقط",
                "أسماء موثوقة وتوجيه بسيط",
                "لا تخزين ولا WAF ولا فحص تطبيق",
              ],
              cellsEn: [
                "Azure DNS only",
                "Authoritative names, simple routing",
                "No cache, WAF, or app probes",
              ],
            },
            {
              cellsAr: [
                "Front Door",
                "تطبيق ويب عالمي ديناميكي وثابت وWAF",
                "كلفة وتعقيد قواعد حافة",
              ],
              cellsEn: [
                "Front Door",
                "Global dynamic and static web app with WAF",
                "Edge rule cost and complexity",
              ],
            },
            {
              cellsAr: [
                "Azure CDN",
                "ثابت عالي حجم كفيديو وبرمجيات",
                "لا توجيه تطبيق ديناميكي كامل",
              ],
              cellsEn: [
                "Azure CDN",
                "High-volume static like video and software",
                "No full dynamic app routing",
              ],
            },
            {
              cellsAr: [
                "DNS خاص",
                "أسماء موارد داخلية خاصة داخل شبكات",
                "لا يخدم إنترنت عامًا",
              ],
              cellsEn: [
                "Private DNS",
                "Internal private resource names inside VNets",
                "Does not serve public internet",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تخزين مؤقت آمن عند الحافة (Safe Edge Caching)",
          en: "Safe edge caching",
        },
        paragraphs: {
          ar: [
            "خزّن صورًا وCSS وJavaScript وفيديو بعناوين إصدارية وبصمات محتوى فلا تحتاج تطهيرًا عند كل نشر، واضبط انتهاء طويلًا لها وقصيرًا أو منعًا لHTML ديناميكي وAPI خاص. قواعد Front Door تفصل مسارات ثابتة عن ديناميكية، وتطهير (Purge) عند خطأ نشر بمسار محدد لا كل شيء. راقب نسبة إصابة ذاكرة (Cache Hit Ratio) وزمن أصل (Origin Latency) لتعرف إن كانت الحافة تعمل أو مجرد طبقة إضافية.",
          ],
          en: [
            "Cache images, CSS, JavaScript, and video with versioned fingerprinted URLs so no purge is needed each deploy, long expiry for them and short or no cache for dynamic HTML and private APIs. Front Door rules separate static from dynamic paths, purge on bad deploy by specific path not everything. Watch cache hit ratio and origin latency to know whether the edge works or is merely an extra layer.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az afd route list -g rg-shop-prod --profile-name fd-shop --endpoint-name shop --output table\naz afd endpoint purge -g rg-shop-prod --profile-name fd-shop \\\n  --endpoint-name shop --content-paths "/static/app.css"',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: DNS وتوزيع المحتوى العالمي: Azure DNS وFront Door وCDN وشهادات TLS.",
            en: "A runnable, reviewable practical example for: DNS and global content delivery: Azure DNS, Front Door, CDN, and TLS certificates.",
          },
          expectedOutput: "Purge  Succeeded",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "تخزين صفحة حساب خاصة عند الحافة قد يعرضها لمستخدم آخر؛ امنع تخزين الخاص صراحة.",
            en: "Caching a private account page at the edge may show it to another user; explicitly prevent private caching.",
          },
        },
      },
      {
        title: {
          ar: "شهادات ونطاقات مخصصة (Certificates & Custom Domains)",
          en: "Certificates and custom domains",
        },
        paragraphs: {
          ar: [
            "اربط نطاقًا مخصصًا بتحقق DNS TXT أو CNAME، وشهادة مدارة تجدد تلقائيًا ما دام تحقق النطاق قائمًا، أو شهادة خزنة مفاتيح بسياسة تجديد وتنبيه قبل 30 يومًا. سجل CAA يحدد جهات إصدار مسموحة فيمنع شهادة احتيالية لنطاقك. اختبر سلسلة شهادة واسم مضيف وTLS حديثًا من خارج شبكتك، وراقب انتهاء كل شهادة في مخزون مركزي لا ذاكرة مهندس واحد.",
          ],
          en: [
            "Bind a custom domain with DNS TXT or CNAME validation and a managed certificate auto-renewing while domain validation stands, or a Key Vault certificate with renewal policy and 30-day alert. A CAA record limits allowed issuers, preventing fraudulent certificates for your domain. Test certificate chain, hostname, and modern TLS from outside your network, and monitor every certificate expiry in a central inventory, not one engineer memory.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az afd custom-domain list -g rg-shop-prod --profile-name fd-shop --output table\naz keyvault certificate list --vault-name kv-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: DNS وتوزيع المحتوى العالمي: Azure DNS وFront Door وCDN وشهادات TLS.",
            en: "A runnable, reviewable practical example for: DNS and global content delivery: Azure DNS, Front Door, CDN, and TLS certificates.",
          },
          expectedOutput: "shop.example.com  Approved",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "شهادة مدارة بتجديد تلقائي أفضل من تذكير تقويم ينساه فريق مشغول.",
            en: "A managed auto-renewing certificate beats a calendar reminder a busy team forgets.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين محتوى خاص عند الحافة",
          en: "Mistake: caching private content at the edge",
        },
        body: {
          ar: "صفحة مستخدم قد تصل لآخر بمفتاح ذاكرة خاطئ؛ امنع تخزين خاص وAPI مصادق.",
          en: "One user page may reach another with a wrong cache key; prevent private and authenticated API caching.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير DNS بـTTL طويل دون خفض مسبق",
          en: "Mistake: DNS change with long TTL and no prior lowering",
        },
        body: {
          ar: "إصلاح صحيح لا يراه العالم ساعات؛ اخفض TTL قبل تغيير مخطط.",
          en: "A correct fix invisible for hours; lower TTL before planned change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة TLS يدوية بلا تنبيه انتهاء",
          en: "Mistake: manual TLS certificate with no expiry alert",
        },
        body: {
          ar: "تسقط واجهة عالمية فجأة؛ شهادة مدارة أو خزنة بتجديد وتنبيه.",
          en: "A global front drops suddenly; managed or Key Vault certificate with renewal and alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم تسليم متجر عالمي (Global Store Delivery)",
          en: "Exercise: design global store delivery",
        },
        prompt: {
          ar: "صور وفيديو وصفحات ديناميكية وAPI خاص ومنطقتان: قواعد Front Door وتخزين وشهادة وDNS.",
          en: "Images, video, dynamic pages, private API, two Regions: Front Door rules, caching, certificate, DNS.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nFront Door: /static/* cache 30d fingerprinted, /api/* no-cache, HTML 60s\nOrigins: UAE North primary, West Europe secondary, health /healthz\nCustom domain + managed TLS, CAA record, WAF prevention\nEOF",
          explanation: {
            ar: "تسليم عالمي سريع بلا تسريب محتوى خاص.",
            en: "Fast global delivery without leaking private content.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انقل منطقة DNS بأمان (Migrate DNS Zone Safely)",
          en: "Exercise: migrate a DNS zone safely",
        },
        prompt: {
          ar: "خطط نقل منطقة إنتاج لمزود جديد بلا قطع بريد أو موقع: TTL ولقطة وتحقق وتراجع.",
          en: "Plan moving a production zone to a new provider without cutting mail or site: TTL, snapshot, verification, rollback.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nT-24h: lower TTL to 300, export all records incl MX/TXT/CAA\nT-0: create zone, verify records, switch nameservers at registrar\nMonitor external resolvers + mail flow; rollback = old nameservers\nEOF",
          explanation: {
            ar: "نقل DNS كعملية إنتاج مراقبة قابلة للتراجع.",
            en: "DNS migration as a monitored, reversible production operation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DNS عام لأسماء إنترنت وخاص لموارد داخلية مرتبطة بشبكات.",
      "TTL يقرر سرعة انتشار كل تغيير DNS.",
      "Front Door تطبيق عالمي وحافة وWAF، وCDN ثابت عالي حجم.",
      "لا تخزن محتوى خاصًا عند الحافة أبدًا.",
      "شهادات TLS مدارة التجديد بتنبيه انتهاء مركزي.",
    ],
    takeawaysEn: [
      "Public DNS for internet names, private for internal resources linked to VNets.",
      "TTL decides propagation speed of every DNS change.",
      "Front Door is global app, edge, WAF; CDN is high-volume static.",
      "Never cache private content at the edge.",
      "TLS certificates auto-renew with central expiry alerts.",
    ],
    glossary: [
      {
        term: "خدمة أسماء Azure (Azure DNS)",
        definition: {
          ar: "خدمة أسماء موثوقة لمناطق عامة وسجلاتها.",
          en: "Authoritative name service for public zones and records.",
        },
      },
      {
        term: "منطقة DNS خاصة (Private DNS Zone)",
        definition: {
          ar: "أسماء موارد خاصة تحل داخل شبكات مرتبطة فقط.",
          en: "Private resource names resolving inside linked VNets only.",
        },
      },
      {
        term: "الباب الأمامي العالمي (Front Door)",
        definition: {
          ar: "واجهة HTTP عالمية عند الحافة بتخزين وتوجيه وWAF.",
          en: "Global edge HTTP front with caching, routing, WAF.",
        },
      },
      {
        term: "شبكة توزيع محتوى (CDN)",
        definition: {
          ar: "شبكة توزيع محتوى ثابت قرب مستخدمين عالميًا.",
          en: "Content delivery network for static content near global users.",
        },
      },
      {
        term: "مدة بقاء إجابة DNS (TTL)",
        definition: {
          ar: "مدة تخزين إجابة DNS عند محللات العالم.",
          en: "How long resolvers cache a DNS answer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: DNS and Front Door at a glance\naz network dns zone list -g rg-dns --output table\naz afd profile list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "متجر عالمي ديناميكي بمنطقتين يحتاج توجيه أقرب منطقة سليمة وحماية WAF وتخزين ثابت. الاختيار؟",
        questionEn:
          "A global dynamic store in two Regions needs nearest-healthy routing, WAF, static caching. Choice?",
        optionsAr: [
          "Azure DNS فقط",
          "CDN ثابت فقط",
          "Azure Front Door أمام المنطقتين",
          "عنوان IP واحد",
        ],
        optionsEn: [
          "Azure DNS only",
          "Static CDN only",
          "Azure Front Door before both Regions",
          "One IP address",
        ],
        answer: 2,
        explanationAr:
          "Front Door يجمع توجيهًا ديناميكيًا عالميًا وحافة وWAF وفحص مناطق.",
        explanationEn:
          "Front Door combines global dynamic routing, edge, WAF, Region probes.",
      },
      {
        questionAr:
          "صفحة حساب مستخدم ظهرت لمستخدم آخر بعد تفعيل تخزين حافة. السبب والإصلاح؟",
        questionEn:
          "A user account page appeared to another user after enabling edge caching. Cause and fix?",
        optionsAr: [
          "تخزين محتوى خاص بمفتاح ذاكرة غير آمن؛ امنع تخزين خاص وAPI مصادق صراحة",
          "شهادة TLS منتهية",
          "TTL DNS طويل",
          "منطقة بعيدة",
        ],
        optionsEn: [
          "Private content cached with unsafe cache key; explicitly prevent private and authenticated API caching",
          "Expired TLS certificate",
          "Long DNS TTL",
          "Far Region",
        ],
        answer: 0,
        explanationAr: "الحافة للثابت العام فقط، والخاص لا يُخزن أبدًا.",
        explanationEn:
          "Edge is for public static only; private content is never cached.",
      },
      {
        questionAr:
          "تغيير وجهة موقع عاجل لم ينتشر عالميًا بعد ساعات رغم صحة سجل جديد. العامل الأرجح؟",
        questionEn:
          "An urgent site destination change has not propagated globally after hours despite a correct new record. Likeliest factor?",
        optionsAr: [
          "قرص خادم ممتلئ",
          "WAF يحظر DNS",
          "شهادة مدارة",
          "TTL طويل مخزن عند محللات العالم ولم يُخفض قبل التغيير",
        ],
        optionsEn: [
          "Full server disk",
          "WAF blocks DNS",
          "Managed certificate",
          "Long TTL cached at world resolvers, not lowered before change",
        ],
        answer: 3,
        explanationAr: "TTL مدة بقاء إجابة قديمة عند المحللات حتى انتهائها.",
        explanationEn:
          "TTL is how long the old answer lives at resolvers until expiry.",
      },
      {
        questionAr:
          "تطبيق داخلي لا يحل اسم قاعدة خاصة رغم وجود نقطة نهاية خاصة. فحص أول؟",
        questionEn:
          "An internal app cannot resolve a private database name despite a Private Endpoint. First check?",
        optionsAr: [
          "حجم آلة التطبيق",
          "منطقة DNS الخاصة مرتبطة بشبكة التطبيق وسجل نقطة النهاية موجود",
          "فئة تخزين الصور",
          "سجل MX للبريد",
        ],
        optionsEn: [
          "App VM size",
          "Private DNS zone linked to app VNet and endpoint record present",
          "Image storage tier",
          "Mail MX record",
        ],
        answer: 1,
        explanationAr: "الاسم الخاص يحل فقط داخل شبكات مرتبطة بمنطقته.",
        explanationEn:
          "A private name resolves only inside VNets linked to its zone.",
      },
    ],
  },
  {
    slug: "azure-sql-cosmos-db-cache",
    titleAr:
      "قواعد بيانات Azure: SQL وCosmos DB وذاكرة Redis (Azure SQL, Cosmos DB & Redis Cache)",
    titleEn: "Azure databases: SQL, Cosmos DB, and Redis cache",
    summaryAr:
      "بيانات مُدارة في Azure: قاعدة Azure SQL (Azure SQL Database) ومثيل مُدار (Managed Instance)، وCosmos DB متعدد النماذج عالمي التوزيع، وذاكرة Azure Cache for Redis، مع توافر عالٍ ونسخ جغرافي واسترداد نقطة زمنية (Point-in-Time Restore) واتصال بهوية مُدارة بلا أسرار.",
    summaryEn:
      "Managed data in Azure: Azure SQL Database and Managed Instance, globally distributed multi-model Cosmos DB, and Azure Cache for Redis, with high availability, geo-replication, point-in-time restore, and managed-identity connections without secrets.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/azure-sql/database/sql-database-paas-overview",
    prerequisitesAr: [
      "إكمال وحدة الأساس والهوية والحوكمة والحوسبة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the foundations, identity, governance, and compute unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "اختيار Azure SQL أو Managed Instance أو Cosmos DB بحسب نموذج بيانات.",
      "ضبط مستوى خدمة وحساب vCore أو DTU وتوسع وتوقف تلقائي.",
      "تفعيل توافر منطقي ونسخ جغرافي واسترداد نقطة زمنية.",
      "تصميم مفاتيح تقسيم Cosmos DB واتساق (Consistency) ووحدات طلب RU.",
      "استخدام Redis ذاكرة تخزين مؤقت وجلسات بلا فقد بيانات حاسمة.",
    ],
    objectivesEn: [
      "Choose Azure SQL, Managed Instance, or Cosmos DB by data model.",
      "Set service tier, vCore or DTU compute, scaling, and auto-pause.",
      "Enable zone redundancy, geo-replication, and point-in-time restore.",
      "Design Cosmos DB partition keys, consistency, and request units.",
      "Use Redis for cache and sessions without losing critical data.",
    ],
    explanationAr: [
      "قاعدة Azure SQL (Azure SQL Database) SQL Server مُدارة كخدمة PaaS: تحديثات ونسخ احتياطي وتوافر من مايكروسوفت، وأنت تصمم مخططًا واستعلامات وفهارس. نماذج شراء: vCore يفصل حسابًا وتخزينًا بدقة، وDTU حزمة مجمعة أبسط، وبلا خادم (Serverless) يتوسع ويتوقف عند خمول لعبء متقطع. مثيل Azure SQL المُدار (Managed Instance) توافق شبه كامل مع SQL Server محلي وشبكة خاصة لترحيل أنظمة قديمة بلا إعادة كتابة.",
      "توافر Azure SQL طبقات: تكرار منطقي (Zone Redundant) عبر مناطق توافر لنجاة عطل مركز، ونسخ جغرافي نشط (Active Geo-Replication) لقاعدة ثانوية قابلة قراءة في منطقة أخرى وفشل يدوي أو مجموعات فشل تلقائي (Failover Groups) باسم مستمع ثابت. نسخ احتياطي تلقائي باسترداد نقطة زمنية (Point-in-Time Restore) لأي لحظة ضمن احتفاظ، واحتفاظ طويل الأجل (Long-Term Retention) لسنوات قانونية، وكلها تُختبر باسترداد فعلي لا بثقة لوحة.",
      "Cosmos DB قاعدة NoSQL موزعة عالميًا متعددة النماذج: مستندات ومفتاح قيمة ورسم وجدول، بزمن استجابة مللي ثانية ونسخ لمناطق تختارها وكتابة متعددة المناطق عند الحاجة. مفتاح التقسيم (Partition Key) قرار مصيري يوزع بيانات وطلبات؛ مفتاح ساخن كبلد واحد لمعظم مستخدمين يخنق قسمًا واحدًا. مستويات اتساق (Consistency Levels) من قوي إلى نهائي مقايضة صحة مقابل زمن وكلفة، ووحدات طلب (Request Units - RU) عملة إنتاجية تُقاس وتُضبط.",
      "ذاكرة Azure Cache for Redis ذاكرة داخل RAM لبيانات ساخنة: نتائج استعلامات مكلفة وجلسات مستخدمين ولوحات صدارة وحدود معدل، بزمن مللي ثانية. نمط ذاكرة جانبية (Cache-Aside): اقرأ ذاكرة، عند غياب اقرأ قاعدة واملأ ذاكرة بانتهاء (TTL). ذاكرة ليست مصدر حقيقة؛ إخلاؤها أو عطلها يجب أن يبطئ التطبيق لا يفقد بيانات، وبيانات حساسة فيها بتشفير وشبكة خاصة وصلاحيات هوية.",
    ],
    explanationEn: [
      "Azure SQL Database is managed SQL Server as PaaS: patching, backup, availability from Microsoft; you design schema, queries, indexes. Purchasing models: vCore separates compute and storage precisely, DTU is a simpler bundled unit, Serverless scales and auto-pauses for intermittent load. Azure SQL Managed Instance gives near-full on-premises SQL Server compatibility and private networking to migrate legacy systems without rewrite.",
      "Azure SQL availability is layered: zone redundancy across AZs surviving facility failure, active geo-replication to a readable secondary in another Region with manual failover or failover groups under a stable listener name. Automatic backup with point-in-time restore to any moment within retention, long-term retention for legal years, all tested by real restore, not dashboard trust.",
      "Cosmos DB is a globally distributed multi-model NoSQL database: document, key-value, graph, table, with millisecond latency, replication to chosen Regions, and multi-Region writes when needed. The partition key is a fateful decision distributing data and requests; a hot key such as one country for most users chokes one partition. Consistency levels from strong to eventual trade correctness against latency and cost, and Request Units (RU) are the throughput currency to measure and tune.",
      "Azure Cache for Redis is in-RAM memory for hot data: expensive query results, user sessions, leaderboards, rate limits, at millisecond latency. Cache-aside pattern: read cache, on miss read database and fill cache with TTL. Cache is not a source of truth; its eviction or failure should slow the app, not lose data, and sensitive data there needs encryption, private networking, identity permissions.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار قاعدة بحسب سؤال وصول (Choosing by Access Pattern)",
          en: "Choosing a database by access pattern",
        },
        paragraphs: {
          ar: [
            "ابدأ من استعلاماتك لا من شهرة قاعدة: علاقات ومعاملات ACID وتقارير SQL لقاعدة Azure SQL، ومستندات مرنة وتوزيع عالمي وكتابة ضخمة بمفتاح معروف لـCosmos DB، وبيانات ساخنة متكررة لRedis فوق قاعدة حقيقة. ترحيل SQL Server محلي بميزات عامل وروابط خوادم لمثيل مُدار، وتطبيق سحابي جديد بلا إرث لقاعدة SQL أبسط. قاعدة خاطئة لنموذج وصول تكلف إعادة كتابة لا ترقية حجم.",
          ],
          en: [
            "Start from queries, not database fame: relations, ACID transactions, SQL reporting to Azure SQL; flexible documents, global distribution, huge writes by known key to Cosmos DB; hot repeated data to Redis above a truth database. On-premises SQL Server migration with agent features and linked servers to Managed Instance; new cloud app without legacy to simpler SQL Database. Wrong database for access pattern costs rewrite, not size upgrade.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az sql db list -g rg-shop-prod --server sql-shop --output table\naz cosmosdb list -g rg-shop-prod --output table\naz redis list -g rg-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: قواعد بيانات Azure: SQL وCosmos DB وذاكرة Redis.",
            en: "A runnable, reviewable practical example for: Azure databases: SQL, Cosmos DB, and Redis cache.",
          },
          expectedOutput: "sqldb-shop  Online",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "صمم لاستعلاماتك الحقيقية المقاسة، لا لاستعلامات تتخيلها في عرض تقديمي.",
            en: "Design for your measured real queries, not queries imagined in a slide deck.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي مخزن بيانات؟ (Decision Guide)",
            en: "Decision: which data store?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Azure SQL Database",
                "علاقات ومعاملات وتقارير SQL سحابية",
                "مخطط صارم وترحيلات مدروسة",
              ],
              cellsEn: [
                "Azure SQL Database",
                "Relations, transactions, cloud SQL reporting",
                "Strict schema, careful migrations",
              ],
            },
            {
              cellsAr: [
                "SQL Managed Instance",
                "ترحيل SQL Server محلي بتوافق شبه كامل",
                "أغلى وأبطأ إنشاء من قاعدة مفردة",
              ],
              cellsEn: [
                "SQL Managed Instance",
                "On-premises SQL Server migration, near-full compatibility",
                "Pricier, slower to create than single database",
              ],
            },
            {
              cellsAr: [
                "Cosmos DB",
                "مستندات عالمية وكتابة ضخمة بمفتاح تقسيم",
                "تصميم مفتاح واتساق وRU مصيري",
              ],
              cellsEn: [
                "Cosmos DB",
                "Global documents, huge writes by partition key",
                "Partition, consistency, RU design is fateful",
              ],
            },
            {
              cellsAr: [
                "Redis Cache",
                "بيانات ساخنة وجلسات وحدود معدل",
                "ليس مصدر حقيقة ولا احتفاظ طويل",
              ],
              cellsEn: [
                "Redis Cache",
                "Hot data, sessions, rate limits",
                "Not a source of truth or long retention",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اتصال آمن بهوية وشبكة خاصة (Secure Connection)",
          en: "Secure connection with identity and private network",
        },
        paragraphs: {
          ar: [
            "تطبيق بهوية مُدارة يتصل بقاعدة Azure SQL بمصادقة Entra بلا كلمة مرور في سلسلة اتصال، ونقطة نهاية خاصة تغلق وصولًا عامًا، وجدار قاعدة يرفض كل مصدر إلا شبكة تطبيق. أسرار متبقية في خزنة مفاتيح بتدوير، وTLS إلزامي بأحدث إصدار. صلاحيات قاعدة بأدوار قراءة وكتابة منفصلة لتطبيق وتقارير وترحيل، فحساب تطبيق مخترق لا يحذف جداول بصلاحية مالك قاعدة.",
          ],
          en: [
            "An app with managed identity connects to Azure SQL with Entra authentication, no password in a connection string, a Private Endpoint closes public access, and database firewall rejects every source except the app network. Remaining secrets live in Key Vault with rotation, TLS mandatory at modern version. Database permissions separate read and write roles for app, reporting, and migration, so a compromised app account cannot drop tables with database owner rights.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az sql server update -g rg-shop-prod -n sql-shop --enable-public-network false\naz sql db show -g rg-shop-prod --server sql-shop -n sqldb-shop \\\n  --query "{tier:currentServiceObjectiveName,zoneRedundant:zoneRedundant}"',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: قواعد بيانات Azure: SQL وCosmos DB وذاكرة Redis.",
            en: "A runnable, reviewable practical example for: Azure databases: SQL, Cosmos DB, and Redis cache.",
          },
          expectedOutput: "GeneralPurpose  true",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "سلسلة اتصال بكلمة مرور في إعدادات تطبيق دين أمني يستبدل بهوية مُدارة.",
            en: "A connection string password in app settings is security debt replaced by managed identity.",
          },
        },
      },
      {
        title: {
          ar: "أداء وفهارس واستعلامات (Performance & Indexes)",
          en: "Performance, indexes, and queries",
        },
        paragraphs: {
          ar: [
            "قاعدة بطيئة غالبًا استعلام بلا فهرس أو فهرس بلا استخدام أو إحصاءات قديمة، لا حجم حساب صغير فقط. راقب استعلامات عليا باستهلاك معالج وقراءة (Query Store) وضبط تلقائي (Automatic Tuning) يقترح فهارس وينفذها بحذر. في Cosmos DB راقب استهلاك RU لكل استعلام ومفتاح تقسيم ساخن، وفي Redis نسبة إصابة ذاكرة وذاكرة ممتلئة وإخلاءات. كبّر حسابًا بعد إصلاح استعلام، وإلا اشتريت سرعة لخطأ.",
          ],
          en: [
            "A slow database is usually a query without an index, an unused index, or stale statistics, not only small compute. Watch top queries by CPU and reads in Query Store and automatic tuning suggesting and carefully applying indexes. In Cosmos DB watch RU consumption per query and hot partitions; in Redis cache hit ratio, memory pressure, evictions. Scale compute after fixing the query, or you bought speed for a mistake.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az sql db list-usages -g rg-shop-prod --server sql-shop -n sqldb-shop --output table\naz monitor metrics list --resource $COSMOS_ID --metric TotalRequestUnits --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: قواعد بيانات Azure: SQL وCosmos DB وذاكرة Redis.",
            en: "A runnable, reviewable practical example for: Azure databases: SQL, Cosmos DB, and Redis cache.",
          },
          expectedOutput: "dtu_consumption_percent  42",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "فهرس يصلح استعلامًا أرخص من مضاعفة حساب قاعدة كل شهر.",
            en: "An index fixing a query is cheaper than doubling database compute every month.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة عامة بكلمة مرور في شيفرة",
          en: "Mistake: public database with password in code",
        },
        body: {
          ar: "مسح إنترنت وتسريب مستودع يفتحان بيانات؛ نقطة خاصة وهوية مُدارة وجدار ضيق.",
          en: "Internet scanning and repo leak open data; private endpoint, managed identity, narrow firewall.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح تقسيم Cosmos ساخن",
          en: "Mistake: hot Cosmos partition key",
        },
        body: {
          ar: "قسم واحد يختنق وباقي إنتاجية خاملة؛ مفتاح عالي تعدد وتوزيع متساوٍ.",
          en: "One partition chokes while other throughput idles; high-cardinality evenly distributed key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Redis مصدر حقيقة وحيد",
          en: "Mistake: Redis as sole source of truth",
        },
        body: {
          ar: "إخلاء أو عطل يفقد بيانات لا تعود؛ قاعدة حقيقة دائمة وذاكرة فوقها بانتهاء.",
          en: "Eviction or failure loses data forever; durable truth database with cache above and TTL.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم بيانات متجر (Design Store Data)",
          en: "Exercise: design store data",
        },
        prompt: {
          ar: "طلبات وعملاء وكتالوج عالمي وجلسات ولوحة صدارة: اختر مخزنًا وتوافرًا ونسخًا لكل.",
          en: "Orders, customers, global catalog, sessions, leaderboard: choose store, availability, backup for each.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nOrders/customers -> Azure SQL zone-redundant, geo-replica, PITR 35d\nCatalog -> Cosmos DB partition by category+id, session consistency\nSessions/leaderboard -> Redis cache-aside TTL, SQL remains truth\nApp identity -> Entra auth, private endpoints, no passwords in config\nEOF",
          explanation: {
            ar: "كل بيانات في مخزن يناسب نموذج وصولها وخطر فقدها.",
            en: "Every data type in a store fitting its access pattern and loss risk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استرد قاعدة لنقطة زمنية (Point-in-Time Restore)",
          en: "Exercise: restore a database to a point in time",
        },
        prompt: {
          ar: "حذف خاطئ ظهر بعد ساعتين: استرد نسخة قبل الحذف لخادم جانبي وقارن وادمج بلا إسقاط إنتاج.",
          en: "A wrong deletion surfaced after two hours: restore a pre-deletion copy to a side server, compare, merge without dropping production.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: 'az sql db restore -g rg-shop-prod --server sql-shop -n sqldb-shop-restored \\\n  --source-database sqldb-shop --time "2026-12-28T10:00:00Z"\n# compare row counts, merge missing rows in transaction, verify, drop restored copy',
          explanation: {
            ar: "استرداد جراحي لنقطة زمنية بلا عودة كاملة للوراء.",
            en: "Surgical point-in-time recovery without full rollback.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Azure SQL علاقات ومعاملات مُدارة، وCosmos مستندات عالمية بمفتاح تقسيم.",
      "توافر منطقي ونسخ جغرافي واسترداد نقطة زمنية طبقات حماية.",
      "Redis ذاكرة ساخنة فوق قاعدة حقيقة، لا بديل عنها.",
      "هوية مُدارة ونقطة خاصة تلغيان كلمات مرور ووصولًا عامًا.",
      "أصلح استعلامًا وفهرسًا قبل شراء حساب أكبر.",
    ],
    takeawaysEn: [
      "Azure SQL is managed relations and transactions; Cosmos is global documents by partition key.",
      "Zone redundancy, geo-replication, point-in-time restore are protection layers.",
      "Redis is hot cache above a truth database, not its replacement.",
      "Managed identity and private endpoint remove passwords and public access.",
      "Fix query and index before buying bigger compute.",
    ],
    glossary: [
      {
        term: "قاعدة Azure SQL (Azure SQL Database)",
        definition: {
          ar: "قاعدة SQL Server مُدارة كخدمة PaaS في Azure.",
          en: "Managed SQL Server database as PaaS in Azure.",
        },
      },
      {
        term: "قاعدة كوزموس (Cosmos DB)",
        definition: {
          ar: "قاعدة NoSQL موزعة عالميًا متعددة النماذج.",
          en: "Globally distributed multi-model NoSQL database.",
        },
      },
      {
        term: "مفتاح تقسيم (Partition Key)",
        definition: {
          ar: "خاصية توزع بيانات Cosmos وطلباتها على أقسام.",
          en: "Property distributing Cosmos data and requests across partitions.",
        },
      },
      {
        term: "استرداد نقطة زمنية (PITR)",
        definition: {
          ar: "استرداد قاعدة لأي لحظة ضمن احتفاظ نسخ تلقائي.",
          en: "Restoring a database to any moment within automatic backup retention.",
        },
      },
      {
        term: "ذاكرة ريديس (Redis)",
        definition: {
          ar: "ذاكرة RAM سريعة لتخزين مؤقت وجلسات وحدود معدل.",
          en: "Fast in-RAM memory for caching, sessions, rate limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: managed databases at a glance\naz sql db list -g rg-shop-prod --server sql-shop --output table\naz cosmosdb list -g rg-shop-prod --output table\naz redis list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "طلبات متجر بعلاقات ومعاملات دفع وتقارير SQL. مخزن البيانات الأنسب؟",
        questionEn:
          "Store orders with relations, payment transactions, SQL reporting. Best data store?",
        optionsAr: [
          "Redis وحده",
          "Blob أرشيفي",
          "ملفات على آلة واحدة",
          "قاعدة Azure SQL بتكرار منطقي ونسخ جغرافي",
        ],
        optionsEn: [
          "Redis alone",
          "Archive Blob",
          "Files on one VM",
          "Azure SQL Database with zone redundancy and geo-replication",
        ],
        answer: 3,
        explanationAr: "العلاقات والمعاملات والتقارير قلب SQL المُدارة.",
        explanationEn:
          "Relations, transactions, reporting are managed SQL core.",
      },
      {
        questionAr:
          "كتالوج عالمي بمستندات مرنة وكتابة ضخمة موزعة بمفتاح معروف. الاختيار؟",
        questionEn:
          "Global catalog with flexible documents and huge writes distributed by a known key. Choice?",
        optionsAr: [
          "قاعدة SQL واحدة صغيرة",
          "ذاكرة Redis فقط",
          "Cosmos DB بمفتاح تقسيم عالي التوزيع واتساق مدروس",
          "حاوية Blob عامة",
        ],
        optionsEn: [
          "One small SQL database",
          "Redis cache only",
          "Cosmos DB with well-distributed partition key and considered consistency",
          "Public Blob container",
        ],
        answer: 2,
        explanationAr:
          "Cosmos مصمم لتوزيع عالمي ومستندات وإنتاجية بمفتاح تقسيم.",
        explanationEn:
          "Cosmos is built for global distribution, documents, throughput by partition key.",
      },
      {
        questionAr:
          "جلسات مستخدمين ونتائج استعلام مكلف تتكرر كل ثانية. طبقة التسريع؟",
        questionEn:
          "User sessions and expensive query results repeated every second. Acceleration layer?",
        optionsAr: [
          "حذف قاعدة البيانات",
          "Azure Cache for Redis بنمط ذاكرة جانبية وانتهاء TTL فوق قاعدة حقيقة",
          "قرص HDD أكبر",
          "نسخ جغرافي فقط",
        ],
        optionsEn: [
          "Delete the database",
          "Azure Cache for Redis cache-aside with TTL above a truth database",
          "Bigger HDD disk",
          "Geo-replication only",
        ],
        answer: 1,
        explanationAr:
          "Redis يخدم الساخن بمللي ثانية وقاعدة الحقيقة تحفظ الدائم.",
        explanationEn:
          "Redis serves hot data in milliseconds; truth database keeps durable data.",
      },
      {
        questionAr:
          "حذف خاطئ في قاعدة SQL اكتُشف بعد ساعتين وبيانات جديدة سليمة بعده. استرداد آمن؟",
        questionEn:
          "A wrong SQL deletion discovered after two hours with valid new data after it. Safe recovery?",
        optionsAr: [
          "استرداد نقطة زمنية قبل الحذف لنسخة جانبية ثم مقارنة ودمج المفقود",
          "استبدال إنتاج بنسخة قديمة فورًا",
          "حذف قاعدة وإعادة إنشاء",
          "تجاهل فقد البيانات",
        ],
        optionsEn: [
          "Point-in-time restore before deletion to a side copy, compare and merge missing data",
          "Replace production with old copy immediately",
          "Delete and recreate database",
          "Ignore data loss",
        ],
        answer: 0,
        explanationAr:
          "الاسترداد الجانبي يصلح المفقود بلا محو بيانات جديدة سليمة.",
        explanationEn:
          "Side restore repairs missing data without erasing valid new data.",
      },
    ],
  },
];
