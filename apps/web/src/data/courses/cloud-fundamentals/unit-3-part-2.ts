import type { CourseLesson } from "@/data/course-types";

export const cloudUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "well-architected-design",
    titleAr:
      "المعمارية الجيدة (Well-Architected): موازنة أمن وموثوقية وأداء وكلفة واستدامة",
    titleEn:
      "Well-architected design: balancing security, reliability, performance, cost, and sustainability",
    summaryAr:
      "تصميم سحابي جيد ليس أكبر خدمات بل موازنات واعية بين ركائز: تميز تشغيلي، أمن، موثوقية، كفاءة أداء، تحسين كلفة، واستدامة — إطار Well-Architected عند AWS ومقابلاته عند Azure وGoogle Cloud. نراجع معمارية متجر كاملة بقائمة فحص، ونقارن خدمات مزودين بجدول مقابلات، ونتخذ قرارات مقايضة موثقة: بساطة مقابل مرونة، خدمة مدارة مقابل تحكم، منطقة واحدة مقابل عالمية.",
    summaryEn:
      "Good cloud design is not the biggest services but conscious balances between pillars: operational excellence, security, reliability, performance efficiency, cost optimization, and sustainability—the Well-Architected framework at AWS and counterparts at Azure and Google Cloud. We review a complete store architecture with a checklist, compare provider services in a mapping table, and make documented trade-off decisions: simplicity vs flexibility, managed service vs control, one region vs global.",
    duration: "65 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
    prerequisitesAr: [
      "كل دروس الكورس السابقة تجتمع هنا في مراجعة معمارية.",
      "فكرة مقايضة هندسية: لا حل مثالي لكل معيار معًا.",
      "لا حساب مطلوب؛ مراجعات تصميم على مخططات.",
    ],
    prerequisitesEn: [
      "All previous course lessons meet here in an architecture review.",
      "Idea of engineering trade-off: no solution perfect on every criterion together.",
      "No account needed; design reviews on diagrams.",
    ],
    objectivesAr: [
      "شرح ركائز معمارية جيدة الست وأسئلة كل ركيزة.",
      "مراجعة معمارية متجر بقائمة فحص واكتشاف فجوات مرتبة خطورة.",
      "مقارنة خدمات AWS وAzure وGoogle Cloud بمقابلات وظيفية.",
      "توثيق قرار معماري بمقايضات وبدائل وسبب اختيار.",
      "موازنة بساطة وكلفة وموثوقية بحسب مرحلة منتج وفريق.",
    ],
    objectivesEn: [
      "Explain the six well-architected pillars and each pillar's questions.",
      "Review a store architecture with a checklist and find severity-ranked gaps.",
      "Compare AWS, Azure, and Google Cloud services by functional counterparts.",
      "Document an architecture decision with trade-offs, alternatives, and rationale.",
      "Balance simplicity, cost, and reliability by product and team stage.",
    ],
    explanationAr: [
      "إطار المعمارية الجيدة (Well-Architected Framework) عدسة مراجعة بست ركائز: تميز تشغيلي (تشغيل ومراقبة وتحسين مستمر)، أمن (هوية وبيانات وكشف)، موثوقية (نجاة فشل واستعادة)، كفاءة أداء (موارد مناسبة وتوسع)، تحسين كلفة (قيمة لكل دولار)، واستدامة (طاقة وموارد أقل هدرًا). كل ركيزة أسئلة فحص لا شعارات؛ مراجعة دورية تكشف انحراف معمارية عن نية أصلية مع نمو منتج وفريق.",
      "المقايضات قلب تصميم: خدمة مدارة تسرّع وتقلل تشغيلًا لكنها ارتباط وكلفة وحدة أعلى؛ بناء ذاتي تحكم ومرونة بعبء صيانة. منطقة واحدة بساطة وكلفة، وعالمية زمن وموثوقية بتعقيد اتساق بيانات. قاعدة واحدة بسيطة، وتقسيم خدمات دقيقة توسع فرق بتعقيد شبكة وتتبع. قرار جيد يوثق سياقًا وبدائل ومقايضة مقبولة وموعد مراجعة، فيفهم فريق مستقبلي لماذا لا يعيد جدالًا من صفر.",
      "مقارنة مزودين وظيفيًا: حوسبة افتراضية EC2 وAzure VMs وCompute Engine؛ تخزين كائنات S3 وBlob Storage وCloud Storage؛ وظائف Lambda وAzure Functions وCloud Functions؛ قواعد مدارة RDS وAzure SQL وCloud SQL. أسماء تختلف ومفاهيم الكورس واحدة؛ اختيار مزود بفريق وخبرة وامتثال ومنطقة وكلفة وخدمات مميزة لا ولاء علامة. مهارة مفاهيم تنتقل بين مزودين، وحفظ أسماء وحدها لا ينتقل.",
      "بساطة مرحلة أولى فضيلة: منتج بلا مستخدمين لا يحتاج نشط-نشط عالميًا وخدمات دقيقة عشرين؛ يحتاج إطلاقًا آمنًا قابل قياس وتعلم. معمارية تتطور بمراحل: بسيطة موثوقة، ثم توسع بمؤشرات ألم حقيقية، ثم توزيع عالمي عند عملاء وكلفة توقف يبرران. تعقيد مبكر دين تشغيلي يبطئ تعلمًا هو أغلى مورد شركة ناشئة.",
    ],
    explanationEn: [
      "The Well-Architected Framework is a review lens with six pillars: operational excellence (running, monitoring, continuous improvement), security (identity, data, detection), reliability (failure survival and recovery), performance efficiency (right resources and scaling), cost optimization (value per dollar), and sustainability (less wasted energy and resources). Each pillar is inspection questions, not slogans; periodic review reveals architecture drifting from original intent as product and team grow.",
      "Trade-offs are design's heart: a managed service accelerates and reduces operations but brings lock-in and higher unit cost; self-building brings control and flexibility with maintenance burden. One region is simplicity and cost; global is latency and reliability with data-consistency complexity. One simple database vs fine microservices scaling teams with network and tracing complexity. A good decision documents context, alternatives, accepted trade-off, and review date, so a future team understands why without re-arguing from zero.",
      "Compare providers functionally: virtual compute EC2, Azure VMs, Compute Engine; object storage S3, Blob Storage, Cloud Storage; functions Lambda, Azure Functions, Cloud Functions; managed databases RDS, Azure SQL, Cloud SQL. Names differ and course concepts are one; choose a provider by team, expertise, compliance, region, cost, and distinctive services—not brand loyalty. Conceptual skill transfers between providers; memorizing names alone does not.",
      "Early-stage simplicity is a virtue: a product with no users needs no global active-active and twenty microservices; it needs a safe measurable launch and learning. Architecture evolves in stages: simple and reliable, then scaling by real pain indicators, then global distribution when customers and downtime cost justify. Early complexity is operational debt slowing learning, a startup's most precious resource.",
    ],
    sections: [
      {
        title: {
          ar: "مراجعة معمارية متجر بست ركائز",
          en: "Reviewing a store architecture by six pillars",
        },
        paragraphs: {
          ar: [
            "متجر بموازن وتطبيق عديم حالة AZين وقاعدة مدارة ونسخ مقفلة وذاكرة وكائنات CDN وخط نشر كاناري ومراقبة وتنبيه وميزانية. مراجعة تسأل: تشغيليًا هل نشر ورجوع مجربان؟ أمنيًا هل صلاحيات ضيقة وأسرار مدارة؟ موثوقية هل سقوط AZ مختبر؟ أداء هل p95 مقاس وذروة مختبرة؟ كلفة هل وحدة طلب معروفة؟ استدامة هل خامل ينطفئ وحجم مضبوط؟ فجوة مرتبة بخطورة وخطة.",
            "مراجعة بلا إجراءات مالكة ومؤرخة اجتماع لطيف؛ كل فجوة خطرة مالك ومهلة وإعادة فحص. راجع بعد حادث ونمو كبير وتغيير معماري لا سنويًا فقط.",
          ],
          en: [
            "A store with balancer, stateless app in two AZs, managed database, locked backups, cache, object CDN, canary pipeline, monitoring, alerts, and budget. Review asks: operationally, are deploy and rollback rehearsed? Security: narrow permissions and managed secrets? Reliability: AZ loss tested? Performance: p95 measured and peak tested? Cost: unit order cost known? Sustainability: idle off and size right? Gaps ranked by severity with a plan.",
            "A review without owned dated actions is a pleasant meeting; every serious gap gets owner, deadline, and recheck. Review after incidents, major growth, and architectural change—not only annually.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Architecture review scoring sketch by pillar\npillars={'operations':4,'security':3,'reliability':4,'performance':3,'cost':2,'sustainability':3}\nfor name,score in pillars.items():\n    print(name,score,'/5', 'ACTION' if score<3 else 'ok')",
          explanation: {
            ar: "تسجيل ركائز يكشف أضعفها لخطة تحسين مرتبة.",
            en: "Pillar scoring reveals the weakest for a ranked improvement plan.",
          },
          expectedOutput: "operations 4 /5 ok\nsecurity 3 /5 ok\nreliability 4 /5 ok\nperformance 3 /5 ok\ncost 2 /5 ACTION\nsustainability 3 /5 ok",
        },
        table: {
          title: {
            ar: "قرار: مقايضات معمارية",
            en: "Decision: architecture trade-offs",
          },
          headers: {
            ar: ["القرار", "اختيار بسيط", "اختيار متقدم ومتى"],
            en: ["Decision", "Simple choice", "Advanced choice and when"],
          },
          rows: [
            {
              cellsAr: [
                "قاعدة بيانات",
                "مدارة واحدة",
                "تقسيم/عالمية عند نطاق وكلفة توقف",
              ],
              cellsEn: [
                "Database",
                "One managed",
                "Sharding/global at scale and downtime cost",
              ],
            },
            {
              cellsAr: [
                "خدمات تطبيق",
                "وحدة واحدة منظمة",
                "خدمات دقيقة عند فرق وتوسع مستقل",
              ],
              cellsEn: [
                "App services",
                "One organized monolith",
                "Microservices with teams and independent scaling",
              ],
            },
            {
              cellsAr: [
                "مناطق",
                "منطقة AZين",
                "متعدد مناطق عند عملاء عالميين وامتثال",
              ],
              cellsEn: [
                "Regions",
                "One region, two AZs",
                "Multi-region with global customers/compliance",
              ],
            },
            {
              cellsAr: ["تشغيل", "خدمات مدارة", "ذاتي عند تحكم خاص مثبت"],
              cellsEn: [
                "Operations",
                "Managed services",
                "Self-run on proven special control need",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أحدث خدمة ليست أنسب خدمة",
            en: "Note: the newest service is not the most suitable",
          },
          body: {
            ar: "خدمة لامعة بلا خبرة فريق ومراقبة ناضجة مخاطرة؛ اختر ما يستطيع فريقك تشغيله في الثالثة فجرًا.",
            en: "A shiny service without team experience and mature monitoring is risk; choose what your team can operate at 3 a.m.",
          },
        },
      },
      {
        title: {
          ar: "مقابلات خدمات مزودين",
          en: "Provider service counterparts",
        },
        paragraphs: {
          ar: [
            "جدول مقابلات يحررك من حفظ علامة: كل مزود يقدم حوسبة وكائنات ووظائف وقواعد وشبكة افتراضية وهوية ومراقبة بأسماء مختلفة وحدود وأسعار متفاوتة. عند تقييم انتقال أو اختيار، قارن وظيفة وحدودًا ومنطقة وكلفة كلية وخبرة فريق، وجرّب عبءًا ممثلًا صغيرًا قبل التزام كبير.",
            "خدمات مميزة حقيقية قد ترجح مزودًا: ذكاء اصطناعي خاص، بيانات تحليلية، امتثال إقليمي، أو تكامل مع أدوات شركة قائمة كMicrosoft 365 وAzure. قرار موثق بمعايير لا انطباع مؤتمر.",
          ],
          en: [
            "A counterparts table frees you from brand memorization: every provider offers compute, object storage, functions, databases, virtual networking, identity, and monitoring with different names, limits, and prices. Evaluating a move or choice, compare function, limits, region, total cost, and team expertise, and trial a small representative workload before large commitment.",
            "Genuinely distinctive services can tip a provider: special AI, analytics data, regional compliance, or integration with existing company tools like Microsoft 365 and Azure. A decision documented by criteria, not conference impression.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Functional counterparts across providers\ncat > counterparts.txt <<'EOF'\nVM:        EC2 | Azure VMs | Compute Engine\nObject:    S3 | Blob Storage | Cloud Storage\nFunctions: Lambda | Azure Functions | Cloud Functions\nManaged DB:RDS | Azure SQL | Cloud SQL\nVPC:       VPC | Virtual Network | VPC\nIAM:       IAM | Entra ID + RBAC | Cloud IAM\nEOF\ncat counterparts.txt",
          explanation: {
            ar: "جدول مقابلات وظيفية ينقل مفاهيم بين مزودين.",
            en: "Functional counterparts table transferring concepts between providers.",
          },
          expectedOutput: "VM: EC2 | Azure VMs | Compute Engine",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق قرارًا معماريًا بصفحة واحدة",
            en: "Tip: document an architecture decision in one page",
          },
          body: {
            ar: "سياق وبدائل ومقايضة وموعد مراجعة بصفحة تمنع إعادة جدال ونسيان سبب قيد قديم.",
            en: "Context, alternatives, trade-off, and review date in one page prevent re-arguing and forgetting an old constraint's reason.",
          },
        },
      },
      {
        title: {
          ar: "استدامة عملية لا شعار",
          en: "Practical sustainability, not a slogan",
        },
        paragraphs: {
          ar: [
            "موارد خاملة ومفرطة حجم وتخزين بيانات ميتة ونقل غير ضروري كلفة وطاقة معًا؛ ضبط حجم وإيقاف خامل وطبقات تخزين ومنطقة طاقة أنظف حيث يسمح امتثال وزمن، إجراءات استدامة قابلة قياس. كفاءة معمارية وكلفة واستدامة حلفاء غالبًا لا خصوم.",
            "قس بصمة تقريبية بتقارير مزود كربون وكلفة وحدة؛ هدف تحسين مرحلي واقعي أفضل من وعد صفر فوري لا يتحقق.",
          ],
          en: [
            "Idle and oversized resources, dead-data storage, and unnecessary transfer are cost and energy together; right-sizing, idle shutdown, storage tiers, and a cleaner-energy region where compliance and latency allow are measurable sustainability actions. Architectural efficiency, cost, and sustainability are usually allies, not opponents.",
            "Measure approximate footprint with provider carbon reports and unit cost; a realistic staged improvement target beats an instant zero promise that never happens.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Efficiency = cost + sustainability together\nidle_servers=6; hours_month=730; kw_each=0.2\nprint('idle energy kWh/month ~', round(idle_servers*hours_month*kw_each))\nprint('shutdown saves bill and energy together')",
          explanation: {
            ar: "خمول يهدر مالًا وطاقة معًا وإطفاؤه ربح مزدوج.",
            en: "Idleness wastes money and energy together; shutting it is double gain.",
          },
          expectedOutput: "idle energy kWh/month ~ 876\nshutdown saves bill and energy together",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعقيد مبكر يقتل تعلمًا",
            en: "Warning: early complexity kills learning",
          },
          body: {
            ar: "نشط-نشط عالمي وخدمات دقيقة لمنتج بلا مستخدمين دين تشغيلي؛ بساطة آمنة قابلة قياس أولًا ثم تطور بألم حقيقي.",
            en: "Global active-active and microservices for a userless product are operational debt; safe measurable simplicity first, then evolve by real pain.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ركيزة واحدة على حساب كل شيء",
          en: "Mistake: one pillar at the expense of everything",
        },
        body: {
          ar: "أداء أقصى بلا أمن أو كلفة معقولة معمارية مختلة؛ موازنة واعية.",
          en: "Maximum performance without security or reasonable cost is unbalanced architecture; conscious balance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ معمارية شركة عملاقة",
          en: "Mistake: copying a giant company's architecture",
        },
        body: {
          ar: "نطاقها وفرقها وكلفة توقفها ليست نطاقك؛ صمم لمرحلتك.",
          en: "Its scale, teams, and downtime cost are not yours; design for your stage.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرار بلا توثيق مقايضة",
          en: "Mistake: decision without trade-off documentation",
        },
        body: {
          ar: "فريق مستقبلي يعيد جدالًا أو يكسر قيدًا ناسيًا سببه.",
          en: "A future team re-argues or breaks a constraint forgetting its reason.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراجعة معمارية بست ركائز",
          en: "Exercise: six-pillar architecture review",
        },
        prompt: {
          ar: "معمارية تطبيق بخادم واحد عام وقاعدة عامة وبلا نسخ ومراقبة وميزانية. اكتشف فجوة بكل ركيزة ورتب إصلاحات.",
          en: "An app architecture with one public server, public database, no backups, monitoring, or budget. Find a gap per pillar and rank fixes.",
        },
        requirements: {
          ar: ["ست فجوات ركائز وإصلاحات مرتبة خطورة ومالك."],
          en: ["Six pillar gaps and severity-ranked fixes with owners."],
        },
        hint: {
          ar: "أمن وموثوقية طوارئ قبل أداء واستدامة تحسين.",
          en: "Security and reliability emergencies before performance and sustainability improvement.",
        },
        solution: {
          language: "bash",
          code: "cat > review.txt <<'EOF'\nsecurity: DB public -> private subnet + narrow SG (today)\nreliability: single server -> 2 AZ + locked backups\noperations: no monitoring -> metrics/alerts/runbook\nperformance: unmeasured -> p95 + load test\ncost: no budget -> alerts + tags + right-size\nsustainability: idle 24/7 dev -> auto-off schedule\nEOF\ncat review.txt",
          explanation: {
            ar: "مراجعة ركائز تحول قلقًا عامًا لخطة مرتبة.",
            en: "Pillar review turns general concern into a ranked plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار معماري موثق",
          en: "Exercise: documented architecture decision",
        },
        prompt: {
          ar: "اختر بين قاعدة مدارة وبناء ذاتي لشركة ناشئة فريقها شخصان. وثق سياقًا وبدائل ومقايضة وقرارًا وموعد مراجعة بصفحة مختصرة.",
          en: "Choose between managed database and self-building for a two-person startup. Document context, alternatives, trade-off, decision, and review date in a short page.",
        },
        requirements: {
          ar: ["قرار معلل بفريق وكلفة تشغيل ومقايضة ارتباط مقبولة."],
          en: [
            "Decision justified by team, operating cost, and accepted lock-in trade-off.",
          ],
        },
        hint: {
          ar: "وقت فريق صغير أغلى من فرق سعر خدمة مدارة غالبًا.",
          en: "Small-team time is usually costlier than managed-service price difference.",
        },
        solution: {
          language: "bash",
          code: "cat > adr.txt <<'EOF'\nContext: 2-person team, orders DB, launch in 1 month\nAlternatives: managed PostgreSQL vs self-run VM\nTrade-off: higher unit cost + lock-in vs ops burden\nDecision: managed, standard SQL, exportable backups\nReview: after 6 months or 10x load\nEOF\ncat adr.txt",
          explanation: {
            ar: "توثيق قرار يمنع إعادة جدال عند كل نمو.",
            en: "Decision documentation prevents re-arguing at every growth step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ست ركائز عدسة مراجعة: تشغيل وأمن وموثوقية وأداء وكلفة واستدامة.",
      "مقايضات موثقة بسياق وبدائل وموعد مراجعة قلب تصميم ناضج.",
      "مفاهيم تنتقل بين مزودين وأسماء خدمات وحدها لا تنتقل.",
      "بساطة مرحلة أولى ثم تطور بمؤشرات ألم حقيقية لا تقليد عملاقة.",
      "مراجعة بلا إجراءات مالكة ومؤرخة لا تحسن معمارية.",
    ],
    takeawaysEn: [
      "Six pillars as review lens: operations, security, reliability, performance, cost, sustainability.",
      "Documented trade-offs with context, alternatives, and review date are mature design's heart.",
      "Concepts transfer between providers; service names alone do not.",
      "Early simplicity, then evolve by real pain indicators, not copying giants.",
      "Review without owned dated actions does not improve architecture.",
    ],
    glossary: [
      {
        term: "المعمارية الجيدة (Well-Architected)",
        definition: {
          ar: "إطار مراجعة تصميم سحابي بست ركائز متوازنة.",
          en: "Cloud design review framework with six balanced pillars.",
        },
      },
      {
        term: "المقايضة (Trade-off)",
        definition: {
          ar: "قبول ضعف معيار مقابل قوة معيار آخر بوعي.",
          en: "Consciously accepting weakness in one criterion for strength in another.",
        },
      },
      {
        term: "سجل قرار معماري (ADR)",
        definition: {
          ar: "توثيق سياق قرار وبدائله ومقايضته ومراجعته.",
          en: "Documenting a decision's context, alternatives, trade-off, review.",
        },
      },
      {
        term: "التميز التشغيلي (Operational Excellence)",
        definition: {
          ar: "تشغيل ومراقبة وتحسين مستمر لخدمة إنتاجية.",
          en: "Running, monitoring, and continuously improving a production service.",
        },
      },
      {
        term: "الاستدامة (Sustainability)",
        definition: {
          ar: "تقليل هدر طاقة وموارد بتصميم كفء قابل قياس.",
          en: "Reducing energy and resource waste with measurable efficient design.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Pillar scores and weakest first\npillars={'security':3,'cost':2,'reliability':4}\nprint(sorted(pillars,key=pillars.get))",
    quiz: [
      {
        questionAr:
          "منتج بلا مستخدمين يقترح نشط-نشط عالميًا و20 خدمة دقيقة. الحكم؟",
        questionEn:
          "A userless product proposes global active-active and 20 microservices. Verdict?",
        optionsAr: [
          "معمارية مثالية دائمًا",
          "شرط إطلاق أي منتج",
          "أرخص دائمًا",
          "تعقيد مبكر؛ بساطة آمنة قابلة قياس ثم تطور بألم حقيقي",
        ],
        optionsEn: [
          "Always ideal architecture",
          "Launch condition for any product",
          "Always cheaper",
          "Early complexity; safe measurable simplicity, then evolve by real pain",
        ],
        answer: 3,
        explanationAr: "مرحلة منتج وفريق يحددان تعقيدًا مبررًا.",
        explanationEn: "Product and team stage define justified complexity.",
      },
      {
        questionAr:
          "قاعدة مدارة أغلى وحدة لكنها توفر وقت فريق صغير. القرار الناضج؟",
        questionEn:
          "Managed database costs more per unit but saves small-team time. Mature decision?",
        optionsAr: [
          "مقايضة موثقة بقيمة وقت وارتباط مقبول ومراجعة لاحقة",
          "رفض لأن سعر وحدة أعلى فقط",
          "قبول بلا توثيق",
          "بناء كل شيء ذاتيًا دائمًا",
        ],
        optionsEn: [
          "Documented trade-off with time value, accepted lock-in, later review",
          "Reject only because unit price is higher",
          "Accept without documentation",
          "Always build everything yourself",
        ],
        answer: 0,
        explanationAr: "كلفة كلية تشمل وقت فريق ومخاطرة تشغيل.",
        explanationEn: "Total cost includes team time and operational risk.",
      },
      {
        questionAr: "خدمة S3 عند AWS يقابلها وظيفيًا عند Azure؟",
        questionEn: "AWS S3 functionally corresponds at Azure to?",
        optionsAr: [
          "Azure VMs",
          "Blob Storage لتخزين كائنات",
          "Entra ID",
          "Azure Functions",
        ],
        optionsEn: [
          "Azure VMs",
          "Blob Storage for object storage",
          "Entra ID",
          "Azure Functions",
        ],
        answer: 1,
        explanationAr: "مقابلات وظيفية تنقل مفهوم تخزين كائنات.",
        explanationEn:
          "Functional counterparts transfer the object-storage concept.",
      },
      {
        questionAr: "مراجعة معمارية كشفت فجوات بلا مالكين أو مواعيد. قيمتها؟",
        questionEn:
          "Architecture review found gaps with no owners or dates. Its value?",
        optionsAr: [
          "كاملة بمجرد اجتماع",
          "لا حاجة إصلاح",
          "ناقصة؛ إجراءات مالكة ومؤرخة وإعادة فحص تكملها",
          "سرية بلا متابعة",
        ],
        optionsEn: [
          "Complete by meeting alone",
          "No fixes needed",
          "Incomplete; owned dated actions and recheck complete it",
          "Secret without follow-up",
        ],
        answer: 2,
        explanationAr: "مراجعة تحسن نظامًا بتنفيذ متابع لا نقاش فقط.",
        explanationEn:
          "Review improves a system by tracked execution, not discussion alone.",
      },
    ],
  },
  {
    slug: "hands-on-cloud-lab",
    titleAr: "مختبر عملي (Hands-On Lab): نشر تطبيق صغير آمن بميزانية وحذف كامل",
    titleEn:
      "Hands-on lab: deploying a small secure app with a budget and full cleanup",
    summaryAr:
      "مختبر تطبيقي يجمع الكورس: تصميم ونشر تطبيق ويب صغير — واجهة ثابتة أو خدمة بسيطة وقاعدة أو تخزين كائنات — على مزود تختاره أو محاكاة محلية إن لم يتوفر حساب، بميزانية تنبيه صارمة ووسوم وحساب تجربة منفصل وصلاحيات ضيقة ومراقبة، ثم اختبار وفحص أمن وكلفة، وحذف كامل موثق حتى لا تبقى موارد تفوتر. السلامة المالية أولًا: لا خطوة مدفوعة بلا سقف وتنبيه وخطة حذف.",
    summaryEn:
      "A practical lab combining the course: design and deploy a small web app—a static frontend or simple service with a database or object storage—on a provider you choose or local simulation if no account is available, with a strict budget alert, tags, separate experiment account, narrow permissions, and monitoring, then testing, security and cost checks, and documented full cleanup so no resources keep billing. Financial safety first: no paid step without a cap, alert, and deletion plan.",
    duration: "90 دقيقة",
    source: "https://aws.amazon.com/getting-started/",
    prerequisitesAr: [
      "كل دروس الكورس: شبكة وهوية وتخزين ونشر ومراقبة وكلفة.",
      "حساب تجربة اختياري؛ بديل محاكاة محلية كامل بلا دفع.",
      "بطاقة دفع ليست مطلوبة للمحاكاة؛ إن استخدمت حسابًا فميزانية وتنبيه قبل أي مورد.",
    ],
    prerequisitesEn: [
      "All course lessons: networking, identity, storage, deployment, monitoring, cost.",
      "Experiment account optional; full local-simulation alternative with no payment.",
      "No payment card required for simulation; if using an account, budget and alert precede any resource.",
    ],
    objectivesAr: [
      "تصميم تطبيق صغير بمعمارية موثقة وكلفة تقديرية قبل نشر.",
      "إعداد حساب تجربة بميزانية وتنبيه ووسوم وصلاحيات ضيقة.",
      "نشر تطبيق وتخزين أو قاعدة بشبكة آمنة وHTTPS أو محاكاة مكافئة.",
      "اختبار وظيفة وأمن ومراقبة وكلفة بعد نشر بفحوص موثقة.",
      "حذف كل موارد وتأكيد فاتورة صفرية أو محاكاة حذف كاملة.",
    ],
    objectivesEn: [
      "Design a small app with documented architecture and estimated cost before deploying.",
      "Set up an experiment account with budget, alert, tags, and narrow permissions.",
      "Deploy app and storage/database with secure networking and HTTPS or equivalent simulation.",
      "Test function, security, monitoring, and cost after deployment with documented checks.",
      "Delete all resources and confirm zero billing or complete simulated cleanup.",
    ],
    explanationAr: [
      "اختر مشروعًا صغيرًا ذا معنى: صفحة تعريف بمهاراتك مع نموذج تواصل يحفظ رسائل، أو متجر تجريبي بمنتجات وصور، أو واجهة API لمهام. نطاق أسبوع لا منصة عملاقة: واجهة، خدمة أو وظيفة، تخزين أو قاعدة، ومراقبة وميزانية. اكتب معمارية بصفحة: مكونات وشبكة وصلاحيات وكلفة تقديرية وخطة حذف قبل إنشاء أي مورد؛ تصميم مكتوب يمنع ارتجالًا مفوترًا.",
      "سلامة مالية غير قابلة تفاوض: حساب أو مشروع تجربة منفصل عن أي إنتاج، ميزانية صغيرة بتنبيهات 50 و80 و100 بالمئة وتوقع، وسوم مالك ومشروع وانتهاء على كل مورد، وصلاحيات ضيقة بلا مدير كامل يومي وMFA. إن لم يتوفر حساب أو وسيلة دفع آمنة، نفذ محاكاة محلية كاملة: ملفات IaC وخط نشر وسجلات وفحوص وحذف موثقة؛ تعلم مفاهيم لا يشترط مخاطرة مالية.",
      "انشر تدريجيًا واختبر كل طبقة: تخزين أو قاعدة خاصة بلا عام، خدمة بصلاحية دور ضيقة وأسرار مدارة، واجهة عبر HTTPS أو بوابة، سجلات ومقاييس وتنبيه خطأ، ونسخة أو إصدار بيانات. فحوص قبول مكتوبة: صفحة تعمل، رسالة تحفظ، صلاحية زائدة مرفوضة، تنبيه يصل، وكلفة يوم أول ضمن تقدير. كل فحص نتيجة موثقة لا انطباع «يبدو يعمل».",
      "الحذف جزء مشروع لا ملحق: احذف موارد بترتيب عكسي، أفرغ حاويات، ألغ مفاتيح وشهادات تجربة، راجع فاتورة وموارد متبقية بعد يوم، ووثق صفرًا أو بقايا مقصودة بكلفة. مشروع مختبر بلا حذف درس كلفة قاسٍ؛ مشروع بحذف موثق محفظة مهنية تثبت انضباطًا سحابيًا كاملًا من تصميم لتنظيف.",
    ],
    explanationEn: [
      "Choose a small meaningful project: a skills profile page with a contact form saving messages, a demo store with products and images, or a tasks API. A week's scope, not a giant platform: frontend, service or function, storage or database, monitoring and budget. Write a one-page architecture: components, network, permissions, estimated cost, and deletion plan before creating any resource; written design prevents billed improvisation.",
      "Financial safety is non-negotiable: an experiment account/project separate from any production, a small budget alerting at 50/80/100 percent with forecast, owner/project/expiry tags on every resource, narrow permissions without daily full admin, and MFA. If no account or safe payment method is available, run a full local simulation: IaC files, pipeline, logs, checks, and documented cleanup; learning concepts does not require financial risk.",
      "Deploy gradually and test each layer: private storage/database never public, service with narrow role permission and managed secrets, frontend via HTTPS or gateway, logs/metrics/error alert, and a data backup or version. Written acceptance checks: page works, message saves, excess permission denied, alert arrives, first-day cost within estimate. Each check has a documented result, not a 'seems to work' impression.",
      "Cleanup is part of the project, not an appendix: delete resources in reverse order, empty buckets, revoke experiment keys and certificates, review bill and remaining resources after a day, and document zero or intentional leftovers with cost. A lab project without cleanup is a harsh cost lesson; one with documented cleanup is a professional portfolio proving full cloud discipline from design to teardown.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم مختبر بصفحة واحدة قبل موارد",
          en: "One-page lab design before resources",
        },
        paragraphs: {
          ar: [
            "مشروع نموذج تواصل: واجهة ثابتة على تخزين كائنات وCDN، وظيفة تستقبل نموذجًا عبر بوابة API بحد معدل وتحقق، تحفظ رسالة في قاعدة مفتاح-قيمة أو حاوية خاصة، وتنبيه بريدي حدثي. صلاحية وظيفة كتابة جدول واحد فقط، ميزانية دولارين تنبيهًا، وسوم انتهاء أسبوع، وحذف مجدول. بساطة مقصودة تبرز مفاهيم بلا تعقيد منصة.",
            "كلفة تقديرية قبل نشر بساعات وطلبات وتخزين ونقل، وهامش خطأ معلن. إن تجاوز تقدير ميزانيتك صغّر نطاقًا أو حاكِ محليًا؛ لا تكتشف كلفة بعد فاتورة.",
          ],
          en: [
            "Contact-form project: static frontend on object storage and CDN, a function receiving the form via an API gateway with rate limit and validation, saving the message to a key-value table or private bucket, and an event email alert. Function permission writes one table only, a two-dollar budget alert, one-week expiry tags, scheduled cleanup. Deliberate simplicity highlights concepts without platform complexity.",
            "Estimated cost before deploying by hours, requests, storage, and transfer, with declared error margin. If the estimate exceeds your budget, shrink scope or simulate locally; do not discover cost after the bill.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Lab cost estimate before deploying (illustrative)\nitems={'function_requests':10000*0.0000002,'storage_gb':1*0.023,'api_requests':10000*0.0000035,'egress_gb':2*0.09}\nfor k,v in items.items(): print(k,'$',round(v,4))\nprint('estimated month $',round(sum(items.values()),2))",
          explanation: {
            ar: "تقدير كلفة مختبر قبل إنشاء موارد يحمي ميزانية.",
            en: "Estimating lab cost before creating resources protects the budget.",
          },
          expectedOutput: "function_requests $ 0.002\nstorage_gb $ 0.023\napi_requests $ 0.035\negress_gb $ 0.18\nestimated month $ 0.24",
        },
        table: {
          title: {
            ar: "قرار: مسار مختبر آمن",
            en: "Decision: safe lab path",
          },
          headers: {
            ar: ["وضعك", "المسار", "حماية مالية"],
            en: ["Your situation", "Path", "Financial protection"],
          },
          rows: [
            {
              cellsAr: [
                "حساب تجربة وميزانية صغيرة",
                "نشر سحابي محدود",
                "تنبيهات ووسوم انتهاء وحذف مجدول",
              ],
              cellsEn: [
                "Experiment account, small budget",
                "Limited cloud deploy",
                "Alerts, expiry tags, scheduled cleanup",
              ],
            },
            {
              cellsAr: [
                "لا حساب أو وسيلة دفع",
                "محاكاة محلية كاملة",
                "صفر كلفة وملفات IaC وفحوص موثقة",
              ],
              cellsEn: [
                "No account or payment method",
                "Full local simulation",
                "Zero cost, IaC files, documented checks",
              ],
            },
            {
              cellsAr: [
                "حساب إنتاج شركة",
                "لا تجربة فيه إطلاقًا",
                "حساب تجربة منفصل أو محاكاة",
              ],
              cellsEn: [
                "Company production account",
                "Never experiment in it",
                "Separate experiment account or simulation",
              ],
            },
            {
              cellsAr: [
                "مشروع يحتاج خدمة غالية",
                "صغّر نطاقًا أو بديل مدارة رخيصة",
                "تقدير قبل نشر وسقف صارم",
              ],
              cellsEn: [
                "Project needs expensive service",
                "Shrink scope or cheap managed alternative",
                "Pre-deploy estimate and strict cap",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: طبقة مجانية لها حدود وشروط",
            en: "Note: free tiers have limits and conditions",
          },
          body: {
            ar: "اقرأ حدود خدمة ومدة وكلفة تجاوز قبل اعتماد؛ «مجاني» بلا تنبيه ميزانية قد يفاجئ عند تجاوز حد صغير.",
            en: "Read service limits, duration, and overage cost before relying; 'free' without a budget alert can surprise past a small limit.",
          },
        },
      },
      {
        title: {
          ar: "نشر وفحوص قبول موثقة",
          en: "Deployment and documented acceptance checks",
        },
        paragraphs: {
          ar: [
            "انشر بترتيب اعتماديات: شبكة وصلاحيات، تخزين وقاعدة، خدمة، واجهة، مراقبة وتنبيه. بعد كل طبقة فحص صغير: مورد بوسوم، صلاحية ضيقة، اتصال ناجح، سجل يصل. فشل طبقة مبكرة يوقف قبل تراكم موارد مفوترة فوق أساس مكسور.",
            "فحوص قبول نهائية مكتوبة بنتائج: وظيفة أساسية، رفض صلاحية زائدة، خطأ مصطنع ينبه، زمن استجابة مقاس، وكلفة يوم ضمن تقدير. صور شاشة أو سجلات نتائج بلا أسرار تدخل محفظة مشروعك.",
          ],
          en: [
            "Deploy in dependency order: network and permissions, storage and database, service, frontend, monitoring and alerts. After each layer a small check: tagged resource, narrow permission, successful connection, log arriving. Early-layer failure stops before billed resources pile on a broken foundation.",
            "Final written acceptance checks with results: core function, excess-permission denial, artificial error alerting, measured response time, and day cost within estimate. Screenshots or result logs without secrets enter your project portfolio.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Acceptance checklist for the lab\ncat > acceptance.txt <<'EOF'\n[ ] page/API responds over HTTPS or local equivalent\n[ ] form/message saves and can be read back\n[ ] excess permission attempt is denied and logged\n[ ] artificial error triggers alert\n[ ] budget alert armed, tags on every resource\n[ ] cleanup plan dated and owned\nEOF\ncat acceptance.txt",
          explanation: {
            ar: "قائمة قبول مختبر بوظيفة وأمن وتنبيه وميزانية وحذف.",
            en: "Lab acceptance checklist: function, security, alert, budget, cleanup.",
          },
          expectedOutput: "[ ] page/API responds",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق قرارات وأخطاء مختبر",
            en: "Tip: document lab decisions and mistakes",
          },
          body: {
            ar: "سجل ما فشل وكيف أصلحته أثمن مهنيًا من صور نجاح فقط؛ يثبت تشخيصًا وانضباطًا.",
            en: "A record of what failed and how you fixed it is professionally worthier than success screenshots alone; it proves diagnosis and discipline.",
          },
        },
      },
      {
        title: {
          ar: "حذف كامل وتأكيد صفر",
          en: "Full cleanup and zero confirmation",
        },
        paragraphs: {
          ar: [
            "احذف بترتيب عكسي إنشاء: واجهة وبوابة، خدمة، قاعدة وتخزين بعد نسخة محفظة إن لزم، شبكة وصلاحيات ومفاتيح. بعض موارد تحتاج إفراغًا قبل حذف أو تأجيل حماية؛ راجع قائمة موارد بحساب ووسم مشروع حتى صفر. انتظر دورة فوترة وراجع بقايا كعناوين ولقطات وشهادات قد تفوتر صامتًا.",
            "في محاكاة محلية، احذف بيئة وملفات أسرار تجربة ووثق خطوات حذف سحابية مكافئة وفحص صفر. انضباط تنظيف عادة تتشكل بمحاكاة كما بنشر حقيقي.",
          ],
          en: [
            "Delete in reverse creation order: frontend and gateway, service, database and storage after a portfolio copy if needed, network, permissions, and keys. Some resources need emptying before deletion or protection delay; review the resource list by account and project tag until zero. Wait a billing cycle and check leftovers like addresses, snapshots, and certificates that may bill silently.",
            "In local simulation, delete the environment and experiment secret files and document equivalent cloud cleanup steps and zero check. Cleanup discipline forms by simulation as by real deployment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Cleanup verification sketch\ncat > cleanup.txt <<'EOF'\nresources by project tag: 0 remaining\nbuckets emptied and deleted, keys revoked\nbudget alert kept until final bill reviewed\nportfolio: architecture, checks, lessons, no secrets\nEOF\ncat cleanup.txt",
          explanation: {
            ar: "تأكيد حذف بموارد صفر ومراجعة فاتورة أخيرة.",
            en: "Cleanup confirmation with zero resources and final bill review.",
          },
          expectedOutput: "resources by project tag: 0 remaining",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا تجرب في حساب إنتاج أبدًا",
            en: "Warning: never experiment in a production account",
          },
          body: {
            ar: "خطأ حذف أو صلاحية في إنتاج يصيب عملاء حقيقيين؛ حساب تجربة منفصل أو محاكاة محلية بلا استثناء.",
            en: "A deletion or permission error in production hits real customers; separate experiment account or local simulation, no exception.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنشاء موارد قبل ميزانية وتنبيه",
          en: "Mistake: creating resources before budget and alert",
        },
        body: {
          ar: "فاتورة مفاجئة أول درس؛ سقف وتنبيه ووسوم قبل أي مورد.",
          en: "Surprise bill as first lesson; cap, alert, and tags before any resource.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع مختبر عملاق بلا نطاق",
          en: "Mistake: giant lab project without scope",
        },
        body: {
          ar: "تعقيد يخفي مفاهيم ويستنزف وقتًا وكلفة؛ صغير كامل أفضل.",
          en: "Complexity hides concepts and drains time and cost; small and complete is better.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنهاء مختبر بلا حذف موثق",
          en: "Mistake: ending a lab without documented cleanup",
        },
        body: {
          ar: "موارد منسية تفوتر شهورًا؛ حذف وتأكيد صفر جزء تسليم.",
          en: "Forgotten resources bill for months; cleanup and zero confirmation are part of delivery.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مختبرك بصفحة",
          en: "Exercise: design your lab on one page",
        },
        prompt: {
          ar: "اختر مشروعًا صغيرًا واكتب مكونات وشبكة وصلاحيات وكلفة تقديرية وفحوص قبول وخطة حذف وموعد انتهاء.",
          en: "Choose a small project and write components, network, permissions, estimated cost, acceptance checks, cleanup plan, and expiry date.",
        },
        requirements: {
          ar: ["تصميم كامل قبل موارد وميزانية وحذف مؤرخ."],
          en: [
            "Complete design before resources, with budget and dated cleanup.",
          ],
        },
        hint: {
          ar: "نطاق أسبوع وكلفة دولارات قليلة أو محاكاة صفرية.",
          en: "One-week scope and a few dollars cost or zero simulation.",
        },
        solution: {
          language: "bash",
          code: "cat > lab-design.txt <<'EOF'\nproject: contact form (static + function + private table)\nnetwork: gateway rate-limited, table private\npermission: function writes one table only\nbudget: $2 alert 50/80/100, expiry tag 7 days\nchecks: save, deny excess, alert, cost\ncleanup: delete all, verify zero by tag\nEOF\ncat lab-design.txt",
          explanation: {
            ar: "صفحة تصميم تحمي مالًا ووقتًا قبل نشر.",
            en: "A design page protecting money and time before deployment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة حذف وتأكيد صفر",
          en: "Exercise: simulate cleanup and zero confirmation",
        },
        prompt: {
          ar: "اكتب قائمة حذف عكسية لمشروعك وفحص موارد متبقية وفاتورة أخيرة، وحدد بقايا صامتة محتملة كعناوين ولقطات.",
          en: "Write a reverse cleanup list for your project, remaining-resource and final-bill checks, and likely silent leftovers like addresses and snapshots.",
        },
        requirements: {
          ar: ["ترتيب حذف عكسي وفحص صفر وبقايا صامتة مذكورة."],
          en: [
            "Reverse cleanup order, zero check, and silent leftovers named.",
          ],
        },
        hint: {
          ar: "ابحث بوسم مشروع حتى لا يبقى مورد واحد.",
          en: "Search by project tag until not one resource remains.",
        },
        solution: {
          language: "bash",
          code: "cat > teardown.txt <<'EOF'\ndelete gateway/frontend -> function -> table/bucket\nrevoke keys, delete network/permissions\nsearch project tag: expect 0\ncheck snapshots, addresses, certificates\nreview final bill after cycle\nEOF\ncat teardown.txt",
          explanation: {
            ar: "حذف موثق يكمل انضباط مختبر مهنيًا.",
            en: "Documented cleanup completes professional lab discipline.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مختبر صغير كامل أفضل من منصة عملاقة ناقصة.",
      "ميزانية وتنبيه ووسوم وحساب تجربة قبل أي مورد مدفوع.",
      "لا حساب آمن يعني محاكاة محلية كاملة بلا مخاطرة مالية.",
      "فحوص قبول موثقة وظيفة وأمنًا وتنبيهًا وكلفة.",
      "حذف كامل وتأكيد صفر جزء تسليم لا ملحق اختياري.",
    ],
    takeawaysEn: [
      "A small complete lab beats an incomplete giant platform.",
      "Budget, alert, tags, and experiment account before any paid resource.",
      "No safe account means full local simulation without financial risk.",
      "Documented acceptance checks for function, security, alert, and cost.",
      "Full cleanup and zero confirmation are part of delivery, not an optional appendix.",
    ],
    glossary: [
      {
        term: "حساب تجربة (Sandbox Account)",
        definition: {
          ar: "حساب منفصل لتجارب بميزانية وصلاحيات محدودة.",
          en: "Separate account for experiments with limited budget and permissions.",
        },
      },
      {
        term: "فحص قبول (Acceptance Check)",
        definition: {
          ar: "اختبار مكتوب بنتيجة متوقعة وموثقة بعد نشر.",
          en: "Written test with expected documented result after deployment.",
        },
      },
      {
        term: "وسم انتهاء (Expiry Tag)",
        definition: {
          ar: "علامة تاريخ حذف مورد تجريبي تلقائيًا أو بمراجعة.",
          en: "Date marker for automatic or reviewed experiment-resource deletion.",
        },
      },
      {
        term: "محاكاة محلية (Local Simulation)",
        definition: {
          ar: "تنفيذ مفاهيم وملفات وفحوص دون موارد مدفوعة.",
          en: "Executing concepts, files, and checks without paid resources.",
        },
      },
      {
        term: "تأكيد صفر (Zero Confirmation)",
        definition: {
          ar: "فحص عدم بقاء موارد أو كلفة بعد حذف مشروع.",
          en: "Verifying no resources or cost remain after project cleanup.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Lab estimate total\nprint(round(10000*0.0000002+0.023+10000*0.0000035+2*0.09,2))",
    quiz: [
      {
        questionAr: "لا حساب سحابي أو وسيلة دفع آمنة للمختبر. المسار الصحيح؟",
        questionEn:
          "No cloud account or safe payment method for the lab. Correct path?",
        optionsAr: [
          "محاكاة محلية كاملة بملفات وفحوص وحذف موثق",
          "تجربة في حساب إنتاج شركة",
          "مفتاح مدير مسرب للتجربة",
          "إلغاء مختبر نهائيًا",
        ],
        optionsEn: [
          "Full local simulation with files, checks, and documented cleanup",
          "Experiment in company production account",
          "Leaked admin key for experimenting",
          "Cancel the lab entirely",
        ],
        answer: 0,
        explanationAr: "تعلم مفاهيم لا يشترط مخاطرة مالية أو إنتاج.",
        explanationEn:
          "Learning concepts requires neither financial nor production risk.",
      },
      {
        questionAr: "قبل إنشاء أول مورد مدفوع في مختبر، الواجب؟",
        questionEn:
          "Before creating the first paid lab resource, what is mandatory?",
        optionsAr: [
          "شراء التزام سنة",
          "ميزانية وتنبيه ووسوم انتهاء وخطة حذف",
          "فتح كل منافذ",
          "حذف سجلات",
        ],
        optionsEn: [
          "Buy a year commitment",
          "Budget, alert, expiry tags, and cleanup plan",
          "Open all ports",
          "Delete logs",
        ],
        answer: 1,
        explanationAr: "حماية مالية تسبق أي مورد مفوتر.",
        explanationEn: "Financial protection precedes any billed resource.",
      },
      {
        questionAr: "انتهى مختبر وبقيت لقطات وعناوين بلا واجهة. الخطر؟",
        questionEn:
          "Lab ended but snapshots and addresses remain without frontend. Danger?",
        optionsAr: [
          "لا خطر أبدًا",
          "تحسن أداء",
          "بقايا صامتة قد تفوتر؛ فحص بوسم مشروع حتى صفر",
          "نسخ مجانية دائمًا",
        ],
        optionsEn: [
          "Never any danger",
          "Performance improvement",
          "Silent leftovers may bill; check by project tag until zero",
          "Always free copies",
        ],
        answer: 2,
        explanationAr: "حذف كامل يشمل بقايا لا ترى في واجهة تطبيق.",
        explanationEn:
          "Full cleanup includes leftovers invisible in the app face.",
      },
      {
        questionAr: "فحص قبول مختبر ناجح يشمل؟",
        questionEn: "Successful lab acceptance check includes?",
        optionsAr: [
          "صفحة تفتح فقط",
          "صورة شاشة بلا نتائج",
          "إلغاء ميزانية",
          "وظيفة ورفض صلاحية زائدة وتنبيه خطأ وكلفة ضمن تقدير",
        ],
        optionsEn: [
          "Page merely opens",
          "Screenshot without results",
          "Cancel budget",
          "Function, excess-permission denial, error alert, and cost within estimate",
        ],
        answer: 3,
        explanationAr: "قبول كامل يختبر أمنًا ومراقبة وكلفة لا وظيفة فقط.",
        explanationEn:
          "Full acceptance tests security, monitoring, and cost—not function alone.",
      },
    ],
  },
  {
    slug: "cloud-capstone-architecture",
    titleAr:
      "المشروع الختامي (Capstone): معمارية سحابية إنتاجية لمتجر بروبرك 100 نقطة",
    titleEn:
      "Capstone: a production cloud architecture for a store with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: صمم معمارية إنتاجية لمتجر إلكتروني عربي بذروات موسمية وبيانات شخصية ومدفوعات، من شبكة وهوية وحوسبة وتخزين وقاعدة وتوسع وأحداث ونشر ومراقبة وأمن وكلفة وتعافٍ، مع قرارات مقايضة موثقة وخطة هجرة أو إطلاق واختبارات قبول. التقييم روبرك 100 نقطة موزعة بمعايير قابلة فحص، ونجاح بتصميم آمن موثوق ميسور الكلفة قابل تشغيل فريق صغير لا رسم جميل فقط.",
    summaryEn:
      "A capstone combining the whole course: design a production architecture for an Arabic e-commerce store with seasonal peaks, personal data, and payments—network, identity, compute, storage, database, scaling, events, deployment, monitoring, security, cost, and recovery—with documented trade-off decisions, a migration or launch plan, and acceptance tests. Assessment is a 100-point rubric across inspectable criteria; success is a secure, reliable, affordable design a small team can operate, not merely a pretty diagram.",
    duration: "120 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
    prerequisitesAr: [
      "كل دروس الكورس ومختبره العملي متطلبات سابقة.",
      "متجر افتراضي بلا بيانات حقيقية أو دفع فعلي في تصميم.",
      "تسليم تصميم ووثائق وفحوص؛ نشر حقيقي اختياري بميزانية وحذف.",
    ],
    prerequisitesEn: [
      "All course lessons and its hands-on lab are prerequisites.",
      "A fictional store with no real data or actual payment in the design.",
      "Deliverable is design, documents, and checks; real deployment optional with budget and cleanup.",
    ],
    objectivesAr: [
      "تصميم معمارية متجر كاملة بمكونات وشبكة وبيانات وتدفق طلب.",
      "تطبيق أمن وهوية وتشفير وأسرار وامتثال بيانات شخصية ومدفوعات.",
      "ضمان موثوقية وتوسع ذروة وتعافٍ بأهداف RTO وRPO وSLO.",
      "تقدير كلفة شهرية وذروة وكلفة وحدة طلب بخطة خفض هدر.",
      "تسليم خطة إطلاق أو هجرة واختبارات قبول وروبرك تقييم ذاتي 100.",
    ],
    objectivesEn: [
      "Design a complete store architecture with components, network, data, and order flow.",
      "Apply security, identity, encryption, secrets, and personal-data/payment compliance.",
      "Ensure reliability, peak scaling, and recovery with RTO, RPO, and SLO targets.",
      "Estimate monthly and peak cost and cost per order with a waste-reduction plan.",
      "Deliver a launch or migration plan, acceptance tests, and a 100-point self-assessment rubric.",
    ],
    explanationAr: [
      "سيناريو المشروع: متجر عربي يبيع منتجات بصور كثيرة، عملاء في الخليج ومصر، ذروة تخفيضات عشرة أضعاف ساعات، مدفوعات عبر بوابة خارجية لا تخزن بطاقات، بيانات شخصية يجب بقاؤها في منطقة شرق أوسط، فريق تشغيل شخصان، وهدف توفر 99.9% وRTO ساعة وRPO خمس دقائق للطلبات. صمم لمنطقة قريبة ممتثلة، AZين على الأقل، واجهة CDN، تطبيق عديم حالة متوسع، قاعدة مدارة، أحداث طلبات، ومراقبة وميزانية.",
      "أمن وامتثال بلا مساومة: هوية SSO وMFA وأدوار أقل امتياز، شبكة خاصة وقاعدة بلا عام، تشفير راحة ونقل وأسرار مدارة، تخزين صور عام عبر CDN بلا بيانات حساسة وحاويات خاصة للفواتير، سجلات تدقيق وتنبيه تغييرات حساسة وفحص وضعية. مدفوعات ببوابة معتمدة ورموز دفع وعدم لمس بطاقات يقلص نطاق PCI؛ بيانات شخصية بسجل معالجة واحتفاظ وحذف ونسخ داخل منطقة مسموحة.",
      "موثوقية وتوسع: موازن AZين وتطبيق عديم حالة توسع تلقائي مجدول قبل ذروة معلنة وسقف ميزانية، قاعدة أساسي ونسخة متزامنة ونسخ قراءة تقارير وذاكرة منتجات، قائمة أحداث طلبات بعدم تكرار دفع وDLQ منبه، نسخ مقفلة حساب منفصل منطقة مسموحة ثانية وتمرين استعادة يقيس RTO وRPO. خط نشر CI/CD بكاناري ورجوع ومراقبة أعراض مستخدم وتنبيه حرق ميزانية خطأ وخطة حادث بأدوار.",
      "كلفة وقيمة: تقدير شهري وذروة ببنود حوسبة وتخزين ونقل وقاعدة وخدمات، التزام قاعدة حمل وذروة عند طلب ودفعات Spot، دورة حياة صور وسجلات، إيقاف بيئات غير إنتاج، وكلفة لكل طلب شراء وهدف خفض هدر ربع سنوي. قرارات مقايضة موثقة ADR: مدارة مقابل ذاتي، منطقة مقابل عالمية، بساطة وحدة مقابل خدمات دقيقة، بمواعيد مراجعة عند نمو أو حادث.",
    ],
    explanationEn: [
      "Project scenario: an Arabic store selling image-heavy products, customers in the Gulf and Egypt, sales peaks tenfold for hours, payments via an external gateway storing no cards, personal data that must stay in a Middle East region, a two-person operations team, and targets of 99.9% availability, one-hour RTO, and five-minute RPO for orders. Design for a nearby compliant region, at least two AZs, CDN frontend, stateless scaling app, managed database, order events, monitoring, and budget.",
      "Security and compliance without compromise: SSO/MFA identity and least-privilege roles, private network and never-public database, encryption at rest/in transit and managed secrets, public product images via CDN without sensitive data and private buckets for invoices, audit logs, sensitive-change alerts, and posture scanning. Payments via a certified gateway with payment tokens and never touching cards shrinks PCI scope; personal data with a processing register, retention, deletion, and copies inside the allowed region.",
      "Reliability and scaling: balancer across two AZs, stateless app with auto scaling pre-scheduled before announced peaks and a budget cap, database primary with synchronous standby, report read replicas, product cache, order-event queue with payment idempotency and alerted DLQ, locked backups in a separate account in a second allowed region, and a restore drill measuring RTO/RPO. CI/CD pipeline with canary and rollback, user-symptom monitoring, error-budget burn alerts, and an incident plan with roles.",
      "Cost and value: monthly and peak estimates by compute, storage, transfer, database, and services; base-load commitment, peak on-demand, batch Spot; image and log lifecycles; non-production shutdown; cost per order and a quarterly waste-reduction target. Documented ADR trade-offs: managed vs self-run, region vs global, monolith simplicity vs microservices, with review dates on growth or incident.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط معمارية وتدفق طلب كامل",
          en: "Architecture blueprint and complete order flow",
        },
        paragraphs: {
          ar: [
            "عميل عبر DNS وCDN لصور وواجهة، بوابة وموازن HTTPS لطلبات، تطبيق عديم حالة خاص AZين، قاعدة طلبات مدارة وذاكرة منتجات وكائنات صور وفواتير خاصة، حدث طلب لقائمة دفع ومخزون وبريد بعدم تكرار، بوابة دفع خارجية برموز، مراقبة وتنبيه وميزانية ونسخ مقفلة. كل سهم بروتوكول وصلاحية واتجاه، وكل مكون مالك وكلفة وفشل متوقع ونجاة.",
            "تسليم يشمل مخططًا وجدول مكونات وقرارات ADR وخطة إطلاق واختبارات قبول وتقدير كلفة وروبرك ذاتي. رسم بلا جداول وقرارات وفحوص عرض تقديمي لا تصميم قابل تنفيذ وتشغيل.",
          ],
          en: [
            "Customer via DNS and CDN for images/frontend, gateway and HTTPS balancer for orders, stateless app private in two AZs, managed orders database, product cache, image objects and private invoices, order event to payment/inventory/email queue with idempotency, external payment gateway with tokens, monitoring, alerts, budget, and locked backups. Every arrow has protocol, permission, and direction; every component has owner, cost, expected failure, and survival.",
            "Deliverable includes diagram, component table, ADR decisions, launch plan, acceptance tests, cost estimate, and self-rubric. A drawing without tables, decisions, and checks is a presentation, not an implementable operable design.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Capstone deliverables checklist\ncat > capstone.txt <<'EOF'\n1 architecture diagram + component table\n2 network/IAM/security design\n3 reliability: AZs, scaling, RTO/RPO/SLO, restore drill\n4 cost estimate monthly/peak + cost per order\n5 CI/CD canary + observability + incident plan\n6 launch/migration + acceptance tests + rollback\n7 ADR trade-offs + 100-point self-rubric\nEOF\ncat capstone.txt",
          explanation: {
            ar: "قائمة تسليم مشروع ختامي كاملة قابلة تقييم.",
            en: "Complete assessable capstone deliverables checklist.",
          },
          expectedOutput: "1 architecture diagram + component table",
        },
        table: {
          title: {
            ar: "روبرك تقييم 100 نقطة",
            en: "100-point assessment rubric",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل نجاح"],
            en: ["Criterion", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية ومكونات وتدفق طلب",
                "20",
                "مخطط وجدول وشبكة AZين وتوسع ذروة",
              ],
              cellsEn: [
                "Architecture, components, order flow",
                "20",
                "Diagram, table, two-AZ network, peak scaling",
              ],
            },
            {
              cellsAr: [
                "أمن وهوية وامتثال",
                "20",
                "أقل امتياز وتشفير وأسرار وبيانات ودفع آمن",
              ],
              cellsEn: [
                "Security, identity, compliance",
                "20",
                "Least privilege, encryption, secrets, safe data/payment",
              ],
            },
            {
              cellsAr: [
                "موثوقية وتعافٍ ومراقبة",
                "20",
                "SLO وRTO/RPO ونسخ مقفلة وتنبيه وحادث",
              ],
              cellsEn: [
                "Reliability, recovery, monitoring",
                "20",
                "SLO, RTO/RPO, locked backups, alerts, incident",
              ],
            },
            {
              cellsAr: [
                "كلفة وقيمة واستدامة",
                "15",
                "تقدير شهري/ذروة ووحدة طلب وخطة هدر",
              ],
              cellsEn: [
                "Cost, value, sustainability",
                "15",
                "Monthly/peak estimate, unit cost, waste plan",
              ],
            },
            {
              cellsAr: [
                "نشر وإطلاق واختبارات قبول",
                "15",
                "CI/CD كاناري ورجوع وفحوص موثقة",
              ],
              cellsEn: [
                "Deployment, launch, acceptance tests",
                "15",
                "CI/CD canary, rollback, documented checks",
              ],
            },
            {
              cellsAr: [
                "قرارات مقايضة وتوثيق",
                "10",
                "ADR ببدائل ومواعيد مراجعة ووضوح فريق",
              ],
              cellsEn: [
                "Trade-off decisions and documentation",
                "10",
                "ADRs with alternatives, review dates, team clarity",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مجموع روبرك 100 بالضبط",
            en: "Note: rubric totals exactly 100",
          },
          body: {
            ar: "20+20+20+15+15+10 تساوي 100؛ قيّم ذاتيًا بدليل لكل بند لا انطباع عام، وحدد أضعف بند خطة تحسين قبل تسليم.",
            en: "20+20+20+15+15+10 equals 100; self-assess with evidence per item, not general impression, and name the weakest item's improvement plan before delivery.",
          },
        },
      },
      {
        title: {
          ar: "خطة إطلاق واختبارات قبول",
          en: "Launch plan and acceptance tests",
        },
        paragraphs: {
          ar: [
            "إطلاق مرحلي: بيئة تجربة ببيانات مصطنعة وفحوص وظيفة وأمن وحمل ذروة مصطنعة واستعادة، ثم مستخدمون تجريبيون وكاناري نسبة صغيرة بمقاييس أخطاء وكلفة، تعميم تدريجي ومعايير تراجع صريحة. هجرة من نظام قائم بموجات ومزامنة بيانات وقطع قصير وفحص سجلات ومجاميع وتواصل عملاء.",
            "اختبارات قبول حاسمة: طلب كامل دفع تجريبي، سقوط AZ محاكى، ذروة عشرة أضعاف مصطنعة، صلاحية زائدة مرفوضة، استعادة نسخة بزمن مقاس، تنبيه خطأ يصل، وكلفة يوم ذروة ضمن تقدير. فشل فحص حاسم يوقف تعميمًا حتى إصلاح وإعادة.",
          ],
          en: [
            "Phased launch: staging with synthetic data and function, security, artificial-peak load, and restore checks; then pilot users and small-percentage canary with error and cost metrics; gradual generalization with explicit rollback criteria. Migration from an existing system in waves with data sync, short cutover, record/checksum verification, and customer communication.",
            "Decisive acceptance tests: complete test-payment order, simulated AZ loss, artificial tenfold peak, excess permission denied, timed backup restore, error alert arriving, and peak-day cost within estimate. A decisive check failure stops generalization until fix and retest.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Rubric total verification\nrubric={'architecture':20,'security':20,'reliability':20,'cost':15,'deployment':15,'decisions':10}\nprint('total:',sum(rubric.values()))\nfor k,v in rubric.items(): print(k,v)",
          explanation: {
            ar: "تحقق حسابي من مجموع روبرك مئة نقطة.",
            en: "Arithmetic verification of the 100-point rubric total.",
          },
          expectedOutput: "total: 100\narchitecture 20\nsecurity 20\nreliability 20\ncost 15\ndeployment 15\ndecisions 10",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمم لفريق شخصين لا جيش تشغيل",
            en: "Tip: design for a two-person team, not an operations army",
          },
          body: {
            ar: "خدمات مدارة وبساطة وأتمتة وتنبيهات قليلة قابلة إجراء تناسب فريقًا صغيرًا؛ تعقيد يحتاج مناوبة عالمية يفشل تشغيليًا مهما جمل رسمه.",
            en: "Managed services, simplicity, automation, and few actionable alerts fit a small team; complexity needing global on-call fails operationally however pretty its diagram.",
          },
        },
      },
      {
        title: {
          ar: "دفاع عن تصميم ومراجعة أقران",
          en: "Defending the design and peer review",
        },
        paragraphs: {
          ar: [
            "اعرض تصميمك بسيناريوهات فشل وهجوم وذروة وكلفة: ماذا لو سقط AZ؟ تسرب مفتاح؟ انفجرت طلبات؟ تجاوزت فاتورة؟ كل إجابة بآلية مصممة ودليل اختبار لا وعد شفهي. مراجعة أقران بأسئلة ركائز ست تكشف افتراضات مخفية قبل عملاء حقيقيين.",
            "بعد تسليم، خطة تطور تسعين يومًا: أضعف روبرك يحسن، تمرين حادث واستعادة، مراجعة كلفة وحدة، وقرار ADR واحد يعاد تقييمه ببيانات تشغيل حقيقية. معمارية حية تتعلم لا وثيقة تجمد عند تخرج.",
          ],
          en: [
            "Present your design through failure, attack, peak, and cost scenarios: what if an AZ falls, a key leaks, requests explode, the bill overruns? Each answer with a designed mechanism and test evidence, not a verbal promise. Peer review with six-pillar questions reveals hidden assumptions before real customers.",
            "After delivery, a ninety-day evolution plan: improve the weakest rubric item, incident and restore drill, unit-cost review, and one ADR re-evaluated with real operational data. Living architecture learns; it is not a document frozen at graduation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Design defense scenarios\ncat > defense.txt <<'EOF'\nAZ falls -> balancer + standby + stateless app\nkey leaks -> narrow role, rotation, audit alert\n10x peak -> scheduled scaling, queue, cache, cap\nbill spike -> budget forecast, tags, waste review\nrestore -> locked backup drill measured RTO/RPO\nEOF\ncat defense.txt",
          explanation: {
            ar: "سيناريوهات دفاع تصميم بآلية لكل فشل وهجوم وذروة وكلفة.",
            en: "Design-defense scenarios with a mechanism for each failure, attack, peak, and cost.",
          },
          expectedOutput: "AZ falls -> balancer + standby + stateless app",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: رسم جميل بلا أمن وكلفة وتعافٍ يرسب",
            en: "Warning: a pretty diagram without security, cost, and recovery fails",
          },
          body: {
            ar: "روبرك يوزع نقاطًا على تشغيل كامل؛ إهمال ركيزة كاملة يخسر نقاطها مهما أتقنت بقية رسم.",
            en: "The rubric distributes points across full operation; neglecting a whole pillar loses its points however perfect the rest of the drawing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصميم لذروة فقط وإهمال كلفة عادية",
          en: "Mistake: designing only for peak and neglecting normal cost",
        },
        body: {
          ar: "قاعدة حمل وكلفة وحدة وخطة هدر جزء نجاح لا ملحق مالي.",
          en: "Base load, unit cost, and waste plan are part of success, not a finance appendix.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: تخزين بطاقات دفع في متجر",
          en: "Mistake: storing payment cards in the store",
        },
        body: {
          ar: "نطاق PCI ومخاطرة ضخمة؛ بوابة معتمدة ورموز دفع فقط.",
          en: "Huge PCI scope and risk; certified gateway and payment tokens only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موثوقية وعد بلا تمرين استعادة وسقوط",
          en: "Mistake: reliability promised without restore and failure drills",
        },
        body: {
          ar: "اختبار قبول حاسم يثبت RTO ونجاة AZ قبل عملاء.",
          en: "Decisive acceptance tests prove RTO and AZ survival before customers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تسليم معمارية متجر كاملة",
          en: "Exercise: deliver a complete store architecture",
        },
        prompt: {
          ar: "سلم مخططًا وجدول مكونات وأمنًا وموثوقية وكلفة ونشرًا واختبارات قبول وقرارات ADR لسيناريو الدرس، وقيم ذاتيًا بروبرك 100 بدليل لكل بند.",
          en: "Deliver diagram, component table, security, reliability, cost, deployment, acceptance tests, and ADR decisions for the lesson scenario; self-assess with the 100-point rubric and evidence per item.",
        },
        requirements: {
          ar: [
            "كل بنود روبرك مدعومة بدليل مكتوب أو فحص.",
            "مجموع تقييم ذاتي محسوب وأضعف بند بخطة تحسين.",
          ],
          en: [
            "Every rubric item supported by written evidence or a check.",
            "Computed self-assessment total and weakest item with improvement plan.",
          ],
        },
        hint: {
          ar: "ابدأ بتدفق طلب ثم طبقات أمن وموثوقية وكلفة حوله.",
          en: "Start with order flow, then security, reliability, and cost layers around it.",
        },
        solution: {
          language: "python",
          code: "scores={'architecture':18,'security':17,'reliability':16,'cost':12,'deployment':13,'decisions':8}\nprint('self score:',sum(scores.values()),'/100')\nprint('weakest:',min(scores,key=scores.get))",
          explanation: {
            ar: "تقييم ذاتي بدليل يكشف أولوية تحسين قبل تسليم.",
            en: "Evidence-based self-assessment reveals improvement priority before delivery.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: دفاع سيناريوهات فشل وهجوم وكلفة",
          en: "Exercise: defend failure, attack, and cost scenarios",
        },
        prompt: {
          ar: "أجب بآلية مصممة ودليل اختبار عن: سقوط AZ، تسريب مفتاح، ذروة عشرة أضعاف، تجاوز ميزانية، حذف قاعدة خاطئ.",
          en: "Answer with a designed mechanism and test evidence for: AZ loss, key leak, tenfold peak, budget overrun, accidental database deletion.",
        },
        requirements: {
          ar: ["خمسة سيناريوهات بآلية ودليل لا وعود عامة."],
          en: [
            "Five scenarios with mechanism and evidence, not general promises.",
          ],
        },
        hint: {
          ar: "كل سيناريو يقابل درسًا: توفر، هوية، توسع، كلفة، نسخ.",
          en: "Each scenario maps to a lesson: availability, identity, scaling, cost, backup.",
        },
        solution: {
          language: "bash",
          code: "cat > scenarios.txt <<'EOF'\nAZ loss: standby failover drill timed\nkey leak: narrow role + rotation + audit alert test\n10x peak: scheduled scaling + queue + load test\nbudget: forecast alert + cap + waste review\nDB deletion: locked backup restore drill\nEOF\ncat scenarios.txt",
          explanation: {
            ar: "دفاع بسيناريوهات يثبت معمارية قابلة تشغيل لا رسمًا.",
            en: "Scenario defense proves an operable architecture, not a drawing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معمارية إنتاجية توازن أمنًا وموثوقية وأداء وكلفة وتشغيل فريق صغير.",
      "روبرك 100 يوزع نقاطًا على معمارية وأمن وموثوقية وكلفة ونشر وقرارات.",
      "دفع ببوابة ورموز وبيانات بمنطقة ممتثلة يقلصان مخاطرة امتثال.",
      "اختبارات قبول حاسمة تثبت ذروة وسقوطًا واستعادة قبل تعميم.",
      "تصميم حي يراجع بأضعف بند وتمرين وبيانات تشغيل حقيقية.",
    ],
    takeawaysEn: [
      "Production architecture balances security, reliability, performance, cost, and small-team operation.",
      "The 100-point rubric distributes points across architecture, security, reliability, cost, deployment, decisions.",
      "Gateway payments with tokens and data in a compliant region shrink compliance risk.",
      "Decisive acceptance tests prove peak, failure, and recovery before generalization.",
      "Living design reviews by weakest item, drills, and real operational data.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "تصميم شامل يجمع مهارات كورس بسيناريو إنتاجي.",
          en: "Comprehensive design combining course skills in a production scenario.",
        },
      },
      {
        term: "روبرك التقييم (Rubric)",
        definition: {
          ar: "معايير نقاط موزعة بدليل نجاح قابل فحص.",
          en: "Distributed-point criteria with inspectable success evidence.",
        },
      },
      {
        term: "اختبار قبول (Acceptance Test)",
        definition: {
          ar: "فحص حاسم بنتيجة متوقعة قبل إطلاق أو تعميم.",
          en: "Decisive check with expected result before launch or generalization.",
        },
      },
      {
        term: "رموز الدفع (Payment Tokens)",
        definition: {
          ar: "مراجع آمنة لبطاقات لدى بوابة دون تخزين أرقامها.",
          en: "Safe card references at a gateway without storing numbers.",
        },
      },
      {
        term: "دفاع التصميم (Design Defense)",
        definition: {
          ar: "إجابة سيناريوهات فشل وهجوم وذروة بآليات وأدلة.",
          en: "Answering failure, attack, and peak scenarios with mechanisms and evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone rubric total\nrubric=[20,20,20,15,15,10]\nprint(sum(rubric))",
    quiz: [
      {
        questionAr:
          "روبرك مشروع: معمارية 20 وأمن 20 وموثوقية 20 وكلفة 15 ونشر 15 وقرارات 10. المجموع؟",
        questionEn:
          "Project rubric: architecture 20, security 20, reliability 20, cost 15, deployment 15, decisions 10. Total?",
        optionsAr: ["90 نقطة", "100 نقطة بالضبط", "110 نقاط", "60 نقطة"],
        optionsEn: [
          "90 points",
          "Exactly 100 points",
          "110 points",
          "60 points",
        ],
        answer: 1,
        explanationAr: "جمع البنود الستة يساوي مئة.",
        explanationEn: "Summing the six items equals one hundred.",
      },
      {
        questionAr: "متجر يخزن أرقام بطاقات عملائه في قاعدته. الحكم التصميمي؟",
        questionEn:
          "A store stores customer card numbers in its database. Design verdict?",
        optionsAr: [
          "أفضل أداء دائمًا",
          "مطلوب لذروة",
          "مخاطرة PCI ضخمة؛ بوابة معتمدة ورموز دفع بدلًا",
          "آمن بتشفير وحده بلا امتثال",
        ],
        optionsEn: [
          "Always best performance",
          "Required for peaks",
          "Huge PCI risk; certified gateway and payment tokens instead",
          "Safe with encryption alone, no compliance",
        ],
        answer: 2,
        explanationAr: "عدم لمس بطاقات يقلص نطاق امتثال ومخاطرة تسريب.",
        explanationEn:
          "Never touching cards shrinks compliance scope and leak risk.",
      },
      {
        questionAr:
          "تصميم يدعي RTO ساعة بلا تمرين استعادة. تقييمه بروبرك موثوقية؟",
        questionEn:
          "A design claims one-hour RTO with no restore drill. Its reliability rubric assessment?",
        optionsAr: [
          "نقاط كاملة بالرسم",
          "لا علاقة اختبار بموثوقية",
          "يكفي وعد مزود",
          "ادعاء غير مثبت؛ تمرين مقاس دليل نجاح مطلوب",
        ],
        optionsEn: [
          "Full points by diagram",
          "Testing unrelated to reliability",
          "Provider promise suffices",
          "Unproven claim; a timed drill is required success evidence",
        ],
        answer: 3,
        explanationAr: "موثوقية تثبت بتمرين وقياس لا ادعاء وثيقة.",
        explanationEn:
          "Reliability is proven by drill and measurement, not document claims.",
      },
      {
        questionAr:
          "فريق تشغيل شخصان ومعمارية تحتاج مناوبة عالمية و20 خدمة دقيقة. الخلل؟",
        questionEn:
          "Two-person operations team and architecture needing global on-call and 20 microservices. The flaw?",
        optionsAr: [
          "تعقيد لا يناسب فريقًا؛ مدارة وبساطة وأتمتة أولًا",
          "نقص رسم جميل",
          "كلفة منخفضة زيادة",
          "أمن قوي زيادة",
        ],
        optionsEn: [
          "Complexity unfit for the team; managed, simplicity, automation first",
          "Missing pretty diagram",
          "Cost too low",
          "Security too strong",
        ],
        answer: 0,
        explanationAr: "قابلية تشغيل فريق حقيقي معيار تصميم حاسم.",
        explanationEn: "Real-team operability is a decisive design criterion.",
      },
    ],
  },
];
