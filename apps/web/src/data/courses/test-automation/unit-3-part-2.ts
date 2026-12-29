import type { CourseLesson } from "@/data/course-types";

export const testAutomationUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "performance-security-testing-k6-zap",
    titleAr: "اختبار أداء وأمن: حمل بـk6 وفحص OWASP ZAP بأذونات صريحة",
    titleEn:
      "Performance and security testing: load with k6 and OWASP ZAP scanning with explicit permission",
    summaryAr:
      "حمل واقعي تدريجي بـk6 وعتبات زمن استجابة ومعدل خطأ، أنواع حمل من دخان لذروة ونقع، فحص أمن آلي بـZAP على بيئة مصرحة، وحدود أخلاقية وقانونية صارمة لا تتجاوز إذنًا مكتوبًا.",
    summaryEn:
      "Gradual realistic load with k6 and response-time and error-rate thresholds; load types from smoke to spike and soak; automated security scanning with ZAP on an authorized environment; and strict ethical and legal limits never exceeding written permission.",
    duration: "95 دقيقة",
    source: "https://grafana.com/docs/k6/latest/",
    prerequisitesAr: [
      "API وCI وبوابات جودة من الدروس السابقة.",
      "أساسيات HTTP وزمن استجابة.",
    ],
    prerequisitesEn: [
      "API, CI, and quality gates from previous lessons.",
      "HTTP and response-time basics.",
    ],
    objectivesAr: [
      "كتابة سيناريو حمل k6 بمستخدمين افتراضيين متدرجين.",
      "ضبط عتبات (Thresholds) زمن p95 ومعدل خطأ بوابة.",
      "تمييز حمل دخان وحمل وذروة ونقع وأهداف كل.",
      "فحص أمن أساسي بـOWASP ZAP على بيئة مصرحة فقط.",
      "احترام إذن مكتوب ونطاق فحص وحدود أخلاقية.",
    ],
    objectivesEn: [
      "Write a k6 load scenario with ramping virtual users.",
      "Set p95 latency and error-rate thresholds as a gate.",
      "Distinguish smoke, load, spike, and soak testing and each goal.",
      "Run a baseline OWASP ZAP security scan on an authorized environment only.",
      "Respect written permission, scan scope, and ethical limits.",
    ],
    explanationAr: [
      "اختبار الأداء (Performance Testing) يقيس سلوك نظام تحت حمل: زمن استجابة عند مئات مستخدمين متزامنين، لا مستخدم واحد سريع. ‏k6‏ أداة حمل بسيناريوهات JavaScript ومستخدمين افتراضيين (Virtual Users) يتدرجون صعودًا وهبوطًا كذروة تسوق حقيقية.",
      "متوسط زمن خادع؛ مئوي p95 يعني 95% طلبات أسرع منه و5% أبطأ، وهو تجربة أبطأ مستخدمين حقيقيين. عتبات (Thresholds) p95 ومعدل خطأ بوابة آلية: تجاوزها فشل تشغيل لا ملاحظة تقرير.",
      "أنواع حمل بأهداف: دخان (Smoke) تحقق سريع بحد أدنى، حمل (Load) ذروة متوقعة، إجهاد (Stress) حتى كسر لمعرفة حد، ذروة مفاجئة (Spike) قفزة حملة، ونقع (Soak) ساعات لكشف تسرب ذاكرة. كل نوع سؤال مختلف.",
      "فحص أمن آلي بـOWASP ZAP يزحف تطبيقًا ويجرب هجمات معروفة كحقن وXSS على بيئة اختبار مصرحة كتابيًا بنطاق محدد. فحص نظام لا تملكه أو بلا إذن اعتداء غير مشروع، مهما حسنت النية.",
    ],
    explanationEn: [
      "Performance testing measures system behavior under load: response time at hundreds of concurrent users, not one fast user. k6 is a load tool with JavaScript scenarios and virtual users ramping up and down like a real shopping peak.",
      "Average latency deceives; the p95 percentile means 95% of requests are faster and 5% slower—the experience of real slowest users. p95 and error-rate thresholds are an automated gate: exceeding them fails the run, not a report footnote.",
      "Load types by goal: smoke for quick minimal verification, load for expected peak, stress until breaking to find the limit, spike for a sudden campaign surge, and soak for hours revealing memory leaks. Each type answers a different question.",
      "Automated security scanning with OWASP ZAP crawls an application and tries known attacks like injection and XSS on a test environment authorized in writing with defined scope. Scanning a system you do not own or without permission is unlawful aggression, however good the intent.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حمل دخان صغير بـk6: مستخدمون قليلون وعتبة زمن وخطأ واضحة.",
            "شرح سطرًا سطرًا: (1) نستورد عميل HTTP من k6. (2) نستورد check للتحقق وsleep لإيقاع مستخدم واقعي. (3) سطر فارغ. (4) خيارات سيناريو الحمل كاملة. (5) خمسة مستخدمين افتراضيين متزامنين. (6) مدة تشغيل ثلاثون ثانية لحمل دخان. (7) عتبات بوابة نجاح التشغيل. (8) زمن استجابة p95 أقل من 500 ميلي ثانية. (9) معدل طلبات فاشلة أقل من 1%. (10) إغلاق العتبات. (11) إغلاق الخيارات. (12) سطر فارغ. (13) دالة كل مستخدم افتراضي يكررها طوال المدة. (14) طلب قائمة منتجات من بيئة اختبار مصرحة. (15) تحقق أن حالة الاستجابة 200. (16) انتظار ثانية إيقاع تفكير مستخدم واقعي لا قصف متواصل. (17) إغلاق الدالة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A small k6 smoke load: few users with clear latency and error thresholds.",
            "Line by line: (1) Import the k6 HTTP client. (2) Import check for verification and sleep for realistic user pacing. (3) A blank line. (4) Complete load scenario options. (5) Five concurrent virtual users. (6) Thirty-second duration for a smoke load. (7) Run success gate thresholds. (8) p95 response time under 500 milliseconds. (9) Failed request rate under 1%. (10) Close thresholds. (11) Close options. (12) A blank line. (13) The function each virtual user repeats for the duration. (14) Request the product list from an authorized test environment. (15) Verify response status is 200. (16) One-second think-time pacing, not continuous bombardment. (17) Close the function.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'import http from "k6/http";\nimport { check, sleep } from "k6";\n\nexport const options = {\n  vus: 5,\n  duration: "30s",\n  thresholds: {\n    http_req_duration: ["p(95)<500"],\n    http_req_failed: ["rate<0.01"],\n  },\n};\n\nexport default function () {\n  const res = http.get("https://test.example.com/api/products");\n  check(res, { "status is 200": (r) => r.status === 200 });\n  sleep(1);\n}',
          explanation: {
            ar: "حمل دخان بعتبات p95 وخطأ بوابة آلية.",
            en: "Smoke load with p95 and error thresholds as an automated gate.",
          },
          expectedOutput: "p95=212ms، أخطاء 0% — عتبات ناجحة",
        },
      },
      {
        title: {
          ar: "تدرج ذروة تسوق واقعي",
          en: "Realistic shopping-peak ramping",
        },
        paragraphs: {
          ar: [
            "مراحل تدرج: صعود تدريجي لمئتي مستخدم، ثبات ذروة، هبوط هادئ. قفزة فورية لألف مستخدم تختبر صدمة لا ذروة تسوق، ولكل سؤال سيناريوه. بيانات مستخدمين مصنوعة وحسابات اختبار فقط.",
            "رحلة حمل واقعية بمزيج: تصفح كثير وبحث أقل وشراء قليل بنسب إنتاج تقريبية، لا ضرب نقطة نهاية واحدة بلا معنى.",
          ],
          en: [
            "Ramp stages: gradual rise to two hundred users, peak plateau, gentle decline. An instant jump to a thousand tests shock, not a shopping peak; each question has its scenario. Fabricated user data and test accounts only.",
            "A realistic load journey mix: much browsing, less search, little purchase in approximate production ratios—not hammering one endpoint meaninglessly.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "export const options = {\n  stages: [\n    { duration: \"2m\", target: 50 },   // صعود تدريجي\n    { duration: \"5m\", target: 200 },  // ذروة تسوق\n    { duration: \"2m\", target: 0 },    // هبوط هادئ\n  ],\n  thresholds: { http_req_duration: [\"p(95)<800\"], http_req_failed: [\"rate<0.01\"] },\n};\nconsole.log(\"stages:\", options.stages.map((s) => `${s.duration} -> ${s.target}`).join(\", \"));\nconsole.log(\"thresholds:\", JSON.stringify(options.thresholds));",
          explanation: {
            ar: "تدرج ذروة بمراحل وعتبات بوابة صريحة.",
            en: "Peak ramping in stages with explicit gate thresholds.",
          },
          expectedOutput: "stages: 2m -> 50, 5m -> 200, 2m -> 0\nthresholds: {\"http_req_duration\":[\"p(95)<800\"],\"http_req_failed\":[\"rate<0.01\"]}",
        },
        table: {
          title: {
            ar: "قرار: أي نوع حمل لهذا السؤال؟",
            en: "Decision: which load type for this question?",
          },
          headers: {
            ar: ["السؤال", "النوع", "الشكل"],
            en: ["Question", "Type", "Shape"],
          },
          rows: [
            {
              cellsAr: [
                "هل يعمل أصلًا تحت حد أدنى؟",
                "دخان (Smoke)",
                "مستخدمون قليلون دقائق",
              ],
              cellsEn: [
                "Does it work at minimum at all?",
                "Smoke",
                "Few users, minutes",
              ],
            },
            {
              cellsAr: ["ذروة تسوق متوقعة؟", "حمل (Load)", "تدرج لذروة وثبات"],
              cellsEn: [
                "Expected shopping peak?",
                "Load",
                "Ramp to peak, plateau",
              ],
            },
            {
              cellsAr: [
                "حملة قفزة مفاجئة؟",
                "ذروة (Spike)",
                "قفزة حادة ثم هبوط",
              ],
              cellsEn: [
                "Sudden campaign surge?",
                "Spike",
                "Sharp jump then decline",
              ],
            },
            {
              cellsAr: [
                "تسرب ذاكرة عبر ساعات؟",
                "نقع (Soak)",
                "حمل معتدل طويل",
              ],
              cellsEn: [
                "Memory leak over hours?",
                "Soak",
                "Long moderate load",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قراءة نتائج: عنق زجاجة لا رقم واحد",
          en: "Reading results: bottleneck, not one number",
        },
        paragraphs: {
          ar: [
            "p95 مرتفع مع معالج خادم مشبع عنق حساب، ومع قاعدة بطيئة استعلام بلا فهرس، ومع أخطاء 503 حدود تجمع اتصالات. اربط حملًا بمراقبة خادم وقاعدة أثناء تشغيل، فزمن وحده لا يشخّص سببًا.",
            "قارن بتشغيل أساسي (Baseline) قبل تغيير وبعده بسيناريو نفسه وبيئة نفسها؛ مقارنة بيئات مختلفة وهم تحسن أو تدهور.",
          ],
          en: [
            "High p95 with saturated server CPU is a compute bottleneck; with a slow database, an unindexed query; with 503 errors, connection-pool limits. Pair load with server and database monitoring during the run; latency alone diagnoses no cause.",
            "Compare with a baseline run before and after a change, same scenario and environment; comparing different environments is an illusion of improvement or decay.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "تشغيل ذروة: p95=1240ms، أخطاء 0.2%\nمراقبة مرافقة: معالج 55%، قاعدة: استعلام منتجات 900ms بلا فهرس\nتشخيص: عنق قاعدة لا معالج — فهرس ثم إعادة قياس أساسي",
          explanation: {
            ar: "زمن ومراقبة معًا يشخصان عنق زجاجة حقيقيًا.",
            en: "Latency plus monitoring together diagnose a real bottleneck.",
          },
          expectedOutput: "عنق استعلام بلا فهرس لا قدرة خادم",
        },
      },
      {
        title: {
          ar: "ZAP بأذونات ونطاق صارمين",
          en: "ZAP with strict permission and scope",
        },
        paragraphs: {
          ar: [
            "فحص أساسي ZAP يزحف بيئة اختبار مصرحة ويفحص سلبيًا ونشطًا بحسب إذن، ويبلغ تنبيهات مصنفة: ترويسات أمن مفقودة، كوكيز بلا حماية، حقن محتمل يحتاج تحققًا بشريًا. تنبيه آلي فرضية لا حكم نهائي.",
            "نطاق مكتوب بعناوين وبيئة ووقت وبيانات مصنوعة، وإيقاف فوري عند أثر غير مقصود. لا فحص إنتاج حساس ولا نظام غيرك بلا إذن صريح موثق.",
          ],
          en: [
            "A ZAP baseline scan crawls an authorized test environment, checking passively and actively per permission, reporting classified alerts: missing security headers, unprotected cookies, possible injection needing human verification. An automated alert is a hypothesis, not a final verdict.",
            "Written scope with addresses, environment, time, and fabricated data, stopping immediately on unintended impact. Never scan sensitive production or someone else's system without documented explicit permission.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# بيئة اختبار مصرحة كتابيًا فقط، نطاق محدد بعناوينها\ndocker run --rm -v $(pwd):/zap/wrk ghcr.io/zaproxy/zaproxy:stable \\\n  zap-baseline.py -t https://test.example.com -r zap-report.html",
          explanation: {
            ar: "فحص ZAP أساسي على بيئة مصرحة بتقرير HTML.",
            en: "ZAP baseline scan on an authorized environment with an HTML report.",
          },
          expectedOutput: "تنبيهات مصنفة تحتاج تحققًا وإصلاحًا",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن وقانون: إذن مكتوب قبل أي فحص نشط",
            en: "Security and law: written permission before any active scan",
          },
          body: {
            ar: "فحص نظام لا تملكه أو بلا إذن صريح اعتداء غير مشروع مهما حسنت النية. نطاق وبيئة ووقت موثقة أولًا.",
            en: "Scanning a system you do not own or without explicit permission is unlawful aggression however good the intent. Documented scope, environment, and time first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط زمن وحده",
          en: "Mistake: average latency alone",
        },
        body: {
          ar: "متوسط جميل يخفي أبطأ 5% يعانون؛ p95 ومعدل خطأ بوابة.",
          en: "A pretty average hides the slowest suffering 5%; p95 and error rate as gate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حمل على إنتاج بلا إذن وتخطيط",
          en: "Mistake: load on production without permission and planning",
        },
        body: {
          ar: "إسقاط خدمة حقيقية بمستخدمين حقيقيين؛ بيئة اختبار مصرحة وبيانات مصنوعة.",
          en: "Taking down a real service with real users; authorized test environment, fabricated data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص أمن بلا إذن مكتوب",
          en: "Mistake: security scanning without written permission",
        },
        body: {
          ar: "اعتداء غير مشروع مهما حسنت نية؛ نطاق موثق وبيئة مصرحة أولًا.",
          en: "Unlawful aggression however good the intent; documented scope and authorized environment first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عتبات بوابة ذروة",
          en: "Exercise: peak gate thresholds",
        },
        prompt: {
          ar: "اكتب خيارات k6 لذروة 100 مستخدم بعتبتي p95 أقل 800ms وخطأ أقل 1%.",
          en: "Write k6 options for a 100-user peak with p95 under 800ms and error under 1% thresholds.",
        },
        requirements: {
          ar: ["تدرج صعود وثبات وهبوط.", "عتبتان بوابة صريحتان."],
          en: [
            "Ramp up, plateau, and decline.",
            "Two explicit gate thresholds.",
          ],
        },
        hint: {
          ar: "مراحل stages بثلاث مدد وأهداف.",
          en: "Stages with three durations and targets.",
        },
        solution: {
          language: "javascript",
          code: 'export const options = {\n  stages: [\n    { duration: "1m", target: 100 },\n    { duration: "3m", target: 100 },\n    { duration: "1m", target: 0 },\n  ],\n  thresholds: {\n    http_req_duration: ["p(95)<800"],\n    http_req_failed: ["rate<0.01"],\n  },\n};',
          explanation: {
            ar: "ذروة متدرجة بعتبات زمن وخطأ بوابة.",
            en: "Ramped peak with latency and error gate thresholds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة فحص ZAP مصرحة",
          en: "Exercise: authorized ZAP scan plan",
        },
        prompt: {
          ar: "اكتب خطة فحص: إذن ونطاق وبيئة وبيانات ووقت وإيقاف طارئ ومعالجة تنبيهات.",
          en: "Write a scan plan: permission, scope, environment, data, time, emergency stop, and alert handling.",
        },
        requirements: {
          ar: ["إذن مكتوب ونطاق عناوين محدد.", "تحقق بشري من تنبيهات آلية."],
          en: [
            "Written permission and defined address scope.",
            "Human verification of automated alerts.",
          ],
        },
        hint: {
          ar: "بيئة اختبار مصنوعة البيانات فقط.",
          en: "Test environment with fabricated data only.",
        },
        solution: {
          language: "markdown",
          code: "- إذن: مكتوب من مالك نظام، نطاق test.example.com فقط\n- بيئة: اختبار ببيانات مصنوعة، نافذة وقت معلنة\n- إيقاف فوري عند أثر غير مقصود وإبلاغ مالك\n- تنبيهات: تصنيف وتحقق بشري وإصلاح وإعادة فحص",
          explanation: {
            ar: "فحص أمن مسؤول موثق قبل تشغيل أداة.",
            en: "Responsible documented security scan before running a tool.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حمل متدرج واقعي بمستخدمين افتراضيين وإيقاع تفكير.",
      "p95 ومعدل خطأ عتبتا بوابة لا متوسط خادع.",
      "نوع حمل لكل سؤال: دخان وحمل وذروة ونقع.",
      "ZAP بإذن مكتوب ونطاق صارم وبيئة مصرحة فقط.",
    ],
    takeawaysEn: [
      "Gradual realistic load with virtual users and think-time pacing.",
      "p95 and error rate are gate thresholds, not a deceptive average.",
      "A load type per question: smoke, load, spike, soak.",
      "ZAP only with written permission, strict scope, authorized environment.",
    ],
    glossary: [
      {
        term: "Virtual User",
        termAr: "المستخدم الافتراضي",
        definition: {
          ar: "منفذ سيناريو حمل متزامن يحاكي مستخدمًا بإيقاع تفكير.",
          en: "A concurrent load-scenario executor simulating a user with think-time pacing.",
        },
      },
      {
        term: "p95 Latency",
        termAr: "زمن المئوي 95",
        definition: {
          ar: "زمن 95% طلبات أسرع منه و5% أبطأ، تجربة أبطأ مستخدمين.",
          en: "Latency 95% of requests beat and 5% exceed—the slowest users' experience.",
        },
      },
      {
        term: "Threshold",
        termAr: "العتبة",
        definition: {
          ar: "شرط نجاح تشغيل آلي كزمن أو خطأ تجاوزه فشل.",
          en: "An automated run-success condition like latency or error whose breach fails.",
        },
      },
      {
        term: "OWASP ZAP",
        termAr: "أداة فحص أمن ZAP",
        definition: {
          ar: "ماسح أمن ويب مفتوح يزحف ويجرب هجمات معروفة بإذن.",
          en: "An open web security scanner crawling and trying known attacks with permission.",
        },
      },
    ],
    code: 'export const options = {\n  stages: [\n    { duration: "2m", target: 50 },   // صعود تدريجي\n    { duration: "5m", target: 200 },  // ذروة تسوق\n    { duration: "2m", target: 0 },    // هبوط هادئ\n  ],\n  thresholds: { http_req_duration: ["p(95)<800"], http_req_failed: ["rate<0.01"] },\n};',
    quiz: [
      {
        questionAr: "متوسط زمن 200ms وp95 يساوي 3 ثوانٍ. الحكم؟",
        questionEn: "Average latency 200ms and p95 equals 3 seconds. Verdict?",
        optionsAr: [
          "أداء ممتاز بمتوسط جميل",
          "p95 رقم لا يهم مستخدمًا",
          "أبطأ 5% يعانون بشدة؛ متوسط يخفي ذيلًا مؤلمًا",
          "زد مستخدمين حتى يتحسن متوسط",
        ],
        optionsEn: [
          "Excellent performance by pretty average",
          "p95 matters to no user",
          "The slowest 5% suffer badly; the average hides a painful tail",
          "Add users until the average improves",
        ],
        answer: 2,
        explanationAr: "ذيل زمن تجربة مستخدمين حقيقيين.",
        explanationEn: "The latency tail is real users' experience.",
      },
      {
        questionAr: "سؤال تسرب ذاكرة عبر ساعات تشغيل. نوع حمل؟",
        questionEn: "A memory-leak-over-hours question. Load type?",
        optionsAr: [
          "دخان خمسة مستخدمين ثلاثين ثانية",
          "ذروة قفزة دقيقة واحدة",
          "فحص ZAP أمني",
          "نقع بحمل معتدل طويل ومراقبة ذاكرة",
        ],
        optionsEn: [
          "Smoke, five users, thirty seconds",
          "One-minute spike surge",
          "A ZAP security scan",
          "Soak with long moderate load and memory monitoring",
        ],
        answer: 3,
        explanationAr: "مدة طويلة تكشف تسربًا تراكميًا.",
        explanationEn: "Long duration reveals cumulative leaks.",
      },
      {
        questionAr: "فحص ZAP نشط على موقع منافس لتعلم أمنه. الحكم؟",
        questionEn:
          "Active ZAP scanning a competitor's site to learn its security. Verdict?",
        optionsAr: [
          "ممنوع بلا إذن مكتوب؛ اعتداء غير مشروع مهما حسنت نية",
          "مقبول إن كان فحصًا أساسيًا فقط",
          "مقبول ليلًا بلا إزعاج ظاهر",
          "مطلوب مهنيًا لكل مختبر",
        ],
        optionsEn: [
          "Forbidden without written permission; unlawful aggression however good the intent",
          "Acceptable if merely a baseline scan",
          "Acceptable at night with no visible disturbance",
          "Professionally required of every tester",
        ],
        answer: 0,
        explanationAr: "إذن ونطاق شرطان قبل أي أداة.",
        explanationEn: "Permission and scope precede any tool.",
      },
      {
        questionAr: "p95 مرتفع ومعالج منخفض واستعلام قاعدة 900ms. عنق مرجح؟",
        questionEn:
          "High p95, low CPU, and a 900ms database query. Likely bottleneck?",
        optionsAr: [
          "معالج خادم يحتاج ترقية فورًا",
          "قاعدة بيانات واستعلام يحتاج فهرسًا أو إعادة صياغة",
          "متصفح مستخدم بطيء حتمًا",
          "شبكة عالمية لا حل لها",
        ],
        optionsEn: [
          "Server CPU needing immediate upgrade",
          "Database and a query needing an index or rewrite",
          "Certainly a slow user browser",
          "Global network with no solution",
        ],
        answer: 1,
        explanationAr: "مراقبة مرافقة تشخص سبب زمن.",
        explanationEn: "Accompanying monitoring diagnoses latency's cause.",
      },
    ],
  },
  {
    slug: "bdd-atdd-strategy-metrics-career",
    titleAr:
      "التطوير الموجه بالسلوك (BDD) واستراتيجية اختبار ومقاييس ومهنة جودة",
    titleEn:
      "Behavior-driven development (BDD), test strategy, metrics, and a quality career",
    summaryAr:
      "مواصفات حية بلغة عمل مشتركة Given-When-Then بأدوات Cucumber وPlaywright، استراتيجية اختبار منتج بمخاطر وأولويات، مقاييس جودة لا تخدع، وخارطة مهنة مهندس أتمتة بمعرض أعمال.",
    summaryEn:
      "Living specifications in shared business language, Given-When-Then with Cucumber and Playwright; a risk-based product test strategy; quality metrics that do not deceive; and an automation-engineer career roadmap with a portfolio.",
    duration: "90 دقيقة",
    source: "https://cucumber.io/docs/bdd/",
    prerequisitesAr: [
      "مجموعة كاملة وCI وتقارير من الدروس السابقة.",
      "متطلبات منتج ومعايير قبول أساسية.",
    ],
    prerequisitesEn: [
      "A complete suite, CI, and reports from previous lessons.",
      "Product requirements and acceptance criteria basics.",
    ],
    objectivesAr: [
      "كتابة سيناريو Given-When-Then بلغة عمل لا تنفيذ.",
      "ربط خطوات Cucumber بتنفيذ Playwright دون هشاشة.",
      "بناء استراتيجية اختبار بمخاطر وأولويات وطبقات.",
      "اختيار مقاييس جودة متوازنة لا لعبة رقم واحد.",
      "رسم خارطة مهنة ومعرض أعمال مهندس أتمتة.",
    ],
    objectivesEn: [
      "Write a Given-When-Then scenario in business language, not implementation.",
      "Bind Cucumber steps to Playwright execution without brittleness.",
      "Build a risk-based test strategy with priorities and layers.",
      "Choose balanced quality metrics, not a single-number game.",
      "Draw an automation-engineer career roadmap and portfolio.",
    ],
    explanationAr: [
      "التطوير الموجه بالسلوك (Behavior-Driven Development، اختصارًا BDD) ممارسة تعاون قبل كود: منتج ومطور ومختبر يتفقون أمثلة سلوك بلغة عمل مشتركة، فتصبح مواصفات حية (Living Specifications) تنفّذ اختبارات وتوثق منتجًا بلا انحراف وثائق ميتة.",
      "سيناريو Given-When-Then: سياق ابتدائي وفعل ونتيجة متوقعة بلغة مستخدم: «عميل لديه كوبون صالح، عند تطبيق الكوبون، ينقص الإجمالي 10%». تفاصيل نقر ومحددات في تنفيذ خطوات، لا في سيناريو يقرأه صاحب عمل.",
      "استراتيجية اختبار منتج توزع جهدًا بمخاطر: ما أخطر فشل؟ أين يتغير كثيرًا؟ ما طبقة كل خطر؟ وثيقة حية قصيرة تراجع مع منتج، لا قالب شركة منسوخ لا يقرأه أحد.",
      "مقاييس جودة متوازنة: أعطال هاربة، زمن إشارة، تقلّب، تغطية فروع وطفرات وحدات حرجة، ووقت إصلاح فشل. رقم واحد مكافأ يلاعَب؛ لوحة متوازنة تقود قرارات تحسين حقيقية ومهنة مهندس أتمتة تبنى عليها.",
    ],
    explanationEn: [
      "Behavior-driven development (BDD) is a collaboration practice before code: product, developer, and tester agree behavior examples in shared business language, becoming living specifications that execute as tests and document the product without dead-document drift.",
      "A Given-When-Then scenario: initial context, action, and expected outcome in user language: 'a customer has a valid coupon, when applying it, the total drops 10%'. Click and locator details live in step implementation, not in a scenario a business owner reads.",
      "A product test strategy distributes effort by risk: what failure is most dangerous? Where does change happen most? Which layer owns each risk? A short living document reviewed with the product, not a copied company template nobody reads.",
      "Balanced quality metrics: escaped defects, signal time, flakiness, branch coverage and critical-module mutation, and failure-fix time. One rewarded number gets gamed; a balanced dashboard drives real improvement decisions and an automation-engineer career built on them.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "سيناريو كوبون بلغة عمل؛ يقرأه صاحب منتج وينفّذ اختبارًا.",
            "شرح سطرًا سطرًا: (1) ميزة خصومات كوبون عنوان قدرة عمل. (2) سطر فارغ. (3) سيناريو واحد بسلوك محدد ونتيجة واضحة. (4) سياق ابتدائي: سلة عميل بإجمالي معلوم 600. (5) سياق إضافي: كوبون صالح بخصم عشرة بالمئة. (6) فعل العميل بلغة عمل: تطبيق كوبون بلا نقر أو محدد. (7) نتيجة متوقعة رقمية دقيقة: إجمالي 540.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "A coupon scenario in business language; a product owner reads it and it executes as a test.",
            "Line by line: (1) Feature: coupon discounts, a business capability title. (2) A blank line. (3) One scenario with specific behavior and clear outcome. (4) Initial context: a customer cart totaling a known 600. (5) Additional context: a valid 10% coupon. (6) Customer action in business language: applying a coupon, no click or locator. (7) Precise numeric expected outcome: total 540.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "gherkin",
          snippet:
            "Feature: خصومات الكوبون\n\n  Scenario: كوبون صالح ينقص الإجمالي\n    Given عميل لديه سلة بإجمالي 600\n    And لديه كوبون صالح بخصم 10%\n    When يطبق العميل الكوبون\n    Then يصبح إجمالي السلة 540",
          explanation: {
            ar: "مواصفة حية بلغة عمل تنفّذ اختبارًا آليًا.",
            en: "A living specification in business language executing as an automated test.",
          },
          expectedOutput: "سيناريو مقروء عملًا ومنفذ اختبارًا",
        },
      },
      {
        title: {
          ar: "ربط خطوات بتنفيذ Playwright متين",
          en: "Binding steps to robust Playwright execution",
        },
        paragraphs: {
          ar: [
            "تعريفات خطوات تترجم لغة عمل لأفعال Playwright بمحددات دور وبيانات مصنوعة عبر API إعداد. خطوة واحدة قابلة لإعادة استخدام بوسائط، لا نسخ سيناريو لكل قيمة؛ جداول أمثلة (Examples) تغطي حالات بسيناريو قالب واحد.",
            "BDD بلا تعاون عمل طبقة ترجمة زائدة؛ إن لم يقرأ صاحب منتج سيناريوهات، اكتب اختبارات Playwright مباشرة بأسماء سلوكية ووفّر طبقة.",
          ],
          en: [
            "Step definitions translate business language to Playwright actions with role locators and API-fabricated setup data. One reusable parameterized step, not scenario copies per value; Examples tables cover cases in one outline scenario.",
            "BDD without business collaboration is a redundant translation layer; if no product owner reads scenarios, write direct Playwright tests with behavioral names and save the layer.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            'import { Given, When, Then } from "@cucumber/cucumber";\nimport { expect } from "@playwright/test";\n\nWhen("يطبق العميل الكوبون", async function () {\n  await this.page.getByLabel("رمز الكوبون").fill("SANAD10");\n  await this.page.getByRole("button", { name: "تطبيق" }).click();\n});\n\nThen("يصبح إجمالي السلة {int}", async function (total: number) {\n  await expect(this.page.getByText(`الإجمالي: ${total}`)).toBeVisible();\n});',
          explanation: {
            ar: "خطوات عمل مترجمة لأفعال Playwright بمحددات ميسّرة.",
            en: "Business steps translated to Playwright actions with accessible locators.",
          },
          expectedOutput: "سيناريو عمل منفذ بمتصفح حقيقي",
        },
        table: {
          title: {
            ar: "قرار: BDD أم اختبار مباشر؟",
            en: "Decision: BDD or direct test?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Situation", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قواعد عمل معقدة متفق عليها",
                "BDD سيناريوهات حية",
                "لغة مشتركة ومواصفة منفذة",
              ],
              cellsEn: [
                "Complex agreed business rules",
                "BDD living scenarios",
                "Shared language, executable specification",
              ],
            },
            {
              cellsAr: [
                "رحلة تقنية بلا قارئ عمل",
                "Playwright مباشر",
                "لا طبقة ترجمة زائدة",
              ],
              cellsEn: [
                "Technical journey, no business reader",
                "Direct Playwright",
                "No redundant translation layer",
              ],
            },
            {
              cellsAr: [
                "حساب نقي حدودي",
                "وحدة وجدول حالات",
                "سرعة ودقة بلا متصفح",
              ],
              cellsEn: [
                "Pure boundary calculation",
                "Unit and case table",
                "Speed and precision, no browser",
              ],
            },
            {
              cellsAr: [
                "عقد API شكل وحالة",
                "اختبار عقد ومخطط",
                "شكل يبني عليه عملاء",
              ],
              cellsEn: [
                "API contract shape and status",
                "Contract and schema test",
                "Shape clients build on",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استراتيجية مخاطر لمنتج كامل",
          en: "Risk-based strategy for a whole product",
        },
        paragraphs: {
          ar: [
            "خريطة مخاطر متجر: دفع خاطئ كارثي، خصم متغير كثير، بحث بطيء مزعج، صفحة تعريف ثابتة. جهد يتبع خطرًا وتغيرًا: طفرات وبوابات دفع، حدود خصم، حمل بحث، وفحص يدوي تعريف.",
            "استراتيجية صفحة حية تراجع ربعيًا مع أعطال هاربة جديدة؛ كل هروب يعدّل خريطة مخاطر وطبقة حارسة.",
          ],
          en: [
            "A store risk map: wrong payment catastrophic, discounts change often, slow search annoying, about page static. Effort follows risk and change: mutation and gates for payment, boundaries for discounts, load for search, manual check for about.",
            "A one-page living strategy reviewed quarterly with new escaped defects; each escape adjusts the risk map and its guarding layer.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "# استراتيجية اختبار متجر سند\n| خطر | طبقة حارسة | مقياس |\n| دفع خاطئ | وحدة+تكامل+E2E+طفرات | هروب صفر |\n| خصم متغير | حدود+خصائص | تغطية فروع |\n| بحث بطيء | حمل k6 | p95 < 800ms |\n| صفحة ثابتة | يدوي عند تغيير | لا أتمتة |",
          explanation: {
            ar: "خريطة مخاطر بطبقة ومقياس لكل خطر.",
            en: "Risk map with a layer and metric per risk.",
          },
          expectedOutput: "جهد موزع بخطر لا بعادة",
        },
      },
      {
        title: {
          ar: "مهنة ومعرض أعمال مهندس أتمتة",
          en: "Automation-engineer career and portfolio",
        },
        paragraphs: {
          ar: [
            "معرض أعمال بمشروع مجموعة كاملة: هرم متوازن وCI وتقارير ومقاييس واستراتيجية مكتوبة، على تطبيق تجريبي مفتوح. صاحب عمل يرى حكمًا هندسيًا لا عدد اختبارات منسوخة من دروس.",
            "مهارات تنمو: برمجة عميقة بلغة، API وقواعد، CI وسحابة، أمن وأداء أساسيان، وتواصل مخاطر بلغة عمل. مهندس أتمتة مهندس برمجيات تخصصه جودة، لا مسجل نقرات.",
          ],
          en: [
            "A portfolio with a complete suite project: balanced pyramid, CI, reports, metrics, and a written strategy on an open demo application. An employer sees engineering judgment, not a count of tests copied from lessons.",
            "Growing skills: deep programming in one language, API and databases, CI and cloud, basic security and performance, and communicating risk in business language. An automation engineer is a software engineer specializing in quality, not a click recorder.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "معرض أعمال مهندس أتمتة:\n- مجموعة هرم متوازن على تطبيق تجريبي مفتوح\n- CI بتجزئة وبوابات وتقارير وتتبّع فشل\n- استراتيجية مخاطر ومقاييس لوحة أسبوعية\n- مقال تشخيص تقلّب جذري بأدلة قبل وبعد",
          explanation: {
            ar: "معرض يثبت حكمًا هندسيًا لا حفظ أدوات.",
            en: "A portfolio proving engineering judgment, not tool memorization.",
          },
          expectedOutput: "ملف مهني قابل لعرض وتقييم",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: BDD تعاون قبل أن يكون أداة",
            en: "Note: BDD is collaboration before it is a tool",
          },
          body: {
            ar: "سيناريوهات يكتبها مختبر وحده ولا يقرأها عمل طبقة زائدة. قيمة BDD أمثلة متفق عليها قبل كود.",
            en: "Scenarios written by a tester alone that business never reads are a redundant layer. BDD's value is examples agreed before code.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سيناريو بلغة تنفيذ",
          en: "Mistake: scenario in implementation language",
        },
        body: {
          ar: "نقر زر بكلاس في سيناريو عمل يفقده قارئه؛ لغة مستخدم ونتيجة.",
          en: "Clicking a class-named button in a business scenario loses its reader; user language and outcome.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: BDD بلا تعاون عمل",
          en: "Mistake: BDD without business collaboration",
        },
        body: {
          ar: "طبقة ترجمة زائدة صيانة بلا قيمة؛ اختبار مباشر أسمى.",
          en: "A redundant translation layer maintained without value; direct tests are better.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس واحد مكافأ",
          en: "Mistake: one rewarded metric",
        },
        body: {
          ar: "تغطية وحدها تلاعَب باختبارات حضور؛ لوحة متوازنة بمخاطر.",
          en: "Coverage alone is gamed by attendance tests; a balanced risk dashboard.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سيناريو رفض كوبون منتهٍ",
          en: "Exercise: expired coupon rejection scenario",
        },
        prompt: {
          ar: "اكتب سيناريو Given-When-Then لكوبون منتهٍ يرفض برسالة واضحة وإجمالي ثابت.",
          en: "Write a Given-When-Then scenario for an expired coupon rejected with a clear message and unchanged total.",
        },
        requirements: {
          ar: ["لغة عمل بلا محددات.", "نتيجة رسالة وإجمالي معًا."],
          en: [
            "Business language without locators.",
            "Message and total outcome together.",
          ],
        },
        hint: {
          ar: "سياق كوبون منتهٍ وفعل تطبيق ونتيجتان.",
          en: "Expired-coupon context, apply action, two outcomes.",
        },
        solution: {
          language: "gherkin",
          code: 'Scenario: كوبون منتهٍ يُرفض بوضوح\n  Given عميل لديه سلة بإجمالي 600 وكوبون منتهٍ\n  When يطبق العميل الكوبون\n  Then يرى رسالة "انتهت صلاحية الكوبون"\n  And يبقى إجمالي السلة 600',
          explanation: {
            ar: "مسار رفض عمل كامل بلغة مستخدم.",
            en: "Complete business rejection path in user language.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة مخاطر تطبيقك",
          en: "Exercise: your application's risk map",
        },
        prompt: {
          ar: "ارسم خمسة مخاطر منتج بطبقة حارسة ومقياس لكل خطر، مرتبة بخطورة وتغير.",
          en: "Draw five product risks with a guarding layer and metric each, ordered by severity and change.",
        },
        requirements: {
          ar: [
            "خطر كارثي واحد على الأقل بطبقات متعددة.",
            "خطر ثابت بلا أتمتة مبررة.",
          ],
          en: [
            "At least one catastrophic risk with multiple layers.",
            "A static risk with justified no automation.",
          ],
        },
        hint: {
          ar: "جهد يتبع خطرًا وتغيرًا لا عادة.",
          en: "Effort follows risk and change, not habit.",
        },
        solution: {
          language: "markdown",
          code: "| خطر | طبقة | مقياس |\n| دفع مكرر | تكامل+E2E+طفرات | هروب صفر |\n| بحث بطيء | حمل k6 | p95 |\n| نص تعريفي ثابت | يدوي | لا أتمتة |",
          explanation: {
            ar: "خريطة مخاطر تقود جهدًا ومقاييس.",
            en: "A risk map driving effort and metrics.",
          },
        },
      },
    ],
    takeawaysAr: [
      "BDD تعاون أمثلة عمل قبل كود ومواصفة حية منفذة.",
      "سيناريو بلغة مستخدم وتنفيذ خطوات بمحددات متينة.",
      "استراتيجية جهد بمخاطر وتغير وطبقة لكل خطر.",
      "مقاييس متوازنة ومعرض حكم هندسي لمهنة جودة.",
    ],
    takeawaysEn: [
      "BDD is business-example collaboration before code and a living executable specification.",
      "Scenario in user language; step implementation with robust locators.",
      "Strategy effort by risk and change, a layer per risk.",
      "Balanced metrics and an engineering-judgment portfolio for a quality career.",
    ],
    glossary: [
      {
        term: "BDD",
        termAr: "التطوير الموجه بالسلوك",
        definition: {
          ar: "تعاون أمثلة سلوك بلغة عمل مشتركة قبل كود ومواصفة حية.",
          en: "Collaborating on behavior examples in shared business language before code, as a living specification.",
        },
      },
      {
        term: "Given-When-Then",
        termAr: "سياق وفعل ونتيجة",
        definition: {
          ar: "بنية سيناريو: حالة ابتدائية وفعل مستخدم ونتيجة متوقعة.",
          en: "Scenario structure: initial context, user action, expected outcome.",
        },
      },
      {
        term: "Living Specification",
        termAr: "المواصفة الحية",
        definition: {
          ar: "وثيقة سلوك تنفّذ اختبارات فلا تنحرف عن منتج فعلي.",
          en: "A behavior document executing as tests, never drifting from the actual product.",
        },
      },
      {
        term: "Risk-Based Testing",
        termAr: "الاختبار بالمخاطر",
        definition: {
          ar: "توزيع جهد اختبار بحسب خطورة فشل واحتمال تغير.",
          en: "Distributing test effort by failure severity and change likelihood.",
        },
      },
    ],
    code: 'import { Given, When, Then } from "@cucumber/cucumber";\nimport { expect } from "@playwright/test";\n\nWhen("يطبق العميل الكوبون", async function () {\n  await this.page.getByLabel("رمز الكوبون").fill("SANAD10");\n  await this.page.getByRole("button", { name: "تطبيق" }).click();\n});\n\nThen("يصبح إجمالي السلة {int}", async function (total: number) {\n  await expect(this.page.getByText(`الإجمالي: ${total}`)).toBeVisible();\n});',
    quiz: [
      {
        questionAr: "سيناريو يقول «انقر .btn-primary ثم انتظر ثانيتين». النقد؟",
        questionEn:
          "A scenario says 'click .btn-primary then wait two seconds'. Critique?",
        optionsAr: [
          "سيناريو مثالي دقيق تقنيًا",
          "يحتاج محددات CSS أطول",
          "ينقصه نوم أطول فقط",
          "لغة تنفيذ هشة لا لغة عمل؛ فعل مستخدم ونتيجة متوقعة",
        ],
        optionsEn: [
          "A technically precise ideal scenario",
          "It needs longer CSS locators",
          "It only lacks longer sleep",
          "Brittle implementation language, not business; user action and expected outcome",
        ],
        answer: 3,
        explanationAr: "قارئ عمل وسلوك لا تنفيذ داخلي.",
        explanationEn:
          "A business reader and behavior, not internal implementation.",
      },
      {
        questionAr: "لا صاحب منتج يقرأ سيناريوهات BDD أبدًا. القرار؟",
        questionEn: "No product owner ever reads the BDD scenarios. Decision?",
        optionsAr: [
          "اختبارات Playwright مباشرة بأسماء سلوكية بلا طبقة زائدة",
          "سيناريوهات أكثر لإقناع غائب",
          "ترجمة كل وحدة لسيناريو قسرًا",
          "حذف اختبارات سلوك كلها",
        ],
        optionsEn: [
          "Direct Playwright tests with behavioral names, no redundant layer",
          "More scenarios to convince an absentee",
          "Force-translate every unit test to a scenario",
          "Delete all behavior tests",
        ],
        answer: 0,
        explanationAr: "قيمة BDD تعاون فعلي لا أداة بذاتها.",
        explanationEn:
          "BDD's value is actual collaboration, not the tool itself.",
      },
      {
        questionAr: "جهد اختبار دفع كارثي وصفحة تعريف ثابتة. توزيع سليم؟",
        questionEn:
          "Test effort for catastrophic payment and a static about page. Sound distribution?",
        optionsAr: [
          "جهد متساوٍ لكل صفحة عدالةً",
          "طبقات وطفرات وبوابات دفع، ويدوي تعريف عند تغيير",
          "أتمتة تعريف نهاية-لنهاية أولًا",
          "لا اختبار دفع لصعوبته",
        ],
        optionsEn: [
          "Equal effort per page for fairness",
          "Layers, mutation, and gates for payment; manual about check on change",
          "Automate about end-to-end first",
          "No payment testing due to difficulty",
        ],
        answer: 1,
        explanationAr: "جهد يتبع خطرًا وتغيرًا.",
        explanationEn: "Effort follows risk and change.",
      },
      {
        questionAr: "لوحة جودة بمقياس تغطية وحده مكافأ. الخطر؟",
        questionEn: "A quality dashboard rewarding coverage alone. Danger?",
        optionsAr: [
          "تغطية ترتفع فتتحسن جودة حتمًا",
          "مقاييس أخرى تفسد بساطة",
          "اختبارات حضور تلاعب الرقم بلا كشف أعطال",
          "فريق ينسى كتابة كود منتج",
        ],
        optionsEn: [
          "Coverage rises so quality certainly improves",
          "Other metrics spoil simplicity",
          "Attendance tests game the number without revealing defects",
          "The team forgets writing product code",
        ],
        answer: 2,
        explanationAr: "ما يكافأ وحده يلاعَب وحده.",
        explanationEn: "What alone is rewarded alone gets gamed.",
      },
    ],
  },
  {
    slug: "test-automation-capstone-production-suite",
    titleAr:
      "المشروع الختامي (Capstone): مجموعة أتمتة إنتاجية لمتجر سند بروبرك 100 نقطة",
    titleEn:
      "Capstone: a production test-automation suite for the Sanad store with a 100-point rubric",
    summaryAr:
      "تتويج الكورس مجموعة كاملة: هرم متوازن وحدة ومكون وتكامل ورحلات، بيانات مصنوعة وعزل وتقلّب مضبوط، CI مجزأ ببوابات وتقارير، أداء وأمن مصرح، واستراتيجية ومقاييس وروبرك 100 وشهادة.",
    summaryEn:
      "Course culmination in a complete suite: balanced pyramid of unit, component, integration, and journeys; fabricated data, isolation, and controlled flakiness; sharded CI with gates and reports; authorized performance and security; strategy, metrics, a 100-point rubric, and a certificate.",
    duration: "150 دقيقة",
    source: "https://playwright.dev/docs/best-practices",
    prerequisitesAr: [
      "كل وحدات الكورس الثلاث واجتياز بواباتها بحد 60% فأكثر.",
      "مشروع متجر أو تطبيق تجريبي مفتوح ببيانات مصنوعة.",
    ],
    prerequisitesEn: [
      "All three course units and passing their gates at 60% or more.",
      "A store project or open demo application with fabricated data.",
    ],
    objectivesAr: [
      "بناء هرم متوازن وحدة ومكون وتكامل ورحلات حرجة.",
      "بيانات مصنوعة وعزل متوازٍ وتقلّب مبلغ مضبوط.",
      "CI مجزأ ببوابات جودة وتقارير وآثار فشل.",
      "حمل k6 وفحص ZAP مصرح بعتبات ونطاق موثق.",
      "استراتيجية مخاطر ومقاييس وروبرك تقييم ذاتي 100.",
    ],
    objectivesEn: [
      "Build a balanced pyramid: unit, component, integration, critical journeys.",
      "Fabricated data, parallel isolation, and reported controlled flakiness.",
      "Sharded CI with quality gates, reports, and failure artifacts.",
      "k6 load and authorized ZAP scan with thresholds and documented scope.",
      "Risk strategy, metrics, and a 100-point self-assessment rubric.",
    ],
    explanationAr: [
      "مشروعك مجموعة أتمتة إنتاجية لمتجر سند أو تطبيق تجريبي مكافئ: منطق مال وحدةً بحدود وخصائص وطفرات، مكونات بسلوك مستخدم، تكامل API وقاعدة معزولة، ورحلات شراء حرجة قليلة بمتصفحات وجوال. هرم متوازن لا عدد اختبارات متضخم.",
      "بيانات مصنوعة بمصانع وFaker ببذرة، بذرة أساسية للقراءة وخاصة معزولة لكل عامل، وحالة مصادقة محفوظة سرية خارج مستودع. تقلّب مبلغ بالاسم وعزل مؤقت بمالك وانتهاء إن وجد، لا إعادة صامتة.",
      "CI طبقات رخيصة أولًا ثم رحلات مجزأة، بوابات تغطية فروع وطفرات مال وتقلّب، تقارير HTML وJUnit وآثار تتبّع فشل، وحماية فرع بفحوص مطلوبة. إشارة دمج تحت عشر دقائق هدف موثق بمقاييس.",
      "أداء k6 بذروة متدرجة وعتبات p95 وخطأ، وفحص ZAP أساسي على بيئة مصرحة كتابيًا بنطاق وبيانات مصنوعة، ولقطات وaxe لصفحات حرجة. استراتيجية مخاطر صفحة ومقاييس لوحة وروبرك ذاتي بأدلة لكل معيار.",
    ],
    explanationEn: [
      "Your project is a production automation suite for the Sanad store or an equivalent demo app: money logic as unit tests with boundaries, properties, and mutation; components by user behavior; API and isolated-database integration; and few critical purchase journeys across browsers and mobile. A balanced pyramid, not an inflated test count.",
      "Fabricated data via factories and seeded Faker, a read-only baseline seed and private isolated data per worker, and saved auth state kept secret outside the repository. Flakiness reported by name and quarantine with owner and expiry if any—never silent reruns.",
      "CI with cheap layers first, then sharded journeys; branch-coverage, money-mutation, and flakiness gates; HTML and JUnit reports with failure-trace artifacts; and branch protection with required checks. A merge signal under ten minutes is a documented metric-backed target.",
      "k6 performance with a ramped peak and p95 and error thresholds, a ZAP baseline scan on a written-authorized environment with scope and fabricated data, and snapshots plus axe for critical pages. A one-page risk strategy, dashboard metrics, and a self-rubric with evidence per criterion.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ابدأ بهيكل مجموعة وهرم معلن قبل كتابة اختبارات كثيرة؛ خطة صغيرة أول نجاح.",
            "شرح سطرًا سطرًا: (1) مجلد اختبارات رئيسي للمشروع الختامي. (2) وحدة لمنطق مال وحدود وخصائص بـVitest قاعدة هرم. (3) مكونات بسلوك مستخدم Testing Library. (4) تكامل API وقاعدة معزولة طبقة وسطى. (5) رحلات نهاية-لنهاية حرجة قليلة Playwright قمة هرم. (6) أداء k6 بعتبات زمن وخطأ بوابة. (7) تجهيزات ومصانع بيانات مصنوعة مشتركة. (8) تعليق هرم مستهدف بنسب إرشادية متوازنة.",
            "جرّب بنفسك: غيّر قيمة واحدة فقط في المثال ثم أعد التشغيل ولاحظ كيف تتغير النتيجة؛ هذه التجربة الصغيرة تثبّت الفكرة قبل التفاصيل المتقدمة.",
          ],
          en: [
            "Start with a suite structure and declared pyramid before writing many tests; a small plan is the first success.",
            "Line by line: (1) Main tests folder for the capstone project. (2) Unit for money logic, boundaries, and properties with Vitest—pyramid base. (3) Components by user behavior with Testing Library. (4) API and isolated-database integration—the middle layer. (5) Few critical end-to-end journeys with Playwright—pyramid top. (6) k6 performance with latency and error gate thresholds. (7) Shared fixtures and fabricated-data factories. (8) Comment declaring the target pyramid with balanced guiding ratios.",
            "Try it yourself: change exactly one value, run again, and watch the result change; this small experiment fixes the idea before the advanced details.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "tests/\n  unit/        # مال وحدود وخصائص (Vitest)\n  component/   # سلوك مستخدم (Testing Library)\n  integration/ # API وقاعدة معزولة\n  e2e/         # رحلات حرجة قليلة (Playwright)\n  performance/ # k6 بعتبات\n  fixtures/    # مصانع وبيانات مصنوعة\n# هرم مستهدف: 70% وحدة، 20% تكامل ومكون، 10% رحلات",
          explanation: {
            ar: "هيكل مجموعة بهرم معلن قبل توسع اختبارات.",
            en: "Suite structure with a declared pyramid before test expansion.",
          },
          expectedOutput: "هيكل هرم متوازن جاهز لبناء مشروع",
        },
      },
      {
        title: {
          ar: "هرم وبيانات وعزل بلا تقلّب صامت",
          en: "Pyramid, data, and isolation without silent flakiness",
        },
        paragraphs: {
          ar: [
            "وحدة مال بحدود وجداول وخصائص وطفرات وحدات حرجة، مكونات دور وتسمية، تكامل عقود ومخططات وقاعدة حاوية، ورحلات شراء ودفع وبحث على محركات وجوال. كل طبقة بسؤالها، لا تكرار سلوك واحد في أربع طبقات.",
            "مصانع وFaker ببذرة وبذرة أساسية قراءة وخاصة فريدة لكل عامل، وحالة مصادقة سرية. تكرار مجموعة عشرين مرة بلا تقلّب أو عزل موثق بمالك وانتهاء.",
          ],
          en: [
            "Money unit tests with boundaries, tables, properties, and critical-module mutation; components by role and label; integration contracts, schemas, and a container database; purchase, payment, and search journeys across engines and mobile. Each layer with its question, not one behavior repeated in four layers.",
            "Factories and seeded Faker, a read-only baseline and unique private data per worker, and secret auth state. Twenty suite repetitions with no flakiness, or documented quarantine with owner and expiry.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npm run test:run          # وحدة ومكون وتكامل سريعة\nnpx playwright test       # رحلات حرجة بمتصفحات وجوال\nnpx playwright test --repeat-each=20  # إثبات استقرار رحلة حرجة",
          explanation: {
            ar: "طبقات هرم وتكرار إثبات استقرار بلا تقلّب.",
            en: "Pyramid layers and repetition proving stability without flakiness.",
          },
          expectedOutput: "مجموعة مستقرة قابلة لتكرار حتمي",
        },
        table: {
          title: {
            ar: "روبرك مشروع ختامي 100",
            en: "Capstone rubric 100",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل قبول"],
            en: ["Criterion", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "هرم وحدة ومكون وتكامل ورحلات",
                "25",
                "طبقات بسؤال كل منها ورحلات حرجة قليلة",
              ],
              cellsEn: [
                "Pyramid: unit, component, integration, journeys",
                "25",
                "Each layer with its question; few critical journeys",
              ],
            },
            {
              cellsAr: [
                "بيانات وعزل واستقرار",
                "20",
                "مصانع وبذرة وعزل وتكرار بلا تقلّب صامت",
              ],
              cellsEn: [
                "Data, isolation, and stability",
                "20",
                "Factories, seed, isolation, repetition without silent flakiness",
              ],
            },
            {
              cellsAr: [
                "CI وبوابات وتقارير",
                "20",
                "تجزئة وحماية فرع وآثار فشل وإشارة مقاسة",
              ],
              cellsEn: [
                "CI, gates, and reports",
                "20",
                "Sharding, branch protection, failure artifacts, measured signal",
              ],
            },
            {
              cellsAr: [
                "أداء وأمن ووصول",
                "15",
                "k6 بعتبات وZAP مصرح ولقطات وaxe",
              ],
              cellsEn: [
                "Performance, security, accessibility",
                "15",
                "k6 thresholds, authorized ZAP, snapshots and axe",
              ],
            },
            {
              cellsAr: [
                "استراتيجية ومقاييس وتوثيق",
                "20",
                "خريطة مخاطر ولوحة وتشغيل من صفر",
              ],
              cellsEn: [
                "Strategy, metrics, documentation",
                "20",
                "Risk map, dashboard, from-zero run instructions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "CI مجزأ ببوابات وتقارير وآثار",
          en: "Sharded CI with gates, reports, and artifacts",
        },
        paragraphs: {
          ar: [
            "سير عمل طبقات رخيصة أولًا ورحلات مجزأة أربعة أجهزة، تخزين اعتماديات ومتصفحات مؤقت، تقارير HTML وJUnit وآثار تتبّع فشل فقط، وحماية فرع بفحوص مطلوبة. زمن إشارة مقاس وموثق تحت عشر دقائق أو خطة تقليص.",
            "بوابات تغطية فروع وطفرات مال وتقلّب بعتبات خط أساس عاقلة ترتفع تدريجيًا، لا مطاردة 100% غشاشة.",
          ],
          en: [
            "A workflow with cheap layers first and journeys sharded across four machines, dependency and browser caching, HTML and JUnit reports with failure-only trace artifacts, and branch protection with required checks. Measured documented signal time under ten minutes, or a reduction plan.",
            "Branch-coverage, money-mutation, and flakiness gates at sane baseline thresholds rising gradually—no gaming 100% chase.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'jobs:\n  fast: { runs-on: ubuntu-latest, steps: [{ run: "npm run test:run" }] }\n  e2e:\n    needs: fast\n    strategy: { matrix: { shard: [1, 2, 3, 4] } }\n    runs-on: ubuntu-latest\n    steps:\n      - run: npx playwright test --shard=${{ matrix.shard }}/4',
          explanation: {
            ar: "طبقة سريعة ثم رحلات مجزأة متوازية ببوابة.",
            en: "Fast layer, then parallel sharded journeys behind a gate.",
          },
          expectedOutput: "إشارة دمج سريعة موثوقة قابلة لقياس",
        },
      },
      {
        title: {
          ar: "أداء وأمن ووصول بأدلة",
          en: "Performance, security, and accessibility with evidence",
        },
        paragraphs: {
          ar: [
            "حمل k6 ذروة متدرجة بعتبات p95 وخطأ ومراقبة عنق زجاجة، وفحص ZAP أساسي مصرح كتابيًا بنطاق وبيانات مصنوعة وتنبيهات محققة بشريًا، ولقطات مكونات حرجة وaxe صفر انتهاكات أو استثناءات موثقة بتاريخ إصلاح.",
            "أدلة محفوظة: تقارير حمل وفحص ولقطات فرق مراجعة، بلا أسرار أو بيانات حقيقية في أي أثر.",
          ],
          en: [
            "k6 load with a ramped peak, p95 and error thresholds, and bottleneck monitoring; a ZAP baseline scan authorized in writing with scope and fabricated data and human-verified alerts; critical-component snapshots and axe at zero violations or documented exceptions with fix dates.",
            "Preserved evidence: load and scan reports and reviewed snapshot diffs, with no secrets or real data in any artifact.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "k6 run performance/checkout-peak.js   # عتبات p95 وخطأ بوابة\n# ZAP: بيئة اختبار مصرحة كتابيًا فقط بنطاق موثق\nnpx playwright test visual-a11y.spec.ts  # لقطات وaxe صفحات حرجة",
          explanation: {
            ar: "أداء وأمن ووصول بأدلة محفوظة منقاة.",
            en: "Performance, security, and accessibility with scrubbed preserved evidence.",
          },
          expectedOutput: "تقارير أداء وأمن ووصول قابلة لمراجعة",
        },
      },
      {
        title: {
          ar: "روبرك مشروع ختامي 100 وتسليم",
          en: "Capstone rubric 100 and delivery",
        },
        paragraphs: {
          ar: [
            "روبرك: هرم ووحدة ومكون وتكامل ورحلات 25، بيانات وعزل واستقرار 20، CI وبوابات وتقارير 20، أداء وأمن ووصول 15، استراتيجية ومقاييس وتوثيق 20. مجموع 100 ونجاح ذاتي 60 بلا صفر في بيانات أو أمن أو استقرار.",
            "تسليم مستودع بتعليمات تشغيل من صفر وبيئة مصنوعة وتقارير ومقاييس واستراتيجية صفحة. شهادة بعد بوابات وحدات 60% وامتحان نهائي 60%.",
          ],
          en: [
            "Rubric: pyramid with unit, component, integration, and journeys 25; data, isolation, and stability 20; CI, gates, and reports 20; performance, security, and accessibility 15; strategy, metrics, and documentation 20. Total 100, self-pass 60 with no zero in data, security, or stability.",
            "Deliver a repository with from-zero run instructions, fabricated environment, reports, metrics, and a one-page strategy. Certificate after 60% unit gates and a 60% final exam.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "روبرك 100:\n- هرم وطبقات اختبار: 25\n- بيانات وعزل واستقرار: 20\n- CI وبوابات وتقارير: 20\n- أداء وأمن ووصول: 15\n- استراتيجية ومقاييس وتوثيق: 20",
          explanation: {
            ar: "روبرك خمسة معايير مجموعها مئة نقطة.",
            en: "Five-criterion rubric totaling one hundred points.",
          },
          expectedOutput: "مجموع روبرك = 100 نقطة",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا صفر بيانات أو أمن أو استقرار",
            en: "Note: no zero in data, security, or stability",
          },
          body: {
            ar: "مجموعة سريعة ببيانات حقيقية أو فحص بلا إذن أو تقلّب صامت غير إنتاجية مهما مجموع نقاطها.",
            en: "A fast suite with real data, unauthorized scanning, or silent flakiness is not production-grade whatever its total.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عدد اختبارات بلا هرم",
          en: "Mistake: test count without a pyramid",
        },
        body: {
          ar: "مئات رحلات بطيئة متقلبة بلا قاعدة وحدة؛ توازن طبقات بسؤال كل منها.",
          en: "Hundreds of slow flaky journeys with no unit base; balanced layers each with its question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات حقيقية أو فحص بلا إذن",
          en: "Mistake: real data or unauthorized scanning",
        },
        body: {
          ar: "خصوصية وقانون منتهكان مهما جودة مجموعة؛ مصنوعة ومصرح موثق دائمًا.",
          en: "Privacy and law violated however good the suite; always fabricated and documented-authorized.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخضر بإعادة صامتة",
          en: "Mistake: green by silent reruns",
        },
        body: {
          ar: "تقلّب مخفي يعود عند إصدار؛ مبلغ بالاسم ومعزول بمالك أو مصلح جذريًا.",
          en: "Hidden flakiness returns at release; reported by name, quarantined with owner, or root-fixed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء وتسليم مشروع",
          en: "Exercise: build and deliver the project",
        },
        prompt: {
          ar: "ابنِ مجموعة متجر كاملة بهرم وبيانات وCI وأداء وأمن واستراتيجية وروبرك ذاتي بأدلة.",
          en: "Build a complete store suite with pyramid, data, CI, performance, security, strategy, and evidence-backed self-rubric.",
        },
        requirements: {
          ar: ["تشغيل من صفر بتعليمات موثقة.", "دليل قبول لكل معيار روبرك."],
          en: [
            "From-zero run with documented instructions.",
            "Acceptance evidence per rubric criterion.",
          ],
        },
        hint: {
          ar: "ابدأ هرمًا وبيانات ثم CI وأدلة أخيرًا.",
          en: "Start with pyramid and data, then CI and evidence last.",
        },
        solution: {
          language: "bash",
          code: "# تسليم: tests/ .github/workflows/ performance/ docs/strategy.md\nnpm run test:run && npx playwright test\nk6 run performance/checkout-peak.js",
          explanation: {
            ar: "تسليم قابل لتشغيل ومراجعة وروبرك.",
            en: "A runnable, reviewable, rubric-scored delivery.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: يوم إصدار محاكاة",
          en: "Exercise: release-day simulation",
        },
        prompt: {
          ar: "حاكِ ذروة حملة وفشل بوابة وتقلّبًا مبلغًا: شخّص بأدلة وقرر دمجًا أو منعًا بمعايير مكتوبة.",
          en: "Simulate a campaign peak, a gate failure, and reported flakiness: diagnose with evidence and decide merge or block by written criteria.",
        },
        requirements: {
          ar: ["قرار بمعايير بوابة لا ضغط موعد.", "أدلة تتبّع وحمل ومقاييس."],
          en: [
            "Decision by gate criteria, not deadline pressure.",
            "Trace, load, and metrics evidence.",
          ],
        },
        hint: {
          ar: "أحمر بوابة يمنع حتى إصلاح أو عزل موثق.",
          en: "Gate red blocks until a fix or documented quarantine.",
        },
        solution: {
          language: "markdown",
          code: "- ذروة حملة: k6 p95 ضمن عتبة، خطأ 0.4%\n- بوابة: رحلة دفع متقلبة مبلغة بتتبّع\n- قرار: منع دمج حتى إصلاح جذري أو عزل بمالك وانتهاء\n- أدلة: تقرير حمل وتتبّع ولوحة مقاييس",
          explanation: {
            ar: "قرار إصدار بمعايير وأدلة لا ضغط موعد.",
            en: "A release decision by criteria and evidence, not deadline pressure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مجموعة إنتاجية هرم متوازن لا عدد متضخم.",
      "بيانات مصنوعة وعزل واستقرار مبلغ بلا صمت.",
      "CI مجزأ ببوابات وتقارير وحماية فرع وإشارة مقاسة.",
      "روبرك 100 بأدلة ونجاح 60 بلا صفر حرج.",
    ],
    takeawaysEn: [
      "A production suite is a balanced pyramid, not an inflated count.",
      "Fabricated data, isolation, and reported stability without silence.",
      "Sharded CI with gates, reports, branch protection, and measured signal.",
      "A 100-point rubric with evidence; pass 60 with no critical zero.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع تتويج يجمع مهارات كورس كاملة بمعايير تقييم.",
          en: "A culminating project combining a course's full skills under assessment criteria.",
        },
      },
      {
        term: "Rubric",
        termAr: "سلّم التقييم",
        definition: {
          ar: "معايير موزونة بنقاط وأدلة قبول لتقييم مشروع.",
          en: "Weighted criteria with points and acceptance evidence for assessing a project.",
        },
      },
      {
        term: "Quality Gate",
        termAr: "بوابة الجودة",
        definition: {
          ar: "شروط آلية تمنع دمجًا عند هبوط مقاييس عن عتبات.",
          en: "Automated conditions blocking merge when metrics drop below thresholds.",
        },
      },
      {
        term: "Living Strategy",
        termAr: "الاستراتيجية الحية",
        definition: {
          ar: "وثيقة مخاطر قصيرة تراجع وتتحدث مع منتج وأعطال هاربة.",
          en: "A short risk document reviewed and updated with the product and escaped defects.",
        },
      },
    ],
    code: "npm run test:run          # وحدة ومكون وتكامل سريعة\nnpx playwright test       # رحلات حرجة بمتصفحات وجوال\nnpx playwright test --repeat-each=20  # إثبات استقرار رحلة حرجة",
    quiz: [
      {
        questionAr: "مجموعة 500 رحلة متصفح و10 وحدات بطيئة متقلبة. الحكم؟",
        questionEn:
          "A suite of 500 browser journeys and 10 unit tests, slow and flaky. Verdict?",
        optionsAr: [
          "هرم مقلوب؛ إعادة توزيع طبقات بسؤال كل منها",
          "إنتاجية بعدد اختبارات ضخم",
          "تحتاج أجهزة أكثر فقط وستثبت",
          "تحتاج إعادة محاولة أكثر صمتًا",
        ],
        optionsEn: [
          "Inverted pyramid; redistribute layers each with its question",
          "Production-grade by huge test count",
          "Only needs more machines and will stabilize",
          "Needs more silent retries",
        ],
        answer: 0,
        explanationAr: "توازن هرم لا حجم مجموعة.",
        explanationEn: "Pyramid balance, not suite volume.",
      },
      {
        questionAr: "روبرك مشروع مجموع معاييره الصحيح؟",
        questionEn: "The capstone rubric criteria correctly total?",
        optionsAr: [
          "أي مجموع ما دام تقريرًا جميلًا",
          "25+20+20+15+20 يساوي 100 ونجاح 60 بلا صفر حرج",
          "100 نقطة لكل معيار منفصل",
          "نجاح بأي مجموع فوق صفر",
        ],
        optionsEn: [
          "Any total if the report looks nice",
          "25+20+20+15+20 equals 100, pass 60 with no critical zero",
          "100 points per separate criterion",
          "Pass with any total above zero",
        ],
        answer: 1,
        explanationAr: "روبرك موزون بأدلة وحد نجاح واضح.",
        explanationEn: "A weighted rubric with evidence and a clear pass bar.",
      },
      {
        questionAr: "بوابة حمراء وتقلّب مبلغ يوم إصدار وضغط موعد. قرار سليم؟",
        questionEn:
          "Red gate and reported flakiness on release day under deadline pressure. Sound decision?",
        optionsAr: [
          "دمج بإعادة صامتة حتى أخضر",
          "حذف اختبار متقلب فورًا بلا أثر",
          "منع دمج حتى إصلاح جذري أو عزل موثق بمالك وانتهاء",
          "تعطيل بوابة ليوم إصدار فقط",
        ],
        optionsEn: [
          "Merge by silent reruns until green",
          "Delete the flaky test immediately without trace",
          "Block merge until root-cause fix or documented quarantine with owner and expiry",
          "Disable the gate for release day only",
        ],
        answer: 2,
        explanationAr: "معايير بوابة تحكم لا ضغط موعد.",
        explanationEn: "Gate criteria govern, not deadline pressure.",
      },
      {
        questionAr: "فحص ZAP وحمل k6 في مشروع ختامي شرطان أساسيان؟",
        questionEn:
          "ZAP scanning and k6 load in the capstone require which two basics?",
        optionsAr: [
          "إنتاج حقيقي لوفاء أعلى دائمًا",
          "بيانات مستخدمين حقيقية لواقعية",
          "بلا عتبات، أرقام تقرير تكفي",
          "بيئة مصرحة موثقة وبيانات مصنوعة وعتبات قياس صريحة",
        ],
        optionsEn: [
          "Real production always for higher fidelity",
          "Real user data for realism",
          "No thresholds; report numbers suffice",
          "Documented authorized environment, fabricated data, and explicit measurement thresholds",
        ],
        answer: 3,
        explanationAr: "أمن وقانون وقياس بوابة معًا.",
        explanationEn: "Security, law, and gate measurement together.",
      },
    ],
  },
];
