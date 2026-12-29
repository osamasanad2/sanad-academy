import type { CourseLesson } from "@/data/course-types";

export const awsUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "cost-optimization-pricing",
    titleAr: "تسعير وتحسين كلفة AWS (Pricing & Cost Optimization)",
    titleEn: "AWS pricing and cost optimization",
    summaryAr:
      "فهم فاتورة قبل مفاجأتها: نماذج دفع عند طلب وحجز وخطط ادخار (Savings Plans) وفوري Spot، وحاسبة تسعير وميزانيات وكشف شذوذ، وتحسين حجم موارد (Right-Sizing) وجدولة إيقاف وحذف خامل ووسوم تكلفة، وكلفة نقل بيانات وطلبات مخفية، حتى تبني اقتصاديات سحابة واعية لا فاتورة غامضة.",
    summaryEn:
      "Understanding the bill before it surprises: on-demand, reserved, Savings Plans, and Spot pricing; pricing calculator, budgets, anomaly detection; right-sizing, scheduled stopping, idle deletion, cost tags; and hidden data-transfer/request costs—building conscious cloud economics, not a mysterious invoice.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/whitepapers/latest/how-aws-pricing-works/how-aws-pricing-works.html",
    prerequisitesAr: [
      "إتمام دروس حساب وفوترة وEC2 وتخزين.",
      "قراءة فواتير ورسوم أساسية.",
    ],
    prerequisitesEn: [
      "Completed account/billing, EC2, storage lessons.",
      "Basic invoice/fee reading.",
    ],
    objectivesAr: [
      "شرح مكونات فاتورة: حوسبة وتخزين ونقل وطلبات.",
      "اختيار عند طلب وحجز وادخار وSpot بحسب ثبات حمل.",
      "تحسين حجم وجدولة وحذف خامل ببيانات استخدام.",
      "توزيع كلفة بوسوم وتقارير فرق وميزانيات إنذار.",
      "تقدير كلفة معمارية بحاسبة قبل بناء ومقارنة بدائل.",
    ],
    objectivesEn: [
      "Explain bill components: compute, storage, transfer, requests.",
      "Choose on-demand/reserved/Savings/Spot by load stability.",
      "Right-size, schedule, delete idle by usage data.",
      "Allocate cost with tags, team reports, budget alarms.",
      "Estimate architecture cost with calculator before building, comparing alternatives.",
    ],
    explanationAr: [
      "تسعير AWS دفع عند استخدام بلا التزام افتراضيا: حوسبة بزمن، تخزين بحجم ومدة، نقل بيانات خارج (Egress) بحجم، وطلبات API بعدد. فاتورة غامضة غالبا نقل خروج وموارد خاملة ولقطات قديمة وعناوين غير مستخدمة، لا خدمة رئيسية ظاهرة. قراءة Cost Explorer بتجميع خدمة وحساب ووسم تكشف أين يذهب مال فعلا.",
      "نماذج التزام تخصم مقابل وعد: عند طلب (On-Demand) مرونة كاملة بسعر أعلى، وخطط ادخار (Savings Plans) التزام إنفاق ساعة لسنة أو ثلاث بخصم واسع مرن عبر خدمات، وحجز (Reserved) قدرة محددة أعمق خصما وأقل مرونة، وفوري (Spot) قدرة فائضة رخيصة قد تُسترد بإشعار قصير لأحمال قابلة مقاطعة كمعالجة دفعات وترميز.",
      "تحسين كلفة عمل مستمر لا حملة سنوية: تحسين حجم (Right-Sizing) بخفض خادم مبالغ بقياس استخدام، وجدولة إيقاف بيئات تطوير ليلا وعطلة، وحذف خامل من أقراص ولقطات وعناوين وموازنات بلا أهداف، وفئات تخزين أرخص بدورة حياة، ونقل داخلي بنقاط نهاية وCloudFront يخفض خروج. كل توفير بلا أثر أداء مقاس أولوية.",
      "وسوم تكلفة (Cost Allocation Tags) بمشروع وفريق وبيئة ومالك تحول فاتورة إجمالية لمسؤولية فرق تقارن كلفة بميزة وقيمة. ميزانيات إنذار وشذوذ تكلفة يكشفان قفزة مبكرا، وحاسبة تسعير (Pricing Calculator) تقدّر معمارية قبل بناء فتقارن بلا خوادم وحاويات وخوادم بأرقام لا انطباعات. اقتصاديات وحدة (Unit Economics) كلفة لكل طلب أو مستخدم أصدق من فاتورة إجمالية تنمو مع نجاح.",
    ],
    explanationEn: [
      "AWS pricing is pay-as-you-go by default: compute by time, storage by size/duration, data egress by volume, API requests by count. A mysterious bill is usually egress, idle resources, old snapshots, unused addresses—not the visible main service. Reading Cost Explorer grouped by service, account, and tag reveals where money truly goes.",
      "Commitment models discount for a promise: on-demand full flexibility at higher price; Savings Plans commit hourly spend for one/three years with broad flexible discount across services; Reserved commits specific capacity deeper discount, less flexibility; Spot is cheap spare capacity reclaimable on short notice for interruptible workloads like batch processing and encoding.",
      "Cost optimization is continuous work, not an annual campaign: right-sizing oversized servers by usage measurement, scheduling dev environments off nights/weekends, deleting idle disks/snapshots/addresses/balancers without targets, cheaper storage classes via lifecycle, internal transfer via endpoints/CloudFront cutting egress. Every saving with no measured performance impact is priority.",
      "Cost allocation tags by project/team/environment/owner turn a total bill into team responsibility comparing cost to feature/value. Budget alarms and cost anomaly detection reveal jumps early; Pricing Calculator estimates architecture before building, comparing serverless/containers/servers by numbers, not impressions. Unit economics—cost per request/user—is truer than a total bill growing with success.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة فاتورة كمحقق (Reading the Bill Like a Detective)",
          en: "Reading the bill like a detective",
        },
        paragraphs: {
          ar: [
            "ابدأ Cost Explorer بتجميع خدمة ثم حساب ثم وسم وفترة مقارنة، وابحث قفزات وخدمات منسية ونقل خروج وموارد خاملة بتوصيات Compute Optimizer. سؤال كل بند: من مالكه وما قيمته ومتى آخر استخدام؟ بند بلا جواب مرشح حذف أو جدولة.",
            "راجع كلفة أسبوعيا باجتماع قصير مالكين؛ فاتورة شهرية مفاجئة فشل مراقبة لا قدر.",
          ],
          en: [
            "Start Cost Explorer grouped by service, then account, tag, comparison period; hunt jumps, forgotten services, egress, and idle resources with Compute Optimizer recommendations. Ask every line: who owns it, what value, when last used? A line without answers is a deletion/scheduling candidate.",
            "Review cost weekly in a short owners' meeting; a surprise monthly bill is monitoring failure, not fate.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-28 \\\n  --granularity MONTHLY --metrics UnblendedCost \\\n  --group-by Type=DIMENSION,Key=SERVICE",
          explanation: {
            ar: "تجميع كلفة شهرية بحسب خدمة من Cost Explorer.",
            en: "Group monthly cost by service from Cost Explorer.",
          },
          expectedOutput: "EC2, S3, Data Transfer grouped",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كلفة لكل طلب أصدق",
            en: "Tip: cost per request is truer",
          },
          body: {
            ar: "فاتورة تنمو مع مستخدمين نجاح؛ كلفة وحدة ترتفع بلا قيمة هدر.",
            en: "Bill growing with users is success; unit cost rising without value is waste.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي نموذج تسعير لحملك؟ (Decision Guide)",
            en: "Decision: which pricing model for your load?",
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
                "عند طلب On-Demand",
                "متغير وغير متوقع وتجريب",
                "أعلى سعر وحدة",
              ],
              cellsEn: [
                "On-Demand",
                "Variable, unpredictable, experimenting",
                "Highest unit price",
              ],
            },
            {
              cellsAr: [
                "خطط ادخار Savings Plans",
                "أساس ثابت سنة فأكثر بمرونة خدمة",
                "التزام إنفاق حتى لو قل استخدام",
              ],
              cellsEn: [
                "Savings Plans",
                "Steady baseline a year+, service flexibility",
                "Spend commitment even if usage drops",
              ],
            },
            {
              cellsAr: [
                "حجز Reserved",
                "قدرة محددة ثابتة طويلا",
                "أقل مرونة تغيير نوع ومنطقة",
              ],
              cellsEn: [
                "Reserved",
                "Specific long-steady capacity",
                "Least type/Region change flexibility",
              ],
            },
            {
              cellsAr: [
                "فوري Spot",
                "دفعات قابلة مقاطعة ونقاط حفظ",
                "استرداد بإشعار قصير وفقد محتمل",
              ],
              cellsEn: [
                "Spot",
                "Interruptible batch with checkpoints",
                "Short-notice reclaim, possible loss",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التزام ادخار بلا قيد خانق (Savings Without Strangling)",
          en: "Savings commitment without strangling",
        },
        paragraphs: {
          ar: [
            "حمل ثابت أساسي بخطط ادخار مرنة يخصم بلا قيد نوع خادم ضيق، وذروة متغيرة عند طلب، ودفعات قابلة مقاطعة Spot. التزام زائد عن أساس ثابت يتحول هدرا مدفوعا مقدما؛ ابدأ بتغطية جزء أساسي محافظ وراجع استخدام التزام شهريا.",
            "Spot يحتاج معالجة مقاطعة ونقاط حفظ؛ حمل لا يحتمل فقدا لا يوضع فوري وحده.",
          ],
          en: [
            "Steady baseline load on flexible Savings Plans discounts without narrow instance-type lock; variable peak on-demand; interruptible batch on Spot. Over-committing beyond steady baseline becomes prepaid waste; start covering a conservative baseline portion and review commitment utilization monthly.",
            "Spot needs interruption handling and checkpoints; a load intolerant of loss never runs Spot alone.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws ce get-savings-plans-utilization \\\n  --time-period Start=2026-12-01,End=2026-12-28",
          explanation: {
            ar: "فحص استخدام خطط ادخار ملتزم بها.",
            en: "Check committed Savings Plans utilization.",
          },
          expectedOutput: "Utilization 96%",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التزام زائد هدر مقدما",
            en: "Warning: over-commitment is prepaid waste",
          },
          body: {
            ar: "خصم على قدرة لا تستخدمها خسارة لا توفير؛ غط أساسا ثابتا فقط.",
            en: "Discount on capacity you do not use is loss, not saving; cover steady baseline only.",
          },
        },
      },
      {
        title: {
          ar: "خامل يسرق بصمت (Idle Steals Silently)",
          en: "Idle steals silently",
        },
        paragraphs: {
          ar: [
            "قرص منفصل ولقطة قديمة وعنوان مرن بلا خادم وموازن بلا أهداف وبيئة تطوير تعمل عطلة: كل بند صغير ومجموعها فاتورة. جرد خامل دوري وحذف بموافقة مالك وجدولة إيقاف آلية وسياسات دورة حياة تجعل نظافة افتراضية لا حملة بطولية.",
            "قبل حذف خامل تحقق مالك وآخر استخدام ونسخة؛ توفير صغير لا يبرر فقد بيانات.",
          ],
          en: [
            "Detached disk, old snapshot, Elastic IP without server, balancer without targets, dev environment running weekends: each small, together an invoice. Periodic idle inventory, owner-approved deletion, automatic stop schedules, and lifecycle policies make cleanliness default, not a heroic campaign.",
            "Before deleting idle, verify owner, last use, and backup; small saving never justifies data loss.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ec2 describe-volumes --filters Name=status,Values=available \\\n  --query "Volumes[].{Id:VolumeId,Size:Size,Created:CreateTime}"',
          explanation: {
            ar: "سرد أقراص منفصلة خاملة مرشحة مراجعة.",
            en: "List detached idle volumes for review.",
          },
          expectedOutput: "vol-old 100GB available",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نقل خروج كلفة مخفية",
            en: "Note: egress is a hidden cost",
          },
          body: {
            ar: "بيانات تخرج إنترنت أو تعبر مناطق تفوتر؛ صمم قرب مستخدم وكاش ونقاط نهاية.",
            en: "Data exiting to internet or crossing Regions bills; design near users with cache/endpoints.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موارد خاملة وبيئات تعمل دائما",
          en: "Mistake: idle resources and always-on environments",
        },
        body: {
          ar: "تطوير ليلا وعطلة وأقراص منفصلة نزيف صامت؛ جدولة وجرد وحذف بمالك.",
          en: "Dev nights/weekends and detached disks are silent bleeding; schedule, inventory, owner-approved deletion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التزام ادخار يفوق أساس ثابت",
          en: "Mistake: savings commitment beyond steady baseline",
        },
        body: {
          ar: "خصم قدرة غير مستخدمة خسارة مدفوعة مقدما؛ غط محافظا وراجع استخداما.",
          en: "Discount on unused capacity is prepaid loss; cover conservatively, review utilization.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل كلفة نقل خروج وطلبات",
          en: "Mistake: ignoring egress/request costs",
        },
        body: {
          ar: "معمارية رخيصة حوسبة غالية نقلا تفاجئ فاتورة؛ احسب كل مكونات.",
          en: "Cheap-compute architecture expensive in transfer surprises the bill; count every component.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خفض فاتورة بلا أثر أداء (Exercise: cut bill, no performance impact)",
          en: "Exercise: cut the bill with no performance impact",
        },
        prompt: {
          ar: "فاتورة فيها خادم مبالغ وبيئة تطوير دائمة ولقطات قديمة ونقل خروج ضخم: صمم خطة توفير مرتبة بأثر ومخاطرة وقياس.",
          en: "Bill contains oversized server, always-on dev, old snapshots, huge egress: design saving plan ordered by impact, risk, measurement.",
        },
        requirements: {
          ar: ["توفير مقاس قبل وبعد.", "لا أثر أداء بمراقبة مؤشرات."],
          en: [
            "Measured saving before/after.",
            "No performance impact monitored by indicators.",
          ],
        },
        hint: {
          ar: "ابدأ خاملا وجدولة بلا مخاطرة ثم حجم والتزام.",
          en: "Start idle/scheduling risk-free, then sizing and commitment.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\n1) Delete idle volumes/snapshots/EIPs with owner approval; schedule dev off nights/weekends\n2) Right-size oversized instance by CPU/memory metrics; S3 lifecycle archive\n3) CloudFront + endpoints cut egress; Savings Plan on steady baseline only\nMeasure unit cost/request and p99 latency before/after each step\nEOF",
          explanation: {
            ar: "خطة توفير مرتبة مخاطرة وقياس أثر.",
            en: "Saving plan ordered by risk with impact measurement.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قدر كلفة معماريتين (Exercise: estimate two architectures)",
          en: "Exercise: estimate two architectures",
        },
        prompt: {
          ar: "API متقطع بلا خوادم مقابل خوادم دائمة: قدر مكونات كلفة شهرية وحدد نقطة تعادل وافتراضات حركة.",
          en: "Spiky API serverless vs always-on servers: estimate monthly cost components, break-even point, traffic assumptions.",
        },
        requirements: {
          ar: ["افتراضات حركة معلنة.", "نقطة تعادل رقمية تقريبية."],
          en: [
            "Declared traffic assumptions.",
            "Approximate numeric break-even.",
          ],
        },
        hint: {
          ar: "قرار معمارية بأرقام وافتراضات لا انطباع سعر خدمة.",
          en: "Architecture decision by numbers and assumptions, not service-price impression.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nServerless: API requests + Lambda duration + DynamoDB on-demand; near-zero idle\nServers: 2x instances + ALB 24/7 fixed; cheaper only above steady high RPS\nBreak-even: estimate RPS where fixed server cost < per-request serverless; validate with calculator\nEOF",
          explanation: {
            ar: "تقدير معماريتين بنقطة تعادل وافتراضات.",
            en: "Two-architecture estimate with break-even and assumptions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فاتورة حوسبة وتخزين ونقل وطلبات معا.",
      "التزام يخصم أساسا ثابتا وSpot لقابل مقاطعة.",
      "خامل وجدولة وحجم صحيح توفير بلا أثر أداء.",
      "وسوم وميزانيات وشذوذ تجعل كلفة مسؤولية فرق.",
      "كلفة لكل طلب أصدق من فاتورة إجمالية نامية بنجاح.",
    ],
    takeawaysEn: [
      "The bill is compute, storage, transfer, and requests together.",
      "Commitment discounts steady baseline; Spot serves interruptible work.",
      "Idle, scheduling, right-sizing save with no performance impact.",
      "Tags, budgets, anomaly make cost team responsibility.",
      "Cost per request is truer than a total bill growing with success.",
    ],
    glossary: [
      {
        term: "خطط ادخار (Savings Plans)",
        definition: {
          ar: "التزام إنفاق ساعة لسنة أو ثلاث بخصم مرن عبر خدمات.",
          en: "Hourly spend commitment for one/three years with flexible discount.",
        },
      },
      {
        term: "فوري (Spot)",
        definition: {
          ar: "قدرة فائضة رخيصة قد تسترد بإشعار قصير لأحمال قابلة مقاطعة.",
          en: "Cheap spare capacity reclaimable on short notice for interruptible loads.",
        },
      },
      {
        term: "تحسين حجم (Right-Sizing)",
        definition: {
          ar: "مطابقة مورد لاستخدام فعلي مقاس بلا إفراط أو نقص.",
          en: "Matching a resource to measured actual use without excess or shortage.",
        },
      },
      {
        term: "وسم تكلفة (Cost Allocation Tag)",
        definition: {
          ar: "تصنيف موارد بمشروع وفريق وبيئة لتوزيع فاتورة ومسؤولية.",
          en: "Classifying resources by project/team/environment to allocate bill/responsibility.",
        },
      },
      {
        term: "كلفة خروج (Egress Cost)",
        definition: {
          ar: "رسوم نقل بيانات خارج AWS أو عبر مناطق بحسب حجم.",
          en: "Fees for data leaving AWS or crossing Regions by volume.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: cost exploration\naws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-28 --granularity MONTHLY --metrics UnblendedCost --group-by Type=DIMENSION,Key=SERVICE",
    quiz: [
      {
        questionAr:
          "معالجة ترميز فيديو ليلية قابلة إعادة من نقاط حفظ وتتحمل مقاطعة. نموذج تسعير؟",
        questionEn:
          "Nightly video encoding restartable from checkpoints, tolerates interruption. Pricing model?",
        optionsAr: [
          "حجز ثلاث سنوات",
          "Spot بقدرة فائضة رخيصة ومعالجة استرداد",
          "عند طلب أغلى دائما",
          "خادم مكتبي",
        ],
        optionsEn: [
          "Three-year reserved",
          "Spot cheap spare capacity with reclaim handling",
          "Always priciest on-demand",
          "Office server",
        ],
        answer: 1,
        explanationAr: "قابل مقاطعة ونقاط حفظ يعني Spot مثاليا.",
        explanationEn: "Interruptible with checkpoints means ideal Spot.",
      },
      {
        questionAr: "أساس حوسبة ثابت يعمل سنة كاملة بلا توقف. توفير آمن؟",
        questionEn:
          "Steady compute baseline running a full year nonstop. Safe saving?",
        optionsAr: [
          "التزام يفوق كل حمل ذروة",
          "Spot وحده لأساس حرج",
          "خطط ادخار تغطي أساسا ثابتا محافظا وتراجع استخدامها",
          "تجاهل فاتورة",
        ],
        optionsEn: [
          "Commitment beyond all peak load",
          "Spot alone for critical baseline",
          "Savings Plans covering conservative steady baseline, utilization reviewed",
          "Ignore the bill",
        ],
        answer: 2,
        explanationAr: "التزام على ثابت فقط خصم حقيقي لا هدر مقدما.",
        explanationEn:
          "Commitment on steady only is real discount, not prepaid waste.",
      },
      {
        questionAr: "فاتورة قفزت وخدمة رئيسية ثابتة. أين تبحث أولا؟",
        questionEn:
          "Bill jumped while main service is steady. Where to look first?",
        optionsAr: [
          "لون شعار",
          "اسم حساب",
          "منطقة أبعد فورا",
          "نقل خروج وموارد خاملة ولقطات وبيئات منسية بتجميع Cost Explorer",
        ],
        optionsEn: [
          "Logo color",
          "Account name",
          "Farther Region immediately",
          "Egress, idle resources, snapshots, forgotten environments via Cost Explorer grouping",
        ],
        answer: 3,
        explanationAr: "مكونات مخفية وخاملة أشهر أسباب قفزة غامضة.",
        explanationEn:
          "Hidden components and idle are the classic mysterious-jump causes.",
      },
      {
        questionAr: "فاتورة إجمالية تنمو ومستخدمون يتضاعفون أسرع. حكم اقتصادي؟",
        questionEn:
          "Total bill grows while users multiply faster. Economic verdict?",
        optionsAr: [
          "كلفة لكل مستخدم تنخفض فهو نجاح لا هدر بالضرورة",
          "هدر حتما لأن فاتورة ارتفعت",
          "أوقف نمو مستخدمين",
          "احذف مراقبة كلفة",
        ],
        optionsEn: [
          "Cost per user falls, so it is success, not necessarily waste",
          "Certain waste because bill rose",
          "Stop user growth",
          "Delete cost monitoring",
        ],
        answer: 0,
        explanationAr: "اقتصاديات وحدة أصدق من إجمالي نام بنجاح.",
        explanationEn:
          "Unit economics are truer than a total growing with success.",
      },
    ],
  },
  {
    slug: "well-architected-design-review",
    titleAr:
      "إطار معمارية جيدة ومراجعة تصميم (Well-Architected Framework & Design Review)",
    titleEn: "Well-Architected Framework and design review",
    summaryAr:
      "تجميع كل ما سبق بمنهج مراجعة: ركائز إطار AWS للمعمارية الجيدة (Well-Architected) — تميز تشغيلي وأمن وموثوقية وكفاءة أداء وتحسين كلفة واستدامة — ومبادئ تصميم ومراجعة بأداة رسمية وأسئلة ومخاطر، وعدسات تخصصية، حتى تقيم أي نظام وتخرج بخطة تحسين مرتبة أولويات لا انطباعا عاما.",
    summaryEn:
      "Bringing everything together with a review method: AWS Well-Architected pillars—operational excellence, security, reliability, performance efficiency, cost optimization, sustainability—design principles, official review tool with questions and risks, and specialized lenses, so you assess any system and leave with a prioritized improvement plan, not a general impression.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
    prerequisitesAr: [
      "إتمام وحدات كورس AWS الثلاث السابقة.",
      "نظام أو تصميم تريد مراجعته تطبيقا.",
    ],
    prerequisitesEn: [
      "Completed prior three AWS units.",
      "A system or design to review in practice.",
    ],
    objectivesAr: [
      "شرح ركائز ست ومبادئ تصميم كل ركيزة.",
      "إجراء مراجعة معمارية بأسئلة وأدلة ومخاطر مرتبة.",
      "التمييز بين مخاطر عالية ومتوسطة وخطة معالجة بمالك ومهلة.",
      "استخدام عدسات تخصصية كبلا خوادم وبيانات عند حاجة.",
      "ربط قرارات مقايضة بين ركائز بوعي عمل وكلفة.",
    ],
    objectivesEn: [
      "Explain six pillars and each pillar's design principles.",
      "Run an architecture review with questions, evidence, prioritized risks.",
      "Distinguish high/medium risks with owned, dated remediation plan.",
      "Use specialized lenses like serverless/data when needed.",
      "Tie trade-off decisions between pillars to business and cost awareness.",
    ],
    explanationAr: [
      "إطار معمارية جيدة (Well-Architected Framework) منهج AWS لتقييم أنظمة بست ركائز: تميز تشغيلي (Operational Excellence) تشغيل ومراقبة وتحسين، وأمن (Security) حماية بيانات وهويات، وموثوقية (Reliability) تعاف من فشل، وكفاءة أداء (Performance Efficiency) موارد صحيحة، وتحسين كلفة (Cost Optimization) قيمة بلا هدر، واستدامة (Sustainability) أثر بيئي أقل بموارد أكفأ.",
      "مراجعة معمارية (Architecture Review) جلسة أسئلة منظمة بأدلة لا آراء: كيف تسترد كارثة ومتى جربت؟ من يصل بيانات وكيف يدقق؟ ما هدف موثوقية وميزانية خطأ؟ إجابات موثقة تكشف مخاطر عالية (High Risk) كنسخ بلا استرداد مجرب، ومتوسطة كمراقبة ناقصة، وتتحول لخطة تحسين بمالك ومهلة وأولوية عمل.",
      "ركائز تتقايض بوعي: موثوقية قصوى متعددة مناطق ترفع كلفة وتعقيدا، وأمن صارم قد يبطئ تسليما إن صمم عائقا، وأداء أقصى قد يهدر مالا بلا قيمة مستخدم. معمارية جيدة ليست تعظيم كل ركيزة بل توازن يناسب مرحلة منتج وكلفة توقف وحساسية بيانات، يعاد تقييمه مع نمو.",
      "عدسات (Lenses) توسع إطارا لتخصصات: بلا خوادم، وبيانات وتحليلات، وتعلم آلة، وخدمات مالية، بأسرئلة أعمق لمجالها. أداة مراجعة رسمية تسجل إجابات ومخاطر وخطة وتتابع تقدم عبر مراجعات دورية، فتتحول جودة معمارية من حدث تأسيسي لعادة تحسين مستمرة بقياس.",
    ],
    explanationEn: [
      "The Well-Architected Framework is AWS's method for assessing systems across six pillars: operational excellence (run, monitor, improve), security (protect data/identities), reliability (recover from failure), performance efficiency (right resources), cost optimization (value without waste), and sustainability (lower environmental impact via efficient resources).",
      "An architecture review is a structured question session with evidence, not opinions: how do you recover from disaster and when did you test? Who reaches data and how is it audited? What is the reliability target and error budget? Documented answers reveal high risks like untested backups and medium ones like incomplete monitoring, becoming an improvement plan with owner, deadline, and business priority.",
      "Pillars trade off consciously: maximum multi-Region reliability raises cost/complexity; strict security can slow delivery if designed as obstacle; maximum performance can waste money without user value. Good architecture is not maximizing every pillar but balancing product stage, downtime cost, and data sensitivity, reassessed as you grow.",
      "Lenses extend the framework to specialties: serverless, data/analytics, machine learning, financial services, with deeper domain questions. The official review tool records answers, risks, and plan, tracking progress across periodic reviews, turning architecture quality from a founding event into a measured continuous-improvement habit.",
    ],
    sections: [
      {
        title: {
          ar: "مراجعة نظام متجر بركائز ست (Store Review by Pillars)",
          en: "Store review across six pillars",
        },
        paragraphs: {
          ar: [
            "متجر يراجع: تشغيل بنشر آلي ومراقبة أثر، أمن بهويات ضيقة وتشفير وكشف، موثوقية بمنطقتين واسترداد مجرب، أداء بكاش ونسخ قراءة، كلفة بوسوم وخامل محذوف، استدامة بموارد مضبوطة حجم وجدولة تطوير. كل ركيزة دليل وخطر وخطة لا شعار.",
            "ابدأ مخاطر عالية أثرا واحتمالا؛ كمال كل ركيزة دفعة واحدة يشل تحسينا.",
          ],
          en: [
            "A store reviewed: operations with automated deployment and impact monitoring; security with narrow identities, encryption, detection; reliability with two AZs and tested recovery; performance with cache/read replicas; cost with tags and idle deleted; sustainability with right-sized resources and dev scheduling. Each pillar has evidence, risk, and plan—not slogans.",
            "Start with high impact/probability risks; perfecting every pillar at once paralyzes improvement.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws wellarchitected list-workloads \\\n  --query "WorkloadSummaries[].{Name:WorkloadName,RiskCounts:RiskCounts}"',
          explanation: {
            ar: "عرض أحمال مراجعة معمارية وعدد مخاطرها.",
            en: "Show architecture-review workloads and risk counts.",
          },
          expectedOutput: "sanad-store risks listed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: دليل لا رأي في مراجعة",
            en: "Tip: evidence, not opinion, in review",
          },
          body: {
            ar: "إجابة بلا تمرين أو مقياس أو سجل ادعاء يحتاج إثباتا.",
            en: "An answer without drill, metric, or log is a claim needing proof.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي ركيزة تخاطر أولا بمعالجة؟ (Decision Guide)",
            en: "Decision: which pillar risk to remediate first?",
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
                "أمن: منفذ أو حاوية عامة",
                "تسريب أو اختراق وشيك الأثر",
                "إغلاق فوري قبل كل تحسين",
              ],
              cellsEn: [
                "Security: open port/public bucket",
                "Imminent leak/breach impact",
                "Close immediately before all improvement",
              ],
            },
            {
              cellsAr: [
                "موثوقية: نسخ غير مجرب",
                "كارثة تكشف فقدا نهائيا",
                "تمرين استرداد مقاس عاجل",
              ],
              cellsEn: [
                "Reliability: untested backup",
                "Disaster reveals final loss",
                "Urgent measured restore drill",
              ],
            },
            {
              cellsAr: [
                "تشغيل: بلا إنذار أثر",
                "عطل يكتشف بشكوى عميل",
                "إنذار أخطاء وزمن بدليل تشغيل",
              ],
              cellsEn: [
                "Operations: no impact alarm",
                "Failure discovered by customer complaint",
                "Error/latency alarm with runbook",
              ],
            },
            {
              cellsAr: [
                "كلفة: خامل ضخم",
                "نزيف شهري بلا قيمة",
                "حذف وجدولة بمالك وقياس",
              ],
              cellsEn: [
                "Cost: huge idle",
                "Monthly bleeding without value",
                "Delete/schedule with owner and measurement",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مخاطر تتحول لخطة بمالك (Risks Become Owned Plan)",
          en: "Risks become an owned plan",
        },
        paragraphs: {
          ar: [
            "خطر عال بلا مالك ومهلة يبقى خطرا موثقا فقط. خطة تحسين ترتب بعمل: نسخ مجرب هذا الشهر، إغلاق منفذ فورا، إنذار أثر هذا الأسبوع، ومراجعة متابعة تقيس إغلاق مخاطر لا عدد اجتماعات. قيادة ترى تقدما بلغة مخاطر عمل لا مصطلحات تقنية فقط.",
            "اربط كل خطر بأثر عمل: توقف أو تسريب أو فاتورة أو امتثال، فيأخذ أولوية عادلة.",
          ],
          en: [
            "A high risk without owner/deadline remains merely documented risk. An improvement plan orders by business: tested backup this month, close port immediately, impact alarm this week, follow-up review measuring risk closure, not meeting count. Leadership sees progress in business-risk language, not only technical terms.",
            "Tie every risk to business impact—downtime, leak, bill, compliance—so it gets fair priority.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws wellarchitected get-workload --workload-id abc123 \\\n  --query "Workload.{Name:WorkloadName,ImprovementStatus:ImprovementStatus}"',
          explanation: {
            ar: "عرض حالة تحسين حمل مراجع معماريا.",
            en: "Show improvement status of a reviewed workload.",
          },
          expectedOutput: "Improvement in progress",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مراجعة بلا متابعة مسرحية",
            en: "Warning: review without follow-up is theater",
          },
          body: {
            ar: "أسئلة جميلة وخطة منسية لا تخفض خطرا؛ متابعة بمهلات وقياس إغلاق.",
            en: "Beautiful questions and a forgotten plan reduce no risk; follow up with deadlines and closure measurement.",
          },
        },
      },
      {
        title: {
          ar: "مقايضات واعية بمرحلة منتج (Stage-Aware Trade-Offs)",
          en: "Stage-aware trade-offs",
        },
        paragraphs: {
          ar: [
            "منتج ناشئ يختار بساطة وسرعة تسليم بموثوقية منطقتين ونسخ مجرب، ومنصة بنكية تختار نشطا متعدد مناطق وأمنا صارما بكلفة مبررة. خطأ نسخ معمارية شركة ضخمة لمنتج صغير كما خطأ تشغيل بنك ببساطة مدونة. راجع توازنك كل مرحلة نمو أو حساسية جديدة.",
            "وثق مقايضة وسببها وتاريخ إعادة نظر؛ قرار بلا سياق يصبح دينا غامضا لاحقا.",
          ],
          en: [
            "A startup chooses simplicity and delivery speed with two-AZ reliability and tested backup; a banking platform chooses active multi-Region and strict security at justified cost. Copying a giant company's architecture for a small product is as wrong as running a bank with blog simplicity. Revisit your balance at every growth stage or new sensitivity.",
            "Document the trade-off, its reason, and revisit date; a context-free decision becomes mysterious debt later.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nStartup: ECS Fargate 2 AZ, tested backup, narrow IAM, cost tags\nBank: active/active Regions, strict SCP/KMS/audit, chaos drills\nSame pillars, different balance by downtime cost and data sensitivity\nEOF",
          explanation: {
            ar: "توازن ركائز مختلف بمرحلة وحساسية منتج.",
            en: "Different pillar balance by product stage and sensitivity.",
          },
          expectedOutput: "Balance documented",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عدسة تخصص تعمق أسئلة",
            en: "Note: a specialized lens deepens questions",
          },
          body: {
            ar: "بلا خوادم وبيانات ومالية عدسات تضيف مخاطر مجالها لمراجعة عامة.",
            en: "Serverless, data, and financial lenses add domain risks to general review.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة آراء بلا أدلة وقياس",
          en: "Mistake: opinion review without evidence/measurement",
        },
        body: {
          ar: "ادعاءات سلامة تخفي مخاطر؛ تمرين ومقياس وسجل إثبات كل إجابة.",
          en: "Safety claims hide risks; drill, metric, and log prove every answer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعظيم كل ركيزة بلا مقايضة عمل",
          en: "Mistake: maximizing every pillar without business trade-off",
        },
        body: {
          ar: "كلفة وتعقيد يخنقان منتجا صغيرا؛ توازن مرحلة وحساسية وكلفة توقف.",
          en: "Cost/complexity strangle a small product; balance stage, sensitivity, downtime cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة تحسين بلا مالك ومهلة ومتابعة",
          en: "Mistake: improvement plan without owner/deadline/follow-up",
        },
        body: {
          ar: "مخاطر موثقة تبقى حتى حادث؛ مهام وقياس إغلاق ومراجعة دورية.",
          en: "Documented risks remain until incident; tasks, closure measurement, periodic review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: راجع نظاما بركائز ست (Exercise: six-pillar review)",
          en: "Exercise: review a system across six pillars",
        },
        prompt: {
          ar: "اختر تطبيق ويب بسيطا وقيّم كل ركيزة بدليل وخطر واحد وخطة معالجة بمالك ومهلة وأولوية.",
          en: "Pick a simple web app and assess each pillar with evidence, one risk, and an owned dated remediation plan with priority.",
        },
        requirements: {
          ar: ["ست ركائز بدليل لا رأي.", "مخاطر مرتبة أثر عمل."],
          en: [
            "Six pillars with evidence, not opinion.",
            "Risks ordered by business impact.",
          ],
        },
        hint: {
          ar: "سؤال كل ركيزة: ما دليلك ومتى اختبرته؟",
          en: "Each pillar's question: what is your evidence and when did you test it?",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nOps: deploy automated, alarm runbook | Security: narrow IAM, encrypted, GuardDuty\nReliability: 2 AZ, restore drill measured | Performance: cache + right-size metrics\nCost: tags, idle deleted, unit cost | Sustainability: dev scheduled off, Graviton where fit\nTop risk first with owner + deadline; follow-up review in 30 days\nEOF",
          explanation: {
            ar: "مراجعة ست ركائز بأدلة وخطة أولويات.",
            en: "Six-pillar review with evidence and priority plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قارن توازن ناشئ وبنك (Exercise: startup vs bank balance)",
          en: "Exercise: compare startup vs bank balance",
        },
        prompt: {
          ar: "نفس ركائز ست لمنتج ناشئ ومنصة بنكية: اشرح اختلاف توازن موثوقية وأمن وكلفة بكلفة توقف وحساسية بيانات.",
          en: "Same six pillars for a startup and banking platform: explain differing reliability/security/cost balance by downtime cost and data sensitivity.",
        },
        requirements: {
          ar: ["مقايضات موثقة بسبب وتاريخ نظر.", "لا نسخ معمارية بلا سياق."],
          en: [
            "Trade-offs documented with reason and revisit date.",
            "No architecture copying without context.",
          ],
        },
        hint: {
          ar: "معمارية جيدة توازن سياق لا قالب واحد للجميع.",
          en: "Good architecture is contextual balance, not one template for all.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nStartup: speed/simplicity, 2 AZ, tested backup, narrow IAM, lean cost\nBank: active/active, strict audit/KMS/SCP, chaos drills, high cost justified\nRevisit balance at growth, regulation, or downtime-cost change\nEOF",
          explanation: {
            ar: "توازن ركائز بسياق منتج وحساسية.",
            en: "Pillar balance by product context and sensitivity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ست ركائز: تشغيل وأمن وموثوقية وأداء وكلفة واستدامة.",
      "مراجعة أسئلة بأدلة ومخاطر مرتبة أثر عمل.",
      "خطة تحسين بمالك ومهلة وقياس إغلاق مخاطر.",
      "مقايضات واعية بمرحلة وكلفة توقف وحساسية بيانات.",
      "عدسات تخصص ومراجعة دورية عادة تحسين مستمرة.",
    ],
    takeawaysEn: [
      "Six pillars: operations, security, reliability, performance, cost, sustainability.",
      "Review is questions with evidence and business-impact-ordered risks.",
      "Improvement plan with owner, deadline, risk-closure measurement.",
      "Conscious trade-offs by stage, downtime cost, data sensitivity.",
      "Specialized lenses and periodic review make continuous improvement a habit.",
    ],
    glossary: [
      {
        term: "ركيزة معمارية (Pillar)",
        definition: {
          ar: "مجال تقييم نظام كأمن أو موثوقية أو كلفة بإطار معمارية جيدة.",
          en: "A system assessment area like security/reliability/cost in the framework.",
        },
      },
      {
        term: "مراجعة معمارية (Architecture Review)",
        definition: {
          ar: "جلسة أسئلة منظمة بأدلة تكشف مخاطر وخطة تحسين.",
          en: "Structured question session with evidence revealing risks and improvement plan.",
        },
      },
      {
        term: "خطر عال (High Risk)",
        definition: {
          ar: "ضعف قد يسبب توقفا أو تسريبا أو فقدا جسيما عند تحققه.",
          en: "Weakness that could cause major downtime, leak, or loss if realized.",
        },
      },
      {
        term: "عدسة تخصصية (Lens)",
        definition: {
          ar: "أسئلة أعمق لمجال كبلا خوادم أو بيانات فوق إطار عام.",
          en: "Deeper domain questions like serverless/data atop the general framework.",
        },
      },
      {
        term: "مقايضة معمارية (Trade-Off)",
        definition: {
          ar: "اختيار واع مكسب بركيزة مقابل كلفة بأخرى بسياق عمل.",
          en: "Conscious choice of gain in one pillar for cost in another, in business context.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: Well-Architected review inspection\naws wellarchitected list-workloads\naws wellarchitected list-lenses",
    quiz: [
      {
        questionAr: "نسخ احتياطي موجود لكن استرداده لم يجرب قط. تصنيف مراجعة؟",
        questionEn:
          "Backups exist but restore has never been tested. Review classification?",
        optionsAr: [
          "سلامة مثبتة",
          "خطر كلفة فقط",
          "خطر موثوقية عال يحتاج تمرين استرداد مقاس بمالك ومهلة",
          "لا خطر لأن نسخ موجود",
        ],
        optionsEn: [
          "Proven safety",
          "Cost risk only",
          "High reliability risk needing a measured restore drill with owner and deadline",
          "No risk because backups exist",
        ],
        answer: 2,
        explanationAr: "نسخ غير مجرب افتراض لا ضمان استرداد.",
        explanationEn:
          "Untested backup is an assumption, not recovery guarantee.",
      },
      {
        questionAr: "منتج ناشئ صغير ينسخ نشط/نشط بنكي مكلف معقد. نقد معماري؟",
        questionEn:
          "Small startup copies costly complex banking active/active. Architectural critique?",
        optionsAr: [
          "أقصى موثوقية دائما صح",
          "كلفة لا تهم ناشئا",
          "تعقيد علامة جودة",
          "مقايضة غير متناسبة مع مرحلة وكلفة توقف؛ بساطة منطقتين ونسخ مجرب أنسب",
        ],
        optionsEn: [
          "Maximum reliability always right",
          "Cost never matters to a startup",
          "Complexity is a quality sign",
          "Disproportionate trade-off for stage/downtime cost; two-AZ simplicity and tested backup fit better",
        ],
        answer: 3,
        explanationAr: "توازن ركائز بسياق منتج لا تعظيم أعمى.",
        explanationEn:
          "Pillar balance by product context, not blind maximization.",
      },
      {
        questionAr:
          "مراجعة أنتجت مخاطر كثيرة بلا مالكين ومهلات ومتابعة. مصيرها؟",
        questionEn:
          "Review produced many risks without owners, deadlines, follow-up. Their fate?",
        optionsAr: [
          "مخاطر موثقة تبقى حتى حادث؛ خطة بمالك وقياس إغلاق ضرورة",
          "تحل تلقائيا بتوثيقها",
          "تختفي باجتماع تال",
          "تصبح ميزات",
        ],
        optionsEn: [
          "Documented risks remain until incident; owned plan with closure measurement is essential",
          "Auto-solve by documenting",
          "Vanish by next meeting",
          "Become features",
        ],
        answer: 0,
        explanationAr: "قيمة مراجعة في معالجة مقاسة لا قائمة مخاطر.",
        explanationEn: "Review value is measured remediation, not a risk list.",
      },
      {
        questionAr:
          "نظام بلا خوادم يحتاج أسئلة تزامن وبداية باردة وحدود حدثية أعمق. أداة إطار؟",
        questionEn:
          "Serverless system needs deeper concurrency, cold-start, event-limit questions. Framework tool?",
        optionsAr: [
          "تجاهل ركائز عامة",
          "عدسة بلا خوادم تخصصية فوق ركائز عامة",
          "مراجعة كلفة فقط",
          "لا مراجعة",
        ],
        optionsEn: [
          "Ignore general pillars",
          "Serverless specialized lens atop general pillars",
          "Cost-only review",
          "No review",
        ],
        answer: 1,
        explanationAr: "عدسة تضيف مخاطر مجال لمراجعة شاملة.",
        explanationEn: "A lens adds domain risks to comprehensive review.",
      },
    ],
  },
  {
    slug: "aws-capstone-production-web-app",
    titleAr:
      "مشروع ختامي: تطبيق ويب إنتاجي كامل على AWS بروبريك 100 (Capstone: Production Web App on AWS)",
    titleEn:
      "Capstone: a complete production web application on AWS (100-point rubric)",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: تطبيق ويب إنتاجي بمعمارية موثقة — حافة CloudFront وWAF، وموازن وأسطول حاويات أو بلا خوادم عبر منطقتين، وقاعدة Aurora أو DynamoDB، وتخزين S3 خاص، وهويات أقل صلاحية وأسرار مدورة وتشفير KMS، وبنية ككود وخط نشر كناري، ومراقبة وتدقيق ونسخ مجرب وكلفة موسومة — يقيم بروبريك 100 نقطة وتمرين فشل واسترداد.",
    summaryEn:
      "A capstone integrating the whole course: a production web app with documented architecture—CloudFront/WAF edge, balancer and container or serverless fleet across two AZs, Aurora or DynamoDB, private S3, least-privilege identities, rotating secrets, KMS encryption, infrastructure as code, canary pipeline, monitoring/audit, tested backup, and tagged cost—assessed by a 100-point rubric and a failure/recovery drill.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
    prerequisitesAr: [
      "إتمام دروس كورس AWS الثلاثة والعشرين السابقة.",
      "مشروع تطبيق ويب أو فكرة منتج بسيطة ببيانات ومستخدمين.",
    ],
    prerequisitesEn: [
      "Completed the previous 23 AWS lessons.",
      "A web app project or simple product idea with data and users.",
    ],
    objectivesAr: [
      "تصميم معمارية إنتاجية موثقة بمبررات مقايضة ركائز.",
      "بناء تطبيق عبر منطقتين بحافة وقاعدة وتخزين خاص آمن.",
      "نشر ببنية ككود وخط كناري وتراجع مجرب.",
      "إثبات مراقبة وتدقيق ونسخ واسترداد بتمرين فشل مقاس.",
      "تقديم كلفة موسومة واقتصاديات وحدة وخطة تحسين ركائز.",
    ],
    objectivesEn: [
      "Design documented production architecture with pillar trade-off justifications.",
      "Build an app across two AZs with edge, database, secure private storage.",
      "Deploy with IaC, canary pipeline, and tested rollback.",
      "Prove monitoring, audit, backup, recovery with a measured failure drill.",
      "Present tagged cost, unit economics, and pillar improvement plan.",
    ],
    explanationAr: [
      "مشروع ختامي ليس تجميع خدمات بل نظام متماسك بقرارات مبررة: مستخدم يصل CloudFront وWAF وشهادة ACM، لموازن ALB، لأسطول ECS Fargate أو Lambda عبر منطقتي توافر، لقاعدة Aurora Multi-AZ أو DynamoDB بأنماط وصول، وملفات S3 خاصة بروابط موقعة. كل طبقة تعرف من تقبل منه وبأي هوية وصلاحية.",
      "أمن وعمليات مدمجان لا ملحقان: حسابات أو بيئات منفصلة وحواجز SCP وميزانية، هويات أقل صلاحية واتحاد OIDC لنشر، أسرار مدورة وتشفير KMS، CloudTrail وGuardDuty وSecurity Hub، إنذارات أثر مستخدم وسجلات منظمة وتتبع، ونسخ قبو معزول مجرب استرداد. نظام لا يراقب ولا يسترد لا يسمى إنتاجيا مهما عمل اليوم.",
      "بنية ككود قالب واحد بمعلمات بيئة يبني كل شيء قابل تكرار، وخط CI باختبارات وفحوص وخط CD بكناري وتراجع تلقائي بإنذار، وعلم ميزة لخطر عال. تمرين فشل يقتل مهمة أو منطقة توافر ويثبت استمرار أساسي، وتمرين استرداد يستعيد بيانات بزمن مقاس ضد RTO/RPO معلن. أدلة قياس لا ادعاءات عرض.",
      "تقييم بروبريك 100: معمارية وتوافر 25، أمن وهوية وتشفير 20، موثوقية ونسخ واسترداد مجرب 20، عمليات ومراقبة ونشر آمن 15، كلفة ووسوم واقتصاديات وحدة 10، توثيق وعرض ودروس مستفادة 10. درجة ناجحة تعني نظاما يفهمه غير بانيه من وثائق، وينجو فشلا متوقعا، ويعرف كلفته لكل مستخدم.",
    ],
    explanationEn: [
      "The capstone is not a service pile but a coherent system with justified decisions: user reaches CloudFront/WAF with ACM certificate, to ALB, to ECS Fargate or Lambda fleet across two AZs, to Aurora Multi-AZ or DynamoDB by access patterns, and private S3 files via presigned URLs. Each layer knows whom it accepts from, with what identity and permission.",
      "Security and operations are built in, not appended: separate accounts/environments with SCP and budget guardrails, least-privilege identities and OIDC deployment federation, rotating secrets and KMS encryption, CloudTrail/GuardDuty/Security Hub, user-impact alarms, structured logs and tracing, and isolated-vault tested-restore backup. A system neither monitored nor recoverable is not production however well it works today.",
      "Infrastructure as code, one template with environment parameters building everything repeatably; CI pipeline with tests/scans and CD canary with alarm auto-rollback; feature flag for high risk. A failure drill kills a task or AZ proving core continuity; a recovery drill restores data in measured time against declared RTO/RPO. Measurement evidence, not presentation claims.",
      "Assessment by 100-point rubric: architecture/availability 25, security/identity/encryption 20, reliability/backup/tested recovery 20, operations/monitoring/safe deployment 15, cost/tags/unit economics 10, documentation/presentation/lessons learned 10. A passing grade means a system understandable by non-builders from documents, surviving expected failure, knowing its cost per user.",
    ],
    sections: [
      {
        title: {
          ar: "معمارية مرجعية للمشروع (Reference Architecture)",
          en: "Capstone reference architecture",
        },
        paragraphs: {
          ar: [
            "حافة CloudFront وWAF وRoute 53 وشهادة ACM، موازن ALB عام، تطبيق خاص ECS Fargate أو Lambda عبر منطقتين، قاعدة معزولة Aurora أو DynamoDB، S3 خاص OAC وروابط موقعة، كاش Redis عند حاجة مقاسة، ونقاط نهاية لخدمات AWS. رسم معمارية بتدفق طلب وهويات وحدود شبكة وثيقة تسليم أولى.",
            "كل خدمة في رسم بمبرر ركيزة وبديل رفضته وسبب؛ تجميع بلا مبرر حشو معماري.",
          ],
          en: [
            "Edge CloudFront/WAF/Route 53/ACM certificate, public ALB, private ECS Fargate or Lambda app across two AZs, isolated Aurora or DynamoDB database, private S3 with OAC and presigned URLs, Redis cache when measured need exists, and VPC endpoints to AWS services. An architecture diagram with request flow, identities, and network boundaries is the first deliverable.",
            "Every service in the diagram has a pillar justification and a rejected alternative with reason; unjustified collection is architectural stuffing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nRoute53 -> CloudFront+WAF+ACM -> ALB (public subnets, 2 AZ)\n-> ECS Fargate / Lambda (private, 2 AZ) -> Aurora Multi-AZ / DynamoDB\nS3 private OAC + presigned uploads; KMS encryption; Secrets Manager rotation\nIaC template + CI/CD canary + CloudWatch/CloudTrail/GuardDuty + isolated backup vault\nEOF",
          explanation: {
            ar: "معمارية مرجعية ختامية بطبقات وهويات وعمليات.",
            en: "Capstone reference architecture with tiers, identities, operations.",
          },
          expectedOutput: "Architecture documented",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رسم ومبررات قبل بناء",
            en: "Tip: diagram and justifications before building",
          },
          body: {
            ar: "معمارية ترسم وتراجع رخيصا؛ إعادة بناء بعد تنفيذ غالية.",
            en: "Architecture drawn and reviewed is cheap; rebuilding after implementation is expensive.",
          },
        },
        table: {
          title: {
            ar: "روبريك تقييم مشروع ختامي 100 نقطة (Capstone Rubric)",
            en: "Capstone assessment rubric: 100 points",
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
                "معمارية وتوافر 25",
                "منطقتان وموازن وتوسع وتدهور رشيق بتمرين",
                "رسم بلا تمرين فشل نصف درجة",
              ],
              cellsEn: [
                "Architecture/availability 25",
                "Two AZs, balancer, scaling, graceful degradation by drill",
                "Diagram without failure drill is half credit",
              ],
            },
            {
              cellsAr: [
                "أمن وهوية وتشفير 20",
                "أقل صلاحية وأسرار مدورة وكشف وتدقيق",
                "صلاحية مدير واسعة صفر أمن",
              ],
              cellsEn: [
                "Security/identity/encryption 20",
                "Least privilege, rotating secrets, detection, audit",
                "Broad admin rights mean zero security",
              ],
            },
            {
              cellsAr: [
                "موثوقية ونسخ واسترداد 20",
                "قبو معزول واسترداد مجرب ضد RTO/RPO",
                "نسخ غير مجرب لا يتجاوز ربع درجة",
              ],
              cellsEn: [
                "Reliability/backup/recovery 20",
                "Isolated vault, tested restore vs RTO/RPO",
                "Untested backup earns at most quarter credit",
              ],
            },
            {
              cellsAr: [
                "عمليات ونشر وكلفة وتوثيق 35",
                "كناري وتراجع وإنذار ووسوم وكلفة وحدة وعرض حي",
                "نشر يدوي بلا مراقبة يخسر معظمها",
              ],
              cellsEn: [
                "Operations/deployment/cost/docs 35",
                "Canary, rollback, alarms, tags, unit cost, live demo",
                "Manual deploy without monitoring loses most",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "روبريك 100 نقطة بمعايير أدلة (100-Point Rubric)",
          en: "100-point rubric with evidence criteria",
        },
        paragraphs: {
          ar: [
            "معمارية وتوافر 25: منطقتان وموازن وتوسع وتدهور رشيق مثبت بتمرين. أمن 20: أقل صلاحية وتشفير وأسرار مدورة وكشف وتدقيق. موثوقية ونسخ 20: قبو معزول واسترداد مجرب بزمن ضد RTO/RPO. عمليات ونشر 15: بنية ككود وكناري وتراجع وإنذار أثر. كلفة 10: وسوم وميزانية وكلفة وحدة. توثيق 10: رسم وقرارات ودروس وعرض حي.",
            "نقطة بلا دليل قياس أو تمرين أو سجل لا تمنح؛ روبريك أدلة لا انطباعات.",
          ],
          en: [
            "Architecture/availability 25: two AZs, balancer, scaling, graceful degradation proven by drill. Security 20: least privilege, encryption, rotating secrets, detection, audit. Reliability/backup 20: isolated vault, tested restore timed against RTO/RPO. Operations/deployment 15: IaC, canary, rollback, impact alarms. Cost 10: tags, budget, unit cost. Documentation 10: diagram, decisions, lessons, live demo.",
            "A point without measurement, drill, or log evidence is not awarded; the rubric grades evidence, not impressions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nArchitecture/Availability 25 | Security 20 | Reliability/Backup 20\nOperations/Deployment 15 | Cost 10 | Documentation/Demo 10 | Total 100\nPass: >=70 with no zero in Security or Reliability; evidence required per point\nEOF",
          explanation: {
            ar: "روبريك ختامي بمئة نقطة وشرط نجاح بلا صفر أمن أو موثوقية.",
            en: "Capstone rubric of 100 points, pass with no zero in security/reliability.",
          },
          expectedOutput: "Rubric total 100",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عرض يعمل اليوم ليس إنتاجا",
            en: "Warning: a demo working today is not production",
          },
          body: {
            ar: "بلا مراقبة واسترداد مجرب وأمن مضيق هو نموذج عرض هش لا نظام إنتاجي.",
            en: "Without monitoring, tested recovery, and narrow security it is a fragile demo, not a production system.",
          },
        },
      },
      {
        title: {
          ar: "تمرين فشل واسترداد وعرض ختامي (Failure Drill & Final Demo)",
          en: "Failure drill and final demo",
        },
        paragraphs: {
          ar: [
            "عرض ختامي حي: انشر كناريا، اقتل مهمة أو عطل منطقة توافر بتمرين، أظهر إنذارا وسجلا وتتبعا، استرد نسخة لبيئة معزولة بزمن مقاس، واعرض فاتورة موسومة وكلفة لكل طلب وخطة تحسين ركائز. دروس مستفادة صادقة عن قرار خاطئ وتصحيحه علامة مهندس ناضج.",
            "جهز خطة تراجع عرض وبيانات تجريبية آمنة؛ تمرين فشل لا يعرض بيانات عملاء حقيقية.",
          ],
          en: [
            "Live final demo: deploy a canary, kill a task or impair an AZ in a drill, show alarm/log/trace, restore a backup to an isolated environment in measured time, present tagged bill, cost per request, and pillar improvement plan. Honest lessons about a wrong decision and its correction mark a mature engineer.",
            "Prepare demo rollback plan and safe test data; a failure drill never exposes real customer data.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nDemo: canary deploy -> kill task/AZ drill -> alarm+trace -> restore drill timed\nShow: tagged cost + unit economics, Well-Architected risks + improvement plan\nLessons: one wrong decision, evidence, correction\nEOF",
          explanation: {
            ar: "عرض ختامي بتمرين فشل واسترداد وكلفة ودروس.",
            en: "Final demo with failure drill, recovery, cost, lessons.",
          },
          expectedOutput: "Capstone demo ready",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: شهادة إتمام مسار لا بديل خبرة",
            en: "Note: track completion certificate is not experience substitute",
          },
          body: {
            ar: "مشروع موثق مجرب بداية معرض أعمال ومهنة سحابية، يبنى عليه بممارسة وشهادات تخصصية لاحقة.",
            en: "A documented tested project is a portfolio and cloud-career start, built on with practice and later specialty certifications.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع خدمات بلا مبرر مقايضة",
          en: "Mistake: collecting services without trade-off justification",
        },
        body: {
          ar: "حشو معماري يعقد ويكلف بلا قيمة؛ كل خدمة بمبرر ركيزة وبديل مرفوض.",
          en: "Architectural stuffing complicates and costs without value; every service needs pillar justification and rejected alternative.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض يعمل بلا مراقبة واسترداد مجرب",
          en: "Mistake: working demo without monitoring/tested recovery",
        },
        body: {
          ar: "نموذج هش يسقط أول فشل حقيقي؛ إنذار واسترداد مقاس شرط إنتاج.",
          en: "Fragile demo falls at first real failure; alarms and measured recovery are production conditions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمن وكلفة ملحقان بعد بناء",
          en: "Mistake: security and cost appended after building",
        },
        body: {
          ar: "إعادة تصميم غالية وثغرات موروثة؛ هوية وتشفير ووسوم من أول قالب.",
          en: "Expensive redesign and inherited holes; identity, encryption, tags from the first template.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابن مشروعك الختامي (Exercise: build your capstone)",
          en: "Exercise: build your capstone",
        },
        prompt: {
          ar: "اختر منتجا بسيطا بمستخدمين وبيانات وملفات، وابنه بمعمارية مرجعية وبنية ككود وخط نشر ومراقبة ونسخ، موثقا كل قرار مقايضة.",
          en: "Choose a simple product with users, data, and files; build it with reference architecture, IaC, pipeline, monitoring, backup, documenting every trade-off decision.",
        },
        requirements: {
          ar: [
            "رسم معمارية بمبررات وبدائل مرفوضة.",
            "نشر آلي كناري وتراجع مجرب.",
          ],
          en: [
            "Architecture diagram with justifications and rejected alternatives.",
            "Automated canary deployment and tested rollback.",
          ],
        },
        hint: {
          ar: "ابدأ رسما وروبريكا واجعلهما قائمة بناء لا تقييم مفاجئ أخير.",
          en: "Start with diagram and rubric; make them the build checklist, not a final surprise assessment.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nProduct: store/booking/learning app with users, orders/records, file uploads\nBuild: edge+ALB+app 2AZ+DB+S3 private, IaC, CI/CD canary, alarms, isolated backup\nEvidence: drills, logs, tagged cost, rubric self-score with gaps\nEOF",
          explanation: {
            ar: "خطة بناء مشروع ختامي بروبريك قائمة تحقق.",
            en: "Capstone build plan with rubric as checklist.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قيّم مشروعك واعرض دروسا (Exercise: self-assess and present)",
          en: "Exercise: self-assess and present lessons",
        },
        prompt: {
          ar: "قيّم مشروعك بروبريك 100 بأدلة لكل نقطة، وحدد أعلى خطرين وخطة تحسين بمالك ومهلة، واعرض درس قرار خاطئ وتصحيحه.",
          en: "Score your project by the 100 rubric with evidence per point, name top two risks and an owned dated improvement plan, present a wrong-decision lesson and correction.",
        },
        requirements: {
          ar: ["درجة بأدلة لا انطباع.", "خطرا أعلى بخطة ومهلة."],
          en: [
            "Score by evidence, not impression.",
            "Top two risks with plan and deadline.",
          ],
        },
        hint: {
          ar: "صدق تقييم ذاتي بأدلة أقوى من درجة عالية مدعاة.",
          en: "Honest evidence-based self-assessment beats a claimed high score.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nSelf-score: Arch __/25 Sec __/20 Rel __/20 Ops __/15 Cost __/10 Docs __/10\nTop risks: 1) ___ owner/deadline  2) ___ owner/deadline\nLesson: wrong decision -> evidence -> correction -> prevention\nEOF",
          explanation: {
            ar: "تقييم ذاتي بروبريك ومخاطر ودروس مستفادة.",
            en: "Rubric self-assessment with risks and lessons learned.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع إنتاجي نظام متماسك بقرارات مقايضة مبررة.",
      "أمن ومراقبة واسترداد مدمجة من أول قالب لا ملحقة.",
      "تمرين فشل واسترداد مقاس يثبت توافر لا رسم وحده.",
      "روبريك 100 بأدلة: معمارية وأمن وموثوقية وعمليات وكلفة وتوثيق.",
      "كلفة لكل مستخدم وخطة تحسين ركائز ختام مهني.",
    ],
    takeawaysEn: [
      "A production project is a coherent system with justified trade-off decisions.",
      "Security, monitoring, recovery built in from first template, not appended.",
      "Measured failure/recovery drills prove availability, not diagram alone.",
      "100-point evidence rubric: architecture, security, reliability, operations, cost, documentation.",
      "Cost per user and pillar improvement plan are a professional finish.",
    ],
    glossary: [
      {
        term: "معمارية مرجعية (Reference Architecture)",
        definition: {
          ar: "تصميم مثبت نمط لطبقات نظام وهوياته وتدفقاته.",
          en: "Proven pattern design for system tiers, identities, and flows.",
        },
      },
      {
        term: "روبريك تقييم (Rubric)",
        definition: {
          ar: "معايير درجات موزعة بأدلة مطلوبة لكل بند تقييم.",
          en: "Distributed scoring criteria with required evidence per item.",
        },
      },
      {
        term: "تمرين فشل (Failure Drill)",
        definition: {
          ar: "حقن عطل مضبوط لاختبار استمرار أساسي واستجابة مراقبة.",
          en: "Controlled fault injection testing core continuity and monitoring response.",
        },
      },
      {
        term: "اقتصاديات وحدة (Unit Economics)",
        definition: {
          ar: "كلفة لكل طلب أو مستخدم تقارن بقيمة منتج ونموه.",
          en: "Cost per request/user compared to product value and growth.",
        },
      },
      {
        term: "خطة تحسين (Improvement Plan)",
        definition: {
          ar: "مخاطر مرتبة بمهام ومالكين ومهلات وقياس إغلاق.",
          en: "Prioritized risks as tasks with owners, deadlines, closure measurement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone evidence checklist\naws cloudwatch describe-alarms --state-value ALARM\naws backup list-backup-vaults\naws ce get-cost-and-usage --time-period Start=2026-12-01,End=2026-12-28 --granularity MONTHLY --metrics UnblendedCost",
    quiz: [
      {
        questionAr:
          "مشروع يعمل بعرض حي لكن بلا إنذارات ونسخ مجرب وصلاحيات مدير واسعة. تقييم روبريك؟",
        questionEn:
          "Project works in live demo but has no alarms, untested backup, broad admin rights. Rubric verdict?",
        optionsAr: [
          "إنتاج كامل لأنه يعمل",
          "درجة كاملة بلا أدلة",
          "أمن ممتاز بصلاحية واسعة",
          "نموذج هش يخسر أمنا وموثوقية وعمليات رغم عمله اليوم",
        ],
        optionsEn: [
          "Full production because it works",
          "Full score without evidence",
          "Excellent security with broad rights",
          "Fragile demo losing security, reliability, operations despite working today",
        ],
        answer: 3,
        explanationAr: "إنتاج مراقبة واسترداد وأمن مضيق لا مجرد عمل لحظي.",
        explanationEn:
          "Production is monitoring, recovery, narrow security—not momentary working.",
      },
      {
        questionAr:
          "روبريك يمنح معمارية 25 وأمنا 20 وموثوقية 20 وعمليات 15 وكلفة 10 وتوثيقا 10. مجموع وشرط نجاح مقترح؟",
        questionEn:
          "Rubric gives architecture 25, security 20, reliability 20, operations 15, cost 10, documentation 10. Total and proposed pass condition?",
        optionsAr: [
          "100 نقطة ونجاح بلا صفر أمن أو موثوقية وبأدلة لكل نقطة",
          "90 نقطة بلا شروط",
          "100 نقطة بانطباع عرض فقط",
          "50 نقطة أمن وحده",
        ],
        optionsEn: [
          "100 points, pass with no zero in security/reliability and evidence per point",
          "90 points, no conditions",
          "100 points by demo impression only",
          "50 points security alone",
        ],
        answer: 0,
        explanationAr: "مجموع موزع مئة وأدلة وحد أدنى أمن وموثوقية.",
        explanationEn:
          "Distributed total of one hundred, evidence, and security/reliability minimum.",
      },
      {
        questionAr:
          "تمرين قتل مهمة تطبيق فاستمر شراء وتدهورت توصيات فقط. ما أثبته؟",
        questionEn:
          "Drill killed an app task; purchase continued, only recommendations degraded. What was proven?",
        optionsAr: [
          "لا حاجة نسخ احتياطي",
          "توافر أسطول وتدهور رشيق يعزل فشل ثانوي عن أساسي",
          "كلفة صفر",
          "أمن كامل تلقائيا",
        ],
        optionsEn: [
          "No backup needed",
          "Fleet availability and graceful degradation isolating secondary failure from core",
          "Zero cost",
          "Automatic complete security",
        ],
        answer: 1,
        explanationAr: "استمرار أساسي عند فشل مكون دليل موثوقية عملي.",
        explanationEn:
          "Core continuity under component failure is practical reliability evidence.",
      },
      {
        questionAr:
          "خدمة في معمارية بلا مبرر ركيزة وبديل مرفوض وكلفة معروفة. حكم مراجعة؟",
        questionEn:
          "A service in the architecture has no pillar justification, rejected alternative, or known cost. Review verdict?",
        optionsAr: [
          "ميزة لأن خدمات أكثر أفضل",
          "أمن إضافي تلقائيا",
          "حشو معماري يحتاج مبررا أو حذفا قبل اعتماد تصميم",
          "لا يهم ما دام يعمل",
        ],
        optionsEn: [
          "Advantage because more services are better",
          "Automatic extra security",
          "Architectural stuffing needing justification or removal before design approval",
          "Irrelevant as long as it works",
        ],
        answer: 2,
        explanationAr: "كل مكون بكلفة وتعقيد يجب أن يكسب مكانه بمبرر.",
        explanationEn:
          "Every component with cost/complexity must earn its place by justification.",
      },
    ],
  },
];
