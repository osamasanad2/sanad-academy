import type { CourseLesson } from "@/data/course-types";

export const softwareTestingUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "performance-load-testing-k6-percentiles",
    titleAr:
      "اختبار الأداء والحمل (Performance & Load) بـk6: سرعة تحت ضغط حقيقي",
    titleEn: "Performance and load testing with k6: speed under real pressure",
    summaryAr:
      "منتج صحيح بطيء تحت حمل موسم تخفيضات منتج فاشل. اختبار الأداء (Performance) يقيس زمن استجابة وإنتاجية وموارد تحت حمل متوقع، والحمل (Load) والضغط (Stress) والذروة (Spike) والنقع (Soak) أنواع أسئلة مختلفة. نتعلم أهداف مستوى خدمة (SLO) ونسب مئوية (Percentiles) كـp95 بدل متوسط مضلل، وسيناريو k6 واقعي لمتجر سند، وقراءة نتائج وتشخيص عنق زجاجة دون إغراق إنتاج أو غير مصرح.",
    summaryEn:
      "A correct product slow under sale-season load is a failed product. Performance testing measures response time, throughput, and resources under expected load; load, stress, spike, and soak are different questions. We learn service level objectives (SLO), percentiles like p95 instead of misleading averages, a realistic k6 scenario for Sanad Store, and reading results and diagnosing bottlenecks without flooding production or unauthorized systems.",
    duration: "90 دقيقة",
    source: "https://grafana.com/docs/k6/latest/",
    prerequisitesAr: [
      "الدروس السابقة: أنواع غير وظيفية، وAPI، وبيانات وبيئات وبوابات CI.",
      "مثالنا الجاري: بحث ودفع متجر سند في موسم تخفيضات ببيئة أداء مصرحة.",
    ],
    prerequisitesEn: [
      "Previous lessons: non-functional types, API, data/environments/CI gates.",
      "Running example: Sanad Store search and checkout in sale season, authorized performance environment.",
    ],
    objectivesAr: [
      "التمييز بين حمل وضغط وذروة ونقع بسؤال كل نوع وهدفه.",
      "كتابة هدف أداء قابل للقياس بـSLO ونسبة مئوية p95 ومعدل خطأ.",
      "بناء سيناريو k6 بمستخدمين افتراضيين ومراحل صعود وثبات وهبوط.",
      "قراءة نتائج زمن وإنتاجية وخطأ وموارد وتشخيص عنق زجاجة مرجح.",
      "تخطيط اختبار أداء آمن مصرح ببيئة وبيانات وحدود إيقاف واضحة.",
    ],
    objectivesEn: [
      "Distinguish load, stress, spike, and soak by each type's question and goal.",
      "Write a measurable performance goal with SLO, p95 percentile, and error rate.",
      "Build a k6 scenario with virtual users and ramp-up, steady, ramp-down stages.",
      "Read latency, throughput, error, and resource results and diagnose likely bottleneck.",
      "Plan a safe authorized performance test with environment, data, and clear stop limits.",
    ],
    explanationAr: [
      "أسئلة أداء أربعة لا تخلط: الحمل (Load) هل نتحمل متوقعًا عاديًا وموسميًا بزمن مقبول؟ الضغط (Stress) أين نقطة الانكسار وكيف ننهار، بتدهور رشيق أم سقوط شامل؟ الذروة (Spike) هل ننجو من قفزة مفاجئة كإعلان تخفيض؟ النقع (Soak) هل نستقر ساعات بلا تسرب ذاكرة أو تدهور بطيء؟ كل سؤال سيناريو ومدة وحكم مختلف، وخلطها يعطي رقمًا لا قرارًا.",
      "المتوسط مضلل في زمن استجابة: تسعة طلبات سريعة وطلب بعشر ثوانٍ متوسط معقول وتجربة كارثية لعاشر مستخدم. النسب المئوية (Percentiles) أصدق: p95 يعني خمسة وتسعين بالمئة من الطلبات أسرع من قيمة، وخمسة بالمئة أبطأ. هدف مستوى خدمة (SLO) مثال: p95 بحث أقل من ثانية، ومعدل خطأ أقل من واحد بالمئة، عند ألف مستخدم متزامن موسمي. بلا هدف رقمي مسبق، أي نتيجة يمكن تبريرها.",
      "سيناريو أداء واقعي يحاكي رحلات ونسبها: سبعون بالمئة تصفح وبحث، عشرون سلة، عشرة دفع، ببيانات متنوعة وزمن تفكير (Think Time) بين خطوات كإنسان. مستخدمون افتراضيون (Virtual Users) يصعدون تدريجيًا لا دفعة واحدة إلا في ذروة مقصودة. سيناريو يضرب صفحة واحدة بلا كاش واقعي أو بيانات مكررة يعطي ثقة مسرحية تنهار في موسم حقيقي.",
      "تشخيص عنق زجاجة (Bottleneck) بقراءة متزامنة: زمن يرتفع وخطأ يبدأ عند حمل معين، إنتاجية تتوقف عن نمو، موارد خادم أو قاعدة أو شبكة أو خدمة خارجية تتشبع. غير عاملًا واحدًا كل مرة وقارن خط أساس (Baseline) قبل تغيير وبعده. واختبار أداء على إنتاج أو نظام غير مصرح قد يكون هجوم حجب خدمة فعليًا؛ بيئة أداء مصرحة وحدود إيقاف ومراقبة ومالك حاضر شروط لا زخرفة.",
    ],
    explanationEn: [
      "Four performance questions not to mix: load—do we handle expected normal and seasonal traffic in acceptable time? Stress—where is the breaking point and how do we collapse, gracefully or totally? Spike—do we survive a sudden jump like a sale announcement? Soak—do we stay stable for hours with no memory leak or slow degradation? Each question has a different scenario, duration, and verdict; mixing them gives a number, not a decision.",
      "Averages mislead in response time: nine fast requests and one ten-second request average reasonably and catastrophically for the tenth user. Percentiles are honester: p95 means ninety-five percent of requests faster than a value, five percent slower. An SLO example: search p95 under one second, error rate under one percent, at one thousand concurrent seasonal users. Without a prior numeric goal, any result can be justified.",
      "A realistic performance scenario mimics journeys and their ratios: seventy percent browse/search, twenty cart, ten payment, with varied data and think time between steps like a human. Virtual users ramp up gradually, not all at once except in an intended spike. A scenario hammering one page with unrealistic cache or repeated data gives theatrical confidence collapsing in a real season.",
      "Bottleneck diagnosis reads together: latency rises and errors start at a certain load, throughput stops growing, server/database/network/external resources saturate. Change one factor at a time and compare a baseline before and after. Performance testing production or an unauthorized system can be an actual denial-of-service attack; authorized performance environment, stop limits, monitoring, and present owner are conditions, not decoration.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سيناريو k6 صغير لبحث المتجر",
          en: "Start here: an easy example first — small k6 scenario for store search",
        },
        paragraphs: {
          ar: [
            "سيناريو k6 يصعد إلى عشرة مستخدمين افتراضيين يبحثون في QA، بحد نجاح p95 أقل من ثانية وخطأ أقل من واحد بالمئة. صغير عمدًا لتتعلم شكل أداة وهدف وقراءة نتيجة قبل ألف مستخدم موسمي. لا تشغله على إنتاج أو موقع لا تملك تصريحه أبدًا.",
            "شرح سطرًا سطرًا: (1) import http وcheck وsleep أدوات k6 لطلب وتأكيد وانتظار تفكير. (2) options مراحل صعود لعشرة مستخدمين في ثلاثين ثانية وثبات دقيقة وهبوط. (3) thresholds حدود حكم: p95 زمن طلب أقل ألف ميلي ثانية وخطأ أقل واحد بالمئة. (4) export default function رحلة مستخدم افتراضي واحد تكرر. (5) http.get بحث بكلمة عربية في QA. (6) check يتأكد رمز 200. (7) sleep ثانية زمن تفكير إنساني. شغّل k6 run واقرأ حدودًا ناجحة أو فاشلة بأرقام.",
          ],
          en: [
            "A k6 scenario ramping to ten virtual users searching QA, with pass thresholds p95 under one second and error under one percent. Small on purpose to learn tool shape, goal, and result reading before a thousand seasonal users. Never run it on production or a site you are not authorized for.",
            "Line by line: (1) import http, check, sleep are k6 tools for request, assertion, think wait. (2) options stages ramp to ten users in thirty seconds, steady a minute, ramp down. (3) thresholds are verdict limits: request p95 under one thousand milliseconds, error under one percent. (4) export default function is one virtual user's repeated journey. (5) http.get searches an Arabic word in QA. (6) check verifies 200. (7) sleep one second is human think time. Run k6 run and read thresholds passing or failing with numbers.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "import http from 'k6/http';\nimport { check, sleep } from 'k6';\n\nexport const options = {\n  stages: [\n    { duration: '30s', target: 10 },\n    { duration: '1m', target: 10 },\n    { duration: '30s', target: 0 },\n  ],\n  thresholds: {\n    http_req_duration: ['p(95)<1000'],\n    http_req_failed: ['rate<0.01'],\n  },\n};\n\nexport default function () {\n  const res = http.get('https://qa.sanad-store.example/api/search?q=notebook');\n  check(res, { 'status is 200': (r) => r.status === 200 });\n  sleep(1);\n}",
          explanation: {
            ar: "سيناريو k6 مصرح صغير بمراحل وحدود p95 وخطأ وزمن تفكير.",
            en: "Small authorized k6 scenario with stages, p95/error thresholds, think time.",
          },
          expectedOutput:
            "http_req_duration p(95)=420ms ✓\nhttp_req_failed rate=0.00% ✓\nchecks 100% ✓",
        },
        table: {
          title: {
            ar: "قرار: أي سؤال أداء أفحص؟",
            en: "Decision: which performance question do I check?",
          },
          headers: {
            ar: ["السؤال", "النوع", "شكل سيناريو"],
            en: ["Question", "Type", "Scenario shape"],
          },
          rows: [
            {
              cellsAr: [
                "نتحمل متوقعًا موسميًا بزمن مقبول؟",
                "حمل (Load)",
                "صعود تدريجي وثبات عند هدف موسمي",
              ],
              cellsEn: [
                "Handle expected seasonal in acceptable time?",
                "Load",
                "Gradual ramp, steady at seasonal target",
              ],
            },
            {
              cellsAr: [
                "أين ننكسر وكيف ننهار؟",
                "ضغط (Stress)",
                "صعود متجاوز هدفًا حتى تدهور وخطأ",
              ],
              cellsEn: [
                "Where break and how collapse?",
                "Stress",
                "Ramp beyond target until degradation/error",
              ],
            },
            {
              cellsAr: [
                "ننجو قفزة مفاجئة؟",
                "ذروة (Spike)",
                "قفزة سريعة قصيرة ثم عودة ومراقبة تعافٍ",
              ],
              cellsEn: [
                "Survive sudden jump?",
                "Spike",
                "Fast short jump, return, watch recovery",
              ],
            },
            {
              cellsAr: [
                "نستقر ساعات بلا تسرب؟",
                "نقع (Soak)",
                "حمل معتدل طويل ومراقبة ذاكرة وتدهور",
              ],
              cellsEn: [
                "Stable hours, no leak?",
                "Soak",
                "Long moderate load, watch memory/degradation",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: حمل بلا تصريح قد يكون هجومًا",
            en: "Warning: load without authorization can be an attack",
          },
          body: {
            ar: "بيئة أداء مصرحة وحدود إيقاف ومالك مراقب شروط قبل أي سيناريو حمل، خاصة خارج نظامك.",
            en: "Authorized performance environment, stop limits, and monitoring owner are conditions before any load scenario, especially outside your system.",
          },
        },
      },
      {
        title: {
          ar: "قراءة نتيجة وتشخيص عنق زجاجة",
          en: "Reading results and diagnosing a bottleneck",
        },
        paragraphs: {
          ar: [
            "اقرأ معًا: p50 وp95 وp99 زمنًا، معدل خطأ وأنواعه، إنتاجية طلبات بالثانية، وموارد تطبيق وقاعدة وشبكة. إن ارتفع p95 وتوقف نمو إنتاجية وتشبع معالج قاعدة عند حمل معين، عنق مرجح استعلام أو فهرس أو تجميعة اتصالات. إن كان خطأ دفع خارجي فقط، عنق خدمة تابعة وحد معدلها. رقم وحده بلا سياق موارد ورحلة تشخيص أعمى.",
            "خط أساس (Baseline) قبل تغيير وبعده بنفس سيناريو وبيانات وبيئة يجعل تحسنًا أو تدهورًا قابلًا للإثبات. غير عاملًا واحدًا: فهرس، كاش، حجم تجميعة، ثم أعد. تغييرات كثيرة معًا ونتيجة أفضل لا تعلمك أيها نفع ولا أيها سيكسر لاحقًا.",
          ],
          en: [
            "Read together: p50/p95/p99 latency, error rate and types, throughput requests per second, and app/database/network resources. If p95 rises, throughput growth stops, and database CPU saturates at a load, likely bottleneck is query, index, or connection pool. If only external payment errors, bottleneck is a dependent service and its rate limit. A number alone without resource and journey context is blind diagnosis.",
            "A baseline before and after a change with same scenario, data, and environment makes improvement or regression provable. Change one factor: index, cache, pool size, then rerun. Many changes together with a better result teach neither which helped nor which will break later.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'latencies_ms = [120, 180, 210, 260, 340, 420, 510, 680, 900, 2400]\nlatencies_ms.sort()\np95_index = int(0.95 * len(latencies_ms)) - 1\nprint("average", sum(latencies_ms) / len(latencies_ms))\nprint("p95 approx", latencies_ms[p95_index])\nprint("max", max(latencies_ms))',
          explanation: {
            ar: "متوسط يخفي ذيلًا بطيئًا تراه نسب مئوية وقيمة قصوى.",
            en: "Average hides a slow tail that percentiles and maximum reveal.",
          },
          expectedOutput: "average 602.0\np95 approx 900\nmax 2400",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: هدف p95 ومعدل خطأ قبل سيناريو",
            en: "Tip: p95 and error-rate goal before scenario",
          },
          body: {
            ar: "بلا SLO رقمي مسبق تتحول نتيجة أداء إلى جدل انطباعات بعد تشغيل مكلف.",
            en: "Without a prior numeric SLO, performance results become impression debate after an expensive run.",
          },
        },
      },
      {
        title: {
          ar: "أداء واجهة وتجربة: سرعة يشعرها مستخدم",
          en: "UI performance and experience: speed a user feels",
        },
        paragraphs: {
          ar: [
            "زمن API سريع وصفحة ثقيلة صور وخطوط وجافاسكربت تجربة بطيئة. مؤشرات ويب أساسية (Core Web Vitals) تقيس ظهور محتوى رئيسي وتفاعل وثبات تخطيط من منظور مستخدم. افحص هاتفًا ضعيفًا وشبكة بطيئة وخطًا عربيًا، لا سطح مكتب مطور فقط. تحسين صورة وضغط وتأجيل غير حرج قد يفوق خادمًا أسرع أثرًا في رضا.",
            "أداء واجهة وحمل خادم سؤالان متكاملان: صفحة خفيفة تنهار API تحت موسم، أو API سريع وصفحة لا تتفاعل على هاتف ضعيف، كلاهما فشل تجربة. خطط قياسين وهدفين منفصلين واربطهما برحلة شراء كاملة زمنًا من نقرة إلى تأكيد.",
          ],
          en: [
            "Fast API time with a page heavy in images, fonts, and JavaScript is a slow experience. Core Web Vitals measure main content appearance, interaction, and layout stability from user perspective. Check weak phone, slow network, and Arabic font, not only developer desktop. Image optimization, compression, and deferring non-critical may beat a faster server in satisfaction impact.",
            "UI performance and server load are complementary questions: light page with API collapsing under season, or fast API with page unresponsive on weak phone, both experience failures. Plan two measurements and goals, linking them to a full purchase journey time from tap to confirmation.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Journey budget (weak Android, slow 4G):\nSearch results visible p95 < 2.0s\nAdd-to-cart response p95 < 0.5s\nCheckout confirmation p95 < 3.0s\nLayout shift: no button jump under finger",
          explanation: {
            ar: "ميزانية رحلة بأهداف زمن وثبات من منظور مستخدم هاتف.",
            en: "Journey budget with time and stability goals from phone user perspective.",
          },
          expectedOutput: "Performance budget documented before measurement",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سريع على جهاز مطور ليس سريعًا",
            en: "Note: fast on a developer machine is not fast",
          },
          body: {
            ar: "قياس أداء بلا جهاز وشبكة وبيانات مستخدمين فعليين ثقة مسرحية.",
            en: "Performance measurement without actual user device, network, and data is theatrical confidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط زمن وحده حكم أداء",
          en: "Mistake: average latency alone as performance verdict",
        },
        body: {
          ar: "يخفي ذيلًا بطيئًا يعانيه مستخدمون حقيقيون. p95 وp99 ومعدل خطأ وهدف SLO.",
          en: "It hides a slow tail real users suffer. p95, p99, error rate, SLO goal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سيناريو صفحة واحدة بلا رحلات ونسب",
          en: "Mistake: one-page scenario with no journeys or ratios",
        },
        body: {
          ar: "ثقة مسرحية تنهار موسميًا. رحلات ونسب وبيانات متنوعة وزمن تفكير واقعي.",
          en: "Theatrical confidence collapsing seasonally. Journeys, ratios, varied data, realistic think time.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حمل إنتاج أو غير مصرح بلا حدود إيقاف",
          en: "Mistake: production or unauthorized load with no stop limits",
        },
        body: {
          ar: "قد يكون حجب خدمة فعليًا. بيئة مصرحة ومالك مراقب وحدود إيقاف صريحة.",
          en: "It can be actual denial of service. Authorized environment, monitoring owner, explicit stop limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هدف وسيناريو موسمي",
          en: "Exercise: seasonal goal and scenario",
        },
        prompt: {
          ar: "متجر يتوقع ألف مستخدم موسمي: اكتب SLO بحث ودفع، ونسب رحلات، ومراحل k6 صعود وثبات وهبوط، وحدود إيقاف أمان.",
          en: "Store expects a thousand seasonal users: write search/payment SLO, journey ratios, k6 ramp/steady/down stages, and safety stop limits.",
        },
        requirements: {
          ar: [
            "p95 ومعدل خطأ وحمل رقمي في هدف.",
            "تصريح وبيئة وحد إيقاف صريحة.",
          ],
          en: [
            "p95, error rate, and numeric load in goal.",
            "Explicit authorization, environment, stop limit.",
          ],
        },
        hint: {
          ar: "هدف قبل أداة، وسيناريو يشبه مستخدمين لا ضرب صفحة.",
          en: "Goal before tool; scenario resembles users, not page hammering.",
        },
        solution: {
          language: "text",
          code: "SLO at 1000 VU: search p95<1s, checkout p95<3s, error<1%.\nMix: 70% browse/search, 20% cart, 10% pay, think time 1-3s.\nStages: ramp 10m, steady 20m, down 5m. Env: perf QA only.\nStop: error>5% for 2m or owner calls halt.",
          explanation: {
            ar: "هدف وسيناريو وحدود أمان قبل أي حمل.",
            en: "Goal, scenario, and safety limits before any load.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص نتيجة",
          en: "Exercise: diagnose a result",
        },
        prompt: {
          ar: "عند 600 مستخدم ارتفع p95 من 400ms إلى 3s، توقفت إنتاجية، تشبع معالج قاعدة، أخطاء مهلة بدأت. شخّص عنقًا مرجحًا وخطوة تحقق تالية بعامل واحد.",
          en: "At 600 users p95 rose 400ms to 3s, throughput stopped, database CPU saturated, timeout errors began. Diagnose likely bottleneck and next one-factor verification step.",
        },
        requirements: {
          ar: [
            "ربط زمن وإنتاجية وموارد وخطأ معًا.",
            "تغيير عامل واحد وخط أساس مقارنة.",
          ],
          en: [
            "Link latency, throughput, resources, and error together.",
            "One-factor change and baseline comparison.",
          ],
        },
        hint: {
          ar: "مورد متشبع عند نقطة انكسار متهم أول يتحقق منه.",
          en: "Resource saturated at breaking point is first suspect to verify.",
        },
        solution: {
          language: "text",
          code: "Likely DB bottleneck: query/index/pool saturates at 600 VU.\nVerify: same scenario baseline, inspect slow queries, add one\nindex or pool change only, rerun and compare p95/error.",
          explanation: {
            ar: "تشخيص متزامن الموارد وتحقق بعامل واحد وخط أساس.",
            en: "Synchronized-resource diagnosis and one-factor baseline verification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حمل وضغط وذروة ونقع أسئلة أداء مختلفة بسيناريوهات وأحكام مختلفة.",
      "p95 ومعدل خطأ وSLO رقمي أصدق من متوسط مضلل وانطباع.",
      "سيناريو واقعي رحلات ونسب وبيانات وزمن تفكير وصعود تدريجي.",
      "عنق زجاجة يشخص بزمن وإنتاجية وخطأ وموارد معًا وخط أساس.",
      "حمل مصرح ببيئة وحدود إيقاف فقط؛ غيره قد يكون هجومًا.",
    ],
    takeawaysEn: [
      "Load, stress, spike, soak are different performance questions with different scenarios/verdicts.",
      "p95, error rate, numeric SLO are honester than misleading average and impression.",
      "Realistic scenario: journeys, ratios, data, think time, gradual ramp.",
      "Bottleneck diagnosed by latency, throughput, error, resources together, with baseline.",
      "Load only authorized with environment and stop limits; otherwise it can be an attack.",
    ],
    glossary: [
      {
        term: "اختبار الحمل (Load Testing)",
        definition: {
          ar: "فحص تحمل حمل متوقع بزمن وخطأ مقبولين.",
          en: "Checking expected load handling within acceptable time/error.",
        },
      },
      {
        term: "النسبة المئوية p95 (95th Percentile)",
        definition: {
          ar: "قيمة خمسة وتسعين بالمئة من طلبات أسرع منها.",
          en: "Value ninety-five percent of requests are faster than.",
        },
      },
      {
        term: "هدف مستوى خدمة (SLO)",
        definition: {
          ar: "هدف رقمي متفق عليه لزمن وخطأ وتوفر تحت ظروف محددة.",
          en: "Agreed numeric goal for latency, error, availability under defined conditions.",
        },
      },
      {
        term: "المستخدم الافتراضي (Virtual User)",
        definition: {
          ar: "محاكاة مستخدم ينفذ رحلة سيناريو بتكرار وزمن تفكير.",
          en: "Simulated user repeatedly executing a scenario journey with think time.",
        },
      },
      {
        term: "عنق الزجاجة (Bottleneck)",
        definition: {
          ar: "مورد متشبع يحد إنتاجية نظام ويرفع زمنه وخطأه.",
          en: "Saturated resource limiting system throughput and raising latency/error.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import http from 'k6/http';\nimport { check, sleep } from 'k6';\n\nexport const options = {\n  stages: [\n    { duration: '30s', target: 10 },\n    { duration: '1m', target: 10 },\n    { duration: '30s', target: 0 },\n  ],\n  thresholds: {\n    http_req_duration: ['p(95)<1000'],\n    http_req_failed: ['rate<0.01'],\n  },\n};\n\nexport default function () {\n  const res = http.get('https://qa.sanad-store.example/api/search?q=notebook');\n  check(res, { 'status is 200': (r) => r.status === 200 });\n  sleep(1);\n}",
    quiz: [
      {
        questionAr: "متوسط زمن 600ms وp95 يساوي 3 ثوانٍ. الحكم الأصدق؟",
        questionEn:
          "Average latency 600ms, p95 equals 3 seconds. Honest verdict?",
        optionsAr: [
          "أداء ممتاز بلا ملاحظة",
          "p95 لا يهم مستخدمين",
          "ذيل بطيء يعانيه خمسة بالمئة؛ متوسط يخفي مشكلة",
          "احذف طلبات بطيئة من حساب",
        ],
        optionsEn: [
          "Excellent performance, no note",
          "p95 does not matter to users",
          "Slow tail suffered by five percent; average hides a problem",
          "Remove slow requests from calculation",
        ],
        answer: 2,
        explanationAr: "نسب مئوية تكشف تجربة ذيل مستخدمين لا يراها متوسط.",
        explanationEn:
          "Percentiles reveal tail user experience average cannot see.",
      },
      {
        questionAr: "قفزة مفاجئة من إعلان تخفيض ثم عودة طبيعية. أي نوع؟",
        questionEn:
          "Sudden jump from sale announcement then normal return. Which type?",
        optionsAr: [
          "نقع ساعات فقط",
          "وحدة خصم",
          "قبول ألفا",
          "ذروة (Spike) مع مراقبة تعافٍ",
        ],
        optionsEn: [
          "Soak hours only",
          "Discount unit",
          "Alpha acceptance",
          "Spike, watching recovery",
        ],
        answer: 3,
        explanationAr: "شكل حمل قفزة قصيرة وتعافٍ سؤال ذروة مستقل.",
        explanationEn:
          "Short jump load shape and recovery is spike's own question.",
      },
      {
        questionAr: "تشغيل k6 بألف مستخدم على موقع منافس بلا إذن. الوصف؟",
        questionEn:
          "Running k6 with a thousand users on a competitor site without permission. Description?",
        optionsAr: [
          "غير مصرح وقد يكون حجب خدمة؛ توقف فورًا",
          "اختبار أداء مهني عادي",
          "استكشاف بريء",
          "مقبول إن كان سريعًا",
        ],
        optionsEn: [
          "Unauthorized and may be denial of service; stop immediately",
          "Normal professional performance testing",
          "Innocent exploration",
          "Acceptable if fast",
        ],
        answer: 0,
        explanationAr: "تصريح وبيئة وحدود إيقاف شروط أخلاقية وقانونية للحمل.",
        explanationEn:
          "Authorization, environment, stop limits are ethical/legal load conditions.",
      },
      {
        questionAr:
          "p95 ارتفع وإنتاجية توقفت ومعالج قاعدة تشبع عند حمل معين. خطوة تالية؟",
        questionEn:
          "p95 rose, throughput stopped, database CPU saturated at a load. Next step?",
        optionsAr: [
          "تغيير كل شيء معًا",
          "فحص استعلامات بطيئة وتغيير عامل واحد وإعادة خط أساس",
          "رفع حد p95 لتبرير نتيجة",
          "حذف أخطاء مهلة من تقرير",
        ],
        optionsEn: [
          "Change everything together",
          "Inspect slow queries, change one factor, rerun baseline",
          "Raise p95 threshold to justify result",
          "Remove timeout errors from report",
        ],
        answer: 1,
        explanationAr: "تشخيص موارد متزامن وتحقق بعامل واحد يثبت سببًا وعلاجًا.",
        explanationEn:
          "Synchronized resource diagnosis and one-factor verification prove cause and cure.",
      },
    ],
  },
  {
    slug: "security-testing-owasp-authorized-zap",
    titleAr: "اختبار الأمان (Security Testing) وOWASP: فحص مصرح دفاعي",
    titleEn: "Security testing and OWASP: authorized defensive checking",
    summaryAr:
      "الأمان صفة جودة لا ملحق اختراق. نفحص دفاعيًا وبتصريح صريح فقط مخاطر OWASP الشائعة في متجر سند: تحكم وصول مكسور وIDOR، حقن (Injection)، برمجة عبر مواقع (XSS)، تزوير طلب عبر مواقع (CSRF)، مصادقة وجلسات، إعدادات وترويسات، تسريب بيانات وأسرار، واعتماديات قديمة. أدوات كـOWASP ZAP للفحص الآلي المساعد، وفحص يدوي لمنطق صلاحيات لا تراه أداة، وبلاغ مسؤول بلا استغلال أو بيانات حقيقية.",
    summaryEn:
      "Security is a quality attribute, not a hacking appendix. We check defensively and only with explicit authorization common OWASP risks in Sanad Store: broken access control and IDOR, injection, cross-site scripting (XSS), cross-site request forgery (CSRF), authentication and sessions, configuration and headers, data/secret leakage, and outdated dependencies. Tools like OWASP ZAP assist automated scanning, manual checking covers permission logic tools cannot see, and responsible reporting uses no exploitation or real data.",
    duration: "90 دقيقة",
    source: "https://owasp.org/www-project-top-ten/",
    prerequisitesAr: [
      "الدروس السابقة: API ومصادقة وتفويض وIDOR، وحالات سلبية، وبيئات آمنة.",
      "شرط صارم: فحص أمان فقط على أنظمة تملكها أو نطاق مكتوب مصرح وبيانات وهمية.",
    ],
    prerequisitesEn: [
      "Previous lessons: API, authentication/authorization/IDOR, negative cases, safe environments.",
      "Strict condition: security checking only on systems you own or written authorized scope, fake data.",
    ],
    objectivesAr: [
      "رسم مخاطر OWASP ذات صلة بمتجر وترتيبها بحسب أثر واحتمال.",
      "فحص تحكم وصول وIDOR ومصادقة وجلسات بحسابات اختبار مصرحة.",
      "التمييز بين حقن وXSS وCSRF ودفاع وفحص آمن لكل منها.",
      "استخدام فحص آلي كـZAP كمساعد وقراءة إيجابيات كاذبة بتحقق يدوي.",
      "كتابة بلاغ ثغرة مسؤول بأثر وخطوات آمنة وإصلاح مقترح دون استغلال.",
    ],
    objectivesEn: [
      "Map OWASP risks relevant to a store and rank by impact and likelihood.",
      "Check access control, IDOR, authentication, and sessions with authorized test accounts.",
      "Distinguish injection, XSS, and CSRF with defense and safe check for each.",
      "Use automated scanning like ZAP as assistant and verify false positives manually.",
      "Write a responsible vulnerability report with impact, safe steps, suggested fix, no exploitation.",
    ],
    explanationAr: [
      "OWASP منظمة ومشاريع مفتوحة لأمان تطبيقات ويب، وقائمتها العشرة الأوائل (Top 10) خريطة مخاطر شائعة لا قائمة فحص كاملة. في متجر، تحكم وصول مكسور يتصدر: عميل يقرأ طلب غيره أو يدير قسائم بلا صلاحية. فشل تشفير وتسريب بيانات، حقن، تصميم غير آمن، إعدادات خاطئة، مكونات قديمة، مصادقة فاشلة، سلامة بيانات، تسجيل ومراقبة ناقصة، وتزوير طلب خادم SSRF تكمل خريطة أولية ترتب بسياق منتجك.",
      "حقن (Injection) إدخال مهاجم يفسر كأمر، كحقن SQL يغير استعلام قاعدة، ودفاعه استعلامات مُعاملة (Parameterized Queries) وتحقق مدخلات وصلاحيات قاعدة ضيقة. XSS إدخال يعرض كسكريبت في متصفح ضحية، ودفاعه ترميز إخراج بحسب سياق وسياسة محتوى CSP وتطهير HTML غني. CSRF طلب مزور من موقع آخر يستغل جلسة مسجلة، ودفاعه رمز CSRF وملفات SameSite وتحقق أصل. أسماء مختلفة وآليات ودفاعات مختلفة؛ خلطها ينتج فحصًا وإصلاحًا خاطئين.",
      "مصادقة وجلسات تفحص: كلمات مرور ضعيفة ومحاولات متكررة بلا حد معدل، رمز جلسة لا يتغير بعد دخول، خروج لا يبطل جلسة، واستعادة كلمة مرور تسرب وجود حساب أو رابطًا طويل عمر. ترويسات أمان وإعدادات تفحص: HTTPS وHSTS، ملفات HttpOnly وSecure وSameSite، رسائل خطأ بلا تتبع داخلي، ولوحات إدارة مكشوفة. اعتماديات قديمة تفحص بمسح مكونات وتحديث مختبر لا ترقية عمياء يوم إطلاق.",
      "فحص آلي كـOWASP ZAP يزحف ويفحص أنماطًا معروفة بسرعة، فيكشف ترويسات ناقصة ومدخلات منعكسة وملفات غير آمنة، لكنه لا يفهم منطق عمل: هل يحق لهذا العميل خصم موظفين؟ هل طلب غيره يجب أن يخفى؟ فحص يدوي بحسابات أدوار مختلفة يغطي منطق صلاحيات. نتائج أداة فرضيات تتحقق يدويًا آمنًا قبل بلاغ؛ إيجابية كاذبة (False Positive) تبلغ كثغرة تهدر ثقة فريق.",
    ],
    explanationEn: [
      "OWASP is an open web application security organization and projects; its Top 10 is a common-risk map, not a complete checklist. In a store, broken access control leads: customer reads another's order or manages coupons without permission. Cryptographic failures and data leakage, injection, insecure design, misconfiguration, outdated components, authentication failures, data integrity, insufficient logging/monitoring, and SSRF complete an initial map ranked by your product context.",
      "Injection is attacker input interpreted as command, like SQL injection altering a database query; defense is parameterized queries, input validation, narrow database permissions. XSS is input rendered as script in a victim browser; defense is context output encoding, content security policy, rich HTML sanitization. CSRF is a forged request from another site abusing a logged-in session; defense is CSRF tokens, SameSite cookies, origin checks. Different names, mechanisms, defenses; mixing them produces wrong checks and fixes.",
      "Authentication and sessions check: weak passwords and repeated attempts with no rate limit, session token not rotating after login, logout not invalidating session, password recovery leaking account existence or long-lived links. Security headers and configuration check: HTTPS and HSTS, HttpOnly/Secure/SameSite cookies, error messages without internal trace, exposed admin panels. Outdated dependencies check by component scanning and tested updates, not blind upgrade on release day.",
      "Automated scanning like OWASP ZAP crawls and checks known patterns quickly, revealing missing headers, reflected inputs, insecure cookies, but does not understand business logic: may this customer use an employee discount? Should another's order be hidden? Manual checking with different role accounts covers permission logic. Tool results are hypotheses verified safely manually before reporting; a false positive reported as vulnerability wastes team trust.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حارس وصول بحسابين",
          en: "Start here: an easy example first — access guard with two accounts",
        },
        paragraphs: {
          ar: [
            "بحسابي اختبار مصرحين في QA: سارة تملك طلب 101، وعمر يملك 102. سارة تطلب طلب عمر مباشرة عبر API؛ المتوقع رفض أو إخفاء بلا أي بيانات. هذا فحص تحكم وصول وIDOR آمن ببيانات وهمية، لا استغلال ولا بيانات عميل حقيقي، ويكشف أخطر عيب متجر شائع.",
            "شرح سطرًا سطرًا: (1) headers رمز سارة التجريبي من متغير بيئة لا سر حقيقي في كود. (2) requests.get يطلب طلب عمر 102 بهوية سارة. (3) assert رمز 403 أو 404 رفضًا أو إخفاء بحسب سياسة. (4) assert لا اسم عمر ولا إجماليه في جسم رد، فرفض يسرب بيانات فشل أيضًا. شغّل في QA مصرحة فقط، وإن نجح الطلب ببيانات عمر فبلاغ حرج فوري بلا تنزيل بيانات أخرى.",
          ],
          en: [
            "With two authorized QA test accounts: Sara owns order 101, Omar owns 102. Sara requests Omar's order directly via API; expected rejection or hiding with no data. This is a safe access-control/IDOR check with fake data, no exploitation or real customer data, revealing a store's most common dangerous defect.",
            "Line by line: (1) headers carry Sara's test token from environment variable, no real secret in code. (2) requests.get requests Omar's order 102 as Sara. (3) assert 403 or 404 rejection/hiding per policy. (4) assert neither Omar's name nor total in response body; rejection leaking data also fails. Run only in authorized QA, and if the request succeeds with Omar's data, immediate critical report without downloading more data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import os, requests\n\nheaders = {"Authorization": f"Bearer {os.environ[\'SARA_TEST_TOKEN\']}"}\nresponse = requests.get("https://qa.sanad-store.example/api/orders/102", headers=headers)\nassert response.status_code in (403, 404)\nassert "Omar" not in response.text\nprint("access control PASS")',
          explanation: {
            ar: "فحص IDOR مصرح بحسابين وهميين ورفض بلا تسريب بيانات.",
            en: "Authorized IDOR check with two fake accounts, rejection with no data leak.",
          },
          expectedOutput: "access control PASS",
        },
        table: {
          title: {
            ar: "قرار: خطر OWASP وفحص آمن ودفاع",
            en: "Decision: OWASP risk, safe check, and defense",
          },
          headers: {
            ar: ["الخطر", "فحص آمن مصرح", "دفاع أساسي"],
            en: ["Risk", "Safe authorized check", "Core defense"],
          },
          rows: [
            {
              cellsAr: [
                "تحكم وصول/IDOR",
                "حسابان وهميان وطلب غيرك مباشرة",
                "فحص ملكية وصلاحية على خادم لكل طلب",
              ],
              cellsEn: [
                "Access control/IDOR",
                "Two fake accounts, direct other's order",
                "Server ownership/permission check per request",
              ],
            },
            {
              cellsAr: [
                "حقن SQL",
                "مدخل علامة اقتباس في بحث QA ومراقبة خطأ",
                "استعلامات معاملة وصلاحيات قاعدة ضيقة",
              ],
              cellsEn: [
                "SQL injection",
                "Quote input in QA search, watch error",
                "Parameterized queries, narrow DB permissions",
              ],
            },
            {
              cellsAr: [
                "XSS",
                "نص علامات غير منفذ في حقل تعليق QA",
                "ترميز إخراج سياقي وCSP وتطهير HTML",
              ],
              cellsEn: [
                "XSS",
                "Non-executing tag text in QA comment field",
                "Context output encoding, CSP, HTML sanitization",
              ],
            },
            {
              cellsAr: [
                "CSRF",
                "طلب تغيير بلا رمز CSRF في QA",
                "رمز CSRF وSameSite وتحقق أصل",
              ],
              cellsEn: [
                "CSRF",
                "Change request without CSRF token in QA",
                "CSRF token, SameSite, origin check",
              ],
            },
            {
              cellsAr: [
                "مصادقة وجلسة",
                "محاولات متكررة وخروج وإعادة رمز قديم",
                "حد معدل وتدوير جلسة وإبطال خروج",
              ],
              cellsEn: [
                "Auth/session",
                "Repeated attempts, logout, reuse old token",
                "Rate limit, session rotation, logout invalidation",
              ],
            },
            {
              cellsAr: [
                "إعدادات وتسريب",
                "ترويسات وملفات ورسائل خطأ وحقول رد",
                "HTTPS/HSTS وHttpOnly وخطأ عام بلا تتبع",
              ],
              cellsEn: [
                "Config/leakage",
                "Headers, cookies, error messages, response fields",
                "HTTPS/HSTS, HttpOnly, generic error no trace",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تصريح مكتوب قبل أي فحص أمان",
            en: "Warning: written authorization before any security check",
          },
          body: {
            ar: "نطاق وبيئة وحسابات وحدود واضحة؛ نظام لا تملكه بلا إذن خارج اختبار مهني مهما حسنت نية.",
            en: "Clear scope, environment, accounts, limits; a system you do not own without permission is outside professional testing however good the intent.",
          },
        },
      },
      {
        title: {
          ar: "ZAP وفحص آلي: مساعد سريع لا حكم نهائي",
          en: "ZAP and automated scanning: fast assistant, not final judge",
        },
        paragraphs: {
          ar: [
            "شغّل ZAP على بيئة QA مصرحة بزحف وفحص نشط مضبوط حدود، وراجع تنبيهات بحسب خطورة وثقة: ترويسة ناقصة، ملف بلا HttpOnly، مدخل منعكس. تحقق يدويًا آمنًا من كل تنبيه مهم قبل بلاغ، ووثق إيجابيات كاذبة بقبول مبرر أو إعداد أداة. فحص نشط قد ينشئ بيانات ويضغط نظامًا؛ جدول وحدود وبيانات وهمية ومراقبة شروط تشغيل.",
            "أداة لا تفهم منطق خصم موظفين أو ملكية طلب أو حد استرداد؛ فحص يدوي بأدوار وحسابات يغطي منطق عمل. وأداة قد تفوت مصادقة متعددة خطوات ورحلات معقدة. امزج آليًا سريعًا واسعًا ويدويًا عميقًا منطقيًا، ورتب إصلاحًا بأثر قابل استغلال فعلي لا لون تنبيه وحده.",
          ],
          en: [
            "Run ZAP on authorized QA with bounded crawl and active scan, review alerts by risk and confidence: missing header, cookie without HttpOnly, reflected input. Safely verify each important alert manually before reporting, and document false positives with justified acceptance or tool tuning. Active scanning may create data and load a system; schedule, limits, fake data, and monitoring are operating conditions.",
            "A tool does not understand employee discount logic, order ownership, or refund limits; manual checking with roles/accounts covers business logic. A tool may miss multi-step authentication and complex journeys. Mix fast broad automation with deep logical manual work, and rank fixes by actual exploitable impact, not alert color alone.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# فحص ZAP أساسي على QA مصرحة فقط، بتقرير للمراجعة اليدوية\nzap-baseline.py -t https://qa.sanad-store.example -r zap-report.html",
          explanation: {
            ar: "فحص أساسي سلبي غالبًا ينتج تقرير تنبيهات يتحقق يدويًا.",
            en: "Mostly passive baseline scan producing an alert report to verify manually.",
          },
          expectedOutput:
            "zap-report.html generated; alerts reviewed manually before reporting",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق يدويًا قبل بلاغ أداة",
            en: "Tip: verify manually before reporting a tool finding",
          },
          body: {
            ar: "تنبيه أداة فرضية؛ إعادة إنتاج آمنة صغيرة تحولها إلى دليل أو إيجابية كاذبة موثقة.",
            en: "A tool alert is a hypothesis; small safe reproduction turns it into evidence or documented false positive.",
          },
        },
      },
      {
        title: {
          ar: "بلاغ ثغرة مسؤول وإصلاح وتراجع أمان",
          en: "Responsible vulnerability report, fix, and security regression",
        },
        paragraphs: {
          ar: [
            "بلاغ أمان جيد: عنوان أثر، نطاق وبيئة وحسابات وهمية، خطوات آمنة صغيرة تعيد إنتاج، متوقع وفعلي، بيانات مسربة نوعًا لا نسخًا حقيقيًا، خطورة واحتمال، وإصلاح مقترح وفحص تراجع. لا توسع استغلالًا ولا تنزيل بيانات ولا نشر قبل إصلاح واتفاق إفصاح. هدفك إغلاق باب لا إثبات بطولة.",
            "بعد إصلاح، أعد حالة ثغرة نفسها وحالات جيران صلاحيات: مالك يصل، غير مالك يرفض، إدارة تصل بحسب دور، وبلا رمز يرفض. أضفها مجموعة تراجع أمان آلية حيث أمكن. إصلاح يغلق بابًا ويكسر وصولًا مشروعًا أو يفتح جارًا ليس إصلاحًا كاملًا.",
          ],
          en: [
            "A good security report: impact title, scope/environment/fake accounts, small safe reproduction steps, expected and actual, leaked data type not real copies, severity and likelihood, suggested fix and regression check. Do not expand exploitation, download data, or publish before fix and disclosure agreement. Your goal is closing a door, not proving heroics.",
            "After fix, rerun the vulnerability case and neighboring permission cases: owner accesses, non-owner rejected, admin accesses by role, no-token rejected. Add them to an automated security regression suite where possible. A fix closing one door while breaking legitimate access or opening a neighbor is not a complete fix.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Title: Customer can read another customer's order (IDOR)\nScope: QA, fake accounts Sara/Omar, order 102\nSteps: Sara token GET /api/orders/102\nExpected: 403/404 no data. Actual: 200 with Omar total.\nImpact: order privacy leak. Fix: server ownership check.\nRegression: owner pass, non-owner reject, no-token 401.",
          explanation: {
            ar: "بلاغ مسؤول بأثر وخطوات آمنة وإصلاح وتراجع بلا بيانات حقيقية.",
            en: "Responsible report with impact, safe steps, fix, regression, no real data.",
          },
          expectedOutput: "Security report ready for owner triage",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: خطورة بأثر واحتمال لا بلون أداة",
            en: "Note: severity by impact and likelihood, not tool color",
          },
          body: {
            ar: "تسريب طلبات كل عملاء بمعرف متسلسل حرج ولو بدا طلبًا واحدًا بسيطًا في أداة.",
            en: "Leaking all customers' orders by sequential id is critical even if one request looked simple in a tool.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص أمان بلا تصريح مكتوب ونطاق",
          en: "Mistake: security checking without written authorization and scope",
        },
        body: {
          ar: "مهنيًا وقانونيًا خارج اختبار. نظامك أو إذن صريح وبيئة وحسابات وحدود.",
          en: "Professionally and legally outside testing. Your system or explicit permission, environment, accounts, limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد أداة وحدها وإهمال منطق صلاحيات",
          en: "Mistake: relying on tool alone, neglecting permission logic",
        },
        body: {
          ar: "ZAP لا يفهم ملكية وخصم موظفين. يدوي بأدوار وحسابات يكمل آليًا واسعًا.",
          en: "ZAP does not understand ownership or employee discount. Manual roles/accounts complement broad automation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: توسيع استغلال وتنزيل بيانات لإثبات ثغرة",
          en: "Mistake: expanding exploitation and downloading data to prove a flaw",
        },
        body: {
          ar: "خطوة آمنة صغيرة وبيانات وهمية تكفي دليلًا. هدف إغلاق باب لا بطولة.",
          en: "A small safe step and fake data suffice as evidence. Goal is closing a door, not heroics.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة مخاطر متجر",
          en: "Exercise: store risk map",
        },
        prompt: {
          ar: "رتب ستة مخاطر OWASP لمتجر سند بأثر واحتمال، واختر فحصًا آمنًا مصرحًا لكل منها بحسابات وهمية.",
          en: "Rank six OWASP risks for Sanad Store by impact and likelihood, choose a safe authorized check for each with fake accounts.",
        },
        requirements: {
          ar: [
            "ترتيب مبرر بسياق متجر لا نسخ قائمة.",
            "فحص آمن ونطاق مصرح لكل خطر.",
          ],
          en: [
            "Ranking justified by store context, not list copying.",
            "Safe check and authorized scope per risk.",
          ],
        },
        hint: {
          ar: "طلبات ودفع وحسابات وقسائم أصول متجر حساسة.",
          en: "Orders, payment, accounts, coupons are sensitive store assets.",
        },
        solution: {
          language: "text",
          code: "1 Access control/IDOR 2 Auth/session 3 Injection\n4 XSS 5 CSRF 6 Config/leakage + outdated deps.\nChecks: two fake accounts, rate-limit, quote input QA,\ntag text comment, tokenless change, headers/cookies review.",
          explanation: {
            ar: "خريطة سياقية بفحوص آمنة مصرحة لكل خطر.",
            en: "Contextual map with safe authorized checks per risk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بلاغ وتراجع أمان",
          en: "Exercise: security report and regression",
        },
        prompt: {
          ar: "اكتب بلاغ ثغرة افتراضية: عميل عادي ينشئ قسيمة إدارة عبر API. عنوان أثر وخطوات آمنة ومتوقع وفعلي وإصلاح وتراجع جيران.",
          en: "Write a hypothetical vulnerability report: normal customer creates an admin coupon via API. Impact title, safe steps, expected/actual, fix, neighbor regression.",
        },
        requirements: {
          ar: ["بيانات وهمية ونطاق QA فقط.", "تراجع مالك وإدارة وبلا رمز معًا."],
          en: [
            "Fake data and QA scope only.",
            "Regression for owner, admin, and no-token together.",
          ],
        },
        hint: {
          ar: "صلاحية إنشاء قسيمة قرار خادم لا إخفاء زر إدارة.",
          en: "Coupon creation permission is a server decision, not hidden admin button.",
        },
        solution: {
          language: "text",
          code: "Title: Normal customer creates admin coupon via API.\nQA fake user POST /api/admin/coupons -> 201 (expected 403).\nImpact: unauthorized discounts/margin loss.\nFix: server role check. Regression: admin 201, user 403,\nno-token 401, owner coupon use still works.",
          explanation: {
            ar: "بلاغ أثر وخطوات آمنة وإصلاح وتراجع صلاحيات كامل.",
            en: "Impact report, safe steps, fix, full permission regression.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أمان صفة جودة تفحص دفاعيًا بتصريح مكتوب ونطاق وبيانات وهمية فقط.",
      "OWASP خريطة مخاطر ترتب بسياق منتج، وتحكم وصول يتصدر متجرًا.",
      "حقن وXSS وCSRF آليات ودفاعات وفحوص آمنة مختلفة لا تخلط.",
      "ZAP مساعد آلي واسع، ويدوي بأدوار يغطي منطق صلاحيات وعمل.",
      "بلاغ مسؤول صغير آمن وإصلاح وتراجع جيران يغلق بابًا بلا بطولة.",
    ],
    takeawaysEn: [
      "Security is a quality attribute checked defensively only with written authorization, scope, fake data.",
      "OWASP is a risk map ranked by product context; access control leads for a store.",
      "Injection, XSS, CSRF are different mechanisms, defenses, and safe checks; do not mix.",
      "ZAP is a broad automated assistant; manual roles cover permission and business logic.",
      "Small safe responsible report, fix, and neighbor regression close a door without heroics.",
    ],
    glossary: [
      {
        term: "OWASP",
        definition: {
          ar: "منظمة ومشاريع مفتوحة لأمان تطبيقات ويب وقائمة مخاطر شائعة.",
          en: "Open web application security organization/projects and common-risk list.",
        },
      },
      {
        term: "تحكم وصول مكسور (Broken Access Control)",
        definition: {
          ar: "وصول مستخدم لبيانات أو أفعال بلا ملكية أو صلاحية.",
          en: "User accessing data or actions without ownership or permission.",
        },
      },
      {
        term: "الحقن (Injection)",
        definition: {
          ar: "إدخال يفسر كأمر في قاعدة أو نظام بدل بيانات.",
          en: "Input interpreted as command in database/system instead of data.",
        },
      },
      {
        term: "برمجة عبر مواقع (XSS)",
        definition: {
          ar: "إدخال يعرض كسكريبت في متصفح ضحية.",
          en: "Input rendered as script in a victim's browser.",
        },
      },
      {
        term: "تزوير طلب عبر مواقع (CSRF)",
        definition: {
          ar: "طلب مزور من موقع آخر يستغل جلسة مسجلة لضحية.",
          en: "Forged request from another site abusing a victim's logged-in session.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import os, requests\n\nheaders = {"Authorization": f"Bearer {os.environ[\'SARA_TEST_TOKEN\']}"}\nresponse = requests.get("https://qa.sanad-store.example/api/orders/102", headers=headers)\nassert response.status_code in (403, 404)\nassert "Omar" not in response.text\nprint("access control PASS")',
    quiz: [
      {
        questionAr: "سارة قرأت طلب عمر بتغيير معرف في API. الخطر والدفاع؟",
        questionEn:
          "Sara read Omar's order by changing id in API. Risk and defense?",
        optionsAr: [
          "XSS؛ ترميز إخراج فقط",
          "أداء؛ كاش أسرع",
          "توافق؛ متصفح آخر",
          "IDOR تحكم وصول؛ فحص ملكية على خادم لكل طلب",
        ],
        optionsEn: [
          "XSS; output encoding only",
          "Performance; faster cache",
          "Compatibility; another browser",
          "IDOR access control; server ownership check per request",
        ],
        answer: 3,
        explanationAr: "ملكية مورد قرار خادم لا إخفاء رابط واجهة.",
        explanationEn:
          "Resource ownership is a server decision, not UI link hiding.",
      },
      {
        questionAr: "بحث بعلامة اقتباس كشف خطأ SQL داخلي. متهم ودفاع أول؟",
        questionEn:
          "Search with a quote revealed internal SQL error. Suspect and first defense?",
        optionsAr: [
          "حقن محتمل؛ استعلامات معاملة وخطأ عام بلا تتبع",
          "CSRF؛ رمز طلب فقط",
          "ذروة أداء؛ مستخدمون أكثر",
          "إتاحة؛ تباين لون",
        ],
        optionsEn: [
          "Possible injection; parameterized queries and generic error, no trace",
          "CSRF; request token only",
          "Performance spike; more users",
          "Accessibility; color contrast",
        ],
        answer: 0,
        explanationAr:
          "إدخال يصل استعلامًا كأمر خطر حقن، ودفاعه فصل بيانات عن أمر.",
        explanationEn:
          "Input reaching query as command is injection risk; defense separates data from command.",
      },
      {
        questionAr: "ZAP لم يجد مشكلة خصم موظفين يستخدمه عميل عادي. الاستنتاج؟",
        questionEn:
          "ZAP found no issue with employee discount used by normal customer. Conclusion?",
        optionsAr: [
          "لا ثغرة قطعًا",
          "أداة لا تفهم منطق عمل؛ فحص يدوي بأدوار مطلوب",
          "احذف خصم موظفين",
          "ZAP يغني عن كل أمان",
        ],
        optionsEn: [
          "Certainly no vulnerability",
          "Tool does not understand business logic; manual role checking required",
          "Delete employee discount",
          "ZAP replaces all security",
        ],
        answer: 1,
        explanationAr: "آلي واسع ويدوي منطقي طبقتان متكاملتان لا بديلان.",
        explanationEn:
          "Broad automation and logical manual work are complementary layers, not substitutes.",
      },
      {
        questionAr:
          "وجدت ثغرة في نظام لا تملكه بلا إذن أثناء فضول. إجراء مهني؟",
        questionEn:
          "You found a flaw in a system you do not own, without permission, out of curiosity. Professional action?",
        optionsAr: [
          "نزّل بيانات لإثبات خطورة",
          "انشر تفاصيل فورًا",
          "توقف ولا توسع، وبلاغ مسؤول عبر قناة مالك دون استغلال",
          "جرّب حسابات أخرى",
        ],
        optionsEn: [
          "Download data to prove severity",
          "Publish details immediately",
          "Stop, do not expand, responsible report via owner channel without exploitation",
          "Try other accounts",
        ],
        answer: 2,
        explanationAr: "تصريح ونطاق وحدود شروط اختبار أمان مهني وقانوني.",
        explanationEn:
          "Authorization, scope, limits condition professional and legal security testing.",
      },
    ],
  },
  {
    slug: "accessibility-testing-wcag-axe-keyboard-screen-reader",
    titleAr: "اختبار الإتاحة (Accessibility) وWCAG: منتج يستخدمه الجميع",
    titleEn: "Accessibility testing and WCAG: a product everyone can use",
    summaryAr:
      "الإتاحة (Accessibility) أن يستخدم منتجك من لا يرى شاشة أو لا يستخدم فأرة أو يحتاج تباينًا أو حركة أقل. معايير WCAG بمبادئ قابلة للإدراك والتشغيل والفهم والمتانة (POUR) إطار فحص، وأداة axe تكشف آليًا جزءًا، ولوحة مفاتيح وقارئ شاشة وتكبير وتباين يكشفون تجربة حقيقية. نفحص رحلة شراء متجر سند عربية RTL بلا فأرة وبقارئ شاشة وتباين وتركيز ظاهر.",
    summaryEn:
      "Accessibility means your product can be used by someone who cannot see the screen, cannot use a mouse, or needs contrast or reduced motion. WCAG principles—perceivable, operable, understandable, robust (POUR)—frame checking; axe tooling detects part automatically, while keyboard, screen reader, zoom, and contrast reveal real experience. We check an Arabic RTL Sanad Store purchase journey without a mouse, with screen reader, contrast, and visible focus.",
    duration: "85 دقيقة",
    source: "https://www.w3.org/WAI/WCAG22/quickref/",
    prerequisitesAr: [
      "الدروس السابقة: محددات دلالية، وتوافق شاشات، وأنواع غير وظيفية.",
      "مثالنا الجاري: رحلة شراء عربية RTL في متجر سند بلوحة مفاتيح وقارئ شاشة.",
    ],
    prerequisitesEn: [
      "Previous lessons: semantic locators, screen compatibility, non-functional types.",
      "Running example: Arabic RTL purchase journey in Sanad Store with keyboard and screen reader.",
    ],
    objectivesAr: [
      "شرح مبادئ WCAG الأربعة POUR بأمثلة متجر قابلة للفحص.",
      "إكمال رحلة شراء بلوحة مفاتيح فقط وتركيز ظاهر وترتيب منطقي.",
      "فحص قارئ شاشة لأسماء عناصر وعناوين ونماذج ورسائل خطأ.",
      "استخدام axe آليًا وقراءة حدوده وما لا يكشفه من تجربة.",
      "قياس تباين وتكبير وهدف لمس وحركة مخفضة بمعايير عملية.",
    ],
    objectivesEn: [
      "Explain WCAG's four POUR principles with checkable store examples.",
      "Complete a purchase journey keyboard-only with visible focus and logical order.",
      "Check screen reader names, headings, forms, and error messages.",
      "Use axe automatically and read its limits and what experience it cannot reveal.",
      "Measure contrast, zoom, tap target, and reduced motion with practical criteria.",
    ],
    explanationAr: [
      "مبادئ WCAG الأربعة: قابل للإدراك (Perceivable) محتوى يصل بحواس بديلة كنص بديل وتباين، قابل للتشغيل (Operable) بلوحة مفاتيح ووقت كافٍ وبلا وميض خطر، قابل للفهم (Understandable) لغة وملاحة ورسائل متسقة، ومتين (Robust) كود دلالي تفهمه تقنيات مساعدة حالية ومستقبلية. مستويات A وAA وAAA درجات مطابقة؛ AA هدف شائع عملي وقانوني في سياقات كثيرة، لا ادعاء كمال تجربة.",
      "لوحة مفاتيح اختبار كاشف: Tab ينقل تركيزًا بترتيب منطقي، Shift+Tab يرجع، Enter وSpace يفعلان، Esc يغلق حوارًا ويعيد تركيزًا لمكانه، ومؤشر تركيز ظاهر دائمًا لا يختفي. فخ تركيز (Focus Trap) في حوار دفع لا يخرج، أو زر لا يصل إليه Tab، عيب يمنع شراء كاملًا لمستخدم بلا فأرة. افحص رحلة كاملة بلا لمس فأرة وسجل كل تعثر.",
      "قارئ شاشة (Screen Reader) ينطق بنية ودلالة: عناوين مرتبة، روابط وصفية لا «اضغط هنا»، حقول بتسميات مرتبطة، صور ببديل نصي ذي معنى أو زخرفية مخفية، ورسائل خطأ ونجاح تعلن لا تظهر بصريًا فقط. HTML دلالي صحيح أساس؛ ARIA يصلح ما لا يعبر عنه HTML ولا يصلح بنية فاسدة بسحر. قاعدة: عنصر أصلي صحيح قبل دور ARIA مخصص.",
      "أداة axe تفحص آليًا قواعد قابلة حسابيًا: تباين، تسميات مفقودة، معرفات مكررة، أدوار خاطئة، فتكشف جزءًا مهمًا بسرعة في CI. لكنها لا تحكم هل نص بديل مفيد، أو ترتيب تركيز منطقي، أو رسالة خطأ مفهومة، أو رحلة قابلة إكمال فعلًا. آلي أولًا لالتقاط واضح، ويدوي لوحة وقارئ وتكبير لتجربة؛ إتاحة بلا مستخدمين ذوي إعاقة في بحث واختبار تبقى افتراضًا يحتاج تصحيحًا.",
    ],
    explanationEn: [
      "WCAG's four principles: perceivable—content reaches alternative senses like alt text and contrast; operable—keyboard, enough time, no dangerous flashing; understandable—consistent language, navigation, messages; robust—semantic code assistive technologies current and future understand. Levels A, AA, AAA are conformance grades; AA is a common practical and legal target in many contexts, not a claim of perfect experience.",
      "Keyboard is a revealing test: Tab moves focus logically, Shift+Tab back, Enter/Space activate, Esc closes a dialog and returns focus to its place, and a focus indicator is always visible, never disappearing. A focus trap in a payment dialog with no exit, or a button Tab cannot reach, is a defect blocking a whole purchase for a mouseless user. Check a full journey without touching the mouse and record every stumble.",
      "A screen reader speaks structure and semantics: ordered headings, descriptive links not 'click here', fields with associated labels, images with meaningful alt text or decorative hidden, and error/success messages announced, not only visual. Correct semantic HTML is the foundation; ARIA fixes what HTML cannot express and does not magically repair broken structure. Rule: correct native element before custom ARIA role.",
      "The axe tool automatically checks computable rules: contrast, missing labels, duplicate ids, wrong roles, catching an important part quickly in CI. But it cannot judge whether alt text is useful, focus order logical, error message understandable, or a journey truly completable. Automated first for the obvious, manual keyboard/screen-reader/zoom for experience; accessibility without disabled users in research and testing remains an assumption needing correction.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — شراء بلوحة مفاتيح فقط",
          en: "Start here: an easy example first — purchase by keyboard only",
        },
        paragraphs: {
          ar: [
            "ضع فأرتك جانبًا: Tab عبر صفحة منتج وسلة ودفع متجر سند، فعّل بـEnter، ولاحظ مؤشر تركيز وترتيب تنقل. أي زر لا تصل إليه أو تركيز يختفي أو حوار يحبس تركيزًا عيب إتاحة يمنع رحلة، لا ملاحظة شكلية. سجل خطوات تعثر بدقة صفحة وعنصر ومتوقع.",
            "شرح سطرًا سطرًا للأتمتة المساعدة: (1) goto يفتح سلة QA. (2) keyboard.press Tab ينقل تركيزًا لأول عنصر تفاعلي. (3) تقييم document.activeElement يقرأ عنصرًا مركزًا حاليًا واسمه. (4) assert اسم مركز ليس فارغًا، فتركيز على عنصر بلا اسم مفهوم مشكلة قارئ ولوحة. أتمتة تساعد رصد ترتيب وتركيز، وحكم منطقيته وتجربته يدوي بشري.",
          ],
          en: [
            "Put your mouse aside: Tab through Sanad Store product, cart, and checkout, activate with Enter, watch focus indicator and navigation order. Any unreachable button, disappearing focus, or dialog trapping focus is an accessibility defect blocking a journey, not a style note. Record stumble steps precisely by page, element, and expected.",
            "Line by line for assisting automation: (1) goto opens QA cart. (2) keyboard.press Tab moves focus to first interactive element. (3) Evaluating document.activeElement reads currently focused element and its name. (4) assert focused name is not empty; focus on an element with no understandable name is a reader/keyboard problem. Automation helps observe order and focus; judging logic and experience is human manual work.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def test_keyboard_focus_has_name(page):\n    page.goto(\"https://qa.sanad-store.example/cart\")\n    page.keyboard.press(\"Tab\")\n    focused = page.evaluate(\"document.activeElement?.getAttribute('aria-label') || document.activeElement?.textContent?.trim()\")\n    assert focused\n    print(\"focused:\", focused)\n\n# Toy page stand-in so this sketch runs alone; production passes a Playwright page.\nclass FakeKeyboard:\n    def press(self, key): pass\nclass FakePage:\n    keyboard = FakeKeyboard()\n    def goto(self, url): pass\n    def evaluate(self, script): return \"إتمام الشراء\"\ntest_keyboard_focus_has_name(FakePage())",
          explanation: {
            ar: "تركيز لوحة مفاتيح على عنصر باسم مفهوم لا فراغ صامت.",
            en: "Keyboard focus lands on an element with understandable name, not silent emptiness.",
          },
          expectedOutput: "focused: إتمام الشراء",
        },
        table: {
          title: {
            ar: "قرار: مبدأ WCAG وفحص متجر",
            en: "Decision: WCAG principle and store check",
          },
          headers: {
            ar: ["المبدأ", "فحص عملي", "عيب مثال"],
            en: ["Principle", "Practical check", "Example defect"],
          },
          rows: [
            {
              cellsAr: [
                "قابل للإدراك",
                "تباين ونص بديل وتكبير 200%",
                "سعر رمادي فاتح على أبيض لا يقرأ",
              ],
              cellsEn: [
                "Perceivable",
                "Contrast, alt text, 200% zoom",
                "Light gray price on white unreadable",
              ],
            },
            {
              cellsAr: [
                "قابل للتشغيل",
                "لوحة مفاتيح وتركيز وهدف لمس ووقت",
                "زر دفع لا يصل إليه Tab",
              ],
              cellsEn: [
                "Operable",
                "Keyboard, focus, tap target, time",
                "Checkout button unreachable by Tab",
              ],
            },
            {
              cellsAr: [
                "قابل للفهم",
                "لغة ورسائل خطأ وملاحة متسقة",
                "خطأ أحمر بلا نص يشرح إصلاحًا",
              ],
              cellsEn: [
                "Understandable",
                "Language, error messages, consistent navigation",
                "Red error with no text explaining fix",
              ],
            },
            {
              cellsAr: [
                "متين",
                "HTML دلالي وأدوار وأسماء قارئ",
                "زر بصورة بلا اسم مفهوم",
              ],
              cellsEn: [
                "Robust",
                "Semantic HTML, roles, reader names",
                "Image button with no understandable name",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إتاحة جودة منتج لا إضافة خيرية",
            en: "Note: accessibility is product quality, not a charitable add-on",
          },
          body: {
            ar: "مستخدم لا يكمل شراءً لعيب تركيز أو اسم خسارة عمل وحق وصول معًا.",
            en: "A user unable to complete purchase due to focus or name defect is business loss and access-right loss together.",
          },
        },
      },
      {
        title: {
          ar: "axe آليًا وقارئ شاشة يدويًا: نصفان يكملان",
          en: "Axe automatically, screen reader manually: two halves completing",
        },
        paragraphs: {
          ar: [
            "شغّل axe على صفحات حرجة في CI: دخول ومنتج وسلة ودفع، وعالج انتهاكات تباين وتسمية ودور كعيوب لا تحذيرات تتجاهل. ثم قارئ شاشة يدويًا على رحلة: عناوين تقفز بمنطق، حقول تنطق تسميات وخطأ، زر إضافة ينطق اسمًا وسياق منتج، ورسالة نجاح تعلن. آلي يلتقط حسابيًا، ويدوي يحكم معنى وتجربة.",
            "نص بديل صورة منتج مفيد يصف ما يحتاجه قرار شراء لا «صورة» أو اسم ملف، وصورة زخرفية تخفى عن قارئ حتى لا تزحم. رابط «المزيد» مكرر بلا سياق يضيع قارئًا يجمع روابط؛ رابط وصفي أو تسمية سياقية تصلح. هذه أحكام معنى لا تحسمها أداة.",
          ],
          en: [
            "Run axe on critical pages in CI: login, product, cart, checkout, and treat contrast/label/role violations as defects, not ignored warnings. Then screen reader manually on a journey: headings jump logically, fields speak labels and errors, add button speaks name and product context, success message announces. Automated catches computable; manual judges meaning and experience.",
            "Useful product image alt text describes what a purchase decision needs, not 'image' or filename; decorative images hide from reader to avoid clutter. Repeated 'more' links without context lose a reader collecting links; descriptive link or contextual label fixes it. These meaning judgments no tool settles.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// فحص axe آلي على صفحة سلة QA داخل اختبار Playwright\nimport AxeBuilder from '@axe-core/playwright';\n\nconst results = await new AxeBuilder({ page })\n  .withTags(['wcag2a', 'wcag2aa'])\n  .analyze();\nconsole.log('violations:', results.violations.length);",
          explanation: {
            ar: "فحص axe بوسوم WCAG A وAA على صفحة حرجة في CI.",
            en: "Axe scan with WCAG A/AA tags on a critical page in CI.",
          },
          expectedOutput: "violations: 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: HTML دلالي قبل ARIA",
            en: "Tip: semantic HTML before ARIA",
          },
          body: {
            ar: "زر وحقل وعنوان أصلي صحيح يعمل مع تقنيات مساعدة؛ ARIA فوق بنية فاسدة يزيد غموضًا.",
            en: "Correct native button, field, and heading work with assistive tech; ARIA over broken structure adds ambiguity.",
          },
        },
      },
      {
        title: {
          ar: "تباين وتكبير وحركة: حدود حسية عملية",
          en: "Contrast, zoom, motion: practical sensory limits",
        },
        paragraphs: {
          ar: [
            "تباين نص عادي هدف AA شائع نسبة 4.5 إلى 1 على الأقل، ونص كبير 3 إلى 1، ولا يعتمد معنى على لون وحده: خطأ أحمر يحتاج نصًا وأيقونة أو وصفًا لمن لا يميز لونًا. تكبير 200% بلا قص أو تمرير أفقي مزدوج لمعظم محتوى، وهدف لمس كافٍ، وحركة وامضة أو منزلقة تحترم تفضيل حركة مخفضة (Reduced Motion) ولا تحبس محتوى.",
            "افحص بظروف واقعية: شاشة هاتف تحت إضاءة، خط عربي صغير، تكبير متصفح، ووضع حركة مخفضة. إتاحة على شاشة مطور مثالية بلا ظروف مستخدم افتراض آخر. وثق نسبة تباين مقاسة وعرض تكبير وعنصرًا متأثرًا في بلاغ، لا «يبدو فاتحًا» انطباعًا.",
          ],
          en: [
            "Normal text contrast AA target commonly at least 4.5:1, large text 3:1, and meaning never relies on color alone: red error needs text and icon/description for someone not distinguishing color. Zoom 200% without clipping or double horizontal scroll for most content, sufficient tap target, and flashing/sliding motion respecting reduced-motion preference and not trapping content.",
            "Check in realistic conditions: phone screen under light, small Arabic font, browser zoom, reduced-motion mode. Accessibility on an ideal developer screen without user conditions is another assumption. Document measured contrast ratio, zoom level, and affected element in a report, not 'looks light' impression.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def contrast_ratio(lighter, darker):\n    return (lighter + 0.05) / (darker + 0.05)\n\n# مثال قيم إضاءة نسبية لنص داكن على خلفية فاتحة\nratio = contrast_ratio(1.0, 0.05)\nprint(round(ratio, 1), "pass AA" if ratio >= 4.5 else "fail AA")',
          explanation: {
            ar: "نسبة تباين مقاسة تقارن بهدف AA لنص عادي.",
            en: "Measured contrast ratio compared with AA normal-text target.",
          },
          expectedOutput: "10.5 pass AA",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لون وحده لا يحمل معنى",
            en: "Warning: color alone must not carry meaning",
          },
          body: {
            ar: "خطأ أو نجاح أو حالة طلب يحتاج نصًا أو أيقونة أو نمطًا إضافيًا لمن لا يميز لونًا.",
            en: "Error, success, or order status needs text, icon, or pattern in addition for someone not distinguishing color.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: axe أخضر يعني إتاحة كاملة",
          en: "Mistake: green axe means complete accessibility",
        },
        body: {
          ar: "آلي يلتقط حسابيًا فقط. لوحة وقارئ وتكبير ومعنى نص بديل يدويًا ومستخدمون فعليون.",
          en: "Automated catches computable only. Keyboard, reader, zoom, alt meaning manually and real users.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تركيز مخفي أو ترتيب قافز",
          en: "Mistake: hidden focus or jumping order",
        },
        body: {
          ar: "مستخدم لوحة يضيع رحلة كاملة. مؤشر ظاهر وترتيب منطقي وإعادة تركيز بعد حوار.",
          en: "Keyboard user loses a whole journey. Visible indicator, logical order, focus return after dialog.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ARIA فوق بنية دلالية فاسدة",
          en: "Mistake: ARIA over broken semantic structure",
        },
        body: {
          ar: "عنصر أصلي صحيح أولًا؛ ARIA يصلح نقص تعبير لا فساد أساس.",
          en: "Correct native element first; ARIA fixes expression gaps, not broken foundation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رحلة لوحة مفاتيح كاملة",
          en: "Exercise: full keyboard journey",
        },
        prompt: {
          ar: "أكمل دخولًا وسلة ودفعًا تجريبيًا بلوحة مفاتيح فقط، وسجل كل تعثر تركيز أو ترتيب أو حوار بصفحة وعنصر ومتوقع وفعلي.",
          en: "Complete login, cart, and test checkout keyboard-only; record every focus/order/dialog stumble by page, element, expected, actual.",
        },
        requirements: {
          ar: [
            "لا فأرة إطلاقًا أثناء رحلة.",
            "مؤشر تركيز وترتيب منطقي ملاحظان صراحة.",
          ],
          en: [
            "No mouse at all during journey.",
            "Focus indicator and logical order explicitly observed.",
          ],
        },
        hint: {
          ar: "Tab وShift+Tab وEnter وEsc أدوات رحلة كاملة.",
          en: "Tab, Shift+Tab, Enter, Esc are full-journey tools.",
        },
        solution: {
          language: "text",
          code: "Login: labels reachable, focus visible, Enter submits.\nCart: coupon field then apply then checkout in logical order.\nDialog: Esc closes, focus returns to checkout button.\nDefect example: delete icon unreachable by Tab -> report.",
          explanation: {
            ar: "رحلة لوحة كاملة بتعثرات مسجلة قابلة إصلاح وتراجع.",
            en: "Full keyboard journey with recorded stumbles, fixable and regressable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: axe وقارئ على سلة",
          en: "Exercise: axe and screen reader on cart",
        },
        prompt: {
          ar: "شغّل axe على سلة QA ووثق انتهاكات، ثم قارئ شاشة على عناوين وحقول وأزرار ورسالة خطأ، وفرّق ما وجده كل منهما.",
          en: "Run axe on QA cart and document violations, then screen reader on headings, fields, buttons, error message; distinguish what each found.",
        },
        requirements: {
          ar: [
            "انتهاكات آلية بعنصر وقاعدة WCAG.",
            "ملاحظة معنى يدوية لا تحسمها أداة.",
          ],
          en: [
            "Automated violations by element and WCAG rule.",
            "Manual meaning note a tool cannot settle.",
          ],
        },
        hint: {
          ar: "نص بديل وسياق رابط ورسالة معلنة أحكام معنى.",
          en: "Alt text, link context, announced message are meaning judgments.",
        },
        solution: {
          language: "text",
          code: "Axe: contrast 3.8:1 on price (AA fail), missing label coupon.\nReader: add buttons all announce 'add' with no product context;\nerror appears visually but is not announced. Fix labels,\ncontext names, live announcement; rerun both.",
          explanation: {
            ar: "آلي حسابي ويدوي معنى يكملان صورة إتاحة حقيقية.",
            en: "Automated computable and manual meaning complete a real accessibility picture.",
          },
        },
      },
    ],
    takeawaysAr: [
      "WCAG مبادئ إدراك وتشغيل وفهم ومتانة، وAA هدف عملي شائع.",
      "لوحة مفاتيح وتركيز ظاهر وترتيب منطقي رحلة كاملة بلا فأرة.",
      "قارئ شاشة يحكم أسماء وعناوين ونماذج ورسائل معلنة ومعنى بديل.",
      "axe يلتقط حسابيًا في CI ولا يغني عن تجربة يدوية ومستخدمين فعليين.",
      "تباين وتكبير وهدف لمس وحركة مخفضة حدود حسية تقاس وتوثق.",
    ],
    takeawaysEn: [
      "WCAG principles perceivable, operable, understandable, robust; AA a common practical target.",
      "Keyboard, visible focus, logical order: a full journey without a mouse.",
      "Screen reader judges names, headings, forms, announced messages, alt meaning.",
      "Axe catches computable in CI and does not replace manual experience and real users.",
      "Contrast, zoom, tap target, reduced motion are measured documented sensory limits.",
    ],
    glossary: [
      {
        term: "الإتاحة (Accessibility)",
        definition: {
          ar: "قدرة مستخدمين متنوعي حواس وقدرات على إكمال مهام منتج.",
          en: "Ability of users with varied senses/abilities to complete product tasks.",
        },
      },
      {
        term: "WCAG",
        definition: {
          ar: "إرشادات إتاحة محتوى ويب بمبادئ ومستويات مطابقة A وAA وAAA.",
          en: "Web content accessibility guidelines with principles and A/AA/AAA levels.",
        },
      },
      {
        term: "قارئ الشاشة (Screen Reader)",
        definition: {
          ar: "تقنية مساعدة تنطق بنية ودلالة محتوى وعناصر تفاعلية.",
          en: "Assistive technology speaking content structure, semantics, interactive elements.",
        },
      },
      {
        term: "مؤشر التركيز (Focus Indicator)",
        definition: {
          ar: "علامة بصرية تظهر عنصر لوحة مفاتيح الحالي بوضوح.",
          en: "Visual marker clearly showing current keyboard element.",
        },
      },
      {
        term: "نسبة التباين (Contrast Ratio)",
        definition: {
          ar: "قياس فرق إضاءة نص وخلفية يقارن بهدف قراءة.",
          en: "Measured text/background luminance difference compared with readability target.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'def test_keyboard_focus_has_name(page):\n    page.goto("https://qa.sanad-store.example/cart")\n    page.keyboard.press("Tab")\n    focused = page.evaluate("document.activeElement?.getAttribute(\'aria-label\') || document.activeElement?.textContent?.trim()")\n    assert focused\n    print("focused:", focused)',
    quiz: [
      {
        questionAr: "axe أخضر لكن زر دفع لا يصل إليه Tab. الحكم؟",
        questionEn:
          "Axe green but checkout button unreachable by Tab. Verdict?",
        optionsAr: [
          "فشل إتاحة تشغيل؛ آلي لا يغني عن لوحة يدوية",
          "إتاحة كاملة مثبتة",
          "عيب شكل فقط",
          "احذف زر دفع",
        ],
        optionsEn: [
          "Operable accessibility failure; automation does not replace manual keyboard",
          "Complete accessibility proven",
          "Style defect only",
          "Delete checkout button",
        ],
        answer: 0,
        explanationAr:
          "رحلة قابلة إكمال بلوحة تجربة لا تحسمها قواعد حسابية وحدها.",
        explanationEn:
          "Keyboard-completable journey is experience computable rules alone cannot settle.",
      },
      {
        questionAr: "خطأ نموذج يظهر أحمر فقط بلا نص ولا إعلان قارئ. مشاكل؟",
        questionEn:
          "Form error appears red only, no text, no reader announcement. Problems?",
        optionsAr: [
          "لا مشكلة، أحمر واضح للجميع",
          "معنى بلون وحده ورسالة غير مفهومة ولا معلنة",
          "يحتاج لونًا أقوى فقط",
          "عيب أداء",
        ],
        optionsEn: [
          "No problem, red is clear to everyone",
          "Meaning by color alone; message not understandable or announced",
          "Only needs stronger color",
          "Performance defect",
        ],
        answer: 1,
        explanationAr:
          "إدراك وفهم ومتانة تتطلب نصًا وسياقًا وإعلانًا لا لونًا وحده.",
        explanationEn:
          "Perceivable, understandable, robust require text, context, announcement, not color alone.",
      },
      {
        questionAr: "زر بصورة بلا اسم مفهوم لقارئ شاشة. إصلاح أول؟",
        questionEn:
          "Image button with no understandable screen-reader name. First fix?",
        optionsAr: [
          "لون صورة أجمل",
          "إخفاؤه عن قارئ دائمًا",
          "عنصر زر أصلي باسم وصفي سياقي واضح",
          "نوم ثابت أطول",
        ],
        optionsEn: [
          "Prettier image color",
          "Always hide it from reader",
          "Native button element with clear contextual descriptive name",
          "Longer fixed sleep",
        ],
        answer: 2,
        explanationAr: "دلالة أصلية واسم معنى أساس تشغيل ومتانة.",
        explanationEn:
          "Native semantics and meaningful name are operable/robust foundation.",
      },
      {
        questionAr: "تباين نص عادي 3.8:1 وهدف AA. الحكم والإجراء؟",
        questionEn:
          "Normal text contrast 3.8:1, AA target. Verdict and action?",
        optionsAr: [
          "ناجح لأن رقم قريب",
          "احذف نصًا",
          "كبّر خطًا فقط بلا قياس",
          "فشل AA دون 4.5:1؛ غمّق نصًا أو فتّح خلفية وقس مجددًا",
        ],
        optionsEn: [
          "Pass because number is close",
          "Delete the text",
          "Only enlarge font, no measurement",
          "AA fail below 4.5:1; darken text or lighten background and remeasure",
        ],
        answer: 3,
        explanationAr: "تباين يقاس بهدف معلن ويوثق بعنصر ونسبة.",
        explanationEn:
          "Contrast is measured against a declared target, documented by element and ratio.",
      },
    ],
  },
  {
    slug: "exploratory-usability-uat-bdd-acceptance",
    titleAr:
      "استكشافي وقابلية استخدام وقبول مستخدم (Exploratory, Usability & UAT)",
    titleEn: "Exploratory, usability, and user acceptance testing",
    summaryAr:
      "بعض جودة لا تراها حالة مكتوبة: مستخدم يضيع، رسالة تربك، رحلة طويلة بلا سبب. اختبار استكشافي بميثاق يصطاد مجهولًا، وقابلية استخدام (Usability) تقيس إكمال مهمة وزمنًا وأخطاء ورضًا بمستخدمين ممثلين، وقبول مستخدم (UAT) يحكم معايير عمل بلغة سيناريوهات BDD معطى-عندما-عندئذ (Given-When-Then). نربطها برحلة شراء متجر سند دون خلط رأي شخصي بدليل مستخدم.",
    summaryEn:
      "Some quality written cases cannot see: a user gets lost, a message confuses, a journey is long for no reason. Charter exploratory testing hunts the unknown, usability measures task completion, time, errors, and satisfaction with representative users, and user acceptance testing judges business criteria in BDD Given-When-Then scenarios. We connect them to a Sanad Store purchase journey without mixing personal opinion with user evidence.",
    duration: "85 دقيقة",
    source: "https://www.nngroup.com/articles/usability-testing-101/",
    prerequisitesAr: [
      "الدروس السابقة: استكشافي بميثاق، وقبول ومعايير قبول، وإتاحة وتوافق.",
      "مثالنا الجاري: متسوق عربي أول مرة يشتري بقسيمة من متجر سند.",
    ],
    prerequisitesEn: [
      "Previous lessons: charter exploratory, acceptance and criteria, accessibility and compatibility.",
      "Running example: first-time Arabic shopper buying with a coupon from Sanad Store.",
    ],
    objectivesAr: [
      "تصميم جلسة استكشافية بميثاق وحد زمن وملاحظات وتقرير قابل بناء.",
      "تخطيط اختبار قابلية استخدام بمهام ومستخدمين ممثلين ومقاييس إكمال وزمن وخطأ.",
      "التمييز بين ملاحظة مستخدم ورأي مختبر وتوصية تصميم مدعومة بدليل.",
      "كتابة معايير قبول BDD بسيناريوهات معطى-عندما-عندئذ قابلة فحص وأتمتة.",
      "إدارة قبول مستخدم UAT ببيانات وبيئة ومعايير اعتماد وقرار موثق.",
    ],
    objectivesEn: [
      "Design an exploratory session with charter, timebox, notes, and actionable report.",
      "Plan usability testing with tasks, representative users, completion/time/error measures.",
      "Distinguish user observation, tester opinion, and evidence-backed design recommendation.",
      "Write BDD acceptance criteria in Given-When-Then scenarios, checkable and automatable.",
      "Manage UAT with data, environment, sign-off criteria, and documented decision.",
    ],
    explanationAr: [
      "استكشافي ناضج ليس تجولًا؛ ميثاق يحدد منطقة وهدفًا ومخاطر، وحد زمن، وبيانات وبيئة، وملاحظات تركيبات ونتائج وأدلة، وتقرير تغطية وعيوب وأسئلة وحالات جديدة. قوته تعلم أثناء تنفيذ وتعديل اتجاه بحسب إشارة: قسيمة تكدس بغرابة تقود فحص حدود واسترداد وإلغاء. ضعفه اعتماد على مهارة منفذ وصعوبة إعادة دقيقة، فيكمل حالات مكتوبة لا يحل محلها في تراجع حرج.",
      "قابلية استخدام (Usability) تقاس بمستخدمين ممثلين يؤدون مهام واقعية دون مساعدة مصممة: اشتر منتجًا بقسيمة، أعد منتجًا، غير عنوانًا. مقاييس: نسبة إكمال مهمة، زمن، أخطاء وتعثرات، ورضا بعد مهمة، مع ملاحظات نوعية أين ضاع ولماذا. خمسة مستخدمين ممثلين يكشفون كثيرًا من مشاكل كبرى مبكرًا في دراسات عملية، لكن عينة صغيرة لا تثبت نسب سكان ولا تغني عن تنوع إتاحة ولغة وجهاز.",
      "ملاحظة مستخدم دليل، ورأي مختبر فرضية، وتوصية تصميم قرار يحتاج موازنة. «ثلاثة من خمسة لم يجدوا قسيمة قبل دفع وأكملوا بمساعدة» ملاحظة قوية؛ «أظن الزر يجب أن يكون أخضر» رأي. تقرير قابلية استخدام يرتب مشاكل بشدة وتكرار وأثر مهمة، ويربط كل توصية بدليل جلسة لا ذوق. احترام مشارك وموافقة وتسجيل وخصوصية شروط أخلاقية قبل أي جلسة.",
      "قبول مستخدم (UAT) تحقق عمل رسمي بمعايير قبول متفق عليها قبل بناء، غالبًا بسيناريوهات BDD: معطى حالة، عندما فعل، عندئذ نتيجة قابلة ملاحظة. لغة عمل مشتركة تربط مالكًا ومطورًا ومختبرًا، وقد تؤتمت سيناريوهات مختارة بأدوات Gherkin دون تحويل كل قبول إلى أتمتة هشة. اعتماد UAT قرار موثق بمخاطر متبقية وبيانات وبيئة ممثلة، لا توقيع مجاملة نهاية مشروع.",
    ],
    explanationEn: [
      "Mature exploratory is not wandering; a charter defines area, goal, risks, timebox, data/environment, combination/result/evidence notes, and a coverage/defect/question/new-case report. Its strength is learning during execution and adjusting direction by signal: strange coupon stacking leads to boundary, refund, and cancel checks. Its weakness is dependence on executor skill and exact repeat difficulty, so it complements written cases, not replaces them in critical regression.",
      "Usability is measured with representative users performing realistic tasks without designed help: buy a product with coupon, return a product, change an address. Measures: task completion rate, time, errors/stumbles, post-task satisfaction, with qualitative notes where they got lost and why. Five representative users reveal many major problems early in practical studies, but a small sample does not prove population rates nor replace accessibility, language, and device diversity.",
      "User observation is evidence, tester opinion is hypothesis, design recommendation is a decision needing trade-offs. 'Three of five did not find the coupon before payment and completed with help' is a strong observation; 'I think the button should be green' is opinion. A usability report ranks problems by severity, frequency, and task impact, linking each recommendation to session evidence, not taste. Participant respect, consent, recording, and privacy are ethical conditions before any session.",
      "User acceptance testing is formal business verification against acceptance criteria agreed before building, often in BDD scenarios: given a state, when an action, then an observable result. Shared business language links owner, developer, and tester, and selected scenarios may automate with Gherkin tools without turning all acceptance into fragile automation. UAT sign-off is a documented decision with residual risks and representative data/environment, not a courtesy signature at project end.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مهمة قابلية استخدام واحدة",
          en: "Start here: an easy example first — one usability task",
        },
        paragraphs: {
          ar: [
            "مهمة لمشارك ممثل: «اشتر دفترًا واستخدم قسيمة SAVE10 حتى تأكيد طلب، وفكر بصوت عالٍ». لا تساعد ولا تلمح؛ لاحظ إكمالًا وزمنًا وتعثرات وأسئلة. صمتك أثناء تعثره بيانات، ومساعدتك السريعة تدمر دليل اكتشاف مشكلة تصميم حقيقية.",
            "شرح سطرًا سطرًا لسجل جلسة: (1) task مهمة واقعية بلغة مستخدم لا خطوات واجهة. (2) completed هل أكمل بلا مساعدة. (3) seconds زمن إكمال. (4) stumbles تعثرات محددة: لم يجد قسيمة حتى دفع. (5) satisfaction رضا من خمسة بعد مهمة. سجل خمس جلسات وقارن أنماطًا لا انطباع جلسة واحدة صاخبة.",
          ],
          en: [
            "Task for a representative participant: 'Buy a notebook and use coupon SAVE10 through order confirmation, thinking aloud.' Do not help or hint; observe completion, time, stumbles, and questions. Your silence during their stumble is data; quick help destroys evidence of a real design problem.",
            "Line by line for a session record: (1) task is a realistic task in user language, not UI steps. (2) completed whether finished unaided. (3) seconds completion time. (4) stumbles are specific: did not find coupon until payment. (5) satisfaction out of five after task. Record five sessions and compare patterns, not one loud session's impression.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'session = {\n    "task": "buy notebook with SAVE10",\n    "completed": True,\n    "seconds": 145,\n    "stumbles": ["coupon field found only at payment"],\n    "satisfaction": 3,\n}\nprint(session["completed"], session["seconds"], session["stumbles"])',
          explanation: {
            ar: "سجل جلسة قابلية استخدام بإكمال وزمن وتعثر ورضا.",
            en: "Usability session record with completion, time, stumble, satisfaction.",
          },
          expectedOutput: "True 145 ['coupon field found only at payment']",
        },
        table: {
          title: {
            ar: "قرار: استكشافي أم قابلية أم قبول؟",
            en: "Decision: exploratory, usability, or acceptance?",
          },
          headers: {
            ar: ["السؤال", "النوع", "دليل نجاح"],
            en: ["Question", "Type", "Success evidence"],
          },
          rows: [
            {
              cellsAr: [
                "ما المجهول في منطقة خطرة؟",
                "استكشافي بميثاق",
                "تغطية وعيوب وأسئلة وحالات جديدة",
              ],
              cellsEn: [
                "What is unknown in a risky area?",
                "Charter exploratory",
                "Coverage, defects, questions, new cases",
              ],
            },
            {
              cellsAr: [
                "هل مستخدم ممثل يكمل مهمة بسهولة؟",
                "قابلية استخدام",
                "إكمال وزمن وأخطاء ورضا وملاحظات",
              ],
              cellsEn: [
                "Can representative user complete task easily?",
                "Usability",
                "Completion, time, errors, satisfaction, notes",
              ],
            },
            {
              cellsAr: [
                "هل يرضي معايير عمل متفق عليها؟",
                "قبول مستخدم UAT",
                "سيناريوهات قبول ناجحة واعتماد موثق",
              ],
              cellsEn: [
                "Does it satisfy agreed business criteria?",
                "UAT",
                "Passing acceptance scenarios, documented sign-off",
              ],
            },
            {
              cellsAr: [
                "هل قاعدة حساب صحيحة؟",
                "وحدة/API لا هذه الأنواع",
                "قيم حدود وسلبية دقيقة سريعة",
              ],
              cellsEn: [
                "Is a math rule correct?",
                "Unit/API, not these types",
                "Precise fast boundary/negative values",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تساعد مشاركًا ثم تحسب إكمالًا",
            en: "Note: do not help a participant then count completion",
          },
          body: {
            ar: "مساعدة أثناء مهمة تحول قياس قابلية استخدام إلى عرض تقديمي؛ لاحظ صامتًا وسجل تعثرًا.",
            en: "Helping during a task turns usability measurement into a presentation; observe silently and record stumbles.",
          },
        },
      },
      {
        title: {
          ar: "BDD ومعايير قبول بلغة عمل مشتركة",
          en: "BDD and acceptance criteria in shared business language",
        },
        paragraphs: {
          ar: [
            "سيناريو قسيمة منتهية: معطى سلة بمئة وقسيمة منتهية، عندما يطبقها متسوق، عندئذ رسالة انتهاء واضحة وإجمالي يبقى مئة وزر دفع متاح بلا خصم. كل سطر قابل ملاحظة وفحص، ولا تفاصيل واجهة هشة كموضع زر. سيناريوهات جيدة أمثلة عمل محددة تكشف غموضًا قبل بناء: هل تطبق قسيمة على مخفض؟ هل حد أقصى؟",
            "أتمتة BDD مختارة لسيناريوهات قبول حرجة مستقرة تربط لغة عمل بتنفيذ، لكن تحويل كل سيناريو إلى خطوات واجهة هشة يضخم صيانة. نفذ معظم قبول عبر API أو منطق حيث أمكن، ورحلات واجهة قليلة لما يراه مستخدم فعلًا. لغة مشتركة قيمة حتى بلا أتمتة كل سطر.",
          ],
          en: [
            "Expired coupon scenario: given a cart of one hundred and expired coupon, when shopper applies it, then clear expiry message, total stays one hundred, checkout available without discount. Every line is observable and checkable, with no fragile UI detail like button position. Good scenarios are concrete business examples revealing ambiguity before building: does coupon apply to discounted items? Is there a cap?",
            "Selected BDD automation for stable critical acceptance scenarios links business language to execution, but turning every scenario into fragile UI steps inflates maintenance. Execute most acceptance via API or logic where possible, few UI journeys for what users truly see. Shared language is valuable even without automating every line.",
          ],
        },
        code: {
          language: "gherkin",
          snippet:
            "Scenario: expired coupon is rejected clearly\n  Given a cart total of 100\n  And coupon OLD5 is expired\n  When the shopper applies coupon OLD5\n  Then an expiry message is shown\n  And the cart total stays 100",
          explanation: {
            ar: "معيار قبول BDD بحالة وفعل ونتيجة عمل قابلة ملاحظة.",
            en: "BDD acceptance criterion with state, action, observable business result.",
          },
          expectedOutput:
            "Scenario passes when expiry message shows and total stays 100",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مثال عمل محدد قبل بناء يمنع جدل قبول",
            en: "Tip: a concrete business example before building prevents acceptance debate",
          },
          body: {
            ar: "سيناريو بأرقام وحالات حدية يكشف غموض قاعدة أرخص من اجتماع آراء.",
            en: "A scenario with numbers and boundary states reveals rule ambiguity cheaper than an opinion meeting.",
          },
        },
      },
      {
        title: {
          ar: "UAT واعتماد موثق: قرار لا توقيع مجاملة",
          en: "UAT and documented sign-off: a decision, not a courtesy signature",
        },
        paragraphs: {
          ar: [
            "UAT ناجح يحتاج بيئة وبيانات ممثلة، سيناريوهات قبول مرتبة بمخاطر عمل، مستخدمين أو مالكًا مخولًا، وتسجيل نتائج وعيوب ومخاطر متبقية. اعتماد مع عيوب معروفة ممكن بقبول خطر موثق وخطة إصلاح ومراقبة، لا بإنكار عيوب. توقيع بلا أدلة سيناريوهات ينقل مسؤولية غامضة إلى مختبر لا يملك قرار عمل.",
            "فرّق قبولًا وظيفي عمل عن قابلية استخدام وإتاحة وأداء وأمان؛ UAT ناجح لا يعني منتجًا سهلًا أو متاحًا أو سريعًا أو آمنًا إن لم تكن معاييرها ضمن اعتماد. تقرير إطلاق يجمع أدلة أنواع ومستويات كلها بصورة خطر واحدة لمالك قرار.",
          ],
          en: [
            "Successful UAT needs representative environment and data, acceptance scenarios ranked by business risk, authorized users or owner, and recorded results, defects, residual risks. Sign-off with known defects is possible with documented risk acceptance, fix plan, and monitoring, not defect denial. A signature without scenario evidence transfers vague responsibility to a tester who does not own the business decision.",
            "Distinguish business functional acceptance from usability, accessibility, performance, and security; successful UAT does not mean an easy, accessible, fast, or secure product unless their criteria were in sign-off. A release report gathers evidence across types and levels into one risk picture for the decision owner.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "UAT sign-off: coupon campaign\nScenarios: 12 passed, 1 failed (expired message wording)\nResidual risk: wording fix before launch, owner accepted\nEnvironment/data: staging, synthetic seasonal catalog\nDecision: conditional GO, fix + regression required",
          explanation: {
            ar: "اعتماد UAT مشروط بأدلة ومخاطر متبقية ومالك قرار.",
            en: "Conditional UAT sign-off with evidence, residual risks, decision owner.",
          },
          expectedOutput: "UAT decision documented with conditions",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: توقيع قبول بلا أدلة ينقل لومًا لا جودة",
            en: "Warning: acceptance signature without evidence transfers blame, not quality",
          },
          body: {
            ar: "سيناريوهات ونتائج ومخاطر متبقية ومالك قرار شرط اعتماد مهني.",
            en: "Scenarios, results, residual risks, and decision owner condition professional sign-off.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استكشاف تجول بلا ميثاق وتقرير",
          en: "Mistake: exploratory wandering with no charter or report",
        },
        body: {
          ar: "فضول منظم بمنطقة وهدف وزمن وملاحظات ينتج أدلة وحالات؛ تجول ينتج انطباعات.",
          en: "Organized curiosity with area, goal, time, notes produces evidence and cases; wandering produces impressions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رأي مختبر يقدم كدليل مستخدم",
          en: "Mistake: tester opinion presented as user evidence",
        },
        body: {
          ar: "ملاحظة مشاركين ممثلين بمقاييس وتعثرات دليل؛ ذوق شخصي فرضية تحتاج فحصًا.",
          en: "Representative participant observation with measures and stumbles is evidence; personal taste is a hypothesis needing check.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: UAT توقيع مجاملة بلا سيناريوهات ومخاطر",
          en: "Mistake: UAT courtesy signature with no scenarios or risks",
        },
        body: {
          ar: "اعتماد قرار عمل بأدلة ومخاطر متبقية ومالك، لا نقل لوم لمختبر.",
          en: "Sign-off is a business decision with evidence, residual risks, owner, not blame transfer to tester.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ميثاق استكشافي استرداد",
          en: "Exercise: exploratory charter for refunds",
        },
        prompt: {
          ar: "اكتب ميثاق ساعة لاستكشاف استرداد متجر سند: منطقة وهدف ومخاطر وبيانات وأسئلة بداية وتقرير متوقع.",
          en: "Write a one-hour charter to explore Sanad Store refunds: area, goal, risks, data, starting questions, expected report.",
        },
        requirements: {
          ar: [
            "هدف قابل حكم لا تجرب استردادًا عامًا.",
            "حالات جزئي وكامل ومكرر ومتزامن ضمن أسئلة.",
          ],
          en: [
            "Judgeable goal, not generic try refunds.",
            "Partial, full, duplicate, concurrent cases among questions.",
          ],
        },
        hint: {
          ar: "مال ومخزون وحالة طلب وقسيمة تتفاعل في استرداد.",
          en: "Money, stock, order status, coupon interact in refunds.",
        },
        solution: {
          language: "text",
          code: "Charter: explore refund paths for money/stock/status errors, 60m QA.\nData: paid, shipped, delivered, coupon orders (fake).\nQuestions: partial, duplicate click, refund after delivery,\ncoupon value restored? Report coverage, defects, new cases.",
          explanation: {
            ar: "ميثاق منظم يصطاد تفاعلات مال وحالة مجهولة.",
            en: "Organized charter hunting unknown money/status interactions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريوهات قبول BDD",
          en: "Exercise: BDD acceptance scenarios",
        },
        prompt: {
          ar: "اكتب ثلاثة سيناريوهات BDD لقسيمة: صالحة، منتهية، فوق حد أقصى، بأرقام ونتيجة عمل قابلة ملاحظة لكل منها.",
          en: "Write three BDD coupon scenarios: valid, expired, over cap, with numbers and observable business result each.",
        },
        requirements: {
          ar: [
            "معطى وعندما وعندئذ واضحة بلا تفاصيل واجهة هشة.",
            "أرقام حدية تكشف غموض قاعدة.",
          ],
          en: [
            "Clear given/when/then with no fragile UI details.",
            "Boundary numbers revealing rule ambiguity.",
          ],
        },
        hint: {
          ar: "مثال محدد لكل قاعدة يمنع تفسيرات متعددة عند قبول.",
          en: "A concrete example per rule prevents multiple interpretations at acceptance.",
        },
        solution: {
          language: "gherkin",
          code: "Scenario: valid coupon\n  Given cart 100 and coupon SAVE10 valid\n  When shopper applies SAVE10\n  Then total is 90\nScenario: over cap\n  Given cart 100 and coupon rate 60%\n  When shopper applies it\n  Then discount caps at 50 and total is 50",
          explanation: {
            ar: "سيناريوهات عمل محددة قابلة فحص وأتمتة مختارة.",
            en: "Concrete business scenarios, checkable and selectively automatable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استكشافي بميثاق وزمن وملاحظات يصطاد مجهولًا ويغذي حالات مكتوبة.",
      "قابلية استخدام تقاس بممثلين ومهام وإكمال وزمن وأخطاء ورضا.",
      "ملاحظة مستخدم دليل، ورأي مختبر فرضية، وتوصية قرار بموازنة.",
      "BDD معطى-عندما-عندئذ لغة عمل مشتركة بأمثلة محددة قابلة فحص.",
      "UAT اعتماد موثق بأدلة ومخاطر متبقية ومالك قرار لا توقيع مجاملة.",
    ],
    takeawaysEn: [
      "Charter exploratory with timebox and notes hunts unknown and feeds written cases.",
      "Usability measured with representative users, tasks, completion, time, errors, satisfaction.",
      "User observation is evidence, tester opinion hypothesis, recommendation a trade-off decision.",
      "BDD given-when-then is shared business language with concrete checkable examples.",
      "UAT is documented sign-off with evidence, residual risks, decision owner, not courtesy signature.",
    ],
    glossary: [
      {
        term: "ميثاق استكشافي (Exploratory Charter)",
        definition: {
          ar: "منطقة وهدف ومخاطر وحد زمن يوجه جلسة استكشاف منظمة.",
          en: "Area, goal, risks, timebox guiding an organized exploratory session.",
        },
      },
      {
        term: "قابلية الاستخدام (Usability)",
        definition: {
          ar: "قدرة مستخدمين ممثلين على إكمال مهام بفعالية وكفاءة ورضا.",
          en: "Representative users' ability to complete tasks effectively, efficiently, satisfactorily.",
        },
      },
      {
        term: "قبول مستخدم (UAT)",
        definition: {
          ar: "تحقق عمل رسمي بمعايير قبول واعتماد موثق بمخاطر متبقية.",
          en: "Formal business verification by acceptance criteria and documented sign-off with residual risks.",
        },
      },
      {
        term: "تطوير موجه بسلوك (BDD)",
        definition: {
          ar: "أمثلة عمل بسيناريوهات معطى-عندما-عندئذ لغة مشتركة قابلة فحص.",
          en: "Business examples in given-when-then scenarios, shared checkable language.",
        },
      },
      {
        term: "التفكير بصوت عالٍ (Think Aloud)",
        definition: {
          ar: "مشارك ينطق أفكاره أثناء مهمة فيكشف تعثر فهم وملاحة.",
          en: "Participant speaking thoughts during task, revealing comprehension/navigation stumbles.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'session = {\n    "task": "buy notebook with SAVE10",\n    "completed": True,\n    "seconds": 145,\n    "stumbles": ["coupon field found only at payment"],\n    "satisfaction": 3,\n}\nprint(session["completed"], session["seconds"], session["stumbles"])',
    quiz: [
      {
        questionAr: "ثلاثة من خمسة مشاركين لم يجدوا قسيمة قبل دفع. قيمة دليل؟",
        questionEn:
          "Three of five participants did not find coupon before payment. Evidence value?",
        optionsAr: [
          "رأي مختبر شخصي فقط",
          "ملاحظة قابلية استخدام قوية بمهمة وتعثر متكرر",
          "عيب حساب خصم حتمًا",
          "لا قيمة لعينة صغيرة إطلاقًا",
        ],
        optionsEn: [
          "Tester personal opinion only",
          "Strong usability observation with task and repeated stumble",
          "Certainly a discount math defect",
          "Small sample has no value at all",
        ],
        answer: 1,
        explanationAr:
          "تكرار تعثر ممثلين في مهمة واقعية دليل تصميم يحتاج إصلاحًا وفحصًا.",
        explanationEn:
          "Repeated representative stumble in realistic task is design evidence needing fix and recheck.",
      },
      {
        questionAr: "سيناريو BDD جيد يتميز بماذا؟",
        questionEn: "A good BDD scenario is distinguished by what?",
        optionsAr: [
          "مواضع أزرار وألوان هشة فقط",
          "غموض يسمح تفسيرات كثيرة",
          "حالة وفعل ونتيجة عمل محددة قابلة ملاحظة",
          "بلا أرقام أو حدود",
        ],
        optionsEn: [
          "Only fragile button positions and colors",
          "Ambiguity allowing many interpretations",
          "Concrete state, action, observable business result",
          "No numbers or boundaries",
        ],
        answer: 2,
        explanationAr:
          "مثال عمل محدد يربط مالكًا ومطورًا ومختبرًا ويكشف غموضًا مبكرًا.",
        explanationEn:
          "Concrete business example links owner, developer, tester and reveals ambiguity early.",
      },
      {
        questionAr: "UAT وقع بلا سيناريوهات ولا مخاطر متبقية موثقة. المشكلة؟",
        questionEn:
          "UAT signed with no scenarios or documented residual risks. Problem?",
        optionsAr: [
          "اعتماد مثالي سريع",
          "يحتاج ألوانًا فقط",
          "يلغي كل اختبار آخر",
          "اعتماد بلا أدلة ينقل لومًا ولا يثبت رضا عمل",
        ],
        optionsEn: [
          "Perfect fast sign-off",
          "Only needs colors",
          "Cancels all other testing",
          "Sign-off without evidence transfers blame and proves no business satisfaction",
        ],
        answer: 3,
        explanationAr: "قرار قبول مهني بأدلة ومخاطر ومالك قرار صريح.",
        explanationEn:
          "Professional acceptance decision has evidence, risks, explicit decision owner.",
      },
      {
        questionAr:
          "جلسة استكشافية بلا ميثاق ولا ملاحظات وجدت انطباعًا عامًا. تحسين أول؟",
        questionEn:
          "Exploratory session with no charter or notes found a general impression. First improvement?",
        optionsAr: [
          "ميثاق منطقة وهدف وزمن وملاحظات وتقرير تغطية وعيوب",
          "تجول أطول بلا تسجيل",
          "حذف حالات مكتوبة كلها",
          "رأي أقوى صوتًا",
        ],
        optionsEn: [
          "Charter area/goal/timebox, notes, coverage/defect report",
          "Longer wandering, no recording",
          "Delete all written cases",
          "Louder opinion",
        ],
        answer: 0,
        explanationAr: "تنظيم يحول فضولًا إلى أدلة وحالات قابلة بناء.",
        explanationEn:
          "Organization turns curiosity into evidence and actionable cases.",
      },
    ],
  },
];
