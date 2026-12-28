import type { CourseLesson } from "@/data/course-types";

export const cicdUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "deployment-strategies",
    titleAr:
      "استراتيجيات النشر (Deployment Strategies): متدحرج (Rolling) وأزرق-أخضر (Blue-Green) وكناري (Canary) وأعلام ميزات",
    titleEn:
      "Deployment strategies: rolling, blue-green, canary, and feature flags",
    summaryAr:
      "كيف يصل الإصدار الجديد للمستخدمين دون توقف ودون مقامرة؟ نقارن النشر المتدحرج والأزرق-الأخضر والكناري والظل (Shadow) بمعايير خطر وتكلفة وسرعة تراجع، ونربطها بأعلام الميزات ونشر تدريجي (Progressive Delivery) تحكمه مقاييس صحة لا حدس.",
    summaryEn:
      "How does a new release reach users without downtime and without gambling? We compare rolling, blue-green, canary, and shadow deployments by risk, cost, and rollback speed, tying them to feature flags and progressive delivery governed by health metrics, not intuition.",
    duration: "55 دقيقة",
    source: "https://martinfowler.com/bliki/BlueGreenDeployment.html",
    prerequisitesAr: [
      "بيئات محمية وأثر بالبصمة من الدروس السابقة.",
      "فكرة موازن حمل وفحص صحة أساسية.",
    ],
    prerequisitesEn: [
      "Protected environments and digest artifact from previous lessons.",
      "Basic load balancer and health check concepts.",
    ],
    objectivesAr: [
      "مقارنة استراتيجيات النشر بمعايير خطر وتكلفة وتراجع وتوافق نسخ.",
      "تصميم نشر كناري (Canary) بنسب ومقاييس حكم وتراجع آلي.",
      "ضمان توافق نسختين متعايشتين أثناء النشر المتدحرج والأزرق-الأخضر.",
      "فصل نشر الشيفرة عن إطلاق الميزة بأعلام ونشر تدريجي.",
      "اختيار استراتيجية بحسب حجم الخدمة وخطر التغيير لا الموضة.",
    ],
    objectivesEn: [
      "Compare deployment strategies by risk, cost, rollback, and version compatibility.",
      "Design a canary deployment with percentages, judgment metrics, and automatic rollback.",
      "Ensure two coexisting versions stay compatible during rolling and blue-green.",
      "Separate code deployment from feature release with flags and progressive delivery.",
      "Choose a strategy by service size and change risk, not fashion.",
    ],
    explanationAr: [
      "النشر المتدحرج (Rolling Deployment) يستبدل النسخ تدريجيًا: نسخة جديدة تدخل الخدمة بعد فحص صحتها ونسخة قديمة تخرج، حتى تكتمل المجموعة دون توقف وبكلفة بنية شبه ثابتة. شرطه توافق النسختين المتعايشتين: واجهات وقاعدة بيانات ورسائل يفهمها القديم والجديد معًا طوال فترة التعايش، وإلا كسر النصف الجديد النصف القديم.",
      "الأزرق-الأخضر (Blue-Green) بيئتان كاملتان: الأزرق يخدم المستخدمين والأخضر يستقبل الجديد ويختبر بلا حركة حقيقية، ثم يحوّل موازن الحمل الحركة كلها دفعة واحدة، والتراجع تحويل عكسي فوري ما دام الأزرق حيًا. ثمنه بنية مضاعفة مؤقتًا وتحدي حالة وقاعدة بيانات مشتركة بين البيئتين، ومكسبه لحظة قطع واضحة وتراجع بثوانٍ.",
      "الكناري (Canary) ينشر الجديد لنسبة صغيرة حقيقية من الحركة — ١٪ ثم ٥٪ ثم ٢٥٪ — ويقارن مقاييس صحته بمجموعة التحكم: أخطاء وزمن استجابة وتحويل شراء. تقدم النسبة مشروط بسلامة المقاييس زمنًا كافيًا، وتدهورها تراجع آلي بلا اجتماع طارئ. الكناري أقوى كشف واقعي وأبطأ إكمالًا، ويحتاج مراقبة وتوجيه حركة دقيقين ليستحق اسمه.",
      "النشر التدريجي (Progressive Delivery) يجمع الكناري وأعلام الميزات وتحليلًا آليًا: شيفرة تصل الجميع نائمة، ميزة تفتح لشرائح بمقاييس حكم، وتوسع أو إطفاء بقرار بيانات. اختيار الاستراتيجية بحسب الخطر: إصلاح تافه متدحرج سريع، تغيير دفع حساس كناري بطيء، قطع بنية كبير أزرق-أخضر. استراتيجية واحدة لكل شيء إما مخاطرة أو بطء زائد.",
    ],
    explanationEn: [
      "A rolling deployment replaces instances gradually: a new instance enters service after its health check and an old one leaves, until the fleet completes without downtime at near-constant infrastructure cost. Its condition is compatibility between coexisting versions: interfaces, database, and messages understood by old and new together throughout coexistence, or the new half breaks the old half.",
      "Blue-green is two complete environments: blue serves users, green receives the new version and is tested without real traffic, then the load balancer switches all traffic at once, and rollback is an instant switch back while blue lives. Its price is temporarily doubled infrastructure and shared state/database challenges between environments; its gain is a clear cutover moment and seconds-fast rollback.",
      "A canary deploys the new version to a small real traffic slice—1%, then 5%, then 25%—comparing its health metrics against the control group: errors, latency, purchase conversion. Percentage advancement is conditioned on metrics staying healthy long enough, and degradation triggers automatic rollback without an emergency meeting. Canary is the strongest real-world detection and slowest to complete, needing precise observability and traffic routing to deserve its name.",
      "Progressive delivery combines canary, feature flags, and automated analysis: code reaches everyone dormant, a feature opens to slices with judgment metrics, and expansion or shutdown is a data decision. Choose strategy by risk: a trivial fix rolls fast, a sensitive payment change canaries slowly, a big infrastructure cutover goes blue-green. One strategy for everything is either recklessness or excess slowness.",
    ],
    sections: [
      {
        title: {
          ar: "كناري متجرنا: نسب ومقاييس وتراجع آلي",
          en: "Our store canary: percentages, metrics, automatic rollback",
        },
        paragraphs: {
          ar: [
            "إصدار يغير حساب الشحن ينشر كناريًا: ٥٪ من الحركة عشرين دقيقة بمقارنة معدل أخطاء الدفع وزمن الاستجابة ونسبة إتمام الشراء بمجموعة التحكم، ثم ٢٥٪ ثم ٥٠٪ ثم كامل، وكل خطوة مشروطة بفارق مقاييس ضمن حد متفق. تدهور يتجاوز الحد يوقف التقدم ويعيد الحركة للقديم آليًا وينبه المناوب بتقرير مقارنة.",
            "نسبة صغيرة جدًا على حركة قليلة لا تنتج دلالة إحصائية؛ كناري بلا حجم عينة كافٍ مسرح طمأنينة. احسب زمن كل خطوة من حجم حركتك ومعدل الخطأ الأساسي لا من قالب جاهز.",
          ],
          en: [
            "A release changing shipping calculation deploys as canary: 5% of traffic for twenty minutes comparing payment error rate, latency, and checkout completion against control, then 25%, 50%, full, each step conditioned on metric differences within an agreed bound. Degradation beyond the bound halts advancement, returns traffic to the old version automatically, and alerts the on-call with a comparison report.",
            "Too small a percentage on low traffic yields no statistical significance; a canary without sufficient sample size is reassurance theater. Calculate each step's duration from your traffic volume and baseline error rate, not a ready template.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# خطوات كناري بمقاييس حكم وتراجع آلي (مفهوم Argo Rollouts)\nstrategy:\n  canary:\n    steps:\n      - setWeight: 5\n      - pause: { duration: 20m }   # تحليل مقاييس مقابل التحكم\n      - setWeight: 25\n      - pause: { duration: 20m }\n      - setWeight: 50\n      - pause: { duration: 10m }\n    analysis:\n      templates: [{ templateName: error-rate }]\n      # تدهور يتجاوز الحد → تراجع آلي للنسخة المستقرة",
          explanation: {
            ar: "نسب متدرجة بتحليل مقاييس بينها وتراجع آلي عند التدهور.",
            en: "Gradual weights with metric analysis between them and automatic rollback on degradation.",
          },
          expectedOutput:
            "canary 5% ✓ errors 0.21% vs control 0.19% → advancing",
        },
        table: {
          title: {
            ar: "قرار: أي استراتيجية لأي تغيير؟",
            en: "Decision: which strategy for which change?",
          },
          headers: {
            ar: ["التغيير", "الاستراتيجية", "لماذا", "التراجع"],
            en: ["Change", "Strategy", "Why", "Rollback"],
          },
          rows: [
            {
              cellsAr: [
                "إصلاح تافه منخفض الخطر",
                "متدحرج سريع",
                "كلفة ثابتة وإكمال سريع",
                "نشر السابق متدحرجًا",
              ],
              cellsEn: [
                "Trivial low-risk fix",
                "Fast rolling",
                "Constant cost, quick completion",
                "Roll the previous version",
              ],
            },
            {
              cellsAr: [
                "منطق دفع أو تسعير حساس",
                "كناري بمقاييس",
                "كشف واقعي على نسبة صغيرة",
                "إعادة حركة آلية",
              ],
              cellsEn: [
                "Sensitive payment/pricing logic",
                "Canary with metrics",
                "Real detection on a small slice",
                "Automatic traffic return",
              ],
            },
            {
              cellsAr: [
                "قطع بنية أو ترحيل كبير",
                "أزرق-أخضر",
                "لحظة قطع واضحة واختبار كامل قبلها",
                "تحويل موازن فوري",
              ],
              cellsEn: [
                "Infrastructure cutover or big migration",
                "Blue-green",
                "Clear cutover moment, full prior testing",
                "Instant balancer switch",
              ],
            },
            {
              cellsAr: [
                "محرك جديد بلا ثقة مخرجات",
                "ظل ثم كناري",
                "مقارنة واقع بلا أثر مستخدم",
                "إيقاف النسخ فورًا",
              ],
              cellsEn: [
                "New engine, untrusted outputs",
                "Shadow then canary",
                "Real comparison, zero user effect",
                "Stop mirroring instantly",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توافق النسختين المتعايشتين شرط لا تفصيل",
          en: "Coexisting-version compatibility is a condition, not a detail",
        },
        paragraphs: {
          ar: [
            "أثناء أي نشر تدريجي تعيش نسختان: عميل قديم ينادي واجهة جديدة، وخدمة جديدة تكتب قاعدة يقرأها قديم، ورسالة بصيغة جديدة يستهلكها عامل قديم. قواعد التعايش: إضافات متوافقة أولًا، لا حذف حقل يقرأه قديم، قيم افتراضية آمنة، وتسامح قارئ مع حقول مجهولة. كسر التوافق يحول النشر التدريجي الآمن لانقطاع مضمون للنصف.",
            "اختبر التوافق صراحة في CI: عميل النسخة السابقة ضد خادم جديد والعكس في مسارات حرجة، قبل أن تكتشفه حركة حقيقية أثناء كناري.",
          ],
          en: [
            "During any gradual deployment two versions live: an old client calls a new API, a new service writes a database an old one reads, a new-format message is consumed by an old worker. Coexistence rules: compatible additions first, never delete a field the old reads, safe defaults, reader tolerance of unknown fields. Breaking compatibility turns safe gradual deployment into guaranteed outage for half.",
            "Test compatibility explicitly in CI: previous-version client against new server and vice versa on critical paths, before real traffic discovers it during a canary.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            '// قارئ متسامح: حقول جديدة مجهولة لا تكسر نسخة قديمة\ntype OrderEvent = { id: string; total: number; currency?: string };\nfunction handle(event: OrderEvent) {\n  const currency = event.currency ?? "EGP"; // افتراضي آمن للقديم\n  return record(event.id, event.total, currency);\n}',
          explanation: {
            ar: "إضافة اختيارية بقيمة افتراضية تبقي القديم والجديد متعايشين.",
            en: "An optional addition with a default keeps old and new coexisting.",
          },
          expectedOutput: "old worker + new event ✓ · new worker + old event ✓",
        },
      },
      {
        title: {
          ar: "ظل وأعلام: اختبار واقع بلا مخاطرة مستخدم",
          en: "Shadow and flags: real-world testing without user risk",
        },
        paragraphs: {
          ar: [
            "نشر الظل (Shadow Deployment) ينسخ حركة حقيقية لنسخة جديدة لا ترد على المستخدمين، فيقارن مخرجاتها وأداءها بالحية بلا أي أثر مرئي. يصلح لترحيل محرك تسعير أو بحث، بشرط عزل آثار جانبية: نسخة الظل لا ترسل بريدًا ولا تخصم دفعًا ولا تكتب حالة حقيقية.",
            "أعلام الميزات تكمل الصورة داخل النسخة الواحدة: نشر شيفرة للجميع وإطلاق ميزة لشرائح. استراتيجية النشر تحرك النسخ، والعلم يحرك التعرض للميزة؛ أقوى الأنظمة تستخدمهما معًا بحسب الخطر.",
          ],
          en: [
            "Shadow deployment copies real traffic to a new version that does not answer users, comparing its outputs and performance with live with zero visible effect. It suits migrating a pricing or search engine, provided side effects are isolated: the shadow version sends no email, charges no payment, writes no real state.",
            "Feature flags complete the picture inside one version: deploy code to everyone, release a feature to slices. Deployment strategy moves versions; the flag moves feature exposure; the strongest systems use both by risk.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# ظل: نسخة حركة للجديد دون رد على المستخدم أو آثار جانبية\nmirror:\n  from: production-traffic\n  to: store-shadow\n  percent: 10\n  sideEffects: disabled   # لا بريد لا دفع لا كتابة حالة\ncompare: [response-diff, latency, error-rate]",
          explanation: {
            ar: "حركة واقعية منسوخة بمقارنة مخرجات وآثار جانبية معطلة.",
            en: "Copied real traffic with output comparison and side effects disabled.",
          },
          expectedOutput: "shadow diff: 0.03% responses differ (investigating)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تراجع مجرّب خير من نشر مثالي",
            en: "Tip: a rehearsed rollback beats a perfect deployment",
          },
          body: {
            ar: "تمرّن على التراجع في تجريبي بانتظام وقِس زمنه؛ يوم الحادث ليس وقت اكتشاف أن زر التراجع يحتاج صلاحية لا يملكها المناوب أو نسخة حذفت من السجل.",
            en: "Rehearse rollback in staging regularly and measure its time; incident day is not when to discover the rollback button needs permission the on-call lacks or a version deleted from the registry.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كناري بلا مقاييس حكم",
          en: "Mistake: a canary without judgment metrics",
        },
        body: {
          ar: "نسبة صغيرة ثم تقدم بالحدس مسرح؛ حدد مقاييس وفارقًا مسموحًا وزمن عينة وتراجعًا آليًا قبل البدء.",
          en: "A small percentage advancing by intuition is theater; define metrics, allowed difference, sample time, and automatic rollback before starting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسر توافق أثناء تعايش نسختين",
          en: "Mistake: breaking compatibility while two versions coexist",
        },
        body: {
          ar: "حذف حقل يقرأه القديم أثناء نشر متدحرج يكسر نصف الحركة؛ إضافات متوافقة أولًا وحذف بعد اكتمال الانتقال.",
          en: "Deleting a field the old version reads during a rolling deploy breaks half the traffic; compatible additions first, deletion after transition completes.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ظل بآثار جانبية حقيقية",
          en: "Mistake: shadow with real side effects",
        },
        body: {
          ar: "نسخة ظل ترسل بريدًا أو تخصم دفعًا تكرر أثرًا على مستخدمين حقيقيين؛ عزل الآثار شرط قبل نسخ أي حركة.",
          en: "A shadow version sending email or charging payment duplicates effects on real users; side-effect isolation is a precondition before mirroring any traffic.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر استراتيجية لثلاثة تغييرات",
          en: "Exercise: choose strategies for three changes",
        },
        prompt: {
          ar: "اختر وبرر: (١) تصحيح نص في صفحة، (٢) محرك خصومات جديد، (٣) ترحيل قاعدة بيانات لمزود جديد. حدد تراجع كلٍّ وزمنه التقريبي.",
          en: "Choose and justify: (1) a text correction on a page, (2) a new discount engine, (3) database migration to a new provider. State each rollback and approximate time.",
        },
        requirements: {
          ar: [
            "مطابقة خطر التغيير لقوة الاستراتيجية.",
            "توافق نسختين مذكور حيث يلزم.",
          ],
          en: [
            "Match change risk to strategy strength.",
            "Coexisting-version compatibility mentioned where needed.",
          ],
        },
        hint: {
          ar: "كلما زاد أثر الخطأ على مال أو بيانات بطّئ التعرض وقوِّ التراجع.",
          en: "The more an error affects money or data, the slower the exposure and stronger the rollback.",
        },
        solution: {
          language: "text",
          code: "1) متدحرج سريع؛ تراجع بنشر السابق دقائق.\n2) ظل لمقارنة مخرجات ثم كناري بمقاييس دفع؛ تراجع حركة آلي ثوانٍ.\n3) أزرق-أخضر بمزامنة بيانات وقطع مجرّب؛ تراجع تحويل موازن ما دام القديم حيًا.",
          explanation: {
            ar: "الاستراتيجية بحسب الخطر لا واحدة لكل شيء.",
            en: "Strategy by risk, not one for everything.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم حكم كناري بالأرقام",
          en: "Exercise: design canary judgment in numbers",
        },
        prompt: {
          ar: "حركة متجر ٢٠٠ طلب/دقيقة ومعدل خطأ أساسي ٠٫٢٪. صمم خطوات كناري ومقاييس حكم وفارق تراجع، وبرر زمن كل خطوة بحجم العينة.",
          en: "Store traffic is 200 orders/minute with 0.2% baseline error. Design canary steps, judgment metrics, and rollback difference, justifying each step's duration by sample size.",
        },
        requirements: {
          ar: ["عينة كافية لدلالة في كل خطوة.", "مقياس عمل بجانب مقياس تقني."],
          en: [
            "Sufficient sample for significance at each step.",
            "A business metric beside a technical one.",
          ],
        },
        hint: {
          ar: "٥٪ من ٢٠٠ طلب/دقيقة عشرة طلبات/دقيقة؛ خطأ واحد يهز النسبة.",
          en: "5% of 200 orders/minute is ten orders/minute; one error shakes the rate.",
        },
        solution: {
          language: "text",
          code: "بداية 10% لمدة 30 دقيقة (600 طلب) لا 1% بلا دلالة\nحكم: خطأ دفع +0.3 نقطة عن التحكم أو إتمام شراء -2% → تراجع آلي\nثم 25% ثم 50% ثم كامل بزمن أقصر لعينة أكبر",
          explanation: {
            ar: "حجم العينة يحدد النسبة والزمن، والمقاييس تقنية وعمل معًا.",
            en: "Sample size determines percentage and duration; metrics are technical and business together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متدحرج للسريع الرخيص، كناري للحساس، أزرق-أخضر للقطع الكبير.",
      "توافق نسختين متعايشتين شرط كل نشر تدريجي.",
      "كناري بمقاييس حكم وعينة كافية وتراجع آلي أو هو مسرح.",
      "ظل يقارن واقعًا بلا أثر مستخدم بشرط عزل آثار جانبية.",
      "تراجع مجرّب مقاس الزمن جزء من استراتيجية النشر لا ملحقها.",
    ],
    takeawaysEn: [
      "Rolling for fast and cheap, canary for sensitive, blue-green for big cutovers.",
      "Coexisting-version compatibility conditions every gradual deployment.",
      "Canary with judgment metrics, sufficient sample, and automatic rollback—or it is theater.",
      "Shadow compares reality with zero user effect, provided side effects are isolated.",
      "A rehearsed, timed rollback is part of the deployment strategy, not its appendix.",
    ],
    glossary: [
      {
        term: "Rolling deployment",
        definition: {
          ar: "نشر متدحرج: استبدال نسخ تدريجيًا بلا توقف.",
          en: "Gradually replacing instances without downtime.",
        },
      },
      {
        term: "Blue-green",
        definition: {
          ar: "أزرق-أخضر: بيئتان كاملتان وقطع حركة دفعة واحدة.",
          en: "Two complete environments and one traffic cutover.",
        },
      },
      {
        term: "Canary",
        definition: {
          ar: "كناري: نسبة حركة حقيقية صغيرة بمقاييس حكم قبل التوسع.",
          en: "Small real traffic slice with judgment metrics before expanding.",
        },
      },
      {
        term: "Shadow deployment",
        definition: {
          ar: "نشر ظل: نسخ حركة لنسخة لا ترد ولا تؤثر.",
          en: "Mirroring traffic to a version that neither answers nor affects.",
        },
      },
      {
        term: "Progressive delivery",
        definition: {
          ar: "نشر تدريجي: كناري وأعلام وتحليل آلي بحسب مقاييس.",
          en: "Canary, flags, and automated analysis by metrics.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Deployment strategies (summary)\n# rolling: fast/cheap · blue-green: clear cutover, instant back\n# canary: small real slice + metrics + auto-rollback\n# shadow: mirrored traffic, side effects off · flags move exposure",
    quiz: [
      {
        questionAr: "تغيير منطق دفع حساس. الاستراتيجية الأنسب؟",
        questionEn: "A sensitive payment-logic change. Most fitting strategy?",
        optionsAr: [
          "كناري بنسب ومقاييس حكم وتراجع آلي",
          "متدحرج سريع للجميع فورًا",
          "نشر جمعة مساءً بلا مراقبة",
          "حذف النسخة القديمة قبل النشر",
        ],
        optionsEn: [
          "Canary with percentages, judgment metrics, automatic rollback",
          "Fast rolling to everyone immediately",
          "Friday evening deploy without monitoring",
          "Delete the old version before deploying",
        ],
        answer: 0,
        explanationAr:
          "أثر الخطأ على المال يبرر تعرضًا صغيرًا مقاسًا وتراجعًا آليًا قبل التوسع.",
        explanationEn:
          "Money impact justifies small measured exposure and automatic rollback before expanding.",
      },
      {
        questionAr:
          "أثناء نشر متدحرج حذفت النسخة الجديدة حقلًا تقرأه القديمة. النتيجة؟",
        questionEn:
          "During a rolling deploy the new version deletes a field the old reads. Result?",
        optionsAr: [
          "لا أثر لأن الجديد أحدث",
          "كسر نصف الحركة المتعايش؛ التوافق شرط التعايش",
          "تسريع النشر",
          "تراجع آلي مضمون",
        ],
        optionsEn: [
          "No effect because new is newer",
          "Breaking half the coexisting traffic; compatibility conditions coexistence",
          "Faster deployment",
          "Guaranteed automatic rollback",
        ],
        answer: 1,
        explanationAr:
          "نسختان تعيشان معًا أثناء التدحرج؛ حذف ما يقرأه القديم يكسره فورًا.",
        explanationEn:
          "Two versions live together while rolling; deleting what the old reads breaks it immediately.",
      },
      {
        questionAr: "كناري ١٪ على حركة ٢٠ طلبًا/دقيقة لدقيقتين ثم توسع. العلة؟",
        questionEn:
          "A 1% canary on 20 orders/minute for two minutes, then expand. The flaw?",
        optionsAr: [
          "النسبة كبيرة جدًا",
          "الزمن طويل جدًا",
          "عينة بلا دلالة إحصائية؛ الحكم مسرح طمأنينة",
          "لا علة؛ الكناري دائمًا آمن",
        ],
        optionsEn: [
          "The percentage is too large",
          "The duration is too long",
          "A sample without statistical significance; judgment is reassurance theater",
          "No flaw; canary is always safe",
        ],
        answer: 2,
        explanationAr:
          "طلبات معدودة لا تكشف فرق خطأ؛ حجم العينة يحدد النسبة والزمن.",
        explanationEn:
          "A handful of orders cannot reveal an error difference; sample size determines percentage and duration.",
      },
      {
        questionAr: "نسخة ظل ترسل بريد تأكيد حقيقيًا. الحكم؟",
        questionEn: "A shadow version sends real confirmation email. Verdict?",
        optionsAr: [
          "مفيد لاختبار البريد",
          "آمن إن كان البريد صحيحًا",
          "مطلوب لمقارنة المخرجات",
          "خطأ: آثار جانبية الظل يجب عزلها قبل نسخ الحركة",
        ],
        optionsEn: [
          "Useful for testing email",
          "Safe if the email is correct",
          "Required for output comparison",
          "Wrong: shadow side effects must be isolated before mirroring traffic",
        ],
        answer: 3,
        explanationAr:
          "الظل يقارن بلا أثر مستخدم؛ بريد أو دفع حقيقي يكرر أثرًا على ناس حقيقيين.",
        explanationEn:
          "Shadow compares with zero user effect; real email or payment duplicates effects on real people.",
      },
    ],
  },
  {
    slug: "database-migrations-in-cd",
    titleAr:
      "ترحيلات قاعدة البيانات في التسليم المستمر (Database Migrations in CD): توسعة وانكماش (Expand-Contract) بلا توقف",
    titleEn:
      "Database migrations in continuous delivery: expand-contract with zero downtime",
    summaryAr:
      "الشيفرة تتراجع بثوانٍ والبيانات لا تتراجع بنفس السهولة. هذا الدرس يجعل تغيير مخطط قاعدة البيانات آمنًا أثناء تعايش نسختين: توسعة متوافقة أولًا، ترحيل بيانات تدريجي، ثم انكماش بعد اكتمال الانتقال، مع نسخ احتياطي مجرّب وخطة تراجع صادقة عن حدودها.",
    summaryEn:
      "Code rolls back in seconds; data does not roll back as easily. This lesson makes database schema change safe while two versions coexist: compatible expansion first, gradual data migration, then contraction after transition completes, with a tested backup and an honest rollback plan about its limits.",
    duration: "55 دقيقة",
    source: "https://martinfowler.com/bliki/ParallelChange.html",
    prerequisitesAr: [
      "استراتيجيات نشر وتوافق نسختين من الدرس السابق.",
      "أساسيات SQL وترحيلات إطار عملك.",
    ],
    prerequisitesEn: [
      "Deployment strategies and version compatibility from the previous lesson.",
      "SQL basics and your framework's migrations.",
    ],
    objectivesAr: [
      "تطبيق نمط توسعة-انكماش (Expand-Contract) على تغيير مخطط كاسر ظاهريًا.",
      "ترتيب ترحيل وشيفرة في نشر تدريجي بلا كسر نسخة متعايشة.",
      "ترحيل بيانات ضخمة بدفعات خلفية آمنة قابلة للاستئناف.",
      "التحقق من نسخ احتياطي باستعادة مجرّبة قبل ترحيل خطر.",
      "كتابة خطة تراجع صادقة تميز ما يعكس وما لا يعكس في البيانات.",
    ],
    objectivesEn: [
      "Apply expand-contract to an apparently breaking schema change.",
      "Order migration and code in gradual deployment without breaking a coexisting version.",
      "Migrate large data in safe resumable background batches.",
      "Verify a backup by tested restore before a risky migration.",
      "Write an honest rollback plan distinguishing reversible from irreversible data change.",
    ],
    explanationAr: [
      "نمط توسعة-انكماش (Expand-Contract، أو التغيير المتوازي Parallel Change) يحول تغييرًا كاسرًا لثلاث خطوات متوافقة: توسعة تضيف الجديد بجانب القديم (عمود أو جدول جديد اختياري)، انتقال يجعل الشيفرة تكتب الاثنين وتقرأ الجديد مع تعبئة خلفية للبيانات القديمة، ثم انكماش يحذف القديم بعد أن لا نسخة تستخدمه. كل خطوة نشر مستقل آمن وقابل للتراجع وحده.",
      "ترتيب النشر حاسم: ترحيل توسعة متوافق يعمل قبل شيفرة تحتاجه أو معها بأمان، وشيفرة جديدة تتسامح مع مخطط قبل الترحيل إن سبقته. القاعدة: لا نسخة شيفرة تعمل أبدًا ضد مخطط لا تفهمه، في أي لحظة من النشر المتدحرج أو الكناري أو التراجع. اختبر مصفوفة التوافق: شيفرة قديمة وجديدة ضد مخطط قبل وبعد.",
      "تعبئة بيانات ضخمة (Backfill) لا تكون ترحيلًا واحدًا يقفل جدولًا ساعات: دفعات صغيرة بمعرف متزايد، قابلة للاستئناف بعد توقف، بلا قفل طويل، ومراقبة حمل قاعدة البيانات وإبطاء عند ضغط الإنتاج. وكتابة مزدوجة (Dual Write) أثناء الانتقال تبقي القديم والجديد متزامنين حتى يثبت الجديد، مع مصالحة (Reconciliation) تقارن وتكشف انحرافًا.",
      "التراجع في البيانات له حدود صادقة: حذف عمود ببياناته لا يعكس بلا نسخ احتياطي، وكتابة جديدة بصيغة لا يقرأها القديم تجعل تراجع الشيفرة وحده غير كافٍ. خطة تراجع جيدة تسمي نقطة اللاعودة قبل عبورها، ونسخ احتياطي مجرّب الاستعادة على بيئة معزولة بزمن مقاس، لا ملف نسخ لم يفتح قط.",
    ],
    explanationEn: [
      "Expand-contract (parallel change) turns a breaking change into three compatible steps: expansion adds the new beside the old (a new optional column or table), transition makes code write both and read the new with backfill of old data, then contraction deletes the old after no version uses it. Each step is an independent safe deployment, reversible alone.",
      "Deployment ordering is decisive: a compatible expansion migration runs before or safely with code needing it, and new code tolerates the pre-migration schema if it precedes it. The rule: no code version ever runs against a schema it does not understand, at any moment of rolling, canary, or rollback. Test the compatibility matrix: old and new code against schema before and after.",
      "Large backfill is never one migration locking a table for hours: small batches by increasing id, resumable after interruption, without long locks, monitoring database load and slowing under production pressure. Dual writing during transition keeps old and new synchronized until the new proves itself, with reconciliation comparing and exposing drift.",
      "Data rollback has honest limits: deleting a column with its data is irreversible without backup, and new writes in a format the old cannot read make code-only rollback insufficient. A good rollback plan names the point of no return before crossing it, and a backup restore-tested on an isolated environment with measured time, not a backup file never opened.",
    ],
    sections: [
      {
        title: {
          ar: "إعادة تسمية عمود بلا توقف: ثلاث نشرات",
          en: "Renaming a column without downtime: three deployments",
        },
        paragraphs: {
          ar: [
            "إعادة تسمية discount إلى discount_amount ظاهريًا بسيطة وكاسرة فعليًا. توسعة: أضف العمود الجديد اختياريًا. انتقال: شيفرة تكتب العمودين وتقرأ الجديد مع رجوع للقديم عند الفراغ، وتعبئة خلفية للصفوف القديمة بدفعات. انكماش بعد اكتمال النشر وثبات المقاييس: احذف القديم في إصدار لاحق. كل نشر يترك النظام عاملًا وقابلًا للتراجع.",
            "لا تجمع الخطوات الثلاث في نشر واحد بحجة السرعة؛ عندها عدت لتغيير كاسر يحتاج توقفًا وتراجعه مقامرة بيانات.",
          ],
          en: [
            "Renaming discount to discount_amount looks simple and is actually breaking. Expansion: add the new column as optional. Transition: code writes both columns and reads the new with fallback to old when empty, backfilling old rows in batches. Contraction after deployment completes and metrics are stable: delete the old in a later release. Each deployment leaves the system working and reversible.",
            "Do not combine the three steps into one deployment for speed; that returns to a breaking change needing downtime with data-gambling rollback.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- 1) توسعة متوافقة: عمود جديد اختياري\nALTER TABLE orders ADD COLUMN discount_amount NUMERIC;\n-- 2) انتقال: كتابة مزدوجة في الشيفرة + تعبئة دفعات\nUPDATE orders SET discount_amount = discount\nWHERE id BETWEEN 1 AND 10000 AND discount_amount IS NULL;\n-- 3) انكماش لاحق بعد ثبات الانتقال (إصدار تالٍ)\n-- ALTER TABLE orders DROP COLUMN discount;",
          explanation: {
            ar: "ثلاث خطوات متوافقة بدل إعادة تسمية كاسرة واحدة.",
            en: "Three compatible steps instead of one breaking rename.",
          },
          expectedOutput:
            "expand ✓ dual-write ✓ backfill 100% ✓ contract scheduled",
        },
        table: {
          title: {
            ar: "قرار: ترتيب ترحيل وشيفرة",
            en: "Decision: migration and code ordering",
          },
          headers: {
            ar: ["الحالة", "الترتيب الآمن", "لماذا", "التراجع"],
            en: ["Case", "Safe order", "Why", "Rollback"],
          },
          rows: [
            {
              cellsAr: [
                "عمود جديد اختياري",
                "ترحيل توسعة ثم شيفرة",
                "قديم يتجاهل الجديد وجديد يجده",
                "شيفرة وحدها",
              ],
              cellsEn: [
                "New optional column",
                "Expansion migration then code",
                "Old ignores new, new finds it",
                "Code alone",
              ],
            },
            {
              cellsAr: [
                "حذف عمود قديم",
                "شيفرة بلا استخدام ثم انكماش لاحق",
                "لا نسخة تقرأه عند الحذف",
                "نسخ احتياطي فقط بعد الحذف",
              ],
              cellsEn: [
                "Deleting an old column",
                "Code without usage, then later contraction",
                "No version reads it at deletion",
                "Backup only after deletion",
              ],
            },
            {
              cellsAr: [
                "قيد إلزامي جديد",
                "تعبئة وتحقق ثم قيد",
                "بيانات قديمة تخالف القيد أولًا",
                "إسقاط قيد قبل تعبئة مدمرة",
              ],
              cellsEn: [
                "New mandatory constraint",
                "Backfill and verify, then constraint",
                "Old data violates it first",
                "Drop constraint before destructive backfill",
              ],
            },
            {
              cellsAr: [
                "فهرس جدول ضخم",
                "بناء متزامن مراقب",
                "لا قفل كتابة طويل",
                "إسقاط فهرس آمن",
              ],
              cellsEn: [
                "Huge-table index",
                "Monitored concurrent build",
                "No long write lock",
                "Safe index drop",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ترحيل في خط الأنابيب: بوابة ونسخ واستعادة مجرّبة",
          en: "Migration in the pipeline: gate, backup, tested restore",
        },
        paragraphs: {
          ar: [
            "وظيفة ترحيل منفصلة بصلاحية مخطط محدودة تعمل قبل نشر شيفرة تحتاجها، بمهلة وقفل ترحيل يمنع تشغيلين متزامنين، وسجل يسمي الترحيلات المطبقة وإصدار المخطط. قبل ترحيل خطر: نسخ احتياطي حديث واستعادة مجرّبة دوريًا على بيئة معزولة بزمن استعادة مقاس يدخل خطة الحادث.",
            "ترحيل يفشل منتصفه يجب أن يترك مخططًا معروفًا: معاملات ذرية حيث يدعمها المحرك، وخطوات صغيرة قابلة لإعادة تشغيل آمنة (Idempotent) حيث لا يدعم، ورسالة فشل تسمي الخطوة والحالة.",
          ],
          en: [
            "A separate migration job with limited schema permission runs before deploying code needing it, with a timeout and migration lock preventing concurrent runs, and a log naming applied migrations and schema version. Before a risky migration: a fresh backup and periodically tested restore on an isolated environment with measured restore time feeding the incident plan.",
            "A migration failing midway must leave a known schema: atomic transactions where the engine supports them, small safely rerunnable (idempotent) steps where it does not, and a failure message naming step and state.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  migrate:\n    runs-on: ubuntu-latest\n    environment: production\n    concurrency: migrate-production   # لا ترحيلان متزامنان\n    steps:\n      - uses: actions/checkout@v4\n      - run: ./scripts/backup.sh --verify-restore\n      - run: npm run migrate:deploy   # توسعة متوافقة فقط هنا\n  deploy:\n    needs: migrate\n    runs-on: ubuntu-latest\n    steps:\n      - run: ./scripts/deploy.sh "${{ github.sha }}"',
          explanation: {
            ar: "نسخ متحقق الاستعادة وترحيل مقفل قبل نشر الشيفرة.",
            en: "Restore-verified backup and locked migration before code deployment.",
          },
          expectedOutput:
            "backup restore tested ✓ migration 20261228_expand ✓ deploy ✓",
        },
      },
      {
        title: {
          ar: "أقفال وحمل: ترحيل لا يخنق الإنتاج",
          en: "Locks and load: migration that does not strangle production",
        },
        paragraphs: {
          ar: [
            "إضافة فهرس على جدول ضخم بلا تزامن يقفل كتابة طويلًا؛ فهرس متزامن (Concurrent Index) يبنى بلا قفل طويل بثمن زمن أطول. تغيير نوع عمود يعيد كتابة جدول كامل في محركات كثيرة؛ عمود جديد وتعبئة دفعات أأمن. اعرف سلوك محركك لكل عملية قبل تجربتها على إنتاج، وجرب على نسخة بحجم واقعي.",
            "راقب أثناء الترحيل: زمن استعلام، أقفال منتظرة، تأخر نسخ متماثلة (Replication Lag). ترحيل يبطئ الإنتاج يبطأ أو يوقف بدفعات أصغر؛ الجدولة في ذروة حمل قرار خطر يحتاج تبريرًا.",
          ],
          en: [
            "Adding an index on a huge table without concurrency locks writes for long; a concurrent index builds without a long lock at the price of longer time. Changing a column type rewrites the whole table in many engines; a new column with batch backfill is safer. Know your engine's behavior for each operation before trying it on production, and rehearse on a realistically sized copy.",
            "Monitor during migration: query latency, waiting locks, replication lag. A migration slowing production slows or pauses with smaller batches; scheduling at peak load is a risky decision needing justification.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- فهرس بلا قفل كتابة طويل على جدول ضخم (PostgreSQL)\nCREATE INDEX CONCURRENTLY idx_orders_customer\n  ON orders (customer_id);\n-- تعبئة دفعات صغيرة قابلة للاستئناف والإبطاء\n-- UPDATE ... WHERE id BETWEEN :lo AND :hi;",
          explanation: {
            ar: "فهرس متزامن وتعبئة دفعات تحميان كتابة الإنتاج.",
            en: "Concurrent index and batch backfill protect production writes.",
          },
          expectedOutput: "index built concurrently, write latency unchanged",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ احتياطي لم يستعد قط ليس خطة",
            en: "Warning: a backup never restored is not a plan",
          },
          body: {
            ar: "ملف نسخ موجود لا يعني استعادة تعمل بزمن مقبول وبيانات سليمة. استعد دوريًا على بيئة معزولة وقِس الزمن وتحقق من سلامة، وإلا اكتشفت الحقيقة يوم الحادث.",
            en: "An existing backup file does not mean a working restore in acceptable time with sound data. Restore periodically on an isolated environment, measure time, and verify integrity, or discover the truth on incident day.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة تسمية أو حذف في نشر الشيفرة نفسه",
          en: "Mistake: rename or delete in the same deployment as code",
        },
        body: {
          ar: "نسخ متعايشة تنكسر فورًا؛ توسعة وانتقال وانكماش نشرات منفصلة متوافقة كلٌّ وحده.",
          en: "Coexisting versions break immediately; expansion, transition, and contraction are separate individually compatible deployments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعبئة ضخمة بمعاملة واحدة قافلة",
          en: "Mistake: huge backfill in one locking transaction",
        },
        body: {
          ar: "قفل طويل يخنق كتابة الإنتاج وفشل يعيد كل شيء؛ دفعات صغيرة قابلة للاستئناف ومراقبة حمل.",
          en: "A long lock strangles production writes and failure restarts everything; small resumable batches with load monitoring.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ترحيل بصلاحية مدير قاعدة كاملة دائمة",
          en: "Mistake: migration with permanent full database-admin permission",
        },
        body: {
          ar: "وظيفة ترحيل مخترقة تمتلك البيانات كلها؛ صلاحية مخطط محدودة ببيئة وموافقة وسجل تدقيق.",
          en: "A compromised migration job owns all data; limited schema permission with environment, approval, and audit log.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حوّل تغييرًا كاسرًا لتوسعة-انكماش",
          en: "Exercise: convert a breaking change to expand-contract",
        },
        prompt: {
          ar: "تغيير: تقسيم عمود name إلى first_name وlast_name في جدول عملاء ضخم يعمل بلا توقف. اكتب خطوات النشر الثلاث وكتابة مزدوجة وتعبئة وتراجع كل خطوة.",
          en: "Change: split a name column into first_name and last_name on a huge customers table with zero downtime. Write the three deployment steps, dual writing, backfill, and each step's rollback.",
        },
        requirements: {
          ar: [
            "شيفرة تقرأ الجديد وترجع للقديم عند الفراغ أثناء الانتقال.",
            "حذف القديم في إصدار لاحق بعد ثبات لا مع الانتقال.",
          ],
          en: [
            "Code reads new and falls back to old when empty during transition.",
            "Delete old in a later release after stability, not with transition.",
          ],
        },
        hint: {
          ar: "القديم يبقى مصدر أمان حتى يثبت الجديد كتابة وقراءة وتعبئة كاملة.",
          en: "Old stays the safety source until new proves writing, reading, and full backfill.",
        },
        solution: {
          language: "text",
          code: "1) توسعة: عمودان اختياريان جديدان.\n2) انتقال: كتابة مزدوجة، قراءة جديد برجوع لقديم، تعبئة دفعات ومصالحة.\n3) انكماش لاحق: حذف name بعد ثبات مقاييس ونسخ مجرّب.\nتراجع 1 و2 شيفرة؛ تراجع 3 نسخ احتياطي فقط.",
          explanation: {
            ar: "كل خطوة متوافقة وحدها ونقطة اللاعودة معلنة قبل الحذف.",
            en: "Each step compatible alone, point of no return declared before deletion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص ترحيلًا خنق الإنتاج",
          en: "Exercise: diagnose a migration strangling production",
        },
        prompt: {
          ar: "ترحيل إضافة فهرس على جدول طلبات ضخم رفع زمن الكتابة عشرين ضعفًا. اشرح الجذر والإصلاح الفوري والوقاية في خط الأنابيب.",
          en: "A migration adding an index on a huge orders table raised write latency twentyfold. Explain root, immediate fix, and pipeline prevention.",
        },
        requirements: {
          ar: [
            "فهرس متزامن ومراقبة أقفال وتأخر نسخ.",
            "تجربة على نسخة بحجم واقعي قبل الإنتاج.",
          ],
          en: [
            "Concurrent index and lock/replication-lag monitoring.",
            "Rehearsal on a realistically sized copy before production.",
          ],
        },
        hint: {
          ar: "بناء فهرس عادي يقفل كتابة الجدول طوال بنائه في محركات كثيرة.",
          en: "A regular index build locks table writes throughout in many engines.",
        },
        solution: {
          language: "text",
          code: "الجذر: قفل كتابة أثناء بناء فهرس عادي على جدول ضخم.\nفوري: إيقاف/إلغاء آمن للبناء ومراقبة عودة زمن الكتابة.\nوقاية: CREATE INDEX CONCURRENTLY، تجربة حجم واقعي، بوابة مراجعة ترحيلات قافلة.",
          explanation: {
            ar: "معرفة سلوك قفل المحرك قبل الإنتاج تمنع خنقًا متوقعًا.",
            en: "Knowing the engine's lock behavior before production prevents predictable strangling.",
          },
        },
      },
    ],
    takeawaysAr: [
      "توسعة-انكماش يحول الكاسر لثلاث نشرات متوافقة منفصلة.",
      "لا شيفرة تعمل ضد مخطط لا تفهمه في أي لحظة نشر أو تراجع.",
      "تعبئة دفعات صغيرة قابلة للاستئناف ومراقبة حمل وأقفال.",
      "نسخ احتياطي مجرّب الاستعادة بزمن مقاس قبل ترحيل خطر.",
      "نقطة لاعودة البيانات تسمى قبل عبورها لا بعده.",
    ],
    takeawaysEn: [
      "Expand-contract turns breaking change into three separate compatible deployments.",
      "No code runs against a schema it does not understand at any deploy or rollback moment.",
      "Small resumable batch backfill with load and lock monitoring.",
      "Restore-tested backup with measured time before risky migration.",
      "The data point of no return is named before crossing it, not after.",
    ],
    glossary: [
      {
        term: "Expand-contract",
        definition: {
          ar: "توسعة-انكماش: إضافة متوافقة وانتقال ثم حذف لاحق.",
          en: "Compatible addition, transition, then later deletion.",
        },
      },
      {
        term: "Backfill",
        definition: {
          ar: "تعبئة خلفية: ملء بيانات قديمة بصيغة جديدة بدفعات.",
          en: "Filling old data into a new format in batches.",
        },
      },
      {
        term: "Dual write",
        definition: {
          ar: "كتابة مزدوجة: كتابة القديم والجديد معًا أثناء الانتقال.",
          en: "Writing old and new together during transition.",
        },
      },
      {
        term: "Concurrent index",
        definition: {
          ar: "فهرس متزامن: بناء بلا قفل كتابة طويل.",
          en: "Building without a long write lock.",
        },
      },
      {
        term: "Point of no return",
        definition: {
          ar: "نقطة لاعودة: خطوة لا يعكسها إلا نسخ احتياطي.",
          en: "A step only a backup can reverse.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Database migrations in CD (summary)\n# expand (compatible) → dual-write + batch backfill → contract later\n# tested-restore backup · locked migration job · monitor locks/lag\n# name the point of no return before crossing it",
    quiz: [
      {
        questionAr: "إعادة تسمية عمود بلا توقف. الخطوة الأولى؟",
        questionEn: "Renaming a column with zero downtime. First step?",
        optionsAr: [
          "إعادة التسمية مع نشر الشيفرة معًا",
          "توسعة: عمود جديد اختياري بجانب القديم",
          "حذف القديم ثم إضافة الجديد",
          "إيقاف الخدمة ساعة",
        ],
        optionsEn: [
          "Rename together with code deployment",
          "Expansion: new optional column beside the old",
          "Delete old then add new",
          "Stop the service for an hour",
        ],
        answer: 1,
        explanationAr:
          "التوسعة المتوافقة تبقي القديم والجديد متعايشين حتى يكتمل الانتقال.",
        explanationEn:
          "Compatible expansion keeps old and new coexisting until transition completes.",
      },
      {
        questionAr: "تعبئة عشرة ملايين صف بمعاملة واحدة. الخطر الأكبر؟",
        questionEn:
          "Backfilling ten million rows in one transaction. Biggest risk?",
        optionsAr: [
          "استهلاك قرص مؤقت فقط",
          "بطء قراءة التقرير",
          "قفل طويل يخنق كتابة الإنتاج وفشل يعيد الكل",
          "لا خطر إن نجحت",
        ],
        optionsEn: [
          "Temporary disk use only",
          "Slow report reading",
          "Long lock strangling production writes and failure restarting everything",
          "No risk if it succeeds",
        ],
        answer: 2,
        explanationAr:
          "دفعات صغيرة قابلة للاستئناف ومراقبة حمل تحمي الإنتاج من الترحيل نفسه.",
        explanationEn:
          "Small resumable batches with load monitoring protect production from the migration itself.",
      },
      {
        questionAr: "نسخ احتياطي يومي لم يستعد قط. قيمته في خطة تراجع؟",
        questionEn:
          "A daily backup never restored. Its value in a rollback plan?",
        optionsAr: [
          "ضمان كامل ما دام الملف موجودًا",
          "يكفي فتح الملف وقراءة أوله",
          "لا حاجة له مع تراجع شيفرة",
          "غير مثبت؛ الاستعادة المجرّبة بزمن مقاس وحدها خطة",
        ],
        optionsEn: [
          "Full guarantee as long as the file exists",
          "Opening the file and reading its start suffices",
          "Unneeded with code rollback",
          "Unproven; only a tested restore with measured time is a plan",
        ],
        answer: 3,
        explanationAr:
          "وجود ملف لا يثبت استعادة سليمة بزمن مقبول؛ التجربة الدورية وحدها تثبت.",
        explanationEn:
          "A file's existence does not prove a sound restore in acceptable time; periodic rehearsal alone proves it.",
      },
      {
        questionAr: "متى يحذف العمود القديم في توسعة-انكماش؟",
        questionEn: "When is the old column deleted in expand-contract?",
        optionsAr: [
          "في انكماش لاحق بعد اكتمال انتقال وثبات مقاييس ونسخ مجرّب",
          "مع التوسعة نفسها",
          "قبل تعبئة البيانات",
          "عند أول نشر ناجح للانتقال",
        ],
        optionsEn: [
          "In later contraction after transition completes, metrics stable, backup tested",
          "With the expansion itself",
          "Before backfilling data",
          "At the first successful transition deploy",
        ],
        answer: 0,
        explanationAr:
          "الحذف نقطة لاعودة تؤجل حتى لا نسخة تستخدم القديم وتثبت سلامة الجديد.",
        explanationEn:
          "Deletion is a point of no return deferred until no version uses the old and the new is proven.",
      },
    ],
  },
  {
    slug: "gitops-argocd",
    titleAr:
      "GitOps: حالة مرغوبة في Git وتسوية مستمرة (Reconciliation) بـArgo CD وFlux",
    titleEn:
      "GitOps: desired state in Git and continuous reconciliation with Argo CD and Flux",
    summaryAr:
      "بدل أن يدفع خط الأنابيب أوامر نشر لعنقود، يعلن Git الحالة المرغوبة ووكيل داخل العنقود يسوّي الواقع نحوها باستمرار. هذا الدرس يبني GitOps لمتجرنا على Kubernetes بمفاهيم تنتقل لأي منصة: مصدر حقيقة واحد، انحراف (Drift) يكشف ويصحح، وتراجع باسترجاع التزام.",
    summaryEn:
      "Instead of the pipeline pushing deployment commands into a cluster, Git declares the desired state and an in-cluster agent continuously reconciles reality toward it. This lesson builds GitOps for our store on Kubernetes with concepts transferring to any platform: one source of truth, drift detected and corrected, rollback by reverting a commit.",
    duration: "55 دقيقة",
    source: "https://opengitops.dev/",
    prerequisitesAr: [
      "حاويات وصور بالبصمة من الدروس السابقة.",
      "فكرة Kubernetes الأساسية: حالة مرغوبة ومتحكمات.",
    ],
    prerequisitesEn: [
      "Containers and digest-pinned images from previous lessons.",
      "Basic Kubernetes idea: desired state and controllers.",
    ],
    objectivesAr: [
      "شرح مبادئ GitOps الأربعة: تصريحي وموسّع ومسحوب ومسوّى باستمرار.",
      "فصل مستودع شيفرة التطبيق عن مستودع حالة النشر وربطهما ببصمة صورة.",
      "ضبط مزامنة Argo CD: آلية ويدوية وشفاء ذاتي وتقليم موارد يتيمة.",
      "كشف انحراف (Drift) يدوي وتصحيحه أو اعتماده بتغيير Git مراجع.",
      "تراجع GitOps باسترجاع التزام وحدوده مع ترحيلات بيانات.",
    ],
    objectivesEn: [
      "Explain the four GitOps principles: declarative, versioned, pulled, continuously reconciled.",
      "Separate app code repository from deployment-state repository, linked by image digest.",
      "Configure Argo CD sync: automatic and manual, self-healing, and orphan pruning.",
      "Detect manual drift and correct it or adopt it via a reviewed Git change.",
      "Roll back GitOps by reverting a commit and its limits with data migrations.",
    ],
    explanationAr: [
      "مبادئ GitOps: الحالة المرغوبة معلنة تصريحيًا (Declarative) لا أوامر إجرائية، محفوظة وموسّعة في Git بتاريخ كامل، يسحبها وكيل داخل البيئة (Pull) بدل دفع خارجي بصلاحيات واسعة، ويسوّي الواقع نحوها باستمرار (Reconciliation). الفرق الجوهري عن نشر تقليدي: لا أحد «ينفذ نشرًا»؛ يغير إعلانًا مراجعًا والوكيل يجعل الواقع يطابقه ويبقيه مطابقًا.",
      "فصل المستودعات ممارسة ناضجة: مستودع تطبيق يبني صورة ويختبرها، ومستودع حالة (Config Repo) يعلن أي بصمة تعمل في كل بيئة وبأي إعدادات وعدد نسخ. ترقية إصدار طلب دمج في مستودع الحالة يغير بصمة من قديم لجديد بمراجعة وسجل، فيكون سؤال «ما يعمل في الإنتاج ولماذا تغير؟» جوابه تاريخ Git لا ذاكرة مناوب.",
      "الانحراف (Drift) اختلاف الواقع عن الإعلان: تعديل يدوي طارئ على عنقود، مورد حذف خطأ، إعداد غيرته أداة أخرى. وكيل GitOps يكشفه ويعرضه، وشفاء ذاتي (Self-Healing) يعيد الواقع للإعلان آليًا. تعديل يدوي مقصود أثناء حادث يجب أن يعود لGit بعد الحادث وإلا محاه الشفاء الذاتي في أسوأ لحظة أو بقي انحرافًا خفيًا.",
      "أمان GitOps من سحب داخلي: وكيل العنقود يقرأ Git بصلاحية قراءة ويطبق داخل حدوده، فلا مفاتيح عنقود واسعة في خط خارجي. لكن من يكتب مستودع الحالة يكتب الإنتاج فعليًا؛ حماية فرعه ومراجعة طلباته وصلاحيات دمجه أمن إنتاج لا إجراءات مستودع عادية. أسرار لا تعلن نصيًا في Git؛ مشفرة بأدوات كـSealed Secrets أو مرجع مخزن أسرار خارجي.",
    ],
    explanationEn: [
      "GitOps principles: desired state declared declaratively, not procedural commands; stored and versioned in Git with full history; pulled by an in-environment agent instead of external push with broad permissions; and reality continuously reconciled toward it. The essential difference from traditional deployment: nobody 'executes a deployment'; they change a reviewed declaration and the agent makes reality match and keeps it matching.",
      "Repository separation is mature practice: an app repository builds and tests an image, and a config repository declares which digest runs in each environment with what settings and replica count. Promoting a release is a PR in the config repo changing a digest from old to new with review and history, so 'what runs in production and why did it change?' is answered by Git history, not on-call memory.",
      "Drift is reality differing from declaration: an emergency manual cluster edit, an accidentally deleted resource, a setting changed by another tool. The GitOps agent detects and shows it, and self-healing returns reality to the declaration automatically. A deliberate manual edit during an incident must return to Git after the incident, or self-healing erases it at the worst moment or it remains hidden drift.",
      "GitOps security comes from internal pull: the cluster agent reads Git with read permission and applies within its bounds, so no broad cluster keys sit in an external pipeline. But whoever writes the config repo effectively writes production; its branch protection, PR review, and merge permissions are production security, not ordinary repo procedure. Secrets are never declared in plaintext in Git; encrypted with tools like Sealed Secrets or referenced from an external secret store.",
    ],
    sections: [
      {
        title: {
          ar: "إعلان حالة متجرنا ومزامنة Argo CD",
          en: "Declaring our store state and Argo CD sync",
        },
        paragraphs: {
          ar: [
            "تطبيق Argo CD يشير لمستودع حالة ومسار بيئة إنتاج، بمزامنة آلية وشفاء ذاتي وتقليم (Prune) يحذف موارد أزيلت من الإعلان. بيئة تجريبية مزامنة آلية سريعة، وإنتاج قد يبقي مزامنة يدوية بعد دمج طلب حالة كموافقة أخيرة بحسب سياسة الفريق؛ المهم أن الحالة المعلنة هي الحقيقة في الحالتين.",
            "تقليم الموارد اليتيمة قوي وخطير: حذف إعلان بالخطأ يحذف مورد إنتاج. حماية بمراجعة طلب حالة وموارد محمية لا تقلم بلا تأكيد إضافي لأعباء حرجة.",
          ],
          en: [
            "An Argo CD application points to a config repo and production environment path, with automatic sync, self-healing, and pruning deleting resources removed from declaration. Staging syncs automatically and fast; production may keep manual sync after merging a config PR as a final approval by team policy; what matters is declared state is truth in both.",
            "Orphan pruning is powerful and dangerous: accidentally deleting a declaration deletes a production resource. Protect with config PR review and protected resources not pruned without extra confirmation for critical workloads.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: argoproj.io/v1alpha1\nkind: Application\nmetadata: { name: store-production, namespace: argocd }\nspec:\n  project: store\n  source:\n    repoURL: https://github.com/sanad/store-config.git\n    targetRevision: main\n    path: environments/production\n  destination:\n    server: https://kubernetes.default.svc\n    namespace: store\n  syncPolicy:\n    automated: { prune: true, selfHeal: true }",
          explanation: {
            ar: "تطبيق يسحب حالة إنتاج من Git ويشفي انحرافها ويقلم يتيمها.",
            en: "An application pulling production state from Git, healing drift and pruning orphans.",
          },
          expectedOutput: "store-production: Synced ✓ Healthy ✓ (digest 7be1…)",
        },
        table: {
          title: {
            ar: "قرار: دفع تقليدي أم GitOps سحب؟",
            en: "Decision: traditional push or GitOps pull?",
          },
          headers: {
            ar: ["الجانب", "دفع من خط خارجي", "GitOps سحب داخلي", "الأثر"],
            en: [
              "Aspect",
              "External pipeline push",
              "GitOps internal pull",
              "Effect",
            ],
          },
          rows: [
            {
              cellsAr: [
                "صلاحيات عنقود",
                "مفاتيح واسعة في خط خارجي",
                "وكيل داخلي يقرأ Git",
                "سطح اختراق أصغر",
              ],
              cellsEn: [
                "Cluster permissions",
                "Broad keys in external pipeline",
                "Internal agent reads Git",
                "Smaller compromise surface",
              ],
            },
            {
              cellsAr: [
                "مصدر الحقيقة",
                "سجلّات تشغيلات متفرقة",
                "إعلان Git بتاريخ كامل",
                "جواب فوري ما يعمل ولماذا",
              ],
              cellsEn: [
                "Source of truth",
                "Scattered run logs",
                "Git declaration with full history",
                "Instant answer: what runs and why",
              ],
            },
            {
              cellsAr: [
                "انحراف يدوي",
                "يبقى خفيًا حتى نشر تالٍ",
                "يكشف ويشفى ذاتيًا",
                "واقع يطابق إعلانًا دائمًا",
              ],
              cellsEn: [
                "Manual drift",
                "Stays hidden until next deploy",
                "Detected and self-healed",
                "Reality always matches declaration",
              ],
            },
            {
              cellsAr: [
                "تراجع",
                "إعادة تشغيل نشر سابق",
                "استرجاع التزام حالة",
                "سجل تدقيق واحد واضح",
              ],
              cellsEn: [
                "Rollback",
                "Rerun a previous deployment",
                "Revert a config commit",
                "One clear audit trail",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ترقية بصمة بطلب دمج حالة",
          en: "Promoting a digest by config pull request",
        },
        paragraphs: {
          ar: [
            "خط تطبيقنا يبني صورة ويختبرها وينشرها تجريبيًا، ثم يفتح طلب دمج آلي في مستودع الحالة يغير بصمة إنتاج من 7be1 إلى 9f2c مع روابط اختبارات وملاحظات إصدار. مراجع يوافق فيدمج، وArgo CD يسوّي العنقود نحو البصمة الجديدة بنشر متدحرج أو كناري بحسب إعلان أعباء العمل.",
            "أتمتة فتح الطلب لا تلغي مراجعته للإنتاج؛ تفصل تجهيز التغيير عن قراره كما في التسليم المستمر. ترقية تجريبية قد تدمج آليًا عند خضرة البوابات لسرعة تغذية راجعة.",
          ],
          en: [
            "Our app pipeline builds an image, tests it, deploys it to staging, then opens an automated PR in the config repo changing the production digest from 7be1 to 9f2c with test links and release notes. A reviewer approves and merges, and Argo CD reconciles the cluster toward the new digest with rolling or canary per workload declaration.",
            "Automating PR creation does not cancel its production review; it separates preparing a change from deciding it, as in continuous delivery. Staging promotion may auto-merge on green gates for fast feedback.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# environments/production/kustomization.yaml — ترقية ببصمة\nimages:\n  - name: ghcr.io/sanad/store\n    newName: ghcr.io/sanad/store\n    digest: sha256:9f2c1ab4e5d6  # كان 7be1… قبل طلب الترقية\nreplicas:\n  - name: store\n    count: 3",
          explanation: {
            ar: "تغيير بصمة واحد مراجع هو فعل النشر كله في GitOps.",
            en: "One reviewed digest change is the entire deployment act in GitOps.",
          },
          expectedOutput:
            "PR config#54: store 7be1→9f2c · tests ✓ · approved · synced",
        },
      },
      {
        title: {
          ar: "انحراف وتراجع: Git ذاكرة النظام",
          en: "Drift and rollback: Git as system memory",
        },
        paragraphs: {
          ar: [
            "مناوب رفع نسخ متجر يدويًا أثناء ذروة فظهر انحراف عن الإعلان. الخياران الصحيحان: اعتماد التغيير بطلب حالة يوثقه ويراجعه بعد الحادث، أو ترك الشفاء الذاتي يعيده إن كان خطأ. الخيار الخاطئ انحراف صامت يبقى حتى يمحوه نشر تالٍ فيفاجئ الجميع بعودة مشكلة الذروة.",
            "تراجع GitOps استرجاع التزام حالة (Revert) فيعيد الوكيل البصمة والإعدادات السابقة بسجل واضح. حدوده بيانات: ترحيل مخطط لا يعكس باسترجاع إعلان، فيبقى توافق توسعة-انكماش شرطًا حتى مع GitOps.",
          ],
          en: [
            "An on-call manually scaled store replicas during a peak and drift appeared against declaration. The two correct options: adopt the change via a config PR documenting and reviewing it after the incident, or let self-healing revert it if it was a mistake. The wrong option is silent drift remaining until a later deployment erases it, surprising everyone with the peak problem's return.",
            "GitOps rollback reverts a config commit and the agent restores previous digest and settings with a clear record. Its limit is data: a schema migration does not reverse by reverting declaration, so expand-contract compatibility remains a condition even with GitOps.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# انحراف ظاهر وتراجع باسترجاع التزام حالة\nargocd app diff store-production\ngit revert <config-commit>   # يعيد البصمة والإعدادات السابقة\n# الوكيل يسوّي العنقود نحو الحالة المسترجعة آليًا",
          explanation: {
            ar: "انحراف يكشف وتراجع التزام واحد بسجل تدقيق كامل.",
            en: "Drift is exposed and rollback is one commit with full audit trail.",
          },
          expectedOutput:
            "OutOfSync: replicas 5 (live) vs 3 (declared) → PR to adopt",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مستودع الحالة هو الإنتاج",
            en: "Warning: the config repository is production",
          },
          body: {
            ar: "من يدمج في مستودع حالة الإنتاج ينشر للإنتاج؛ حماية فرعه ومراجعته وصلاحياته تعامل كصلاحيات إنتاج لا كمستودع وثائق.",
            en: "Whoever merges into the production config repo deploys to production; its branch protection, review, and permissions are treated as production permissions, not a docs repo.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل يدوي صامت بجانب GitOps",
          en: "Mistake: silent manual edits beside GitOps",
        },
        body: {
          ar: "انحراف يمحوه شفاء ذاتي أو يفاجئ نشرًا تاليًا؛ اعتمد التعديل بطلب حالة أو اتركه يصحح فورًا.",
          en: "Drift gets erased by self-healing or surprises a later deployment; adopt the edit via config PR or let it correct immediately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار نصية في مستودع الحالة",
          en: "Mistake: plaintext secrets in the config repo",
        },
        body: {
          ar: "إعلان Git تاريخ دائم يقرأه كثيرون؛ أسرار مشفرة أو مراجع مخزن خارجي لا قيم نصية أبدًا.",
          en: "Git declaration is permanent history read by many; encrypted secrets or external store references, never plaintext values.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: وكيل GitOps بصلاحية عنقود شاملة",
          en: "Mistake: GitOps agent with full cluster permission",
        },
        body: {
          ar: "وكيل مخترق يمتلك كل شيء؛ مشروع ومساحات أسماء وموارد مقيدة لكل تطبيق وبيئة بأقل امتياز.",
          en: "A compromised agent owns everything; restrict project, namespaces, and resources per app and environment with least privilege.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم تدفق ترقية GitOps",
          en: "Exercise: design a GitOps promotion flow",
        },
        prompt: {
          ar: "صمم من دمج شيفرة متجر إلى إنتاج GitOps: بناء صورة، تجريبي، طلب حالة، مراجعة، مزامنة، تحقق صحة. حدد أين تقف الموافقة البشرية ولماذا.",
          en: "Design from store code merge to GitOps production: image build, staging, config PR, review, sync, health verification. Mark where human approval stands and why.",
        },
        requirements: {
          ar: [
            "ترقية ببصمة صورة لا بوسم متحرك.",
            "تجريبي آلي وإنتاج بمراجعة حالة.",
          ],
          en: [
            "Promotion by image digest, not moving tag.",
            "Automatic staging, production by config review.",
          ],
        },
        hint: {
          ar: "خط التطبيق يجهز أثرًا وطلب حالة؛ قرار الإنتاج دمج حالة مراجع.",
          en: "App pipeline prepares artifact and config PR; production decision is a reviewed config merge.",
        },
        solution: {
          language: "text",
          code: "دمج شيفرة → CI وبناء صورة بالبصمة → تجريبي GitOps آلي وفحص صحة\n→ طلب حالة إنتاج يغير بصمة بروابط أدلة → مراجعة ودمج\n→ Argo CD مزامنة وكناري/متدحرج → تحقق مقاييس وصحة",
          explanation: {
            ar: "فصل تجهيز أثر عن قرار حالة، ووكيل يسوّي الواقع للإعلان.",
            en: "Artifact preparation separated from config decision; agent reconciles reality to declaration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عالج انحراف حادث",
          en: "Exercise: handle incident drift",
        },
        prompt: {
          ar: "أثناء حادث رفع مناوب نسخ متجر من ٣ إلى ٨ يدويًا واستقرت الخدمة، والشفاء الذاتي سيعيدها ٣. ضع إجراء فوريًا ولاحقًا يمنع عودة الحادث ويوثق القرار.",
          en: "During an incident an on-call manually scaled store replicas from 3 to 8 and service stabilized; self-healing will return it to 3. Plan immediate and follow-up action preventing recurrence and documenting the decision.",
        },
        requirements: {
          ar: [
            "اعتماد التغيير في Git أو تعليق شفاء مؤقت موثق.",
            "مراجعة لاحقة: هل ٨ دائمة أم تحجيم آلي؟",
          ],
          en: [
            "Adopt the change in Git or documented temporary self-heal pause.",
            "Follow-up review: is 8 permanent or autoscaling?",
          ],
        },
        hint: {
          ar: "لا تترك انحرافًا صامتًا يمحى في ذروة تالية.",
          en: "Never leave silent drift to be erased at the next peak.",
        },
        solution: {
          language: "text",
          code: "فوري: طلب حالة عاجل يعتمد 8 نسخ بسبب الحادث أو تعليق شفاء موثق بمهلة.\nلاحق: تحليل حمل وتقرير حادث؛ إما 8 دائمة بمراجعة أو تحجيم آلي بحدود.\nإغلاق: لا انحراف متبقٍ وسجل قرار كامل في Git.",
          explanation: {
            ar: "تعديل الحادث يصبح إعلانًا مراجعًا لا ذاكرة مناوب.",
            en: "The incident edit becomes reviewed declaration, not on-call memory.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GitOps إعلان حالة في Git يسحبه وكيل ويسوّي الواقع نحوه باستمرار.",
      "مستودع حالة منفصل يرقّي بصمات بطلبات مراجعة وسجل كامل.",
      "انحراف يكشف ويشفى أو يعتمد بتغيير Git؛ لا انحراف صامت.",
      "مستودع حالة الإنتاج صلاحية إنتاج تحمى وتراجع كذلك.",
      "تراجع باسترجاع التزام، وحدوده ترحيلات بيانات لا تعكس بالإعلان.",
    ],
    takeawaysEn: [
      "GitOps is state declared in Git, pulled by an agent continuously reconciling reality toward it.",
      "A separate config repo promotes digests by reviewed PRs with full history.",
      "Drift is detected and healed or adopted via Git change; no silent drift.",
      "The production config repo is production permission, protected and reviewed as such.",
      "Rollback by commit revert, limited by data migrations declaration cannot reverse.",
    ],
    glossary: [
      {
        term: "GitOps",
        definition: {
          ar: "تشغيل بـGit: حالة مرغوبة معلنة ومسوّاة باستمرار من وكيل.",
          en: "Desired state declared in Git and continuously reconciled by an agent.",
        },
      },
      {
        term: "Reconciliation",
        definition: {
          ar: "تسوية: جعل الواقع يطابق الإعلان وإبقاؤه مطابقًا.",
          en: "Making reality match declaration and keeping it matching.",
        },
      },
      {
        term: "Drift",
        definition: {
          ar: "انحراف: اختلاف واقع البيئة عن حالتها المعلنة.",
          en: "Environment reality differing from its declared state.",
        },
      },
      {
        term: "Self-healing",
        definition: {
          ar: "شفاء ذاتي: إعادة الواقع للإعلان آليًا عند انحراف.",
          en: "Automatically returning reality to declaration on drift.",
        },
      },
      {
        term: "Config repository",
        definition: {
          ar: "مستودع حالة: يعلن بصمات وإعدادات كل بيئة بمراجعة.",
          en: "Declares each environment's digests and settings with review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — GitOps (summary)\n# app repo builds image → config repo declares digest per env\n# agent pulls + reconciles continuously · drift healed or adopted\n# rollback = revert config commit · config repo = production",
    quiz: [
      {
        questionAr: "جوهر فرق GitOps عن نشر دفع تقليدي؟",
        questionEn:
          "The essential GitOps difference from traditional push deployment?",
        optionsAr: [
          "استخدام YAML بدل أوامر فقط",
          "نشر أسرع دائمًا",
          "حالة مرغوبة في Git يسحبها وكيل داخلي ويسوّي الواقع نحوها باستمرار",
          "إلغاء الاختبارات",
        ],
        optionsEn: [
          "Using YAML instead of commands only",
          "Always faster deployment",
          "Desired state in Git pulled by an internal agent continuously reconciling reality toward it",
          "Eliminating tests",
        ],
        answer: 2,
        explanationAr:
          "السحب والتسوية المستمرة ومصدر حقيقة Git هي الجوهر لا صيغة الملف.",
        explanationEn:
          "Pull, continuous reconciliation, and Git as source of truth are the essence, not file format.",
      },
      {
        questionAr:
          "مناوب عدل نسخًا يدويًا في حادث واستقرت الخدمة. الخطوة الصحيحة؟",
        questionEn:
          "An on-call manually scaled replicas in an incident and service stabilized. Correct step?",
        optionsAr: [
          "ترك الانحراف صامتًا",
          "حذف تطبيق GitOps",
          "إطفاء المراقبة",
          "اعتماد التغيير بطلب حالة موثق أو تعليق شفاء بمهلة ثم مراجعة",
        ],
        optionsEn: [
          "Leave the drift silent",
          "Delete the GitOps application",
          "Turn off monitoring",
          "Adopt via documented config PR or time-boxed self-heal pause, then review",
        ],
        answer: 3,
        explanationAr:
          "انحراف صامت يمحى في ذروة تالية؛ تعديل الحادث يصبح إعلانًا مراجعًا.",
        explanationEn:
          "Silent drift gets erased at the next peak; the incident edit becomes reviewed declaration.",
      },
      {
        questionAr: "أين تعيش أسرار بيئة في GitOps؟",
        questionEn: "Where do environment secrets live in GitOps?",
        optionsAr: [
          "مشفرة بأداة أسرار أو مرجع مخزن خارجي، لا قيم نصية في Git",
          "نصيًا في مستودع الحالة لسهولة المزامنة",
          "في اسم فرع",
          "في تعليق طلب دمج",
        ],
        optionsEn: [
          "Encrypted via a secrets tool or external store reference, never plaintext in Git",
          "Plaintext in the config repo for easy sync",
          "In a branch name",
          "In a PR comment",
        ],
        answer: 0,
        explanationAr:
          "تاريخ Git دائم واسع القراءة؛ الإعلان يشير لسر مشفر أو خارجي لا يحمله نصيًا.",
        explanationEn:
          "Git history is permanent and widely read; declaration references an encrypted or external secret, never carrying it in plaintext.",
      },
      {
        questionAr: "تراجع GitOps باسترجاع التزام لا يكفي متى؟",
        questionEn: "GitOps rollback by commit revert is insufficient when?",
        optionsAr: [
          "عند تغيير عدد نسخ",
          "عند ترحيل مخطط بيانات لا يعكس بالإعلان وحده",
          "عند تغيير بصمة صورة",
          "عند تعديل إعداد",
        ],
        optionsEn: [
          "When replica count changed",
          "When a data schema migration cannot reverse by declaration alone",
          "When image digest changed",
          "When a setting changed",
        ],
        answer: 1,
        explanationAr:
          "الإعلان يعكس شيفرة وإعدادًا؛ بيانات مرحّلة تحتاج توافق توسعة-انكماش ونسخًا.",
        explanationEn:
          "Declaration reverses code and settings; migrated data needs expand-contract compatibility and backup.",
      },
    ],
  },
];
