import type { CourseLesson } from "@/data/course-types";

export const azureUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "azure-app-service-static-web-apps",
    titleAr:
      "خدمة التطبيقات والمواقع الثابتة: نشر ويب مُدار بفتحات وتوسع (App Service & Static Web Apps)",
    titleEn:
      "App Service and Static Web Apps: managed web deployment with slots and scaling",
    summaryAr:
      "منصة تطبيقات ويب مُدارة (PaaS): خدمة تطبيقات Azure (Azure App Service) بخطط وفتحات نشر (Deployment Slots) وتوسع تلقائي وشهادات ونطاقات، وتطبيقات ويب ثابتة (Static Web Apps) لواجهات حديثة وAPIs خفيفة، مع إعدادات وهوية مُدارة وشبكة خاصة وسجلات ومراقبة.",
    summaryEn:
      "Managed web PaaS: Azure App Service with plans, deployment slots, autoscale, certificates and domains, and Static Web Apps for modern frontends and light APIs, with settings, managed identity, private networking, logs, and monitoring.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/app-service/overview",
    prerequisitesAr: [
      "إكمال وحدة التخزين والشبكات والبيانات وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the storage, networking, and data unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "اختيار خطة خدمة تطبيقات (App Service Plan) بحسب حساب وتوسع وعزل.",
      "نشر بفتحة تجهيز (Staging Slot) وتبديل (Swap) بلا توقف وتراجع سريع.",
      "ضبط إعدادات تطبيق وأسرار بهوية مُدارة وخزنة مفاتيح.",
      "ربط تطبيق بشبكة خاصة وقاعدة بنقطة نهاية خاصة.",
      "اختيار Static Web Apps لواجهة ثابتة وAPI خفيف مع معاينة طلبات سحب.",
    ],
    objectivesEn: [
      "Choose an App Service Plan by compute, scaling, and isolation.",
      "Deploy to a staging slot and swap with no downtime and fast rollback.",
      "Configure app settings and secrets with managed identity and Key Vault.",
      "Connect an app to private networking and a database Private Endpoint.",
      "Choose Static Web Apps for static frontend and light API with pull-request previews.",
    ],
    explanationAr: [
      "خدمة تطبيقات Azure (Azure App Service) منصة PaaS لويب وAPI: ترفع شيفرة أو حاوية فيدير Azure نظام تشغيل وتحديثات وموازنة وشهادات وتوسعًا. خطة خدمة التطبيقات (App Service Plan) وحدة حساب وفوترة تحمل تطبيقات عدة بمستويات: مجاني ومشترك للتجربة، وأساسي وقياسي وممتاز للإنتاج بفتحات وتوسع وشبكة، ومعزول (Isolated) لبيئة شبكية صارمة. تطبيقات في خطة واحدة تتشارك مواردها فلا تخلط إنتاجًا ثقيلًا بتجارب جائعة.",
      "فتحات النشر (Deployment Slots) نسخ حية من تطبيقك بعناوين مستقلة: تنشر إصدارًا جديدًا لفتحة تجهيز (Staging)، تختبره ببيانات وإعدادات إنتاجية، ثم تبدل (Swap) مع إنتاج بلا توقف لأن نسخًا دافئة جاهزة، وترجع بتبديل عكسي عند عطل. إعدادات لاصقة بالفتحة (Slot Settings) تبقى معها كسلسلة قاعدة تجهيز، وغير اللاصقة تنتقل مع الشيفرة. تبديل بلا اختبار تجهيز وفحص صحة قفزة عمياء بسرعة عالية.",
      "إعدادات التطبيق (App Settings) متغيرات بيئة مشفرة عند راحة، ومراجع خزنة مفاتيح (Key Vault References) تجلب أسرارًا بهوية مُدارة دون نسخها في إعدادات، وسلاسل اتصال لقواعد بهوية Entra تلغي كلمات مرور. تكامل شبكة افتراضية (VNet Integration) يخرج تطبيقك لموارد خاصة، ونقطة نهاية خاصة لدخول التطبيق تمنع إنترنت عامًا لواجهة داخلية. سجلات تطبيق وHTTP وتشخيصات لبث مباشر وLog Analytics عند حادث.",
      "تطبيقات ويب ثابتة (Azure Static Web Apps) لواجهات حديثة React وVue وAngular تُبنى وتُنشر من مستودع Git مع توزيع عالمي وشهادات تلقائية وبيئات معاينة لكل طلب سحب (Pull Request) وAPI خفيف بـFunctions مدمجة ومصادقة مدمجة. هي أبسط وأرخص لواجهة ثابتة، بينما App Service أوسع لخادم كامل ومهام خلفية وشبكة معقدة. اختيارك بحسب أين يعيش منطق خادمك فعلًا.",
    ],
    explanationEn: [
      "Azure App Service is PaaS for web and APIs: you deploy code or a container and Azure manages OS, patching, balancing, certificates, scaling. An App Service Plan is the compute and billing unit hosting multiple apps in tiers: Free and Shared for trial, Basic, Standard, Premium for production with slots, scaling, networking, Isolated for strict network environments. Apps in one plan share its resources, so never mix heavy production with hungry experiments.",
      "Deployment Slots are live copies of your app with separate URLs: deploy a new version to staging, test it with production-like data and settings, then swap with production with no downtime because warm instances are ready, and swap back on failure. Slot-sticky settings stay with the slot such as staging database connection; non-sticky travel with code. Swapping without staging tests and health checks is a blind jump at high speed.",
      "App Settings are environment variables encrypted at rest, Key Vault References fetch secrets by managed identity without copying them into settings, and Entra-authenticated database connections remove passwords. VNet Integration sends app egress to private resources; a Private Endpoint for app ingress blocks public internet for internal fronts. App and HTTP logs and diagnostics stream live and to Log Analytics in incidents.",
      "Azure Static Web Apps serve modern React, Vue, Angular frontends built and deployed from a Git repository with global distribution, automatic certificates, preview environments per pull request, light built-in Functions APIs, and built-in authentication. Simpler and cheaper for a static frontend, while App Service is broader for full servers, background jobs, complex networking. Choose by where your server logic actually lives.",
    ],
    sections: [
      {
        title: {
          ar: "خطط وتوسع وكلفة (Plans, Scaling & Cost)",
          en: "Plans, scaling, and cost",
        },
        paragraphs: {
          ar: [
            "خطة قياسية أو ممتازة إنتاجية بفتحات وتوسع تلقائي على معالج وطلبات وجدول، وحد أقصى نسخ بميزانية، وفحص صحة يخرج نسخة مريضة. توسع عمودي بتكبير خطة أسرع قرارًا وأغلى استمرارًا، وأفقي بنسخ أكثر لطلبات متوازية وتوافر. تطبيقات خاملة في خطط مدفوعة هدر صامت؛ اجمع تطبيقات صغيرة متوافقة في خطة وافصل حساس أداء أو أمن. راقب معالج خطة وذاكرة وطلبات وزمن استجابة قبل شراء مستوى أعلى.",
          ],
          en: [
            "A Standard or Premium production plan with slots and autoscale on CPU, requests, and schedule, maximum instances by budget, health check removing sick instances. Vertical scale by bigger plan is faster decision and pricier continuously; horizontal by more instances for parallel requests and availability. Idle apps in paid plans are silent waste; group compatible small apps in one plan and separate performance- or security-sensitive ones. Watch plan CPU, memory, requests, latency before buying a higher tier.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az appservice plan list -g rg-shop-prod --output table\naz webapp list -g rg-shop-prod --query "[].{name:name,state:state}" --output table\naz monitor autoscale list -g rg-shop-prod --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: خدمة التطبيقات والمواقع الثابتة: نشر ويب مُدار بفتحات وتوسع.",
            en: "A runnable, reviewable practical example for: App Service and Static Web Apps: managed web deployment with slots and scaling.",
          },
          expectedOutput: "plan-shop-prod  PremiumV3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "خطة واحدة لكل تطبيقات الشركة تجعل تطبيقًا جائعًا يجوع جيرانه.",
            en: "One plan for every company app lets a hungry app starve its neighbors.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي منصة ويب؟ (Decision Guide)",
            en: "Decision: which web platform?",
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
                "App Service",
                "خادم ويب أو API كامل بفتحات وشبكة وتوسع",
                "كلفة خطة حتى عند خمول",
              ],
              cellsEn: [
                "App Service",
                "Full web server or API with slots, networking, scaling",
                "Plan cost even when idle",
              ],
            },
            {
              cellsAr: [
                "Static Web Apps",
                "واجهة ثابتة حديثة وAPI خفيف ومعاينة PR",
                "منطق خادم معقد محدود",
              ],
              cellsEn: [
                "Static Web Apps",
                "Modern static frontend, light API, PR previews",
                "Limited complex server logic",
              ],
            },
            {
              cellsAr: [
                "Container Apps",
                "حاويات وميكروسيرفس وتوسع حدثي بلا Kubernetes",
                "نموذج حاويات وشبكة يجب فهمه",
              ],
              cellsEn: [
                "Container Apps",
                "Containers, microservices, event scaling without Kubernetes",
                "Container and networking model to learn",
              ],
            },
            {
              cellsAr: [
                "آلات افتراضية",
                "تحكم نظام تشغيل كامل وبرمجيات خاصة",
                "عبء تحديث وتوسع وتوافر عليك",
              ],
              cellsEn: [
                "Virtual Machines",
                "Full OS control and custom software",
                "Patching, scaling, availability burden yours",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نشر وتبديل وتراجع (Deploy, Swap, Rollback)",
          en: "Deploy, swap, and rollback",
        },
        paragraphs: {
          ar: [
            "خط نشر ناضج: بناء واختبار، نشر لفتحة تجهيز، اختبارات دخان وصحة على عنوان تجهيز، تبديل مع إنتاج، مراقبة أخطاء وزمن عشر دقائق، تراجع بتبديل عكسي عند تدهور. إعدادات لاصقة تمنع تجهيزًا من الكتابة لقاعدة إنتاج أثناء اختبار، وهي أخطر غلطة فتحات. نشر حاوية لApp Service يثبت بيئة تشغيل، ونشر شيفرة أبسط لتطبيقات قياسية؛ اختر ما يطابق فريقك واختباراتك.",
          ],
          en: [
            "A mature pipeline: build and test, deploy to staging slot, smoke and health tests on staging URL, swap with production, watch errors and latency ten minutes, roll back by reverse swap on degradation. Sticky settings prevent staging writing to production database during tests, the most dangerous slot mistake. Container deployment to App Service pins runtime environment; code deployment is simpler for standard apps; choose what matches your team and tests.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az webapp deployment slot create -g rg-shop-prod -n shop-api --slot staging\naz webapp deployment slot swap -g rg-shop-prod -n shop-api --slot staging --target-slot production\naz webapp show -g rg-shop-prod -n shop-api --query state",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: خدمة التطبيقات والمواقع الثابتة: نشر ويب مُدار بفتحات وتوسع.",
            en: "A runnable, reviewable practical example for: App Service and Static Web Apps: managed web deployment with slots and scaling.",
          },
          expectedOutput: "Running",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "فتحة تجهيز بإعدادات قاعدة إنتاج ليست تجهيزًا، هي إنتاج ثانٍ بلا حماية.",
            en: "A staging slot with production database settings is not staging; it is unprotected second production.",
          },
        },
      },
      {
        title: {
          ar: "أمن وشبكة ومراقبة تطبيق (App Security & Networking)",
          en: "App security, networking, and monitoring",
        },
        paragraphs: {
          ar: [
            "HTTPS فقط وTLS حديث وشهادة نطاق مخصص تلقائية، وهوية مُدارة لخزنة وقاعدة وتخزين، وتكامل شبكة افتراضية لخروج خاص ونقطة نهاية خاصة لدخول داخلي، وقيود وصول IP أو Front Door أمام واجهة عامة. Application Insights يتتبع طلبات وتبعيات وأخطاء وخرائط تطبيق، وتنبيهات على معدل خطأ وزمن لا على معالج فقط. سجلات بلا احتفاظ وبحث عند حادث ذاكرة قصيرة وقت الحاجة.",
          ],
          en: [
            "HTTPS only, modern TLS, automatic custom-domain certificate, managed identity to vault, database, storage, VNet Integration for private egress and Private Endpoint for internal ingress, IP restrictions or Front Door before a public front. Application Insights traces requests, dependencies, errors, and application maps; alerts on error rate and latency, not CPU only. Logs without retention and search in incidents are short memory when needed most.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az webapp update -g rg-shop-prod -n shop-api --https-only true\naz webapp identity assign -g rg-shop-prod -n shop-api\naz webapp log tail -g rg-shop-prod -n shop-api",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: خدمة التطبيقات والمواقع الثابتة: نشر ويب مُدار بفتحات وتوسع.",
            en: "A runnable, reviewable practical example for: App Service and Static Web Apps: managed web deployment with slots and scaling.",
          },
          expectedOutput: "httpsOnly  true",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "واجهة API داخلية بعنوان عام وبلا قيود باب مفتوح ينتظر اكتشافه.",
            en: "An internal API with a public address and no restrictions is an open door awaiting discovery.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر مباشر لإنتاج بلا فتحة تجهيز",
          en: "Mistake: direct production deploy without staging slot",
        },
        body: {
          ar: "عطل إصدار يصل كل مستخدم وتراجع بطيء؛ تجهيز واختبار وتبديل وتراجع عكسي.",
          en: "A bad release reaches every user with slow rollback; staging, test, swap, reverse swap.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعدادات تجهيز تشير لقاعدة إنتاج",
          en: "Mistake: staging settings pointing to production database",
        },
        body: {
          ar: "اختبارات تجهيز تفسد بيانات حقيقية؛ إعدادات لاصقة بالفتحة وفحص قبل تبديل.",
          en: "Staging tests corrupt real data; slot-sticky settings and pre-swap checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في إعدادات تطبيق منسوخة بين بيئات",
          en: "Mistake: secrets in app settings copied between environments",
        },
        body: {
          ar: "تتسرب وتختلط بيئات؛ مراجع خزنة مفاتيح وهوية مُدارة لكل بيئة.",
          en: "They leak and mix environments; Key Vault references and managed identity per environment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انشر API بفتحة تجهيز (Deploy API with Staging)",
          en: "Exercise: deploy an API with staging slot",
        },
        prompt: {
          ar: "أنشئ خطة وتطبيقًا وفتحة تجهيز وهوية مُدارة، انشر واختبر وبدّل ووثق تراجعًا.",
          en: "Create plan, app, staging slot, managed identity; deploy, test, swap, document rollback.",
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
          code: 'az appservice plan create -g rg-shop-prod -n plan-shop --sku P1V3 --is-linux\naz webapp create -g rg-shop-prod -n shop-api --plan plan-shop --runtime "NODE:22-lts"\naz webapp deployment slot create -g rg-shop-prod -n shop-api --slot staging\naz webapp identity assign -g rg-shop-prod -n shop-api',
          explanation: {
            ar: "نشر ويب مُدار قابل للتراجع بلا توقف.",
            en: "Managed web deployment, reversible with no downtime.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: واجهة ثابتة بمعاينة طلب سحب (Static Frontend Preview)",
          en: "Exercise: static frontend with pull-request preview",
        },
        prompt: {
          ar: "واجهة React وAPI خفيف: صمم Static Web Apps ببيئات معاينة ومصادقة ونطاق مخصص وشهادة تلقائية.",
          en: "A React frontend and light API: design Static Web Apps with preview environments, authentication, custom domain, automatic certificate.",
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
          code: "cat <<'EOF'\nStatic Web Apps from GitHub repo, build React, API in /api Functions\nPR preview URL per pull request, production on merge to main\nCustom domain + managed TLS, auth providers, route rules for /admin\nEOF",
          explanation: {
            ar: "واجهة ثابتة عالمية بمعاينة آمنة قبل دمج.",
            en: "Global static frontend with safe preview before merge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "App Service PaaS ويب بخطط وفتحات وتوسع وشبكة خاصة.",
      "فتحة تجهيز وتبديل نشر بلا توقف وتراجع سريع.",
      "إعدادات لاصقة بالفتحة تحمي قاعدة إنتاج من اختبارات تجهيز.",
      "هوية مُدارة ومراجع خزنة تلغيان أسرارًا منسوخة.",
      "Static Web Apps لواجهة ثابتة وAPI خفيف ومعاينة طلبات سحب.",
    ],
    takeawaysEn: [
      "App Service is web PaaS with plans, slots, scaling, private networking.",
      "Staging slot and swap give zero-downtime deploy and fast rollback.",
      "Slot-sticky settings protect production database from staging tests.",
      "Managed identity and Key Vault references remove copied secrets.",
      "Static Web Apps fit static frontends, light APIs, PR previews.",
    ],
    glossary: [
      {
        term: "خدمة التطبيقات (App Service)",
        definition: {
          ar: "منصة PaaS لويب وAPI بخطط وفتحات وتوسع مُدار.",
          en: "PaaS for web and APIs with plans, slots, managed scaling.",
        },
      },
      {
        term: "خطة خدمة تطبيقات (App Service Plan)",
        definition: {
          ar: "وحدة حساب وفوترة تحمل تطبيقات بمستوى وموارد.",
          en: "Compute and billing unit hosting apps at a tier with resources.",
        },
      },
      {
        term: "فتحة نشر (Deployment Slot)",
        definition: {
          ar: "نسخة حية من تطبيق بعنوان مستقل للاختبار والتبديل.",
          en: "Live app copy with separate URL for testing and swap.",
        },
      },
      {
        term: "تطبيقات ويب ثابتة (Static Web Apps)",
        definition: {
          ar: "استضافة واجهات ثابتة عالمية بمعاينة طلبات سحب وAPI خفيف.",
          en: "Global static frontend hosting with PR previews and light API.",
        },
      },
      {
        term: "تبديل (Swap)",
        definition: {
          ar: "تبادل فتحة تجهيز وإنتاج بلا توقف وتراجع عكسي.",
          en: "Exchanging staging and production slots with no downtime and reverse rollback.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: App Service at a glance\naz webapp list -g rg-shop-prod --output table\naz webapp deployment slot list -g rg-shop-prod -n shop-api --output table",
    quiz: [
      {
        questionAr:
          "إصدار جديد يجب اختباره حيًا ثم إطلاقه بلا توقف وتراجع فوري عند عطل. آلية App Service؟",
        questionEn:
          "A new release must be tested live, launched with no downtime, rolled back instantly on failure. App Service mechanism?",
        optionsAr: [
          "فتحة تجهيز واختبار ثم تبديل مع إنتاج وتراجع بتبديل عكسي",
          "نشر مباشر فوق إنتاج",
          "حذف تطبيق وإعادة إنشاء",
          "توسع نسخ فقط",
        ],
        optionsEn: [
          "Staging slot, test, swap with production, rollback by reverse swap",
          "Direct deploy over production",
          "Delete and recreate app",
          "Only scale instances",
        ],
        answer: 0,
        explanationAr: "الفتحات نسخ حية دافئة تجعل التبديل والتراجع فوريين.",
        explanationEn:
          "Slots are warm live copies making swap and rollback instant.",
      },
      {
        questionAr:
          "اختبارات فتحة تجهيز كتبت طلبات وهمية في قاعدة إنتاج. السبب الأرجح؟",
        questionEn:
          "Staging slot tests wrote fake orders into production database. Likeliest cause?",
        optionsAr: [
          "شهادة TLS منتهية",
          "خطة صغيرة",
          "إعدادات سلسلة قاعدة غير لاصقة بالفتحة انتقلت أو نُسخت من إنتاج",
          "DNS خاص ناقص",
        ],
        optionsEn: [
          "Expired TLS certificate",
          "Small plan",
          "Database connection setting not slot-sticky, traveled or copied from production",
          "Missing private DNS",
        ],
        answer: 2,
        explanationAr: "الإعدادات اللاصقة تبقى مع الفتحة وتمنع خلط بيئات.",
        explanationEn:
          "Sticky settings stay with the slot and prevent environment mixing.",
      },
      {
        questionAr:
          "واجهة React ثابتة وAPI خفيف ومعاينة لكل طلب سحب بأقل تشغيل. الاختيار؟",
        questionEn:
          "Static React frontend, light API, preview per pull request, minimal operations. Choice?",
        optionsAr: [
          "آلات افتراضية بموازن حمل",
          "AKS كامل",
          "قاعدة Cosmos فقط",
          "Azure Static Web Apps من مستودع Git",
        ],
        optionsEn: [
          "VMs with load balancer",
          "Full AKS",
          "Cosmos DB alone",
          "Azure Static Web Apps from a Git repository",
        ],
        answer: 3,
        explanationAr:
          "Static Web Apps مصممة لواجهة ثابتة ومعاينة وAPI خفيف عالميًا.",
        explanationEn:
          "Static Web Apps are built for static frontends, previews, light APIs globally.",
      },
      {
        questionAr:
          "تطبيق API داخلي يجب ألا يصله إنترنت عام ويصل لقاعدة خاصة. تصميم شبكي؟",
        questionEn:
          "An internal API must not be reached from public internet and reaches a private database. Network design?",
        optionsAr: [
          "عنوان عام وقيود لاحقًا",
          "نقطة نهاية خاصة لدخول التطبيق وتكامل شبكة افتراضية لخروجه وهوية مُدارة",
          "فتحة تجهيز عامة",
          "شهادة أطول فقط",
        ],
        optionsEn: [
          "Public address, restrictions later",
          "Private Endpoint for app ingress, VNet Integration for egress, managed identity",
          "Public staging slot",
          "Only longer certificate",
        ],
        answer: 1,
        explanationAr: "دخول خاص وخروج خاص وهوية بلا سر عزل شبكي كامل.",
        explanationEn:
          "Private ingress, private egress, identity without secret is full network isolation.",
      },
    ],
  },
  {
    slug: "azure-functions-logic-apps-event-grid",
    titleAr:
      "بلا خوادم وأتمتة: Azure Functions وLogic Apps وEvent Grid (Serverless & Automation)",
    titleEn:
      "Serverless and automation: Azure Functions, Logic Apps, and Event Grid",
    summaryAr:
      "حوسبة بلا خوادم (Serverless) في Azure: دوال Azure Functions بمشغلات وروابط (Triggers & Bindings) ودوال دائمة (Durable Functions)، وتطبيقات منطق Logic Apps لتدفقات تكامل مرئية، وشبكة أحداث Event Grid لتوجيه أحداث، مع خطط استهلاك ومميزة وبداية باردة (Cold Start) ومراقبة وأمن هوية.",
    summaryEn:
      "Serverless in Azure: Azure Functions with triggers and bindings and Durable Functions, Logic Apps for visual integration workflows, Event Grid for event routing, with consumption and premium plans, cold starts, monitoring, and identity security.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview",
    prerequisitesAr: [
      "إكمال وحدة التخزين والشبكات والبيانات وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the storage, networking, and data unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "كتابة دالة بمشغل HTTP أو مؤقت أو قائمة انتظار وروابط إخراج.",
      "اختيار خطة استهلاك أو مميزة أو مرنة بحسب بداية باردة وشبكة.",
      "تنسيق عملية طويلة بدوال دائمة (Durable Functions) بأنماط موثوقة.",
      "بناء تدفق تكامل Logic Apps بموصلات (Connectors) بلا شيفرة كثيرة.",
      "توجيه أحداث Event Grid من تخزين وموارد لمشتركين متعددين.",
    ],
    objectivesEn: [
      "Write a function with HTTP, timer, or queue trigger and output bindings.",
      "Choose consumption, premium, or flex plan by cold start and networking.",
      "Orchestrate a long process with Durable Functions patterns.",
      "Build a Logic Apps integration flow with connectors and little code.",
      "Route Event Grid events from storage and resources to multiple subscribers.",
    ],
    explanationAr: [
      "دوال Azure (Azure Functions) شيفرة صغيرة تعمل عند حدث: طلب HTTP أو مؤقت أو رسالة قائمة أو تغيير Blob أو قاعدة، بروابط (Bindings) تصل مدخلات ومخرجات بخدمات دون شيفرة اتصال متكررة. تدفع في خطة استهلاك (Consumption) بحسب تنفيذ وذاكرة وزمن، وتتوسع لصفر عند خمول ولآلاف عند ذروة. بداية باردة (Cold Start) تأخير أول تنفيذ بعد خمول، تخف بخطة مميزة (Premium) بنسخ دافئة وشبكة خاصة أو خطة مرنة حديثة.",
      "دوال دائمة (Durable Functions) تنسق عمليات طويلة متعددة خطوات بحالة محفوظة: تسلسل (Chaining) وتفرع وتجميع (Fan-out/Fan-in) وموافقة بشرية بمهلة ومؤقتات ومراقبة كيانات. مثال طلب شراء: تحقق مخزون ودفع وشحن وإشعار، كل خطوة دالة نشاط قابلة إعادة محاولة، والمنسق ينجو من إعادة تشغيل لأنه يعيد تشغيل تاريخه من تخزين حالة. بلا دوال دائمة تكتب آلة حالة وطوابير وتعويضات بنفسك.",
      "تطبيقات منطق (Logic Apps) تدفقات عمل مرئية بموصلات (Connectors) جاهزة لمئات خدمات: بريد وSharePoint وSAP وقواعد وHTTP، بمشغلات وشرط وحلقات ومعالجة أخطاء، لفرق تكامل وأعمال تريد أتمتة سريعة مرئية. دوال للشيفرة المخصصة والأداء، ومنطق للتكامل القياسي، وخلطهما شائع: Logic App ينادي Function لحساب خاص. تتبع تشغيل مرئي يسهل تشخيص تدفق أعمال على غير مبرمجين.",
      "شبكة أحداث (Event Grid) موجه أحداث (Event Routing) خفيف: ناشر كحساب تخزين أو مجموعة موارد يرسل حدث إنشاء Blob أو حذف مورد، واشتراكات (Subscriptions) توزعه لدوال وLogic Apps وطوابير وWebhooks بمرشحات موضوع ونوع. حدث إشعار أن شيئًا حدث لا رسالة عمل مضمونة معالجة طويلة؛ لعمل موثوق بطابور وطلبات استخدم Service Bus، ولبيانات تدفق ضخمة Event Hubs، وEvent Grid لرد فعل سريع متعدد مشتركين.",
    ],
    explanationEn: [
      "Azure Functions are small code running on events: HTTP request, timer, queue message, Blob or database change, with bindings connecting inputs and outputs to services without repeated connection code. Consumption plan bills executions, memory, and time, scaling to zero idle and thousands at peak. Cold start delays first execution after idle, eased by Premium plan warm instances and private networking or the newer Flex plan.",
      "Durable Functions orchestrate long multi-step processes with persisted state: chaining, fan-out and fan-in, human approval with timeout, timers, entity monitoring. An order example: inventory check, payment, shipping, notification, each an activity function retryable, orchestrator surviving restarts by replaying history from state storage. Without Durable Functions you write state machines, queues, and compensations yourself.",
      "Logic Apps are visual workflows with ready connectors to hundreds of services: email, SharePoint, SAP, databases, HTTP, with triggers, conditions, loops, error handling, for integration and business teams wanting fast visible automation. Functions for custom code and performance, Logic Apps for standard integration, mixing is common: a Logic App calls a Function for special computation. Visual run tracking eases business-flow diagnosis for non-programmers.",
      "Event Grid is lightweight event routing: a publisher such as a storage account or resource group sends a Blob-created or resource-deleted event, subscriptions distribute it to Functions, Logic Apps, queues, and webhooks with subject and type filters. An event notifies something happened, not a guaranteed long work message; for reliable queued work use Service Bus, for huge streaming data Event Hubs, Event Grid for fast multi-subscriber reaction.",
    ],
    sections: [
      {
        title: {
          ar: "مشغلات وروابط وأمن دالة (Triggers, Bindings & Security)",
          en: "Triggers, bindings, and function security",
        },
        paragraphs: {
          ar: [
            "مشغل HTTP بوظيفة مصادقة ومفاتيح دالة أو هوية Entra وواجهة API Management أمامها لحدود ومعدل، ومشغل قائمة يعالج رسالة ويحذفها عند نجاح ويعيدها عند فشل حتى طابور سم (Poison Queue). روابط إخراج لBlob أو قائمة أو قاعدة تختصر شيفرة لكنها تخفي أخطاء جزئية أحيانًا؛ لمعاملات دقيقة اكتب SDK صريحًا بهوية مُدارة. أسرار إعدادات بمراجع خزنة، وتشغيل محلي بأدوات Functions Core Tools ومحاكاة تخزين.",
          ],
          en: [
            "An HTTP trigger with function keys or Entra identity and API Management before it for limits and rate, a queue trigger processing and deleting on success and returning on failure to a poison queue. Output bindings to Blob, queue, or database shorten code but sometimes hide partial errors; for precise transactions write explicit SDK with managed identity. Setting secrets via Key Vault references, local running with Functions Core Tools and storage emulation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'func init shop-fns --worker-runtime node --language typescript\nfunc new --template "Queue trigger" --name process-order\naz functionapp list -g rg-shop-prod --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: بلا خوادم وأتمتة: Azure Functions وLogic Apps وEvent Grid.",
            en: "A runnable, reviewable practical example for: Serverless and automation: Azure Functions, Logic Apps, and Event Grid.",
          },
          expectedOutput: "process-order  created",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "دالة HTTP عامة بلا مصادقة وحد معدل واجهة مفتوحة لإساءة وكلفة.",
            en: "A public HTTP function without authentication and rate limit is an open abuse and cost surface.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي أتمتة بلا خوادم؟ (Decision Guide)",
            en: "Decision: which serverless automation?",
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
                "Azure Functions",
                "شيفرة حدثية مخصصة وتوسع لصفر",
                "بداية باردة وحدود خطة استهلاك",
              ],
              cellsEn: [
                "Azure Functions",
                "Custom event code, scale to zero",
                "Cold start and consumption limits",
              ],
            },
            {
              cellsAr: [
                "Durable Functions",
                "عملية طويلة متعددة خطوات وموافقات",
                "تعقيد حالة وإعادة تشغيل تاريخ",
              ],
              cellsEn: [
                "Durable Functions",
                "Long multi-step process and approvals",
                "State and history replay complexity",
              ],
            },
            {
              cellsAr: [
                "Logic Apps",
                "تكامل قياسي بموصلات وتدفق مرئي",
                "كلفة موصلات وحدود تدفق معقد",
              ],
              cellsEn: [
                "Logic Apps",
                "Standard integration with connectors, visual flow",
                "Connector cost and complex-flow limits",
              ],
            },
            {
              cellsAr: [
                "Event Grid",
                "رد فعل سريع لحدث عند مشتركين متعددين",
                "ليس طابور عمل موثوق طويل",
              ],
              cellsEn: [
                "Event Grid",
                "Fast reaction to an event at many subscribers",
                "Not a reliable long work queue",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خطط وبداية باردة وشبكة خاصة (Plans & Cold Start)",
          en: "Plans, cold start, and private networking",
        },
        paragraphs: {
          ar: [
            "خطة استهلاك أرخص لعبء متقطع وتتحمل بداية باردة ثوانٍ أحيانًا، ومميزة بنسخ دافئة دائمة وتكامل شبكة افتراضية لقاعدة خاصة وحجم أكبر، ومرنة توازن توسعًا سريعًا وشبكة وذاكرة. واجهة مستخدم حساسة زمن لا تتحمل باردًا، ومعالجة صور خلفية تتحمله. قس زمن أول طلب بعد خمول فعليًا، وقلل حزمة وتبعيات وإقلاع شيفرة، ولا تبقِ نسخًا دافئة بحيل مؤقت مكلفة.",
          ],
          en: [
            "Consumption is cheapest for intermittent load tolerating occasional seconds cold start; Premium has always-warm instances, VNet integration to private databases, larger size; Flex balances fast scaling, networking, memory. A latency-sensitive user front cannot tolerate cold; background image processing can. Measure first-request latency after real idle, shrink package, dependencies, startup code, and do not keep warm with costly timer hacks.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az functionapp show -g rg-shop-prod -n func-shop --query "{state:state,plan:appServicePlanId}"\naz functionapp config appsettings list -g rg-shop-prod -n func-shop --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: بلا خوادم وأتمتة: Azure Functions وLogic Apps وEvent Grid.",
            en: "A runnable, reviewable practical example for: Serverless and automation: Azure Functions, Logic Apps, and Event Grid.",
          },
          expectedOutput: "Running  Premium",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "بداية باردة مقبولة في خلفية ومرفوضة في واجهة دفع؛ اختر خطة بحسب حساسية زمن.",
            en: "Cold start is acceptable in background, unacceptable in checkout; choose plan by latency sensitivity.",
          },
        },
      },
      {
        title: {
          ar: "أحداث وموثوقية وعدم تكرار (Events & Idempotency)",
          en: "Events, reliability, and idempotency",
        },
        paragraphs: {
          ar: [
            "أحداث ورسائل قد تصل أكثر من مرة وبغير ترتيب، فدالة معالجة يجب أن تكون عديمة أثر تكرار (Idempotent): معرف حدث يفحص قبل تنفيذ، وكتابة بشرط، ودفع بلا خصم مزدوج بمفتاح عدم تكرار. إعادة محاولة بتراجع أسي (Exponential Backoff) وطابور ميت (Dead Letter) وتنبيه عند تراكمه. حدث Blob منشأ قد يسبق اكتمال رفع كبير أو يتكرر لنسخ، فتحقق من كائن وحجمه وحالته قبل معالجة.",
          ],
          en: [
            "Events and messages may arrive more than once and out of order, so processing functions must be idempotent: event ID checked before execution, conditional writes, payment without double charge by idempotency key. Retries with exponential backoff, a dead-letter queue, and alerts on its growth. A Blob-created event may precede large upload completion or repeat for copies, so verify object, size, and state before processing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az eventgrid event-subscription list --output table\naz storage queue list --account-name stshopprod01 --auth-mode login --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: بلا خوادم وأتمتة: Azure Functions وLogic Apps وEvent Grid.",
            en: "A runnable, reviewable practical example for: Serverless and automation: Azure Functions, Logic Apps, and Event Grid.",
          },
          expectedOutput: "blob-created -> func-process-image",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "معالجة حدث بلا عدم تكرار خصم مزدوج أو بريد مكرر ينتظر أول إعادة تسليم.",
            en: "Event processing without idempotency is a double charge or duplicate email awaiting first redelivery.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجة غير عديمة تكرار لأحداث",
          en: "Mistake: non-idempotent event processing",
        },
        body: {
          ar: "إعادة تسليم واحدة تخصم أو ترسل مرتين؛ معرف حدث ومفتاح عدم تكرار شرط.",
          en: "One redelivery charges or sends twice; event ID and idempotency key required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة استهلاك لواجهة دفع حساسة زمن وشبكة خاصة",
          en: "Mistake: consumption plan for latency-sensitive private checkout",
        },
        body: {
          ar: "بداية باردة ولا شبكة خاصة كافية؛ مميزة أو مرنة بنسخ دافئة وتكامل شبكة.",
          en: "Cold starts and insufficient private networking; Premium or Flex warm with VNet integration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Event Grid طابور عمل مضمون طويل",
          en: "Mistake: Event Grid as guaranteed long work queue",
        },
        body: {
          ar: "حدث إشعار سريع لا رسالة عمل؛ Service Bus لعمل موثوق وطابور ميت وترتيب جلسات.",
          en: "An event is fast notification, not a work message; Service Bus for reliable work, dead letter, session order.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دالة معالجة صور حدثية (Image Processing Function)",
          en: "Exercise: event-driven image processing function",
        },
        prompt: {
          ar: "رفع صورة لحاوية يولد مصغرة ويحدث قاعدة ويشعر عميلًا: صمم حدثًا ودالة وعدم تكرار وطابور ميت.",
          en: "An image upload generates a thumbnail, updates database, notifies client: design event, function, idempotency, dead letter.",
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
          code: "cat <<'EOF'\nBlob created -> Event Grid -> Queue -> Function (idempotent by blob etag)\nFunction: thumbnail to container, update SQL by managed identity\nFailure: retry backoff x5 -> poison queue + alert, original preserved\nEOF",
          explanation: {
            ar: "معالجة حدثية موثوقة بلا تكرار ولا فقد أصل.",
            en: "Reliable event processing without duplication or losing the original.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: موافقة طلب بدوال دائمة (Durable Approval)",
          en: "Exercise: order approval with Durable Functions",
        },
        prompt: {
          ar: "طلب فوق حد يحتاج موافقة مدير خلال 48 ساعة ثم دفع وشحن أو إلغاء: صمم منسقًا وأنشطة ومهلة.",
          en: "An order above a limit needs manager approval within 48 hours then payment and shipping or cancellation: design orchestrator, activities, timeout.",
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
          code: "cat <<'EOF'\nOrchestrator: validate -> wait approval event OR 48h timer\nApproved: charge (idempotency key) -> ship -> notify\nTimeout/rejected: cancel reservation -> notify, all steps audited\nEOF",
          explanation: {
            ar: "عملية طويلة بحالة محفوظة ومهلة وموافقة بشرية.",
            en: "A long process with persisted state, timeout, and human approval.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Functions شيفرة حدثية تتوسع لصفر وتدفع عند تنفيذ.",
      "Durable Functions تنسق عمليات طويلة بحالة وموافقات ومهلات.",
      "Logic Apps تكامل مرئي بموصلات قياسية سريعة.",
      "Event Grid إشعار حدث سريع، وService Bus عمل موثوق.",
      "عدم تكرار المعالجة شرط كل حدث ورسالة.",
    ],
    takeawaysEn: [
      "Functions are event code scaling to zero, billed on execution.",
      "Durable Functions orchestrate long processes with state, approvals, timeouts.",
      "Logic Apps are visual integration with fast standard connectors.",
      "Event Grid is fast event notification; Service Bus is reliable work.",
      "Idempotent processing is mandatory for every event and message.",
    ],
    glossary: [
      {
        term: "دوال Azure (Azure Functions)",
        definition: {
          ar: "حوسبة بلا خوادم حدثية بمشغلات وروابط وتوسع لصفر.",
          en: "Event-driven serverless compute with triggers, bindings, scale to zero.",
        },
      },
      {
        term: "مشغل (Trigger)",
        definition: {
          ar: "حدث يبدأ دالة كطلب HTTP أو مؤقت أو رسالة قائمة.",
          en: "Event starting a function such as HTTP, timer, queue message.",
        },
      },
      {
        term: "دوال دائمة (Durable Functions)",
        definition: {
          ar: "تنسيق عمليات طويلة بحالة محفوظة وأنشطة قابلة إعادة.",
          en: "Orchestrating long processes with persisted state and retryable activities.",
        },
      },
      {
        term: "تطبيقات منطق (Logic Apps)",
        definition: {
          ar: "تدفقات تكامل مرئية بموصلات جاهزة لمئات خدمات.",
          en: "Visual integration workflows with ready connectors to hundreds of services.",
        },
      },
      {
        term: "شبكة أحداث (Event Grid)",
        definition: {
          ar: "موجه أحداث خفيف من ناشرين لمشتركين متعددين بمرشحات.",
          en: "Lightweight event router from publishers to many filtered subscribers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: serverless at a glance\naz functionapp list -g rg-shop-prod --output table\naz eventgrid topic list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "رفع صورة يجب أن يولد مصغرة تلقائيًا بلا خادم دائم وكلفة عند خمول صفر. النمط؟",
        questionEn:
          "An image upload must generate a thumbnail automatically with no permanent server and zero idle cost. Pattern?",
        optionsAr: [
          "آلة افتراضية دائمة تنتظر",
          "Cron على حاسوب مطور",
          "حدث Blob عبر Event Grid أو قائمة إلى Azure Function عديمة تكرار",
          "قاعدة بيانات فقط",
        ],
        optionsEn: [
          "Permanent waiting VM",
          "Cron on a developer laptop",
          "Blob event via Event Grid or queue to an idempotent Azure Function",
          "Database alone",
        ],
        answer: 2,
        explanationAr: "Functions حدثية تتوسع لصفر وتدفع عند تنفيذ فقط.",
        explanationEn:
          "Functions are event-driven, scale to zero, bill only on execution.",
      },
      {
        questionAr:
          "طلب شراء يحتاج موافقة مدير خلال 48 ساعة ثم دفع وشحن بحالة تنجو من إعادة تشغيل. الأداة؟",
        questionEn:
          "An order needs manager approval within 48 hours then payment and shipping with state surviving restarts. Tool?",
        optionsAr: [
          "دالة HTTP واحدة طويلة تنتظر",
          "مؤقت يومي يفحص بريدًا",
          "طابور بلا حالة",
          "Durable Functions بمنسق وأنشطة ومهلة وحدث موافقة",
        ],
        optionsEn: [
          "One long HTTP function waiting",
          "Daily timer checking email",
          "Stateless queue alone",
          "Durable Functions with orchestrator, activities, timeout, approval event",
        ],
        answer: 3,
        explanationAr:
          "التنسيق الدائم يحفظ حالة عملية طويلة وموافقاتها ومهلاتها.",
        explanationEn:
          "Durable orchestration persists long-process state, approvals, and timeouts.",
      },
      {
        questionAr:
          "فريق أعمال يريد ربط بريد وSharePoint وSAP بتدفق مرئي وموصلات جاهزة بلا شيفرة كثيرة. الاختيار؟",
        questionEn:
          "A business team wants email, SharePoint, and SAP connected in a visual flow with ready connectors and little code. Choice?",
        optionsAr: [
          "آلات افتراضية وبرمجيات وسيطة يدوية",
          "Logic Apps بموصلات وتتبع تشغيل مرئي",
          "Cosmos DB فقط",
          "NSG وجداول توجيه",
        ],
        optionsEn: [
          "VMs and hand-written middleware",
          "Logic Apps with connectors and visual run tracking",
          "Cosmos DB alone",
          "NSG and route tables",
        ],
        answer: 1,
        explanationAr: "Logic Apps مصممة لتكامل قياسي مرئي بموصلات.",
        explanationEn:
          "Logic Apps are built for visual standard integration with connectors.",
      },
      {
        questionAr:
          "حدث دفع عولج مرتين فخصم عميل مرتين عند إعادة تسليم. الإصلاح الجذري؟",
        questionEn:
          "A payment event processed twice charged a customer twice on redelivery. Root fix?",
        optionsAr: [
          "معالجة عديمة تكرار بمفتاح عدم تكرار ومعرف حدث يفحص قبل خصم",
          "إلغاء إعادة محاولة نهائيًا",
          "خصم أسرع",
          "طابور أكبر فقط",
        ],
        optionsEn: [
          "Idempotent processing with idempotency key and event ID checked before charging",
          "Disable retries entirely",
          "Charge faster",
          "Only a bigger queue",
        ],
        answer: 0,
        explanationAr:
          "الأحداث قد تتكرر، فالأثر المالي يجب أن يحدث مرة واحدة منطقيًا.",
        explanationEn:
          "Events may repeat; financial effect must happen logically once.",
      },
    ],
  },
  {
    slug: "azure-service-bus-event-hubs-messaging",
    titleAr:
      "الرسائل والأحداث: Service Bus وEvent Hubs وفك الاقتران (Messaging & Event Streaming)",
    titleEn: "Messaging and events: Service Bus, Event Hubs, and decoupling",
    summaryAr:
      "فك اقتران أنظمة برسائل موثوقة: ناقل خدمة Azure (Azure Service Bus) بقوائم وموضوعات واشتراكات وجلسات وطابور ميت، ومراكز أحداث (Event Hubs) لتدفق بيانات ضخمة، والفرق عن Event Grid، بأنماط ملحمة (Saga) وصندوق صادر (Outbox) وعدم تكرار وترتيب ومعالجة فشل.",
    summaryEn:
      "Decoupling systems with reliable messaging: Azure Service Bus queues, topics, subscriptions, sessions, dead letter, Event Hubs for huge data streaming, difference from Event Grid, with saga, outbox, idempotency, ordering, and failure handling.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview",
    prerequisitesAr: [
      "إكمال وحدة التخزين والشبكات والبيانات وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the storage, networking, and data unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "اختيار قائمة أو موضوع واشتراكات Service Bus بحسب نمط توزيع.",
      "ضبط قفل رسالة ومهلة وطابور ميت (Dead Letter) وإعادة محاولة.",
      "ضمان ترتيب بجلسات (Sessions) لرسائل كيان واحد.",
      "استخدام Event Hubs لتدفق قياس عن بعد ضخم بأقسام ومستهلكين.",
      "تصميم ملحمة (Saga) وصندوق صادر (Outbox) لمعاملات موزعة بلا خصم مزدوج.",
    ],
    objectivesEn: [
      "Choose Service Bus queue or topic subscriptions by distribution pattern.",
      "Set message lock, timeout, dead letter, and retries.",
      "Guarantee ordering with sessions for one entity messages.",
      "Use Event Hubs for huge telemetry streaming with partitions and consumers.",
      "Design saga and outbox for distributed transactions without double charge.",
    ],
    explanationAr: [
      "ناقل خدمة Azure (Azure Service Bus) وسيط رسائل مؤسسي موثوق: قائمة (Queue) لمنتج ومستهلك متنافس على عمل، وموضوع (Topic) ينشر لاشتراكات (Subscriptions) متعددة بمرشحات كل منها نسخة مستقلة. رسالة تُقفل عند استلامها (Peek-Lock) فتختفي مؤقتًا، وتُحذف عند إكمال ناجح، وتعود عند فشل أو انتهاء قفل، وبعد محاولات قصوى تذهب طابورًا ميتًا (Dead Letter Queue) للتحقيق لا للضياع الصامت.",
      "جلسات (Sessions) تضمن ترتيب رسائل كيان واحد كمطلبات عميل أو حساب بنكي بمعرف جلسة يعالجه مستهلك واحد في وقت، بينما كيانات أخرى تتوازى. خصائص رسالة مخصصة ومرشحات اشتراك توجه بحسب نوع أو منطقة أو مبلغ. رسائل مجدولة ومهلة حياة (TTL) وتكرار كشف (Duplicate Detection) بمعرف رسالة ضمن نافذة، كلها أدوات موثوقية يجب ضبطها بوعي لا افتراضيًا أعمى.",
      "مراكز أحداث (Event Hubs) منصة تدفق بيانات ضخمة (Event Streaming) لملايين أحداث قياس عن بعد وسجلات ونقرات في الثانية، بأقسام (Partitions) توازي واحتفاظ قابل إعادة تشغيل ومجموعات مستهلكين (Consumer Groups) تقرأ التدفق نفسه مستقلة بسرعات مختلفة. هي سجل تدفق لا طابور عمل: مستهلك يقرأ بموضعه (Offset) ويعيد من نقطة، ورسالة لا تُقفل وتُحذف فرديًا كـService Bus.",
      "فك الاقتران (Decoupling) برسائل يجعل منتجًا لا ينتظر مستهلكًا بطيئًا أو واقعًا، ويمتص ذروات في قائمة تُعالج بقدرة ثابتة. معاملة موزعة عبر خدمات لا تملك معاملة ACID واحدة، فملحمة (Saga) خطوات محلية مع تعويضات عند فشل، وصندوق صادر (Outbox) يكتب حدثًا في قاعدة الخدمة بنفس معاملة بياناتها ثم ينشره ناقل موثوق، فيمنع حدثًا بلا بيانات أو بيانات بلا حدث.",
    ],
    explanationEn: [
      "Azure Service Bus is a reliable enterprise message broker: a queue for competing consumers on work, a topic publishing to multiple subscriptions with filters, each an independent copy. A message locks on receipt in peek-lock, hidden temporarily, deleted on successful completion, returning on failure or lock expiry, and after maximum deliveries goes to a dead-letter queue for investigation, not silent loss.",
      "Sessions guarantee ordering for one entity such as a customer orders or bank account, with a session ID processed by one consumer at a time while other entities parallelize. Custom message properties and subscription filters route by type, Region, or amount. Scheduled messages, time-to-live, and duplicate detection by message ID within a window are reliability tools to set consciously, not blind defaults.",
      "Event Hubs is a huge event-streaming platform for millions of telemetry, log, and click events per second, with partitions for parallelism, replayable retention, and consumer groups reading the same stream independently at different speeds. It is a stream log, not a work queue: consumers read by offset and replay from a point; messages are not individually locked and deleted like Service Bus.",
      "Decoupling with messages frees producers from waiting on slow or down consumers and absorbs peaks in a queue processed at steady capacity. A distributed transaction across services has no single ACID transaction, so a saga is local steps with compensations on failure, and an outbox writes an event in the service database in the same transaction as its data, then a relay publishes it, preventing event without data or data without event.",
    ],
    sections: [
      {
        title: {
          ar: "قائمة أم موضوع أم تدفق؟ (Queue, Topic, or Stream?)",
          en: "Queue, topic, or stream?",
        },
        paragraphs: {
          ar: [
            "عمل واحد يعالجه أي عامل متاح لقائمة، وحدث طلب منشأ يحتاجه مخزون وشحن وفوترة لموضوع باشتراكات مرشحة، وملايين قياسات أجهزة لمراكز أحداث بأقسام. اختيار خاطئ يكلف: تدفق ضخم في Service Bus يخنقه، وعمل مالي موثوق في Event Grid يضيع ضمانات قفل وطابور ميت، وحدث بسيط متعدد مشتركين في قائمة يسرق مستهلك نسخة غيره. ابدأ من نمط استهلاك وضمانات لا من اسم خدمة.",
          ],
          en: [
            "One work item any available worker processes goes to a queue; an order-created event needed by inventory, shipping, and billing goes to a topic with filtered subscriptions; millions of device telemetry to Event Hubs partitions. Wrong choice costs: huge streaming chokes Service Bus, reliable financial work in Event Grid loses lock and dead-letter guarantees, a simple multi-subscriber event in a queue lets one consumer steal another copy. Start from consumption pattern and guarantees, not service name.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az servicebus namespace list -g rg-shop-prod --output table\naz servicebus queue list -g rg-shop-prod --namespace-name sb-shop-prod --output table\naz eventhubs namespace list -g rg-shop-prod --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الرسائل والأحداث: Service Bus وEvent Hubs وفك الاقتران.",
            en: "A runnable, reviewable practical example for: Messaging and events: Service Bus, Event Hubs, and decoupling.",
          },
          expectedOutput: "sb-shop-prod  Active",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "رسالة عمل وحدث إشعار وتدفق قياس ثلاثة أنماط بثلاث خدمات مختلفة.",
            en: "Work message, notification event, and telemetry stream are three patterns with three different services.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي وسيط رسائل؟ (Decision Guide)",
            en: "Decision: which messaging broker?",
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
                "Service Bus Queue",
                "عمل موثوق لمستهلكين متنافسين وطابور ميت",
                "إنتاجية أقل من تدفق ضخم",
              ],
              cellsEn: [
                "Service Bus Queue",
                "Reliable work for competing consumers, dead letter",
                "Lower throughput than huge streaming",
              ],
            },
            {
              cellsAr: [
                "Service Bus Topic",
                "حدث لاشتراكات متعددة بمرشحات مستقلة",
                "كل اشتراك نسخة وكلفة إدارة",
              ],
              cellsEn: [
                "Service Bus Topic",
                "Event to multiple filtered independent subscriptions",
                "Each subscription a copy and management cost",
              ],
            },
            {
              cellsAr: [
                "Event Hubs",
                "ملايين أحداث تدفق واحتفاظ وإعادة تشغيل",
                "لا قفل رسالة فردي ولا طابور عمل",
              ],
              cellsEn: [
                "Event Hubs",
                "Millions of streaming events, retention, replay",
                "No per-message lock or work queue",
              ],
            },
            {
              cellsAr: [
                "Event Grid",
                "إشعار حدث سريع لمشتركين متعددين",
                "ضمانات عمل موثوق أضعف",
              ],
              cellsEn: [
                "Event Grid",
                "Fast event notification to many subscribers",
                "Weaker reliable-work guarantees",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فشل وطابور ميت وعدم تكرار (Failure & Dead Letter)",
          en: "Failure, dead letter, and idempotency",
        },
        paragraphs: {
          ar: [
            "مستهلك يفشل لعطل مؤقت يعيد رسالة بتراجع، ورسالة سامة بتنسيق فاسد تذهب ميتة بعد محاولات حتى لا تسد قائمة، وتنبيه عند نمو ميت وتحقيق وإعادة إرسال بعد إصلاح. معالجة عديمة تكرار بمعرف رسالة أو مفتاح عمل، لأن قفلًا منتهيًا أثناء معالجة طويلة يعيد رسالة لمستهلك آخر فيعملان معًا. جدد قفلًا لعمل طويل أو اجعل عملًا قصيرًا مقسمًا، وراقب عمر أقدم رسالة لا عددها فقط.",
          ],
          en: [
            "A consumer failing transiently returns the message with backoff; a poison message with corrupt format dead-letters after attempts so it does not block the queue, with alerts on dead-letter growth, investigation, and resubmission after fix. Idempotent processing by message ID or business key, because a lock expiring during long processing returns the message to another consumer so both work together. Renew locks for long work or split work short, and watch oldest message age, not only count.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az servicebus queue show -g rg-shop-prod --namespace-name sb-shop-prod -n orders \\\n  --query "{active:countDetails.activeMessageCount,dead:countDetails.deadLetterMessageCount}"',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الرسائل والأحداث: Service Bus وEvent Hubs وفك الاقتران.",
            en: "A runnable, reviewable practical example for: Messaging and events: Service Bus, Event Hubs, and decoupling.",
          },
          expectedOutput: "active 12  dead 0",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "طابور ميت بلا تنبيه ومالك مقبرة رسائل صامتة.",
            en: "A dead-letter queue without alerts and owner is a silent message graveyard.",
          },
        },
      },
      {
        title: {
          ar: "ملحمة وصندوق صادر (Saga & Outbox)",
          en: "Saga and outbox",
        },
        paragraphs: {
          ar: [
            "طلب شراء عبر مخزون ودفع وشحن: ملحمة تنسق حجز مخزون ثم خصم دفع ثم شحن، وعند فشل دفع تحرر حجزًا بتعويض، وكل خطوة حدث ورسالة عديمة تكرار وحالة ملحمة محفوظة. صندوق صادر في كل خدمة يكتب حدثها مع بياناتها بمعاملة واحدة وناقل ينشره لService Bus، فيغلق ثغرة نجاح قاعدة وفشل نشر. تتبع معرف ارتباط (Correlation ID) عبر كل رسالة وخدمة لتشخيص طلب واحد في بحر أحداث.",
          ],
          en: [
            "An order across inventory, payment, shipping: a saga coordinates reserve inventory, charge payment, ship, and on payment failure releases reservation by compensation, each step an idempotent event and message with persisted saga state. An outbox in each service writes its event with its data in one transaction and a relay publishes to Service Bus, closing the gap of database success and publish failure. Trace a correlation ID across every message and service to diagnose one order in a sea of events.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az servicebus topic list -g rg-shop-prod --namespace-name sb-shop-prod --output table\naz servicebus topic subscription list -g rg-shop-prod --namespace-name sb-shop-prod \\\n  --topic-name order-events --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: الرسائل والأحداث: Service Bus وEvent Hubs وفك الاقتران.",
            en: "A runnable, reviewable practical example for: Messaging and events: Service Bus, Event Hubs, and decoupling.",
          },
          expectedOutput: "order-events  inventory, shipping, billing",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "معرف ارتباط واحد عبر رسائل ملحمة يحول تحقيق حادث من تخمين إلى تتبع.",
            en: "One correlation ID across saga messages turns incident investigation from guessing into tracing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسالة سامة تسد قائمة بلا طابور ميت",
          en: "Mistake: poison message blocking queue without dead letter",
        },
        body: {
          ar: "تعيد محاولة للأبد وتوقف عملًا سليمًا خلفها؛ محاولات قصوى وميت وتنبيه.",
          en: "It retries forever stopping healthy work behind it; max deliveries, dead letter, alert.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض ترتيب عام بلا جلسات",
          en: "Mistake: assuming global ordering without sessions",
        },
        body: {
          ar: "رسائل كيان تصل بغير ترتيب عند توازي؛ جلسة لكل كيان ومعالج واحد لها.",
          en: "Entity messages arrive out of order in parallel; session per entity, one processor.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر حدث خارج معاملة قاعدة بيانات",
          en: "Mistake: publishing event outside database transaction",
        },
        body: {
          ar: "تنجح قاعدة ويفشل نشر أو عكسه؛ صندوق صادر بنفس معاملة وناقل موثوق.",
          en: "Database succeeds and publish fails or reverse; outbox in same transaction with reliable relay.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم رسائل طلب شراء (Order Messaging)",
          en: "Exercise: design order messaging",
        },
        prompt: {
          ar: "طلب يمر مخزونًا ودفعًا وشحنًا وفوترة: اختر موضوعًا واشتراكات وجلسات وملحمة وصندوق صادر.",
          en: "An order passes inventory, payment, shipping, billing: choose topic, subscriptions, sessions, saga, outbox.",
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
          code: "cat <<'EOF'\nTopic order-events -> subscriptions inventory/shipping/billing (filters)\nSessionId = orderId for ordering; idempotency key per step\nSaga state persisted; compensation release reservation on payment fail\nOutbox in each service DB, relay publishes, correlationId everywhere\nEOF",
          explanation: {
            ar: "رسائل موثوقة مرتبة قابلة تعويض وتتبع.",
            en: "Reliable ordered messaging with compensation and tracing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدفق قياس أجهزة (Device Telemetry Stream)",
          en: "Exercise: device telemetry stream",
        },
        prompt: {
          ar: "مليون جهاز يرسل قياسًا كل دقيقة وتحليل لحظي وأرشيف: صمم Event Hubs بأقسام ومستهلكين واحتفاظ.",
          en: "A million devices send telemetry every minute with real-time analysis and archive: design Event Hubs partitions, consumers, retention.",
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
          code: "cat <<'EOF'\nEvent Hubs: partition key deviceId, 32 partitions, retention 7d\nConsumer groups: realtime alerts, analytics, archive to Data Lake\nSchema registry + dead-letter side stream for malformed events\nEOF",
          explanation: {
            ar: "تدفق ضخم متوازٍ قابل إعادة تشغيل لأغراض متعددة.",
            en: "Huge parallel stream replayable for multiple purposes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Service Bus عمل موثوق بقفل وطابور ميت وجلسات ترتيب.",
      "موضوع واشتراكات حدث واحد لنسخ مستقلة مرشحة.",
      "Event Hubs تدفق ضخم بأقسام واحتفاظ وإعادة تشغيل.",
      "ملحمة تعوض فشل خطوات موزعة، وصندوق صادر يمنع حدثًا بلا بيانات.",
      "عدم تكرار ومعرف ارتباط شرطا رسائل إنتاجية.",
    ],
    takeawaysEn: [
      "Service Bus is reliable work with locks, dead letter, ordering sessions.",
      "Topic and subscriptions give one event independent filtered copies.",
      "Event Hubs is huge streaming with partitions, retention, replay.",
      "Saga compensates distributed step failure; outbox prevents event without data.",
      "Idempotency and correlation ID are mandatory production messaging.",
    ],
    glossary: [
      {
        term: "ناقل خدمة (Service Bus)",
        definition: {
          ar: "وسيط رسائل مؤسسي بقوائم وموضوعات وجلسات وطابور ميت.",
          en: "Enterprise message broker with queues, topics, sessions, dead letter.",
        },
      },
      {
        term: "طابور ميت (Dead Letter Queue)",
        definition: {
          ar: "مكان رسائل فشلت محاولاتها للتحقيق وإعادة إرسال.",
          en: "Place for messages exhausting deliveries, for investigation and resubmission.",
        },
      },
      {
        term: "جلسة (Session)",
        definition: {
          ar: "ضمان ترتيب رسائل كيان واحد بمعالج واحد في وقت.",
          en: "Ordering guarantee for one entity messages by one processor at a time.",
        },
      },
      {
        term: "مراكز أحداث (Event Hubs)",
        definition: {
          ar: "منصة تدفق أحداث ضخمة بأقسام واحتفاظ وإعادة تشغيل.",
          en: "Huge event-streaming platform with partitions, retention, replay.",
        },
      },
      {
        term: "صندوق صادر (Outbox)",
        definition: {
          ar: "كتابة حدث مع بيانات خدمة بمعاملة واحدة ثم نشره بناقل.",
          en: "Writing an event with service data in one transaction, then relay publishing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: messaging at a glance\naz servicebus namespace list -g rg-shop-prod --output table\naz eventhubs namespace list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "حدث طلب منشأ يحتاجه مخزون وشحن وفوترة كل بنسخته ومرشحه. نمط Service Bus؟",
        questionEn:
          "An order-created event needed by inventory, shipping, billing each with its copy and filter. Service Bus pattern?",
        optionsAr: [
          "قائمة واحدة لمستهلكين متنافسين",
          "Event Grid فقط",
          "ذاكرة Redis",
          "موضوع باشتراكات متعددة مرشحة",
        ],
        optionsEn: [
          "One queue for competing consumers",
          "Event Grid only",
          "Redis cache",
          "Topic with multiple filtered subscriptions",
        ],
        answer: 3,
        explanationAr: "الموضوع ينشر نسخة مستقلة لكل اشتراك مرشح.",
        explanationEn:
          "A topic publishes an independent copy to each filtered subscription.",
      },
      {
        questionAr:
          "رسائل حساب بنكي يجب معالجتها بترتيب إصدارها بينما حسابات أخرى تتوازى. آلية؟",
        questionEn:
          "Bank account messages must process in issue order while other accounts parallelize. Mechanism?",
        optionsAr: [
          "قائمة بلا ترتيب",
          "جلسات Service Bus بمعرف جلسة هو معرف حساب",
          "مستهلك واحد لكل الحسابات",
          "حذف رسائل قديمة",
        ],
        optionsEn: [
          "Unordered queue",
          "Service Bus sessions with session ID as account ID",
          "One consumer for all accounts",
          "Delete old messages",
        ],
        answer: 1,
        explanationAr: "الجلسة ترتب كيانًا واحدًا وتوازي كيانات أخرى.",
        explanationEn: "Sessions order one entity and parallelize others.",
      },
      {
        questionAr:
          "مليون جهاز قياس عن بعد يرسل باستمرار وتحليلات متعددة تعيد قراءة تدفق. منصة؟",
        questionEn:
          "A million telemetry devices send continuously and multiple analytics replay the stream. Platform?",
        optionsAr: [
          "Event Hubs بأقسام ومجموعات مستهلكين واحتفاظ قابل إعادة",
          "قائمة Service Bus واحدة",
          "Logic Apps فقط",
          "حاوية Blob عامة",
        ],
        optionsEn: [
          "Event Hubs with partitions, consumer groups, replayable retention",
          "One Service Bus queue",
          "Logic Apps only",
          "Public Blob container",
        ],
        answer: 0,
        explanationAr: "التدفق الضخم وإعادة التشغيل قلب Event Hubs.",
        explanationEn: "Huge streaming and replay are Event Hubs core.",
      },
      {
        questionAr:
          "قاعدة خدمة نجحت ونشر حدثها فشل فلم يعرف أحد بطلب جديد. نمط إصلاح؟",
        questionEn:
          "A service database succeeded and its event publish failed so nobody knew of a new order. Fix pattern?",
        optionsAr: [
          "نشر حدث قبل قاعدة دائمًا",
          "إعادة تشغيل خدمة",
          "صندوق صادر يكتب حدثًا بمعاملة قاعدة نفسها وناقل ينشره موثوقًا",
          "حذف حدث مفقود",
        ],
        optionsEn: [
          "Always publish event before database",
          "Restart service",
          "Outbox writing event in same database transaction with reliable relay publishing",
          "Delete missing event",
        ],
        answer: 2,
        explanationAr: "الصندوق الصادر يجعل بيانات وحدثًا ذريين محليًا ثم ينشر.",
        explanationEn:
          "Outbox makes data and event locally atomic, then publishes.",
      },
    ],
  },
];
