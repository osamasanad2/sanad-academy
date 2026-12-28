import type { CourseLesson } from "@/data/course-types";

export const azureUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "azure-cloud-model-global-infrastructure",
    titleAr:
      "ما Microsoft Azure؟ نموذج السحابة والمسؤولية المشتركة والبنية العالمية (Azure Cloud Model & Global Infrastructure)",
    titleEn:
      "What is Microsoft Azure? Cloud model, shared responsibility, and global infrastructure",
    summaryAr:
      "مدخل كورس Azure: الحوسبة السحابية (Cloud Computing) استئجار قدرات عند الطلب بدل شراء عتاد، وAzure منصة مايكروسوفت العالمية. ستفهم نماذج الخدمة (IaaS/PaaS/SaaS)، والمسؤولية المشتركة (Shared Responsibility)، والمناطق (Regions) ومناطق التوافر (Availability Zones) وأزواج المناطق (Region Pairs)، وكيف تختار منطقة بوعي قانوني وتقني ومالي.",
    summaryEn:
      "Course entry: cloud computing rents capability on demand instead of buying hardware, and Azure is Microsoft global platform. You will understand IaaS, PaaS, and SaaS, Shared Responsibility, Regions, Availability Zones, and Region Pairs, and how to choose a Region with legal, technical, and cost awareness.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview",
    prerequisitesAr: [
      "أساسيات حاسوب وشبكات: خادم (Server) وعنوان IP وزمن استجابة (Latency).",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Computer and networking basics: server, IP address, and latency.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "شرح الحوسبة السحابية ومزاياها: مرونة (Elasticity) ودفع عند الاستخدام (Pay-as-you-go).",
      "التمييز بين IaaS وPaaS وSaaS وحدود مسؤوليتك في كل نموذج.",
      "تطبيق المسؤولية المشتركة (Shared Responsibility) على سيناريوهات أمنية.",
      "وصف المناطق (Regions) ومناطق التوافر (Availability Zones) وأزواج المناطق (Region Pairs).",
      "اختيار منطقة بمعايير القرب وإقامة البيانات (Data Residency) والخدمات والسعر.",
    ],
    objectivesEn: [
      "Explain cloud computing: elasticity and pay-as-you-go.",
      "Distinguish IaaS, PaaS, SaaS and your boundary in each.",
      "Apply Shared Responsibility to security scenarios.",
      "Describe Regions, Availability Zones, and Region Pairs.",
      "Choose a Region by proximity, data residency, services, and price.",
    ],
    explanationAr: [
      "الحوسبة السحابية (Cloud Computing) تقديم موارد تقنية عبر الإنترنت عند الطلب بدفع بحسب الاستهلاك: آلة افتراضية لساعة، تخزين بالغيغابايت، قاعدة بيانات مُدارة (Managed Database). بدل شراء عتاد يستهلك رأس مال ويشيخ، تستأجر قدرة تتوسع مع ذروة الحمل وتنكمش في الهدوء، فتحول النفقات الرأسمالية (CapEx) إلى تشغيلية (OpEx) وتجرب أفكارًا في دقائق لا أشهر، مع وصول عالمي من أول يوم.",
      "نماذج الخدمة طيف مسؤولية: في البنية كخدمة (IaaS) مثل الآلات الافتراضية (Virtual Machines) تدير نظام التشغيل والتطبيق، وفي المنصة كخدمة (PaaS) مثل خدمة التطبيقات (App Service) تدير الشيفرة أساسًا، وفي البرمجيات كخدمة (SaaS) مثل Microsoft 365 تستخدم منتجًا جاهزًا. كلما صعدت الطيف قلّ تحكمك وقلّ عبء تشغيلك معًا، والقرار هندسي لا أيديولوجي.",
      "نموذج المسؤولية المشتركة (Shared Responsibility Model): مايكروسوفت مسؤولة عن أمن السحابة نفسها — مراكز البيانات والعتاد والمحاكاة الافتراضية — وأنت مسؤول عن الأمن داخل السحابة: بياناتك وهوياتك وتهيئاتك. حاوية تخزين (Storage Container) مفتوحة للعامة خطؤك لا خطأ مايكروسوفت، وفهم هذا الخط أساس كل قرار أمني لاحق في الكورس.",
      "البنية العالمية طبقات: منطقة (Region) جغرافية مثل West Europe، داخلها غالبًا ثلاث مناطق توافر (Availability Zones) وهي مراكز بيانات منفصلة كهربائيًا وشبكيًا، ولكثير من المناطق زوج منطقة (Region Pair) في الجغرافية نفسها للنسخ والاسترداد، إضافة إلى مناطق سيادية (Sovereign Regions) لمتطلبات حكومية خاصة. نشر تطبيقك عبر منطقتي توافر على الأقل أول خطوة توافر عالٍ (High Availability).",
    ],
    explanationEn: [
      "Cloud computing delivers IT resources over the internet on demand with pay-as-you-go pricing: a virtual machine for an hour, storage by the gigabyte, a managed database. Instead of buying aging capital hardware, you rent capacity that expands at peak and shrinks in quiet times, turning CapEx into OpEx and testing ideas in minutes, with global reach from day one.",
      "Service models form a responsibility spectrum: in IaaS such as Virtual Machines you manage the OS and app; in PaaS such as App Service you mostly manage code; in SaaS such as Microsoft 365 you use a finished product. Higher on the spectrum means less control and less operational burden together, and the choice is engineering, not ideology.",
      "The Shared Responsibility Model: Microsoft secures the cloud itself—data centers, hardware, virtualization—while you secure what is in the cloud: your data, identities, and configurations. A publicly open storage container is your fault, not Microsoft, and this line underlies every later security decision in the course.",
      "Global infrastructure is layered: a Region is a geography such as West Europe, usually holding three Availability Zones—electrically and network-isolated data centers—many Regions have a Region Pair in the same geography for replication and recovery, plus Sovereign Regions for special government needs. Deploying across at least two AZs is the first high-availability step.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار المنطقة قرار هندسي وقانوني (Choosing a Region)",
          en: "Choosing a Region: an engineering and legal decision",
        },
        paragraphs: {
          ar: [
            "اختيار المنطقة ليس ذوقًا: قربها من مستخدميك يحدد زمن الاستجابة (Latency)، وقوانين إقامة البيانات (Data Residency) قد تفرض بقاء بيانات المواطنين داخل حدود معينة، وبعض الخدمات تصل مناطق قبل أخرى، والأسعار تختلف بين المناطق للمورد نفسه. تطبيق عربي جمهوره في مصر والخليج يوازن بين منطقة قريبة كـUAE North وتوافر الخدمات وسعرها وزوجها للاسترداد. وثّق سبب اختيارك واجعل المنطقة متغير تهيئة لا قيمة مدفونة في الشيفرة، لأن نقل نظام كامل بين منطقتين لاحقًا مشروع بحد ذاته.",
          ],
          en: [
            "Region choice is not taste: proximity sets latency, data residency law may require citizen data to stay within borders, some services reach Regions before others, and prices differ by Region for the same resource. An Arabic app serving Egypt and the Gulf balances a nearby Region such as UAE North against service availability, price, and its recovery pair. Document your reasoning and make Region a configuration variable, not a value buried in code, because moving a whole system between Regions later is a project itself.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az account list-locations --query "[].{name:name,display:displayName}" --output table\naz vm list-skus --location uaenorth --resource-type virtualMachines --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: ما Microsoft Azure؟ نموذج السحابة والمسؤولية المشتركة والبنية العالمية.",
            en: "A runnable, reviewable practical example for: What is Microsoft Azure? Cloud model, shared responsibility, and global infrastructure.",
          },
          expectedOutput: "uaenorth  UAE North",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "تحقق من توافر الخدمة وحجم الآلة في منطقتك قبل التصميم؛ ليست كل خدمة في كل منطقة، والقرب وحده لا يكفي.",
            en: "Check service and VM-size availability in your Region before designing; not every service is in every Region, and proximity alone is not enough.",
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
                "IaaS مثل Virtual Machines",
                "تحكم كامل بنظام التشغيل وبرمجيات خاصة",
                "عبء تحديث وتحصين عليك",
              ],
              cellsEn: [
                "IaaS such as Virtual Machines",
                "Full OS control, custom software",
                "Patching and hardening are yours",
              ],
            },
            {
              cellsAr: [
                "PaaS مثل App Service",
                "نشر شيفرة بسرعة بلا إدارة خوادم",
                "تحكم أقل وتخصيص محدود",
              ],
              cellsEn: [
                "PaaS such as App Service",
                "Deploy code fast, no server management",
                "Less control, limited customization",
              ],
            },
            {
              cellsAr: [
                "SaaS مثل Microsoft 365",
                "وظيفة قياسية جاهزة كالبريد",
                "بياناتك لدى مزود ومرونة أقل",
              ],
              cellsEn: [
                "SaaS such as Microsoft 365",
                "Standard ready function like email",
                "Your data with a provider, less flexibility",
              ],
            },
            {
              cellsAr: [
                "منطقتا توافر على الأقل",
                "أي تطبيق إنتاجي يهمه التوافر",
                "كلفة موارد مضاعفة جزئيًا",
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
          ar: "المرونة والتوسع: لماذا السحابة أصلًا؟ (Elasticity)",
          en: "Elasticity and scaling: why cloud at all?",
        },
        paragraphs: {
          ar: [
            "المرونة (Elasticity) مطابقة الموارد للطلب لحظيًا: متجر إلكتروني يحتاج عشرة أضعاف القدرة يوم التخفيضات وجزءًا منها فجرًا. في مركز بيانات تقليدي تشتري لذروة العام فيخمل العتاد معظم الوقت، أو تشتري للمتوسط فتنهار في الذروة. Azure يكسر المقايضة بالتوسع التلقائي (Autoscale) ومجموعات مقياس الآلات (VM Scale Sets) التي ستدرسها في هذه الوحدة. لكن المرونة ليست سحرًا: تطبيق بحالة محلية على قرص آلة واحدة لا يتوسع أفقيًا، فصمم عديم الحالة (Stateless) قدر الإمكان.",
          ],
          en: [
            "Elasticity matches resources to demand moment by moment: an online store needs ten times the capacity on sale day and a fraction at dawn. Traditionally you buy for the yearly peak and hardware idles, or buy for the average and crash at peak. Azure breaks this with Autoscale and VM Scale Sets, studied in this unit. But elasticity is not magic: an app with local state on one VM disk cannot scale horizontally, so design stateless wherever possible.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az monitor autoscale list --resource-group rg-shop --output table\naz vmss list --resource-group rg-shop --query "[].{name:name,capacity:sku.capacity}"',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: ما Microsoft Azure؟ نموذج السحابة والمسؤولية المشتركة والبنية العالمية.",
            en: "A runnable, reviewable practical example for: What is Microsoft Azure? Cloud model, shared responsibility, and global infrastructure.",
          },
          expectedOutput: "shop-vmss  3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "اسأل دائمًا: لو اختفت منطقة توافر كاملة الآن، هل يستمر تطبيقي؟ إن كان الجواب لا، فمعماريتك لم تبدأ بعد.",
            en: "Always ask: if a whole Availability Zone vanished now, would my app survive? If not, your architecture has not started yet.",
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
            "طبّق الخط الفاصل: قرص معطوب في مركز بيانات مايكروسوفت مسؤوليتها، وكلمة مرور ضعيفة لحسابك مسؤوليتك، وتحديث نظام تشغيل آلة افتراضية مسؤوليتك لأنه IaaS، بينما تحديث محرك قاعدة Azure SQL المُدارة تتقاسمانه بجدولة تختارها. كل خدمة تنقل الخط قليلًا، وقراءة وثائق الخدمة تعني معرفة أين يقف الخط فيها. أخطر سوء فهم: «نقلنا للسحابة فأصبحنا آمنين»؛ أغلب اختراقات السحابة تهيئات خاطئة من العميل: تخزين عام، صلاحيات مفرطة، أسرار مسربة في مستودع شيفرة.",
          ],
          en: [
            "Apply the line: a failed disk in a Microsoft data center is Microsoft responsibility; a weak password is yours; patching a VM operating system is yours because it is IaaS, while Azure SQL engine patching is shared on a schedule you choose. Every service moves the line a little, and reading its docs means knowing where it sits. The dangerous misunderstanding is we moved to cloud so we are secure; most cloud breaches are customer misconfigurations: public storage, excessive permissions, secrets leaked in a code repository.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "publicStorageContainer": "customer",\n  "dataCenterPowerFailure": "microsoft",\n  "vmOsPatching": "customer",\n  "paasRuntimePatching": "microsoft"\n}',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: ما Microsoft Azure؟ نموذج السحابة والمسؤولية المشتركة والبنية العالمية.",
            en: "A runnable, reviewable practical example for: What is Microsoft Azure? Cloud model, shared responsibility, and global infrastructure.",
          },
          expectedOutput: "customer / microsoft",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "راجع كل مورد تنشئه بسؤال: من يراه ومن يصله؟ الافتراضي الآمن مغلق، والفتح قرار واعٍ موثق.",
            en: "Review every resource: who can see and reach it? The safe default is closed; opening is a conscious, documented decision.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: السحابة آمنة تلقائيًا",
          en: "Mistake: cloud is automatically secure",
        },
        body: {
          ar: "مايكروسوفت تحمي البنية، وتهيئاتك وهوياتك وبياناتك مسؤوليتك؛ حاوية عامة واحدة تكفي لتسريب.",
          en: "Microsoft protects infrastructure; your configurations, identities, and data are yours—one public container is enough to leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: آلة واحدة في منطقة توافر واحدة للإنتاج",
          en: "Mistake: one VM in one AZ for production",
        },
        body: {
          ar: "عطل منطقة توافر أو صيانة يسقط تطبيقك كله؛ وزّع على منطقتين على الأقل من اليوم الأول.",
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
          ar: "تمرين: خريطة مسؤولية لمتجر إلكتروني (Responsibility Map)",
          en: "Exercise: responsibility map for an online store",
        },
        prompt: {
          ar: "متجر على آلات افتراضية وقاعدة Azure SQL وملفات Blob Storage: صنّف ثماني مهام أمنية بين مايكروسوفت والعميل ومشتركة مع تعليل.",
          en: "A store on VMs, Azure SQL, and Blob Storage: classify eight security tasks as Microsoft, customer, or shared, with reasons.",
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
          code: "cat <<'EOF'\nMicrosoft: data-center power, hypervisor patching, disk disposal\nCustomer:  Entra ID MFA, storage access, VM OS patching\nShared:    Azure SQL maintenance window, encryption key choices\nEOF",
          explanation: {
            ar: "خريطة مسؤولية مختصرة لمتجر نموذجي.",
            en: "A compact responsibility map for a typical store.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر منطقة لثلاثة منتجات (Choose Regions)",
          en: "Exercise: choose Regions for three products",
        },
        prompt: {
          ar: "تطبيق توصيل في القاهرة، ومنصة بنكية أوروبية، ولعبة عالمية: اختر منطقة لكل منتج وبرر بثلاثة معايير.",
          en: "A Cairo delivery app, a European banking platform, and a global game: pick a Region for each and justify with three criteria.",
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
          code: "cat <<'EOF'\nCairo delivery -> nearest Region (latency), check services\nEU banking     -> EU Region (data residency), multi-AZ\nGlobal game    -> multi-Region + Front Door edge caching\nEOF",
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
      "مايكروسوفت تحمي السحابة، وأنت تحمي ما داخلها.",
      "المنطقة (Region) تضم مناطق توافر (AZs) ولها زوج للاسترداد.",
      "منطقتا توافر حد أدنى لأي إنتاج جاد.",
    ],
    takeawaysEn: [
      "Cloud is flexible on-demand rental, not hardware purchase.",
      "IaaS, PaaS, SaaS form a control-versus-burden spectrum.",
      "Microsoft secures the cloud; you secure what is in it.",
      "A Region holds AZs and has a pair for recovery.",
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
          ar: "جغرافية مستقلة تضم مراكز بيانات Azure.",
          en: "An independent geography containing Azure data centers.",
        },
      },
      {
        term: "منطقة توافر (Availability Zone)",
        definition: {
          ar: "مركز بيانات أو أكثر معزول كهربائيًا وشبكيًا داخل منطقة.",
          en: "One or more isolated data centers within a Region.",
        },
      },
      {
        term: "زوج منطقة (Region Pair)",
        definition: {
          ar: "منطقتان مقترنتان في جغرافية واحدة للنسخ والاسترداد.",
          en: "Two paired Regions in one geography for replication and recovery.",
        },
      },
      {
        term: "مسؤولية مشتركة (Shared Responsibility)",
        definition: {
          ar: "تقسيم أمن السحابة بين مايكروسوفت والعميل.",
          en: "Splitting cloud security between Microsoft and the customer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Azure CLI: explore global infrastructure\naz account list-locations --output table\naz account show --query "{name:name,tenant:tenantId}"',
    quiz: [
      {
        questionAr:
          "تسربت بيانات عملاء من حاوية Blob جعلها فريقك عامة بالخطأ. من المسؤول وفق المسؤولية المشتركة؟",
        questionEn:
          "Customer data leaked from a Blob container your team made public. Who is responsible under shared responsibility?",
        optionsAr: [
          "العميل: تهيئة الوصول داخل السحابة مسؤوليته",
          "مايكروسوفت لأنها تملك مراكز البيانات",
          "لا أحد، فالسحابة آمنة افتراضيًا",
          "مزود الإنترنت",
        ],
        optionsEn: [
          "The customer: access configuration in the cloud is theirs",
          "Microsoft because it owns the data centers",
          "Nobody, cloud is secure by default",
          "The internet provider",
        ],
        answer: 0,
        explanationAr:
          "مايكروسوفت تحمي البنية، وسياسات الوصول لبياناتك مسؤوليتك.",
        explanationEn:
          "Microsoft protects infrastructure; access policies for your data are yours.",
      },
      {
        questionAr:
          "تطبيق إنتاجي على آلة واحدة في منطقة توافر واحدة سقط عند عطلها. الإصلاح المعماري الأول؟",
        questionEn:
          "A production app on one VM in one AZ fell when it failed. First architectural fix?",
        optionsAr: [
          "آلة أكبر في نفس المنطقة",
          "توزيع التطبيق على منطقتي توافر على الأقل خلف موازن حمل",
          "نسخة احتياطية أسبوعية فقط",
          "نقل التطبيق لمنطقة أبعد",
        ],
        optionsEn: [
          "A bigger VM in the same AZ",
          "Spread the app across at least two AZs behind a load balancer",
          "Only a weekly backup",
          "Move the app to a farther Region",
        ],
        answer: 1,
        explanationAr: "التوافر يُبنى بتعدد مناطق التوافر لا بحجم آلة واحدة.",
        explanationEn:
          "Availability is built from multiple AZs, not one big VM.",
      },
      {
        questionAr:
          "شركة تريد نشر شيفرتها دون إدارة نظام تشغيل أو تحديثاته مع تحكم معقول. النموذج الأنسب؟",
        questionEn:
          "A company wants to deploy code without managing an OS or patches, with reasonable control. Best model?",
        optionsAr: [
          "بنية كخدمة (IaaS) بآلات خام",
          "شراء عتاد محلي",
          "منصة كخدمة (PaaS) مثل App Service",
          "برمجيات كخدمة (SaaS) لا تقبل شيفرتها",
        ],
        optionsEn: [
          "IaaS with raw VMs",
          "Buying local hardware",
          "Platform as a Service (PaaS) such as App Service",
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
          "الأسرع دائمًا مهما كان القانون",
          "تخزين البيانات على أجهزة الموظفين",
          "تشفير البيانات ثم تجاهل القانون",
          "منطقة داخل الحدود القانونية ولو أبطأ قليلًا، مع توثيق المقايضة",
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
    slug: "azure-subscriptions-management-groups-resource-groups",
    titleAr:
      "الاشتراكات ومجموعات الإدارة ومجموعات الموارد ومدير الموارد (Subscriptions, Management Groups, Resource Groups & ARM)",
    titleEn:
      "Subscriptions, management groups, resource groups, and Azure Resource Manager",
    summaryAr:
      "كيف تُنظم Azure إداريًا وماليًا: مستأجر (Tenant) واشتراكات (Subscriptions) ومجموعات إدارة (Management Groups) ومجموعات موارد (Resource Groups)، ومدير موارد Azure (Azure Resource Manager) الذي ينفذ كل عملية، مع الوسوم (Tags) والأقفال (Locks) ونقل الموارد وحذفها بأمان.",
    summaryEn:
      "How Azure is organized administratively and financially: Tenant, Subscriptions, Management Groups, and Resource Groups, plus Azure Resource Manager executing every operation, with Tags, Locks, and safe resource move and deletion.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/governance/management-groups/overview",
    prerequisitesAr: [
      "أساسيات حاسوب وشبكات: خادم (Server) وعنوان IP وزمن استجابة (Latency).",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Computer and networking basics: server, IP address, and latency.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "رسم التسلسل: مستأجر (Tenant) ثم مجموعات إدارة ثم اشتراكات ثم مجموعات موارد ثم موارد.",
      "اختيار حدود اشتراك لأسباب فوترة وحدود حصص (Quotas) وبيئات.",
      "استخدام مجموعات الموارد (Resource Groups) وحدة دورة حياة وصلاحيات وكلفة.",
      "شرح دور مدير الموارد (ARM) والقوالب والعمليات الإعلانية (Declarative).",
      "تطبيق وسوم (Tags) وأقفال (Locks) لمنع الحذف والتعديل العرضي.",
    ],
    objectivesEn: [
      "Draw the hierarchy: Tenant, management groups, subscriptions, resource groups, resources.",
      "Choose subscription boundaries for billing, quotas, and environments.",
      "Use resource groups as lifecycle, permission, and cost units.",
      "Explain ARM, templates, and declarative operations.",
      "Apply Tags and Locks to prevent accidental deletion and change.",
    ],
    explanationAr: [
      "كل منظمة في Azure تبدأ بمستأجر Microsoft Entra (Tenant): حدود هوية واحدة تضم المستخدمين والمجموعات. تحت المستأجر تُرتب الاشتراكات (Subscriptions) في مجموعات إدارة (Management Groups) هرمية تصل لستة مستويات، فتُورث السياسات والصلاحيات نزولًا. الاشتراك حدود فوترة وحصص وثقة: فاتورة واحدة وحدود موارد ومسؤولون، لذلك تفصل الشركات الإنتاج عن التطوير وعن التجربة باشتراكات مستقلة.",
      "مجموعة الموارد (Resource Group) حاوية منطقية لموارد تتشارك دورة حياة: تطبيق وشبكته وقاعدته وتخزينه يعيشون ويموتون معًا. المورد ينتمي لمجموعة واحدة، ويمكن أن تختلف مناطق الموارد داخلها عن منطقة المجموعة نفسها التي تحفظ بياناتها الوصفية. حذف المجموعة يحذف كل ما فيها، وهي قوة خطرة وميزة تنظيف للبيئات المؤقتة معًا، وتُستخدم أيضًا نطاقًا للصلاحيات والكلفة والسياسات.",
      "مدير موارد Azure (Azure Resource Manager - ARM) طبقة الإدارة التي تمر عبرها كل عملية: البوابة وCLI وPowerShell والقوالب كلها تترجم لطلبات ARM موثقة ومفوضة ومسجلة في سجل النشاط (Activity Log). ARM إعلاني (Declarative): تصف الحالة المطلوبة فيقارن ويطبق الفرق، وهو أساس البنية ككود (Infrastructure as Code) بقوالب ARM وBicep التي ستدرسها لاحقًا.",
      "الوسوم (Tags) أزواج مفتاح وقيمة على الموارد والمجموعات والاشتراكات: بيئة ومالك ومركز كلفة ومشروع، وهي لغة تقارير الكلفة والحوكمة. الأقفال (Resource Locks) نوعان: عدم حذف (CanNotDelete) وقراءة فقط (ReadOnly)، وتُورث نزولًا وتتجاوز حتى صلاحيات المالك في الحذف، فتحمي موارد الإنتاج من خطأ بشري واحد، مع الانتباه أن قفل القراءة فقط قد يعيق عمليات مشروعة كسرد مفاتيح التخزين.",
    ],
    explanationEn: [
      "Every Azure organization starts with a Microsoft Entra Tenant: one identity boundary holding users and groups. Subscriptions are arranged under hierarchical Management Groups up to six levels, inheriting policies and permissions downward. A subscription is a billing, quota, and trust boundary—one invoice, resource limits, administrators—so companies separate production, development, and sandbox into distinct subscriptions.",
      "A Resource Group is a logical container for resources sharing a lifecycle: an app, its network, database, and storage live and die together. A resource belongs to exactly one group, and resources may sit in different Regions than the group metadata. Deleting the group deletes everything inside—a dangerous power and a cleanup feature for temporary environments—and it also serves as a scope for permissions, cost, and policy.",
      "Azure Resource Manager (ARM) is the management layer every operation passes through: portal, CLI, PowerShell, and templates all become authenticated, authorized ARM requests recorded in the Activity Log. ARM is declarative: you describe desired state and it diffs and applies, the foundation of Infrastructure as Code with ARM templates and Bicep studied later.",
      "Tags are key-value pairs on resources, groups, and subscriptions—environment, owner, cost center, project—the language of cost reporting and governance. Resource Locks come in CanNotDelete and ReadOnly, inherit downward, and override even owner deletion, protecting production from one human mistake, while ReadOnly can block legitimate operations such as listing storage keys.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم حدود الاشتراكات (Subscription Design)",
          en: "Designing subscription boundaries",
        },
        paragraphs: {
          ar: [
            "الاشتراك الواحد لكل شيء يبدو بسيطًا حتى تختلط فاتورة الإنتاج بتجارب المطورين وتصطدم بحصة واحدة. النمط الناضج: اشتراكات منفصلة للإنتاج وغير الإنتاج وبيئة التجربة (Sandbox) والخدمات المشتركة كالشبكة والهوية، تحت مجموعات إدارة تعكس بنية الشركة. كل اشتراك جديد يرث سياسات مجموعته فورًا، فيصبح إنشاء بيئة آمنة عملية روتينية لا مشروعًا. وحدود الحصص (Quotas) لكل اشتراك ومنطقة، فطلب رفعها مبكرًا جزء من تخطيط الإطلاق.",
          ],
          en: [
            "One subscription for everything looks simple until production billing mixes with developer experiments and one quota blocks all. The mature pattern: separate subscriptions for production, non-production, sandbox, and shared services such as networking and identity, under management groups mirroring the company. Each new subscription inherits its group policies instantly, making a safe environment routine, not a project. Quotas apply per subscription and Region, so requesting increases early is part of launch planning.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az account list --output table\naz account management-group list --output table\naz group list --query "[].{name:name,location:location}" --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الاشتراكات ومجموعات الإدارة ومجموعات الموارد ومدير الموارد.",
            en: "A runnable, reviewable practical example for: Subscriptions, management groups, resource groups, and Azure Resource Manager.",
          },
          expectedOutput: "rg-shop-prod  uaenorth",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "سمِّ الموارد باتفاقية ثابتة تتضمن البيئة والمنطقة والغرض؛ الاسم الجيد وثيقة مجانية.",
            en: "Name resources with a fixed convention including environment, Region, and purpose; a good name is free documentation.",
          },
        },
        table: {
          title: {
            ar: "قرار: أين تضع الحد؟ (Decision: Where Is the Boundary?)",
            en: "Decision: where do you draw the boundary?",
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
                "اشتراك مستقل",
                "بيئة أو فاتورة أو حد ثقة مختلف",
                "إدارة وسياسات أكثر",
              ],
              cellsEn: [
                "Separate subscription",
                "Different environment, invoice, or trust boundary",
                "More management and policy",
              ],
            },
            {
              cellsAr: [
                "مجموعة موارد واحدة",
                "موارد تتشارك دورة حياة تطبيق",
                "حذفها يحذف الكل",
              ],
              cellsEn: [
                "One resource group",
                "Resources sharing an app lifecycle",
                "Deleting it deletes all",
              ],
            },
            {
              cellsAr: [
                "مجموعة إدارة",
                "سياسات وصلاحيات لاشتراكات كثيرة",
                "هرمية يجب تصميمها مبكرًا",
              ],
              cellsEn: [
                "Management group",
                "Policies and permissions for many subscriptions",
                "Hierarchy must be designed early",
              ],
            },
            {
              cellsAr: [
                "وسوم (Tags)",
                "تقارير كلفة ومالك وبيئة",
                "لا تفرض نفسها بلا سياسة",
              ],
              cellsEn: [
                "Tags",
                "Cost, owner, environment reporting",
                "Do not enforce themselves without policy",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مجموعات الموارد ودورة الحياة (Resource Group Lifecycle)",
          en: "Resource groups and lifecycle",
        },
        paragraphs: {
          ar: [
            "اجمع في مجموعة واحدة ما يُنشر ويُحدّث ويُحذف معًا، وافصل ما تختلف دورة حياته: قاعدة بيانات الإنتاج لا تعيش في مجموعة بيئة تجربة تُحذف أسبوعيًا. نقل الموارد بين المجموعات والاشتراكات ممكن لمعظم الأنواع مع قيود وفحص تبعيات، ويغير معرف المورد (Resource ID) فينكسر ما يشير إليه نصيًا. وبعد الحذف تبقى بعض الموارد في حذف ناعم (Soft Delete) قابلة للاسترداد فترة، كخزائن المفاتيح وحسابات التخزين.",
          ],
          en: [
            "Group together what deploys, updates, and deletes together; separate differing lifecycles: a production database does not belong in a sandbox group deleted weekly. Moving resources between groups and subscriptions works for most types with constraints and dependency checks, and changes the Resource ID, breaking textual references. After deletion some resources remain in soft delete, recoverable for a period, such as key vaults and storage accounts.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az group create --name rg-shop-prod --location uaenorth \\\n  --tags env=prod owner=shop-team cost-center=cc-100\naz lock create --name protect-prod --lock-type CanNotDelete \\\n  --resource-group rg-shop-prod",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الاشتراكات ومجموعات الإدارة ومجموعات الموارد ومدير الموارد.",
            en: "A runnable, reviewable practical example for: Subscriptions, management groups, resource groups, and Azure Resource Manager.",
          },
          expectedOutput: "rg-shop-prod  Succeeded",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "ضع قفل عدم حذف على مجموعات الإنتاج، واختبر الحذف في بيئة تجربة لا في الإنتاج.",
            en: "Put a CanNotDelete lock on production groups, and test deletion in sandbox, never production.",
          },
        },
      },
      {
        title: {
          ar: "ARM وسجل النشاط والتدقيق (ARM & Activity Log)",
          en: "ARM, activity log, and audit",
        },
        paragraphs: {
          ar: [
            "لأن كل عملية تمر عبر ARM، يصبح سجل النشاط (Activity Log) شاهدًا كاملًا: من أنشأ أو حذف أو عدّل ماذا ومتى ومن أي عنوان. عند حادث، أول سؤال «ما الذي تغير؟» يجيب عنه السجل قبل التخمين. وعمليات ARM متزامنة أو طويلة بمعرف تتبع، وفشل نشر قالب يترك موارد جزئية يجب فهمها لا تجاهلها. احتفاظ السجل الافتراضي محدود، فصدّره إلى Log Analytics أو تخزين للتدقيق الطويل كما ستتعلم في وحدة المراقبة.",
          ],
          en: [
            "Because every operation passes through ARM, the Activity Log is a complete witness: who created, deleted, or changed what, when, and from where. In an incident, what changed is answered by the log before guessing. ARM operations are synchronous or long-running with tracking IDs, and a failed template deployment leaves partial resources to understand, not ignore. Default log retention is limited, so export to Log Analytics or storage for long audit, as learned in the observability unit.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az monitor activity-log list --resource-group rg-shop-prod \\\n  --offset 7d --query "[].{op:operationName.value,caller:caller,status:status.value}" \\\n  --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الاشتراكات ومجموعات الإدارة ومجموعات الموارد ومدير الموارد.",
            en: "A runnable, reviewable practical example for: Subscriptions, management groups, resource groups, and Azure Resource Manager.",
          },
          expectedOutput:
            "Microsoft.Resources/subscriptions/resourceGroups/write  Succeeded",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "صلاحية قراءة سجل النشاط واسعة افتراضيًا؛ راجع من يرى عمليات بيئتك الحساسة.",
            en: "Activity Log read access is broad by default; review who can see operations in sensitive environments.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء في اشتراك ومجموعة واحدة",
          en: "Mistake: everything in one subscription and group",
        },
        body: {
          ar: "تختلط الفواتير والصلاحيات ودورات الحياة، وحذف واحد قد يمحو الإنتاج مع التجربة.",
          en: "Billing, permissions, and lifecycles mix, and one deletion can erase production with sandbox.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على الوسوم دون سياسة إلزام",
          en: "Mistake: relying on tags without enforcing policy",
        },
        body: {
          ar: "وسم ناقص واحد يفسد تقرير كلفة شهرًا كاملًا؛ الزم الوسوم بسياسة Azure Policy.",
          en: "One missing tag corrupts a month of cost reporting; enforce tags with Azure Policy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفل قراءة فقط على كل شيء",
          en: "Mistake: ReadOnly lock on everything",
        },
        body: {
          ar: "يعيق عمليات مشروعة كتدوير الأسرار وسرد المفاتيح؛ استخدم عدم الحذف غالبًا.",
          en: "It blocks legitimate operations like secret rotation and key listing; prefer CanNotDelete usually.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم هرمية شركة ناشئة (Design a Hierarchy)",
          en: "Exercise: design a startup hierarchy",
        },
        prompt: {
          ar: "شركة بمنتجين وبيئتي إنتاج وتطوير وتجربة حرة: ارسم مجموعات إدارة واشتراكات ومجموعات موارد ووسومًا إلزامية.",
          en: "A company with two products, production and development, and a free sandbox: draw management groups, subscriptions, resource groups, and mandatory tags.",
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
          code: "cat <<'EOF'\nTenant\n  MG: platform -> sub-shared (network, identity)\n  MG: workloads -> sub-prod, sub-dev, sub-sandbox\nTags required: env, owner, cost-center, project\nEOF",
          explanation: {
            ar: "هرمية تفصل الثقة والفوترة ودورة الحياة.",
            en: "A hierarchy separating trust, billing, and lifecycle.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احمِ مجموعة إنتاج ونظّف تجربة (Protect & Clean)",
          en: "Exercise: protect production, clean sandbox",
        },
        prompt: {
          ar: "بأوامر CLI: أنشئ مجموعة تجربة بوسوم، ضع قفل عدم حذف على إنتاج، ثم احذف التجربة بعد إزالة قفلها إن وجد.",
          en: "With CLI: create a tagged sandbox group, lock production against deletion, then delete sandbox after removing any lock.",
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
          code: "az group create -n rg-sandbox -l uaenorth --tags env=sandbox owner=me\naz lock create -n protect --lock-type CanNotDelete -g rg-shop-prod\naz group delete -n rg-sandbox --yes --no-wait",
          explanation: {
            ar: "حماية إنتاج وتنظيف تجربة بأوامر قابلة للأتمتة.",
            en: "Production protection and sandbox cleanup with automatable commands.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المستأجر حدود الهوية، والاشتراك حدود الفوترة والثقة.",
      "مجموعة الموارد وحدة دورة حياة وصلاحيات وكلفة.",
      "كل عملية تمر عبر ARM وتُسجل في سجل النشاط.",
      "الوسوم لغة الكلفة، والأقفال حماية من الخطأ البشري.",
      "صمم الهرمية مبكرًا؛ إعادة ترتيبها لاحقًا مؤلمة.",
    ],
    takeawaysEn: [
      "Tenant is the identity boundary; subscription is billing and trust.",
      "Resource group is a lifecycle, permission, and cost unit.",
      "Every operation passes through ARM and is logged.",
      "Tags are the cost language; locks guard human error.",
      "Design the hierarchy early; rearranging later hurts.",
    ],
    glossary: [
      {
        term: "مستأجر (Tenant)",
        definition: {
          ar: "حدود هوية Microsoft Entra لمنظمة واحدة.",
          en: "Microsoft Entra identity boundary for one organization.",
        },
      },
      {
        term: "اشتراك (Subscription)",
        definition: {
          ar: "حدود فوترة وحصص وثقة داخل المستأجر.",
          en: "Billing, quota, and trust boundary inside a tenant.",
        },
      },
      {
        term: "مجموعة إدارة (Management Group)",
        definition: {
          ar: "حاوية هرمية لاشتراكات تورث السياسات والصلاحيات.",
          en: "Hierarchical container of subscriptions inheriting policy and permissions.",
        },
      },
      {
        term: "مجموعة موارد (Resource Group)",
        definition: {
          ar: "حاوية منطقية لموارد تتشارك دورة حياة.",
          en: "Logical container for resources sharing a lifecycle.",
        },
      },
      {
        term: "مدير الموارد (Azure Resource Manager)",
        definition: {
          ar: "طبقة الإدارة الإعلانية لكل عمليات Azure.",
          en: "Declarative management layer for all Azure operations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: inspect organization hierarchy\naz account show --output table\naz group list --output table\naz tag list --resource-id $(az group show -n rg-shop-prod --query id -o tsv)",
    quiz: [
      {
        questionAr:
          "فريق تجربة حذف بالخطأ مجموعة موارد فيها قاعدة إنتاج لأنها شاركت مجموعة التطبيق التجريبي. الدرس المعماري؟",
        questionEn:
          "A sandbox team deleted a resource group containing the production database because it shared the trial app group. Architectural lesson?",
        optionsAr: [
          "امنع الحذف من البوابة فقط",
          "افصل دورات الحياة والبيئات بمجموعات واشتراكات مستقلة مع أقفال حماية",
          "سمِّ المجموعة باسم أطول",
          "انسخ القاعدة يوميًا فقط",
        ],
        optionsEn: [
          "Block deletion only in the portal",
          "Separate lifecycles and environments into distinct groups and subscriptions with protective locks",
          "Give the group a longer name",
          "Only back up the database daily",
        ],
        answer: 1,
        explanationAr:
          "مجموعة الموارد وحدة حذف، فلا تخلط فيها ما يموت أسبوعيًا بما يجب أن يعيش.",
        explanationEn:
          "A resource group is a deletion unit; never mix what dies weekly with what must live.",
      },
      {
        questionAr:
          "مدير مالي يريد فاتورة منفصلة وحدود حصص مستقلة لقسم جديد مع سياسات الشركة نفسها. الحل؟",
        questionEn:
          "Finance wants a separate invoice and independent quotas for a new department with the same company policies. Solution?",
        optionsAr: [
          "مجموعة موارد جديدة فقط",
          "مستأجر جديد منفصل تمامًا",
          "وسم كلفة جديد فقط",
          "اشتراك جديد تحت مجموعة الإدارة نفسها فيرث السياسات",
        ],
        optionsEn: [
          "Only a new resource group",
          "A completely separate new tenant",
          "Only a new cost tag",
          "A new subscription under the same management group, inheriting policies",
        ],
        answer: 3,
        explanationAr:
          "الاشتراك حدود الفوترة والحصص، ومجموعة الإدارة تورث السياسات.",
        explanationEn:
          "Subscription is the billing and quota boundary; management group inherits policy.",
      },
      {
        questionAr: "من حذف آلة الإنتاج أمس؟ أين تجد الجواب الموثوق أولًا؟",
        questionEn:
          "Who deleted the production VM yesterday? Where is the trusted answer first?",
        optionsAr: [
          "سجل النشاط (Activity Log) عبر عمليات ARM",
          "ذاكرة الفريق",
          "فاتورة الشهر",
          "اسم الآلة",
        ],
        optionsEn: [
          "The Activity Log of ARM operations",
          "Team memory",
          "Monthly invoice",
          "The VM name",
        ],
        answer: 0,
        explanationAr: "كل عملية إدارة تمر عبر ARM وتُسجل بمن ومتى وماذا.",
        explanationEn:
          "Every management operation passes through ARM and records who, when, and what.",
      },
      {
        questionAr:
          "مورد إنتاج يجب ألا يُحذف عرضيًا لكن فريقه يحتاج تعديل إعداداته يوميًا. القفل الأنسب؟",
        questionEn:
          "A production resource must not be accidentally deleted but its team edits settings daily. Best lock?",
        optionsAr: [
          "قفل قراءة فقط (ReadOnly)",
          "لا قفل، الثقة تكفي",
          "قفل عدم حذف (CanNotDelete)",
          "حذف صلاحيات الفريق كلها",
        ],
        optionsEn: [
          "ReadOnly lock",
          "No lock, trust is enough",
          "CanNotDelete lock",
          "Remove all team permissions",
        ],
        answer: 2,
        explanationAr: "عدم الحذف يحمي من الحذف ويسمح بالتعديل المشروع.",
        explanationEn:
          "CanNotDelete prevents deletion while allowing legitimate change.",
      },
    ],
  },
  {
    slug: "azure-entra-id-rbac-managed-identities",
    titleAr:
      "الهوية والوصول: Microsoft Entra ID والتحكم بالوصول RBAC والهويات المُدارة (Entra ID, RBAC & Managed Identities)",
    titleEn:
      "Identity and access: Microsoft Entra ID, RBAC, and managed identities",
    summaryAr:
      "قلب أمن Azure: Microsoft Entra ID للمصادقة (Authentication)، والتحكم بالوصول القائم على الأدوار (RBAC) للتفويض (Authorization)، والمصادقة متعددة العوامل (MFA) والوصول المشروط (Conditional Access)، والهويات المُدارة (Managed Identities) التي تلغي الأسرار من الشيفرة.",
    summaryEn:
      "The heart of Azure security: Microsoft Entra ID for authentication, role-based access control (RBAC) for authorization, MFA and Conditional Access, and Managed Identities that remove secrets from code.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/entra/fundamentals/what-is-entra",
    prerequisitesAr: [
      "أساسيات حاسوب وشبكات: خادم (Server) وعنوان IP وزمن استجابة (Latency).",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Computer and networking basics: server, IP address, and latency.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "التمييز بين المصادقة (Authentication) والتفويض (Authorization).",
      "منح أدوار RBAC بأقل صلاحية (Least Privilege) على النطاق الصحيح.",
      "تفعيل MFA وسياسات وصول مشروط (Conditional Access) بلا قفل الفريق خارجًا.",
      "استخدام هويات مُدارة (Managed Identities) بدل أسرار في الشيفرة.",
      "تدقيق من يملك ماذا بمراجعات وصول (Access Reviews) وإدارة امتياز (PIM).",
    ],
    objectivesEn: [
      "Distinguish authentication from authorization.",
      "Grant RBAC roles with least privilege at the right scope.",
      "Enable MFA and Conditional Access without locking the team out.",
      "Use Managed Identities instead of secrets in code.",
      "Audit who owns what with Access Reviews and PIM.",
    ],
    explanationAr: [
      "Microsoft Entra ID خدمة الهوية السحابية: مستخدمون ومجموعات وكيانات خدمة (Service Principals) وهويات مُدارة، مع تسجيل دخول موحد (Single Sign-On) ومصادقة متعددة العوامل (MFA). المصادقة تجيب «من أنت؟» والتفويض يجيب «ماذا تستطيع؟»، والخلط بينهما مصدر ثغرات: مستخدم موثق بقوة بصلاحية مالك على كل شيء ما زال خطرًا. الهوية هي محيط الأمن الجديد؛ لا شبكة داخلية آمنة ضمنيًا.",
      "التحكم بالوصول القائم على الأدوار (RBAC) يمنح دورًا — مجموعة أذونات كقارئ (Reader) أو مساهم (Contributor) أو مالك (Owner) أو أدوار متخصصة — لهوية على نطاق (Scope): مجموعة إدارة أو اشتراك أو مجموعة موارد أو مورد واحد، ويُورث نزولًا. القاعدة الذهبية أقل صلاحية (Least Privilege): أضيق دور على أضيق نطاق لأقصر مدة، وامنح للمجموعات لا للأفراد حتى يدخل الموظف ويخرج بتغيير عضوية واحدة.",
      "الوصول المشروط (Conditional Access) سياسات تقرر عند كل تسجيل دخول بحسب الإشارات: المستخدم والجهاز والموقع ومخاطر تسجيل الدخول (Sign-in Risk)، فتفرض MFA أو جهازًا متوافقًا أو تحظر دولًا لا تعمل فيها. وإدارة الهوية المميزة (Privileged Identity Management - PIM) تجعل الأدوار الخطرة مؤهلة لا دائمة: تفعيل مؤقت بموافقة وسبب وتدقيق، فتختفي صلاحية المالك الدائمة التي يصطادها المهاجمون.",
      "الهوية المُدارة (Managed Identity) هوية يديرها Azure لموردك: تطبيقك يحصل على رمز وصول (Access Token) من بيئته دون سر مخزن في شيفرة أو إعدادات، فيتصل بقاعدة البيانات وخزنة المفاتيح والتخزين بصلاحيات RBAC. نوعان: معينة النظام (System-assigned) تموت مع المورد، ومعينة المستخدم (User-assigned) مستقلة تُشارك بين موارد. كل سر يختفي من الشيفرة هو تسريب لن يحدث أبدًا.",
    ],
    explanationEn: [
      "Microsoft Entra ID is the cloud identity service: users, groups, service principals, and managed identities, with single sign-on and MFA. Authentication answers who are you; authorization answers what can you do, and confusing them breeds holes: a strongly authenticated user with Owner everywhere is still a risk. Identity is the new security perimeter; no internal network is implicitly safe.",
      "Role-based access control (RBAC) grants a role—a permission set such as Reader, Contributor, Owner, or specialized roles—to an identity at a scope: management group, subscription, resource group, or single resource, inherited downward. The golden rule is least privilege: narrowest role, narrowest scope, shortest duration, granted to groups not individuals so joiners and leavers change one membership.",
      "Conditional Access policies decide at each sign-in from signals—user, device, location, sign-in risk—requiring MFA or a compliant device or blocking countries you do not operate in. Privileged Identity Management (PIM) makes dangerous roles eligible, not permanent: just-in-time activation with approval, reason, and audit, removing the standing Owner access attackers hunt.",
      "A Managed Identity is an Azure-managed identity for your resource: your app obtains an access token from its environment with no secret in code or config, reaching databases, key vaults, and storage under RBAC. Two kinds: system-assigned dies with the resource; user-assigned is independent and shareable. Every secret removed from code is a leak that will never happen.",
    ],
    sections: [
      {
        title: {
          ar: "أدوار مدمجة ومتخصصة ونطاقات (Built-in Roles & Scopes)",
          en: "Built-in and specialized roles and scopes",
        },
        paragraphs: {
          ar: [
            "المالك (Owner) يمنح الصلاحيات نفسها، والمساهم (Contributor) يدير الموارد دون منح وصول، والقارئ (Reader) يرى فقط، ومسؤول وصول المستخدم (User Access Administrator) يدير RBAC دون الموارد. لكن الأدوار المتخصصة أدق: مساهم آلة افتراضية، قارئ مراقبة، مسؤول نسخ احتياطي. امنح على مجموعة موارد التطبيق لا الاشتراك كله، واختبر بصلاحياتك الفعالة قبل أن تطلب رفعها، وتذكر أن أذونات مستوى البيانات (Data Plane) كقراءة أسرار الخزنة منفصلة عن مستوى الإدارة (Management Plane).",
          ],
          en: [
            "Owner can grant access itself, Contributor manages resources without granting access, Reader only views, and User Access Administrator manages RBAC without resources. Specialized roles are finer: Virtual Machine Contributor, Monitoring Reader, Backup Operator. Grant on the app resource group, not the whole subscription, check your effective permissions before asking for more, and remember data-plane permissions such as reading vault secrets are separate from the management plane.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az role assignment create --assignee-object-id $GROUP_ID \\\n  --role "Contributor" --scope /subscriptions/$SUB/resourceGroups/rg-shop-prod\naz role assignment list --resource-group rg-shop-prod --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الهوية والوصول: Microsoft Entra ID والتحكم بالوصول RBAC والهويات المُدارة.",
            en: "A runnable, reviewable practical example for: Identity and access: Microsoft Entra ID, RBAC, and managed identities.",
          },
          expectedOutput: "Contributor  rg-shop-prod",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "لا تمنح مالكًا على اشتراك لأحد «مؤقتًا»؛ المؤقت الدائم أشهر ثغرة إدارية.",
            en: "Never grant subscription Owner temporarily; permanent temporary is the classic admin hole.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي هوية وأي دور؟ (Decision Guide)",
            en: "Decision: which identity and role?",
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
                "مجموعة + دور متخصص",
                "فريق بشري يعمل يوميًا",
                "عضوية يجب إدارتها",
              ],
              cellsEn: [
                "Group + specialized role",
                "Human team working daily",
                "Membership must be managed",
              ],
            },
            {
              cellsAr: [
                "PIM تفعيل مؤقت",
                "دور خطر كمالك اشتراك",
                "احتكاك مقصود عند الحاجة",
              ],
              cellsEn: [
                "PIM just-in-time",
                "Dangerous role like subscription Owner",
                "Intentional friction when needed",
              ],
            },
            {
              cellsAr: [
                "هوية مُدارة",
                "تطبيق داخل Azure يصل لموارد Azure",
                "لا تعمل خارج Azure",
              ],
              cellsEn: [
                "Managed identity",
                "App inside Azure reaching Azure resources",
                "Does not work outside Azure",
              ],
            },
            {
              cellsAr: [
                "كيان خدمة بشهادة",
                "أتمتة خارج Azure كخط نشر",
                "تدوير وانتهاء يجب ضبطه",
              ],
              cellsEn: [
                "Service principal with certificate",
                "Automation outside Azure like a pipeline",
                "Rotation and expiry must be managed",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "MFA ووصول مشروط بلا قفل ذاتي (MFA & Conditional Access)",
          en: "MFA and Conditional Access without self-lockout",
        },
        paragraphs: {
          ar: [
            "فعّل MFA لكل حساب بشري، وخاصة المسؤولين، وفضّل تطبيقات مصادقة ومفاتيح أمان (Passkeys) على رسائل SMS. سياسة وصول مشروط نموذجية: فرض MFA خارج الشبكة، جهاز متوافق للمسؤولين، حظر تسجيل دخول عالي المخاطر. ابدأ بوضع تقرير فقط (Report-only) لترى أثر السياسة قبل فرضها، واحتفظ بحساب طوارئ (Break-glass) مستثنى ومراقب بشدة، لأن قفل نفسك خارج مستأجرك كارثة إدارية حقيقية.",
          ],
          en: [
            "Enable MFA for every human account, especially admins, preferring authenticator apps and passkeys over SMS. A typical Conditional Access policy: require MFA off-network, compliant device for admins, block high-risk sign-ins. Start in report-only mode to see impact before enforcing, and keep a break-glass emergency account excluded and heavily monitored, because locking yourself out of your tenant is a real administrative disaster.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az ad user list --query "[].{name:displayName,upn:userPrincipalName}" --output table\n# Review Conditional Access policies in Entra admin center (report-only first)',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الهوية والوصول: Microsoft Entra ID والتحكم بالوصول RBAC والهويات المُدارة.",
            en: "A runnable, reviewable practical example for: Identity and access: Microsoft Entra ID, RBAC, and managed identities.",
          },
          expectedOutput: "admin@contoso.com",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير تشغيلي (Operational Warning)",
            en: "Operational warning",
          },
          body: {
            ar: "حساب الطوارئ بلا MFA يجب أن يكون مراقبًا بتنبيه فوري عند كل استخدام.",
            en: "A break-glass account without MFA must alert immediately on every use.",
          },
        },
      },
      {
        title: {
          ar: "هويات مُدارة بدل الأسرار (Managed Identities)",
          en: "Managed identities instead of secrets",
        },
        paragraphs: {
          ar: [
            "قبل الهويات المُدارة كانت التطبيقات تحمل سلاسل اتصال (Connection Strings) ومفاتيح في إعداداتها تتسرب مع كل نسخة. اليوم: فعّل هوية مُدارة لخدمة التطبيقات، امنحها دور قارئ أسرار على خزنة المفاتيح ودور مساهم بيانات Blob على حاوية واحدة، وشيفرتك تطلب رمزًا بهوية افتراضية (DefaultAzureCredential) تعمل محليًا بهويتك وفي Azure بهوية المورد. كيانات الخدمة (Service Principals) بسر أو شهادة تبقى لما خارج Azure، مع تدوير وانتهاء صارم.",
          ],
          en: [
            "Before managed identities, apps carried connection strings and keys in config that leaked with every copy. Today: enable a managed identity on App Service, grant it Key Vault Secrets User on the vault and Storage Blob Data Contributor on one container, and code requests a token via DefaultAzureCredential—your identity locally, the resource identity in Azure. Service principals with secrets or certificates remain for outside Azure, with strict rotation and expiry.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az webapp identity assign -g rg-shop-prod -n shop-api\naz role assignment create --assignee $PRINCIPAL_ID \\\n  --role "Key Vault Secrets User" --scope $KEYVAULT_ID',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الهوية والوصول: Microsoft Entra ID والتحكم بالوصول RBAC والهويات المُدارة.",
            en: "A runnable, reviewable practical example for: Identity and access: Microsoft Entra ID, RBAC, and managed identities.",
          },
          expectedOutput: "principalId  8f2c...",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "كل سلسلة اتصال بسر في إعدادات تطبيق دين أمني؛ استبدلها بهوية مُدارة أينما أمكن.",
            en: "Every connection string with a secret in app settings is security debt; replace with managed identity wherever possible.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مالك على الاشتراك لكل المطورين",
          en: "Mistake: subscription Owner for all developers",
        },
        body: {
          ar: "حساب واحد مخترق يملك كل شيء ويمنح نفسه أكثر؛ أقل صلاحية على نطاق ضيق.",
          en: "One compromised account owns everything and grants itself more; least privilege, narrow scope.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في شيفرة أو إعدادات تطبيق",
          en: "Mistake: secrets in code or app settings",
        },
        body: {
          ar: "تتسرب في المستودع والنسخ والسجلات؛ الهوية المُدارة تلغيها أصلًا.",
          en: "They leak in repos, copies, and logs; managed identity removes them entirely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرض وصول مشروط دون وضع تقرير",
          en: "Mistake: enforcing Conditional Access without report-only",
        },
        body: {
          ar: "تقفل الفريق أو نفسك خارجًا في يوم عمل؛ جرّب الأثر أولًا واحتفظ بطوارئ.",
          en: "You lock the team or yourself out on a workday; test impact first and keep break-glass.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم وصول فريق متجر (Design Team Access)",
          en: "Exercise: design store team access",
        },
        prompt: {
          ar: "مطورون ومشغلون ومدققون وتطبيق ويب: حدد مجموعات وأدوارًا ونطاقات وهوية مُدارة بأقل صلاحية.",
          en: "Developers, operators, auditors, and a web app: define groups, roles, scopes, and a managed identity with least privilege.",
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
          code: "cat <<'EOF'\nDevelopers -> Contributor on rg-shop-dev only\nOperators  -> VM Contributor + Monitoring Reader on rg-shop-prod\nAuditors   -> Reader on subscription (no data plane)\nWeb app    -> Managed identity: Key Vault Secrets User, Blob Data Contributor (one container)\nEOF",
          explanation: {
            ar: "وصول بأقل صلاحية لكل دور بشري وآلي.",
            en: "Least-privilege access for every human and machine role.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أزل سرًا من تطبيق (Remove a Secret)",
          en: "Exercise: remove a secret from an app",
        },
        prompt: {
          ar: "تطبيق يستخدم مفتاح تخزين في إعداداته: خطط الانتقال لهوية مُدارة وصلاحيات بيانات وحذف المفتاح وتدويره.",
          en: "An app uses a storage key in settings: plan migration to managed identity, data permissions, and key removal and rotation.",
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
          code: 'az webapp identity assign -g rg-shop-prod -n shop-api\naz role assignment create --assignee $PID --role "Storage Blob Data Contributor" --scope $CONTAINER_ID\n# deploy code with DefaultAzureCredential, then rotate/remove the old key',
          explanation: {
            ar: "انتقال بلا سر مخزن وبلا توقف.",
            en: "Migration with no stored secret and no downtime.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصادقة من أنت، والتفويض ماذا تستطيع.",
      "RBAC دور على نطاق، يُورث نزولًا، بأقل صلاحية.",
      "MFA ووصول مشروط وPIM يحمون الأدوار الخطرة.",
      "الهوية المُدارة تلغي الأسرار من شيفرة تطبيقات Azure.",
      "امنح للمجموعات لا الأفراد، وراجع الوصول دوريًا.",
    ],
    takeawaysEn: [
      "Authentication is who you are; authorization is what you can do.",
      "RBAC is a role at a scope, inherited down, least privilege.",
      "MFA, Conditional Access, and PIM protect dangerous roles.",
      "Managed identity removes secrets from Azure app code.",
      "Grant to groups, not individuals, and review access regularly.",
    ],
    glossary: [
      {
        term: "هوية مايكروسوفت إنترا (Microsoft Entra ID)",
        definition: {
          ar: "خدمة هوية Azure للمستخدمين والمجموعات وكيانات الخدمة.",
          en: "Azure identity service for users, groups, and service principals.",
        },
      },
      {
        term: "التحكم بالوصول القائم على الأدوار (RBAC)",
        definition: {
          ar: "تحكم بالوصول قائم على الأدوار على نطاقات متدرجة.",
          en: "Role-based access control at hierarchical scopes.",
        },
      },
      {
        term: "أقل صلاحية (Least Privilege)",
        definition: {
          ar: "أضيق دور على أضيق نطاق لأقصر مدة.",
          en: "Narrowest role, narrowest scope, shortest duration.",
        },
      },
      {
        term: "وصول مشروط (Conditional Access)",
        definition: {
          ar: "سياسات دخول بحسب إشارات الجهاز والموقع والمخاطر.",
          en: "Sign-in policies based on device, location, and risk signals.",
        },
      },
      {
        term: "هوية مُدارة (Managed Identity)",
        definition: {
          ar: "هوية يديرها Azure لمورد بلا سر مخزن.",
          en: "Azure-managed identity for a resource with no stored secret.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Azure CLI: who am I and what can I do?\naz ad signed-in-user show --query "{name:displayName,upn:userPrincipalName}"\naz role assignment list --assignee $MY_OBJECT_ID --output table',
    quiz: [
      {
        questionAr:
          "مطور يحتاج إعادة تشغيل آلات تطبيق واحد في الإنتاج وقراءة مراقبته، لا أكثر. المنح الصحيح؟",
        questionEn:
          "A developer must restart one production app VMs and read its monitoring, nothing more. Correct grant?",
        optionsAr: [
          "مالك على الاشتراك",
          "مساهم على كل مجموعات الإنتاج",
          "دور متخصص على مجموعة موارد التطبيق فقط",
          "قارئ على المستأجر",
        ],
        optionsEn: [
          "Owner on the subscription",
          "Contributor on all production groups",
          "A specialized role on the app resource group only",
          "Reader on the tenant",
        ],
        answer: 2,
        explanationAr: "أضيق دور على أضيق نطاق هو أقل صلاحية عمليًا.",
        explanationEn:
          "Narrowest role at narrowest scope is least privilege in practice.",
      },
      {
        questionAr:
          "تطبيق ويب في Azure يتصل بخزنة مفاتيح بسر مخزن في إعداداته تسرب في مستودع. الإصلاح الجذري؟",
        questionEn:
          "An Azure web app reaches Key Vault with a secret in settings that leaked in a repo. Root fix?",
        optionsAr: [
          "هوية مُدارة للتطبيق وصلاحية RBAC على الخزنة وحذف السر وتدويره",
          "سر أطول وأعقد",
          "إخفاء المستودع فقط",
          "نقل السر لملف آخر",
        ],
        optionsEn: [
          "Managed identity for the app, RBAC on the vault, delete and rotate the secret",
          "A longer, complex secret",
          "Only make the repo private",
          "Move the secret to another file",
        ],
        answer: 0,
        explanationAr: "الهوية المُدارة تلغي السر المخزن أصلًا فلا يتسرب.",
        explanationEn:
          "Managed identity removes the stored secret so it cannot leak.",
      },
      {
        questionAr: "مسؤول يحتاج مالك اشتراك ساعة شهريًا لصيانة. النمط الآمن؟",
        questionEn:
          "An admin needs subscription Owner one hour monthly for maintenance. Safe pattern?",
        optionsAr: [
          "مالك دائم وكلمة مرور قوية",
          "حساب مشترك للفريق",
          "مالك على مجموعة إدارة",
          "أهلية PIM بتفعيل مؤقت بموافقة وسبب وتدقيق",
        ],
        optionsEn: [
          "Permanent Owner with a strong password",
          "A shared team account",
          "Owner on a management group",
          "PIM eligibility with just-in-time activation, approval, reason, and audit",
        ],
        answer: 3,
        explanationAr:
          "PIM يجعل الامتياز مؤقتًا ومراقبًا بدل دائم يصطاده المهاجم.",
        explanationEn:
          "PIM makes privilege temporary and audited instead of standing for attackers.",
      },
      {
        questionAr:
          "سياسة وصول مشروط جديدة قد تقفل فريقًا كاملًا. خطوة الإطلاق الآمنة الأولى؟",
        questionEn:
          "A new Conditional Access policy might lock out a whole team. First safe rollout step?",
        optionsAr: [
          "فرض فوري يوم الجمعة",
          "وضع تقرير فقط لقياس الأثر مع حساب طوارئ مستثنى ومراقب",
          "استثناء كل المسؤولين دائمًا",
          "إلغاء MFA لتخفيف الأثر",
        ],
        optionsEn: [
          "Enforce immediately on Friday",
          "Report-only mode to measure impact, with an excluded monitored break-glass account",
          "Exclude all admins permanently",
          "Disable MFA to soften impact",
        ],
        answer: 1,
        explanationAr: "التقرير أولًا يكشف الأثر قبل أن يصبح قفلًا حقيقيًا.",
        explanationEn:
          "Report-only reveals impact before it becomes a real lockout.",
      },
    ],
  },
];
