import type { CourseLesson } from "@/data/course-types";

export const webPerformanceUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "rum-monitoring-production-profiling",
    titleAr:
      "مراقبة مستخدم حقيقي وبروفايل إنتاجي (RUM & Production Profiling): تراجع يُكتشف مبكرًا",
    titleEn:
      "Real-user monitoring and production profiling: catching regressions early",
    summaryAr:
      "إصلاح أداء بلا مراقبة يتراجع بصمت مع نشر وميزة وطرف ثالث جديد. مراقبة مستخدم حقيقي (RUM) تجمع Core Web Vitals من زيارات فعلية مصنفة بصفحة وجهاز وجغرافيا، وتنبيهات تراجع تقارن p75 قبل وبعد نشر، وبروفايل إنتاجي يسمي دوال واستعلامات ساخنة تحت حمل حقيقي. نتعلم لوحة مقاييس وتنبيهًا بلا إزعاج وخصوصية بيانات صارمة.",
    summaryEn:
      "A performance fix without monitoring silently regresses with a deploy, feature, and new third party. Real-user monitoring (RUM) collects Core Web Vitals from actual visits segmented by page, device, and geography, regression alerts compare p75 before and after deploys, and production profiling names hot functions and queries under real load. We learn a metrics dashboard, alerting without noise, and strict data privacy.",
    duration: "100 دقيقة",
    source: "https://web.dev/articles/vitals-measurement-getting-started",
    prerequisitesAr: [
      "دروس قياس ميداني وCore Web Vitals وk6.",
      "أساسيات تحليلات ويب وخصوصية بيانات.",
    ],
    prerequisitesEn: [
      "Field measurement, Core Web Vitals, and k6 lessons.",
      "Web analytics and data privacy basics.",
    ],
    objectivesAr: [
      "بناء RUM بمكتبة web-vitals مصنفًا بصفحة وجهاز دون بيانات شخصية.",
      "لوحة p75 لكل مقياس وقالب صفحة واتجاه زمني وعلامات نشر.",
      "تنبيه تراجع بعتبة وعينة كافية لا يزعج بضجيج زيارات قليلة.",
      "بروفايل إنتاجي يسمي دوال واستعلامات ساخنة بكلفة مراقبة مقبولة.",
      "تحقيق تراجع: نشر أو ميزة أو طرف ثالث أو مزيج جمهور متغير.",
    ],
    objectivesEn: [
      "Build RUM with the web-vitals library segmented by page and device without personal data.",
      "A p75 dashboard per metric and page template with time trend and deploy markers.",
      "Regression alerting with threshold and sufficient sample, not noise from few visits.",
      "Production profiling naming hot functions and queries at acceptable monitoring cost.",
      "Investigate a regression: deploy, feature, third party, or changing audience mix.",
    ],
    explanationAr: [
      "RUM امتداد قياسك الميداني إلى مراقبة دائمة: مكتبة web-vitals ترسل LCP وINP وCLS وTTFB من زيارات حقيقية مع مسار قالب صفحة ونوع جهاز وجغرافيا عامة وإصدار نشر، بلا بيانات شخصية ولا معرفات مستخدم. تصنيف بلا إفراط: قالب صفحة وجهاز وجغرافيا يكشف أين يتراجع، وتصنيف دقيق مفرط يفتت عينة ويهدد خصوصية. لوحة تعرض p75 واتجاهه وعلامات نشر وحدود جيد، فترى تراجعًا لحظة بدئه لا بعد شكاوى جمهور.",
      "تنبيه تراجع جيد يشترط عينة كافية وفترة مقارنة وعتبة تغير ذات معنى، وإلا أيقظك ضجيج زيارات قليلة أو حملة جلبت جمهورًا أبطأ شبكة فبدا تراجع كود وهو تغير مزيج جمهور. قارن p75 أسبوعًا بأسبوع بنفس أيام ومزيج، وعلّم نشرات وحملات على الاتجاه، وحقق بترتيب: نشر متزامن، ميزة أو طرف ثالث جديد، تغير بيانات أو حمل، تغير جمهور. تنبيه بلا تحقيق منهجي إزعاج يطفئه الفريق فيضيع تراجع حقيقي.",
      "بروفايل إنتاجي (Production Profiling) أخذ عينات مكدسات تنفيذ أثناء حمل حقيقي لمعرفة أين يقضي معالج وقته: دوال ساخنة واستعلامات بطيئة وانتظار تجميع، بكلفة مراقبة صغيرة مدروسة وعينات لا تسجيل كل شيء. يكمل RUM: RUM يقول مقياس تراجع وأين، وبروفايل يقول أي كود أو استعلام مسؤول. ومراقبة خادم بزمن API بنسب مئوية وأخطاء وإنتاجية وموارد تربط تجربة مستخدم بطبقة مسببة. خصوصية صارمة: مقاييس مجمعة لا محتوى مستخدم، واحتفاظ محدود، وشفافية سياسة.",
    ],
    explanationEn: [
      "RUM extends your field measurement into permanent monitoring: the web-vitals library sends LCP, INP, CLS, and TTFB from real visits with page-template path, device type, general geography, and deploy version, without personal data or user identifiers. Segmentation without excess: page template, device, and geography reveal where regression lives, while over-fine segmentation fragments sample and threatens privacy. A dashboard shows p75, its trend, deploy markers, and good thresholds, so you see regression as it starts, not after audience complaints.",
      "A good regression alert requires sufficient sample, a comparison window, and a meaningful change threshold, or noise from few visits wakes you, or a campaign bringing slower-network audience looks like code regression while it is audience-mix change. Compare week-over-week p75 with same weekdays and mix, mark deploys and campaigns on the trend, and investigate in order: concurrent deploy, new feature or third party, data or load change, audience change. Alerting without methodical investigation is noise the team mutes, losing a real regression.",
      "Production profiling samples execution stacks during real load to learn where CPU spends its time: hot functions, slow queries, and pool waiting, at small considered monitoring cost with sampling, not recording everything. It complements RUM: RUM says which metric regressed and where, profiling says which code or query is responsible. Server monitoring with API time percentiles, errors, throughput, and resources ties user experience to the causing layer. Strict privacy: aggregated metrics, not user content, limited retention, and transparent policy.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — RUM صغير مصنف بلا بيانات شخصية خطوة بخطوة",
          en: "Start here: an easy example first — small segmented RUM without personal data, step by step",
        },
        paragraphs: {
          ar: [
            "(1) مكتبة web-vitals تسجل LCP وINP وCLS وTTFB. (2) كل قياس يرسل اسم مقياس وقيمته وقالب صفحة لا رابطًا كاملًا ببارامترات حساسة، ونوع جهاز عام وإصدار نشر. (3) لا معرف مستخدم ولا محتوى صفحة ولا بيانات نموذج. (4) خادم تحليلات يجمع p75 يوميًا وأسبوعيًا لكل مقياس وقالب وجهاز. (5) لوحة تعرض اتجاهًا وحدود جيد وعلامات نشر. النتيجة المتوقعة وصفًا: رؤية دائمة لتجربة جمهور حقيقي مصنفة بما يكفي للتحقيق، بلا تتبع أفراد.",
            "قالب صفحة يعني تصنيفًا مثل product أو article أو checkout لا كل رابط منتج منفردًا يفتت عينة ويكشف اهتمامات.",
          ],
          en: [
            "(1) The web-vitals library registers LCP, INP, CLS, and TTFB. (2) Each measurement sends metric name and value, page template not a full URL with sensitive parameters, general device type, and deploy version. (3) No user identifier, page content, or form data. (4) An analytics server aggregates daily and weekly p75 per metric, template, and device. (5) A dashboard shows trend, good thresholds, and deploy markers. Expected result, described: permanent view of real audience experience segmented enough to investigate, without tracking individuals.",
            "Page template means a category like product, article, or checkout, not every individual product URL fragmenting sample and revealing interests.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'import { onLCP, onINP, onCLS, onTTFB } from "web-vitals";\n\nfunction report(metric) {\n  const body = JSON.stringify({\n    name: metric.name,\n    value: metric.value,\n    template: document.body.dataset.template, // product | article | checkout\n    device: matchMedia("(max-width: 768px)").matches ? "mobile" : "desktop",\n    release: window.__RELEASE__,\n  });\n  navigator.sendBeacon("/analytics/rum", body);\n}\nonLCP(report); onINP(report); onCLS(report); onTTFB(report);',
          explanation: {
            ar: "قياس ميداني دائم مصنف بقالب وجهاز وإصدار نشر فقط، بلا معرف مستخدم أو محتوى أو بارامترات حساسة.",
            en: "Permanent field measurement segmented by template, device, and release only, with no user identifier, content, or sensitive parameters.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: قياسات مجمعة تصل تحليلاتك لحساب p75 واتجاه وتنبيه تراجع.",
        },
      },
      {
        title: {
          ar: "تنبيه تراجع وبروفايل إنتاجي وتحقيق منهجي",
          en: "Regression alerting, production profiling, and methodical investigation",
        },
        paragraphs: {
          ar: [
            "تنبيه مثال مدروس: p75 لـLCP قالب منتج جوال ارتفع أكثر من نسبة ذات معنى أسبوعًا مقابل أسبوع بعينة كافية وتجاوز حد جيد، فيفتح تحقيقًا لا ذعرًا. تحقيق بترتيب: علامة نشر متزامنة، تغيير ميزة أو طرف ثالث، حجم بيانات وحمل، مزيج جمهور وحملة. بروفايل إنتاجي وسجلات استعلام بطيء يسميان مسؤولًا إن كان كودًا أو قاعدة، وشلال مخبري يعيد إنتاج سبب قبل إصلاح.",
            "كلفة مراقبة نفسها أداء: مكتبة قياس صغيرة وإرسال sendBeacon مجمع، وبروفايل بعينات لا تسجيل كامل. مراقبة تبطئ ما تراقبه مفارقة تحل بخفة وقياس أثرها.",
          ],
          en: [
            "A considered alert example: mobile product-template LCP p75 rose by a meaningful ratio week over week with sufficient sample and crossed the good threshold, opening an investigation, not panic. Investigate in order: concurrent deploy marker, feature or third-party change, data volume and load, audience mix and campaign. Production profiling and slow-query logs name a culprit if code or database, and a lab waterfall reproduces the cause before fixing.",
            "Monitoring cost itself is performance: a small measurement library, batched sendBeacon, and sampled profiling, not full recording. Monitoring that slows what it monitors is a paradox solved by lightness and measuring its impact.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: إشارة مراقبة وتحقيقها الأول",
            en: "Decision table: a monitoring signal and its first investigation",
          },
          headers: {
            ar: ["الإشارة", "تحقيق أول", "أداة"],
            en: ["Signal", "First investigation", "Tool"],
          },
          rows: [
            {
              cellsAr: [
                "LCP p75 ارتفع بعد نشر",
                "تغيير أصول أو صورة بطل أو TTFB",
                "علامات نشر وشلال مخبري ومرحلة LCP",
              ],
              cellsEn: [
                "LCP p75 rose after deploy",
                "Asset, hero image, or TTFB change",
                "Deploy markers, lab waterfall, LCP phase",
              ],
            },
            {
              cellsAr: [
                "INP p75 ارتفع تدريجيًا",
                "ميزة أو طرف ثالث أو مهام أطول",
                "أثر تفاعل وبروفايل دوال ساخنة",
              ],
              cellsEn: [
                "INP p75 rose gradually",
                "Feature, third party, or longer tasks",
                "Interaction trace, hot-function profiling",
              ],
            },
            {
              cellsAr: [
                "TTFB ارتفع تحت حمل",
                "قاعدة أو تجميع اتصالات أو موارد خادم",
                "سجلات استعلام بطيء ومراقبة موارد",
              ],
              cellsEn: [
                "TTFB rose under load",
                "Database, connection pool, or server resources",
                "Slow-query logs, resource monitoring",
              ],
            },
            {
              cellsAr: [
                "تراجع مع حملة تسويقية",
                "مزيج جمهور أبطأ شبكة أو جهاز",
                "تصنيف جهاز وجغرافيا ومقارنة مزيج",
              ],
              cellsEn: [
                "Regression with a marketing campaign",
                "Slower-network or device audience mix",
                "Device/geography segmentation, mix comparison",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه بلا عينة كافية",
          en: "Mistake: alerting without sufficient sample",
        },
        body: {
          ar: "ضجيج زيارات قليلة يوقظ فريقًا حتى يطفئ التنبيه؛ عينة وفترة وعتبة معنى شروط.",
          en: "Few-visit noise wakes the team until they mute alerts; sample, window, and meaningful threshold are conditions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: RUM يجمع بيانات شخصية",
          en: "Mistake: RUM collecting personal data",
        },
        body: {
          ar: "مقاييس أداء لا تحتاج معرف مستخدم أو محتوى؛ قالب وجهاز وإصدار يكفي لتحقيق.",
          en: "Performance metrics need no user identifier or content; template, device, and release suffice to investigate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح بلا مراقبة بعده",
          en: "Mistake: fixing without monitoring after",
        },
        body: {
          ar: "تراجع صامت مع نشر تالٍ يلغي مكسبًا؛ لوحة وتنبيه يحرسان كل إصلاح.",
          en: "Silent regression with a later deploy cancels the gain; dashboard and alerts guard every fix.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تصميم لوحة وتنبيه تراجع",
          en: "Exercise: design a dashboard and regression alert",
        },
        prompt: {
          ar: "صمم لوحة RUM لمتجر: مقاييس وقوالب وتصنيفات وحدود وعلامات، وتنبيه تراجع بعينة وفترة وعتبة، بلا بيانات شخصية.",
          en: "Design a store RUM dashboard: metrics, templates, segmentations, thresholds, and markers, plus a regression alert with sample, window, and threshold, without personal data.",
        },
        requirements: {
          ar: [
            "تصنيف قالب وجهاز بلا معرف مستخدم.",
            "تنبيه بعينة كافية وفترة مقارنة وعتبة معنى.",
          ],
          en: [
            "Template and device segmentation without user identifier.",
            "Alert with sufficient sample, comparison window, meaningful threshold.",
          ],
        },
        hint: {
          ar: "p75 أسبوعي لكل قالب جوال ومكتبي وحدود جيد وعلامات نشر وحملات.",
          en: "Weekly p75 per template, mobile and desktop, good thresholds, deploy and campaign markers.",
        },
        solution: {
          language: "text",
          code: "Dashboard: LCP/INP/CLS/TTFB p75 by template (home, product,\ncheckout) x device (mobile, desktop), weekly trend,\ngood thresholds, deploy + campaign markers.\nAlert: template p75 crosses good threshold AND rises >15%\nweek-over-week with sufficient sample -> open investigation.\nNo user ids, no page content, no sensitive URL parameters.",
          explanation: {
            ar: "لوحة ترى تراجعًا مبكرًا مصنفًا، وتنبيه بعينة وعتبة لا يزعج بضجيج، وخصوصية صارمة.",
            en: "A dashboard seeing segmented regression early, an alert with sample and threshold not nagging with noise, and strict privacy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تحقيق تراجع معطى",
          en: "Exercise: investigate a given regression",
        },
        prompt: {
          ar: "سيناريو تمرين: INP جوال قالب منتج ارتفع بعد نشر أضاف ويدجت محادثة طرف ثالث، وLCP ثابت. اكتب تحقيقًا مرتبًا وقياس تأكيد وإصلاحًا مرشحًا.",
          en: "Exercise scenario: mobile product-template INP rose after a deploy adding a third-party chat widget, LCP unchanged. Write an ordered investigation, confirmation measurement, and candidate fix.",
        },
        requirements: {
          ar: [
            "ربط زمني بنشر وتمييز مزيج جمهور.",
            "أثر تفاعل يسمي مهام الويدجت قبل إصلاح.",
          ],
          en: [
            "Temporal tie to deploy and audience-mix distinction.",
            "Interaction trace naming widget tasks before fixing.",
          ],
        },
        hint: {
          ar: "INP وحده بعد ويدجت يشير مهام خيط رئيسي طرف ثالث لا شبكة تحميل.",
          en: "INP alone after a widget points to third-party main-thread tasks, not load network.",
        },
        solution: {
          language: "text",
          code: "1) Confirm: p75 INP by template/device, sample sufficient,\n   audience mix unchanged, deploy marker aligns.\n2) Reproduce: lab interaction trace with widget; name long\n   tasks and their script origin.\n3) Candidate fixes: defer widget until idle/interaction,\n   load on user intent, or replace/remove if value < cost.\n4) Verify: lab trace + field p75 week-over-week.",
          explanation: {
            ar: "تحقيق يربط إشارة بنشر ويسمي مسؤولًا بأثر ويصلح بتأجيل أو قصد مستخدم ويتحقق ميدانيًا.",
            en: "Investigation tying signal to deploy, naming a culprit by trace, fixing by deferral or user intent, and verifying in the field.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RUM مقاييس زيارات حقيقية مصنفة بقالب وجهاز بلا بيانات شخصية.",
      "لوحة p75 واتجاه وعلامات نشر ترى تراجعًا عند بدئه.",
      "تنبيه بعينة وفترة وعتبة معنى لا ضجيج زيارات قليلة.",
      "بروفايل إنتاجي يسمي دوال واستعلامات ساخنة بكلفة عينات مقبولة.",
      "حقق بترتيب: نشر وميزة وطرف ثالث وحمل ومزيج جمهور.",
    ],
    takeawaysEn: [
      "RUM is real-visit metrics segmented by template and device without personal data.",
      "A p75 dashboard with trend and deploy markers sees regression as it starts.",
      "Alerting with sample, window, and meaningful threshold, not few-visit noise.",
      "Production profiling names hot functions and queries at acceptable sampling cost.",
      "Investigate in order: deploy, feature, third party, load, audience mix.",
    ],
    glossary: [
      {
        term: "RUM",
        definition: {
          ar: "مراقبة مستخدم حقيقي: مقاييس من زيارات فعلية مجمعة.",
          en: "Real-user monitoring: metrics from actual visits, aggregated.",
        },
      },
      {
        term: "تنبيه تراجع (Regression alert)",
        definition: {
          ar: "إشعار تدهور مقياس بعينة وعتبة ذات معنى.",
          en: "Notification of metric degradation with sample and meaningful threshold.",
        },
      },
      {
        term: "البروفايل الإنتاجي (Production profiling)",
        definition: {
          ar: "عينات مكدسات تنفيذ تحت حمل حقيقي لتسمية عمل ساخن.",
          en: "Execution-stack sampling under real load to name hot work.",
        },
      },
      {
        term: "قالب صفحة (Page template)",
        definition: {
          ar: "تصنيف صفحات متشابهة كمنتج ومقال ودفع للتجميع.",
          en: "Category of similar pages like product, article, checkout for aggregation.",
        },
      },
      {
        term: "علامة نشر (Deploy marker)",
        definition: {
          ar: "نقطة على اتجاه مقياس تزامن نشرًا أو حملة.",
          en: "Point on a metric trend coinciding with a deploy or campaign.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import { onLCP, onINP, onCLS } from "web-vitals";\n// RUM مصنف بقالب وجهاز وإصدار فقط، بلا بيانات شخصية',
    quiz: [
      {
        questionAr:
          "تنبيه تراجع يوقظ الفريق كل يوم بلا سبب حقيقي. عيب تصميمه المرجح؟",
        questionEn:
          "A regression alert waking the team daily with no real cause. Likely design flaw?",
        optionsAr: [
          "لوحة جميلة",
          "مقاييس كثيرة",
          "بلا عينة كافية وفترة مقارنة وعتبة تغير ذات معنى",
          "خصوصية صارمة",
        ],
        optionsEn: [
          "A beautiful dashboard",
          "Many metrics",
          "No sufficient sample, comparison window, or meaningful change threshold",
          "Strict privacy",
        ],
        answer: 2,
        explanationAr: "ضجيج بلا شروط عينة وعتبة يقتل ثقة تنبيه فيطفأ.",
        explanationEn:
          "Noise without sample and threshold conditions kills alert trust until it is muted.",
      },
      {
        questionAr: "RUM مسؤول يجمع ماذا ولا يجمع ماذا؟",
        questionEn: "Responsible RUM collects what and not what?",
        optionsAr: [
          "كل نقرة ومحتوى نموذج",
          "كلمات مرور مشفرة",
          "لا شيء إطلاقًا",
          "مقاييس وقالب وجهاز وإصدار، لا معرف مستخدم أو محتوى أو بارامترات حساسة",
        ],
        optionsEn: [
          "Every click and form content",
          "Encrypted passwords",
          "Nothing at all",
          "Metrics, template, device, release; no user identifier, content, or sensitive parameters",
        ],
        answer: 3,
        explanationAr: "تحقيق أداء يحتاج تجميعًا مصنفًا لا تتبع أفراد.",
        explanationEn:
          "Performance investigation needs segmented aggregation, not individual tracking.",
      },
      {
        questionAr: "RUM يقول INP تراجع وبروفايل إنتاجي يكمل بماذا؟",
        questionEn:
          "RUM says INP regressed; production profiling complements with what?",
        optionsAr: [
          "تسمية دوال واستعلامات ساخنة مسؤولة تحت حمل حقيقي",
          "درجة Lighthouse جديدة",
          "حذف تنبيه",
          "تغيير لون لوحة",
        ],
        optionsEn: [
          "Naming responsible hot functions and queries under real load",
          "A new Lighthouse score",
          "Deleting the alert",
          "Changing dashboard color",
        ],
        answer: 0,
        explanationAr: "RUM أين وكم، وبروفايل أي كود أو استعلام مسؤول.",
        explanationEn:
          "RUM says where and how much; profiling says which code or query is responsible.",
      },
      {
        questionAr:
          "تراجع مقياس تزامن حملة جلبت جمهور جوال أبطأ شبكة. تفسير بديل يجب فحصه؟",
        questionEn:
          "Metric regression coinciding with a campaign bringing slower-network mobile audience. Alternative explanation to check?",
        optionsAr: [
          "خادم اختفى",
          "تغير مزيج جمهور لا تراجع كود بالضرورة",
          "كاش كامل",
          "خط عربي جديد حتمًا",
        ],
        optionsEn: [
          "Server vanished",
          "Audience-mix change, not necessarily code regression",
          "Perfect cache",
          "Necessarily a new Arabic font",
        ],
        answer: 1,
        explanationAr:
          "تصنيف جهاز وجغرافيا ومقارنة مزيج يفصل جمهورًا متغيرًا عن كود متراجع.",
        explanationEn:
          "Device/geography segmentation and mix comparison separate changing audience from regressing code.",
      },
    ],
  },
  {
    slug: "performance-budgets-ci-gates",
    titleAr:
      "ميزانيات أداء وبوابات CI (Performance Budgets & CI Gates): تراجع يُمنع قبل النشر",
    titleEn:
      "Performance budgets and CI gates: preventing regression before release",
    summaryAr:
      "ميزانية أداء حدود متفق عليها — حجم حزمة وصور ومقاييس مخبرية وعدد طلبات — تحسم نقاش ميزة مقابل كلفة برقم، وبوابة CI تفحصها آليًا في كل طلب دمج فتمنع تراجعًا قبل وصوله لجمهور. نتعلم صياغة ميزانية واقعية من قياس حالي، وفحص Lighthouse CI وحجم حزمة، ومعالجة استثناء واعٍ موثق بدل كسر صامت.",
    summaryEn:
      "A performance budget is agreed limits — bundle and image size, lab metrics, request count — settling feature-versus-cost arguments by number, and a CI gate checks it automatically on every merge request, preventing regression before it reaches the audience. We learn formulating a realistic budget from current measurement, Lighthouse CI and bundle-size checks, and handling a conscious documented exception instead of silent breaking.",
    duration: "95 دقيقة",
    source: "https://web.dev/articles/performance-budgets-101",
    prerequisitesAr: [
      "دروس Lighthouse ومراقبة RUM وتحليل حزمة.",
      "Git وطلبات دمج وCI أساسي من كورساتهما.",
    ],
    prerequisitesEn: [
      "Lighthouse, RUM monitoring, and bundle analysis lessons.",
      "Git, merge requests, and basic CI from their courses.",
    ],
    objectivesAr: [
      "صياغة ميزانية أداء من قياس حالي وهدف جمهور لا أرقام منسوخة.",
      "اختيار حدود حزمة وصور وطلبات ومقاييس مخبرية قابلة لفحص آلي.",
      "بناء بوابة CI بـLighthouse CI وفحص حجم حزمة في طلب دمج.",
      "معالجة تجاوز ميزانية: إصلاح أو استثناء واعٍ موثق بمالك وانتهاء.",
      "ربط ميزانية مخبرية بحكم ميداني p75 حتى لا تنفصل عن جمهور.",
    ],
    objectivesEn: [
      "Formulate a performance budget from current measurement and audience goal, not copied numbers.",
      "Choose bundle, image, request, and lab-metric limits checkable automatically.",
      "Build a CI gate with Lighthouse CI and bundle-size checking in a merge request.",
      "Handle budget exceedance: fix, or conscious documented exception with owner and expiry.",
      "Tie lab budget to field p75 verdict so it never detaches from audience.",
    ],
    explanationAr: [
      "ميزانية أداء اتفاق فريق قبل نقاش ميزة: حزمة JavaScript أولى لا تتجاوز حدًا مضغوطًا، وصورة بطل لا تتجاوز حجمًا، وطلبات صفحة ومقاييس مخبرية بحدود. تصاغ من قياس حالي وهدف جمهور: إن كان LCP ميدانيًا قريبًا من حد جيد فميزانية تحميه، وإن كان فاشلًا فميزانية مسار تحسين متدرج لا قفزة مستحيلة تعطل كل نشر. أرقام منسوخة من موقع آخر بلا سياق جمهورك وقوالبك ميزانية زينة لا تحمي شيئًا.",
      "بوابة CI تفحص آليًا في كل طلب دمج: Lighthouse CI يشغل تدقيقات بسياق ثابت ويقارن مقاييس وميزانيات موارد، وفحص حجم حزمة يقارن بناء جديدًا بحد ويفسر فرقًا بمكونات كبرت. ضجيج مخبري يعالج بتكرار ووسيط وعتبات هامش مدروس حتى لا تفشل بوابة عشوائيًا فيتجاهلها فريق. تقرير بوابة داخل طلب دمج يري كلفة ميزة قبل دمجها: مكتبة أضافت كذا كيلوبايت ورفعت TBT كذا، فيقرر فريق بوعي إصلاحًا أو قبولًا موثقًا.",
      "تجاوز ميزانية ليس نهاية عالم ولا يمر صامتًا: إما إصلاح داخل نفس طلب — تقسيم أو بديل أصغر أو حذف مقابل — أو استثناء واعٍ موثق بمالك وسبب وتاريخ انتهاء وخطة عودة تحت حد. استثناء بلا انتهاء يصبح حدًا جديدًا زاحفًا يلغي ميزانية. وميزانية مخبرية تراجع دوريًا مقابل ميداني p75: إن نجحت مخبريًا وفشل جمهور فميزانية لا تمثل جمهورًا وتعدل سياقها أو حدودها.",
    ],
    explanationEn: [
      "A performance budget is a team agreement before a feature argument: initial JavaScript bundle not exceeding a compressed limit, hero image not exceeding a size, page requests and lab metrics with limits. It is formulated from current measurement and audience goal: if field LCP is near the good threshold, a budget protects it; if failing, a budget is a gradual improvement path, not an impossible jump blocking every release. Numbers copied from another site without your audience and template context are a decorative budget protecting nothing.",
      "A CI gate checks automatically on every merge request: Lighthouse CI runs audits in fixed context comparing metrics and resource budgets, and a bundle-size check compares a new build against a limit, explaining the difference by grown components. Lab noise is handled with repeats, median, and considered margin thresholds so the gate does not fail randomly and get ignored by the team. A gate report inside the merge request shows a feature's cost before merging it: a library added so many kilobytes and raised TBT so much, so the team consciously decides fix or documented acceptance.",
      "Exceeding a budget is neither the end of the world nor passed silently: either a fix inside the same request — splitting, smaller alternative, or offsetting deletion — or a conscious documented exception with owner, reason, expiry date, and a plan back under the limit. An exception without expiry becomes a creeping new limit canceling the budget. A lab budget is reviewed periodically against field p75: if it passes in lab while audience fails, the budget does not represent the audience and its context or limits are adjusted.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ميزانية صغيرة وفحص حزمة خطوة بخطوة",
          en: "Start here: an easy example first — a small budget and bundle check, step by step",
        },
        paragraphs: {
          ar: [
            "(1) قِس حالك: حزمة أولى مضغوطة وصورة بطل ومقاييس مخبرية لقالب منتج بسياق جوال ثابت ووسيط ثلاث تشغيلات. (2) ضع حدودًا قريبة من حال جيد أو مسار تحسين: حزمة أولى بحد، وبطل بحد، وLCP مخبري بحد. (3) فحص CI بسيط يقارن حجم بناء جديد بحد حزمة ويفشل طلب دمج عند تجاوزه مع تقرير فرق. (4) جرّب إضافة مكتبة تجريبية كبيرة في فرع وراقب بوابة تفشل وتسمي كلفة. (5) أصلح بتقسيم أو بديل أو احذف تجربة فيعود فحص ناجحًا. النتيجة المتوقعة وصفًا: تراجع حجم يُكتشف في طلب دمج لا بعد شكوى جمهور.",
            "أرقام حدودك من قياسك وهدفك أنت؛ مثال هذا الدرس هيكل لا حدود جاهزة للنسخ.",
          ],
          en: [
            "(1) Measure your present: compressed initial bundle, hero image, and lab metrics for a product template in fixed mobile context, median of three runs. (2) Set limits near a good present or improvement path: initial bundle limit, hero limit, lab LCP limit. (3) A simple CI check compares new build size against the bundle limit and fails the merge request on exceedance with a difference report. (4) Try adding a large trial library on a branch and watch the gate fail naming the cost. (5) Fix by splitting or alternative, or delete the trial, and the check passes again. Expected result, described: size regression discovered in a merge request, not after audience complaints.",
            "Your limit numbers come from your measurement and goal; this lesson's example is a structure, not ready-to-copy limits.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "budgets": [\n    { "resourceSizes": [\n      { "resourceType": "script", "budget": 200 },\n      { "resourceType": "image", "budget": 300 },\n      { "resourceType": "total", "budget": 800 }\n    ],\n    "resourceCounts": [\n      { "resourceType": "third-party", "budget": 10 }\n    ]}\n  ]\n}',
          explanation: {
            ar: "هيكل ميزانية موارد بأحجام كيلوبايت وعدد طرف ثالث كمثال بنية؛ حدودك الفعلية من قياس حالك وهدف جمهورك.",
            en: "A resource-budget structure with kilobyte sizes and third-party count as a structural example; your actual limits come from your measurement and audience goal.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: فحص CI يقارن موارد بناء بحدود ويبلغ تجاوزًا قبل دمج.",
        },
      },
      {
        title: {
          ar: "Lighthouse CI وضجيج مخبري واستثناء واعٍ",
          en: "Lighthouse CI, lab noise, and conscious exception",
        },
        paragraphs: {
          ar: [
            "Lighthouse CI يشغل تدقيقات متكررة بسياق ثابت ويؤكد حدود مقاييس وميزانيات، وتقريره في طلب دمج يقارن بأساس. ضجيج مخبري حقيقي: هامش عتبة مدروس ووسيط تشغيلات وسياق ثابت يمنع فشلًا عشوائيًا، وحدود صارمة بلا هامش تعلم فريقًا تجاهل بوابة. ابدأ بتحذير غير حاجب فترة معايرة ثم احجب عند استقرار قياس واتفاق فريق.",
            "استثناء واعٍ وثيقة صغيرة: ميزة وقيمة وكلفة مقاسة ومالك وتاريخ انتهاء وخطة عودة. مراجعة استثناءات منتهية في اجتماع أداء دوري يمنع زحف حدود. وميزانية تراجع ربعيًا مقابل ميداني: نجاح مخبري وفشل جمهور يعني سياق أو حدودًا لا تمثل جمهورًا فتعدل.",
          ],
          en: [
            "Lighthouse CI runs repeated audits in fixed context asserting metric limits and budgets, its merge-request report comparing against a baseline. Lab noise is real: considered threshold margin, run median, and fixed context prevent random failure, while strict limits without margin teach a team to ignore the gate. Start with non-blocking warnings for a calibration period, then block once measurement is stable and the team agrees.",
            "A conscious exception is a small document: feature, value, measured cost, owner, expiry date, and return plan. Reviewing expired exceptions in a periodic performance meeting prevents limit creep. A budget is reviewed quarterly against the field: lab success with audience failure means context or limits not representing the audience, so they are adjusted.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تجاوز ميزانية ومعالجته",
            en: "Decision table: budget exceedance and its handling",
          },
          headers: {
            ar: ["التجاوز", "معالجة", "شرط"],
            en: ["Exceedance", "Handling", "Condition"],
          },
          rows: [
            {
              cellsAr: [
                "مكتبة كبرت حزمة فوق حد",
                "بديل أصغر أو تقسيم أو حذف مقابل",
                "داخل نفس طلب دمج قبل دمج",
              ],
              cellsEn: [
                "Library grew bundle over limit",
                "Smaller alternative, splitting, or offsetting deletion",
                "Inside the same merge request before merging",
              ],
            },
            {
              cellsAr: [
                "ميزة قيمة بكلفة مقاسة",
                "استثناء واعٍ موثق",
                "مالك وسبب وانتهاء وخطة عودة",
              ],
              cellsEn: [
                "Valuable feature at measured cost",
                "Conscious documented exception",
                "Owner, reason, expiry, return plan",
              ],
            },
            {
              cellsAr: [
                "فشل بوابة متذبذب بلا تغيير",
                "معايرة ضجيج: تكرار ووسيط وهامش",
                "لا تجاهل بوابة ولا حد بلا هامش",
              ],
              cellsEn: [
                "Flaky gate failure without change",
                "Noise calibration: repeats, median, margin",
                "Neither ignore gate nor marginless limit",
              ],
            },
            {
              cellsAr: [
                "نجاح مخبري وفشل ميداني",
                "مراجعة سياق وحدود ميزانية",
                "ميزانية تمثل جمهورًا أو تعدل",
              ],
              cellsEn: [
                "Lab success, field failure",
                "Review budget context and limits",
                "Budget represents audience or is adjusted",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود منسوخة من موقع آخر",
          en: "Mistake: limits copied from another site",
        },
        body: {
          ar: "ميزانية بلا سياق جمهورك وقوالبك زينة لا تحمي؛ صغها من قياسك وهدفك.",
          en: "A budget without your audience and template context is decoration protecting nothing; formulate it from your measurement and goal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بوابة صارمة بلا هامش ضجيج",
          en: "Mistake: a strict gate without noise margin",
        },
        body: {
          ar: "فشل عشوائي يعلم فريقًا تجاهل بوابة؛ تكرار ووسيط وهامش مدروس ومعايرة.",
          en: "Random failure teaches a team to ignore the gate; repeats, median, considered margin, and calibration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استثناء بلا انتهاء",
          en: "Mistake: an exception without expiry",
        },
        body: {
          ar: "يصبح حدًا زاحفًا يلغي ميزانية؛ مالك وسبب وانتهاء وخطة عودة شروط.",
          en: "It becomes a creeping limit canceling the budget; owner, reason, expiry, and return plan are conditions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صياغة ميزانية من قياس معطى",
          en: "Exercise: formulate a budget from given measurement",
        },
        prompt: {
          ar: "قياس تمرين معطى لقالب منتج جوال: حزمة أولى مضغوطة 180 كيلوبايت، بطل 220، LCP مخبري وسيط 2.3 ثانية، وميداني p75 قريب من حد جيد. صغ ميزانية تحمي حالًا وبرر كل حد.",
          en: "Given exercise measurement for a mobile product template: compressed initial bundle 180 KB, hero 220, lab LCP median 2.3s, field p75 near the good threshold. Formulate a budget protecting the present and justify each limit.",
        },
        requirements: {
          ar: [
            "حدود قريبة من حال جيد بهامش ضجيج مدروس.",
            "ربط ميزانية بحكم ميداني لا مخبري فقط.",
          ],
          en: [
            "Limits near the good present with considered noise margin.",
            "Tie budget to field verdict, not lab only.",
          ],
        },
        hint: {
          ar: "حد حزمة وبطل أعلى قليلًا من حال، وLCP مخبري بهامش، ومراجعة ميدانية دورية.",
          en: "Bundle and hero limits slightly above present, lab LCP with margin, periodic field review.",
        },
        solution: {
          language: "text",
          code: "Initial JS (compressed): <= 200 KB (present 180, small headroom)\nHero image: <= 250 KB (present 220)\nLab LCP median (mobile, 3 runs): <= 2.6s (present 2.3, noise margin)\nThird-party requests: capped count, reviewed quarterly\nReview: compare against field p75 monthly; adjust if lab\npasses while audience fails.",
          explanation: {
            ar: "ميزانية تحمي حالًا جيدًا بهامش واقعي وتراجع مقابل جمهور حقيقي لا تعيش مخبريًا فقط.",
            en: "A budget protecting a good present with realistic margin, reviewed against real audience, not living in the lab only.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استثناء واعٍ موثق",
          en: "Exercise: a conscious documented exception",
        },
        prompt: {
          ar: "ميزة محادثة تضيف كلفة حزمة فوق حد بقيمة عمل واضحة. اكتب استثناء بمالك وسبب وكلفة مقاسة وانتهاء وخطة عودة تحت حد.",
          en: "A chat feature adds bundle cost over the limit with clear business value. Write an exception with owner, reason, measured cost, expiry, and plan back under the limit.",
        },
        requirements: {
          ar: [
            "كلفة مقاسة لا تقدير غامض.",
            "انتهاء وخطة عودة محددة بفعل وموعد.",
          ],
          en: [
            "Measured cost, not vague estimate.",
            "Expiry and return plan specified by action and date.",
          ],
        },
        hint: {
          ar: "تحميل عند قصد مستخدم خطة عودة طبيعية لويدجت محادثة.",
          en: "Loading on user intent is a natural return plan for a chat widget.",
        },
        solution: {
          language: "text",
          code: "Exception: chat widget, +45 KB compressed over bundle budget\nValue: support conversion, measured in trial\nOwner: frontend lead; expiry: end of next quarter\nReturn plan: load widget on user intent (click) instead of\ninitial bundle; verify gate passes and field INP unchanged\nReview at expiry: remove exception or renew with new evidence",
          explanation: {
            ar: "استثناء بكلفة ومالك وانتهاء وخطة عودة يبقي ميزانية حية لا حدًا زاحفًا صامتًا.",
            en: "An exception with cost, owner, expiry, and return plan keeps the budget alive, not a silent creeping limit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ميزانية حدود متفق عليها تحسم ميزة مقابل كلفة برقم قبل نقاش.",
      "صغ حدودًا من قياسك وهدف جمهورك لا أرقام منسوخة.",
      "بوابة CI بـLighthouse وحجم حزمة تكتشف تراجعًا في طلب دمج.",
      "ضجيج مخبري يعالج بتكرار ووسيط وهامش ومعايرة لا تجاهل.",
      "استثناء واعٍ بمالك وانتهاء وخطة عودة أو إصلاح داخل طلب.",
    ],
    takeawaysEn: [
      "A budget is agreed limits settling feature versus cost by number before argument.",
      "Formulate limits from your measurement and audience goal, not copied numbers.",
      "A CI gate with Lighthouse and bundle size discovers regression in a merge request.",
      "Lab noise is handled with repeats, median, margin, and calibration, not ignoring.",
      "A conscious exception with owner, expiry, and return plan, or a fix inside the request.",
    ],
    glossary: [
      {
        term: "ميزانية الأداء (Performance budget)",
        definition: {
          ar: "حدود متفق عليها لحجم ومقاييس وطلبات لا تتجاوز.",
          en: "Agreed limits on size, metrics, and requests not to exceed.",
        },
      },
      {
        term: "بوابة CI",
        definition: {
          ar: "فحص آلي في طلب دمج يمنع تراجعًا قبل نشر.",
          en: "Automated merge-request check preventing regression before release.",
        },
      },
      {
        term: "Lighthouse CI",
        definition: {
          ar: "تشغيل تدقيقات Lighthouse آليًا بحدود وميزانيات.",
          en: "Running Lighthouse audits automatically with limits and budgets.",
        },
      },
      {
        term: "الاستثناء الواعي",
        definition: {
          ar: "تجاوز موثق بمالك وسبب وانتهاء وخطة عودة.",
          en: "Documented exceedance with owner, reason, expiry, and return plan.",
        },
      },
      {
        term: "هامش ضجيج",
        definition: {
          ar: "مسافة عتبة تستوعب تذبذب قياس مخبري طبيعي.",
          en: "Threshold distance absorbing natural lab measurement fluctuation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# بوابة CI: فحص ميزانية في كل طلب دمج\n# lighthouse-ci + bundle-size check -> تقرير كلفة قبل دمج",
    quiz: [
      {
        questionAr: "ميزانية أداء جيدة تصاغ من ماذا؟",
        questionEn: "A good performance budget is formulated from what?",
        optionsAr: [
          "أرقام موقع مشهور منسوخة",
          "ذوق أعلى صوت في اجتماع",
          "صفر لكل شيء",
          "قياس حالي وهدف جمهور وقوالب موقعك",
        ],
        optionsEn: [
          "Copied numbers from a famous site",
          "Taste of the loudest voice in a meeting",
          "Zero for everything",
          "Current measurement, audience goal, and your site's templates",
        ],
        answer: 3,
        explanationAr: "سياق جمهورك وقوالبك يجعل حدًا حاميًا لا زينة.",
        explanationEn:
          "Your audience and template context makes a limit protective, not decorative.",
      },
      {
        questionAr: "بوابة CI تفشل عشوائيًا بلا تغيير كود. معالجة صحيحة؟",
        questionEn:
          "A CI gate fails randomly with no code change. Correct handling?",
        optionsAr: [
          "معايرة ضجيج بتكرار ووسيط وهامش عتبة وسياق ثابت",
          "إلغاء بوابة نهائيًا",
          "تجاهل كل فشل",
          "تشديد حد أكثر",
        ],
        optionsEn: [
          "Noise calibration with repeats, median, threshold margin, and fixed context",
          "Cancel the gate permanently",
          "Ignore every failure",
          "Tighten the limit more",
        ],
        answer: 0,
        explanationAr: "قياس مخبري متذبذب يحتاج هامشًا حتى تبقى بوابة موثوقة.",
        explanationEn:
          "Fluctuating lab measurement needs margin so the gate stays trusted.",
      },
      {
        questionAr: "استثناء ميزانية بلا تاريخ انتهاء خطره؟",
        questionEn: "Danger of a budget exception without an expiry date?",
        optionsAr: [
          "يسرّع موقعًا",
          "يصبح حدًا زاحفًا جديدًا يلغي ميزانية تدريجيًا",
          "يحسن كاشًا",
          "لا خطر",
        ],
        optionsEn: [
          "It speeds the site",
          "It becomes a new creeping limit gradually canceling the budget",
          "It improves cache",
          "No danger",
        ],
        answer: 1,
        explanationAr: "انتهاء ومالك وخطة عودة تبقي استثناء مؤقتًا واعيًا.",
        explanationEn:
          "Expiry, owner, and return plan keep an exception consciously temporary.",
      },
      {
        questionAr: "ميزانية مخبرية ناجحة وميداني p75 فاشل باستمرار. استنتاج؟",
        questionEn:
          "Lab budget passing while field p75 consistently fails. Conclusion?",
        optionsAr: [
          "جمهور مخطئ",
          "إلغاء مراقبة ميدانية",
          "سياق أو حدود ميزانية لا تمثل جمهورًا وتحتاج مراجعة",
          "درجة مخبرية هي الحكم",
        ],
        optionsEn: [
          "Audience is wrong",
          "Cancel field monitoring",
          "Budget context or limits do not represent the audience and need review",
          "Lab score is the verdict",
        ],
        answer: 2,
        explanationAr: "حكم نهائي تجربة جمهور؛ ميزانية تخدمه أو تعدل.",
        explanationEn:
          "Final verdict is audience experience; a budget serves it or is adjusted.",
      },
    ],
  },
  {
    slug: "capstone-performance-audit",
    titleAr:
      "مشروع ختامي: تدقيق أداء موقع بسلّم تقييم (Capstone Performance Audit)",
    titleEn: "Capstone: a website performance audit with a grading rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: تدقيق أداء موقع حقيقي البنية تملكه أو نسخة تجريبية منه — قياس ميداني ومخبري، تفكيك LCP وINP وCLS، شلال وأثر وحزمة وكاش، إصلاحات مرتبة بأثر وجهد، تنفيذ أهمها وقياس قبل وبعد بنفس سياق، وميزانية ومراقبة تحرسان مكسبًا. سلّم تقييم من مئة نقطة يحكم على منهج ودليل لا على درجة أداة واحدة.",
    summaryEn:
      "A capstone gathering the whole course: auditing a real-structured site you own or a trial copy of it — field and lab measurement, LCP/INP/CLS decomposition, waterfall, trace, bundle, and cache, fixes ranked by impact and effort, implementing the most important with same-context before/after measurement, and a budget and monitoring guarding the gain. A hundred-point rubric judges method and evidence, not one tool score.",
    duration: "180 دقيقة",
    source: "https://web.dev/learn/performance",
    prerequisitesAr: [
      "كل وحدات الكورس: قياس وتحسين واجهة وتوصيل وإنتاج.",
      "موقع تملكه أو نسخة تجريبية بتصريح تدقيق كامل.",
    ],
    prerequisitesEn: [
      "All course units: measurement, frontend optimization, delivery, production.",
      "A site you own or a trial copy with full audit authorization.",
    ],
    objectivesAr: [
      "قياس أساس ميداني ومخبري موثق السياق لقوالب ممثلة.",
      "تفكيك مقاييس متعثرة لمراحل وأسباب بدليل شلال وأثر وحزمة.",
      "ترتيب إصلاحات بأثر متوقع وجهد ومخاطرة واختيار أهمها تنفيذًا.",
      "تنفيذ إصلاحات وقياس قبل وبعد بنفس سياق وحكم ميداني صبور.",
      "تسليم تقرير تدقيق وميزانية ومراقبة تحرسان مكسبًا من تراجع.",
    ],
    objectivesEn: [
      "Measure a documented-context field and lab baseline for representative templates.",
      "Decompose failing metrics into phases and causes with waterfall, trace, and bundle evidence.",
      "Rank fixes by expected impact, effort, and risk, choosing the most important to implement.",
      "Implement fixes and measure before/after in the same context with patient field judgment.",
      "Deliver an audit report, budget, and monitoring guarding the gain from regression.",
    ],
    explanationAr: [
      "تدقيق مهني يبدأ بنطاق وتصريح وسياق: موقع تملكه أو نسخة تجريبية، قوالب ممثلة (رئيسية ومنتج ومقال ودفع)، جمهور وجهاز وشبكة وجغرافيا، وأهداف مقاييس بحدود جيد عند p75. أساس قياس ميداني إن توفرت زيارات أو RUM يبنى، ومخبري بوسيط ثلاث تشغيلات سياق جوال ثابت، وشلال وأثر لكل قالب متعثر. تقرير بلا سياق قياس أرقام لا تقارن ولا يحكم عليها.",
      "تحليل يفكك لا يعدد فرص أدوات: LCP بمراحله الأربع وعنصره، وINP بمراحله ومهامه الطويلة ومسؤوليها، وCLS بمصادر قفزه، وحزمة بأكبر مساهميها، وكاش بشلال زيارة متكررة، وخادم بـTTFB واستعلامات إن ظهرت. كل نتيجة بدليل: لقطة شلال أو أثر أو خريطة حزمة أو سجل استعلام، لا انطباع. إصلاحات ترتب بأثر متوقع على مقياس فاشل وجهد ومخاطرة كسر، فيبدأ أثر كبير جهد صغير، ويؤجل تجميلي لا يمس حكمًا ميدانيًا.",
      "تنفيذ أهم إصلاحات وقياس قبل وبعد بنفس سياق مخبري تمامًا، ثم حكم ميداني صبور بعينة وفترة كافيين ومزيج جمهور موثق. تقرير ختامي يربط كل إصلاح بمقياس حركه ودليله، وما لم يتحسن يقال بصدق ويحقق سببه لا يخفى. ميزانية أداء وبوابة CI ومراقبة RUM وتنبيه تراجع تسلّم مع إصلاح حتى لا يتبخر مكسب مع نشر تالٍ. سلّم تقييم مئة نقطة: قياس وسياق، تحليل ودليل، ترتيب، تنفيذ وتحقق، وحراسة مستقبلية.",
    ],
    explanationEn: [
      "A professional audit starts with scope, authorization, and context: a site you own or a trial copy, representative templates (home, product, article, checkout), audience, device, network, and geography, and metric goals at good p75 thresholds. A field baseline if visits exist or RUM to build, lab median of three runs in fixed mobile context, and waterfall and trace per failing template. A report without measurement context is numbers that cannot be compared or judged.",
      "Analysis decomposes, not lists tool opportunities: LCP by its four phases and element, INP by its phases, long tasks, and culprits, CLS by its shift sources, bundle by largest contributors, cache by repeat-view waterfall, and server by TTFB and queries if they appear. Every finding has evidence: a waterfall or trace screenshot, bundle map, or query log, not an impression. Fixes rank by expected impact on a failing metric, effort, and breakage risk, starting with large impact and small effort, deferring cosmetic work not touching the field verdict.",
      "Implement the most important fixes and measure before/after in exactly the same lab context, then patient field judgment with sufficient sample, window, and documented audience mix. A final report ties each fix to the metric it moved and its evidence, and what did not improve is stated honestly and investigated, not hidden. A performance budget, CI gate, RUM monitoring, and regression alert are delivered with the fix so the gain does not evaporate with a later deploy. A hundred-point rubric: measurement and context, analysis and evidence, ranking, implementation and verification, and future guarding.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هيكل تدقيق مصغر على قالب واحد خطوة بخطوة",
          en: "Start here: an easy example first — a mini-audit structure on one template, step by step",
        },
        paragraphs: {
          ar: [
            "(1) اختر قالب منتج ووثق سياق: جوال محاكاة شبكة مقيدة وكاش بارد وموقع اختبار. (2) Lighthouse ثلاث مرات ووسيط مقاييس، وشلال يسمي عنصر LCP وسلسلة اكتشافه، وأثر تفاعل أهم نقرة. (3) فكك LCP مراحل وINP مهام وCLS مصادر قفز، كل بدليل. (4) رتب ثلاثة إصلاحات بأثر وجهد ونفذ أولها. (5) أعد قياسًا بنفس سياق تمامًا وقارن وسيطًا بوسيط. هذا مصغر مشروعك الختامي؛ وسّعه لقوالب ممثلة وقياس ميداني وميزانية ومراقبة.",
            "لا تبدأ إصلاحًا قبل أساس موثق؛ إصلاح بلا قبل لا يثبت مكسبًا ولا يتعلم منه فريق.",
          ],
          en: [
            "(1) Choose a product template and document context: mobile throttled-network emulation, cold cache, test location. (2) Lighthouse three times with metric median, a waterfall naming the LCP element and its discovery chain, and an interaction trace of the most important tap. (3) Decompose LCP phases, INP tasks, and CLS shift sources, each with evidence. (4) Rank three fixes by impact and effort and implement the first. (5) Re-measure in exactly the same context and compare median to median. This is your capstone in miniature; expand it to representative templates, field measurement, budget, and monitoring.",
            "Do not start fixing before a documented baseline; a fix without a before proves no gain and teaches the team nothing.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "AUDIT BASELINE (documented context)\nTemplate: product | Device: mobile emulation, throttled network\nCache: cold | Runs: 3, median | Location: near audience\nField p75: LCP / INP / CLS (or RUM to build)\nLab median: LCP / CLS / TBT\nEvidence: waterfall + interaction trace + bundle map\nFindings ranked: impact x effort x risk\nFix -> re-measure same context -> field judgment window",
          explanation: {
            ar: "هيكل أساس تدقيق موثق السياق والدليل والترتيب والتحقق؛ أرقامك الفعلية من موقعك وسياقك أنت.",
            en: "A documented-context audit baseline structure with evidence, ranking, and verification; your actual numbers come from your site and context.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: أساس قابل للمقارنة العادلة بعد إصلاح، لا أرقام متناثرة بلا سياق.",
        },
      },
      {
        title: {
          ar: "سلّم تقييم مئة نقطة وتسليم تقرير",
          en: "Hundred-point rubric and report delivery",
        },
        paragraphs: {
          ar: [
            "سلّم التقييم: قياس وسياق ونطاق وتصريح 20 نقطة — قوالب ممثلة وسياق موثق وأساس ميداني ومخبري بوسيط. تحليل وتفكيك ودليل 25 — مراحل مقاييس وأسباب بشلال وأثر وحزمة وكاش. ترتيب إصلاحات 15 — أثر وجهد ومخاطرة وربط بمقياس فاشل. تنفيذ وتحقق 25 — إصلاحات منفذة وقياس قبل وبعد بنفس سياق وحكم ميداني صبور وصدق ما لم يتحسن. حراسة مستقبلية 15 — ميزانية وبوابة CI ومراقبة RUM وتنبيه تراجع. مجموع مئة، ودرجة أداة واحدة لا تتجاوز جزء دليل.",
            "تقرير تسليم يقرأه صاحب عمل غير تقني ومهندس معًا: ملخص حكم ومقاييس قبل وبعد، ثم تفاصيل دليل وإصلاحات، ثم ما تبقى مرتبًا وميزانية ومراقبة. كل رقم بسياقه وكل ادعاء بدليله وكل مثال حسابي موسوم كمثال لا قياس فعلي.",
          ],
          en: [
            "The rubric: measurement, context, scope, and authorization 20 points — representative templates, documented context, field and lab baseline with median. Analysis, decomposition, and evidence 25 — metric phases and causes with waterfall, trace, bundle, and cache. Fix ranking 15 — impact, effort, risk, and tie to a failing metric. Implementation and verification 25 — implemented fixes, same-context before/after measurement, patient field judgment, and honesty about what did not improve. Future guarding 15 — budget, CI gate, RUM monitoring, and regression alert. Total one hundred, and one tool score is only part of the evidence.",
            "A delivery report read by both a non-technical owner and an engineer: verdict summary and before/after metrics, then evidence and fix details, then what remains ranked with budget and monitoring. Every number with its context, every claim with its evidence, and every arithmetic example labeled an example, not an actual measurement.",
          ],
        },
        table: {
          title: {
            ar: "جدول سلّم تقييم المشروع الختامي من مئة نقطة",
            en: "Capstone rubric table out of one hundred points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل النجاح"],
            en: ["Axis", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "قياس وسياق ونطاق وتصريح",
                "20",
                "قوالب ممثلة وسياق موثق وأساس ميداني ومخبري",
              ],
              cellsEn: [
                "Measurement, context, scope, authorization",
                "20",
                "Representative templates, documented context, field and lab baseline",
              ],
            },
            {
              cellsAr: [
                "تحليل وتفكيك ودليل",
                "25",
                "مراحل مقاييس وأسباب بشلال وأثر وحزمة وكاش",
              ],
              cellsEn: [
                "Analysis, decomposition, evidence",
                "25",
                "Metric phases and causes with waterfall, trace, bundle, cache",
              ],
            },
            {
              cellsAr: [
                "ترتيب إصلاحات",
                "15",
                "أثر وجهد ومخاطرة وربط بمقياس فاشل",
              ],
              cellsEn: [
                "Fix ranking",
                "15",
                "Impact, effort, risk, tie to failing metric",
              ],
            },
            {
              cellsAr: [
                "تنفيذ وتحقق وصدق",
                "25",
                "قبل وبعد بنفس سياق وحكم ميداني وما لم يتحسن معلن",
              ],
              cellsEn: [
                "Implementation, verification, honesty",
                "25",
                "Same-context before/after, field judgment, unimproved declared",
              ],
            },
            {
              cellsAr: [
                "حراسة مستقبلية",
                "15",
                "ميزانية وبوابة CI ومراقبة RUM وتنبيه تراجع",
              ],
              cellsEn: [
                "Future guarding",
                "15",
                "Budget, CI gate, RUM monitoring, regression alert",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدقيق بلا تصريح أو نطاق",
          en: "Mistake: auditing without authorization or scope",
        },
        body: {
          ar: "موقع تملكه أو نسخة تجريبية بتصريح؛ اختبار حمل وتدقيق عميق لغيرك بلا إذن مرفوض.",
          en: "A site you own or trial copy with authorization; deep audit and load testing of others without permission is refused.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير فرص أدوات بلا تفكيك ودليل",
          en: "Mistake: a tool-opportunities report without decomposition and evidence",
        },
        body: {
          ar: "نسخ فرص Lighthouse ليس تدقيقًا؛ مراحل وأسباب ودليل شلال وأثر وحزمة هو التدقيق.",
          en: "Copying Lighthouse opportunities is not an audit; phases, causes, and waterfall/trace/bundle evidence are the audit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاحات بلا قياس قبل وبعد بنفس سياق",
          en: "Mistake: fixes without same-context before/after measurement",
        },
        body: {
          ar: "مكسب مدعى بلا مقارنة عادلة رأي؛ سياق ثابت ووسيط وحكم ميداني صبور دليل.",
          en: "A claimed gain without fair comparison is opinion; fixed context, median, and patient field judgment are evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة تدقيق كاملة قبل تنفيذ",
          en: "Exercise: a complete audit plan before execution",
        },
        prompt: {
          ar: "اكتب خطة تدقيق موقع تملكه: نطاق وقوالب وسياق قياس وأدوات ودليل لكل مقياس وترتيب إصلاحات وميزانية ومراقبة، بسلّم مئة نقطة.",
          en: "Write an audit plan for a site you own: scope, templates, measurement context, tools, evidence per metric, fix ranking, budget, and monitoring, by the hundred-point rubric.",
        },
        requirements: {
          ar: [
            "سياق قياس موثق وقوالب ممثلة.",
            "دليل مخطط لكل مقياس متعثر محتمل.",
          ],
          en: [
            "Documented measurement context and representative templates.",
            "Planned evidence for each potentially failing metric.",
          ],
        },
        hint: {
          ar: "ابدأ بأساس ميداني ومخبري ثم تفكيك ثم ترتيب ثم تنفيذ وتحقق وحراسة.",
          en: "Start with field and lab baseline, then decomposition, ranking, implementation, verification, and guarding.",
        },
        solution: {
          language: "text",
          code: "Scope: own site, templates home/product/article/checkout\nContext: mobile throttled, cold cache, location near audience\nBaseline: field p75 (RUM/CrUX) + lab median of 3 per template\nEvidence: waterfall (LCP chain), trace (INP tasks),\n  bundle map, repeat-view cache, TTFB/query logs if needed\nRank fixes: impact on failing metric x effort x risk\nImplement top fixes; same-context before/after; field window\nGuard: budget + CI gate + RUM dashboard + regression alert",
          explanation: {
            ar: "خطة بسلّم التقييم كاملًا من نطاق وقياس إلى حراسة مستقبلية، جاهزة للتنفيذ بتصريح.",
            en: "A plan by the full rubric from scope and measurement to future guarding, ready to execute with authorization.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقرير مصغر بإصلاح واحد موثق",
          en: "Exercise: a mini-report with one documented fix",
        },
        prompt: {
          ar: "نفذ إصلاح أداء واحدًا على نسخة تجريبية تملكها وقِس قبل وبعد بنفس سياق، واكتب تقريرًا مصغرًا: أساس وسبب بدليل وإصلاح ونتيجة وصدق حدود قياس.",
          en: "Implement one performance fix on a trial copy you own, measure before and after in the same context, and write a mini-report: baseline, evidenced cause, fix, result, and honest measurement limits.",
        },
        requirements: {
          ar: [
            "قياسا قبل وبعد بسياق موثق متطابق ووسيط تكرار.",
            "حدود قياس معلنة: مخبري لا حكم ميداني نهائي.",
          ],
          en: [
            "Before/after measurements in identical documented context with repeat median.",
            "Declared measurement limits: lab is not final field judgment.",
          ],
        },
        hint: {
          ar: "إصلاح صورة بطل أو كسل أو تقسيم مكون أمثلة قابلة لقياس واضح.",
          en: "Hero image, laziness, or component splitting fixes are clearly measurable examples.",
        },
        solution: {
          language: "text",
          code: "Baseline: product template, mobile throttled, cold cache,\n  lab median of 3 + waterfall evidence of cause\nCause: named phase/resource with trace or waterfall proof\nFix: one implemented change, described precisely\nAfter: same context, median of 3, metric movement stated\nLimits: lab result only; field p75 judgment needs sample\n  and window; no invented numbers, examples labeled",
          explanation: {
            ar: "تقرير مصغر بمنهج كامل على إصلاح واحد؛ توسيعه لقوالب وميداني وحراسة هو المشروع الختامي.",
            en: "A mini-report with full method on one fix; expanding it to templates, field, and guarding is the capstone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تدقيق مهني نطاق وتصريح وسياق وأساس موثق قبل أي إصلاح.",
      "فكّك مقاييس لمراحل وأسباب بدليل شلال وأثر وحزمة وكاش.",
      "رتّب إصلاحات بأثر وجهد ومخاطرة ونفّذ أهمها أولًا.",
      "قِس قبل وبعد بنفس سياق واحكم ميدانيًا بصبر وصدق ما لم يتحسن.",
      "ميزانية وبوابة ومراقبة تحرس مكسبًا من تراجع صامت.",
    ],
    takeawaysEn: [
      "A professional audit is scope, authorization, context, and documented baseline before any fix.",
      "Decompose metrics into phases and causes with waterfall, trace, bundle, and cache evidence.",
      "Rank fixes by impact, effort, and risk and implement the most important first.",
      "Measure before/after in the same context, judge in the field patiently, and honestly declare what did not improve.",
      "Budget, gate, and monitoring guard the gain from silent regression.",
    ],
    glossary: [
      {
        term: "تدقيق أداء (Performance audit)",
        definition: {
          ar: "فحص منهجي بقياس وتفكيك ودليل وإصلاحات مرتبة.",
          en: "Methodical examination with measurement, decomposition, evidence, and ranked fixes.",
        },
      },
      {
        term: "أساس قياس (Baseline)",
        definition: {
          ar: "قياس قبل إصلاح بسياق موثق للمقارنة العادلة.",
          en: "Pre-fix measurement in documented context for fair comparison.",
        },
      },
      {
        term: "سلّم تقييم (Rubric)",
        definition: {
          ar: "معايير نقاط معلنة يحكم بها على عمل.",
          en: "Declared point criteria by which work is judged.",
        },
      },
      {
        term: "قالب ممثل (Representative template)",
        definition: {
          ar: "نوع صفحة يمثل فئة صفحات متشابهة في تدقيق.",
          en: "Page type representing a category of similar pages in an audit.",
        },
      },
      {
        term: "حراسة مكسب (Gain guarding)",
        definition: {
          ar: "ميزانية ومراقبة وتنبيه تمنع تراجع إصلاح.",
          en: "Budget, monitoring, and alerting preventing fix regression.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# مشروع ختامي: أساس موثق -> تفكيك بدليل -> إصلاح مرتب\n# -> قياس قبل/بعد بنفس سياق -> ميزانية ومراقبة تحرس مكسبًا",
    quiz: [
      {
        questionAr: "أول خطوة تدقيق أداء مهني؟",
        questionEn: "First step of a professional performance audit?",
        optionsAr: [
          "نطاق وتصريح وسياق قياس وأساس موثق لقوالب ممثلة",
          "حذف صور فورًا",
          "شراء أداة غالية",
          "نسخ فرص Lighthouse تقريرًا",
        ],
        optionsEn: [
          "Scope, authorization, measurement context, and documented baseline for representative templates",
          "Delete images immediately",
          "Buy an expensive tool",
          "Copy Lighthouse opportunities as a report",
        ],
        answer: 0,
        explanationAr: "بلا أساس وسياق لا مقارنة عادلة ولا حكم على إصلاح.",
        explanationEn:
          "Without baseline and context there is no fair comparison or fix judgment.",
      },
      {
        questionAr: "تقرير تدقيق قوي يتميز بـ…",
        questionEn: "A strong audit report features…",
        optionsAr: [
          "درجة أداة واحدة كبيرة",
          "تفكيك مراحل مقاييس وأسباب بدليل شلال وأثر وحزمة",
          "انطباعات بلا أرقام سياق",
          "أرقام مخترعة مقنعة",
        ],
        optionsEn: [
          "One large tool score",
          "Metric phase decomposition and causes with waterfall, trace, and bundle evidence",
          "Impressions without context numbers",
          "Convincing invented numbers",
        ],
        answer: 1,
        explanationAr: "دليل ومنهج يحكمان بسلّم تقييم لا درجة واحدة.",
        explanationEn:
          "Evidence and method are judged by rubric, not one score.",
      },
      {
        questionAr:
          "إصلاح حسّن مخبريًا ولم يتحرك ميداني بعد أسبوع عينة صغيرة. حكم صادق؟",
        questionEn:
          "A fix improved in lab and field has not moved after a week of small sample. Honest verdict?",
        optionsAr: [
          "نجاح نهائي مؤكد",
          "فشل نهائي مؤكد",
          "واعد مخبريًا وغير محسوم ميدانيًا؛ عينة وفترة ومزيج جمهور قبل حكم نهائي",
          "إخفاء نتيجة",
        ],
        optionsEn: [
          "Confirmed final success",
          "Confirmed final failure",
          "Promising in lab, undecided in field; sample, window, and audience mix before final judgment",
          "Hide the result",
        ],
        answer: 2,
        explanationAr: "حكم ميداني صبور بعينة كافية وصدق حدود قياس منهج مهني.",
        explanationEn:
          "Patient field judgment with sufficient sample and honest measurement limits is professional method.",
      },
      {
        questionAr: "بعد إصلاح ناجح ما يحرس مكسبه من تراجع صامت؟",
        questionEn:
          "After a successful fix, what guards its gain from silent regression?",
        optionsAr: [
          "احتفال ونسيان",
          "حذف قياسات",
          "منع أي نشر مستقبلي",
          "ميزانية أداء وبوابة CI ومراقبة RUM وتنبيه تراجع",
        ],
        optionsEn: [
          "Celebration and forgetting",
          "Deleting measurements",
          "Banning all future deploys",
          "Performance budget, CI gate, RUM monitoring, and regression alert",
        ],
        answer: 3,
        explanationAr: "حراسة مستقبلية جزء سلّم تقييم لا إضافة اختيارية.",
        explanationEn:
          "Future guarding is part of the rubric, not an optional extra.",
      },
    ],
  },
];
