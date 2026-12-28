import type { CourseLesson } from "@/data/course-types";

export const awsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "vpc-advanced-connectivity",
    titleAr:
      "اتصال VPC متقدم: نقاط نهاية وربط شبكات وVPN وDirect Connect (Advanced VPC Connectivity)",
    titleEn:
      "Advanced VPC connectivity: endpoints, peering, Transit Gateway, VPN, and Direct Connect",
    summaryAr:
      "ربط الشبكات ببعضها وبالعالم بأمان: نقاط نهاية VPC (VPC Endpoints) لخدمات AWS دون إنترنت، وربط VPC ببعضها (Peering) وبوابة عبور (Transit Gateway) لشبكات كثيرة، وPrivateLink لخدمات خاصة، وVPN مشفر عبر إنترنت، وDirect Connect خط خاص مخصص، وDNS داخلي، حتى تختار الاتصال بحسب عدد الشبكات والأداء والكلفة والأمن.",
    summaryEn:
      "Connecting networks to each other and the world safely: VPC Endpoints to AWS services without internet, VPC Peering and Transit Gateway for many networks, PrivateLink for private services, encrypted VPN over internet, dedicated Direct Connect lines, and internal DNS—choosing connectivity by network count, performance, cost, and security.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-endpoints.html",
    prerequisitesAr: [
      "إتمام درس VPC والشبكات الفرعية والتوجيه.",
      "فهم VPN وDNS أساسيا.",
    ],
    prerequisitesEn: [
      "Completed the VPC lesson.",
      "Basic VPN and DNS understanding.",
    ],
    objectivesAr: [
      "استخدام نقاط نهاية بوابة وواجهة لخدمات AWS بلا إنترنت.",
      "التمييز بين Peering وبوابة عبور لربط شبكات كثيرة.",
      "شرح PrivateLink لاستهلاك خدمة خاصة دون كشف شبكة.",
      "مقارنة VPN وDirect Connect أداء وكلفة واعتمادية.",
      "تصميم DNS داخلي وخارجي بـRoute 53 Resolver.",
    ],
    objectivesEn: [
      "Use gateway/interface endpoints to AWS services without internet.",
      "Distinguish peering vs Transit Gateway for many networks.",
      "Explain PrivateLink consuming a private service without network exposure.",
      "Compare VPN vs Direct Connect on performance, cost, reliability.",
      "Design internal/external DNS with Route 53 Resolver.",
    ],
    explanationAr: [
      "نقاط نهاية VPC (VPC Endpoints) أبواب خاصة لخدمات AWS من داخل شبكتك دون عبور إنترنت أو NAT: نوع بوابة (Gateway) مجاني لـS3 وDynamoDB بمسار توجيه، ونوع واجهة (Interface) بعناوين خاصة داخل شبكاتك لمعظم الخدمات الأخرى. حركة أسرع وأرخص وأكثر أمانا، وسياسة نقطة نهاية تضيق ما يصل إليه حتى لو اتسعت صلاحيات الهوية.",
      "ربط شبكتين VPC Peering اتصال مباشر ثنائي بلا عبور لثالثة (Non-transitive): عشر شبكات يعني 45 ربطا متشابكا. بوابة العبور (Transit Gateway) محور مركزي تتصل به كل الشبكات وVPN وDirect Connect بجداول توجيه مركزية، فتتحول الشبكة المتشابكة لنجمة قابلة للإدارة والتدقيق.",
      "PrivateLink يعرض خدمة واحدة من شبكة لمستهلكين بعناوين خاصة دون ربط شبكتين كاملتين أو كشف عناوينهما: مزود خدمة ينشر موازن شبكة خلف خدمة نقطة نهاية، ومستهلك يصلها كأنها داخل شبكته. هكذا تستهلك خدمات SaaS وشركاء دون إنترنت ودون تداخل عناوين.",
      "ربط مكتب أو مركز بيانات: VPN نفق مشفر عبر إنترنت سريع الإعداد رخيص بأداء متغير، وDirect Connect خط فيزيائي مخصص عبر شريك بأداء ثابت وزمن منخفض وكلفة أعلى وإعداد أسابيع، وغالبا يجمعان: Direct Connect أساسي وVPN احتياطي. القرار بحسب حساسية الأداء والاعتمادية وميزانية ووقت.",
    ],
    explanationEn: [
      "VPC Endpoints are private doors to AWS services from inside your network without internet or NAT: gateway type free for S3/DynamoDB via route entry, interface type with private addresses in your subnets for most other services. Traffic is faster, cheaper, safer, and an endpoint policy narrows reach even if identity permissions are broad.",
      "VPC Peering is a direct pairwise link with no transit to a third network: ten networks mean 45 tangled links. Transit Gateway is a central hub connecting all VPCs, VPN, and Direct Connect with central route tables, turning a mesh into a manageable, auditable star.",
      "PrivateLink exposes one service from a network to consumers via private addresses without joining whole networks or exposing their addressing: a provider publishes a network balancer behind an endpoint service; a consumer reaches it as if inside its own network. Thus SaaS and partner services are consumed without internet or address overlap.",
      "Connecting an office or data center: VPN is an encrypted tunnel over internet, fast to set up, cheap, variable performance; Direct Connect is a dedicated physical line via a partner with consistent performance, low latency, higher cost, weeks of setup; often combined: Direct Connect primary, VPN backup. Decide by performance sensitivity, reliability, budget, and time.",
    ],
    sections: [
      {
        title: {
          ar: "نقاط نهاية تلغي NAT لخدمات AWS (Endpoints Replace NAT)",
          en: "Endpoints replace NAT for AWS services",
        },
        paragraphs: {
          ar: [
            "تطبيق خاص يقرأ S3 عبر NAT وإنترنت يدفع كلفة NAT ويعرض حركة لخارج بلا داع؛ نقطة نهاية بوابة لـS3 مجانية توجه الحركة داخليا. لخدمات كـSecrets Manager وSSM نقاط واجهة خاصة تجعل تطبيقا معزولا تماما عن الإنترنت ممكنا وآمنا.",
            "سياسة نقطة نهاية ضيقة بحاويات وخدمات محددة طبقة دفاع إضافية فوق صلاحيات الهوية.",
          ],
          en: [
            "A private app reading S3 via NAT and internet pays NAT cost and exposes traffic needlessly; a free S3 gateway endpoint routes internally. For services like Secrets Manager and SSM, interface endpoints make a fully internet-isolated app possible and safe.",
            "A narrow endpoint policy scoped to specific buckets/services is an extra defense layer above identity permissions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws ec2 create-vpc-endpoint --vpc-id vpc-0123456789abcdef0 \\\n  --service-name com.amazonaws.eu-west-1.s3 \\\n  --route-table-ids rtb-0123456789abcdef0",
          explanation: {
            ar: "إنشاء نقطة نهاية بوابة S3 لجدول توجيه خاص.",
            en: "Create an S3 gateway endpoint for a private route table.",
          },
          expectedOutput: "vpce-0123456789abcdef0 available",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: S3 وDynamoDB مجانا",
            en: "Tip: S3 and DynamoDB endpoints are free",
          },
          body: {
            ar: "نقطتا البوابة مجانيتان وتوفران كلفة NAT ومخاطر خروج؛ فعلهما افتراضيا.",
            en: "Gateway endpoints are free and save NAT cost and egress risk; enable by default.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي اتصال لأي حاجة؟ (Decision Guide)",
            en: "Decision: which connectivity for which need?",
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
                "نقطة نهاية VPC",
                "خدمات AWS من شبكة خاصة",
                "واجهة بكلفة ساعة وبيانات",
              ],
              cellsEn: [
                "VPC Endpoint",
                "AWS services from private network",
                "Interface hourly/data cost",
              ],
            },
            {
              cellsAr: [
                "Peering",
                "شبكتان أو ثلاث ببساطة",
                "لا عبور وتشابك عند النمو",
              ],
              cellsEn: [
                "Peering",
                "Two or three networks simply",
                "Non-transitive, tangles at growth",
              ],
            },
            {
              cellsAr: [
                "Transit Gateway",
                "شبكات وحسابات ومكاتب كثيرة",
                "كلفة محور وملحقات",
              ],
              cellsEn: [
                "Transit Gateway",
                "Many networks/accounts/offices",
                "Hub and attachment cost",
              ],
            },
            {
              cellsAr: [
                "Direct Connect + VPN احتياطي",
                "هجين إنتاجي ثابت الأداء",
                "إعداد وكلفة أعلى",
              ],
              cellsEn: [
                "Direct Connect + VPN backup",
                "Production hybrid, consistent performance",
                "Higher setup and cost",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من تشابك Peering لنجمة Transit (Peering Mesh to Transit Star)",
          en: "From peering mesh to Transit star",
        },
        paragraphs: {
          ar: [
            "ثلاث شبكات تربطها Peering ببساطة، وعشرون شبكة وحسابات وبيئات ومكاتب تحتاج محورا: Transit Gateway بجداول توجيه تفصل إنتاجا عن تجريب وتمنع عبورا غير مقصود، ومشاركة عبر حسابات بـResource Access Manager. التوجيه المركزي قابل للتدقيق بدل أربعين جدولا متفرقا.",
            "خطط عناوين كل شبكة بلا تداخل قبل الربط؛ المحور لا يصلح عناوين متصادمة.",
          ],
          en: [
            "Three networks peer simply; twenty networks, accounts, environments, and offices need a hub: Transit Gateway with route tables separating production from sandbox and preventing unintended transit, shared across accounts via Resource Access Manager. Central routing is auditable instead of forty scattered tables.",
            "Plan every network's addressing without overlap before connecting; a hub cannot fix colliding addresses.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ec2 describe-transit-gateways \\\n  --query "TransitGateways[].{Id:TransitGatewayId,State:State}"',
          explanation: {
            ar: "عرض بوابات العبور المركزية وحالتها.",
            en: "Show central Transit Gateways and state.",
          },
          expectedOutput: "tgw-0123456789abcdef0 available",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: Peering لا يعبر لثالثة",
            en: "Note: peering is non-transitive",
          },
          body: {
            ar: "شبكة أ مرتبطة بب وب بج لا يعني أ تصل ج؛ العبور يحتاج محورا.",
            en: "A peered to B and B to C does not mean A reaches C; transit needs a hub.",
          },
        },
      },
      {
        title: {
          ar: "VPN سريع وDirect Connect ثابت (VPN vs Direct Connect)",
          en: "VPN fast, Direct Connect consistent",
        },
        paragraphs: {
          ar: [
            "ابدأ بـVPN لربط مكتب خلال ساعات بكلفة منخفضة، وانتقل أو أضف Direct Connect حين تصبح حركة هجينة ضخمة أو زمن استجابة ثابتا شرط عمل. صمم احتياطيا دائما: خط واحد مهما كان خاصا نقطة فشل واحدة، ومسارات BGP تعلن وتسحب تلقائيا عند سقوط رابط.",
            "شفر حتى على Direct Connect إن كانت بياناتك حساسة؛ خط خاص ليس خطا مشفرا افتراضيا.",
          ],
          en: [
            "Start with VPN connecting an office in hours at low cost; move to or add Direct Connect when hybrid traffic is huge or consistent latency is a business condition. Always design backup: one line however private is a single failure point, and BGP routes advertise/withdraw automatically when a link falls.",
            "Encrypt even over Direct Connect if data is sensitive; a private line is not an encrypted line by default.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ec2 describe-vpn-connections \\\n  --query "VpnConnections[].{Id:VpnConnectionId,State:State}"',
          explanation: {
            ar: "عرض اتصالات VPN وحالتها.",
            en: "Show VPN connections and state.",
          },
          expectedOutput: "vpn-0123456789abcdef0 available",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رابط هجين واحد نقطة فشل",
            en: "Warning: one hybrid link is a failure point",
          },
          body: {
            ar: "صمم رابطين بمسارين مختلفين لأي اعتماد إنتاجي على مكتب أو مركز بيانات.",
            en: "Design two links over diverse paths for any production dependence on office/data center.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حركة S3 عبر NAT وإنترنت بلا نقطة نهاية",
          en: "Mistake: S3 traffic via NAT/internet without endpoint",
        },
        body: {
          ar: "كلفة ومخاطر خروج بلا داع ونقطة بوابة مجانية متاحة.",
          en: "Needless cost and egress risk with a free gateway endpoint available.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشابك Peering لعشرين شبكة",
          en: "Mistake: peering mesh for twenty networks",
        },
        body: {
          ar: "مئات روابط وجداول لا تُدقق؛ محور عبور مركزي هو الحل.",
          en: "Hundreds of links and tables unauditable; a central transit hub is the answer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خط Direct Connect واحد للإنتاج",
          en: "Mistake: one Direct Connect for production",
        },
        body: {
          ar: "قطع كابل واحد يعزل مركز بياناتك؛ رابط احتياطي بمسار مختلف شرط.",
          en: "One cable cut isolates your data center; a diverse backup link is mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم ربط خمسة حسابات (Exercise: connect five accounts)",
          en: "Exercise: connect five accounts",
        },
        prompt: {
          ar: "حسابات إنتاج وتطوير وأمن وشبكة وبيانات تحتاج اتصالا متحكما: اختر محورا وجداول توجيه وعزل بيئات وبرر ضد Peering.",
          en: "Production, dev, security, network, and data accounts need controlled connectivity: choose hub, route tables, environment isolation, justify vs peering.",
        },
        requirements: {
          ar: ["عزل إنتاج عن تطوير بالتوجيه.", "تبرير محور ضد تشابك."],
          en: [
            "Production/dev isolation by routing.",
            "Hub justification vs mesh.",
          ],
        },
        hint: {
          ar: "جداول توجيه المحور هي سياسة الاتصال المركزية.",
          en: "Hub route tables are the central connectivity policy.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nTransit Gateway in network account, shared via RAM\nRoute tables: prod <-> shared services only; dev <-> shared only; no prod<->dev\nSecurity account inspects egress via central firewall VPC\nEOF",
          explanation: {
            ar: "ربط محوري معزول البيئات قابل للتدقيق.",
            en: "Hub connectivity with isolated environments, auditable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تطبيق معزول بلا إنترنت (Exercise: internet-isolated app)",
          en: "Exercise: internet-isolated app design",
        },
        prompt: {
          ar: "تطبيق خاص يحتاج S3 وأسرارا وإدارة SSM وتحديثات نظام دون أي خروج إنترنت: صمم نقاط نهاية ومستودع تحديثات داخلي.",
          en: "A private app needs S3, secrets, SSM management, and OS updates with zero internet egress: design endpoints and internal update repository.",
        },
        requirements: {
          ar: [
            "نقطة نهاية لكل خدمة مطلوبة.",
            "لا مسار 0.0.0.0/0 لإنترنت أو NAT.",
          ],
          en: [
            "Endpoint per required service.",
            "No 0.0.0.0/0 internet/NAT route.",
          ],
        },
        hint: {
          ar: "كل خدمة AWS لها باب خاص؛ التحديثات من مرآة داخلية.",
          en: "Every AWS service has a private door; updates from an internal mirror.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nGateway endpoints: S3, DynamoDB (free)\nInterface endpoints: Secrets Manager, SSM, CloudWatch Logs, STS\nOS updates: internal repository mirror in shared-services VPC\nRoute tables: local + endpoints only, no IGW/NAT default route\nEOF",
          explanation: {
            ar: "تطبيق معزول تماما بنقاط نهاية خاصة.",
            en: "Fully isolated app via private endpoints.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نقاط نهاية VPC أبواب خاصة لخدمات AWS بلا إنترنت.",
      "Peering ثنائي لا يعبر، والمحور للشبكات الكثيرة.",
      "PrivateLink خدمة خاصة بلا ربط شبكتين.",
      "VPN سريع رخيص وDirect Connect ثابت مكلف.",
      "رابط هجين إنتاجي يحتاج احتياطيا دائما.",
    ],
    takeawaysEn: [
      "VPC Endpoints are private doors to AWS services without internet.",
      "Peering is pairwise non-transitive; the hub serves many networks.",
      "PrivateLink is a private service without joining networks.",
      "VPN is fast/cheap, Direct Connect consistent/costly.",
      "Production hybrid links always need backup.",
    ],
    glossary: [
      {
        term: "نقطة نهاية VPC (VPC Endpoint)",
        definition: {
          ar: "باب خاص لخدمة AWS من داخل شبكتك دون إنترنت.",
          en: "A private door to an AWS service from inside your network.",
        },
      },
      {
        term: "بوابة عبور (Transit Gateway)",
        definition: {
          ar: "محور مركزي يربط شبكات وحسابات ومكاتب بجداول توجيه.",
          en: "A central hub connecting networks/accounts/offices with route tables.",
        },
      },
      {
        term: "ربط شبكتين (VPC Peering)",
        definition: {
          ar: "اتصال مباشر ثنائي بين شبكتين بلا عبور لثالثة.",
          en: "Direct pairwise link between two VPCs, non-transitive.",
        },
      },
      {
        term: "خط خاص (Direct Connect)",
        definition: {
          ar: "اتصال فيزيائي مخصص بين مركز بياناتك وAWS عبر شريك.",
          en: "Dedicated physical connection between your data center and AWS via partner.",
        },
      },
      {
        term: "PrivateLink",
        definition: {
          ar: "استهلاك خدمة بعناوين خاصة دون ربط شبكتين كاملتين.",
          en: "Consuming a service via private addresses without joining whole networks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: endpoints and transit hub\naws ec2 describe-vpc-endpoints --query "VpcEndpoints[].ServiceName"\naws ec2 describe-transit-gateways --query "TransitGateways[].State"',
    quiz: [
      {
        questionAr: "تطبيق خاص يقرأ S3 عبر NAT ويدفع كلفة خروج. التحسين الأول؟",
        questionEn:
          "A private app reads S3 via NAT paying egress cost. First improvement?",
        optionsAr: [
          "بوابة NAT أكبر",
          "نقطة نهاية بوابة S3 المجانية بتوجيه داخلي",
          "حاوية عامة",
          "خادم وسيط عام",
        ],
        optionsEn: [
          "Bigger NAT gateway",
          "Free S3 gateway endpoint with internal routing",
          "Public bucket",
          "Public proxy server",
        ],
        answer: 1,
        explanationAr: "نقطة بوابة S3 مجانية وتلغي NAT لهذه الحركة.",
        explanationEn:
          "S3 gateway endpoint is free and removes NAT for this traffic.",
      },
      {
        questionAr:
          "عشرون شبكة وحسابا تحتاج اتصالا متحكما قابلا للتدقيق. البنية؟",
        questionEn:
          "Twenty networks/accounts need controlled auditable connectivity. Architecture?",
        optionsAr: [
          "تشابك Peering كامل",
          "كل شبكة ببوابة إنترنت",
          "بوابة عبور مركزية بجداول توجيه تفصل البيئات",
          "عناوين عامة للجميع",
        ],
        optionsEn: [
          "Full peering mesh",
          "Every network with internet gateway",
          "Central Transit Gateway with route tables separating environments",
          "Public addresses for all",
        ],
        answer: 2,
        explanationAr: "المحور يحول التشابك لنجمة مدارة مركزيا.",
        explanationEn: "The hub turns mesh into a centrally managed star.",
      },
      {
        questionAr:
          "شركة SaaS تعرض خدمتها لعملاء AWS دون إنترنت أو ربط شبكات. التقنية؟",
        questionEn:
          "A SaaS company exposes its service to AWS customers without internet or network joining. Technology?",
        optionsAr: [
          "حاوية S3 عامة",
          "VPN لكل عميل يدويا",
          "مفاتيح IAM مشتركة",
          "PrivateLink بخدمة نقطة نهاية خاصة",
        ],
        optionsEn: [
          "Public S3 bucket",
          "Manual VPN per customer",
          "Shared IAM keys",
          "PrivateLink with a private endpoint service",
        ],
        answer: 3,
        explanationAr: "PrivateLink خدمة خاصة بعناوين داخل شبكة المستهلك.",
        explanationEn:
          "PrivateLink is a private service with addresses inside the consumer network.",
      },
      {
        questionAr:
          "مركز بيانات يحتاج زمن استجابة ثابتا وحركة ضخمة لAWS مع احتياطي. التصميم؟",
        questionEn:
          "A data center needs consistent latency and huge traffic to AWS with backup. Design?",
        optionsAr: [
          "Direct Connect أساسي وVPN احتياطي بمسار مختلف",
          "VPN واحد عبر إنترنت مزدحم",
          "بريد إلكتروني للملفات",
          "خط واحد بلا احتياطي",
        ],
        optionsEn: [
          "Direct Connect primary with VPN backup over a diverse path",
          "One VPN over busy internet",
          "Email for files",
          "One line without backup",
        ],
        answer: 0,
        explanationAr: "ثبات الأداء للخط الخاص والاحتياطي للاعتمادية.",
        explanationEn:
          "Consistent performance from the private line, backup for reliability.",
      },
    ],
  },
  {
    slug: "route53-cloudfront-edge",
    titleAr:
      "DNS وتوزيع المحتوى: Route 53 وCloudFront وشهادات TLS (Route 53, CloudFront & TLS)",
    titleEn:
      "DNS and content delivery: Route 53, CloudFront, and TLS certificates",
    summaryAr:
      "وجه تطبيقك للعالم: DNS بـRoute 53 بسجلات وسياسات توجيه صحية (Health Checks) وجغرافية وزمن استجابة، وشبكة توزيع محتوى CloudFront (CDN) بتخزين طرفي وإلغاء كاش، وشهادات TLS مجانية بـACM وتجديد تلقائي، وحماية WAF، حتى يصل مستخدموك بسرعة وأمان من أقرب نقطة وتتجاوز أعطال مناطق.",
    summaryEn:
      "Your app's face to the world: Route 53 DNS with records and health/geolocation/latency routing policies, CloudFront CDN with edge caching and invalidation, free ACM TLS certificates with auto-renewal, and WAF protection—so users arrive fast and securely from the nearest point and you survive Region failures.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html",
    prerequisitesAr: [
      "فهم DNS ونطاقات وسجلات A وCNAME.",
      "إتمام دروس VPC وS3 وموازنة الحمل.",
    ],
    prerequisitesEn: [
      "Understanding DNS, domains, A/CNAME records.",
      "Completed VPC, S3, and load balancing lessons.",
    ],
    objectivesAr: [
      "إنشاء منطقة مستضافة وسجلات DNS بأنواعها الأساسية.",
      "اختيار سياسة توجيه: بسيطة وصحية وزمن استجابة وجغرافية.",
      "توزيع محتوى ثابت وديناميكي عبر CloudFront بكاش صحيح.",
      "إصدار شهادة TLS بـACM وتجديدها تلقائيا وربطها.",
      "حماية الحافة بـWAF وقواعد معدل وجيوبلوك.",
    ],
    objectivesEn: [
      "Create a hosted zone and core DNS record types.",
      "Choose routing policy: simple, failover, latency, geolocation.",
      "Deliver static/dynamic content via CloudFront with correct caching.",
      "Issue an ACM TLS certificate with auto-renewal and attach it.",
      "Protect the edge with WAF rate and geo rules.",
    ],
    explanationAr: [
      "Route 53 خدمة DNS عالمية: منطقة مستضافة (Hosted Zone) لنطاقك بسجلات A لعنوان IPv4 وAAAA لـIPv6 وCNAME لاسم آخر وMX لبريد وTXT لتحقق. سجل Alias خاص بـAWS يشير لموازن أو CloudFront بلا كلفة استعلام ويتتبع هدفه تلقائيا. زمن بقاء (TTL) قصير يسرع التغييرات ويزيد الاستعلامات، وطويل يعكسها.",
      "سياسات التوجيه (Routing Policies) ذكاء DNS: تجاوز فشل (Failover) بفحص صحة يحول لمنطقة احتياطية عند سقوط أساسية، وزمن استجابة (Latency) يرسل كل مستخدم لأسرع منطقة له، وجغرافية (Geolocation) بحسب بلد المستخدم لامتثال أو لغة، وموزونة (Weighted) لتقسيم حركة بين نسختين عند إطلاق تدريجي.",
      "CloudFront شبكة توزيع محتوى (CDN) تخزن نسخا بمئات مواقع طرفية قرب المستخدمين: صورة تطلب من القاهرة ترد من أقرب حافة لا من خادم بأيرلندا، فينخفض زمن الاستجابة وحمل الأصل (Origin) وكلفة الخروج. سلوكيات كاش (Cache Behaviors) بمسارات: ثابت طويل العمر، وAPI بلا كاش أو قصيره، وإلغاء (Invalidation) عند نشر عاجل.",
      "شهادات ACM مجانية لخدمات AWS بتجديد تلقائي بعد تحقق DNS، فلا تنتهي شهادة منسية تسقط موقعك. WAF جدار تطبيقات ويب عند الحافة أو الموازن بقواعد حقن وXSS ومعدل طلبات وحظر جغرافي، يوقف هجمات قبل وصولها أصولك. الحافة أول خط دفاع وسرعة معا.",
    ],
    explanationEn: [
      "Route 53 is a global DNS service: a hosted zone for your domain with A records for IPv4, AAAA for IPv6, CNAME for another name, MX for mail, TXT for verification. An AWS Alias record points to a balancer or CloudFront with free queries, tracking its target automatically. Short TTL speeds changes and raises queries; long TTL does the opposite.",
      "Routing policies are DNS intelligence: failover with health checks shifts to a backup Region when primary falls; latency sends each user to their fastest Region; geolocation routes by user country for compliance or language; weighted splits traffic between versions for gradual rollout.",
      "CloudFront is a CDN caching copies at hundreds of Edge Locations near users: an image requested from Cairo answers from the nearest edge, not a server in Ireland, cutting latency, origin load, and egress cost. Cache behaviors by path: static long-lived, API uncached or short, invalidation on urgent publish.",
      "ACM certificates are free for AWS services with auto-renewal after DNS validation, so no forgotten expiry drops your site. WAF is a web application firewall at the edge or balancer with injection/XSS, rate-limit, and geo-block rules, stopping attacks before they reach origins. The edge is first defense and speed together.",
    ],
    sections: [
      {
        title: {
          ar: "موقع ثابت عالمي بـS3 وCloudFront (Global Static Site)",
          en: "Global static site with S3 and CloudFront",
        },
        paragraphs: {
          ar: [
            "الوصفة الكلاسيكية: حاوية S3 خاصة بأصل مقيد الوصول (Origin Access Control) لا يقرأها إلا CloudFront، توزيع بشهادة ACM ونطاق مخصص، سجل Alias في Route 53، وكاش طويل لملفات بأسماء مهشمة. موقع سريع عالميا بلا خادم يدير ولا حاوية عامة تخاطر.",
            "أسماء ملفات ببصمة محتوى (hash) تلغي حاجة إلغاء كاش؛ كل نشر أسماء جديدة والقديم ينتهي وحده.",
          ],
          en: [
            "The classic recipe: private S3 bucket with Origin Access Control readable only by CloudFront, a distribution with ACM certificate and custom domain, an Alias record in Route 53, and long cache for hashed filenames. A globally fast site with no server to manage and no public bucket to risk.",
            "Content-hashed filenames remove cache-invalidation need; each publish is new names, old ones expire alone.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws cloudfront list-distributions \\\n  --query "DistributionList.Items[].{Id:Id,Domain:DomainName,Status:Status}"',
          explanation: {
            ar: "عرض توزيعات CloudFront وحالتها.",
            en: "Show CloudFront distributions and status.",
          },
          expectedOutput: "E1234567890ABC Deployed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حاوية خاصة خلف CloudFront",
            en: "Tip: private bucket behind CloudFront",
          },
          body: {
            ar: "تحكم وصول أصل OAC يجعل CloudFront القارئ الوحيد؛ لا حاجة علنية أبدا.",
            en: "Origin Access Control makes CloudFront the only reader; public is never needed.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي سياسة توجيه وكاش؟ (Decision Guide)",
            en: "Decision: which routing and cache policy?",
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
                "تجاوز فشل Failover",
                "أساسي واحتياطي بفحص صحة",
                "تحويل بدقائق لا ثوان",
              ],
              cellsEn: [
                "Failover",
                "Primary/backup with health check",
                "Shift in minutes, not seconds",
              ],
            },
            {
              cellsAr: [
                "زمن استجابة Latency",
                "مناطق متعددة نشطة",
                "بيانات متزامنة مطلوبة",
              ],
              cellsEn: [
                "Latency",
                "Multiple active Regions",
                "Synchronized data required",
              ],
            },
            {
              cellsAr: [
                "جغرافية Geolocation",
                "امتثال أو لغة بحسب بلد",
                "VPN المستخدم يخدع الموقع",
              ],
              cellsEn: [
                "Geolocation",
                "Compliance/language by country",
                "User VPN spoofs location",
              ],
            },
            {
              cellsAr: [
                "كاش ثابت طويل مهشم",
                "صور وسكربتات بإصدارات",
                "نشر بأسماء جديدة دائما",
              ],
              cellsEn: [
                "Long hashed static cache",
                "Versioned images/scripts",
                "Always publish new names",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجاوز فشل بين منطقتين بـDNS (DNS Failover Between Regions)",
          en: "DNS failover between Regions",
        },
        paragraphs: {
          ar: [
            "تطبيق بمنطقة أساسية واحتياطية: فحص صحة Route 53 يراقب الأساسي، وسجل تجاوز فشل يحول الحركة للاحتياطي عند سقوطه خلال دقائق بحسب TTL وفحص. بيانات متزامنة أو قابلة للاسترداد شرط؛ DNS يحول الحركة ولا ينسخ البيانات سحريا.",
            "اختبر التجاوز بتمرين فعلي؛ مسار احتياطي لم يُجرب يفشل غالبا يوم الحاجة.",
          ],
          en: [
            "An app with primary and backup Regions: a Route 53 health check watches primary, and a failover record shifts traffic to backup within minutes per TTL and check interval. Synchronized or recoverable data is a condition; DNS shifts traffic, it does not magically copy data.",
            "Test failover with a real drill; an untried backup path usually fails on need day.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws route53 list-health-checks \\\n  --query "HealthChecks[].{Id:Id,Type:HealthCheckConfig.Type}"',
          explanation: {
            ar: "عرض فحوص صحة Route 53.",
            en: "Show Route 53 health checks.",
          },
          expectedOutput: "abc-123 HTTPS",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: TTL طويل يؤخر التجاوز",
            en: "Warning: long TTL delays failover",
          },
          body: {
            ar: "سجلات تجاوز فشل تحتاج TTL قصيرا حتى يرى العالم التحويل سريعا.",
            en: "Failover records need short TTL so the world sees the shift quickly.",
          },
        },
      },
      {
        title: {
          ar: "كاش صحيح بلا محتوى قديم خطير (Correct Caching)",
          en: "Correct caching without dangerous stale content",
        },
        paragraphs: {
          ar: [
            "كاش طويل لثابت مهشم، وقصير أو معدوم لAPI وشخصي، وترويسات Cache-Control من الأصل تحكم الحافة والمتصفح. خطأ كاش محتوى خاص بمفتاح عام قد يسرب بيانات مستخدم لآخر؛ راجع مفاتيح كاش (Cache Keys) وكوكيز وترويسات تدخل التمييز.",
            "عند شك بمحتوى قديم، إلغاء مسار محدد أرخص من إلغاء كل شيء وضرب الأصل بذروة.",
          ],
          en: [
            "Long cache for hashed static, short or none for API/personal, and Cache-Control headers from origin governing edge and browser. Caching private content under a public key can leak one user's data to another; review cache keys and which cookies/headers differentiate.",
            "When stale content is suspected, invalidating a specific path is cheaper than everything and stampeding the origin.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws cloudfront create-invalidation --distribution-id E1234567890ABC \\\n  --paths "/index.html"',
          explanation: {
            ar: "إلغاء كاش صفحة رئيسية بعد نشر عاجل.",
            en: "Invalidate homepage cache after urgent publish.",
          },
          expectedOutput: "Invalidation I123 InProgress",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا تكاش محتوى خاصا بمفتاح عام",
            en: "Security: never cache private content under a public key",
          },
          body: {
            ar: "صفحات حساب وAPI مصادقة خارج الكاش أو بمفتاح يميز المستخدم بأمان.",
            en: "Account pages and authenticated APIs stay out of cache or keyed safely per user.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حاوية موقع عامة بدل OAC خاص",
          en: "Mistake: public website bucket instead of private OAC",
        },
        body: {
          ar: "علنية بلا داع تسرب ما وراء الموقع؛ CloudFront قارئ وحيد بحاوية خاصة.",
          en: "Needless public exposure leaks beyond the site; CloudFront as sole reader of a private bucket.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شهادة منتهية منسية تسقط الموقع",
          en: "Mistake: forgotten expired certificate drops site",
        },
        body: {
          ar: "ACM بتجديد تلقائي يلغي هذا الحادث الكلاسيكي تماما.",
          en: "ACM auto-renewal eliminates this classic incident entirely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش API خاص بمفتاح عام",
          en: "Mistake: caching private API under public key",
        },
        body: {
          ar: "بيانات مستخدم تصل آخر من الحافة؛ خاص خارج الكاش أو مفتاح آمن.",
          en: "One user's data reaches another from the edge; private stays uncached or safely keyed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انشر موقعا ثابتا عالميا (Exercise: publish a global static site)",
          en: "Exercise: publish a global static site",
        },
        prompt: {
          ar: "صمم نشر موقع توثيق: حاوية، CloudFront، شهادة، سجل DNS، كاش، وخطوات تحقق، بلا أي علنية.",
          en: "Design publishing a docs site: bucket, CloudFront, certificate, DNS record, cache, verification steps, with zero public exposure.",
        },
        requirements: {
          ar: ["حاوية خاصة بـOAC.", "شهادة ACM وسجل Alias."],
          en: ["Private bucket with OAC.", "ACM certificate and Alias record."],
        },
        hint: {
          ar: "الحافة تقرأ، والعالم يرى الحافة فقط.",
          en: "The edge reads; the world sees only the edge.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nS3 private + OAC; CloudFront distribution, ACM cert (us-east-1), custom domain\nRoute 53 Alias A/AAAA -> distribution; hashed assets cache 1y, index.html 60s\nVerify: direct S3 URL denied, site HTTPS 200 from two continents\nEOF",
          explanation: {
            ar: "نشر موقع ثابت عالمي آمن بلا علنية.",
            en: "Secure global static site with no public exposure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تجاوز فشل منطقتين (Exercise: two-Region failover plan)",
          en: "Exercise: two-Region failover plan",
        },
        prompt: {
          ar: "تطبيق بمنطقة أساسية واحتياطية باردة: صمم فحص صحة وTTL وبيانات وتمرين تجاوز ومعيار نجاح زمني.",
          en: "App with primary Region and cold backup: design health check, TTL, data, failover drill, and timed success criteria.",
        },
        requirements: {
          ar: ["هدف زمن تحويل محدد.", "بيانات قابلة للاسترداد موثقة."],
          en: ["Defined shift-time target.", "Documented recoverable data."],
        },
        hint: {
          ar: "DNS يحول حركة، والبيانات مسؤولية تصميمك المسبق.",
          en: "DNS shifts traffic; data is your prior design responsibility.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nHealth check HTTPS /healthz 30s, failover record TTL 60\nData: Aurora global / S3 replication + tested restore in backup Region\nDrill quarterly: simulate primary failure, measure shift < 5 min, verify writes\nEOF",
          explanation: {
            ar: "خطة تجاوز فشل مجربة بزمن مستهدف.",
            en: "Tested failover plan with time target.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Route 53 DNS بسياسات توجيه ذكية وفحص صحة.",
      "CloudFront يقرب المحتوى ويحمي الأصل ويخفض الكلفة.",
      "حاوية خاصة خلف OAC لا علنية أبدا لموقع.",
      "ACM شهادات مجانية بتجديد تلقائي.",
      "كاش خاص بمفتاح عام تسريب ينتظر حدوثه.",
    ],
    takeawaysEn: [
      "Route 53 is DNS with smart routing policies and health checks.",
      "CloudFront brings content closer, protects origin, cuts cost.",
      "Private bucket behind OAC, never public for a site.",
      "ACM certificates are free with auto-renewal.",
      "Private cache under a public key is a leak waiting to happen.",
    ],
    glossary: [
      {
        term: "منطقة مستضافة (Hosted Zone)",
        definition: {
          ar: "حاوية سجلات DNS لنطاق في Route 53.",
          en: "A container of DNS records for a domain in Route 53.",
        },
      },
      {
        term: "سجل Alias (Alias Record)",
        definition: {
          ar: "سجل AWS يشير لموازن أو CloudFront ويتتبع هدفه.",
          en: "An AWS record pointing to balancer/CloudFront, tracking its target.",
        },
      },
      {
        term: "شبكة توزيع محتوى (CDN)",
        definition: {
          ar: "مواقع طرفية تخزن نسخ محتوى قرب المستخدمين.",
          en: "Edge locations caching content copies near users.",
        },
      },
      {
        term: "تحكم وصول أصل (OAC)",
        definition: {
          ar: "يجعل CloudFront القارئ الوحيد لحاوية S3 خاصة.",
          en: "Makes CloudFront the only reader of a private S3 bucket.",
        },
      },
      {
        term: "جدار تطبيقات ويب (WAF)",
        definition: {
          ar: "قواعد حماية HTTP عند حافة أو موازن ضد هجمات.",
          en: "HTTP protection rules at edge/balancer against attacks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: DNS and CDN inspection\naws route53 list-hosted-zones --query "HostedZones[].Name"\naws cloudfront list-distributions --query "DistributionList.Items[].DomainName"',
    quiz: [
      {
        questionAr:
          "موقع ثابت على S3 يجب أن يراه العالم دون حاوية عامة. التصميم؟",
        questionEn:
          "A static site on S3 must be world-visible without a public bucket. Design?",
        optionsAr: [
          "حاوية عامة بقائمة ملفات",
          "مفاتيح IAM لكل زائر",
          "CloudFront أمام حاوية خاصة بتحكم وصول أصل OAC",
          "خادم واحد مكشوف",
        ],
        optionsEn: [
          "Public bucket with file listing",
          "IAM keys for every visitor",
          "CloudFront in front of a private bucket with Origin Access Control",
          "One exposed server",
        ],
        answer: 2,
        explanationAr: "الحافة تقرأ خاصة وتقدم عاما بأمان.",
        explanationEn: "The edge reads privately and serves publicly, safely.",
      },
      {
        questionAr:
          "منطقة أساسية سقطت ويجب تحويل الحركة لاحتياطية تلقائيا. آلية Route 53؟",
        questionEn:
          "Primary Region fell; traffic must shift to backup automatically. Route 53 mechanism?",
        optionsAr: [
          "سجل MX بريدي",
          "TTL طويل جدا",
          "تغيير يدوي بعد أسبوع",
          "سجل تجاوز فشل بفحص صحة وTTL قصير",
        ],
        optionsEn: [
          "MX mail record",
          "Very long TTL",
          "Manual change after a week",
          "Failover record with health check and short TTL",
        ],
        answer: 3,
        explanationAr: "فحص الصحة يكشف السقوط والسجل يحول الحركة.",
        explanationEn:
          "Health check detects the fall; the record shifts traffic.",
      },
      {
        questionAr: "شهادة TLS انتهت فأسقطت موقعا. الوقاية الدائمة في AWS؟",
        questionEn:
          "A TLS certificate expired and dropped a site. Permanent AWS prevention?",
        optionsAr: [
          "شهادة ACM بتجديد تلقائي وتحقق DNS",
          "تذكير ورقي سنوي",
          "إلغاء HTTPS",
          "شهادة ذاتية التوقيع للعامة",
        ],
        optionsEn: [
          "ACM certificate with auto-renewal and DNS validation",
          "Yearly paper reminder",
          "Remove HTTPS",
          "Self-signed certificate for public",
        ],
        answer: 0,
        explanationAr: "التجديد التلقائي يلغي النسيان البشري من المعادلة.",
        explanationEn:
          "Auto-renewal removes human forgetting from the equation.",
      },
      {
        questionAr:
          "صفحة حساب مستخدم ظهرت لمستخدم آخر من كاش الحافة. السبب الأرجح؟",
        questionEn:
          "A user's account page appeared to another from edge cache. Likely cause?",
        optionsAr: [
          "DNS بطيء",
          "محتوى خاص خُزن بمفتاح كاش عام لا يميز المستخدم",
          "شهادة ACM مجانية",
          "منطقة بعيدة",
        ],
        optionsEn: [
          "Slow DNS",
          "Private content cached under a public cache key not distinguishing users",
          "Free ACM certificate",
          "Far Region",
        ],
        answer: 1,
        explanationAr: "مفتاح كاش لا يميز الخاص يسربه للعامة.",
        explanationEn:
          "A cache key not distinguishing private leaks it publicly.",
      },
    ],
  },
  {
    slug: "rds-aurora-elasticache",
    titleAr:
      "قواعد علائقية مُدارة RDS وAurora وذاكرة ElastiCache (RDS, Aurora & ElastiCache)",
    titleEn: "Managed relational databases: RDS, Aurora, and ElastiCache",
    summaryAr:
      "قواعد بيانات علائقية دون إدارة خوادم: RDS بمحركات MySQL وPostgreSQL وغيرها، وAurora سحابية الأصل بتخزين موزع ونسخ قراءة، وتوافر متعدد مناطق (Multi-AZ) ونسخ قراءة (Read Replicas)، ونسخ احتياطي واسترداد لنقطة زمنية (PITR)، ووكيل اتصالات RDS Proxy، وذاكرة مؤقتة ElastiCache بـRedis وMemcached لتخفيف قاعدة البيانات.",
    summaryEn:
      "Relational databases without server management: RDS with MySQL/PostgreSQL and more, cloud-native Aurora with distributed storage and read replicas, Multi-AZ availability, point-in-time recovery, RDS Proxy connection pooling, and ElastiCache Redis/Memcached to relieve the database.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html",
    prerequisitesAr: [
      "أساسيات SQL وقواعد علائقية.",
      "إتمام دروس VPC والتخزين.",
    ],
    prerequisitesEn: [
      "SQL and relational database basics.",
      "Completed VPC and storage lessons.",
    ],
    objectivesAr: [
      "التمييز بين RDS وAurora وإدارة ذاتية على EC2.",
      "شرح Multi-AZ للتوافر ونسخ قراءة للتوسع القرائي.",
      "ضبط نسخ احتياطي واسترداد لنقطة زمنية PITR.",
      "استخدام RDS Proxy لتجميع اتصالات أسطول متوسع.",
      "تخفيف قاعدة بذاكرة ElastiCache Redis بأنماط كاش صحيحة.",
    ],
    objectivesEn: [
      "Distinguish RDS vs Aurora vs self-managed on EC2.",
      "Explain Multi-AZ for availability and read replicas for read scaling.",
      "Configure backups and point-in-time recovery.",
      "Use RDS Proxy to pool connections from a scaling fleet.",
      "Relieve a database with ElastiCache Redis using correct cache patterns.",
    ],
    explanationAr: [
      "RDS قاعدة علائقية مُدارة: AWS تدير عتادا ونظاما وتحديث محرك ونسخا وتصحيحا بجدولة تختارها، وأنت تدير مخططا واستعلامات ومستخدمين. محركات MySQL وPostgreSQL وMariaDB وOracle وSQL Server. إدارة ذاتية على EC2 تحكم كامل بعبء كامل، ولا تبرر إلا بمتطلب خاص لا تدعمه الخدمة المُدارة.",
      "Aurora محرك متوافق MySQL/PostgreSQL مبني للسحابة: تخزين موزع ينسخ ست نسخ عبر ثلاث مناطق توافر ويكبر تلقائيا، ونسخ قراءة سريعة تشارك التخزين نفسه، وتجاوز فشل أسرع، ونسخة بلا خادم (Serverless) تتوسع بالطلب. كلفة أعلى قليلا مقابل أداء وتوافر يتفوقان على RDS تقليدي لأحمال جادة.",
      "توافر وتوسع مفهومان مختلفان: Multi-AZ نسخة احتياطية متزامنة في منطقة أخرى تتولى تلقائيا عند فشل أساسية لتوافر، ولا تخدم قراءة. نسخ قراءة (Read Replicas) غير متزامنة تخدم قراءات وتقارير لتوسع، وقد تتأخر لحظات عن الأساسي. خلطهما خطأ كلاسيكي: نسخة قراءة ليست خطة توافر فورية، وMulti-AZ ليست توسع قراءة.",
      "نسخ تلقائي يومي وسجلات معاملات تمنح استردادا لنقطة زمنية (PITR) لأي ثانية ضمن نافذة احتفاظ، ولقطات يدوية تعيش بعد حذف القاعدة. وكيل RDS Proxy يجمع آلاف اتصالات أسطول متوسع في بركة صغيرة نحو القاعدة فيحميها من فيض اتصالات عند توسع أو تجاوز فشل. وذاكرة ElastiCache Redis تخزن نتائج ساخنة بميلي ثوان فتخفف قاعدة من قراءات متكررة.",
    ],
    explanationEn: [
      "RDS is a managed relational database: AWS manages hardware, OS, engine updates, backups, and patching on your schedule; you manage schema, queries, and users. Engines include MySQL, PostgreSQL, MariaDB, Oracle, SQL Server. Self-managing on EC2 is full control with full burden, justified only by a special requirement the managed service lacks.",
      "Aurora is a MySQL/PostgreSQL-compatible engine built for cloud: distributed storage replicating six copies across three AZs, auto-growing, fast read replicas sharing the same storage, faster failover, and a Serverless variant scaling with demand. Slightly higher cost for performance and availability beating traditional RDS for serious workloads.",
      "Availability and scaling are different concepts: Multi-AZ is a synchronous standby in another AZ taking over automatically on primary failure for availability, serving no reads. Read replicas are asynchronous, serving reads/reports for scaling, possibly lagging moments behind primary. Confusing them is classic: a read replica is not an instant availability plan, and Multi-AZ is not read scaling.",
      "Daily automated backups plus transaction logs give point-in-time recovery to any second within a retention window; manual snapshots outlive database deletion. RDS Proxy pools thousands of scaling-fleet connections into a small pool toward the database, protecting it from connection floods during scaling or failover. ElastiCache Redis stores hot results in milliseconds, relieving the database of repeated reads.",
    ],
    sections: [
      {
        title: {
          ar: "قاعدة إنتاجية آمنة ومتوافرة (Production Database)",
          en: "A secure, available production database",
        },
        paragraphs: {
          ar: [
            "وصفة إنتاج: شبكات بيانات معزولة عبر منطقتين، مجموعة أمن تقبل من تطبيق فقط، تشفير KMS، Multi-AZ، نسخ تلقائي باحتفاظ أسبوعين على الأقل، حماية حذف، أسرار في Secrets Manager بتدوير، ومراقبة اتصالات وزمن استعلام. كل عنصر يغلق حادثا معروفا.",
            "اختبر استرداد PITR لبيئة معزولة دوريا؛ نسخ لم يُسترد افتراض لا ضمان.",
          ],
          en: [
            "Production recipe: isolated data subnets across two AZs, security group accepting only from app, KMS encryption, Multi-AZ, automated backups retained at least two weeks, deletion protection, secrets in Secrets Manager with rotation, and monitoring of connections and query latency. Each element closes a known incident.",
            "Test PITR restore to an isolated environment periodically; an unrestored backup is an assumption.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws rds describe-db-instances \\\n  --query "DBInstances[].{Id:DBInstanceIdentifier,Engine:Engine,MultiAZ:MultiAZ,Status:DBInstanceStatus}"',
          explanation: {
            ar: "عرض قواعد RDS ومحركاتها وتوافرها المتعدد.",
            en: "Show RDS databases, engines, and Multi-AZ status.",
          },
          expectedOutput: "sanad-prod postgres MultiAZ true available",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: قاعدة في شبكة معزولة فقط",
            en: "Security: database in isolated subnets only",
          },
          body: {
            ar: "لا عنوان عام ولا مسار إنترنت لقاعدة إنتاج أبدا.",
            en: "No public address or internet route for a production database, ever.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي قاعدة وأي توسع؟ (Decision Guide)",
            en: "Decision: which database, which scaling?",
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
                "RDS قياسي",
                "علائقي تقليدي بكلفة متوقعة",
                "تخزين مرتبط بقرص واحد أساسي",
              ],
              cellsEn: [
                "Standard RDS",
                "Traditional relational, predictable cost",
                "Storage tied to one primary volume",
              ],
            },
            {
              cellsAr: [
                "Aurora",
                "أداء وتوافر ونسخ قراءة سريعة",
                "كلفة أعلى من RDS بسيط",
              ],
              cellsEn: [
                "Aurora",
                "Performance, availability, fast replicas",
                "Costlier than simple RDS",
              ],
            },
            {
              cellsAr: [
                "Multi-AZ",
                "توافر وتجاوز فشل تلقائي",
                "لا يخدم قراءة ولا يوسع",
              ],
              cellsEn: [
                "Multi-AZ",
                "Availability and auto-failover",
                "Serves no reads, does not scale",
              ],
            },
            {
              cellsAr: [
                "نسخة قراءة + Redis",
                "توسع قراءة وكاش ساخن",
                "تأخر اتساق يجب قبوله بوعي",
              ],
              cellsEn: [
                "Read replica + Redis",
                "Read scaling and hot cache",
                "Consistency lag must be consciously accepted",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توسع قراءة وكاش بلا كسر اتساق (Read Scaling & Cache)",
          en: "Read scaling and cache without breaking consistency",
        },
        paragraphs: {
          ar: [
            "قراءات تقارير ثقيلة على نسخة قراءة، وقراءات ساخنة متكررة في Redis بنمط كاش جانبي (Cache-Aside): اقرأ الكاش، عند غياب اقرأ قاعدة واملأ الكاش بعمر انتهاء. كتابة تحدث قاعدة وتبطل مفتاح كاش. اتساق نهائي مقبول لكتالوج، وغير مقبول لرصيد حساب يقرأ نسخة متأخرة.",
            "حدد لكل قراءة حاجة اتساقها: قوي من أساسي، أو متأخر مقبول من نسخة وكاش.",
          ],
          en: [
            "Heavy report reads go to a read replica; hot repeated reads live in Redis cache-aside: read cache, on miss read database and fill cache with TTL. Writes update database and invalidate the cache key. Eventual consistency is fine for a catalog, unacceptable for an account balance reading a lagging replica.",
            "Define each read's consistency need: strong from primary, or acceptable lag from replica/cache.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws elasticache describe-cache-clusters \\\n  --query "CacheClusters[].{Id:CacheClusterId,Engine:Engine,Status:CacheClusterStatus}"',
          explanation: {
            ar: "عرض عناقيد ذاكرة مؤقتة ومحركاتها.",
            en: "Show cache clusters and engines.",
          },
          expectedOutput: "sanad-cache redis available",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الكاش يخفي بطء استعلام لا يصلحه",
            en: "Tip: cache hides slow queries, does not fix them",
          },
          body: {
            ar: "فهرس مفقود سيظهر عند انتهاء كاش ذروة؛ صلح الاستعلام وكاش فوقه.",
            en: "A missing index surfaces when cache expires at peak; fix the query, then cache above it.",
          },
        },
      },
      {
        title: {
          ar: "فيض اتصالات الأسطول المتوسع (Connection Flood)",
          en: "Scaling fleet connection flood",
        },
        paragraphs: {
          ar: [
            "مئة خادم تطبيق كل منها خمسون اتصالا يعني خمسة آلاف اتصال تخنق قاعدة بذاكرة وعمليات. RDS Proxy يجمعها في بركة صغيرة نحو القاعدة ويعيد استخدامها، ويسرع تجاوز فشل بتوجيه اتصالات لأساسي جديد دون إعادة بناء أسطول. Lambda خاصة تحتاج وكيلا لأن نسخها تتكاثر بلا حدود.",
            "اضبط بركة تطبيق صغيرة ومهلات اتصال؛ اتصال خامل مفتوح مورد محجوز بلا عمل.",
          ],
          en: [
            "A hundred app servers with fifty connections each means five thousand connections choking a database with memory and processes. RDS Proxy pools them into a small pool toward the database, reusing them, and speeds failover by routing to the new primary without fleet rebuild. Lambda especially needs a proxy because its copies multiply unboundedly.",
            "Tune small app pools and connection timeouts; an idle open connection is a reserved resource doing nothing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws rds describe-db-proxies \\\n  --query "DBProxies[].{Name:DBProxyName,Status:Status}"',
          explanation: {
            ar: "عرض وكلاء اتصالات RDS وحالتهم.",
            en: "Show RDS proxies and status.",
          },
          expectedOutput: "sanad-proxy available",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توسع تطبيق قد يسقط قاعدته",
            en: "Warning: app scaling can drop its database",
          },
          body: {
            ar: "سقف أسطول وبركة اتصالات ووكيل يحمون القاعدة من نجاح تطبيقك.",
            en: "Fleet ceiling, connection pools, and a proxy protect the database from your app's success.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة قراءة خطة توافر",
          en: "Mistake: read replica as availability plan",
        },
        body: {
          ar: "غير متزامنة وقد تتأخر وتحتاج ترقية يدوية؛ Multi-AZ للتوافر التلقائي.",
          en: "Asynchronous, possibly lagging, needs manual promotion; Multi-AZ is for automatic availability.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة بعنوان عام لسهولة وصول",
          en: "Mistake: public database for easy access",
        },
        body: {
          ar: "مسح إنترنت وهجمات كلمات مرور بلا توقف؛ شبكة معزولة ومجموعة تطبيق فقط.",
          en: "Internet scanning and password attacks nonstop; isolated subnets, app group only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش بلا إبطال عند كتابة",
          en: "Mistake: cache without write invalidation",
        },
        body: {
          ar: "بيانات قديمة تعيش حتى انتهاء عمرها؛ أبطل مفتاحا عند كل تحديث.",
          en: "Stale data lives until TTL; invalidate the key on every update.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم قاعدة متجر إنتاجية (Exercise: store database design)",
          en: "Exercise: production store database design",
        },
        prompt: {
          ar: "متجر بذروة موسمية وقراءات كتالوج ضخمة وكتابات طلبات حرجة: صمم محركا وتوافرا ونسخ قراءة وكاشا ونسخا احتياطيا.",
          en: "Store with seasonal peak, huge catalog reads, critical order writes: design engine, availability, replicas, cache, and backups.",
        },
        requirements: {
          ar: ["فصل قراءة كتالوج عن كتابة طلبات.", "استرداد نقطة زمنية مجرب."],
          en: [
            "Separate catalog reads from order writes.",
            "Tested point-in-time recovery.",
          ],
        },
        hint: {
          ar: "اتساق قوي للطلبات، ومتأخر مقبول للكتالوج.",
          en: "Strong consistency for orders, acceptable lag for catalog.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nAurora PostgreSQL Multi-AZ writer for orders (strong consistency)\n2 read replicas for catalog/reports; Redis cache-aside catalog TTL 60s\nRDS Proxy pooling; automated backups 14d PITR; quarterly restore drill\nIsolated data subnets, SG from app only, Secrets Manager rotation\nEOF",
          explanation: {
            ar: "تصميم قاعدة متجر بفصل اتساق قراءة وكتابة.",
            en: "Store database design separating read/write consistency.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص قاعدة مختنقة اتصالات (Exercise: connection-choked DB)",
          en: "Exercise: diagnose a connection-choked database",
        },
        prompt: {
          ar: "ذروة توسع أسطول رفعت اتصالات قاعدة لخمسة آلاف وبطأت كل شيء: اذكر أسبابا وفحوصا وإصلاحا فوريا وبعيدا.",
          en: "Fleet scaling peak raised database connections to five thousand, slowing everything: name causes, checks, immediate and long-term fixes.",
        },
        requirements: {
          ar: ["إصلاح فوري يحمي القاعدة.", "حل بعيد بوكيل وبرك."],
          en: [
            "Immediate fix protecting the database.",
            "Long-term proxy and pool solution.",
          ],
        },
        hint: {
          ar: "نجاح التوسع بلا تجميع اتصالات ينقل الانهيار للقاعدة.",
          en: "Scaling success without connection pooling moves the crash to the database.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nCheck: connections per app instance x fleet size; idle connections; slow queries\nImmediate: cap ASG max, shrink app pools, kill idle sessions\nLong-term: RDS Proxy, cache hot reads in Redis, read replica for reports\nEOF",
          explanation: {
            ar: "تشخيص اختناق اتصالات بإصلاحين فوري وبعيد.",
            en: "Connection-choking diagnosis with immediate and long-term fixes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RDS إدارة محرك ونسخ، وأنت تدير مخططا واستعلاما.",
      "Aurora تخزين موزع ونسخ قراءة سريعة لأحمال جادة.",
      "Multi-AZ توافر، ونسخ قراءة توسع، لا خلط بينهما.",
      "PITR مجرب الاسترداد ضمان بيانات حقيقي.",
      "وكيل اتصالات وكاش يحميان قاعدة من نجاح تطبيق.",
    ],
    takeawaysEn: [
      "RDS manages engine/backups; you manage schema and queries.",
      "Aurora is distributed storage and fast replicas for serious workloads.",
      "Multi-AZ is availability, replicas are scaling—never confuse them.",
      "Restore-tested PITR is the real data guarantee.",
      "Proxy and cache protect the database from app success.",
    ],
    glossary: [
      {
        term: "توافر متعدد مناطق (Multi-AZ)",
        definition: {
          ar: "نسخة احتياطية متزامنة تتولى تلقائيا عند فشل أساسية.",
          en: "Synchronous standby auto-taking over on primary failure.",
        },
      },
      {
        term: "نسخة قراءة (Read Replica)",
        definition: {
          ar: "نسخة غير متزامنة تخدم قراءات لتوسع قرائي.",
          en: "Asynchronous copy serving reads for read scaling.",
        },
      },
      {
        term: "استرداد نقطة زمنية (PITR)",
        definition: {
          ar: "استرداد قاعدة لأي ثانية ضمن نافذة نسخ احتياطي.",
          en: "Restoring a database to any second within backup window.",
        },
      },
      {
        term: "وكيل اتصالات (RDS Proxy)",
        definition: {
          ar: "يجمع اتصالات تطبيق كثيرة في بركة صغيرة نحو قاعدة.",
          en: "Pools many app connections into a small pool toward the database.",
        },
      },
      {
        term: "كاش جانبي (Cache-Aside)",
        definition: {
          ar: "نمط قراءة كاش ثم قاعدة عند غياب وملء كاش بعمر انتهاء.",
          en: "Read cache, on miss read DB and fill cache with TTL.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: database availability inspection\naws rds describe-db-instances --query "DBInstances[].{Id:DBInstanceIdentifier,MultiAZ:MultiAZ}"\naws elasticache describe-cache-clusters --query "CacheClusters[].Engine"',
    quiz: [
      {
        questionAr:
          "قاعدة أساسية سقطت ويجب أن تتولى نسخة تلقائيا بلا فقد معاملات ملتزمة. الآلية؟",
        questionEn:
          "Primary database fell; a copy must take over automatically without losing committed transactions. Mechanism?",
        optionsAr: [
          "نسخة قراءة متأخرة",
          "لقطة أسبوعية",
          "كاش Redis",
          "Multi-AZ بنسخة متزامنة وتجاوز فشل تلقائي",
        ],
        optionsEn: [
          "Lagging read replica",
          "Weekly snapshot",
          "Redis cache",
          "Multi-AZ with synchronous standby and automatic failover",
        ],
        answer: 3,
        explanationAr: "التزامن والتولى التلقائي تعريف Multi-AZ.",
        explanationEn: "Synchrony and automatic takeover define Multi-AZ.",
      },
      {
        questionAr:
          "تقارير ثقيلة تبطئ كتابات طلبات على نفس القاعدة. تخفيف أول؟",
        questionEn:
          "Heavy reports slow order writes on the same database. First relief?",
        optionsAr: [
          "نسخة قراءة للتقارير وكاش كتالوج في Redis",
          "حذف فهارس",
          "قاعدة عامة العنوان",
          "إيقاف نسخ احتياطي",
        ],
        optionsEn: [
          "Read replica for reports and catalog cache in Redis",
          "Delete indexes",
          "Public-address database",
          "Stop backups",
        ],
        answer: 0,
        explanationAr: "فصل قراءة ثقيلة عن كتابة حرجة يحمي الطلبات.",
        explanationEn:
          "Separating heavy reads from critical writes protects orders.",
      },
      {
        questionAr:
          "حذف جدول بالخطأ قبل ساعتين ويجب استرداد ما قبل الحذف بدقيقة. القدرة؟",
        questionEn:
          "A table was dropped two hours ago; restore to a minute before deletion. Capability?",
        optionsAr: [
          "كاش متصفح",
          "استرداد نقطة زمنية PITR من نسخ وسجلات معاملات",
          "نسخة قراءة حالية",
          "إعادة تشغيل خادم",
        ],
        optionsEn: [
          "Browser cache",
          "Point-in-time recovery from backups and transaction logs",
          "Current read replica",
          "Server restart",
        ],
        answer: 1,
        explanationAr: "PITR يعيد القاعدة لأي ثانية ضمن نافذة الاحتفاظ.",
        explanationEn: "PITR returns the database to any second in retention.",
      },
      {
        questionAr: "أسطول Lambda متكاثر يفتح آلاف اتصالات قاعدة. الحماية؟",
        questionEn:
          "Multiplying Lambda fleet opens thousands of database connections. Protection?",
        optionsAr: [
          "قاعدة أكبر بلا حدود اتصال",
          "كلمة مرور أقوى",
          "RDS Proxy يجمع الاتصالات في بركة صغيرة",
          "منطقة أبعد",
        ],
        optionsEn: [
          "Bigger database with unlimited connections",
          "Stronger password",
          "RDS Proxy pooling connections into a small pool",
          "Farther Region",
        ],
        answer: 2,
        explanationAr: "الوكيل يمتص فيض اتصالات نسخ متكاثرة.",
        explanationEn:
          "The proxy absorbs connection floods from multiplying copies.",
      },
    ],
  },
];
