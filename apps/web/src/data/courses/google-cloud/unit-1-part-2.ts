import type { CourseLesson } from "@/data/course-types";

export const googleCloudUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "vpc-networking-firewall",
    titleAr:
      "شبكة VPC: شبكات فرعية ومناطق وجدار ناري وNAT ووصول خاص بلا كشف إنتاج",
    titleEn:
      "VPC networking: subnets, regions, firewall, NAT, and private access without exposing production",
    summaryAr:
      "تصمم شبكة متجر سند في Google Cloud: VPC وشبكات فرعية إقليمية وجدران نارية بوسوم وحسابات خدمة وNAT للخروج ووصول خاص لخدمات، بقاعدة افتراضيًا مغلق وفتح مبرر ضيق.",
    summaryEn:
      "You design the Sanad Store network in Google Cloud: VPC, regional subnets, tag and service-account firewalls, NAT egress, and private service access, default-closed with narrow justified openings.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/vpc/docs",
    prerequisitesAr: [
      "الدرس السابق: Cloud Storage: دلاء (Buckets) وكائنات وطبقات ودورة حياة وروابط موقعة ووصول موحد.",
      "VM وIAM وشبكات أساسية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Cloud Storage: buckets, objects, classes, lifecycle, signed URLs, and uniform access.",
      "VM, IAM, networking basics.",
    ],
    objectivesAr: [
      "تصميم VPC وشبكات فرعية إقليمية بنطاقات IP.",
      "قواعد جدار ناري دخول وخروج بوسوم وحسابات خدمة.",
      "NAT خروج لخاص بلا عنوان عام وارد.",
      "وصول خاص لخدمات Google بلا إنترنت عام.",
      "تشخيص اتصال بسجلات تدفق واختبار مسار.",
    ],
    objectivesEn: [
      "Design VPC and regional subnets with IP ranges.",
      "Ingress/egress firewall rules by tags and service accounts.",
      "NAT egress for private resources without public inbound address.",
      "Private access to Google services without public internet.",
      "Diagnose connectivity with flow logs and path tests.",
    ],
    explanationAr: [
      "VPC شبكة خاصة افتراضية عالمية في Google Cloud تمتد مناطق، وشبكات فرعية (Subnets) إقليمية بنطاقات IP خاصة تضع فيها موارد. فصل بيئات وطبقات بشبكات فرعية وجدران يجعل اختراق طبقة لا يعني شبكة كاملة.",
      "جدار ناري VPC قواعد دخول وخروج بأولوية ومصدر وهدف بوسم شبكة أو حساب خدمة ومنفذ وبروتوكول. افتراضيًا دخول مرفوض ضمنيًا؛ كل فتح مبرر ضيق مصدرًا وهدفًا ومنفذًا وموثق سببًا.",
      "مورد خاص بلا عنوان عام يحتاج خروجًا لتحديثات وواجهات: Cloud NAT يترجم خروجًا فقط بلا قبول وارد. ووصول Google الخاص (Private Google Access) يصل خدمات Google من خاص بلا إنترنت عام.",
      "تقسيم شبكي (Segmentation): ويب عام بموازنة حمل، تطبيق خاص، قاعدة بيانات أخص بلا إنترنت. مهاجم يعبر طبقة يواجه جدارًا آخر؛ دفاع بعمق شبكي لا سور واحد.",
    ],
    explanationEn: [
      "A VPC is a global virtual private network in Google Cloud spanning regions; regional subnets with private IP ranges hold resources. Separating environments and tiers by subnets and firewalls means breaching one tier doesn't mean the whole network.",
      "VPC firewall rules govern ingress and egress by priority, source, target tag or service account, port, protocol. Ingress is implicitly denied by default; every opening is narrowly justified by source, target, port, and documented reason.",
      "A private resource without public address needs egress for updates and APIs: Cloud NAT translates outbound only, accepting no inbound. Private Google Access reaches Google services from private resources without public internet.",
      "Network segmentation: public web via load balancer, private application, even more private database with no internet. An attacker crossing one tier faces another wall; defense in network depth, not one fence.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — شبكة وفرعية وقاعدة ضيقة",
          en: "Start here: an easy example first—network, subnet, narrow rule",
        },
        paragraphs: {
          ar: [
            "أنشئ VPC مخصصة وفرعية أوروبية وقاعدة ويب لوسم فقط. شبكة مصممة لا افتراضية واسعة.",
            "لاحظ: لا قاعدة SSH عالمية؛ إدارة مقيدة منفصلة.",
          ],
          en: [
            "Create a custom VPC, European subnet, and web rule for a tag only. Designed network, not broad default.",
            "Notice: no global SSH rule; management restricted separately.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute networks create sanad-vpc --subnet-mode=custom\ngcloud compute networks subnets create sanad-web-eu \\\n  --network=sanad-vpc --region=europe-west1 --range=10.10.1.0/24\ngcloud compute firewall-rules create sanad-allow-web \\\n  --network=sanad-vpc --allow=tcp:80,tcp:443 \\\n  --target-tags=http-server --source-ranges=0.0.0.0/0",
          explanation: {
            ar: "(1) VPC مخصصة بلا فرعيات تلقائية واسعة. (2-3) فرعية أوروبية بنطاق خاص /24. (4-6) جدار ويب 80 و443 لآلات موسومة فقط من إنترنت؛ هدف ضيق رغم مصدر عام لخدمة عامة مقصودة.",
            en: "(1) Custom VPC without broad auto subnets. (2-3) European subnet, private /24 range. (4-6) Web firewall 80/443 to tagged VMs only from internet; narrow target despite public source for an intended public service.",
          },
          expectedOutput:
            "network sanad-vpc, subnet 10.10.1.0/24, firewall sanad-allow-web created",
        },
        table: {
          title: {
            ar: "قرار: فتح شبكي مبرر؟",
            en: "Decision: justified network opening?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "موقع عام بموازنة حمل",
                "443 لهدف ويب موسوم",
                "خدمة عامة مقصودة ضيقة هدف",
              ],
              cellsEn: [
                "Public site via load balancer",
                "443 to tagged web target",
                "Intended public service, narrow target",
              ],
            },
            {
              cellsAr: ["إدارة SSH", "IAP أو مصدر مقيد فقط", "لا إدارة للعالم"],
              cellsEn: [
                "SSH management",
                "IAP or restricted source only",
                "No world management",
              ],
            },
            {
              cellsAr: ["تطبيق خاص لتحديثات", "NAT خروج فقط", "بلا وارد مكشوف"],
              cellsEn: [
                "Private app updates",
                "NAT egress only",
                "No exposed inbound",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات من تطبيق",
                "منفذ DB من حساب خدمة تطبيق",
                "طبقة لطبقة محددة",
              ],
              cellsEn: [
                "Database from app",
                "DB port from app service account",
                "Specific tier to tier",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "طبقة خاصة وNAT خروج",
          en: "Private tier and NAT egress",
        },
        paragraphs: {
          ar: [
            "فرعية تطبيق بلا عناوين عامة وNAT خروج لتحديثات، وقاعدة بيانات بفرعية أخص لا تقبل إلا من حساب خدمة تطبيق بمنفذها.",
            "خروج NAT لا يعني دخولًا مفتوحًا؛ اتجاه واحد مقصود.",
          ],
          en: [
            "Application subnet without public addresses, NAT egress for updates, database in a more private subnet accepting only from the app service account on its port.",
            "NAT egress doesn't mean open inbound; one intended direction.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute routers create sanad-router --network=sanad-vpc --region=europe-west1\ngcloud compute routers nats create sanad-nat --router=sanad-router \\\n  --region=europe-west1 --auto-allocate-nat-external-ips \\\n  --nat-all-subnet-ip-ranges",
          explanation: {
            ar: "(1) موجه سحابي لNAT في منطقة شبكة. (2-4) NAT بعناوين خارجية آلية لكل فرعيات خروجًا فقط. خاص يحدث ويتصل بواجهات بلا عنوان وارد مكشوف.",
            en: "(1) Cloud Router for NAT in network region. (2-4) NAT with auto external IPs for all subnets, egress only. Private resources update and call APIs without exposed inbound address.",
          },
          expectedOutput: "Cloud NAT sanad-nat created for europe-west1",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: افتراضيًا مغلق وفتح مبرر ضيق",
            en: "Security: default closed, narrow justified openings",
          },
          body: {
            ar: "كل قاعدة جدار بمصدر وهدف ومنفذ وسبب ومالك ومراجعة انتهاء؛ قاعدة واسعة منسية باب خلفي دائم.",
            en: "Every firewall rule with source, target, port, reason, owner, expiry review; a forgotten broad rule is a permanent back door.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص اتصال وسجلات تدفق",
          en: "Connectivity diagnosis and flow logs",
        },
        paragraphs: {
          ar: [
            "عند انقطاع: تحقق مسار وقاعدة جدار ووسم هدف ومصدر ومنفذ وسجل تدفق قبل تغيير عشوائي. تشخيص بطبقات يمنع فتحًا واسعًا يأسًا.",
            "اختبار اتصال (Connectivity Test) يحاكي مسارًا ويشير لقاعدة حاجبة تحديدًا.",
          ],
          en: [
            "On outage: check route, firewall rule, target tag, source, port, and flow logs before random changes. Layered diagnosis prevents desperate broad openings.",
            "Connectivity Test simulates a path and points to the specific blocking rule.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute firewall-rules list --filter='network:sanad-vpc'\ngcloud compute networks subnets describe sanad-web-eu --region=europe-west1",
          explanation: {
            ar: "(1) قواعد جدار شبكة لمراجعة مصدر وهدف ومنفذ. (2) وصف فرعية بنطاق ومنطقة ووصول خاص. أدلة قبل تعديل قاعدة أو فتح أوسع.",
            en: "(1) Network firewall rules reviewing source, target, port. (2) Subnet description with range, region, private access. Evidence before modifying a rule or opening wider.",
          },
          expectedOutput:
            "firewall rules listed with targets and ports for review",
        },
      },
      {
        title: {
          ar: "شبكة خاصة بجدران نارية وNAT ووصول خاص",
          en: "Private network with firewalls, NAT, and private access",
        },
        paragraphs: {
          ar: [
            "VPC شبكة خاصة افتراضية بشبكات فرعية إقليمية وعناوين داخلية، وجدران نارية بقواعد سماح بحسب وسم أو حساب خدمة ومنفذ ومصدر. في الكود قاعدة تسمح ويب لوسم خادم وقاعدة داخلية بين طبقات؛ افتراضي رفض وارد وفتح مقصود دنيا. قاعدة بيانات بلا IP عام ووصول خاص من تطبيق فقط. وNAT يخرج موارد خاصة لإنترنت تحديثات بلا كشف وارد.",
            "وتقسيم شبكات فرعية طبقات وبيئات يحد انتشار اختراق، وسجلات تدفق تشخص وصولًا مرفوضًا وحركة غريبة. ووصول خاص لخدمات Google بلا إنترنت عام يقلل سطحًا وزمنًا. وDNS داخلي بأسماء خدمات. شبكة مصممة بعناوين مستقبلية توسع بلا إعادة ترقيم مؤلمة. أمن شبكة سحابية حدود طبقات واضحة، لا جدار واحد حول كل شيء.",
          ],
          en: [
            "A VPC is a virtual private network with regional subnets and internal addresses, and firewalls with allow rules by tag or service account, port, and source. In the code, a rule allowing web to a server tag and an internal rule between tiers; default inbound deny and minimal intentional opening. A database without public IP and private access from the app only. NAT lets private resources exit to the internet for updates without inbound exposure.",
            "Dividing subnets into tiers and environments limits compromise spread, and flow logs diagnose denied access and strange traffic. Private access to Google services without public internet reduces surface and latency. Internal DNS with service names. A network designed with future addresses expands without painful renumbering. Cloud network security is clear tier boundaries, not one wall around everything.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud compute firewall-rules create allow-web \\\n  --network=default --allow=tcp:80,tcp:443 \\\n  --target-tags=web-server --source-ranges=0.0.0.0/0\ngcloud compute firewall-rules create allow-app-to-db \\\n  --network=default --allow=tcp:5432 \\\n  --target-tags=db-server --source-tags=app-server\n# database: no public IP, app tier only",
          explanation: {
            ar: "قاعدتا جدار بوسوم تفتحان ويب عامًا وقاعدة لتطبيق فقط، فطبقات شبكة بحدود دنيا مقصودة.",
            en: "Two tag-based firewall rules opening public web and database to the app only, so network tiers have minimal intentional boundaries.",
          },
          expectedOutput: "allow-web and allow-app-to-db created",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة سماح كل شيء لتشخيص",
          en: "Mistake: allow-all rule to diagnose",
        },
        body: {
          ar: "تشخيص يتحول كشفًا دائمًا منسيًا؛ اختبار مسار وقاعدة ضيقة مؤقتة موثقة.",
          en: "Diagnosis becomes forgotten permanent exposure; path test and documented temporary narrow rule.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بيانات بعنوان عام",
          en: "Mistake: database with public address",
        },
        body: {
          ar: "مسح واختراق مباشر؛ فرعية خاصة ووصول طبقة تطبيق فقط.",
          en: "Direct scanning and intrusion; private subnet, app-tier access only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شبكة افتراضية واسعة لإنتاج",
          en: "Mistake: broad default network for production",
        },
        body: {
          ar: "فرعيات وقواعد جاهزة لا تفهمها؛ VPC مخصصة مصممة بطبقات.",
          en: "Ready subnets/rules you don't understand; designed custom VPC with tiers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: VPC طبقات",
          en: "Exercise: tiered VPC",
        },
        prompt: {
          ar: "صمم VPC بفرعيات ويب وتطبيق وقاعدة وقواعد جدار ضيقة بين طبقات وNAT خروج خاص.",
          en: "Design a VPC with web, app, database subnets, narrow inter-tier firewall rules, and private NAT egress.",
        },
        requirements: {
          ar: [
            "لا قاعدة بيانات عامة إطلاقًا.",
            "كل قاعدة بمصدر وهدف ومنفذ وسبب.",
          ],
          en: [
            "No public database at all.",
            "Every rule with source, target, port, reason.",
          ],
        },
        hint: {
          ar: "ارسم طبقات قبل أوامر إنشاء.",
          en: "Draw tiers before create commands.",
        },
        solution: {
          language: "bash",
          code: "gcloud compute networks create sanad-vpc --subnet-mode=custom\ngcloud compute networks subnets create sanad-app-eu --network=sanad-vpc --region=europe-west1 --range=10.10.2.0/24 --enable-private-ip-google-access",
          explanation: {
            ar: "طبقات خاصة بوصول Google خاص وخروج NAT بلا كشف وارد.",
            en: "Private tiers with Private Google Access and NAT egress, no inbound exposure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق جدار ناري",
          en: "Exercise: firewall audit",
        },
        prompt: {
          ar: "راجع قواعد شبكة ووثق حذف أو تضييق قاعدة واسعة واحدة بسبب ومالك ومراجعة انتهاء.",
          en: "Review network rules; document deleting or narrowing one broad rule with reason, owner, expiry review.",
        },
        requirements: {
          ar: ["قبل وبعد موثقان.", "لا سماح كل شيء باقيًا."],
          en: ["Documented before and after.", "No allow-all remaining."],
        },
        hint: {
          ar: "ابحث مصدر 0.0.0.0/0 ومنافذ إدارة.",
          en: "Search source 0.0.0.0/0 and management ports.",
        },
        solution: {
          language: "bash",
          code: "gcloud compute firewall-rules list --format='table(name,sourceRanges.list(),allowed[].map().firewall_rule().list(),targetTags.list())'",
          explanation: {
            ar: "تدقيق ينتهي بتضييق مثبت لا قائمة تنسى.",
            en: "Audit ending in proven narrowing, not a forgotten list.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VPC عالمية وفرعيات إقليمية بطبقات مصممة.",
      "جدار افتراضيًا مغلق وفتح ضيق مبرر موثق.",
      "NAT خروج خاص بلا وارد مكشوف.",
      "قاعدة بيانات خاصة من طبقة تطبيق فقط.",
      "تشخيص بمسار وسجل قبل فتح أوسع.",
    ],
    takeawaysEn: [
      "Global VPC, regional subnets, designed tiers.",
      "Default-closed firewall; narrow justified documented openings.",
      "NAT private egress without exposed inbound.",
      "Private database from app tier only.",
      "Diagnose by path and logs before opening wider.",
    ],
    glossary: [
      {
        term: "VPC",
        termAr: "شبكة خاصة افتراضية",
        definition: {
          ar: "شبكة سحابية خاصة عالمية بفرعيات إقليمية.",
          en: "Global cloud private network with regional subnets.",
        },
      },
      {
        term: "Subnet",
        termAr: "شبكة فرعية",
        definition: {
          ar: "نطاق IP إقليمي لموارد طبقة.",
          en: "Regional IP range for a tier's resources.",
        },
      },
      {
        term: "Firewall rule",
        termAr: "قاعدة جدار ناري",
        definition: {
          ar: "سماح أو رفض بمصدر وهدف ومنفذ وأولوية.",
          en: "Allow/deny by source, target, port, priority.",
        },
      },
      {
        term: "Cloud NAT",
        termAr: "ترجمة خروج",
        definition: {
          ar: "خروج خاص لإنترنت بلا وارد مكشوف.",
          en: "Private egress to internet without exposed inbound.",
        },
      },
      {
        term: "Segmentation",
        termAr: "تقسيم شبكي",
        definition: {
          ar: "طبقات معزولة بجدران بينها دفاعًا بعمق.",
          en: "Isolated tiers with firewalls between, defense in depth.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: VPC\ngcloud compute networks create sanad-vpc --subnet-mode=custom\ngcloud compute networks subnets create sanad-web-eu --network=sanad-vpc --region=europe-west1 --range=10.10.1.0/24",
    quiz: [
      {
        questionAr: "قاعدة بيانات بعنوان عام ومنفذ مفتوح للعالم. الحكم؟",
        questionEn:
          "Database with public address and port open to world. Verdict?",
        optionsAr: [
          "كشف خطير؛ خاصة من طبقة تطبيق فقط",
          "راحة إدارة",
          "سرعة اتصال",
          "أمن بكلمة مرور وحدها",
        ],
        optionsEn: [
          "Dangerous exposure; private from app tier only",
          "Management convenience",
          "Connection speed",
          "Security by password alone",
        ],
        answer: 0,
        explanationAr: "طبقة بيانات أخص طبقة بلا إنترنت مباشر.",
        explanationEn: "Data tier is most private, no direct internet.",
      },
      {
        questionAr: "تطبيق خاص يحتاج تحديثات بلا وارد مكشوف. الحل؟",
        questionEn:
          "Private app needs updates without exposed inbound. Solution?",
        optionsAr: [
          "عنوان عام وSSH عالمي",
          "Cloud NAT خروج فقط",
          "جدار سماح كل شيء",
          "حذف تحديثات",
        ],
        optionsEn: [
          "Public address and global SSH",
          "Cloud NAT egress only",
          "Allow-all firewall",
          "No updates",
        ],
        answer: 1,
        explanationAr: "NAT اتجاه خروج مقصود بلا باب وارد.",
        explanationEn: "NAT is intended egress direction with no inbound door.",
      },
      {
        questionAr: "تشخيص انقطاع بفتح سماح كل شيء ونسيانه. الخلل؟",
        questionEn: "Diagnosing outage by allow-all and forgetting it. Flaw?",
        optionsAr: [
          "تشخيص سريع محمود دائمًا",
          "جدار زائد",
          "كشف دائم منسي بدل اختبار مسار وقاعدة ضيقة",
          "شبكة واسعة أفضل",
        ],
        optionsEn: [
          "Always praiseworthy fast diagnosis",
          "Excess firewall",
          "Forgotten permanent exposure instead of path test and narrow rule",
          "Broader network better",
        ],
        answer: 2,
        explanationAr: "تشخيص طبقي يمنع يأس فتح واسع.",
        explanationEn: "Layered diagnosis prevents desperate broad opening.",
      },
      {
        questionAr: "قاعدة ويب 443 لوسم http-server فقط. تقييم نطاقها؟",
        questionEn: "Web rule 443 to http-server tag only. Scope assessment?",
        optionsAr: [
          "واسع لكل مشروع",
          "مغلق تمامًا",
          "إدارة مكشوفة",
          "فتح عام مقصود بهدف ضيق موسوم",
        ],
        optionsEn: [
          "Broad to whole project",
          "Fully closed",
          "Exposed management",
          "Intended public opening with narrow tagged target",
        ],
        answer: 3,
        explanationAr: "مصدر عام لخدمة عامة وهدف ضيق مقايضة واعية.",
        explanationEn:
          "Public source for public service with narrow target is conscious trade-off.",
      },
    ],
  },
  {
    slug: "cloud-sql-databases",
    titleAr:
      "قواعد بيانات مُدارة: Cloud SQL وFirestore وBigtable باختيار نموذج ونسخ ووصول خاص",
    titleEn:
      "Managed databases: Cloud SQL, Firestore, and Bigtable by model choice, backup, and private access",
    summaryAr:
      "تختار قاعدة متجر سند المدارة: Cloud SQL علائقية بوصول خاص ونسخ واسترداد زمني، أو Firestore مستندية، أو Bigtable واسعة، بمعايير نموذج واتساق وحجم وتشغيل لا موضة.",
    summaryEn:
      "You choose Sanad Store's managed database: relational Cloud SQL with private access, backup, point-in-time recovery, or document Firestore, or wide-column Bigtable, by model, consistency, scale, and operations criteria—not fashion.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/sql/docs",
    prerequisitesAr: [
      "الدرس السابق: شبكة VPC: شبكات فرعية ومناطق وجدار ناري وNAT ووصول خاص بلا كشف إنتاج.",
      "VPC وIAM وSQL أساسي.",
    ],
    prerequisitesEn: [
      "Previous lesson: VPC networking: subnets, regions, firewall, NAT, and private access without exposing production.",
      "VPC, IAM, basic SQL.",
    ],
    objectivesAr: [
      "اختيار علائقي أو مستندي أو واسع بمعايير عمل.",
      "إنشاء Cloud SQL بوصول خاص لا عام.",
      "نسخ آلي واسترداد زمني وتجربة استعادة.",
      "مستخدمو قاعدة بأقل امتياز وأسرار مدارة.",
      "توافر عالٍ ونسخة قراءة بكلفة مبررة.",
    ],
    objectivesEn: [
      "Choose relational, document, or wide-column by business criteria.",
      "Create Cloud SQL with private, not public, access.",
      "Automated backup, point-in-time recovery, restore drill.",
      "Least-privilege database users and managed secrets.",
      "High availability and read replica with justified cost.",
    ],
    explanationAr: [
      "Cloud SQL PostgreSQL أو MySQL مُدارة: مزود يدير ترقيات ونسخًا وتوافرًا، وأنت مخطط واستعلام وصلاحيات. علائقي لطلبات ومدفوعات بمعاملات وربط وقيود سلامة؛ متجر سند قلب علائقي غالبًا.",
      "Firestore مستندية بلا خادم لمزامنة تطبيقات ومستندات مرنة وتوسع آلي، وBigtable عمودية واسعة لحجم ضخم زمني وسلاسل. اختيار بنموذج استعلام واتساق وحجم، لا لأن NoSQL أحدث لفظًا.",
      "وصول خاص (Private IP) داخل VPC من طبقة تطبيق فقط، بلا عنوان عام. مستخدم تطبيق ضيق الصلاحية وكلمة سر بمدير أسرار، وTLS اتصال. قاعدة عامة بكلمة قوية ما زالت مكشوفة مسحًا.",
      "نسخ آلي واسترداد زمني (Point-in-Time Recovery) بلا تجربة استعادة وعد غير مختبر. استعد لنسخة جانبية دوريًا وقس زمنًا؛ توافر عالٍ إقليمي ونسخة قراءة قرارا كلفة مقابل سقوط وحمل قراءة.",
    ],
    explanationEn: [
      "Cloud SQL is managed PostgreSQL or MySQL: provider manages upgrades, backup, availability; you own schema, queries, permissions. Relational fits orders and payments with transactions, joins, integrity constraints; Sanad Store's heart is usually relational.",
      "Firestore is serverless document storage for app sync, flexible documents, automatic scaling; Bigtable is wide-column for huge time-series volume. Choose by query model, consistency, scale—not because NoSQL sounds newer.",
      "Private IP inside the VPC from app tier only, no public address. Narrow app user, password in secret manager, TLS connection. A public database with strong password is still scan-exposed.",
      "Automated backup and point-in-time recovery without a restore drill is an untested promise. Restore to a side instance periodically and measure time; regional high availability and read replicas are cost decisions against failure and read load.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نسخة Cloud SQL خاصة صغيرة",
          en: "Start here: an easy example first—a small private Cloud SQL instance",
        },
        paragraphs: {
          ar: [
            "أنشئ PostgreSQL صغيرة بوصول خاص ونسخ آلي في منطقة تطبيقك. قاعدة مدارة أولى بلا كشف عام.",
            "احذف نسخة تعلم بعد تجربة أو أوقف كلفة بوعي؛ مدارة تعمل تكلف.",
          ],
          en: [
            "Create a small PostgreSQL with private access and automated backup in your app region. First managed database without public exposure.",
            "Delete the learning instance after experimenting or consciously stop cost; managed running costs.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud sql instances create sanad-db \\\n  --database-version=POSTGRES_16 --tier=db-f1-micro \\\n  --region=europe-west1 --network=sanad-vpc --no-assign-ip \\\n  --backup-start-time=02:00",
          explanation: {
            ar: "(1) نسخة قاعدة باسم واضح. (2) PostgreSQL 16 وطبقة صغيرة تعلم. (3) منطقة تطبيق وشبكة VPC وبلا عنوان عام. (4) نسخ آلي فجرًا. وصول خاص ونسخ من أول إنشاء.",
            en: "(1) Database instance with clear name. (2) PostgreSQL 16, small learning tier. (3) App region, VPC network, no public IP. (4) Automated backup at dawn. Private access and backup from first creation.",
          },
          expectedOutput:
            "Created sanad-db; private IP in sanad-vpc; backups enabled",
        },
        table: {
          title: {
            ar: "قرار: أي قاعدة مدارة لأي عمل؟",
            en: "Decision: which managed database for which job?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "طلبات ومدفوعات وربط ومعاملات",
                "Cloud SQL علائقية",
                "سلامة واتساق وSQL",
              ],
              cellsEn: [
                "Orders, payments, joins, transactions",
                "Relational Cloud SQL",
                "Integrity, consistency, SQL",
              ],
            },
            {
              cellsAr: [
                "مزامنة تطبيق ومستندات مرنة",
                "Firestore",
                "بلا خادم وتوسع آلي",
              ],
              cellsEn: [
                "App sync, flexible documents",
                "Firestore",
                "Serverless, automatic scaling",
              ],
            },
            {
              cellsAr: [
                "سلاسل زمنية ضخمة جدًا",
                "Bigtable",
                "حجم واسع زمن استجابة منخفض",
              ],
              cellsEn: [
                "Huge time series",
                "Bigtable",
                "Massive scale, low latency",
              ],
            },
            {
              cellsAr: [
                "تحليل تقارير ضخم",
                "BigQuery لاحقًا",
                "مستودع تحليلي لا تشغيلي",
              ],
              cellsEn: [
                "Huge report analytics",
                "BigQuery later",
                "Analytical warehouse, not operational",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مستخدم ضيق واتصال آمن",
          en: "Narrow user and secure connection",
        },
        paragraphs: {
          ar: [
            "مستخدم تطبيق بصلاحيات جداوله فقط وكلمة سر بمدير أسرار يقرأها وقت تشغيل، واتصال TLS من طبقة تطبيق خاصة.",
            "لا مستخدم postgres خارق في تطبيق ولا كلمة سر في شيفرة أو صورة حاوية.",
          ],
          en: [
            "App user with only its tables' permissions, password in secret manager read at runtime, TLS connection from private app tier.",
            "No superuser postgres in the app and no password in code or container image.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud sql users create sanad_app --instance=sanad-db --password='CHANGE_ME_VIA_SECRET_MANAGER'\ngcloud sql instances describe sanad-db --format='value(ipAddresses)'",
          explanation: {
            ar: "(1) مستخدم تطبيق مخصص؛ كلمة سر حقيقية تولد وتحفظ بمدير أسرار لا تكتب هنا. (2) وصف عناوين تحقق خاص لا عام. صلاحية جداول تمنح داخل قاعدة بأقل امتياز.",
            en: "(1) Dedicated app user; real password generated and stored in secret manager, not written here. (2) Describe addresses verifying private, not public. Table permissions granted inside database least-privilege.",
          },
          expectedOutput: "user sanad_app created; private IP only",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: قاعدة خاصة بمستخدم ضيق وسر مدار",
            en: "Security: private database, narrow user, managed secret",
          },
          body: {
            ar: "لا عنوان عام ولا مستخدم خارق تطبيق ولا كلمة سر شيفرة؛ VPC خاص وTLS وأقل امتياز ومدير أسرار وتدقيق.",
            en: "No public address, no app superuser, no code password; private VPC, TLS, least privilege, secret manager, audit.",
          },
        },
      },
      {
        title: {
          ar: "استعادة مجربة وتوافر",
          en: "Tested restore and availability",
        },
        paragraphs: {
          ar: [
            "استعد نسخة احتياطية لنسخة جانبية وتحقق صفوفًا وزمنًا، ثم احذف جانبية. نسخ بلا استعادة أمل لا خطة.",
            "توافر عالٍ إقليمي لقلب متجر حرج ونسخة قراءة لحمل تقارير، بكلفة موثقة مقابل سقوط وبطء.",
          ],
          en: [
            "Restore a backup to a side instance, verify rows and time, delete the side instance. Backup without restore is hope, not a plan.",
            "Regional high availability for a critical store heart and read replica for report load, cost documented against failure and slowness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud sql backups list --instance=sanad-db\ngcloud sql instances clone sanad-db sanad-db-restore-test",
          explanation: {
            ar: "(1) قائمة نسخ آلية بزمن وحالة. (2) استنساخ لنسخة اختبار استعادة جانبية تتحقق ثم تحذف. تجربة دورية تقيس زمن استرداد حقيقيًا.",
            en: "(1) Automated backups with time and state. (2) Clone to a side restore-test instance, verify, then delete. Periodic drill measures real recovery time.",
          },
          expectedOutput:
            "backup listed; restore-test clone created for verification",
        },
      },
      {
        title: {
          ar: "قاعدة مدارة باختيار نموذج ونسخ ووصول خاص",
          en: "Managed database by model choice, backup, and private access",
        },
        paragraphs: {
          ar: [
            "قواعد مدارة تزيل تشغيل خادم ونسخ وتحديثات أساسية: Cloud SQL علائقية MySQL وPostgreSQL بمعاملات واستعلامات SQL، وFirestore مستندات مرنة بمزامنة تطبيقات، وBigtable أعمدة واسعة ضخمة زمن منخفض. في الكود إنشاء Cloud SQL بوصول خاص ونسخ آلي؛ اختيار بنموذج بيانات واستعلام لا شهرة خدمة. واتصال تطبيق عبر شبكة خاصة أو موصل آمن، لا IP عام مفتوح بلا قائمة سماح.",
            "ونسخ آلي ونقطة زمن استعادة واختبار استعادة دوري، فنسخة غير مجربة أمل. وتوافر عالٍ بمنطقة ثانية عند حاجة وكلفة مبررة. وحجم مثيل وتخزين بقياس وتوسع مخطط، ومراقبة استعلامات بطيئة واتصالات. وترحيل قاعدة بتكرار واختبار توافق إصدار. قاعدة مدارة تنقل جهدك لنموذج واستعلام وأداء تطبيق، لا إلغاء مسؤولية بيانات.",
          ],
          en: [
            "Managed databases remove server operation, backup, and basic updates: Cloud SQL relational MySQL and PostgreSQL with transactions and SQL queries, Firestore flexible documents with app sync, and Bigtable wide-column huge low-latency. In the code, creating Cloud SQL with private access and automatic backup; choice by data model and query, not service fame. App connection via private network or secure connector, not open public IP without an allowlist.",
            "Automatic backup, point-in-time recovery, and periodic restore testing, because an untested backup is hope. High availability with a second zone when need and cost are justified. Instance and storage size by measurement and planned scaling, and monitoring slow queries and connections. Database migration with replication and version-compatibility testing. A managed database moves your effort to model, query, and app performance, not eliminating data responsibility.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud sql instances create store-db \\\n  --database-version=POSTGRES_16 \\\n  --tier=db-custom-2-7680 \\\n  --region=europe-west1 \\\n  --backup-start-time=02:00 \\\n  --enable-point-in-time-recovery\ngcloud sql instances describe store-db --format='value(state)'\n# RUNNABLE",
          explanation: {
            ar: "إنشاء Cloud SQL PostgreSQL بنسخ آلي واستعادة نقطة زمنية يثبت قاعدة مدارة جاهزة بلا خادم تديره.",
            en: "Creating Cloud SQL PostgreSQL with automatic backup and point-in-time recovery proves a ready managed database without a server you manage.",
          },
          expectedOutput: "RUNNABLE",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة عامة لراحة اتصال",
          en: "Mistake: public database for connection convenience",
        },
        body: {
          ar: "مسح واختراق مباشر؛ وصول خاص VPC من تطبيق فقط.",
          en: "Direct scanning and intrusion; private VPC access from app only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ بلا تجربة استعادة",
          en: "Mistake: backup without restore drill",
        },
        body: {
          ar: "وعد غير مختبر يكشف عند حادث؛ استعادة جانبية دورية مقاسة زمنًا.",
          en: "Untested promise revealed at incident; periodic timed side restore.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NoSQL لطلبات معاملية بالموضة",
          en: "Mistake: NoSQL for transactional orders by fashion",
        },
        body: {
          ar: "سلامة وربط يعاد بناؤهما يدويًا؛ نموذج بحسب استعلام واتساق.",
          en: "Integrity and joins rebuilt manually; model by query and consistency.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Cloud SQL خاصة",
          en: "Exercise: private Cloud SQL",
        },
        prompt: {
          ar: "أنشئ نسخة صغيرة خاصة بنسخ آلي ومستخدم تطبيق وتحقق لا عنوان عام، ثم احذف تعلمًا.",
          en: "Create a small private instance with automated backup and app user, verify no public address, then delete for learning.",
        },
        requirements: {
          ar: ["وصول VPC خاص فقط.", "نسخ آلي مفعل موثق."],
          en: [
            "Private VPC access only.",
            "Documented automated backup enabled.",
          ],
        },
        hint: {
          ar: "طبقة صغيرة ومنطقة تطبيقك.",
          en: "Small tier, your app region.",
        },
        solution: {
          language: "bash",
          code: "gcloud sql instances describe sanad-db --format='value(settings.ipConfiguration.ipv4Enabled,ipAddresses)'",
          explanation: {
            ar: "ipv4Enabled false دليل لا كشف عام.",
            en: "ipv4Enabled false proves no public exposure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار قاعدة موثق",
          en: "Exercise: documented database choice",
        },
        prompt: {
          ar: "وثق اختيار قاعدة لطلبات ومزامنة تطبيق وسلاسل حساسات بمعايير نموذج واتساق وحجم وكلفة تشغيل.",
          en: "Document database choice for orders, app sync, sensor series by model, consistency, scale, operations cost.",
        },
        requirements: {
          ar: ["معيار حاسم لكل اختيار.", "بديل مرفوض بسبب."],
          en: [
            "Decisive criterion per choice.",
            "Rejected alternative with reason.",
          ],
        },
        hint: {
          ar: "استعلامات حقيقية قبل اسم منتج.",
          en: "Real queries before product name.",
        },
        solution: {
          language: "text",
          code: "Orders: Cloud SQL (transactions/joins). App sync: Firestore (documents/serverless). Sensors: Bigtable (huge time series).",
          explanation: {
            ar: "اختيار بنموذج عمل لا حداثة لفظ.",
            en: "Choice by business model, not term novelty.",
          },
        },
      },
    ],
    takeawaysAr: [
      "علائقي لمعاملات وربط وسلامة طلبات.",
      "Firestore مستندات وBigtable حجم زمني ضخم.",
      "وصول خاص VPC ومستخدم ضيق وسر مدار.",
      "نسخ واسترداد زمني بتجربة استعادة مقاسة.",
      "توافر ونسخة قراءة كلفة مقابل سقوط وحمل.",
    ],
    takeawaysEn: [
      "Relational for transactions, joins, order integrity.",
      "Firestore documents; Bigtable huge time series.",
      "Private VPC access, narrow user, managed secret.",
      "Backup and PITR with timed restore drills.",
      "HA and read replica: cost against failure and load.",
    ],
    glossary: [
      {
        term: "Cloud SQL",
        termAr: "قاعدة علائقية مدارة",
        definition: {
          ar: "PostgreSQL أو MySQL بتشغيل مزود.",
          en: "PostgreSQL or MySQL operated by provider.",
        },
      },
      {
        term: "Firestore",
        termAr: "قاعدة مستندية",
        definition: {
          ar: "مستندات بلا خادم لمزامنة تطبيقات.",
          en: "Serverless documents for app sync.",
        },
      },
      {
        term: "Bigtable",
        termAr: "قاعدة عمودية واسعة",
        definition: {
          ar: "حجم ضخم وسلاسل زمنية منخفضة زمن.",
          en: "Huge scale, low-latency time series.",
        },
      },
      {
        term: "Private IP",
        termAr: "عنوان خاص",
        definition: {
          ar: "وصول داخل VPC بلا إنترنت عام.",
          en: "Access inside VPC without public internet.",
        },
      },
      {
        term: "PITR",
        termAr: "استرداد زمني",
        definition: {
          ar: "استعادة قاعدة للحظة محددة قبل حادث.",
          en: "Restoring database to a specific pre-incident moment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: Cloud SQL private\ngcloud sql instances create sanad-db --database-version=POSTGRES_16 --tier=db-f1-micro --region=europe-west1 --network=sanad-vpc --no-assign-ip --backup-start-time=02:00",
    quiz: [
      {
        questionAr: "طلبات ومدفوعات بربط ومعاملات سلامة. القاعدة الأنسب؟",
        questionEn:
          "Orders and payments with joins and integrity transactions. Best database?",
        optionsAr: [
          "Cloud SQL علائقية",
          "Firestore بالموضة",
          "Bigtable لحجم صغير",
          "ملفات دلو",
        ],
        optionsEn: [
          "Relational Cloud SQL",
          "Firestore by fashion",
          "Bigtable for small volume",
          "Bucket files",
        ],
        answer: 0,
        explanationAr: "نموذج علائقي مصمم لمعاملات وربط وقيود.",
        explanationEn:
          "Relational model is built for transactions, joins, constraints.",
      },
      {
        questionAr: "قاعدة بعنوان عام وكلمة قوية. التقييم؟",
        questionEn:
          "Database with public address and strong password. Assessment?",
        optionsAr: [
          "آمنة تمامًا",
          "مكشوفة مسحًا رغم قوة كلمة؛ وصول خاص VPC",
          "أسرع حتمًا",
          "بلا حاجة جدار",
        ],
        optionsEn: [
          "Completely safe",
          "Scan-exposed despite password strength; private VPC access",
          "Certainly faster",
          "No firewall needed",
        ],
        answer: 1,
        explanationAr: "تقليل سطح كشف قبل قوة سر.",
        explanationEn: "Reduce exposure surface before secret strength.",
      },
      {
        questionAr: "نسخ آلي يعمل منذ سنة بلا استعادة مجربة. الثقة؟",
        questionEn:
          "Automated backup running a year, never restore-tested. Confidence?",
        optionsAr: [
          "مضمونة تمامًا",
          "لا حاجة نسخ",
          "وعد غير مختبر حتى استعادة جانبية مقاسة",
          "استعادة فورية حتمًا",
        ],
        optionsEn: [
          "Fully guaranteed",
          "No backup needed",
          "Untested promise until timed side restore",
          "Certainly instant restore",
        ],
        answer: 2,
        explanationAr: "استعادة مجربة هي خطة؛ نسخ وحده أمل.",
        explanationEn: "Tested restore is a plan; backup alone is hope.",
      },
      {
        questionAr: "سلاسل حساسات مليارات صفوف زمنية. المرشح؟",
        questionEn: "Billions of sensor time-series rows. Candidate?",
        optionsAr: [
          "Cloud SQL صغيرة",
          "Firestore بلا تفكير حجم",
          "جدول يدوي",
          "Bigtable عمودية واسعة",
        ],
        optionsEn: [
          "Small Cloud SQL",
          "Firestore without scale thought",
          "Manual spreadsheet",
          "Wide-column Bigtable",
        ],
        answer: 3,
        explanationAr: "حجم زمني ضخم مجال Bigtable التصميمي.",
        explanationEn: "Huge time-series volume is Bigtable's design domain.",
      },
    ],
  },
  {
    slug: "cloud-run-first-deploy",
    titleAr:
      "نشر أول تطبيق (First Deploy): Cloud Run وحاويات ومراجعات (Revisions) وحركة مرور آمنة",
    titleEn:
      "First deployment: Cloud Run, containers, revisions, and safe traffic",
    summaryAr:
      "تنشر تطبيق متجر سند حاوية على Cloud Run بلا إدارة خوادم: بناء صورة ونشر مراجعة وحساب خدمة ضيق ومتغيرات وسر وقياس وتوسع لصفر وتراجع حركة لمراجعة سابقة.",
    summaryEn:
      "You deploy the Sanad Store app as a container on Cloud Run without server management: build an image, deploy a revision, narrow service account, variables and secrets, scaling to zero, and traffic rollback to a prior revision.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/run/docs",
    prerequisitesAr: [
      "الدرس السابق: قواعد بيانات مُدارة: Cloud SQL وFirestore وBigtable باختيار نموذج ونسخ ووصول خاص.",
      "حاوية Docker أساسية وIAM ودلو وقاعدة خاصة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Managed databases: Cloud SQL, Firestore, and Bigtable by model choice, backup, and private access.",
      "Basic Docker container, IAM, bucket, private database.",
    ],
    objectivesAr: [
      "بناء صورة حاوية ونشرها Cloud Run بمنطقة.",
      "حساب خدمة ضيق ومتغيرات وسر بمدير أسرار.",
      "مراجعات وحركة تدريجية وتراجع فوري.",
      "توسع لصفر وحد أقصى نسخ وكلفة خمول.",
      "سجلات وفحص صحة ومهلة وذاكرة مضبوطة.",
    ],
    objectivesEn: [
      "Build a container image and deploy to Cloud Run in a region.",
      "Narrow service account, variables, secret-manager secret.",
      "Revisions, gradual traffic, instant rollback.",
      "Scale to zero, max instances, idle cost.",
      "Logs, health checks, tuned timeout and memory.",
    ],
    explanationAr: [
      "Cloud Run خدمة حاويات مدارة: تعطيها صورة تستمع لمنفذ، فتشغل نسخًا بحسب طلب وتوسع لصفر عند خمول وتدير TLS وموازنة. لا نظام تشغيل تحدثه ولا آلة تنسى تعمل؛ تدفع طلبًا وموارد مستخدمة غالبًا.",
      "كل نشر مراجعة (Revision) غير قابلة تعديل بصورة وتهيئة؛ حركة مرور توجه نسبًا لمراجعات فتنشر تدريجيًا 10% ثم كاملًا وتراجع فورًا لسابقة عند كسر. نشر آمن بلا توقف استبدال أعمى.",
      "حساب خدمة مراجعة هوية تطبيق بأقل امتياز لقاعدة ودلو، ومتغيرات بيئة لتهيئة غير سرية وأسرار بمدير أسرار تحقن وقت تشغيل. صورة بلا سر ولا مستخدم جذر ما أمكن.",
      "حد أقصى نسخ يحمي فاتورة من انفجار طلب أو حلقة، وذاكرة ومعالج ومهلة بقياس حمل حقيقي. توسع لصفر يوفر خمولًا ويضيف بدءًا باردًا (Cold Start) يقاس ويقبل أو يخفف بنسخ دنيا مكلفة.",
    ],
    explanationEn: [
      "Cloud Run is managed container service: give it an image listening on a port; it runs instances by demand, scales to zero when idle, manages TLS and balancing. No OS to patch, no forgotten VM running; you mostly pay for requests and used resources.",
      "Each deployment is an immutable revision of image and config; traffic routes percentages to revisions, so you deploy gradually 10% then full and roll back instantly to prior on breakage. Safe deployment without blind stop-replace.",
      "The revision's service account is app identity least-privilege to database and bucket; environment variables for non-secret config, secrets injected from secret manager at runtime. Image with no secret and non-root user where possible.",
      "Max instances protect the bill from request explosion or loops; memory, CPU, timeout tuned by real load measurement. Scale-to-zero saves idle cost and adds cold start, measured and accepted or mitigated with costly minimum instances.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نشر صفحة متجر",
          en: "Start here: an easy example first—deploy a store page",
        },
        paragraphs: {
          ar: [
            "انشر حاوية ويب بسيطة من مصدر أو صورة جاهزة وافتح رابطها الآمن. تطبيق عام أول بلا خادم تديره.",
            "لاحظ توسعًا لصفر بعد خمول؛ لا آلة تنسى تعمل بفاتورة.",
          ],
          en: [
            "Deploy a simple web container from source or ready image and open its secure URL. First public app with no server to manage.",
            "Notice scale-to-zero after idle; no forgotten VM billing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud run deploy sanad-store-web \\\n  --image=us-docker.pkg.dev/cloudrun/container/hello \\\n  --region=europe-west1 --allow-unauthenticated \\\n  --service-account=sanad-store-app@sanad-store-demo.iam.gserviceaccount.com \\\n  --max-instances=3",
          explanation: {
            ar: "(1) نشر خدمة باسم متجر. (2) صورة مثال رسمية للتجربة الأولى. (3) منطقة أوروبية وسماح عام مقصود لموقع عام. (4) حساب خدمة ضيق هوية تطبيق. (5) حد نسخ أقصى يحمي فاتورة انفجار.",
            en: "(1) Deploy service named store. (2) Official sample image for first trial. (3) European region, intentional public access for a public site. (4) Narrow service account as app identity. (5) Max instances protecting against explosion bill.",
          },
          expectedOutput:
            "Service [sanad-store-web] deployed; URL: https://sanad-store-web-....run.app",
        },
        table: {
          title: {
            ar: "قرار: نشر عام أم مصادق وحركة؟",
            en: "Decision: public or authenticated, and traffic?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "موقع متجر عام",
                "allow-unauthenticated بوعي",
                "عام مقصود بحماية تطبيق",
              ],
              cellsEn: [
                "Public store site",
                "Conscious allow-unauthenticated",
                "Intended public with app protection",
              ],
            },
            {
              cellsAr: [
                "واجهة داخلية فريق",
                "مصادقة IAM فقط",
                "لا عام لواجهة داخلية",
              ],
              cellsEn: [
                "Internal team API",
                "IAM authentication only",
                "No public for internal API",
              ],
            },
            {
              cellsAr: [
                "إصدار جديد خطر",
                "حركة 10% ومراقبة وتراجع",
                "انفجار محدود قابل عكس",
              ],
              cellsEn: [
                "Risky new version",
                "10% traffic, monitor, rollback",
                "Limited reversible blast",
              ],
            },
            {
              cellsAr: [
                "حمل متقطع خامل غالبًا",
                "توسع لصفر وحد نسخ",
                "خمول رخيص وفاتورة محمية",
              ],
              cellsEn: [
                "Intermittent mostly-idle load",
                "Scale to zero, max instances",
                "Cheap idle, protected bill",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مراجعة جديدة وحركة تدريجية وتراجع",
          en: "New revision, gradual traffic, rollback",
        },
        paragraphs: {
          ar: [
            "انشر إصدارًا ثانيًا بلا حركة، وجّه 10% وراقب أخطاء وزمنًا، ثم كامل أو تراجع فوري لسابق. نشر يقاس لا يقفز.",
            "وسم مراجعة مستقرة يسهل تراجعًا بأمر واحد وقت حادث.",
          ],
          en: [
            "Deploy a second version with no traffic, route 10%, watch errors and latency, then full or instant rollback to prior. Measured deployment, not a leap.",
            "Tagging a stable revision eases one-command rollback during incident.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud run deploy sanad-store-web --image=IMAGE_V2 --region=europe-west1 --no-traffic --tag=v2\ngcloud run services update-traffic sanad-store-web --region=europe-west1 --to-tags=v2=10\ngcloud run services update-traffic sanad-store-web --region=europe-west1 --to-revisions=PREVIOUS_REVISION=100",
          explanation: {
            ar: "(1) إصدار ثانٍ بوسم وبلا حركة إنتاج. (2) عشرة بالمئة حركة اختبار حقيقي محدود. (3) تراجع كامل لمراجعة سابقة عند كسر؛ استبدل معرفها بمراجعتك المستقرة.",
            en: "(1) Second version tagged, no production traffic. (2) Ten percent limited real test traffic. (3) Full rollback to prior revision on breakage; replace ID with your stable revision.",
          },
          expectedOutput:
            "traffic: v2 10% -> monitored; rollback command ready",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عام بلا مصادقة قرار لا افتراض",
            en: "Warning: public unauthenticated is a decision, not a default",
          },
          body: {
            ar: "واجهة داخلية منشورة عامة بالخطأ سطح هجوم وكلفة إساءة؛ مصادقة IAM لغير العام وحد نسخ وميزانية تنبيه دائمًا.",
            en: "An internal API accidentally public is attack surface and abuse cost; IAM authentication for non-public, max instances, and budget alert always.",
          },
        },
      },
      {
        title: {
          ar: "سر وتهيئة وسجلات",
          en: "Secret, configuration, logs",
        },
        paragraphs: {
          ar: [
            "سر قاعدة يحقن من مدير أسرار، وتهيئة منطقة وبيئة بمتغيرات، وسجلات طلب وأخطاء بمراجعة ونسخة. تشخيص نشر من سجل لا تخمين مستخدم.",
            "لا سر في صورة أو متغير عادي مكشوف بوصف خدمة لمن يقرأ تهيئة.",
          ],
          en: [
            "Database secret injected from secret manager; region/environment config via variables; request and error logs by revision and instance. Deployment diagnosis from logs, not user guessing.",
            "No secret in image or plain variable exposed in service description to config readers.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud run deploy sanad-store-web --region=europe-west1 \\\n  --set-env-vars=APP_ENV=production,REGION=europe-west1 \\\n  --set-secrets=DB_PASSWORD=sanad-db-password:latest\ngcloud run services logs read sanad-store-web --region=europe-west1 --limit=20",
          explanation: {
            ar: "(1-3) نشر بتهيئة غير سرية متغيرات وسر قاعدة محقون من مدير أسرار بإصدار. (4) سجلات خدمة حديثة تشخيص أخطاء وزمن. سر لا يظهر بصورة أو أمر تاريخي.",
            en: "(1-3) Deploy with non-secret config variables and database secret injected from secret manager by version. (4) Recent service logs diagnosing errors and latency. Secret appears in neither image nor shell history.",
          },
          expectedOutput:
            "deployed with secret reference; logs show 200 responses",
        },
      },
      {
        title: {
          ar: "حاوية لخدمة مدارة بمراجعات وحركة تدريجية",
          en: "Container to managed service with revisions and gradual traffic",
        },
        paragraphs: {
          ar: [
            "Cloud Run يشغل حاوية خدمة مدارة بتوسع تلقائي لصفر عند خمول ونسخ عند حمل، بلا إدارة خوادم. تطبيق يستمع منفذ بيئة PORT ويكون عديم حالة محلية. في الكود نشر صورة وطلب رابط؛ كل نشر مراجعة جديدة وحركة توجه تدريجيًا أو تراجع لمراجعة سابقة فورًا. وصلاحية استدعاء عامة أو مصادقة بحسب خدمة، وحساب خدمة بأقل أدوار لموارد خلفية.",
            "وحدود معالج وذاكرة وتزامن طلبات ومهلة تضبط بقياس، وبدء بارد أول طلب بعد صفر قد يبطئ فيوازن حد أدنى نسخ لخدمات حساسة بكلفة. وأسرار من مدير أسرار ومتغيرات بيئة، وسجلات ومقاييس مدمجة. Cloud Run بداية سحابية ممتازة APIs ومواقع حاويات، وحدوده مهام طويلة واتصالات دائمة تقيم ببدائل.",
          ],
          en: [
            "Cloud Run runs a container as a managed service with automatic scaling to zero when idle and replicas under load, without server management. The app listens on the environment PORT and is locally stateless. In the code, deploying an image and requesting the URL; each deployment is a new revision and traffic directs gradually or rolls back to a previous revision instantly. Public invocation permission or authentication by service, and a service account with minimal roles for backend resources.",
            "CPU, memory, request concurrency, and timeout limits tuned by measurement, and a cold start first request after zero may slow, balanced by a minimum instance count for sensitive services at cost. Secrets from Secret Manager and environment variables, with integrated logs and metrics. Cloud Run is an excellent cloud start for APIs and container sites, and its limits for long tasks and persistent connections are evaluated with alternatives.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud run deploy store-api \\\n  --image=europe-west1-docker.pkg.dev/my-store-prod/apps/store:1.4.2 \\\n  --region=europe-west1 \\\n  --allow-unauthenticated \\\n  --memory=512Mi --max-instances=10\n# Service URL: https://store-api-xxxx.run.app\ncurl https://store-api-xxxx.run.app/health\n# {\"status\":\"ok\"}",
          explanation: {
            ar: "نشر صورة حاوية لCloud Run بحدود ذاكرة ونسخ وطلب صحة يثبت خدمة مدارة برابط ومراجعة قابلة تراجع.",
            en: "Deploying a container image to Cloud Run with memory and instance limits and a health request proves a managed service with URL and rollbackable revision.",
          },
          expectedOutput: "{\"status\":\"ok\"}",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر كامل فوري لإصدار خطر",
          en: "Mistake: instant full deployment of risky version",
        },
        body: {
          ar: "كل مستخدمين ينكسرون معًا؛ مراجعة وحركة تدريجية وتراجع جاهز.",
          en: "All users break together; revision, gradual traffic, ready rollback.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر في صورة أو متغير عادي",
          en: "Mistake: secret in image or plain variable",
        },
        body: {
          ar: "يتسرب بسحب صورة أو قراءة تهيئة؛ مدير أسرار حقن وقت تشغيل.",
          en: "Leaks via image pull or config read; secret-manager runtime injection.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا حد نسخ أقصى",
          en: "Mistake: no max instances",
        },
        body: {
          ar: "انفجار طلب أو حلقة فاتورة ضخمة؛ حد وميزانية تنبيه ومراقبة.",
          en: "Request explosion or loop, huge bill; cap, budget alert, monitoring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نشر وتراجع",
          en: "Exercise: deploy and rollback",
        },
        prompt: {
          ar: "انشر خدمة Cloud Run ثم مراجعة ثانية بحركة 10% وتراجع لسابقة ووثق روابط ومراجعات.",
          en: "Deploy a Cloud Run service, then a second revision at 10% traffic, roll back to prior, document URLs and revisions.",
        },
        requirements: {
          ar: ["حساب خدمة ضيق وحد نسخ.", "تراجع مثبت بأمر واحد."],
          en: [
            "Narrow service account and max instances.",
            "Rollback proven in one command.",
          ],
        },
        hint: {
          ar: "وسم مراجعة مستقرة قبل تجربة.",
          en: "Tag stable revision before experimenting.",
        },
        solution: {
          language: "bash",
          code: "gcloud run services describe sanad-store-web --region=europe-west1 --format='value(status.url,status.latestReadyRevisionName)'",
          explanation: {
            ar: "رابط ومراجعة جاهزة موثقان أساس تراجع واعٍ.",
            en: "Documented URL and ready revision ground conscious rollback.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سر وتهيئة",
          en: "Exercise: secret and config",
        },
        prompt: {
          ar: "انشر بمتغير بيئة غير سري وسر مدير أسرار وتحقق سر لا يظهر بوصف خدمة أو صورة.",
          en: "Deploy with non-secret env var and secret-manager secret; verify secret appears in neither service description nor image.",
        },
        requirements: {
          ar: ["سر مرجع لا قيمة مكشوفة.", "حساب خدمة يقرأ سرًا محددًا فقط."],
          en: [
            "Secret by reference, no exposed value.",
            "Service account reads only the specific secret.",
          ],
        },
        hint: {
          ar: "امنح Secret Accessor على سر واحد.",
          en: "Grant Secret Accessor on one secret.",
        },
        solution: {
          language: "bash",
          code: "gcloud secrets add-iam-policy-binding sanad-db-password --member='serviceAccount:sanad-store-app@sanad-store-demo.iam.gserviceaccount.com' --role='roles/secretmanager.secretAccessor'",
          explanation: {
            ar: "سر واحد لحساب واحد أقل امتياز عملي.",
            en: "One secret to one account: practical least privilege.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Cloud Run حاويات مدارة بتوسع لصفر.",
      "مراجعات غير قابلة تعديل وحركة تدريجية وتراجع.",
      "حساب ضيق وسر محقون وتهيئة متغيرات.",
      "حد نسخ يحمي فاتورة انفجار وحلقات.",
      "عام بمصادقة قرار واعٍ لا افتراض نشر.",
    ],
    takeawaysEn: [
      "Cloud Run: managed containers scaling to zero.",
      "Immutable revisions, gradual traffic, rollback.",
      "Narrow account, injected secret, variable config.",
      "Max instances protect against explosion and loop bills.",
      "Public access is a conscious decision, not deploy default.",
    ],
    glossary: [
      {
        term: "Cloud Run",
        termAr: "تشغيل حاويات مدار",
        definition: {
          ar: "خدمة حاويات بتوسع طلب وصفر خمول.",
          en: "Container service scaling by demand to zero idle.",
        },
      },
      {
        term: "Revision",
        termAr: "مراجعة نشر",
        definition: {
          ar: "صورة وتهيئة غير قابلتين تعديل عند نشر.",
          en: "Immutable image and config at deployment.",
        },
      },
      {
        term: "Traffic splitting",
        termAr: "تقسيم حركة",
        definition: {
          ar: "نسب طلب لمراجعات لنشر تدريجي وتراجع.",
          en: "Request percentages to revisions for gradual deploy and rollback.",
        },
      },
      {
        term: "Cold start",
        termAr: "بدء بارد",
        definition: {
          ar: "زمن أول طلب بعد خمول وتوسع من صفر.",
          en: "First-request latency after idle scale-from-zero.",
        },
      },
      {
        term: "Secret Manager",
        termAr: "مدير أسرار",
        definition: {
          ar: "تخزين أسرار بإصدارات وصلاحيات وحقن آمن.",
          en: "Secret storage with versions, permissions, safe injection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: Cloud Run\ngcloud run deploy sanad-store-web --image=us-docker.pkg.dev/cloudrun/container/hello --region=europe-west1 --allow-unauthenticated --max-instances=3",
    quiz: [
      {
        questionAr: "إصدار جديد قد يكسر دفعًا. نشر آمن؟",
        questionEn: "New version might break checkout. Safe deployment?",
        optionsAr: [
          "مراجعة بلا حركة ثم 10% ومراقبة وتراجع جاهز",
          "كامل فوري لكل مستخدمين",
          "حذف سابق قبل تجربة",
          "نشر ليلًا بلا مراقبة",
        ],
        optionsEn: [
          "Revision no-traffic, then 10%, monitor, ready rollback",
          "Instant full to all users",
          "Delete prior before trial",
          "Deploy at night unmonitored",
        ],
        answer: 0,
        explanationAr: "انفجار محدود قابل عكس جوهر نشر تدريجي.",
        explanationEn:
          "Limited reversible blast is gradual deployment's essence.",
      },
      {
        questionAr: "واجهة داخلية نشرت allow-unauthenticated. الخطر؟",
        questionEn: "Internal API deployed allow-unauthenticated. Risk?",
        optionsAr: [
          "سرعة فقط",
          "سطح هجوم وكلفة إساءة عامة؛ مصادقة IAM",
          "توسع أفضل",
          "أمن تلقائي",
        ],
        optionsEn: [
          "Only speed",
          "Public attack surface and abuse cost; IAM authentication",
          "Better scaling",
          "Automatic security",
        ],
        answer: 1,
        explanationAr: "عام قرار لموقع عام لا افتراض لواجهة داخلية.",
        explanationEn:
          "Public is a decision for public sites, not internal API default.",
      },
      {
        questionAr: "سر قاعدة في صورة حاوية. الإصلاح؟",
        questionEn: "Database secret in container image. Fix?",
        optionsAr: [
          "إخفاء صورة فقط",
          "متغير عادي",
          "مدير أسرار حقنًا وتدوير سر مسرب وإعادة بناء صورة",
          "حذف وسم",
        ],
        optionsEn: [
          "Only hide image",
          "Plain variable",
          "Secret-manager injection, rotate leaked secret, rebuild image",
          "Delete tag",
        ],
        answer: 2,
        explanationAr: "صورة تنسخ وتسحب؛ سر فيها مسرب بنيويًا.",
        explanationEn:
          "Images copy and pull; a secret inside is structurally leaked.",
      },
      {
        questionAr: "حمل متقطع وفاتورة خمول VM. ميزة Cloud Run؟",
        questionEn: "Intermittent load and idle VM bill. Cloud Run advantage?",
        optionsAr: [
          "آلة دائمة أكبر",
          "نظام تديره بنفسك",
          "بلا مراجعات",
          "توسع لصفر عند خمول وحد نسخ لانفجار",
        ],
        optionsEn: [
          "Bigger always-on VM",
          "OS you manage yourself",
          "No revisions",
          "Scale to zero idle and max instances for explosion",
        ],
        answer: 3,
        explanationAr: "خمول رخيص وحماية انفجار معًا بتهيئة واعية.",
        explanationEn:
          "Cheap idle plus explosion protection with conscious config.",
      },
    ],
  },
];
