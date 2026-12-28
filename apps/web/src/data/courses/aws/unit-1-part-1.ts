import type { CourseLesson } from "@/data/course-types";

export const awsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "aws-cloud-model-global-infrastructure",
    titleAr:
      "ما AWS؟ نموذج السحابة والمسؤولية المشتركة والبنية العالمية (AWS Cloud Model & Global Infrastructure)",
    titleEn:
      "What is AWS? Cloud model, shared responsibility, and global infrastructure",
    summaryAr:
      "مدخل كورس AWS: الحوسبة السحابية (Cloud Computing) استئجار قدرات حوسبة وتخزين وشبكات عند الطلب بدل شراء عتاد، وAWS أكبر منصاتها. ستفهم نماذج الخدمة IaaS وPaaS وSaaS، ونموذج المسؤولية المشتركة (Shared Responsibility Model)، والبنية العالمية: مناطق (Regions) ومناطق توافر (Availability Zones) ومواقع طرفية (Edge Locations)، وكيف تختار منطقة بوعي قانوني وتقني ومالي.",
    summaryEn:
      "Course entry: cloud computing rents compute, storage, and networking on demand instead of buying hardware, and AWS is its largest platform. You will understand IaaS, PaaS, and SaaS, the Shared Responsibility Model, and global infrastructure: Regions, Availability Zones, and Edge Locations, and how to choose a Region with legal, technical, and cost awareness.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html",
    prerequisitesAr: [
      "أساسيات حاسوب وشبكات: ما الخادم (Server) وعنوان IP وزمن الاستجابة (Latency).",
      "لا حساب AWS مطلوبا في هذا الدرس؛ المفاهيم أولا ثم التطبيق.",
    ],
    prerequisitesEn: [
      "Computer and networking basics: server, IP address, and latency.",
      "No AWS account needed in this lesson; concepts first, then practice.",
    ],
    objectivesAr: [
      "شرح الحوسبة السحابية ومزاياها: مرونة (Elasticity) ودفع عند الاستخدام (Pay-as-you-go).",
      "التمييز بين IaaS وPaaS وSaaS وحدود مسؤوليتك في كل نموذج.",
      "تطبيق نموذج المسؤولية المشتركة على سيناريوهات أمن حقيقية.",
      "وصف Regions وAvailability Zones وEdge Locations وعلاقتها بالتوافر.",
      "اختيار منطقة بمعايير: قرب المستخدم، إقامة البيانات (Data Residency)، الخدمات، السعر.",
    ],
    objectivesEn: [
      "Explain cloud computing and its benefits: elasticity and pay-as-you-go.",
      "Distinguish IaaS, PaaS, and SaaS and your responsibility boundary in each.",
      "Apply the Shared Responsibility Model to real security scenarios.",
      "Describe Regions, Availability Zones, and Edge Locations and their availability role.",
      "Choose a Region by user proximity, data residency, services, and price.",
    ],
    explanationAr: [
      "الحوسبة السحابية (Cloud Computing) تقديم موارد تقنية عبر الإنترنت عند الطلب مع دفع بحسب الاستهلاك: خادم لساعة، تخزين بالغيغابايت، قاعدة بيانات مُدارة. بدل شراء عتاد يستهلك رأس مال ويشيخ، تستأجر قدرة تتوسع مع ذروة الحمل وتنكمش في الهدوء، فتحول النفقات الرأسمالية (CapEx) إلى تشغيلية (OpEx) وتجرب أفكارا في دقائق لا أشهر.",
      "نماذج الخدمة طيف مسؤولية: في البنية كخدمة (IaaS) مثل EC2 تدير نظام التشغيل والتطبيق، وفي المنصة كخدمة (PaaS) مثل Elastic Beanstalk تدير الشيفرة فقط تقريبا، وفي البرمجيات كخدمة (SaaS) مثل بريد سحابي تستخدم المنتج جاهزا. كلما صعدت الطيف قل تحكمك وقل عبء تشغيلك معا.",
      "نموذج المسؤولية المشتركة (Shared Responsibility Model) خط فاصل: AWS مسؤولة عن أمن السحابة نفسها — العتاد ومراكز البيانات والبنية الافتراضية — وأنت مسؤول عن الأمن داخل السحابة: بياناتك وهوياتك وتهيئاتك وتشفيرك. تسريب بيانات بسبب حاوية تخزين مفتوحة للعامة خطؤك لا خطأ AWS، وفهم هذا الخط أساس كل قرار أمني لاحق.",
      "البنية العالمية ثلاث طبقات: منطقة (Region) جغرافية مستقلة مثل eu-west-1 في أيرلندا، داخلها مناطق توافر (Availability Zones) وهي مراكز بيانات منفصلة كهربائيا وشبكيا بزمن استجابة منخفض بينها، ومواقع طرفية (Edge Locations) قريبة من المستخدمين لتوزيع المحتوى عبر CloudFront. نشر تطبيقك عبر منطقتي توافر على الأقل هو أول خطوة توافر عال (High Availability).",
    ],
    explanationEn: [
      "Cloud computing delivers IT resources over the internet on demand with pay-as-you-go pricing: a server for an hour, storage by the gigabyte, a managed database. Instead of buying aging capital hardware, you rent capacity that expands with peak load and shrinks in quiet times, turning CapEx into OpEx and testing ideas in minutes, not months.",
      "Service models form a responsibility spectrum: in IaaS such as EC2 you manage the OS and application; in PaaS such as Elastic Beanstalk you mostly manage code; in SaaS such as cloud email you use a finished product. Higher on the spectrum means less control and less operational burden together.",
      "The Shared Responsibility Model draws a line: AWS secures the cloud itself—hardware, data centers, virtualization—while you secure what is in the cloud: your data, identities, configurations, and encryption. A leak from a publicly open storage bucket is your fault, not AWS's, and this line underlies every later security decision.",
      "Global infrastructure has three layers: a Region is an independent geography such as eu-west-1 in Ireland; inside it, Availability Zones are electrically and network-isolated data centers with low latency between them; Edge Locations sit near users for CloudFront content delivery. Deploying across at least two AZs is the first high-availability step.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار المنطقة قرار هندسي وقانوني (Choosing a Region)",
          en: "Choosing a Region: an engineering and legal decision",
        },
        paragraphs: {
          ar: [
            "اختيار المنطقة ليس ذوقا: قربها من مستخدميك يحدد زمن الاستجابة (Latency)، وقوانين إقامة البيانات (Data Residency) قد تفرض بقاء بيانات المواطنين داخل حدود معينة، وبعض الخدمات تصل مناطق قبل أخرى، والأسعار تختلف بين المناطق لنفس المورد. تطبيق عربي جمهوره في مصر والخليج يوازن بين منطقة قريبة كالبحرين أو الإمارات وتوافر الخدمات وسعرها.",
            "عمليا: وثّق سبب اختيارك، واجعل المنطقة متغير تهيئة لا قيمة مدفونة في الشيفرة، لأن نقل نظام كامل بين منطقتين لاحقا مشروع بحد ذاته. وخدمات عالمية مثل IAM وRoute 53 لا ترتبط بمنطقة واحدة.",
          ],
          en: [
            "Region choice is not taste: proximity to users sets latency, data residency laws may require citizen data to stay within borders, some services reach Regions before others, and prices differ by Region for the same resource. An Arabic app serving Egypt and the Gulf balances a nearby Region such as Bahrain or UAE against service availability and price.",
            "In practice: document your reasoning and make Region a configuration variable, not a value buried in code, because moving a whole system between Regions later is a project itself. Global services such as IAM and Route 53 are not tied to one Region.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws ec2 describe-regions --query "Regions[].RegionName" --output table\naws ec2 describe-availability-zones --region eu-west-1 \\\n  --query "AvailabilityZones[].ZoneName" --output text',
          explanation: {
            ar: "سرد المناطق ومناطق التوافر المتاحة لحسابك من واجهة سطر الأوامر (AWS CLI).",
            en: "List Regions and AZs available to your account from the AWS CLI.",
          },
          expectedOutput: "eu-west-1a  eu-west-1b  eu-west-1c",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء AZ تختلف بين الحسابات",
            en: "Note: AZ names differ per account",
          },
          body: {
            ar: "اسم eu-west-1a في حسابك قد يقابل مركز بيانات مختلفا عن حساب آخر؛ AWS تخلط التسمية لتوزيع الحمل، فلا تبن افتراضات على الحرف.",
            en: "eu-west-1a in your account may map to a different data center than in another account; AWS shuffles naming to spread load, so never assume the letter.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي نموذج خدمة وأي طبقة بنية؟ (Decision Guide)",
            en: "Decision: which service model and infrastructure layer?",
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
                "IaaS مثل EC2",
                "تحكم كامل بنظام التشغيل وبرمجيات خاصة",
                "عبء تحديث وتحصين عليك",
              ],
              cellsEn: [
                "IaaS such as EC2",
                "Full OS control, custom software",
                "Patching and hardening are yours",
              ],
            },
            {
              cellsAr: [
                "PaaS مثل Elastic Beanstalk",
                "نشر شيفرة بسرعة بلا إدارة خوادم",
                "تحكم أقل وتخصيص محدود",
              ],
              cellsEn: [
                "PaaS such as Elastic Beanstalk",
                "Deploy code fast, no server management",
                "Less control, limited customization",
              ],
            },
            {
              cellsAr: [
                "SaaS جاهز",
                "وظيفة قياسية كالبريد والمحادثة",
                "بياناتك لدى مزود ومرونة أقل",
              ],
              cellsEn: [
                "Ready SaaS",
                "Standard function like email/chat",
                "Your data with a provider, less flexibility",
              ],
            },
            {
              cellsAr: [
                "منطقتا توافر على الأقل",
                "أي تطبيق إنتاجي يهمه التوافر",
                "كلفة موارد مضاعفة جزئيا",
              ],
              cellsEn: [
                "At least two AZs",
                "Any production app caring about availability",
                "Partially duplicated resource cost",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "المرونة والتوسع: لماذا السحابة أصلا؟ (Elasticity)",
          en: "Elasticity and scaling: why cloud at all?",
        },
        paragraphs: {
          ar: [
            "المرونة (Elasticity) مطابقة الموارد للطلب لحظيا: متجر إلكتروني يحتاج عشرة أضعاف القدرة يوم التخفيضات وجزءا منها فجرا. في مركز بيانات تقليدي تشتري لذروة العام فيبقى العتاد خاملا معظم الوقت، أو تشتري للمتوسط فتنهار في الذروة. السحابة تكسر هذه المقايضة بالتوسع التلقائي (Auto Scaling) الذي ستدرسه في درس التوازن والتوسع.",
            "لكن المرونة ليست مجانية ولا تلقائية سحريا: تطبيق بحالة محلية على قرص خادم واحد لا يتوسع أفقيا، وقاعدة بيانات بلا تجميع اتصالات تختنق. معمارية سحابية جيدة تصمم عديمة الحالة (Stateless) قدر الإمكان.",
          ],
          en: [
            "Elasticity matches resources to demand moment by moment: an online store needs ten times the capacity on sale day and a fraction at dawn. In a traditional data center you buy for the yearly peak and hardware idles most of the time, or buy for the average and crash at peak. Cloud breaks this trade-off with Auto Scaling, studied later in this unit.",
            "But elasticity is neither free nor magical: an app with local state on one server disk cannot scale horizontally, and a database without connection pooling chokes. Good cloud architecture is designed stateless wherever possible.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# ما مناطق التوافر في منطقتي الافتراضية؟\naws configure get region\naws ec2 describe-availability-zones \\\n  --query "length(AvailabilityZones)"',
          explanation: {
            ar: "فحص المنطقة الافتراضية وعدد مناطق توافرها قبل أي نشر.",
            en: "Check the default Region and its AZ count before any deployment.",
          },
          expectedOutput: "3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمم لفشل منطقة توافر",
            en: "Tip: design for an AZ failure",
          },
          body: {
            ar: "اسأل دائما: لو اختفت منطقة توافر كاملة الآن، هل يستمر تطبيقي؟ إن كان الجواب لا، فمعماريتك لم تبدأ بعد.",
            en: "Always ask: if a whole AZ vanished now, would my app survive? If not, your architecture has not started yet.",
          },
        },
      },
      {
        title: {
          ar: "المسؤولية المشتركة بسيناريوهات (Shared Responsibility Scenarios)",
          en: "Shared responsibility through scenarios",
        },
        paragraphs: {
          ar: [
            "طبق الخط الفاصل: قرص معطوب في مركز بيانات AWS مسؤوليتها، وكلمة مرور ضعيفة لحسابك مسؤوليتك، وتحديث نظام تشغيل خادم EC2 مسؤوليتك لأنه IaaS، بينما تحديث محرك قاعدة RDS المُدارة تتقاسمانه بجدولة تختارها. كل خدمة تنقل الخط قليلا، وقراءة وثائق الخدمة تعني معرفة أين يقف الخط فيها.",
            "أخطر سوء فهم: «نقلنا للسحابة فأصبحنا آمنين». السحابة تنقل مسؤوليات ولا تلغيها؛ أغلب اختراقات السحابة تهيئات خاطئة من العميل: تخزين عام، صلاحيات مفرطة، مفاتيح مسربة في مستودع شيفرة.",
          ],
          en: [
            "Apply the line: a failed disk in an AWS data center is AWS's responsibility; a weak password on your account is yours; patching an EC2 operating system is yours because it is IaaS, while RDS engine patching is shared on a schedule you choose. Every service moves the line a little, and reading its docs means knowing where the line sits.",
            "The most dangerous misunderstanding: we moved to cloud so we are secure. Cloud moves responsibilities, it does not erase them; most cloud breaches are customer misconfigurations: public storage, excessive permissions, keys leaked in a code repository.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "scenario": "S3 bucket left public",\n  "responsible": "customer",\n  "scenario2": "data center power failure",\n  "responsible2": "aws"\n}',
          explanation: {
            ar: "تصنيف سيناريوهين على خط المسؤولية المشتركة.",
            en: "Classifying two scenarios on the shared-responsibility line.",
          },
          expectedOutput: "customer / aws",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: التهيئة مسؤوليتك الأولى",
            en: "Security: configuration is your first duty",
          },
          body: {
            ar: "راجع كل مورد تنشئه بسؤال: من يراه ومن يصله؟ الافتراضي الآمن عادة مغلق، والفتح قرار واع موثق.",
            en: "Review every resource you create: who can see and reach it? The safe default is closed; opening is a conscious, documented decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: السحابة آمنة تلقائيا",
          en: "Mistake: cloud is automatically secure",
        },
        body: {
          ar: "AWS تحمي البنية، وتهيئاتك وهوياتك وبياناتك مسؤوليتك؛ حاوية عامة واحدة تكفي لتسريب.",
          en: "AWS protects infrastructure; your configurations, identities, and data are yours—one public bucket is enough to leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خادم واحد في منطقة توافر واحدة للإنتاج",
          en: "Mistake: one server in one AZ for production",
        },
        body: {
          ar: "عطل منطقة توافر أو صيانة يسقط تطبيقك كله؛ وزع على منطقتين على الأقل من اليوم الأول.",
          en: "An AZ outage or maintenance drops your whole app; spread across at least two AZs from day one.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار منطقة بعيدة لأنها الأشهر",
          en: "Mistake: choosing a far Region because it is famous",
        },
        body: {
          ar: "زمن استجابة أعلى وربما مخالفة إقامة بيانات؛ اختر بمعايير مستخدميك وقوانينهم وميزانيتك.",
          en: "Higher latency and possibly data-residency violations; choose by your users, their laws, and your budget.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة مسؤولية لمتجر إلكتروني (Exercise: responsibility map)",
          en: "Exercise: responsibility map for an online store",
        },
        prompt: {
          ar: "متجر على EC2 وقاعدة RDS وملفات S3: صنف ثماني مهام أمنية بين AWS والعميل ومشتركة مع تعليل.",
          en: "A store on EC2, RDS, and S3: classify eight security tasks as AWS, customer, or shared, with reasons.",
        },
        requirements: {
          ar: ["ثماني مهام على الأقل مصنفة.", "تعليل بسطر لكل مهمة."],
          en: [
            "At least eight classified tasks.",
            "One-line justification each.",
          ],
        },
        hint: {
          ar: "اسأل عن كل مهمة: هل هي أمن السحابة نفسها أم الأمن داخلها؟",
          en: "For each task ask: security of the cloud, or in the cloud?",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nAWS:      data-center power, hypervisor patching, disk disposal\nCustomer: IAM passwords/MFA, S3 bucket policies, EC2 OS patching\nShared:   RDS engine patching window, encryption key choices\nEOF",
          explanation: {
            ar: "خريطة مسؤولية مختصرة لمتجر نموذجي.",
            en: "A compact responsibility map for a typical store.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر منطقة لثلاثة منتجات (Exercise: choose Regions)",
          en: "Exercise: choose Regions for three products",
        },
        prompt: {
          ar: "تطبيق توصيل في القاهرة، ومنصة بنكية أوروبية، ولعبة عالمية: اختر منطقة لكل منتج وبرر بثلاثة معايير.",
          en: "A Cairo delivery app, a European banking platform, and a global game: pick a Region for each and justify with three criteria.",
        },
        requirements: {
          ar: [
            "ثلاثة منتجات بمناطق مبررة.",
            "ذكر إقامة البيانات وزمن الاستجابة.",
          ],
          en: [
            "Three products with justified Regions.",
            "Mention data residency and latency.",
          ],
        },
        hint: {
          ar: "القرب وحده لا يكفي؛ القانون والخدمات والسعر شركاء القرار.",
          en: "Proximity alone is not enough; law, services, and price share the decision.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nCairo delivery -> nearest Region (latency), check service availability\nEU banking     -> EU Region (data residency/GDPR), multi-AZ\nGlobal game    -> multi-Region + CloudFront edge caching\nEOF",
          explanation: {
            ar: "قرارات منطقة مبررة بمعايير مختلفة لكل منتج.",
            en: "Region decisions justified by different criteria per product.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السحابة استئجار مرن عند الطلب، لا شراء عتاد.",
      "IaaS وPaaS وSaaS طيف تحكم وعبء تشغيل.",
      "AWS تحمي السحابة، وأنت تحمي ما داخلها.",
      "Region تضم AZs مستقلة، وEdge يقرب المحتوى.",
      "منطقتا توافر حد أدنى لأي إنتاج جاد.",
    ],
    takeawaysEn: [
      "Cloud is flexible on-demand rental, not hardware purchase.",
      "IaaS, PaaS, SaaS form a control-versus-burden spectrum.",
      "AWS secures the cloud; you secure what is in it.",
      "A Region holds independent AZs; Edge brings content closer.",
      "Two AZs are the minimum for serious production.",
    ],
    glossary: [
      {
        term: "حوسبة سحابية (Cloud Computing)",
        definition: {
          ar: "تقديم موارد تقنية عند الطلب عبر الإنترنت بدفع عند الاستخدام.",
          en: "Delivering IT resources on demand over the internet, pay-as-you-go.",
        },
      },
      {
        term: "منطقة (Region)",
        definition: {
          ar: "جغرافية مستقلة تضم مراكز بيانات AWS.",
          en: "An independent geography containing AWS data centers.",
        },
      },
      {
        term: "منطقة توافر (Availability Zone)",
        definition: {
          ar: "مركز بيانات أو أكثر معزول كهربائيا وشبكيا داخل منطقة.",
          en: "One or more isolated data centers within a Region.",
        },
      },
      {
        term: "مسؤولية مشتركة (Shared Responsibility)",
        definition: {
          ar: "تقسيم أمن السحابة بين AWS والعميل.",
          en: "Splitting cloud security between AWS and the customer.",
        },
      },
      {
        term: "مرونة (Elasticity)",
        definition: {
          ar: "مطابقة الموارد للطلب توسعا وانكماشا تلقائيا.",
          en: "Matching resources to demand by scaling out and in automatically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: explore global infrastructure\naws ec2 describe-regions --query "Regions[].RegionName" --output table\naws ec2 describe-availability-zones --query "AvailabilityZones[].ZoneName"',
    quiz: [
      {
        questionAr:
          "تسربت بيانات عملاء من حاوية S3 جعلها فريقك عامة بالخطأ. من المسؤول وفق نموذج المسؤولية المشتركة؟",
        questionEn:
          "Customer data leaked from an S3 bucket your team accidentally made public. Who is responsible under shared responsibility?",
        optionsAr: [
          "العميل: تهيئة الوصول داخل السحابة مسؤوليته",
          "AWS لأنها تملك مراكز البيانات",
          "لا أحد، فالسحابة آمنة افتراضيا",
          "مزود الإنترنت",
        ],
        optionsEn: [
          "The customer: access configuration in the cloud is theirs",
          "AWS because it owns the data centers",
          "Nobody, cloud is secure by default",
          "The internet provider",
        ],
        answer: 0,
        explanationAr: "AWS تحمي البنية، وسياسات الوصول لبياناتك مسؤوليتك.",
        explanationEn:
          "AWS protects infrastructure; access policies for your data are yours.",
      },
      {
        questionAr:
          "تطبيق إنتاجي على خادم واحد في منطقة توافر واحدة سقط عند عطلها. الإصلاح المعماري الأول؟",
        questionEn:
          "A production app on one server in one AZ fell when it failed. First architectural fix?",
        optionsAr: [
          "خادم أكبر في نفس المنطقة",
          "توزيع التطبيق على منطقتي توافر على الأقل خلف موازن حمل",
          "نسخة احتياطية أسبوعية فقط",
          "نقل التطبيق لمنطقة أبعد",
        ],
        optionsEn: [
          "A bigger server in the same AZ",
          "Spread the app across at least two AZs behind a load balancer",
          "Only a weekly backup",
          "Move the app to a farther Region",
        ],
        answer: 1,
        explanationAr: "التوافر يبنى بتعدد مناطق التوافر لا بحجم خادم واحد.",
        explanationEn:
          "Availability is built from multiple AZs, not one big server.",
      },
      {
        questionAr:
          "شركة تريد نشر شيفرتها دون إدارة نظام تشغيل أو تحديثاته مع تحكم معقول. النموذج الأنسب؟",
        questionEn:
          "A company wants to deploy code without managing an OS or its patches, with reasonable control. Best model?",
        optionsAr: [
          "بنية كخدمة IaaS بخوادم خام",
          "شراء عتاد محلي",
          "منصة كخدمة PaaS",
          "برمجيات كخدمة SaaS جاهزة لا تقبل شيفرتها",
        ],
        optionsEn: [
          "IaaS with raw servers",
          "Buying local hardware",
          "Platform as a Service (PaaS)",
          "Ready SaaS that cannot run its code",
        ],
        answer: 2,
        explanationAr: "PaaS تنقل عبء نظام التشغيل للمزود وتبقي شيفرتك بيدك.",
        explanationEn:
          "PaaS moves OS burden to the provider while your code stays yours.",
      },
      {
        questionAr:
          "قانون يفرض بقاء بيانات المواطنين داخل بلدهم، وأقرب منطقة أسرع لكنها خارج الحدود. القرار الصحيح؟",
        questionEn:
          "Law requires citizen data to stay in-country; the nearest Region is faster but abroad. Correct decision?",
        optionsAr: [
          "الأسرع دائما مهما كان القانون",
          "تخزين البيانات على أجهزة الموظفين",
          "تشفير البيانات ثم تجاهل القانون",
          "منطقة داخل الحدود القانونية ولو أبطأ قليلا، مع توثيق المقايضة",
        ],
        optionsEn: [
          "Fastest always, regardless of law",
          "Store data on employee devices",
          "Encrypt data then ignore the law",
          "A Region inside the legal boundary even if slightly slower, documenting the trade-off",
        ],
        answer: 3,
        explanationAr: "إقامة البيانات قيد قانوني لا مقايضة أداء اختيارية.",
        explanationEn:
          "Data residency is a legal constraint, not an optional performance trade-off.",
      },
    ],
  },
  {
    slug: "aws-account-organizations-access-billing",
    titleAr:
      "الحساب والتنظيم والوصول والفوترة (Account, Organizations, Access & Billing Guardrails)",
    titleEn: "Account, Organizations, access, and billing guardrails",
    summaryAr:
      "قبل أي خدمة: حساب AWS آمن ومنظم ومراقب التكلفة. ستتعلم حماية المستخدم الجذري (Root User)، وبنية الحسابات المتعددة عبر AWS Organizations ووحدات التنظيم (Organizational Units)، وسياسات التحكم بالخدمة (Service Control Policies)، وطرق الوصول: وحدة التحكم (Console) وCLI وSDK، وحواجز فوترة (Billing Guardrails) بتنبيهات وميزانيات (Budgets) حتى لا تفاجئك فاتورة.",
    summaryEn:
      "Before any service: a secure, organized, cost-watched AWS account. You will learn protecting the root user, multi-account structure with AWS Organizations and Organizational Units, Service Control Policies, access paths—Console, CLI, and SDKs—and billing guardrails with alerts and Budgets so no invoice surprises you.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_introduction.html",
    prerequisitesAr: [
      "إتمام درس نموذج السحابة والبنية العالمية.",
      "بريد إلكتروني تتحكم به لإنشاء حساب تدريبي عند التطبيق.",
    ],
    prerequisitesEn: [
      "Completed the cloud model and global infrastructure lesson.",
      "An email you control for a practice account when applying.",
    ],
    objectivesAr: [
      "حماية المستخدم الجذري بمصادقة متعددة العوامل (MFA) وعدم استخدامه يوميا.",
      "تصميم بنية حسابات متعددة بوحدات تنظيم لبيئات التطوير والإنتاج.",
      "شرح سياسات SCP كحواجز قصوى لا تمنح صلاحيات بذاتها.",
      "التمييز بين Console وCLI وSDK ومتى تستخدم كل واجهة.",
      "إعداد ميزانيات وتنبيهات فوترة ووسوم تكلفة (Cost Allocation Tags).",
    ],
    objectivesEn: [
      "Protect the root user with MFA and never use it daily.",
      "Design a multi-account structure with OUs for dev and production.",
      "Explain SCPs as maximum guardrails that grant nothing by themselves.",
      "Distinguish Console, CLI, and SDKs and when to use each.",
      "Set up Budgets, billing alerts, and cost allocation tags.",
    ],
    explanationAr: [
      "حساب AWS حدود عزل وأمن وفوترة: ما داخله يتشارك فاتورة وحدود خدمة، وما خارجه معزول. لذلك الشركات الناضجة لا تضع كل شيء في حساب واحد، بل حسابات منفصلة للإنتاج والتطوير والتجريب والأمن والسجلات، فخطأ في التجريب لا يلمس الإنتاج، وفاتورة كل فريق واضحة.",
      "المستخدم الجذري (Root User) صاحب الحساب المطلق: يغير كل شيء ويغلق الحساب. قاعدته الذهبية: كلمة مرور قوية فريدة، مصادقة متعددة العوامل (MFA) فورا، لا مفاتيح وصول (Access Keys) له أبدا، ولا استخدام يومي؛ أنشئ هويات IAM أو مركز هوية (IAM Identity Center) للعمل اليومي واترك الجذر للمهام النادرة الموثقة فقط.",
      "AWS Organizations تجمع الحسابات تحت إدارة واحدة: وحدات تنظيم (Organizational Units) شجرة تجمع حسابات الإنتاج منفصلة عن التجريب، وسياسات التحكم بالخدمة (SCPs) حواجز قصوى تحدد سقف ما يمكن لأي هوية داخل الحساب فعله، وفوترة موحدة (Consolidated Billing) تجمع الفواتير وتشارك خصومات الحجم.",
      "الوصول ثلاث واجهات لنفس واجهات برمجة AWS: وحدة التحكم (Console) بصرية للاستكشاف والتعلم، وواجهة سطر الأوامر (CLI) للأتمتة والتكرار، وحزم تطوير (SDKs) داخل شيفرة تطبيقك بلغة مثل Python عبر boto3. كل نقرة في وحدة التحكم هي نداء API، وفهم ذلك يجعل الأتمتة طبيعية لا سحرا.",
    ],
    explanationEn: [
      "An AWS account is an isolation, security, and billing boundary: inside shares a bill and service limits; outside is isolated. Mature companies therefore avoid one account for everything, using separate production, development, sandbox, security, and log accounts, so a sandbox mistake never touches production and each team's bill is clear.",
      "The root user owns the account absolutely: it can change everything and close the account. Its golden rule: a strong unique password, MFA immediately, never access keys, and no daily use; create IAM identities or IAM Identity Center for daily work and reserve root for rare documented tasks.",
      "AWS Organizations groups accounts under one management: Organizational Units form a tree separating production from sandbox accounts, Service Control Policies set the maximum ceiling any identity inside an account can reach, and consolidated billing combines invoices and shares volume discounts.",
      "Access has three faces to the same AWS APIs: the Console for visual exploration and learning, the CLI for automation and repeatability, and SDKs inside your application code, such as Python's boto3. Every Console click is an API call, and understanding that makes automation natural, not magic.",
    ],
    sections: [
      {
        title: {
          ar: "بنية حسابات لشركة ناشئة تنمو (Multi-Account Design)",
          en: "Multi-account design for a growing startup",
        },
        paragraphs: {
          ar: [
            "ابدأ بسيطا لكن صحيحا: حساب إدارة (Management) لا يحمل أحمال عمل، وحساب إنتاج، وحساب تطوير/تجريب، ولاحقا حساب أمن وسجلات مركزي وحساب شبكة مشتركة. وحدات التنظيم تفصل الإنتاج بسياسات صارمة عن التجريب بسياسات مرنة، فتتعلم بسرعة دون مخاطرة بعملاء حقيقيين.",
            "علامة النضج: حساب تجريب يُمسح ويعاد بناؤه دوريا، وإنتاج لا يدخله بشر إلا بصلاحيات مؤقتة مراقبة. العزل بالحسابات أقوى من العزل بالأسماء داخل حساب واحد.",
          ],
          en: [
            "Start simple but correct: a management account with no workloads, a production account, a dev/sandbox account, and later central security/log and shared network accounts. OUs separate production under strict policies from sandbox under flexible ones, so you learn fast without risking real customers.",
            "A maturity sign: a sandbox account wiped and rebuilt periodically, and production entered by humans only with temporary monitored access. Account isolation is stronger than naming isolation inside one account.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws organizations list-accounts \\\n  --query "Accounts[].{Name:Name,Id:Id,Status:Status}" --output table\naws organizations list-roots --query "Roots[].Id" --output text',
          explanation: {
            ar: "سرد حسابات المنظمة وجذرها من حساب الإدارة.",
            en: "List organization accounts and its root from the management account.",
          },
          expectedOutput: "prod 111122223333 ACTIVE",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حساب الإدارة ليس مكان أحمال",
            en: "Note: management account holds no workloads",
          },
          body: {
            ar: "من يملك حساب الإدارة يملك المنظمة كلها؛ أبقه فارغا ومحميا كخزنة.",
            en: "Whoever owns the management account owns the whole organization; keep it empty and guarded like a vault.",
          },
        },
        table: {
          title: {
            ar: "قرار: أين تضع الحمل وأي واجهة تستخدم؟ (Decision Guide)",
            en: "Decision: where does the workload live, which interface?",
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
                "حساب إنتاج منفصل",
                "عملاء حقيقيون وبيانات حساسة",
                "إدارة حسابات أكثر",
              ],
              cellsEn: [
                "Separate production account",
                "Real customers, sensitive data",
                "More accounts to manage",
              ],
            },
            {
              cellsAr: [
                "حساب تجريب (Sandbox)",
                "تعلم وتجارب قابلة للمسح",
                "لا بيانات حقيقية أبدا",
              ],
              cellsEn: [
                "Sandbox account",
                "Learning and disposable experiments",
                "Never real data",
              ],
            },
            {
              cellsAr: [
                "Console",
                "استكشاف وتعلم وفحص بصري",
                "لا تكرار ولا تدقيق سهل",
              ],
              cellsEn: [
                "Console",
                "Exploration, learning, visual checks",
                "No repeatability or easy audit",
              ],
            },
            {
              cellsAr: [
                "CLI/SDK",
                "أتمتة وتكرار وشيفرة تطبيق",
                "يحتاج إدارة بيانات اعتماد آمنة",
              ],
              cellsEn: [
                "CLI/SDK",
                "Automation, repeatability, app code",
                "Needs secure credential handling",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سياسات SCP: سقف لا مفتاح (SCP Guardrails)",
          en: "SCPs: a ceiling, not a key",
        },
        paragraphs: {
          ar: [
            "سياسة التحكم بالخدمة (SCP) لا تمنح صلاحية لأحد؛ هي تحدد أقصى ما يمكن أن تمنحه سياسات IAM داخل الحساب. SCP تمنع إيقاف تسجيل CloudTrail أو مغادرة المنظمة أو استخدام مناطق غير معتمدة، فحتى مدير حساب كامل الصلاحيات يقف عند السقف. هذا هو الحاجز الذي يحمي الشركة من أخطاء أفرادها الأقوياء.",
            "صمم SCPs قليلة وواضحة ومختبرة في حساب تجريب أولا؛ SCP خاطئة قد تقفل فريقا كاملا عن عمله. وابدأ بمنع الكوارث لا بمنع كل شيء.",
          ],
          en: [
            "An SCP grants permission to nobody; it caps what IAM policies inside the account can grant. An SCP can forbid disabling CloudTrail, leaving the organization, or using unapproved Regions, so even a full account admin stops at the ceiling. It is the guardrail protecting the company from its own powerful people.",
            "Design few, clear SCPs tested in a sandbox first; a wrong SCP can lock a whole team out of its work. Start by forbidding disasters, not everything.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Sid": "DenyLeaveOrganization",\n    "Effect": "Deny",\n    "Action": "organizations:LeaveOrganization",\n    "Resource": "*"\n  }]\n}',
          explanation: {
            ar: "SCP تمنع مغادرة المنظمة: حاجز أقصى لا يمنح شيئا.",
            en: "An SCP denying leaving the organization: a ceiling granting nothing.",
          },
          expectedOutput: "Deny applied at OU",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: اختبر الحاجز قبل تعميمه",
            en: "Security: test the guardrail before rolling out",
          },
          body: {
            ar: "طبق SCP على وحدة تنظيم تجريبية وراقب الأثر، ثم عمم تدريجيا.",
            en: "Apply an SCP to a test OU, watch impact, then roll out gradually.",
          },
        },
      },
      {
        title: {
          ar: "حواجز الفوترة من اليوم الأول (Billing Guardrails)",
          en: "Billing guardrails from day one",
        },
        paragraphs: {
          ar: [
            "أشهر قصص رعب السحابة فاتورة مفاجئة: مورد نُسي يعمل، أو مفاتيح سُرقت فعدّنت عملات. الدفاع طبقات: ميزانيات (AWS Budgets) بتنبيه عند 50% و80% و100% من حد شهري، تنبيهات شذوذ تكلفة (Cost Anomaly Detection)، وسوم (Tags) لكل مورد باسم المشروع والبيئة والمالك، ومراجعة Cost Explorer أسبوعيا، وإيقاف موارد التجريب تلقائيا خارج الدوام.",
            "تنبيه الفوترة لا يوقف الإنفاق بنفسه؛ هو جرس إنذار يحتاج إنسانا أو أتمتة تستجيب. اربط التنبيه بإجراء: إيقاف تجريبي، أو تصعيد لمدير، أو قطع خدمة غير أساسية.",
          ],
          en: [
            "The famous cloud horror story is a surprise bill: a forgotten resource running, or stolen keys mining coins. Defense is layered: AWS Budgets alerting at 50%, 80%, and 100% of a monthly limit, Cost Anomaly Detection, tags on every resource with project, environment, and owner, weekly Cost Explorer review, and auto-stopping sandbox resources after hours.",
            "A billing alert does not stop spending by itself; it is an alarm needing a human or automation to respond. Tie alerts to action: stop sandbox, escalate to a manager, or cut a non-essential service.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws budgets describe-budgets --account-id 111122223333 \\\n  --query "Budgets[].{Name:BudgetName,Limit:BudgetLimit.Amount}" \\\n  --output table',
          explanation: {
            ar: "عرض الميزانيات وحدودها لحسابك.",
            en: "Show budgets and their limits for your account.",
          },
          expectedOutput: "monthly-guardrail  50.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الطبقة المجانية ليست حصانة",
            en: "Warning: free tier is not immunity",
          },
          body: {
            ar: "تجاوز حدود الطبقة المجانية أو خدمة خارجها يفوتر فورا؛ راقب لوحة الفوترة من أول يوم.",
            en: "Exceeding free-tier limits or using a service outside it bills immediately; watch the billing console from day one.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: العمل اليومي بالمستخدم الجذري",
          en: "Mistake: daily work as root",
        },
        body: {
          ar: "الجذر بلا حدود؛ خطأ أو اختراق واحد يعني الحساب كله. MFA واتركه للمهام النادرة.",
          en: "Root is unlimited; one mistake or compromise means the whole account. MFA it and reserve it for rare tasks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل البيئات في حساب واحد",
          en: "Mistake: all environments in one account",
        },
        body: {
          ar: "تجربة خاطئة تمس الإنتاج وفاتورة مختلطة بلا مالك؛ افصل بالحسابات منذ البداية.",
          en: "A bad experiment touches production and bills mix without owners; separate by account from the start.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنشاء موارد بلا ميزانية وتنبيه",
          en: "Mistake: creating resources with no budget or alert",
        },
        body: {
          ar: "مورد منسي أو مفتاح مسروق يصنع فاتورة صادمة؛ الحواجز قبل الموارد لا بعدها.",
          en: "A forgotten resource or stolen key makes a shocking bill; guardrails before resources, not after.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم منظمة لشركة من 20 شخصا (Exercise: design an organization)",
          en: "Exercise: design an organization for a 20-person company",
        },
        prompt: {
          ar: "ارسم شجرة وحدات تنظيم وحسابات لشركة بمنتج واحد وفريقين، وحدد SCPين لكل وحدة.",
          en: "Draw an OU/account tree for a one-product, two-team company, with two SCPs per OU.",
        },
        requirements: {
          ar: ["شجرة حسابات مبررة.", "SCPان لكل وحدة تنظيم."],
          en: ["Justified account tree.", "Two SCPs per OU."],
        },
        hint: {
          ar: "افصل ما يجب ألا يلمس بعضه: إنتاج، تجريب، إدارة.",
          en: "Separate what must never touch: production, sandbox, management.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nRoot\n |- Management (no workloads)\n |- OU Production: prod account  [SCP: deny disabling CloudTrail, deny unapproved Regions]\n |- OU Sandbox: dev account      [SCP: deny expensive instance types, deny leaving org]\nEOF",
          explanation: {
            ar: "بنية منظمة صغيرة بحواجز واضحة.",
            en: "A small organization structure with clear guardrails.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة حواجز فوترة لشهرك الأول (Exercise: billing guardrails)",
          en: "Exercise: billing guardrails for your first month",
        },
        prompt: {
          ar: "حدد ميزانية شهرية وثلاث عتبات تنبيه وسياسة وسوم وإجراء استجابة لكل عتبة.",
          en: "Set a monthly budget, three alert thresholds, a tagging policy, and a response action per threshold.",
        },
        requirements: {
          ar: ["ثلاث عتبات بإجراءات.", "وسوم مشروع وبيئة ومالك."],
          en: [
            "Three thresholds with actions.",
            "Project, environment, owner tags.",
          ],
        },
        hint: {
          ar: "التنبيه بلا إجراء مجرد بريد يُتجاهل.",
          en: "An alert without action is just ignored email.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nBudget $50: 50% -> email me; 80% -> stop sandbox; 100% -> escalate + freeze new resources\nTags required: Project, Environment, Owner (enforced by tag policy)\nEOF",
          explanation: {
            ar: "حواجز فوترة بإجراءات استجابة محددة.",
            en: "Billing guardrails with defined response actions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحساب حدود عزل وأمن وفوترة، فافصل البيئات به.",
      "الجذر محمي بـMFA ولا يستخدم يوميا أبدا.",
      "SCP سقف أقصى لا يمنح صلاحيات.",
      "Console للاستكشاف، CLI/SDK للأتمتة.",
      "ميزانيات وتنبيهات ووسوم قبل أول مورد.",
    ],
    takeawaysEn: [
      "An account is an isolation/security/billing boundary; separate environments with it.",
      "Root is MFA-protected and never used daily.",
      "An SCP is a ceiling granting no permissions.",
      "Console explores; CLI/SDK automate.",
      "Budgets, alerts, and tags before the first resource.",
    ],
    glossary: [
      {
        term: "مستخدم جذري (Root User)",
        definition: {
          ar: "مالك الحساب المطلق الذي ينشأ مع الحساب.",
          en: "The absolute account owner created with the account.",
        },
      },
      {
        term: "وحدة تنظيم (Organizational Unit)",
        definition: {
          ar: "تجميع حسابات داخل منظمة لتطبيق سياسات مشتركة.",
          en: "A grouping of accounts in an organization for shared policies.",
        },
      },
      {
        term: "سياسة تحكم بالخدمة (SCP)",
        definition: {
          ar: "حاجز يحدد أقصى صلاحيات ممكنة داخل حسابات وحدة.",
          en: "A guardrail capping maximum possible permissions in an OU.",
        },
      },
      {
        term: "ميزانية (AWS Budget)",
        definition: {
          ar: "حد تكلفة أو استخدام مع تنبيهات عند عتبات.",
          en: "A cost or usage limit with threshold alerts.",
        },
      },
      {
        term: "وسم (Tag)",
        definition: {
          ar: "زوج مفتاح وقيمة لتصنيف الموارد وتكلفتها ومالكها.",
          en: "A key-value pair classifying resources, cost, and owner.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# AWS CLI: organization and budget guardrails\naws organizations list-accounts --output table\naws budgets describe-budgets --account-id 111122223333",
    quiz: [
      {
        questionAr:
          "موظف يستخدم المستخدم الجذري يوميا لأنه أسرع. الحكم المهني؟",
        questionEn:
          "An employee uses root daily because it is faster. Professional verdict?",
        optionsAr: [
          "مقبول إن كانت كلمة المرور طويلة",
          "خطر مرفوض: MFA للجذر وحساب هوية يومي بأقل صلاحية",
          "مقبول للشركات الصغيرة فقط",
          "مطلوب لتسريع العمل",
        ],
        optionsEn: [
          "Fine if the password is long",
          "Unacceptable risk: MFA root and use a least-privilege daily identity",
          "Fine for small companies only",
          "Required to speed work",
        ],
        answer: 1,
        explanationAr: "الجذر بلا سقف؛ أي خطأ أو سرقة تعني الحساب كله.",
        explanationEn:
          "Root has no ceiling; any error or theft means the whole account.",
      },
      {
        questionAr:
          "SCP تمنع إيقاف CloudTrail في وحدة الإنتاج. ماذا تفعل بمدير حساب يملك AdministratorAccess؟",
        questionEn:
          "An SCP denies disabling CloudTrail in the production OU. What happens to an account admin with AdministratorAccess?",
        optionsAr: [
          "يتجاوزها لأنه مدير كامل",
          "تمنحه صلاحيات إضافية",
          "يُمنع من إيقافه؛ SCP سقف فوق صلاحيات IAM",
          "تؤثر فقط على المستخدمين الجدد",
        ],
        optionsEn: [
          "Bypasses it as full admin",
          "It grants extra permissions",
          "Blocked from disabling it; the SCP is a ceiling above IAM permissions",
          "Affects only new users",
        ],
        answer: 2,
        explanationAr: "SCP تحدد أقصى الممكن ولا تمنح شيئا بذاتها.",
        explanationEn: "SCPs cap the possible and grant nothing themselves.",
      },
      {
        questionAr:
          "فاتورة قفزت بسبب خادم تجريبي نُسي يعمل شهرا. أي حاجز كان سيكشفها مبكرا؟",
        questionEn:
          "A bill jumped from a forgotten sandbox server running a month. Which guardrail would have caught it early?",
        optionsAr: [
          "كلمة مرور أقوى للجذر",
          "منطقة أقرب للمستخدمين",
          "خادم أكبر أسرع",
          "ميزانية بتنبيهات عتبات ومراجعة تكلفة دورية بوسوم مالك",
        ],
        optionsEn: [
          "A stronger root password",
          "A Region nearer users",
          "A bigger faster server",
          "A budget with threshold alerts and periodic cost review with owner tags",
        ],
        answer: 3,
        explanationAr: "الحواجز المالية تكشف الشذوذ قبل تراكمه فاتورة.",
        explanationEn:
          "Financial guardrails surface anomalies before they accumulate into a bill.",
      },
      {
        questionAr:
          "فريق يريد إعادة بناء بيئة تجريبية كل أسبوع بنفس التهيئة تماما. الواجهة الأنسب؟",
        questionEn:
          "A team wants to rebuild a sandbox weekly with identical configuration. Best interface?",
        optionsAr: [
          "CLI أو بنية ككود بأوامر قابلة للتكرار والتدقيق",
          "نقرات Console من الذاكرة",
          "بريد إلكتروني للدعم",
          "المستخدم الجذري يدويا",
        ],
        optionsEn: [
          "CLI or infrastructure as code with repeatable, auditable commands",
          "Console clicks from memory",
          "Email to support",
          "Root user manually",
        ],
        answer: 0,
        explanationAr: "التكرار الدقيق يحتاج أتمتة موثقة لا نقرات متذكرة.",
        explanationEn:
          "Exact repeatability needs documented automation, not remembered clicks.",
      },
    ],
  },
  {
    slug: "iam-identities-policies",
    titleAr:
      "الهوية والصلاحيات IAM: مستخدمون ومجموعات وأدوار وسياسات (IAM Identities & Policies)",
    titleEn: "IAM identities and policies: users, groups, roles, and policies",
    summaryAr:
      "قلب أمن AWS: إدارة الهوية والوصول (IAM) تحدد من يستطيع فعل ماذا على أي مورد. ستتعلم المستخدمين (Users) والمجموعات (Groups) والأدوار (Roles) والسياسات (Policies) بصيغة JSON، ومبدأ أقل صلاحية (Least Privilege)، ولماذا الأدوار ببيانات اعتماد مؤقتة (Temporary Credentials) تتفوق على مفاتيح ثابتة، وكيف تقرأ سياسة وتكتبها بلا ثغرات.",
    summaryEn:
      "The heart of AWS security: Identity and Access Management (IAM) decides who can do what on which resource. You will learn users, groups, roles, and JSON policies, least privilege, why roles with temporary credentials beat static keys, and how to read and write a policy without holes.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
    prerequisitesAr: [
      "إتمام درس الحساب والتنظيم والوصول.",
      "قراءة JSON أساسية: مفاتيح وقيم وقوائم.",
    ],
    prerequisitesEn: [
      "Completed the account and organization lesson.",
      "Basic JSON reading: keys, values, lists.",
    ],
    objectivesAr: [
      "التمييز بين مستخدم ومجموعة ودور ومتى تستخدم كل هوية.",
      "قراءة سياسة IAM بعناصر Effect وAction وResource وCondition.",
      "كتابة سياسة أقل صلاحية لمهمة محددة بموارد مقيدة.",
      "شرح بيانات الاعتماد المؤقتة عبر STS وتفوقها على المفاتيح الثابتة.",
      "استخدام مركز الهوية (IAM Identity Center) لدخول موحد للبشر.",
    ],
    objectivesEn: [
      "Distinguish user, group, and role and when to use each identity.",
      "Read an IAM policy: Effect, Action, Resource, Condition.",
      "Write a least-privilege policy for a specific task with scoped resources.",
      "Explain STS temporary credentials and their edge over static keys.",
      "Use IAM Identity Center for human single sign-on.",
    ],
    explanationAr: [
      "IAM خدمة عالمية (Global) لا ترتبط بمنطقة، تدير الهويات وصلاحياتها داخل حسابك. كل طلب لأي خدمة AWS يمر بسؤال: من الطالب؟ وماذا يطلب؟ وعلى أي مورد؟ وهل تسمح سياساته؟ افتراضيا كل شيء ممنوع (Implicit Deny) حتى تسمح سياسة صريحة، والمنع الصريح (Explicit Deny) يهزم أي سماح دائما.",
      "الهويات ثلاث: مستخدم (User) شخص أو تطبيق بهوية دائمة داخل الحساب، ومجموعة (Group) تجميع مستخدمين بسياسات مشتركة كفريق تطوير، ودور (Role) هوية تُتخذ مؤقتا من خدمة أو شخص أو حساب آخر ببيانات اعتماد قصيرة العمر. القاعدة الحديثة: البشر عبر مركز الهوية والأدوار، والخدمات عبر أدوار، والمستخدمون الدائمون استثناء ضيق.",
      "السياسة (Policy) مستند JSON بعبارات: الأثر (Effect) سماح أو منع، والفعل (Action) مثل s3:GetObject، والمورد (Resource) بمعرفه ARN، وشروط (Condition) كعنوان IP أو وسم أو مصادقة متعددة العوامل. سياسة جيدة تضيق الأفعال والموارد والشروط معا؛ نجمة * في كل مكان تعني مديرا مقنعا.",
      "أقل صلاحية (Least Privilege) منح ما تحتاجه المهمة فقط وللمدة اللازمة فقط، وتضييقه مع الوقت بمراجعة الاستخدام الفعلي عبر Access Analyzer. صلاحية واسعة مريحة اليوم هي نطاق انفجار واسع عند اختراق أو خطأ غدا؛ الأمن الجيد يجعل الصلاحية الصحيحة هي السهلة عبر قوالب وأدوار جاهزة.",
    ],
    explanationEn: [
      "IAM is a global service managing identities and permissions in your account. Every request to any AWS service asks: who is asking, what action, on which resource, and do their policies allow it? By default everything is implicitly denied until a policy explicitly allows it, and an explicit deny always beats any allow.",
      "Identities are three: a user is a person or app with a permanent in-account identity; a group bundles users with shared policies like a dev team; a role is an identity assumed temporarily by a service, person, or another account with short-lived credentials. The modern rule: humans via Identity Center and roles, services via roles, permanent users as a narrow exception.",
      "A policy is a JSON document of statements: Effect allow or deny, Action such as s3:GetObject, Resource by its ARN, and Conditions such as source IP, tag, or MFA. A good policy narrows actions, resources, and conditions together; a star everywhere means a disguised administrator.",
      "Least privilege grants only what the task needs, only as long as needed, tightening over time by reviewing actual use with Access Analyzer. Broad permission comfortable today is a broad blast radius on tomorrow's breach or mistake; good security makes the right permission the easy one via templates and ready roles.",
    ],
    sections: [
      {
        title: {
          ar: "الأدوار وبيانات الاعتماد المؤقتة (Roles & Temporary Credentials)",
          en: "Roles and temporary credentials",
        },
        paragraphs: {
          ar: [
            "حين يعمل تطبيق على EC2 ويحتاج قراءة S3، لا تضع مفاتيح وصول في الشيفرة أو على القرص؛ اربط دور IAM بالخادم فيحصل على بيانات اعتماد مؤقتة (Temporary Credentials) من خدمة STS تتجدد تلقائيا وتنتهي سريعا إن سُرقت. نفس النمط لـLambda وECS وأي خدمة: الدور هوية الخدمة الآمنة.",
            "مفاتيح ثابتة في مستودع Git تُسرق بمسح آلي خلال دقائق وتعدن عملات على فاتورتك. إن اضطررت لمفتاح خارج AWS، فضيّق صلاحيته ودوّره وراقب استخدامه، وخطط للاستغناء عنه.",
          ],
          en: [
            "When an app on EC2 needs to read S3, never put access keys in code or on disk; attach an IAM role to the server and it receives temporary credentials from STS that auto-rotate and expire quickly if stolen. Same pattern for Lambda, ECS, and any service: the role is the service's safe identity.",
            "Static keys in a Git repository are stolen by automated scanning within minutes and mine coins on your bill. If forced to use a key outside AWS, scope it tightly, rotate it, monitor its use, and plan to eliminate it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws sts get-caller-identity\naws iam list-roles --query "Roles[].RoleName" --output table',
          explanation: {
            ar: "معرفة هويتك الحالية والأدوار المتاحة في الحساب.",
            en: "See your current identity and available roles in the account.",
          },
          expectedOutput: "arn:aws:sts::111122223333:assumed-role/dev/session",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا مفاتيح في الشيفرة أبدا",
            en: "Security: never keys in code",
          },
          body: {
            ar: "ابحث في مستودعاتك عن مفاتيح مسربة بأدوات فحص أسرار، واعتبر أي مفتاح ظهر مكشوفا منتهيا.",
            en: "Scan repositories for leaked keys with secret scanners, and treat any exposed key as compromised.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي هوية لأي طالب؟ (Decision Guide)",
            en: "Decision: which identity for which requester?",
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
                "دور خدمة (Service Role)",
                "تطبيق على EC2 أو Lambda يصل لخدمات",
                "إعداد علاقة ثقة صحيحة",
              ],
              cellsEn: [
                "Service role",
                "App on EC2/Lambda reaching services",
                "Correct trust relationship setup",
              ],
            },
            {
              cellsAr: [
                "مركز هوية + أدوار",
                "بشر عبر حسابات متعددة",
                "إعداد دخول موحد أولي",
              ],
              cellsEn: [
                "Identity Center + roles",
                "Humans across multiple accounts",
                "Initial SSO setup",
              ],
            },
            {
              cellsAr: [
                "مجموعة IAM",
                "مستخدمون دائمون بسياسات مشتركة",
                "هويات دائمة تحتاج إدارة",
              ],
              cellsEn: [
                "IAM group",
                "Permanent users with shared policies",
                "Permanent identities to manage",
              ],
            },
            {
              cellsAr: [
                "مستخدم بمفاتيح ثابتة",
                "أداة خارجية لا تدعم الأدوار فقط",
                "خطر تسريب وتدوير يدوي",
              ],
              cellsEn: [
                "User with static keys",
                "External tool without role support only",
                "Leak risk and manual rotation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كتابة سياسة أقل صلاحية (Writing Least-Privilege Policies)",
          en: "Writing a least-privilege policy",
        },
        paragraphs: {
          ar: [
            "ابدأ من المهمة لا من القالب الواسع: «يقرأ تقارير حاوية واحدة» تترجم أفعالا s3:GetObject وs3:ListBucket على موردين محددين بمعرف ARN، وشرط مصادقة متعددة العوامل إن كان بشرا. اختبر السياسة بمحاكي سياسات (Policy Simulator) وراجع ما استُخدم فعلا بعد أسبوع لتضييق ما لم يُلمس.",
            "سياسات AWS المُدارة جاهزة ومريحة لكن بعضها أوسع من حاجتك؛ ReadOnlyAccess مثلا يقرأ كل شيء تقريبا. استخدمها بداية ثم ضيّق بسياسات مخصصة مبنية على الاستخدام الحقيقي.",
          ],
          en: [
            "Start from the task, not a broad template: reads reports from one bucket translates to s3:GetObject and s3:ListBucket on two specific ARNs, plus an MFA condition for humans. Test with the Policy Simulator and review actual use after a week to narrow what was never touched.",
            "AWS managed policies are ready and convenient but some are broader than you need; ReadOnlyAccess reads almost everything. Use them as a start, then narrow with custom policies built on real usage.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": ["s3:GetObject"],\n    "Resource": "arn:aws:s3:::sanad-reports/*",\n    "Condition": {"Bool": {"aws:MultiFactorAuthPresent": "true"}}\n  }]\n}',
          explanation: {
            ar: "سياسة قراءة حاوية واحدة بشرط مصادقة متعددة العوامل.",
            en: "Read-one-bucket policy with an MFA condition.",
          },
          expectedOutput: "Allow s3:GetObject on sanad-reports/*",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ضيّق بالأبعاد الثلاثة",
            en: "Tip: narrow all three dimensions",
          },
          body: {
            ar: "فعل محدد ومورد محدد وشرط محدد؛ إهمال أي بعد يوسع نطاق الانفجار.",
            en: "Specific action, specific resource, specific condition; neglecting any dimension widens the blast radius.",
          },
        },
      },
      {
        title: {
          ar: "مركز الهوية للبشر (IAM Identity Center)",
          en: "IAM Identity Center for humans",
        },
        paragraphs: {
          ar: [
            "للبشر، مركز هوية IAM (IAM Identity Center) بوابة دخول موحد (SSO) تربط مزود هويتك أو دليلا مدمجا، وتمنح مجموعاتك مجموعات صلاحيات (Permission Sets) تتحول لأدوار مؤقتة في كل حساب. موظف يغادر فيُعطل مرة واحدة فيختفي من كل الحسابات، بدل مطاردة مستخدمين منسيين في عشرة حسابات.",
            "اجمعه مع مصادقة متعددة العوامل إلزامية وصلاحيات مؤقتة مرتفعة عند الحاجة بموافقة، فيصبح الوصول البشري قصير العمر ومراقبا وقابلا للإلغاء فورا.",
          ],
          en: [
            "For humans, IAM Identity Center is a single sign-on portal linking your identity provider or a built-in directory, granting groups permission sets that become temporary roles in each account. An employee leaves and is disabled once, vanishing from all accounts, instead of hunting forgotten users across ten accounts.",
            "Combine it with mandatory MFA and just-in-time elevated access with approval, making human access short-lived, monitored, and instantly revocable.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws sso-admin list-instances \\\n  --query "Instances[].{Id:InstanceArn,Store:IdentityStoreId}"',
          explanation: {
            ar: "عرض نسخة مركز الهوية في منظمتك.",
            en: "Show the Identity Center instance in your organization.",
          },
          expectedOutput: "ssoins-1234567890abcdef",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: IAM عالمي لا إقليمي",
            en: "Note: IAM is global, not regional",
          },
          body: {
            ar: "هويات IAM وسياساتها لا ترتبط بمنطقة؛ تغيير المنطقة لا يغير صلاحياتك.",
            en: "IAM identities and policies are not Region-bound; switching Region does not change your permissions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: AdministratorAccess للجميع لسرعة العمل",
          en: "Mistake: AdministratorAccess for everyone to move fast",
        },
        body: {
          ar: "كل هوية تصبح مفتاح الحساب كله؛ خطأ واحد أو اختراق واحد كارثة شاملة.",
          en: "Every identity becomes a master key; one error or breach is total disaster.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاتيح وصول داخل شيفرة أو مستودع",
          en: "Mistake: access keys in code or repository",
        },
        body: {
          ar: "مسح آلي يسرقها بدقائق؛ استخدم أدوارا ببيانات مؤقتة وافحص الأسرار.",
          en: "Automated scanning steals them in minutes; use roles with temporary credentials and scan for secrets.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة بنجمة في الفعل والمورد",
          en: "Mistake: policy with stars in action and resource",
        },
        body: {
          ar: "نجمة ونجمة تعني كل شيء؛ ضيّق الفعل والمورد والشرط لمهمة محددة.",
          en: "Star and star means everything; narrow action, resource, and condition to a specific task.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة لمحاسب يقرأ تقارير فقط (Exercise: accountant policy)",
          en: "Exercise: read-only reports policy for an accountant",
        },
        prompt: {
          ar: "اكتب سياسة JSON تسمح بقراءة حاوية تقارير واحدة وسردها بشرط MFA، وامنع حذف أي شيء صراحة.",
          en: "Write a JSON policy allowing reading and listing one reports bucket with MFA, explicitly denying any deletion.",
        },
        requirements: {
          ar: ["أفعال وموارد محددة بلا نجوم واسعة.", "منع صريح للحذف."],
          en: [
            "Specific actions/resources, no broad stars.",
            "Explicit deny for deletion.",
          ],
        },
        hint: {
          ar: "تذكر أن المنع الصريح يهزم أي سماح آخر.",
          en: "Remember explicit deny beats any other allow.",
        },
        solution: {
          language: "json",
          code: '{\n  "Version": "2012-10-17",\n  "Statement": [\n    {"Effect": "Allow", "Action": ["s3:ListBucket"],\n     "Resource": "arn:aws:s3:::sanad-reports"},\n    {"Effect": "Allow", "Action": ["s3:GetObject"],\n     "Resource": "arn:aws:s3:::sanad-reports/*",\n     "Condition": {"Bool": {"aws:MultiFactorAuthPresent": "true"}}},\n    {"Effect": "Deny", "Action": ["s3:DeleteObject", "s3:DeleteBucket"],\n     "Resource": "*"}\n  ]\n}',
          explanation: {
            ar: "سياسة قراءة ضيقة مع منع حذف صريح.",
            en: "A narrow read policy with explicit delete deny.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أعد تصميم وصول فريق (Exercise: redesign team access)",
          en: "Exercise: redesign a team's access",
        },
        prompt: {
          ar: "فريق خمسة مطورين بمفاتيح ثابتة وصلاحيات مدير: صمم بديلا بمركز هوية وأدوار وبيئات منفصلة.",
          en: "Five developers with static keys and admin rights: design an alternative with Identity Center, roles, and separate environments.",
        },
        requirements: {
          ar: [
            "إلغاء المفاتيح الثابتة والمدير الدائم.",
            "صلاحيات مختلفة للتطوير والإنتاج.",
          ],
          en: [
            "Remove static keys and permanent admin.",
            "Different permissions for dev and production.",
          ],
        },
        hint: {
          ar: "البشر بدخول موحد، والخدمات بأدوار، والإنتاج أضيق من التجريب.",
          en: "Humans via SSO, services via roles, production narrower than sandbox.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nHumans: Identity Center + MFA -> dev role (broad in sandbox), prod role (read + deploy via pipeline)\nServices: IAM roles per workload, temporary credentials only\nBreak-glass: sealed admin role, MFA, alarmed on use\nEOF",
          explanation: {
            ar: "تصميم وصول بلا مفاتيح ثابتة ولا مدير دائم.",
            en: "Access design with no static keys or permanent admin.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل شيء ممنوع حتى تسمح سياسة، والمنع الصريح يهزم السماح.",
      "الأدوار ببيانات مؤقتة هي هوية الخدمات الآمنة.",
      "سياسة جيدة تضيق فعلا وموردا وشرطا معا.",
      "أقل صلاحية يضيّق مع مراجعة الاستخدام الفعلي.",
      "البشر عبر مركز هوية ودخول موحد ومصادقة متعددة.",
    ],
    takeawaysEn: [
      "Everything is denied until a policy allows; explicit deny beats allow.",
      "Roles with temporary credentials are the safe service identity.",
      "A good policy narrows action, resource, and condition together.",
      "Least privilege tightens by reviewing actual use.",
      "Humans via Identity Center, SSO, and MFA.",
    ],
    glossary: [
      {
        term: "دور (Role)",
        definition: {
          ar: "هوية تُتخذ مؤقتا ببيانات اعتماد قصيرة العمر.",
          en: "An identity assumed temporarily with short-lived credentials.",
        },
      },
      {
        term: "سياسة (Policy)",
        definition: {
          ar: "مستند JSON يحدد سماحا أو منعا لأفعال على موارد.",
          en: "A JSON document allowing or denying actions on resources.",
        },
      },
      {
        term: "أقل صلاحية (Least Privilege)",
        definition: {
          ar: "منح ما تحتاجه المهمة فقط وللمدة اللازمة فقط.",
          en: "Granting only what the task needs, only as long as needed.",
        },
      },
      {
        term: "معرف مورد (ARN)",
        definition: {
          ar: "اسم فريد عالميا لأي مورد في AWS.",
          en: "A globally unique name for any AWS resource.",
        },
      },
      {
        term: "بيانات مؤقتة (Temporary Credentials)",
        definition: {
          ar: "بيانات اعتماد قصيرة العمر تصدرها STS وتنتهي تلقائيا.",
          en: "Short-lived credentials issued by STS that expire automatically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: who am I and what roles exist?\naws sts get-caller-identity\naws iam list-roles --query "Roles[].RoleName" --output table',
    quiz: [
      {
        questionAr:
          "تطبيق على EC2 يحتاج قراءة S3. الطريقة الآمنة لمنحه الوصول؟",
        questionEn: "An app on EC2 needs to read S3. Safe way to grant access?",
        optionsAr: [
          "مفاتيح مستخدم مدير داخل الشيفرة",
          "جعل الحاوية عامة",
          "دور IAM مرتبط بالخادم ببيانات اعتماد مؤقتة",
          "كلمة مرور الجذر في متغير بيئة",
        ],
        optionsEn: [
          "Admin user keys inside the code",
          "Make the bucket public",
          "An IAM role attached to the server with temporary credentials",
          "Root password in an environment variable",
        ],
        answer: 2,
        explanationAr: "الأدوار تمنح بيانات مؤقتة متجددة بلا أسرار ثابتة.",
        explanationEn:
          "Roles grant rotating temporary credentials with no static secrets.",
      },
      {
        questionAr:
          "سياسة تسمح بـs3:* على * وأخرى تمنع صراحة s3:DeleteObject. هل يستطيع الحامل الحذف؟",
        questionEn:
          "A policy allows s3:* on * and another explicitly denies s3:DeleteObject. Can the holder delete?",
        optionsAr: [
          "نعم لأن السماح أوسع",
          "نعم إن كان مديرا",
          "يعتمد على المنطقة",
          "لا؛ المنع الصريح يهزم أي سماح",
        ],
        optionsEn: [
          "Yes because the allow is broader",
          "Yes if they are an admin",
          "Depends on the Region",
          "No; explicit deny beats any allow",
        ],
        answer: 3,
        explanationAr: "قاعدة IAM الثابتة: Explicit Deny ينتصر دائما.",
        explanationEn: "IAM's fixed rule: explicit deny always wins.",
      },
      {
        questionAr:
          "مطور يحتاج قراءة سجلات حاوية واحدة أسبوعيا. السياسة الأنسب؟",
        questionEn:
          "A developer needs weekly read of logs in one bucket. Best policy?",
        optionsAr: [
          "GetObject على تلك الحاوية فقط بشرط MFA",
          "AdministratorAccess دائما",
          "s3:* على كل الحاويات",
          "ReadOnlyAccess لكل الخدمات",
        ],
        optionsEn: [
          "GetObject on that bucket only, with MFA condition",
          "Permanent AdministratorAccess",
          "s3:* on all buckets",
          "ReadOnlyAccess for all services",
        ],
        answer: 0,
        explanationAr: "أقل صلاحية: فعل ومورد وشرط بأضيق حد للمهمة.",
        explanationEn:
          "Least privilege: narrowest action, resource, and condition for the task.",
      },
      {
        questionAr:
          "موظف غادر الشركة وكان له مستخدمون في ثمانية حسابات. لماذا مركز الهوية أفضل؟",
        questionEn:
          "A departing employee had users in eight accounts. Why is Identity Center better?",
        optionsAr: [
          "كلمات مرور أطول تلقائيا",
          "تعطيل واحد في الدليل يلغي وصوله لكل الحسابات فورا",
          "لا حاجة لمصادقة متعددة العوامل",
          "صلاحيات أوسع افتراضيا",
        ],
        optionsEn: [
          "Automatically longer passwords",
          "One disable in the directory revokes access to all accounts instantly",
          "No MFA needed",
          "Broader permissions by default",
        ],
        answer: 1,
        explanationAr: "الهوية المركزية تجعل الإلغاء عملية واحدة لا مطاردة.",
        explanationEn:
          "Central identity makes revocation one operation, not a hunt.",
      },
    ],
  },
];
