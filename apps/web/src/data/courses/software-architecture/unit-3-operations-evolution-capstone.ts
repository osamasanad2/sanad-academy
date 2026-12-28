import type { CourseLesson } from "@/data/course-types";

export const archUnit3Lessons: CourseLesson[] = [
  {
    slug: "reliability-resilience-patterns",
    titleAr:
      "الموثوقية والمرونة (Reliability & Resilience): مهلات وإعادة وقاطع دائرة وتدهور رشيق",
    titleEn:
      "Reliability and resilience: timeouts, retries, circuit breakers, and graceful degradation",
    summaryAr:
      "خدمة تابعة بطيئة لا يجب أن تسقط نظامك كله: مهلات تحرر خيوطًا، إعادة بتراجع واهتزاز، قاطع دائرة يفتح عند فشل متكرر، وتدهور رشيق يقدم أساسيًا عند تعطل ثانوي.",
    summaryEn:
      "A slow dependency must not topple your whole system: timeouts freeing threads, retries with backoff and jitter, a circuit breaker opening on repeated failure, and graceful degradation serving the essential when secondary parts fail.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Circuit_breaker_design_pattern",
    prerequisitesAr: [
      "الدرس السابق: قابلية التوسع وموازنة الحمل (Scalability & Load Balancing): نمو بلا إعادة بناء.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "مهلة على كل نداء خارجي.",
      "إعادة بتراجع واهتزاز وحدود.",
      "قاطع دائرة بحالاته الثلاث.",
      "تدهور رشيق وبدائل احتياطية.",
      "عزل أعطال بحواجز (Bulkheads).",
    ],
    objectivesEn: [
      "Timeouts on every external call.",
      "Retries with backoff, jitter, and bounds.",
      "A circuit breaker with its three states.",
      "Graceful degradation and fallbacks.",
      "Fault isolation with bulkheads.",
    ],
    explanationAr: [
      "مهلة (Timeout) حد انتظار نداء خارجي؛ بلا مهلة خادم معلق يحتجز خيوطك حتى تنفد فيسقط نظامك بخطأ غيرك. مهلة أقصر من مهلة مستدعيك دائمًا.",
      "إعادة محاولة لفشل عابر بتراجع زمني متزايد واهتزاز عشوائي يمنع عاصفة إعادة متزامنة، وحد أقصى محاولات، وعدم تكرار لعمليات كتابة. إعادة فورية بلا حد تضخم انهيارًا.",
      "قاطع دائرة (Circuit Breaker) يفتح بعد فشل متكرر فيرفض نداءات فورًا فترة تهدئة، ثم نصف مفتوح يجرب طلبًا، ونجاح يغلقه. حماية لخدمة مريضة من ضربات إضافية ولنظامك من انتظار عبثي.",
      "تدهور رشيق: توصيات معطلة تعني صفحة بلا توصيات لا صفحة خطأ؛ أساسي يعمل وثانوي يختفي. حواجز عزل (Bulkheads) تجمعات موارد منفصلة تمنع غرق الكل بجزء.",
    ],
    explanationEn: [
      "A timeout bounds waiting on an external call; without one, a hung server holds your threads until they exhaust and your system falls by another's fault. Always shorter than your caller's timeout.",
      "Retries for transient failure use increasing backoff and random jitter preventing synchronized retry storms, a maximum attempt bound, and idempotency for writes. Immediate unbounded retry amplifies collapse.",
      "A circuit breaker opens after repeated failure, rejecting calls instantly for a cooldown, then half-opens to trial one request; success closes it. Protection for a sick service from extra hammering and your system from futile waiting.",
      "Graceful degradation: broken recommendations mean a page without recommendations, not an error page; the essential works, the secondary vanishes. Bulkheads are separate resource pools preventing one part sinking all.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نستورد وحدة الوقت للمحاكاة. (2) سطر فارغ. (3) نداء بمهلة قصوى محددة. (4) إن تجاوز العمل المهلة... (5) نعلن انتهاء مهلة ونحرر انتظارًا. (6) نعيد لا نتيجة بدل تعليق، وإلا فالعمل داخل المهلة. (7) نعلن إتمامًا بزمنه. (8) نعيد نتيجة ناجحة. (9) سطر فارغ. (10) عمل سريع ينجح داخل مهلته. (11) عمل بطيء يقطع بمهلته.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Import time module for simulation. (2) Blank line. (3) A call with a maximum timeout. (4) If work exceeds the timeout... (5) Announce timeout and free waiting. (6) Return no result instead of hanging; otherwise work is within timeout. (7) Announce completion with its time. (8) Return a successful result. (9) Blank line. (10) Fast work succeeds within timeout. (11) Slow work is cut by its timeout.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import time\n\ndef call_with_timeout(limit_ms, work_ms):\n    if work_ms > limit_ms:\n        print('Timeout after', limit_ms, 'ms')\n        return None\n    print('Done in', work_ms, 'ms')\n    return 'result'\n\nprint(call_with_timeout(100, 50))\nprint(call_with_timeout(100, 500))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Done in 50 ms\nresult\nTimeout after 100 ms\nNone",
        },
      },
      {
        title: {
          ar: "قاطع دائرة بحالاته الثلاث",
          en: "A circuit breaker with its three states",
        },
        paragraphs: {
          ar: [
            "فشل متكرر يفتح القاطع فيرفض فورًا، وبعد تهدئة نصف مفتوح يجرب طلبًا واحدًا؛ نجاح يغلق وفشل يعيد فتحًا. محاكاة حالات كاملة بطلبات متتابعة.",
            "قاطع بلا قياس فشل ونجاح أعمى؛ عتبات وفترات قرارات مضبوطة ببيانات فشل حقيقية.",
          ],
          en: [
            "Repeated failure opens the breaker rejecting instantly; after cooldown, half-open trials one request; success closes, failure reopens. A full state simulation with sequential requests.",
            "A breaker without failure and success measurement is blind; thresholds and periods are decisions tuned by real failure data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class CircuitBreaker:\n    def __init__(self, threshold=2):\n        self.threshold, self.failures, self.state = threshold, 0, 'closed'\n    def call(self, should_fail):\n        if self.state == 'open':\n            print('Rejected fast: circuit open')\n            return 'rejected'\n        if should_fail:\n            self.failures += 1\n            print('Failure', self.failures)\n            if self.failures >= self.threshold:\n                self.state = 'open'\n                print('Circuit opened')\n            return 'failed'\n        self.failures = 0\n        print('Success')\n        return 'ok'\n\nbreaker = CircuitBreaker()\nbreaker.call(True)\nbreaker.call(True)\nbreaker.call(False)",
          explanation: {
            ar: "فشلان يفتحان قاطعًا وثالث يرفض فورًا.",
            en: "Two failures open the breaker; a third is rejected instantly.",
          },
          expectedOutput:
            "Failure 1\nFailure 2\nCircuit opened\nRejected fast: circuit open",
        },
        table: {
          title: {
            ar: "قرار: نمط مرونة؟",
            en: "Decision: resilience pattern?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نداء خارجي قد يعلق",
                "مهلة صارمة",
                "تحرير خيوط من انتظار",
              ],
              cellsEn: [
                "External call may hang",
                "Strict timeout",
                "Free threads from waiting",
              ],
            },
            {
              cellsAr: [
                "فشل عابر قصير",
                "إعادة بتراجع واهتزاز",
                "نجاح لاحق بلا عاصفة",
              ],
              cellsEn: [
                "Short transient failure",
                "Retry with backoff and jitter",
                "Later success, no storm",
              ],
            },
            {
              cellsAr: [
                "خدمة مريضة بفشل متكرر",
                "قاطع دائرة",
                "رفض فوري وتهدئة",
              ],
              cellsEn: [
                "Sick service, repeated failure",
                "Circuit breaker",
                "Instant rejection and cooldown",
              ],
            },
            {
              cellsAr: [
                "ثانوي معطل وأساسي سليم",
                "تدهور رشيق",
                "أساسي يعمل وحده",
              ],
              cellsEn: [
                "Secondary down, essential healthy",
                "Graceful degradation",
                "Essential works alone",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تدهور رشيق: أساسي بلا ثانوي",
          en: "Graceful degradation: essential without secondary",
        },
        paragraphs: {
          ar: [
            "صفحة منتج بسعر ومخزون أساسيين وتوصيات ثانوية: تعطل توصيات يخفي قسمها ويبقي شراءً يعمل. تدهور مصمم مسبقًا لا ارتجال عند حادث.",
            "حدد أساسيًا وثانويًا مع العمل قبل الحادث؛ أثناء الحادث لا وقت لتصنيف هادئ.",
          ],
          en: [
            "A product page with essential price and stock and secondary recommendations: recommendation failure hides its section and keeps buying working. Designed degradation in advance, not incident improvisation.",
            "Define essential and secondary with the business before incidents; during incidents there is no time for calm classification.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def product_page(recommendations_ok):\n    page = ['Price: 100 EGP', 'In stock']\n    if recommendations_ok:\n        page.append('Recommended: pen, bag')\n    else:\n        page.append('Recommendations unavailable')\n    return page\n\nfor line in product_page(True):\n    print(line)\nprint('--- degraded ---')\nfor line in product_page(False):\n    print(line)",
          explanation: {
            ar: "صفحة كاملة ثم متدهورة رشيقًا بلا انهيار.",
            en: "A full page, then gracefully degraded without collapse.",
          },
          expectedOutput:
            "Price: 100 EGP\nIn stock\nRecommended: pen, bag\n--- degraded ---\nPrice: 100 EGP\nIn stock\nRecommendations unavailable",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: إعادة بلا اهتزاز عاصفة متزامنة",
            en: "Warning: retry without jitter is a synchronized storm",
          },
          body: {
            ar: "عملاء يعيدون بنفس اللحظة بعد فشل يضربون خدمة تتعافى بموجة واحدة. اهتزاز عشوائي يوزع إعادة على زمن.",
            en: "Clients retrying at the same moment after failure hammer a recovering service in one wave. Random jitter spreads retries over time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة فورية بلا حد",
          en: "Mistake: immediate unbounded retry",
        },
        body: {
          ar: "عاصفة إعادة تضخم انهيار خدمة مريضة. تراجع واهتزاز وحد محاولات.",
          en: "Retry storms amplify a sick service's collapse. Backoff, jitter, attempt bounds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مهلة أطول من مستدعٍ",
          en: "Mistake: timeout longer than caller's",
        },
        body: {
          ar: "مستدعٍ يستسلم وعملك يستمر عبثًا مستنزفًا موارد. مهلات متداخلة متناقصة.",
          en: "Caller gives up while your work continues futilely draining resources. Nested decreasing timeouts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء أساسي",
          en: "Mistake: everything essential",
        },
        body: {
          ar: "لا تدهور ممكن إن كل قسم حاسم. صنف أساسيًا وثانويًا مع العمل مسبقًا.",
          en: "No degradation possible if every section is critical. Classify essential and secondary with business in advance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعادة بتراجع",
          en: "Exercise: retry with backoff",
        },
        prompt: {
          ar: "محاكاة إعادة ثلاث محاولات بانتظار متزايد مطبوع قبل نجاح.",
          en: "Simulate three retry attempts with printed increasing waits before success.",
        },
        requirements: {
          ar: ["تراجع متزايد واضح.", "حد محاولات صريح."],
          en: ["Clear increasing backoff.", "Explicit attempt bound."],
        },
        hint: {
          ar: "انتظار يضاعف كل محاولة.",
          en: "Wait doubling each attempt.",
        },
        solution: {
          language: "python",
          code: "wait = 1\nfor attempt in range(1, 4):\n    print('attempt', attempt, 'wait', wait, 's')\n    wait *= 2\nprint('success on attempt 4')",
          explanation: {
            ar: "انتظار متضاعف يمنع عاصفة إعادة.",
            en: "Doubling waits preventing a retry storm.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قاطع بسيط",
          en: "Exercise: simple breaker",
        },
        prompt: {
          ar: "قاطع يفتح بعد ثلاث حالات فشل ويرفض رابعًا فورًا.",
          en: "A breaker opening after three failures and rejecting a fourth instantly.",
        },
        requirements: {
          ar: ["عتبة فشل صريحة.", "رفض فوري بعد فتح."],
          en: [
            "Explicit failure threshold.",
            "Instant rejection after opening.",
          ],
        },
        hint: {
          ar: "نفس شكل قاطع الدرس بعتبة ثلاث.",
          en: "Same lesson breaker shape, threshold three.",
        },
        solution: {
          language: "python",
          code: "class Breaker:\n    def __init__(self): self.failures, self.open = 0, False\n    def call(self, fail):\n        if self.open:\n            print('rejected fast')\n            return\n        if fail:\n            self.failures += 1\n            print('failure', self.failures)\n            if self.failures >= 3:\n                self.open = True\n                print('circuit open')\n        else:\n            print('success')\n\nbreaker = Breaker()\nfor _ in range(4):\n    breaker.call(True)",
          explanation: {
            ar: "ثلاث حالات فشل تفتح ورابع يرفض فورًا.",
            en: "Three failures open; a fourth rejects instantly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مهلة على كل نداء خارجي بلا استثناء.",
      "إعادة بتراجع واهتزاز وحد وعدم تكرار.",
      "قاطع يرفض فورًا عند فشل متكرر.",
      "تدهور رشيق يبقي أساسيًا يعمل.",
      "حواجز عزل تمنع غرق الكل بجزء.",
    ],
    takeawaysEn: [
      "Timeouts on every external call, no exception.",
      "Retries with backoff, jitter, bounds, idempotency.",
      "Breakers reject instantly on repeated failure.",
      "Graceful degradation keeps the essential working.",
      "Bulkheads prevent one part sinking all.",
    ],
    glossary: [
      {
        term: "Circuit Breaker",
        termAr: "قاطع دائرة",
        definition: {
          ar: "رفض فوري بعد فشل متكرر وتهدئة.",
          en: "Instant rejection after repeated failure and cooldown.",
        },
      },
      {
        term: "Backoff",
        termAr: "تراجع زمني",
        definition: {
          ar: "انتظار متزايد بين محاولات إعادة.",
          en: "Increasing wait between retry attempts.",
        },
      },
      {
        term: "Graceful Degradation",
        termAr: "تدهور رشيق",
        definition: {
          ar: "أساسي يعمل عند تعطل ثانوي.",
          en: "Essential working when secondary fails.",
        },
      },
      {
        term: "Bulkhead",
        termAr: "حاجز عزل",
        definition: {
          ar: "تجمع موارد منفصل يعزل أعطالًا.",
          en: "Separate resource pool isolating failures.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def product_page(recommendations_ok):\n    page = ['Price: 100 EGP', 'In stock']\n    if recommendations_ok:\n        page.append('Recommended: pen, bag')\n    else:\n        page.append('Recommendations unavailable')\n    return page\n\nfor line in product_page(True):\n    print(line)\nprint('--- degraded ---')\nfor line in product_page(False):\n    print(line)",
    quiz: [
      {
        questionAr: "خدمة تابعة معلقة تستنزف خيوط نظامك. الحماية الأولى؟",
        questionEn:
          "A hung dependency draining your system's threads. First protection?",
        optionsAr: [
          "خيوط أكثر فقط",
          "إعادة فورية",
          "مهلة صارمة على النداء الخارجي",
          "تجاهل",
        ],
        optionsEn: [
          "More threads only",
          "Immediate retry",
          "Strict timeout on the external call",
          "Ignore",
        ],
        answer: 2,
        explanationAr: "مهلة تحرر انتظارًا قبل استنزاف كامل.",
        explanationEn: "Timeouts free waiting before total exhaustion.",
      },
      {
        questionAr: "عملاء يعيدون متزامنين فيسقطون خدمة تتعافى. النقص؟",
        questionEn:
          "Clients retrying synchronously toppling a recovering service. Missing piece?",
        optionsAr: [
          "إعادة أسرع",
          "محاولات أكثر",
          "مهلة أطول فقط",
          "اهتزاز عشوائي يوزع إعادة",
        ],
        optionsEn: [
          "Faster retry",
          "More attempts",
          "Longer timeout only",
          "Random jitter spreading retries",
        ],
        answer: 3,
        explanationAr: "تراجع باهتزاز يمنع موجة متزامنة.",
        explanationEn: "Backoff with jitter prevents a synchronized wave.",
      },
      {
        questionAr: "توصيات معطلة تسقط صفحة منتج كاملة. التصميم؟",
        questionEn:
          "Broken recommendations toppling a whole product page. Design?",
        optionsAr: [
          "تدهور رشيق يخفي ثانويًا ويبقي شراءً",
          "كل شيء أساسي",
          "صفحة خطأ دائمًا",
          "إعادة لا نهائية",
        ],
        optionsEn: [
          "Graceful degradation hiding secondary, keeping buying",
          "Everything essential",
          "Error page always",
          "Infinite retry",
        ],
        answer: 0,
        explanationAr: "أساسي يعمل وثانوي يختفي بهدوء.",
        explanationEn: "Essential works; secondary quietly vanishes.",
      },
      {
        questionAr: "فشل متكرر لخدمة ونداءات تنتظر عبثًا. النمط؟",
        questionEn:
          "Repeated service failure, calls waiting futilely. Pattern?",
        optionsAr: [
          "طابور أطول",
          "قاطع دائرة يرفض فورًا فترة تهدئة",
          "كاش أكبر",
          "خيوط أكثر",
        ],
        optionsEn: [
          "Longer queue",
          "Circuit breaker rejecting instantly for a cooldown",
          "Bigger cache",
          "More threads",
        ],
        answer: 1,
        explanationAr: "رفض فوري يحمي نظامك وخدمة مريضة معًا.",
        explanationEn:
          "Instant rejection protects your system and the sick service together.",
      },
    ],
  },
  {
    slug: "security-architecture",
    titleAr: "معمارية الأمن (Security Architecture): دفاع بطبقات وحدود ثقة",
    titleEn: "Security architecture: defense in depth and trust boundaries",
    summaryAr:
      "أمن ليس ميزة تضاف أخيرًا بل بنية: حدود ثقة، أقل امتياز، مصادقة وتفويض، تشفير انتقال وتخزين، وأسرار خارج الكود. تتعلم نموذج تهديد مبسط ودفاعًا بطبقات.",
    summaryEn:
      "Security is not a feature added last but structure: trust boundaries, least privilege, authentication and authorization, encryption in transit and at rest, and secrets outside code. You learn a simple threat model and defense in depth.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Computer_security",
    prerequisitesAr: [
      "الدرس السابق: الموثوقية والمرونة (Reliability & Resilience): مهلات وإعادة وقاطع دائرة وتدهور رشيق.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "حدود ثقة بين مكونات وشبكات.",
      "مصادقة مقابل تفويض بوعي.",
      "أقل امتياز لكل خدمة ومستخدم.",
      "أسرار خارج كود ومستودعات.",
      "نموذج تهديد قبل بناء دفاع.",
    ],
    objectivesEn: [
      "Trust boundaries between components and networks.",
      "Authentication versus authorization consciously.",
      "Least privilege per service and user.",
      "Secrets outside code and repositories.",
      "A threat model before building defense.",
    ],
    explanationAr: [
      "حد ثقة نقطة عبور بيانات من منطقة أقل ثقة لأعلى: إنترنت لخادم، خدمة لخدمة، مستخدم لنظام. عند كل حد تحقق وتفويض وتنقية، وداخل حد لا ثقة عمياء بمجرد عبور سابق.",
      "مصادقة من أنت، وتفويض ماذا يسمح لك. خلطهما يفتح بابًا: مستخدم مسجل صحيح يصل بيانات غيره إن غاب تفويض لكل مورد. فحص صلاحية عند كل عملية حساسة.",
      "أقل امتياز: خدمة تقرأ فقط لا تحمل صلاحية حذف، ومستخدم دعم لا يرى دفعًا كاملًا. اختراق جزء محدود الأثر بحدود صلاحياته الضيقة.",
      "دفاع بطبقات: جدار ومصادقة وتفويض وتشفير وتدقيق ونسخ، فشل طبقة لا يعني اختراقًا كاملًا. أسرار في مدير أسرار وبيئة لا كود، وتدوير عند تسرب مفترض.",
    ],
    explanationEn: [
      "A trust boundary is where data crosses from less to more trusted zones: internet to server, service to service, user to system. At each boundary validate, authorize, and sanitize; inside a boundary, no blind trust from a previous crossing.",
      "Authentication is who you are; authorization is what you may do. Confusing them opens doors: a valid logged-in user reaching another's data when per-resource authorization is absent. Permission checks on every sensitive operation.",
      "Least privilege: a read-only service carries no delete permission; a support user never sees full payment data. Compromise of a part is bounded by its narrow permissions.",
      "Defense in depth: firewall, authentication, authorization, encryption, audit, and backup; one layer failing never means full breach. Secrets in a secret manager and environment, never code, rotated on assumed leak.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) مستخدمون بأدوار مختلفة. (2) سارة مسؤولة بصلاحية واسعة. (3) عمر مشاهد بصلاحية ضيقة. (4) إغلاق قاموس المستخدمين. (5) فحص تفويض حذف لكل مستخدم. (6) مسؤول فقط يسمح له بالحذف. (7) سطر فارغ. (8) فحص ثلاثة مستخدمين بينهم ضيف. (9) نتيجة تفويض واضحة لكل منهم.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Users with different roles. (2) Sara is admin with wide permission. (3) Omar is viewer with narrow permission. (4) Close the users dict. (5) Delete authorization check per user. (6) Only admin may delete. (7) Blank line. (8) Check three users including a guest. (9) Clear authorization result for each.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "users = {\n    'sara': {'role': 'admin'},\n    'omar': {'role': 'viewer'},\n}\ndef can_delete(user):\n    return users.get(user, {}).get('role') == 'admin'\n\nfor user in ['sara', 'omar', 'guest']:\n    print(user, 'can delete:', can_delete(user))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "sara can delete: True\nomar can delete: False\nguest can delete: False",
        },
      },
      {
        title: {
          ar: "تفويض لكل مورد لا تسجيل فقط",
          en: "Per-resource authorization, not just login",
        },
        paragraphs: {
          ar: [
            "مستخدم مسجل يطلب مستند غيره بتغيير رقم في رابط: مصادقة ناجحة وتفويض يجب أن يرفض. فحص ملكية مورد عند كل وصول حساس.",
            "محاكاة رفض وصول لمستند غير مملوك رغم تسجيل صحيح.",
          ],
          en: [
            "A logged-in user requests another's document by changing an ID in the URL: authentication succeeds and authorization must reject. Ownership checks on every sensitive access.",
            "Simulating rejection of access to an unowned document despite valid login.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "documents = {1: {'owner': 'sara', 'title': 'Report'}, 2: {'owner': 'omar', 'title': 'Plan'}}\ndef get_document(user, doc_id):\n    doc = documents.get(doc_id)\n    if doc is None:\n        return 'not found'\n    if doc['owner'] != user:\n        return 'forbidden'\n    return doc['title']\n\nprint(get_document('sara', 1))\nprint(get_document('sara', 2))",
          explanation: {
            ar: "مالك يصل ومستخدم آخر يرفض رغم تسجيله.",
            en: "Owner accesses; another user rejected despite login.",
          },
          expectedOutput: "Report\nforbidden",
        },
        table: {
          title: {
            ar: "قرار: طبقة دفاع؟",
            en: "Decision: defense layer?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مدخل إنترنت عام",
                "مصادقة وحد معدل وجدار",
                "حد ثقة أول صارم",
              ],
              cellsEn: [
                "Public internet entry",
                "Auth, rate limit, firewall",
                "Strict first trust boundary",
              ],
            },
            {
              cellsAr: [
                "وصول مورد حساس",
                "تفويض لكل مورد",
                "ملكية وصلاحية معًا",
              ],
              cellsEn: [
                "Sensitive resource access",
                "Per-resource authorization",
                "Ownership and permission together",
              ],
            },
            {
              cellsAr: [
                "بيانات مخزنة حساسة",
                "تشفير وأقل امتياز",
                "أثر اختراق محدود",
              ],
              cellsEn: [
                "Sensitive stored data",
                "Encryption and least privilege",
                "Bounded breach impact",
              ],
            },
            {
              cellsAr: [
                "أسرار تشغيل",
                "مدير أسرار وتدوير",
                "خارج كود ومستودعات",
              ],
              cellsEn: [
                "Operational secrets",
                "Secret manager and rotation",
                "Outside code and repositories",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نموذج تهديد مبسط بأسئلة",
          en: "A simple threat model by questions",
        },
        paragraphs: {
          ar: [
            "ماذا نحمي، ممن، وبأي مداخل، وما أثر اختراق؟ أربعة أسئلة ترسم حدود ثقة وطبقات دفاع متناسبة بدل أمن عشوائي مكلف أو غائب.",
            "محاكاة جدول تهديدات بأصول ومهاجمين ودفاعات مقابلة.",
          ],
          en: [
            "What do we protect, from whom, through which entries, and what is breach impact? Four questions drawing trust boundaries and proportionate defense layers instead of random costly or absent security.",
            "Simulating a threat table with assets, attackers, and matching defenses.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "threats = [\n    ('passwords', 'credential stuffing', 'hashing + rate limit + MFA'),\n    ('payment data', 'database leak', 'tokenization + encryption'),\n    ('admin panel', 'stolen session', 'short sessions + audit'),\n]\nfor asset, attack, defense in threats:\n    print(asset, '|', attack, '->', defense)",
          explanation: {
            ar: "أصول وتهديدات ودفاعات مقابلة بوعي.",
            en: "Assets, threats, and matching defenses consciously.",
          },
          expectedOutput:
            "passwords | credential stuffing -> hashing + rate limit + MFA\npayment data | database leak -> tokenization + encryption\nadmin panel | stolen session -> short sessions + audit",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: سر في Git مسرب دائمًا",
            en: "Warning: a secret in Git is always leaked",
          },
          body: {
            ar: "حذف سطر سر من مستودع لا يمحوه من تاريخ ونسخ. دوّر السر فورًا ثم نظف، وعامل أي سر لمس Git كمنشور علنًا.",
            en: "Deleting a secret line from a repository never erases history and clones. Rotate the secret immediately, then clean; treat any secret touching Git as publicly published.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصادقة بلا تفويض مورد",
          en: "Mistake: authentication without resource authorization",
        },
        body: {
          ar: "مسجل يصل بيانات غيره بتغيير رقم. فحص ملكية عند كل وصول.",
          en: "Logged-in users reaching others' data by changing IDs. Ownership checks on every access.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صلاحيات واسعة للراحة",
          en: "Mistake: wide permissions for convenience",
        },
        body: {
          ar: "خدمة بصلاحية كل شيء اختراقها كارثة شاملة. أقل امتياز دائمًا.",
          en: "A service with all permissions makes its compromise total disaster. Least privilege always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أمن طبقة واحدة",
          en: "Mistake: single-layer security",
        },
        body: {
          ar: "جدار وحده يسقط فينكشف كل شيء. دفاع بطبقات مستقلة.",
          en: "A firewall alone falls and everything exposes. Independent defense layers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص صلاحية دور",
          en: "Exercise: role permission check",
        },
        prompt: {
          ar: "دالة تفويض تسمح بتحرير لمحرر ومسؤول وترفض مشاهدًا وضيفًا.",
          en: "An authorization function allowing editing for editor and admin, rejecting viewer and guest.",
        },
        requirements: {
          ar: ["أدوار صريحة.", "رفض افتراضي لغير معروف."],
          en: ["Explicit roles.", "Default rejection for unknown."],
        },
        hint: {
          ar: "مجموعة أدوار مسموحة وفحص عضوية.",
          en: "Allowed-role set and membership check.",
        },
        solution: {
          language: "python",
          code: "def can_edit(role):\n    return role in {'editor', 'admin'}\n\nfor role in ['admin', 'editor', 'viewer', 'guest']:\n    print(role, can_edit(role))",
          explanation: {
            ar: "تفويض تحرير لدورين ورفض لغيرهما.",
            en: "Edit authorization for two roles, rejection for others.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملكية مورد",
          en: "Exercise: resource ownership",
        },
        prompt: {
          ar: "فحص وصول طلب لا يسمح إلا لمالكه أو مسؤول.",
          en: "An order access check allowing only its owner or an admin.",
        },
        requirements: {
          ar: ["ملكية أو دور مسؤول.", "رفض واضح لغيرهما."],
          en: ["Ownership or admin role.", "Clear rejection otherwise."],
        },
        hint: {
          ar: "شرطان بديلان في فحص واحد.",
          en: "Two alternative conditions in one check.",
        },
        solution: {
          language: "python",
          code: "order = {'owner': 'sara'}\ndef can_view(user, role):\n    return user == order['owner'] or role == 'admin'\n\nprint('owner:', can_view('sara', 'viewer'))\nprint('other:', can_view('omar', 'viewer'))\nprint('admin:', can_view('omar', 'admin'))",
          explanation: {
            ar: "مالك ومسؤول يصلان وغيرهما يرفض.",
            en: "Owner and admin access; others rejected.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حدود ثقة عند كل عبور منطقة.",
      "مصادقة هوية وتفويض صلاحية مورد.",
      "أقل امتياز يحد أثر اختراق.",
      "دفاع بطبقات مستقلة متعددة.",
      "أسرار خارج كود وتدوير عند تسرب.",
    ],
    takeawaysEn: [
      "Trust boundaries at every zone crossing.",
      "Authentication is identity; authorization is resource permission.",
      "Least privilege bounds breach impact.",
      "Independent multiple defense layers.",
      "Secrets outside code; rotate on leak.",
    ],
    glossary: [
      {
        term: "Trust Boundary",
        termAr: "حد ثقة",
        definition: {
          ar: "عبور بيانات بين منطقتي ثقة مختلفتين.",
          en: "Data crossing between different trust zones.",
        },
      },
      {
        term: "Least Privilege",
        termAr: "أقل امتياز",
        definition: {
          ar: "صلاحيات بقدر الحاجة فقط.",
          en: "Permissions only as needed.",
        },
      },
      {
        term: "Defense in Depth",
        termAr: "دفاع بطبقات",
        definition: {
          ar: "طبقات أمن مستقلة متعددة.",
          en: "Multiple independent security layers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "threats = [\n    ('passwords', 'credential stuffing', 'hashing + rate limit + MFA'),\n    ('payment data', 'database leak', 'tokenization + encryption'),\n    ('admin panel', 'stolen session', 'short sessions + audit'),\n]\nfor asset, attack, defense in threats:\n    print(asset, '|', attack, '->', defense)",
    quiz: [
      {
        questionAr: "مسجل يغير رقم مستند فيصل بيانات غيره. النقص؟",
        questionEn:
          "Logged-in user changes a document ID and reaches another's data. Missing piece?",
        optionsAr: [
          "مصادقة أقوى فقط",
          "رابط أطول",
          "إخفاء أرقام",
          "تفويض ملكية لكل مورد",
        ],
        optionsEn: [
          "Stronger authentication only",
          "Longer URL",
          "Hide IDs",
          "Per-resource ownership authorization",
        ],
        answer: 3,
        explanationAr: "هوية صحيحة لا تعني صلاحية مورد.",
        explanationEn: "Valid identity never means resource permission.",
      },
      {
        questionAr: "خدمة قراءة بصلاحية حذف قاعدة كاملة. المبدأ المنتهك؟",
        questionEn:
          "A read service with full database delete permission. Violated principle?",
        optionsAr: ["أقل امتياز", "توافر", "أداء", "قابلية توسع"],
        optionsEn: [
          "Least privilege",
          "Availability",
          "Performance",
          "Scalability",
        ],
        answer: 0,
        explanationAr: "صلاحيات بقدر حاجة تحد أثر اختراق.",
        explanationEn: "Need-sized permissions bound breach impact.",
      },
      {
        questionAr: "سر إنتاج ظهر في Git وحذف سطره. أول إجراء؟",
        questionEn:
          "A production secret appeared in Git; its line was deleted. First action?",
        optionsAr: [
          "اطمئنان بعد حذف",
          "تدوير السر فورًا كمسرب منشور",
          "إخفاء مستودع فقط",
          "تجاهل إن كان خاصًا",
        ],
        optionsEn: [
          "Relax after deletion",
          "Rotate the secret immediately as publicly leaked",
          "Hide repository only",
          "Ignore if private",
        ],
        answer: 1,
        explanationAr: "تاريخ ونسخ يحتفظان بسر محذوف سطرًا.",
        explanationEn: "History and clones retain a line-deleted secret.",
      },
      {
        questionAr: "جدار ناري وحده يحمي نظامًا حساسًا. الحكم؟",
        questionEn: "A firewall alone protecting a sensitive system. Verdict?",
        optionsAr: [
          "كافٍ دائمًا",
          "أقوى أمن",
          "طبقة واحدة؛ دفاع بطبقات مستقلة لازم",
          "لا حاجة لمصادقة",
        ],
        optionsEn: [
          "Always sufficient",
          "Strongest security",
          "One layer; independent defense in depth required",
          "No authentication needed",
        ],
        answer: 2,
        explanationAr: "فشل طبقة لا يجب أن يعني اختراقًا كاملًا.",
        explanationEn: "One layer failing must never mean full breach.",
      },
    ],
  },
  {
    slug: "observability-monitoring",
    titleAr:
      "قابلية المراقبة (Observability): سجلات وقياسات وتتبع يجيب ماذا حدث",
    titleEn: "Observability: logs, metrics, and traces answering what happened",
    summaryAr:
      "نظام موزع يفشل بلا إشارات صندوق أسود: سجلات منظمة وقياسات ذهبية وتتبع موزع بمعرف ارتباط وتنبيهات على أعراض مستخدم لا ضجيج آلات.",
    summaryEn:
      "A distributed system failing without signals is a black box: structured logs, golden metrics, distributed tracing with correlation IDs, and alerts on user symptoms, not machine noise.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Observability",
    prerequisitesAr: [
      "الدرس السابق: معمارية الأمن (Security Architecture): دفاع بطبقات وحدود ثقة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "ركائز مراقبة: سجل وقياس وتتبع.",
      "إشارات ذهبية: زمن وحركة وأخطاء وتشبع.",
      "معرف ارتباط عبر خدمات.",
      "تنبيه على أعراض لا أسباب ضجيج.",
      "لوحات تجيب أسئلة تشغيل حقيقية.",
    ],
    objectivesEn: [
      "Observability pillars: logs, metrics, traces.",
      "Golden signals: latency, traffic, errors, saturation.",
      "Correlation IDs across services.",
      "Alerting on symptoms, not noisy causes.",
      "Dashboards answering real operations questions.",
    ],
    explanationAr: [
      "مراقبة تقليدية تعرف أعطالًا متوقعة؛ قابلية مراقبة تجيب أسئلة جديدة عن نظام لم تتوقع حالته. ركائزها سجلات أحداث وقياسات رقمية وتتبع طلب عبر خدمات.",
      "إشارات ذهبية أربع: زمن استجابة وحركة طلبات ومعدل أخطاء وتشبع موارد. لوحة تبدأ بها تجيب هل المستخدم متألم وأين الاختناق قبل غرق تفاصيل.",
      "معرف ارتباط يولد عند دخول طلب ويرافق سجلات وتتبع كل خدمة يمر بها، فيعاد بناء رحلته كاملة عند حادث بدل تخمين عبر أنظمة منفصلة.",
      "تنبيه على أعراض مستخدم: معدل خطأ وزمن مئوي يخرقان هدف خدمة، لا كل ارتفاع معالج عابر. تنبيهات ضجيج تعلم فريقًا تجاهل تنبيه حقيقي.",
    ],
    explanationEn: [
      "Traditional monitoring knows expected failures; observability answers new questions about a system in an unforeseen state. Its pillars are event logs, numeric metrics, and request tracing across services.",
      "Four golden signals: latency, traffic, error rate, and resource saturation. A dashboard starting with them answers whether users hurt and where the bottleneck is before drowning in detail.",
      "A correlation ID generated at request entry accompanies logs and traces of every service it passes, rebuilding its full journey during incidents instead of guessing across separate systems.",
      "Alert on user symptoms: error rate and percentile latency breaching service objectives, not every transient CPU rise. Noisy alerts teach teams to ignore real ones.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نستورد json لسجلات منظمة. (2) سطر فارغ. (3) دالة سجل بمستوى ورسالة ومعرف. (4) قاموس سجل بحقول قابلة بحث. (5) طباعة JSON منظم قابل تحليل آلي. (6) سطر فارغ. (7) سجل نجاح طلب بمعرفه. (8) سجل فشل دفع بمعرف آخر.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Import json for structured logs. (2) Blank line. (3) Log function with level, message, ID. (4) Log dict with searchable fields. (5) Print structured JSON, machine-parseable. (6) Blank line. (7) Order success log with its ID. (8) Payment failure log with another ID.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import json\n\ndef log(level, message, request_id):\n    entry = {'level': level, 'message': message, 'request_id': request_id}\n    print(json.dumps(entry))\n\nlog('info', 'order placed', 'req-42')\nlog('error', 'payment failed', 'req-43')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            '{"level": "info", "message": "order placed", "request_id": "req-42"}\n{"level": "error", "message": "payment failed", "request_id": "req-43"}',
        },
      },
      {
        title: {
          ar: "إشارات ذهبية من بيانات طلبات",
          en: "Golden signals from request data",
        },
        paragraphs: {
          ar: [
            "طلبات بأزمنة ونجاح وفشل تتحول لإشارات: حركة بعدد، أخطاء بنسبة، زمن بمئوي. لوحة واحدة تجيب صحة مستخدم بثلاثة أرقام.",
            "تشبع مورد رابع يكمل صورة: معالج وذاكرة وطابور يقتربون سقفًا قبل انهيار زمن وأخطاء.",
          ],
          en: [
            "Requests with latencies and success/failure become signals: traffic by count, errors by rate, latency by percentile. One dashboard answers user health in three numbers.",
            "Resource saturation completes the picture: CPU, memory, and queues approaching ceilings before latency and errors collapse.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "requests = [\n    {'ms': 50, 'ok': True}, {'ms': 60, 'ok': True},\n    {'ms': 55, 'ok': True}, {'ms': 2000, 'ok': False},\n    {'ms': 70, 'ok': True},\n]\ntraffic = len(requests)\nerrors = sum(1 for r in requests if not r['ok'])\nlatencies = sorted(r['ms'] for r in requests)\nprint('traffic:', traffic)\nprint('error rate %:', errors / traffic * 100)\nprint('max latency ms:', latencies[-1])",
          explanation: {
            ar: "حركة وأخطاء وزمن من بيانات طلبات خام.",
            en: "Traffic, errors, and latency from raw request data.",
          },
          expectedOutput:
            "traffic: 5\nerror rate %: 20.0\nmax latency ms: 2000",
        },
        table: {
          title: {
            ar: "قرار: إشارة مراقبة؟",
            en: "Decision: observability signal?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ماذا حدث بطلب محدد",
                "سجلات وتتبع بمعرف",
                "رحلة كاملة قابلة بحث",
              ],
              cellsEn: [
                "What happened to a specific request",
                "Logs and trace by ID",
                "Searchable full journey",
              ],
            },
            {
              cellsAr: [
                "هل مستخدمون متألمون الآن",
                "قياسات ذهبية وتنبيه",
                "أخطاء وزمن مئوي",
              ],
              cellsEn: [
                "Are users hurting now",
                "Golden metrics and alerts",
                "Errors and percentile latency",
              ],
            },
            {
              cellsAr: [
                "أين يذهب زمن طلب بطيء",
                "تتبع موزع بمراحل",
                "زمن كل خدمة ظاهر",
              ],
              cellsEn: [
                "Where slow request time goes",
                "Distributed trace by stages",
                "Each service time visible",
              ],
            },
            {
              cellsAr: [
                "اقتراب سقف مورد",
                "تشبع وعمق طابور",
                "إنذار قبل انهيار",
              ],
              cellsEn: [
                "Approaching resource ceiling",
                "Saturation and queue depth",
                "Warning before collapse",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تتبع طلب بمعرف ارتباط",
          en: "Tracing a request by correlation ID",
        },
        paragraphs: {
          ar: [
            "طلب يمر بوابة وطلبات ودفعًا وسجلات كل خدمة تحمل معرفه نفسه؛ بحث واحد يعيد رحلته وموضع فشله بدقة.",
            "معرف يولد عند حافة وينتشر بنداءات صادرة؛ كسر سلسلته في خدمة يقطع تتبعًا كاملًا.",
          ],
          en: [
            "A request passes gateway, orders, and payment; every service's logs carry its same ID; one search rebuilds its journey and exact failure point.",
            "The ID generates at the edge and propagates on outbound calls; breaking its chain in one service cuts the whole trace.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def log(service, message, request_id):\n    print(request_id, service, message)\n\nrequest_id = 'req-100'\nlog('gateway', 'received', request_id)\nlog('orders', 'created', request_id)\nlog('payment', 'failed: card declined', request_id)",
          explanation: {
            ar: "رحلة طلب كاملة بمعرف ارتباط واحد.",
            en: "A full request journey under one correlation ID.",
          },
          expectedOutput:
            "req-100 gateway received\nreq-100 orders created\nreq-100 payment failed: card declined",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سجل منظم لا نص حر",
            en: "Tip: structured logs, not free text",
          },
          body: {
            ar: "سجلات JSON بحقول مستوى ومعرف وخدمة تبحث وتحلل آليًا؛ نص حر جميل للبشر وكابوس عند حادث بملايين أسطر.",
            en: "JSON logs with level, ID, and service fields search and analyze automatically; free text is pretty for humans and a nightmare during incidents with millions of lines.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه على ضجيج آلات",
          en: "Mistake: alerting on machine noise",
        },
        body: {
          ar: "كل ارتفاع معالج تنبيه يعلم تجاهلًا. نبه على أعراض مستخدم وهدف خدمة.",
          en: "Every CPU rise alerting teaches ignoring. Alert on user symptoms and service objectives.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات بلا معرف ارتباط",
          en: "Mistake: logs without correlation IDs",
        },
        body: {
          ar: "رحلة طلب عبر خدمات مستحيلة إعادة بناء. معرف عند حافة ينتشر دائمًا.",
          en: "A request journey across services impossible to rebuild. Edge-generated ID always propagating.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في سجلات",
          en: "Mistake: secrets in logs",
        },
        body: {
          ar: "كلمات مرور ورموز بسجلات تسرب واسعة الانتشار. تنقية حقول حساسة قبل كتابة.",
          en: "Passwords and tokens in logs are wide-spread leaks. Sanitize sensitive fields before writing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل منظم",
          en: "Exercise: structured log",
        },
        prompt: {
          ar: "سجل JSON بمستوى وخدمة ومعرف طلب ورسالة لحدث شحن.",
          en: "A JSON log with level, service, request ID, and message for a shipping event.",
        },
        requirements: {
          ar: ["حقول قابلة بحث.", "معرف ارتباط حاضر."],
          en: ["Searchable fields.", "Correlation ID present."],
        },
        hint: {
          ar: "نفس شكل log الدرس.",
          en: "Same lesson log shape.",
        },
        solution: {
          language: "python",
          code: "import json\n\nentry = {\n    'level': 'info',\n    'service': 'shipping',\n    'request_id': 'req-77',\n    'message': 'order shipped',\n}\nprint(json.dumps(entry))",
          explanation: {
            ar: "سجل شحن منظم قابل بحث وتحليل.",
            en: "A structured shipping log, searchable and analyzable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معدل أخطاء",
          en: "Exercise: error rate",
        },
        prompt: {
          ar: "احسب معدل أخطاء من نتائج طلبات واطبع تنبيهًا إن تجاوز 5%.",
          en: "Compute error rate from request results; print an alert if above 5%.",
        },
        requirements: {
          ar: ["نسبة أخطاء صريحة.", "عتبة تنبيه معلنة."],
          en: ["Explicit error rate.", "Declared alert threshold."],
        },
        hint: {
          ar: "أخطاء مقسومة على كل طلبات.",
          en: "Errors divided by all requests.",
        },
        solution: {
          language: "python",
          code: "results = [True, True, False, True, False, True, True, True, True, True]\nerrors = results.count(False)\nrate = errors / len(results) * 100\nprint('error rate %:', rate)\nif rate > 5:\n    print('ALERT: error budget burning')",
          explanation: {
            ar: "معدل أخطاء يتجاوز عتبة فيطلق تنبيهًا.",
            en: "Error rate breaching threshold, firing an alert.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجلات وقياسات وتتبع ركائز مراقبة.",
      "إشارات ذهبية تجيب ألم مستخدم.",
      "معرف ارتباط يعيد رحلة طلب.",
      "تنبيه أعراض لا ضجيج آلات.",
      "سجلات منظمة بلا أسرار.",
    ],
    takeawaysEn: [
      "Logs, metrics, and traces are observability pillars.",
      "Golden signals answer user pain.",
      "Correlation IDs rebuild request journeys.",
      "Alert on symptoms, not machine noise.",
      "Structured logs without secrets.",
    ],
    glossary: [
      {
        term: "Observability",
        termAr: "قابلية مراقبة",
        definition: {
          ar: "إجابة أسئلة جديدة عن حالة نظام.",
          en: "Answering new questions about system state.",
        },
      },
      {
        term: "Golden Signals",
        termAr: "إشارات ذهبية",
        definition: {
          ar: "زمن وحركة وأخطاء وتشبع.",
          en: "Latency, traffic, errors, saturation.",
        },
      },
      {
        term: "Distributed Tracing",
        termAr: "تتبع موزع",
        definition: {
          ar: "رحلة طلب عبر خدمات بمعرف واحد.",
          en: "A request journey across services under one ID.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def log(service, message, request_id):\n    print(request_id, service, message)\n\nrequest_id = 'req-100'\nlog('gateway', 'received', request_id)\nlog('orders', 'created', request_id)\nlog('payment', 'failed: card declined', request_id)",
    quiz: [
      {
        questionAr: "حادث موزع ولا تعرف أين فشل طلب محدد. النقص؟",
        questionEn:
          "Distributed incident; unknown where a specific request failed. Missing piece?",
        optionsAr: [
          "معرف ارتباط وتتبع عبر خدمات",
          "خوادم أكثر",
          "سجلات نصية أطول",
          "تنبيهات أكثر",
        ],
        optionsEn: [
          "Correlation ID and cross-service tracing",
          "More servers",
          "Longer text logs",
          "More alerts",
        ],
        answer: 0,
        explanationAr: "معرف واحد يعيد رحلة كاملة ببحث واحد.",
        explanationEn: "One ID rebuilds the full journey in one search.",
      },
      {
        questionAr: "تنبيهات معالج كل دقيقة والفريق يتجاهلها. الإصلاح؟",
        questionEn: "CPU alerts every minute, team ignoring them. Fix?",
        optionsAr: [
          "تنبيهات أسرع",
          "تنبيه على أعراض مستخدم وهدف خدمة",
          "إلغاء مراقبة",
          "معالج أكبر فقط",
        ],
        optionsEn: [
          "Faster alerts",
          "Alert on user symptoms and service objectives",
          "Remove monitoring",
          "Bigger CPU only",
        ],
        answer: 1,
        explanationAr: "ضجيج يعلم تجاهل حقيقي؛ أعراض تحسم.",
        explanationEn: "Noise teaches ignoring the real; symptoms decide.",
      },
      {
        questionAr: "كلمات مرور تظهر في سجلات تطبيق. الحكم؟",
        questionEn: "Passwords appearing in application logs. Verdict?",
        optionsAr: [
          "مفيد للتصحيح",
          "مقبول داخليًا",
          "تسرب واسع؛ تنقية حقول حساسة قبل كتابة",
          "لا أثر",
        ],
        optionsEn: [
          "Useful for debugging",
          "Fine internally",
          "Wide leak; sanitize sensitive fields before writing",
          "No effect",
        ],
        answer: 2,
        explanationAr: "سجلات تنتشر وتبقى؛ أسرار لا تدخلها أبدًا.",
        explanationEn: "Logs spread and persist; secrets never enter them.",
      },
      {
        questionAr: "لوحة صحة نظام تبدأ بأي إشارات؟",
        questionEn: "A system health dashboard starts with which signals?",
        optionsAr: [
          "ألوان وخطوط",
          "عدد ملفات",
          "أسماء فرق",
          "زمن وحركة وأخطاء وتشبع",
        ],
        optionsEn: [
          "Colors and fonts",
          "File count",
          "Team names",
          "Latency, traffic, errors, saturation",
        ],
        answer: 3,
        explanationAr: "إشارات ذهبية تجيب ألم مستخدم واختناقًا.",
        explanationEn: "Golden signals answer user pain and bottlenecks.",
      },
    ],
  },
  {
    slug: "deployment-cloud-cicd",
    titleAr:
      "النشر والسحابة وCI/CD (Deployment, Cloud & CI/CD): من كود إلى إنتاج بأمان متكرر",
    titleEn:
      "Deployment, cloud, and CI/CD: from code to production safely and repeatedly",
    summaryAr:
      "حاويات وبنية ككود وخطوط تكامل ونشر مستمرين واستراتيجيات إطلاق تدريجي وتراجع سريع: نشر ممل متكرر آمن بدل حدث مرعب نادر.",
    summaryEn:
      "Containers, infrastructure as code, continuous integration and delivery pipelines, gradual release strategies, and fast rollback: boring repeatable safe deployment instead of a rare terrifying event.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/CI/CD",
    prerequisitesAr: [
      "الدرس السابق: قابلية المراقبة (Observability): سجلات وقياسات وتتبع يجيب ماذا حدث.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "حاوية ببيئة ثابتة قابلة تكرار.",
      "بنية تحتية ككود مراجعة ومؤرشفة.",
      "خط CI باختبارات وبوابات جودة.",
      "نشر تدريجي وتراجع سريع.",
      "بيئات متطابقة من تطوير لإنتاج.",
    ],
    objectivesEn: [
      "Containers with fixed repeatable environments.",
      "Infrastructure as reviewed, versioned code.",
      "CI pipeline with tests and quality gates.",
      "Gradual deployment and fast rollback.",
      "Identical environments from development to production.",
    ],
    explanationAr: [
      "حاوية تغلف تطبيقًا واعتمادياته بصورة ثابتة تعمل بنفس الشكل في تطوير واختبار وإنتاج، فتنتهي حجة «يعمل عندي». صورة واحدة تترقى عبر بيئات لا تعاد بناؤها.",
      "بنية ككود تعرّف خوادم وشبكات وقواعد بملفات مراجعة ومؤرشفة، فبيئة تعاد بناؤها بأمر وتغيراتها تراجع ككود. نقر يدوي في وحدة تحكم سحابة معرفة ضائعة لا تتكرر.",
      "CI يدمج كودًا ويختبر آليًا عند كل دفع، وCD ينشر ناجحًا ببوابات جودة. نشر صغير متكرر أأمن من ضخم نادر لأن كل تغيير صغير وتراجعه سهل وتشخيصه واضح.",
      "إطلاق تدريجي: نسبة مستخدمين أولًا بمراقبة أخطاء، ثم توسع أو تراجع فوري. أعلام ميزات تفصل نشر كود عن إطلاق ميزة فيتحكم عمل بتوقيت ظهور.",
    ],
    explanationEn: [
      "A container packages an app and dependencies in a fixed image running identically in development, test, and production, ending the 'works on my machine' argument. One image promotes across environments, never rebuilt.",
      "Infrastructure as code defines servers, networks, and databases in reviewed versioned files, so environments rebuild by command and changes review like code. Manual cloud-console clicking is lost unrepeatable knowledge.",
      "CI merges code and tests automatically on every push; CD deploys success through quality gates. Small frequent deployment is safer than rare huge deployment because each change is small, rollback easy, diagnosis clear.",
      "Gradual release: a user percentage first with error monitoring, then expand or instantly roll back. Feature flags separate code deployment from feature launch, letting business control appearance timing.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) خط نشر بمراحل: بناء واختبار وفحص ونشر تدريجي. (2) نمر على كل مرحلة بترتيبها. (3) نعلن نجاح مرحلة قبل التالية. (4) نشر كامل بعد بوابات جودة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Deployment pipeline stages: build, test, scan, gradual deploy. (2) Iterate each stage in order. (3) Announce stage success before the next. (4) Complete deployment after quality gates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "pipeline = ['build', 'test', 'scan', 'deploy-staging', 'deploy-production']\nfor stage in pipeline:\n    print('Stage passed:', stage)\nprint('Deployment complete')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "Stage passed: build\nStage passed: test\nStage passed: scan\nStage passed: deploy-staging\nStage passed: deploy-production\nDeployment complete",
        },
      },
      {
        title: {
          ar: "إطلاق تدريجي بنسبة مستخدمين",
          en: "Gradual release by user percentage",
        },
        paragraphs: {
          ar: [
            "إصدار جديد لخمسة بالمئة مستخدمين بمراقبة أخطاء، فإن سلم توسع تدريجيًا وإن فشل تراجع قبل أن يلمس أغلبية. مخاطرة محصورة بنسبة صغيرة.",
            "محاكاة توزيع مستخدمين على إصدارين بنسبة إطلاق.",
          ],
          en: [
            "A new release to five percent of users with error monitoring; if healthy, expand gradually; if failing, roll back before touching the majority. Risk contained to a small percentage.",
            "Simulating user distribution across two versions by release percentage.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def version_for(user_id, percent_new):\n    return 'new' if user_id % 100 < percent_new else 'stable'\n\nusers = range(1, 21)\nnew_users = [u for u in users if version_for(u, 25) == 'new']\nprint('new version users:', new_users)\nprint('stable users:', len(users) - len(new_users))",
          explanation: {
            ar: "ربع مستخدمين على إصدار جديد وبقية على مستقر.",
            en: "A quarter of users on the new release; the rest stable.",
          },
          expectedOutput:
            "new version users: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]\nstable users: 0",
        },
        table: {
          title: {
            ar: "قرار: استراتيجية نشر؟",
            en: "Decision: deployment strategy?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تغيير صغير متكرر",
                "نشر مستمر ببوابات",
                "مخاطرة صغيرة كل مرة",
              ],
              cellsEn: [
                "Small frequent change",
                "Continuous deployment with gates",
                "Small risk each time",
              ],
            },
            {
              cellsAr: [
                "إصدار محفوف بمخاطرة",
                "إطلاق تدريجي نسبة",
                "مراقبة وتراجع مبكر",
              ],
              cellsEn: [
                "Risky release",
                "Gradual percentage release",
                "Monitoring and early rollback",
              ],
            },
            {
              cellsAr: ["ميزة بتوقيت عمل", "علم ميزة", "نشر منفصل عن إطلاق"],
              cellsEn: [
                "Feature with business timing",
                "Feature flag",
                "Deployment separated from launch",
              ],
            },
            {
              cellsAr: [
                "بيئات مختلفة النتائج",
                "حاويات وبنية ككود",
                "صورة واحدة تترقى",
              ],
              cellsEn: [
                "Environments with differing results",
                "Containers and infrastructure as code",
                "One image promotes",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "علم ميزة يفصل نشرًا عن إطلاق",
          en: "Feature flag separating deployment from launch",
        },
        paragraphs: {
          ar: [
            "كود ميزة ينشر مطفأً بعلم، ويشعل تدريجيًا أو لفريق داخلي أولًا، ويطفأ فورًا عند مشكلة بلا نشر تراجعي. تحكم عمل بتوقيت ظهور مستقل عن مهندسين.",
            "أعلام قديمة متراكمة دين تقني؛ علم بمالك وتاريخ إزالة أو يتحول متاهة شروط.",
          ],
          en: [
            "Feature code deploys dark behind a flag, switches on gradually or for an internal team first, and switches off instantly on trouble without a rollback deployment. Business controls appearance timing independent of engineers.",
            "Accumulated old flags are technical debt; a flag needs an owner and removal date or becomes a conditional maze.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "flags = {'new_checkout': False, 'dark_mode': True}\ndef checkout():\n    if flags['new_checkout']:\n        print('New checkout flow')\n    else:\n        print('Classic checkout flow')\n\ncheckout()\nflags['new_checkout'] = True\ncheckout()",
          explanation: {
            ar: "ميزة منشورة مطفأة ثم مشعلة بعلم فورًا.",
            en: "A feature deployed dark, then switched on by flag instantly.",
          },
          expectedOutput: "Classic checkout flow\nNew checkout flow",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تراجع مختبر قبل احتياجه",
            en: "Tip: test rollback before needing it",
          },
          body: {
            ar: "خطة تراجع لم تجرب خطة وهمية. جرب تراجعًا دوريًا ببيئة اختبار وقس زمنه؛ حادث إنتاج ليس وقت اكتشاف خطوات ناقصة.",
            en: "An untested rollback plan is an imaginary plan. Practice rollback periodically in test environments and measure its time; production incidents are no time to discover missing steps.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر ضخم نادر",
          en: "Mistake: rare huge deployment",
        },
        body: {
          ar: "أشهر تغييرات دفعة واحدة مخاطرة وتشخيص مستحيل. صغير متكرر ببوابات.",
          en: "Months of changes at once: risk and impossible diagnosis. Small and frequent with gates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بنية بنقر يدوي",
          en: "Mistake: infrastructure by manual clicking",
        },
        body: {
          ar: "بيئة لا تعاد بناؤها ومعرفة ضائعة. بنية ككود مراجعة مؤرشفة.",
          en: "An environment that cannot rebuild, knowledge lost. Reviewed versioned infrastructure as code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعلام ميزات خالدة",
          en: "Mistake: immortal feature flags",
        },
        body: {
          ar: "شروط متراكمة متاهة سلوك. مالك وتاريخ إزالة لكل علم.",
          en: "Accumulated conditionals are a behavior maze. An owner and removal date per flag.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط نشر ببوابة",
          en: "Exercise: pipeline with a gate",
        },
        prompt: {
          ar: "خط مراحل يتوقف عند فشل اختبار ولا ينشر إنتاجًا.",
          en: "A stage pipeline stopping at test failure and never deploying production.",
        },
        requirements: {
          ar: ["بوابة جودة صريحة.", "توقف قبل نشر."],
          en: ["Explicit quality gate.", "Stop before deployment."],
        },
        hint: {
          ar: "فحص نتيجة مرحلة قبل متابعة.",
          en: "Check stage result before continuing.",
        },
        solution: {
          language: "python",
          code: "stages = [('build', True), ('test', False), ('deploy', True)]\nfor name, passed in stages:\n    if not passed:\n        print('Pipeline stopped at', name)\n        break\n    print('passed', name)",
          explanation: {
            ar: "فشل اختبار يوقف خطًا قبل نشر إنتاج.",
            en: "Test failure stopping the pipeline before production.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: علم ميزة",
          en: "Exercise: feature flag",
        },
        prompt: {
          ar: "علم بحث جديد مطفأ ثم مشعل يغير سلوكًا بلا إعادة نشر محاكاة.",
          en: "A new-search flag off then on changing behavior without simulated redeployment.",
        },
        requirements: {
          ar: ["سلوكان بعلم واحد.", "إشعال فوري."],
          en: ["Two behaviors by one flag.", "Instant switch-on."],
        },
        hint: {
          ar: "نفس شكل علم الدرس.",
          en: "Same lesson flag shape.",
        },
        solution: {
          language: "python",
          code: "flags = {'new_search': False}\ndef search(query):\n    engine = 'new' if flags['new_search'] else 'classic'\n    print(engine, 'search:', query)\n\nsearch('shoes')\nflags['new_search'] = True\nsearch('shoes')",
          explanation: {
            ar: "بحث كلاسيكي ثم جديد بإشعال علم.",
            en: "Classic search, then new by switching a flag.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حاوية صورة ثابتة تترقى عبر بيئات.",
      "بنية ككود مراجعة تعاد بناؤها.",
      "نشر صغير متكرر ببوابات أأمن.",
      "إطلاق تدريجي وتراجع مختبر سريع.",
      "علم ميزة يفصل نشرًا عن إطلاق.",
    ],
    takeawaysEn: [
      "Container images are fixed and promote across environments.",
      "Infrastructure as code is reviewed and rebuildable.",
      "Small frequent gated deployment is safer.",
      "Gradual release and tested fast rollback.",
      "Feature flags separate deployment from launch.",
    ],
    glossary: [
      {
        term: "CI/CD",
        termAr: "تكامل ونشر مستمران",
        definition: {
          ar: "دمج واختبار ونشر آلي ببوابات.",
          en: "Automated merge, test, and deployment with gates.",
        },
      },
      {
        term: "Infrastructure as Code",
        termAr: "بنية ككود",
        definition: {
          ar: "تعريف بنية بملفات مراجعة مؤرشفة.",
          en: "Defining infrastructure in reviewed versioned files.",
        },
      },
      {
        term: "Feature Flag",
        termAr: "علم ميزة",
        definition: {
          ar: "مفتاح يشعل ميزة منشورة أو يطفئها.",
          en: "A switch turning a deployed feature on or off.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "flags = {'new_checkout': False, 'dark_mode': True}\ndef checkout():\n    if flags['new_checkout']:\n        print('New checkout flow')\n    else:\n        print('Classic checkout flow')\n\ncheckout()\nflags['new_checkout'] = True\ncheckout()",
    quiz: [
      {
        questionAr: "نشر كل ثلاثة أشهر بتغييرات ضخمة مرعبة. الإصلاح؟",
        questionEn:
          "Deploying every three months with huge terrifying changes. Fix?",
        optionsAr: [
          "نشر سنوي أكبر",
          "نشر صغير متكرر ببوابات جودة آلية",
          "اختبار يدوي فقط",
          "حذف بوابات",
        ],
        optionsEn: [
          "Bigger yearly deployment",
          "Small frequent deployment with automated quality gates",
          "Manual testing only",
          "Remove gates",
        ],
        answer: 1,
        explanationAr: "تغيير صغير مخاطرة صغيرة وتشخيص واضح.",
        explanationEn: "Small change means small risk and clear diagnosis.",
      },
      {
        questionAr: "بيئة إنتاج بنيت بنقر يدوي لا يعاد. الحل؟",
        questionEn:
          "Production environment built by manual clicking, unrebuildable. Fix?",
        optionsAr: [
          "توثيق لقطات شاشة",
          "شخص واحد يعرفها",
          "بنية ككود مراجعة مؤرشفة",
          "تجاهل",
        ],
        optionsEn: [
          "Screenshot documentation",
          "One person knows it",
          "Reviewed versioned infrastructure as code",
          "Ignore",
        ],
        answer: 2,
        explanationAr: "بيئة تعاد بأمر وتغيراتها تراجع ككود.",
        explanationEn:
          "Environments rebuild by command; changes review like code.",
      },
      {
        questionAr: "إصدار محفوف بمخاطرة لكل مستخدمين دفعة واحدة. البديل؟",
        questionEn: "A risky release to all users at once. Alternative?",
        optionsAr: [
          "إطلاق ليلي صامت",
          "بلا مراقبة",
          "تراجع غير مختبر",
          "إطلاق تدريجي نسبة بمراقبة وتراجع",
        ],
        optionsEn: [
          "Silent night launch",
          "No monitoring",
          "Untested rollback",
          "Gradual percentage release with monitoring and rollback",
        ],
        answer: 3,
        explanationAr: "مخاطرة محصورة بنسبة صغيرة أولًا.",
        explanationEn: "Risk contained to a small percentage first.",
      },
      {
        questionAr: "ميزة منشورة يجب أن تظهر بتوقيت تسويقي. الأداة؟",
        questionEn: "A deployed feature must appear at marketing timing. Tool?",
        optionsAr: [
          "علم ميزة يفصل نشرًا عن إطلاق",
          "نشر مؤجل مرعب",
          "فرع كود طويل",
          "حذف ميزة",
        ],
        optionsEn: [
          "Feature flag separating deployment from launch",
          "Terrifying delayed deployment",
          "Long code branch",
          "Remove feature",
        ],
        answer: 0,
        explanationAr: "كود ينشر مطفأً ويشعل بقرار عمل.",
        explanationEn:
          "Code deploys dark and switches on by business decision.",
      },
    ],
  },
  {
    slug: "adr-c4-documentation",
    titleAr: "وثائق القرار والمخططات (ADR & C4): معمارية تُقرأ بعد سنة",
    titleEn:
      "Decision records and diagrams (ADR & C4): architecture readable a year later",
    summaryAr:
      "قرار بلا سبب يعاد نقاشه، ومخطط بلا مستوى يربك قارئه: سجلات قرار معماري قصيرة ونموذج C4 بمستويات سياق وحاويات ومكونات وكود توثق لماذا قبل ماذا.",
    summaryEn:
      "A decision without reasons gets re-debated, and a diagram without level confuses readers: short architecture decision records and the C4 model at context, container, component, and code levels document why before what.",
    duration: "75 دقيقة",
    source: "https://c4model.com",
    prerequisitesAr: [
      "الدرس السابق: النشر والسحابة وCI/CD (Deployment, Cloud & CI/CD): من كود إلى إنتاج بأمان متكرر.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "سجل قرار ADR بسياق وبدائل وعواقب.",
      "مستويات C4 الأربعة بجمهورها.",
      "مخطط سياق يرسم حدود نظام.",
      "توثيق خفيف يعيش مع كود.",
      "قرارات مهملة تستبدل لا تمحى.",
    ],
    objectivesEn: [
      "An ADR with context, alternatives, and consequences.",
      "The four C4 levels and their audiences.",
      "A context diagram drawing system boundaries.",
      "Lightweight documentation living with code.",
      "Deprecated decisions superseded, never erased.",
    ],
    explanationAr: [
      "ADR سجل قصير لقرار معماري: عنوان وسياق مشكلة وقرار وبدائل مرفوضة وعواقب. صفحة واحدة تحفظ لماذا اخترنا قاعدة أو نمطًا حين ينسى الجميع بعد سنة.",
      "C4 مستويات تقريب: سياق نظام ومستخدمون وأنظمة خارجية، حاويات تطبيقات وقواعد، مكونات داخل حاوية، وكود عند حاجة نادرة. كل مستوى جمهور وسؤال مختلف.",
      "توثيق يعيش مع كود في مستودع يراجع ويحدث مع تغيير؛ وثيقة منفصلة بعيدة تتعفن بصمت وتصبح كذبًا واثقًا. خفيف محدث خير من شامل ميت.",
      "قرار مستبدل يوسم مهملًا ويربط بجديده لا يمحى؛ تاريخ قرارات يشرح تطور نظام ويمنع إعادة أخطاء مدروسة سابقًا.",
    ],
    explanationEn: [
      "An ADR is a short record of an architectural decision: title, problem context, decision, rejected alternatives, and consequences. One page preserving why we chose a database or pattern when everyone forgets a year later.",
      "C4 zoom levels: system context with users and external systems, containers of applications and databases, components inside a container, and code when rarely needed. Each level a different audience and question.",
      "Documentation living with code in the repository reviews and updates with change; a distant separate document rots silently into confident lies. Lightweight and current beats comprehensive and dead.",
      "A superseded decision is marked deprecated and linked to its replacement, never erased; decision history explains system evolution and prevents repeating previously studied mistakes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) سجل قرار معماري قصير. (2) عنوان قرار واضح محدد. (3) سياق مشكلة دفع للقرار. (4) قرار متخذ بصيغة حاسمة. (5) بدائل مرفوضة بأسبابها. (6) عواقب مكاسب وأثمان معًا. (7) إغلاق سجل القرار. (8) نمر على حقول سجل. (9) نطبع قرارًا كاملًا بصفحة واحدة.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) A short architecture decision record. (2) Clear specific decision title. (3) Problem context driving the decision. (4) Decision taken in decisive wording. (5) Rejected alternatives with reasons. (6) Consequences: gains and prices together. (7) Close the decision record. (8) Iterate record fields. (9) Print a complete decision on one page.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "adr = {\n    'title': 'Use PostgreSQL for orders',\n    'context': 'Orders need transactions and relations',\n    'decision': 'PostgreSQL as primary store',\n    'alternatives': ['MongoDB: weaker transactions'],\n    'consequences': ['Strong consistency', 'Vertical scaling first'],\n}\nfor key, value in adr.items():\n    print(key, ':', value)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "title : Use PostgreSQL for orders\ncontext : Orders need transactions and relations\ndecision : PostgreSQL as primary store\nalternatives : ['MongoDB: weaker transactions']\nconsequences : ['Strong consistency', 'Vertical scaling first']",
        },
      },
      {
        title: {
          ar: "مخطط سياق C4 نصيًا",
          en: "A textual C4 context diagram",
        },
        paragraphs: {
          ar: [
            "سياق نظام متجر: عميل ومسؤول يستخدمانه، ومزود دفع وبريد خارجيان يتصل بهما. حدود نظام واضحة قبل غوص مكونات داخلية.",
            "مخطط سياق يجيب ما النظام ومن يستخدمه وبم يتصل؛ جمهور عمل وإدارة قبل مهندسين.",
          ],
          en: [
            "Store system context: customer and admin using it, external payment and email providers it connects to. Clear system boundaries before diving into internal components.",
            "A context diagram answers what the system is, who uses it, and what it connects to; business and management audience before engineers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "context = {\n    'users': ['customer', 'admin'],\n    'system': 'Sanad Store',\n    'external': ['payment provider', 'email provider'],\n}\nprint('Users:', ', '.join(context['users']))\nprint('System:', context['system'])\nprint('External:', ', '.join(context['external']))",
          explanation: {
            ar: "سياق نظام بمستخدميه واتصالاته الخارجية.",
            en: "System context with users and external connections.",
          },
          expectedOutput:
            "Users: customer, admin\nSystem: Sanad Store\nExternal: payment provider, email provider",
        },
        table: {
          title: {
            ar: "قرار: مستوى توثيق؟",
            en: "Decision: documentation level?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قرار كبير يصعب عكسه",
                "ADR صفحة واحدة",
                "لماذا وبدائل وعواقب",
              ],
              cellsEn: [
                "Big hard-to-reverse decision",
                "One-page ADR",
                "Why, alternatives, consequences",
              ],
            },
            {
              cellsAr: [
                "جمهور عمل وإدارة",
                "مخطط سياق C4",
                "حدود ومستخدمون وخارجي",
              ],
              cellsEn: [
                "Business and management audience",
                "C4 context diagram",
                "Boundaries, users, externals",
              ],
            },
            {
              cellsAr: [
                "مهندسون جدد بنظام",
                "حاويات ومكونات C4",
                "بنية تشغيل وتواصل",
              ],
              cellsEn: [
                "Engineers new to a system",
                "C4 containers and components",
                "Runtime and communication structure",
              ],
            },
            {
              cellsAr: [
                "تفاصيل كلاس متغيرة",
                "كود واختبارات",
                "توثيق يتعفن سريعًا",
              ],
              cellsEn: [
                "Changing class details",
                "Code and tests",
                "Documentation rots fast",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حاويات C4: تطبيقات وقواعد",
          en: "C4 containers: applications and databases",
        },
        paragraphs: {
          ar: [
            "تقريب ثانٍ: واجهة ويب وواجهة API وقاعدة وطابور حاويات تتواصل ببروتوكولات معلنة. مهندسون يرون بنية نشر وتواصل بلا غرق كلاسات.",
            "حاوية C4 وحدة تشغيل لا حاوية Docker بالضرورة؛ مصطلح نموذج لا تقنية نشر.",
          ],
          en: [
            "Second zoom: web UI, API, database, and queue containers communicating by declared protocols. Engineers see deployment and communication structure without drowning in classes.",
            "A C4 container is a runtime unit, not necessarily a Docker container; model terminology, not deployment technology.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "containers = [\n    ('web-ui', 'HTTPS', 'api'),\n    ('api', 'SQL', 'database'),\n    ('api', 'events', 'queue'),\n    ('worker', 'consume', 'queue'),\n]\nfor source, protocol, target in containers:\n    print(source, '--' + protocol + '-->', target)",
          explanation: {
            ar: "حاويات نظام وبروتوكولات تواصلها المعلنة.",
            en: "System containers and their declared communication protocols.",
          },
          expectedOutput:
            "web-ui --HTTPS--> api\napi --SQL--> database\napi --events--> queue\nworker --consume--> queue",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق لماذا لا ماذا فقط",
            en: "Tip: document why, not only what",
          },
          body: {
            ar: "الكود يقول ماذا بني؛ ADR يقول لماذا وبدائل رفضت وعواقب قبلت. لماذا هي ما يضيع بعد سنة ويعاد نقاشه بلا سجل.",
            en: "Code says what was built; an ADR says why, which alternatives were rejected, and which consequences accepted. Why is what vanishes after a year and gets re-debated without a record.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وثيقة شاملة ميتة",
          en: "Mistake: comprehensive dead document",
        },
        body: {
          ar: "مئة صفحة لا تحدث تصبح كذبًا واثقًا. خفيف مع كود يراجع ويحدث.",
          en: "A hundred unupdated pages become confident lies. Lightweight with code, reviewed and updated.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مخطط بلا مستوى",
          en: "Mistake: diagram without level",
        },
        body: {
          ar: "مستخدمون وكلاسات وقواعد بمخطط واحد يربك كل جمهور. مستوى C4 واحد لكل مخطط.",
          en: "Users, classes, and databases in one diagram confuse every audience. One C4 level per diagram.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محو قرار مستبدل",
          en: "Mistake: erasing superseded decisions",
        },
        body: {
          ar: "تاريخ مفقود يعيد أخطاء مدروسة. وسم مهمل وربط بجديد.",
          en: "Lost history repeats studied mistakes. Mark deprecated and link to replacement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ADR كاش",
          en: "Exercise: cache ADR",
        },
        prompt: {
          ar: "سجل قرار كاش بسياق وقرار وبديل مرفوض وعواقب واطبعه.",
          en: "A cache decision record with context, decision, rejected alternative, and consequences; print it.",
        },
        requirements: {
          ar: ["حقول ADR كاملة.", "عواقب مكسب وثمن."],
          en: ["Complete ADR fields.", "Consequences: gain and price."],
        },
        hint: {
          ar: "نفس شكل ADR الدرس.",
          en: "Same lesson ADR shape.",
        },
        solution: {
          language: "python",
          code: "adr = {\n    'title': 'Cache catalog in memory',\n    'context': 'Catalog reads dominate and tolerate minutes stale',\n    'decision': 'In-memory cache with 5-minute TTL',\n    'alternatives': ['Redis now: extra operations cost'],\n    'consequences': ['Fast reads', 'Stale up to 5 minutes'],\n}\nfor key, value in adr.items():\n    print(key, ':', value)",
          explanation: {
            ar: "قرار كاش موثق ببدائله وعواقبه.",
            en: "A cache decision documented with alternatives and consequences.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياق نظام عيادة",
          en: "Exercise: clinic system context",
        },
        prompt: {
          ar: "سياق C4 نصي لنظام عيادة بمستخدمين وأنظمة خارجية.",
          en: "A textual C4 context for a clinic system with users and external systems.",
        },
        requirements: {
          ar: ["مستخدمون وخارجي وحدود.", "مستوى سياق فقط."],
          en: ["Users, externals, boundaries.", "Context level only."],
        },
        hint: {
          ar: "نفس شكل سياق متجر الدرس.",
          en: "Same lesson store context shape.",
        },
        solution: {
          language: "python",
          code: "context = {\n    'users': ['patient', 'doctor', 'receptionist'],\n    'system': 'Clinic System',\n    'external': ['SMS provider', 'insurance API'],\n}\nprint('System:', context['system'])\nprint('Users:', ', '.join(context['users']))\nprint('External:', ', '.join(context['external']))",
          explanation: {
            ar: "حدود عيادة ومستخدموها واتصالاتها بسياق واحد.",
            en: "Clinic boundaries, users, and connections in one context.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ADR صفحة لماذا وبدائل وعواقب.",
      "C4 تقريب بسياق وحاويات ومكونات وكود.",
      "مخطط بمستوى واحد لجمهور واحد.",
      "توثيق خفيف يعيش مع كود.",
      "قرار مستبدل يوسم لا يمحى.",
    ],
    takeawaysEn: [
      "An ADR is one page of why, alternatives, consequences.",
      "C4 zooms: context, containers, components, code.",
      "One diagram level for one audience.",
      "Lightweight documentation lives with code.",
      "Superseded decisions are marked, never erased.",
    ],
    glossary: [
      {
        term: "ADR",
        termAr: "سجل قرار معماري",
        definition: {
          ar: "وثيقة قصيرة لقرار وبدائله وعواقبه.",
          en: "A short record of a decision, alternatives, consequences.",
        },
      },
      {
        term: "C4 Model",
        termAr: "نموذج C4",
        definition: {
          ar: "مخططات تقريب بسياق وحاويات ومكونات وكود.",
          en: "Zoom diagrams: context, containers, components, code.",
        },
      },
      {
        term: "Context Diagram",
        termAr: "مخطط سياق",
        definition: {
          ar: "حدود نظام ومستخدموه واتصالاته الخارجية.",
          en: "System boundaries, users, and external connections.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "containers = [\n    ('web-ui', 'HTTPS', 'api'),\n    ('api', 'SQL', 'database'),\n    ('api', 'events', 'queue'),\n    ('worker', 'consume', 'queue'),\n]\nfor source, protocol, target in containers:\n    print(source, '--' + protocol + '-->', target)",
    quiz: [
      {
        questionAr: "قرار قاعدة يعاد نقاشه كل شهر بلا سبب مكتوب. الحل؟",
        questionEn:
          "A database decision re-debated monthly with no written reason. Fix?",
        optionsAr: [
          "اجتماع أطول",
          "تصويت متكرر",
          "ADR بسياق وبدائل وعواقب",
          "حذف قرار",
        ],
        optionsEn: [
          "Longer meeting",
          "Repeated voting",
          "An ADR with context, alternatives, consequences",
          "Delete the decision",
        ],
        answer: 2,
        explanationAr: "لماذا موثقة تنهي إعادة نقاش بلا معطيات جديدة.",
        explanationEn: "Documented why ends re-debate without new data.",
      },
      {
        questionAr:
          "مخطط فيه مستخدمون وكلاسات وقواعد معًا يربك الجميع. الإصلاح؟",
        questionEn:
          "A diagram with users, classes, and databases together confusing everyone. Fix?",
        optionsAr: [
          "ألوان أكثر",
          "مخطط أكبر",
          "حذف مخططات",
          "مستوى C4 واحد لكل مخطط وجمهور",
        ],
        optionsEn: [
          "More colors",
          "Bigger diagram",
          "Remove diagrams",
          "One C4 level per diagram and audience",
        ],
        answer: 3,
        explanationAr: "تقريب بمستوى يجيب سؤال جمهور محدد.",
        explanationEn: "Zoom by level answers a specific audience's question.",
      },
      {
        questionAr: "وثيقة معمارية مئة صفحة لم تحدث منذ سنة. الحكم؟",
        questionEn:
          "A hundred-page architecture document unupdated for a year. Verdict?",
        optionsAr: [
          "كذب واثق؛ خفيف مع كود يحدث",
          "مرجع موثوق",
          "شمول ممتاز",
          "لا أثر",
        ],
        optionsEn: [
          "Confident lies; lightweight with code that updates",
          "Trusted reference",
          "Excellent comprehensiveness",
          "No effect",
        ],
        answer: 0,
        explanationAr: "توثيق يعيش مع كود أو يتعفن بصمت.",
        explanationEn: "Documentation lives with code or rots silently.",
      },
      {
        questionAr: "قرار مستبدل بجديد. معاملة سجله القديم؟",
        questionEn:
          "A decision superseded by a new one. Treatment of its old record?",
        optionsAr: [
          "حذف فوري",
          "وسم مهمل وربط بجديد لا محو",
          "إخفاء",
          "تعديل صامت",
        ],
        optionsEn: [
          "Immediate deletion",
          "Mark deprecated and link to replacement, never erase",
          "Hide it",
          "Silent edit",
        ],
        answer: 1,
        explanationAr: "تاريخ قرارات يشرح تطورًا ويمنع إعادة أخطاء.",
        explanationEn:
          "Decision history explains evolution and prevents repeating mistakes.",
      },
    ],
  },
  {
    slug: "architecture-review-evolution",
    titleAr:
      "مراجعة المعمارية وتطورها (Review & Evolution): تقييم وخنق تدريجي للقديم",
    titleEn:
      "Architecture review and evolution: evaluation and strangling the legacy gradually",
    summaryAr:
      "معمارية تراجع بسيناريوهات سمات ومخاطر، ونظام قديم يستبدل تدريجيًا بنمط خنق (Strangler Fig) لا إعادة كتابة مرعبة: تطور آمن بقياس وخطوات صغيرة قابلة تراجع.",
    summaryEn:
      "Architecture reviewed by attribute scenarios and risks, and legacy systems replaced gradually via the strangler fig pattern, not terrifying rewrites: safe evolution by measurement and small reversible steps.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Strangler_fig_pattern",
    prerequisitesAr: [
      "الدرس السابق: وثائق القرار والمخططات (ADR & C4): معمارية تُقرأ بعد سنة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "مراجعة معمارية بسيناريوهات سمات.",
      "مخاطر وحساسية ونقاط مقايضة.",
      "خنق تدريجي لنظام قديم.",
      "إعادة كتابة كاملة مخاطرها.",
      "لياقة معمارية بفحوص آلية.",
    ],
    objectivesEn: [
      "Architecture review by attribute scenarios.",
      "Risks, sensitivities, and trade-off points.",
      "Gradual strangling of a legacy system.",
      "Full rewrite risks.",
      "Architecture fitness functions with automated checks.",
    ],
    explanationAr: [
      "مراجعة معمارية تختبر قرارات بسيناريوهات سمات ذات أولوية: ذروة وفشل وتغيير وهجوم. كل سيناريو يكشف خطرًا أو حساسية قرار أو نقطة مقايضة بين سمات.",
      "نظام قديم يعمل بمعرفة عمل متراكمة لا يفهمها أحد كاملة؛ إعادة كتابة كاملة تراهن بكل شيء وتفقد حالات حدية صامتة. خنق تدريجي يوجه أجزاء لنظام جديد جزءًا جزءًا خلف واجهة ثابتة.",
      "نمط خنق (Strangler Fig): واجهة أمام قديم وجديد توجه مسارات تدريجيًا، وكل جزء منتقل يختبر إنتاجيًا ويراجع بسهولة، حتى يذبل قديم ويحذف بأمان.",
      "دوال لياقة معمارية فحوص آلية مستمرة: حدود وحدات وزمن استجابة وتغطية واعتماديات ممنوعة. تطور بلا انزلاق صامت عن سمات مقصودة.",
    ],
    explanationEn: [
      "Architecture review tests decisions against prioritized attribute scenarios: peak, failure, change, attack. Each scenario reveals a risk, a decision sensitivity, or a trade-off point between attributes.",
      "A legacy system works with accumulated business knowledge nobody fully understands; a full rewrite bets everything and loses silent edge cases. Gradual strangling routes parts to a new system piece by piece behind a stable interface.",
      "Strangler fig pattern: a facade before old and new routes paths gradually; each migrated part tests in production and rolls back easily, until the old withers and deletes safely.",
      "Architecture fitness functions are continuous automated checks: module boundaries, latency, coverage, forbidden dependencies. Evolution without silent drift from intended attributes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) خريطة توجيه مسارات بين قديم وجديد. (2) منتجات انتقلت لنظام جديد. (3) طلبات ما تزال بنظام قديم. (4) دفع ما يزال بنظام قديم. (5) إغلاق خريطة التوجيه. (6) معالج واجهة خنق أمام نظامين. (7) يختار هدف مسار من خريطة. (8) يطبع مسارًا ووجهته الحالية. (9) سطر فارغ. (10) تجربة مسارات ثلاثة. (11) توجيه كل مسار لوجهته.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Route map between legacy and new. (2) Products migrated to the new system. (3) Orders still on the legacy system. (4) Checkout still on the legacy system. (5) Close the route map. (6) Strangler facade handler before both systems. (7) Chooses a path target from the map. (8) Prints path and its current destination. (9) Blank line. (10) Try three paths. (11) Route each path to its destination.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "routes = {\n    '/products': 'new',\n    '/orders': 'legacy',\n    '/checkout': 'legacy',\n}\ndef handle(path):\n    target = routes.get(path, 'legacy')\n    print(path, '->', target)\n\nfor path in ['/products', '/orders', '/checkout']:\n    handle(path)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "/products -> new\n/orders -> legacy\n/checkout -> legacy",
        },
      },
      {
        title: {
          ar: "مراجعة بسيناريوهات سمات",
          en: "Review by attribute scenarios",
        },
        paragraphs: {
          ar: [
            "سيناريوهات ذروة وفشل وتغيير تقيّم معمارية مقترحة قبل بناء مكلف؛ كل سيناريو نتيجة وخطر وإجراء تخفيف. مراجعة بأسئلة حادة لا إعجاب مخطط.",
            "محاكاة جدول مراجعة بسيناريو ونتيجة وخطر.",
          ],
          en: [
            "Peak, failure, and change scenarios evaluate a proposed architecture before costly building; each scenario yields a result, risk, and mitigation. Review by sharp questions, not diagram admiration.",
            "Simulating a review table with scenario, result, and risk.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "review = [\n    ('peak 10x traffic', 'scales with replicas', 'database bottleneck'),\n    ('payment provider down', 'degrades gracefully', 'revenue pause'),\n    ('new country launch', 'config change only', 'tax rules unknown'),\n]\nfor scenario, result, risk in review:\n    print(scenario, '|', result, '| risk:', risk)",
          explanation: {
            ar: "سيناريوهات مراجعة بنتائج ومخاطر صريحة.",
            en: "Review scenarios with explicit results and risks.",
          },
          expectedOutput:
            "peak 10x traffic | scales with replicas | risk: database bottleneck\npayment provider down | degrades gracefully | risk: revenue pause\nnew country launch | config change only | risk: tax rules unknown",
        },
        table: {
          title: {
            ar: "قرار: تطور نظام قديم؟",
            en: "Decision: evolving a legacy system?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قديم يعمل بمعرفة متراكمة",
                "خنق تدريجي",
                "جزء جزء خلف واجهة",
              ],
              cellsEn: [
                "Legacy working with accumulated knowledge",
                "Gradual strangling",
                "Piece by piece behind a facade",
              ],
            },
            {
              cellsAr: [
                "قديم صغير مفهوم تمامًا",
                "إعادة كتابة محسوبة",
                "مخاطرة محدودة مفهومة",
              ],
              cellsEn: [
                "Small fully understood legacy",
                "Calculated rewrite",
                "Bounded understood risk",
              ],
            },
            {
              cellsAr: [
                "سمات تنزلق مع تغييرات",
                "دوال لياقة آلية",
                "فحص مستمر بكل بناء",
              ],
              cellsEn: [
                "Attributes drifting with changes",
                "Automated fitness functions",
                "Continuous check per build",
              ],
            },
            {
              cellsAr: [
                "معمارية مقترحة مكلفة",
                "مراجعة سيناريوهات أولًا",
                "مخاطر قبل بناء",
              ],
              cellsEn: [
                "Costly proposed architecture",
                "Scenario review first",
                "Risks before building",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دوال لياقة تفحص حدودًا آليًا",
          en: "Fitness functions checking boundaries automatically",
        },
        paragraphs: {
          ar: [
            "فحص اعتماديات ممنوعة وزمن استجابة في خط بناء يمنع انزلاق معمارية صامتًا مع كل تغيير. لياقة مستمرة لا مراجعة سنوية متأخرة.",
            "محاكاة فحص حدود وحدات يرفض اعتمادًا ممنوعًا قبل دمج.",
          ],
          en: [
            "Forbidden-dependency and latency checks in the build pipeline prevent silent architecture drift with every change. Continuous fitness, not a late yearly review.",
            "Simulating a module-boundary check rejecting a forbidden dependency before merge.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "forbidden = {('payment', 'orders'), ('ui', 'database')}\ndependencies = [('orders', 'payment'), ('payment', 'orders'), ('ui', 'api')]\nviolations = [d for d in dependencies if d in forbidden]\nprint('violations:', violations)\nprint('fitness:', 'FAILED' if violations else 'passed')",
          explanation: {
            ar: "انتهاك حد مكشوف قبل دمج تغيير.",
            en: "A boundary violation exposed before merging change.",
          },
          expectedOutput:
            "violations: [('payment', 'orders')]\nfitness: FAILED",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: إعادة كتابة كاملة رهان بكل شيء",
            en: "Warning: a full rewrite bets everything",
          },
          body: {
            ar: "نظام قديم يحمل حالات حدية عمل صامتة لا توثقها وثائق؛ إعادة كتابة تفقدها وتكتشفها عملاء. خنق تدريجي يحفظ عملًا أثناء انتقال.",
            en: "A legacy system carries silent business edge cases no documents record; a rewrite loses them and customers discover them. Gradual strangling preserves the business during migration.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة إعجاب مخطط",
          en: "Mistake: diagram-admiration review",
        },
        body: {
          ar: "مخطط جميل بلا سيناريوهات ذروة وفشل لا يكشف مخاطر. أسئلة حادة بسمات.",
          en: "A pretty diagram without peak and failure scenarios reveals no risks. Sharp attribute questions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خنق بلا واجهة ثابتة",
          en: "Mistake: strangling without a stable facade",
        },
        body: {
          ar: "عملاء يعرفون قديمًا وجديدًا معًا تشابك انتقال. واجهة توجه خلفها بهدوء.",
          en: "Clients knowing old and new together tangle migration. A facade routing quietly behind it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لياقة بلا عتبات عمل",
          en: "Mistake: fitness without business thresholds",
        },
        body: {
          ar: "فحوص تقنية بلا سمات مستخدم أرقام فارغة. عتبات من أهداف خدمة حقيقية.",
          en: "Technical checks without user attributes are empty numbers. Thresholds from real service objectives.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توجيه خنق تدريجي",
          en: "Exercise: gradual strangler routing",
        },
        prompt: {
          ar: "واجهة توجه مسارين لجديد ومسارًا لقديم ثم تنقل ثالثًا بتغيير خريطة.",
          en: "A facade routing two paths to new and one to legacy, then migrating the third by map change.",
        },
        requirements: {
          ar: ["خريطة توجيه صريحة.", "نقل بتغيير خريطة فقط."],
          en: ["Explicit route map.", "Migration by map change only."],
        },
        hint: {
          ar: "نفس شكل routes الدرس.",
          en: "Same lesson routes shape.",
        },
        solution: {
          language: "python",
          code: "routes = {'/home': 'new', '/search': 'new', '/pay': 'legacy'}\ndef handle(path):\n    print(path, '->', routes[path])\n\nfor path in routes:\n    handle(path)\nroutes['/pay'] = 'new'\nprint('after migration:')\nhandle('/pay')",
          explanation: {
            ar: "مسار دفع ينتقل لجديد بتغيير خريطة توجيه.",
            en: "Payment path migrating to new by route-map change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص لياقة حدود",
          en: "Exercise: boundary fitness check",
        },
        prompt: {
          ar: "فحص اعتماديات يرفض واجهة تنادي قاعدة مباشرة.",
          en: "A dependency check rejecting UI calling the database directly.",
        },
        requirements: {
          ar: ["قواعد ممنوعة صريحة.", "نتيجة لياقة واضحة."],
          en: ["Explicit forbidden rules.", "Clear fitness result."],
        },
        hint: {
          ar: "نفس شكل فحص الدرس.",
          en: "Same lesson check shape.",
        },
        solution: {
          language: "python",
          code: "forbidden = {('ui', 'database')}\ndependencies = [('ui', 'api'), ('api', 'database'), ('ui', 'database')]\nviolations = [d for d in dependencies if d in forbidden]\nprint('violations:', violations)\nprint('fitness:', 'FAILED' if violations else 'passed')",
          explanation: {
            ar: "تسرب واجهة لقاعدة مكشوف قبل دمج.",
            en: "UI-to-database leakage exposed before merge.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراجعة بسيناريوهات سمات لا إعجاب مخطط.",
      "خنق تدريجي يحفظ عمل قديم أثناء انتقال.",
      "واجهة ثابتة توجه خلفها بهدوء.",
      "دوال لياقة تفحص انزلاقًا آليًا.",
      "إعادة كتابة كاملة رهان بكل شيء.",
    ],
    takeawaysEn: [
      "Review by attribute scenarios, not diagram admiration.",
      "Gradual strangling preserves legacy business during migration.",
      "A stable facade routes quietly behind it.",
      "Fitness functions check drift automatically.",
      "A full rewrite bets everything.",
    ],
    glossary: [
      {
        term: "Strangler Fig",
        termAr: "نمط الخنق التدريجي",
        definition: {
          ar: "استبدال قديم جزءًا جزءًا خلف واجهة.",
          en: "Replacing legacy piece by piece behind a facade.",
        },
      },
      {
        term: "Fitness Function",
        termAr: "دالة لياقة معمارية",
        definition: {
          ar: "فحص آلي مستمر لسمات مقصودة.",
          en: "Continuous automated check of intended attributes.",
        },
      },
      {
        term: "Architecture Review",
        termAr: "مراجعة معمارية",
        definition: {
          ar: "تقييم قرارات بسيناريوهات سمات ومخاطر.",
          en: "Evaluating decisions by attribute scenarios and risks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "forbidden = {('payment', 'orders'), ('ui', 'database')}\ndependencies = [('orders', 'payment'), ('payment', 'orders'), ('ui', 'api')]\nviolations = [d for d in dependencies if d in forbidden]\nprint('violations:', violations)\nprint('fitness:', 'FAILED' if violations else 'passed')",
    quiz: [
      {
        questionAr:
          "نظام قديم يعمل بمعرفة عمل صامتة وإعادة كتابة مقترحة. البديل؟",
        questionEn:
          "Legacy working with silent business knowledge; rewrite proposed. Alternative?",
        optionsAr: [
          "إعادة فورية كاملة",
          "حذف قديم",
          "تجاهل حالات حدية",
          "خنق تدريجي جزءًا جزءًا خلف واجهة",
        ],
        optionsEn: [
          "Immediate full rewrite",
          "Delete legacy",
          "Ignore edge cases",
          "Gradual strangling piece by piece behind a facade",
        ],
        answer: 3,
        explanationAr: "انتقال آمن يحفظ عملًا ويختبر كل جزء إنتاجيًا.",
        explanationEn:
          "Safe migration preserves business and tests each part in production.",
      },
      {
        questionAr: "مراجعة معمارية تعجب بمخطط بلا سيناريوهات. النقص؟",
        questionEn:
          "Architecture review admiring a diagram without scenarios. Missing piece?",
        optionsAr: [
          "اختبار ذروة وفشل وتغيير بسمات أولوية",
          "ألوان مخطط",
          "حضور أكثر",
          "وثائق أطول",
        ],
        optionsEn: [
          "Testing peak, failure, and change by priority attributes",
          "Diagram colors",
          "More attendees",
          "Longer documents",
        ],
        answer: 0,
        explanationAr: "سيناريوهات حادة تكشف مخاطر ومقايضات.",
        explanationEn: "Sharp scenarios reveal risks and trade-offs.",
      },
      {
        questionAr: "حدود وحدات تنزلق صامتًا مع كل تغيير. الحماية؟",
        questionEn:
          "Module boundaries drifting silently with every change. Protection?",
        optionsAr: [
          "مراجعة سنوية",
          "دوال لياقة آلية في خط بناء",
          "ثقة بذاكرة",
          "توثيق أطول فقط",
        ],
        optionsEn: [
          "Yearly review",
          "Automated fitness functions in the build pipeline",
          "Trust memory",
          "Longer documentation only",
        ],
        answer: 1,
        explanationAr: "فحص مستمر يمنع انزلاقًا قبل تراكمه.",
        explanationEn:
          "Continuous checking prevents drift before accumulation.",
      },
      {
        questionAr: "عملاء يعرفون نظامين قديمًا وجديدًا أثناء انتقال. الإصلاح؟",
        questionEn:
          "Clients knowing both old and new systems during migration. Fix?",
        optionsAr: [
          "روابط مزدوجة دائمة",
          "إيقاف قديم فجأة",
          "واجهة خنق ثابتة توجه خلفها",
          "نسخ عملاء",
        ],
        optionsEn: [
          "Permanent dual links",
          "Suddenly stop legacy",
          "A stable strangler facade routing behind it",
          "Copy clients",
        ],
        answer: 2,
        explanationAr: "واجهة واحدة تخفي انتقالًا تدريجيًا كاملًا.",
        explanationEn: "One facade hides the entire gradual migration.",
      },
    ],
  },
  {
    slug: "architecture-capstone-ecommerce",
    titleAr:
      "المشروع الختامي (Capstone): معمارية منصة تجارة إلكترونية موثقة القرارات",
    titleEn:
      "Capstone: an e-commerce platform architecture with documented decisions",
    summaryAr:
      "مشروع ختامي بروبرك 100 نقطة: منصة تجارة بسمات مرقمة وحدود وحدات وبيانات وتكامل وموثوقية وأمن ومراقبة ونشر، ووثائق ADR ومخطط سياق تبرر كل قرار بمقايضته.",
    summaryEn:
      "A capstone with a 100-point rubric: a commerce platform with numbered attributes, module and data boundaries, integration, reliability, security, observability, and deployment, plus ADRs and a context diagram justifying each decision by its trade-off.",
    duration: "120 دقيقة",
    source: "https://c4model.com",
    prerequisitesAr: [
      "الدرس السابق: مراجعة المعمارية وتطورها (Review & Evolution): تقييم وخنق تدريجي للقديم.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "سمات جودة مرقمة لمنصة تجارة.",
      "حدود وحدات وبيانات مبررة.",
      "موثوقية وأمن ومراقبة مصممة.",
      "ADR ومخطط سياق موثقان.",
      "روبرك تقييم ذاتي 100 نقطة.",
    ],
    objectivesEn: [
      "Numbered quality attributes for a commerce platform.",
      "Justified module and data boundaries.",
      "Designed reliability, security, and observability.",
      "Documented ADRs and context diagram.",
      "A 100-point self-assessment rubric.",
    ],
    explanationAr: [
      "المشروع: منصة تجارة بكتالوج وطلبات ودفع ومخزون وشحن وإشعارات، ذروة موسمية عشرة أضعاف، ومدفوعات لا تحتمل فقدانًا، وفريق صغير ينمو. سمات مرقمة أولًا تقود كل قرار لاحق.",
      "بداية أحادي معياري بحدود وحدات نظيفة وبيانات SQL للطلبات والدفع، كاش كتالوج، أحداث داخلية لإشعارات، وبوابة دفع خارجية بمحوّل. استخراج خدمات عند دليل ذروة أو فريق لا قبل.",
      "موثوقية بمهلات وقاطع حول دفع خارجي وعدم تكرار بمفاتيح، أمن بتفويض مورد وأسرار مدارة، مراقبة بإشارات ذهبية ومعرف ارتباط، ونشر تدريجي بأعلام وتراجع مختبر.",
      "روبرك 100: سمات وقرارات مبررة 30، حدود وبيانات 25، موثوقية وأمن ومراقبة 25، توثيق ADR وسياق 20. معمارية بلا أرقام وتبرير رسم جميل لا مشروع.",
    ],
    explanationEn: [
      "The project: a commerce platform with catalog, orders, payment, inventory, shipping, and notifications, tenfold seasonal peaks, payments tolerating no loss, and a small growing team. Numbered attributes first, driving every later decision.",
      "Start as a modular monolith with clean module boundaries and SQL data for orders and payment, catalog cache, internal events for notifications, and an external payment gateway via adapter. Extract services on peak or team evidence, not before.",
      "Reliability via timeouts and a breaker around external payment with idempotency keys, security via per-resource authorization and managed secrets, observability via golden signals and correlation IDs, gradual deployment with flags and tested rollback.",
      "Rubric 100: justified attributes and decisions 30, boundaries and data 25, reliability/security/observability 25, ADR and context documentation 20. Architecture without numbers and justification is a pretty drawing, not a project.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) سمات جودة منصة مرقمة. (2) أداء بذروة موسمية عشرة أضعاف. (3) توافر عند سقوط مزود دفع. (4) أمن عند سرقة جلسة. (5) قابلية تعديل عند مزود شحن جديد. (6) إغلاق قائمة السمات. (7) نمر على كل سمة وسيناريوها. (8) نطبع سمة وقياس نجاحها.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Numbered platform quality attributes. (2) Performance at tenfold seasonal peak. (3) Availability when payment provider falls. (4) Security on stolen session. (5) Modifiability for a new shipping provider. (6) Close the attributes list. (7) Iterate each attribute and scenario. (8) Print attribute and its success measure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "attributes = [\n    ('performance', 'seasonal peak 10x', 'p95 < 400ms'),\n    ('availability', 'payment provider down', 'orders queue safely'),\n    ('security', 'stolen session', 'revoke < 1min'),\n    ('modifiability', 'new shipping provider', 'adapter < 2 days'),\n]\nfor name, scenario, measure in attributes:\n    print(name, '|', scenario, '|', measure)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "performance | seasonal peak 10x | p95 < 400ms\navailability | payment provider down | orders queue safely\nsecurity | stolen session | revoke < 1min\nmodifiability | new shipping provider | adapter < 2 days",
        },
      },
      {
        title: {
          ar: "نظام متكامل: وحدات وأحداث وموثوقية",
          en: "Integrated system: modules, events, reliability",
        },
        paragraphs: {
          ar: [
            "طلب يمر وحدات مخزون ودفع وشحن بأحداث داخلية، ودفع خارجي بعدم تكرار وقاطع محاكى. كل قرار سابق في موضعه بمشكلته.",
            "اقرأ التدفق كمراجعة: حدود وحدات واضحة، حدث إتمام، إشعار مستقل، وحالة طلب آمنة من تكرار.",
          ],
          en: [
            "An order passes inventory, payment, and shipping modules via internal events, with external payment idempotency and a simulated breaker. Every earlier decision in place by its problem.",
            "Read the flow as a review: clear module boundaries, completion event, independent notification, and order state safe from duplication.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class EventBus:\n    def __init__(self): self.handlers = {}\n    def subscribe(self, event, fn):\n        self.handlers.setdefault(event, []).append(fn)\n    def publish(self, event, data):\n        for fn in self.handlers.get(event, []):\n            fn(data)\n\nbus = EventBus()\nbus.subscribe('order_paid', lambda d: print('Shipping prepares', d))\nbus.subscribe('order_paid', lambda d: print('Email receipt', d))\n\nprocessed = set()\ndef pay(order_id, amount):\n    if order_id in processed:\n        print('Duplicate payment ignored', order_id)\n        return\n    processed.add(order_id)\n    print('Paid', amount, 'for', order_id)\n    bus.publish('order_paid', order_id)\n\npay('order-1', 250)\npay('order-1', 250)",
          explanation: {
            ar: "دفع واحد وحدث إتمام واستجابتا وحدتين.",
            en: "One payment, a completion event, and two module responses.",
          },
          expectedOutput:
            "Paid 250 for order-1\nShipping prepares order-1\nEmail receipt order-1\nDuplicate payment ignored order-1",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي (100 نقطة)",
            en: "Capstone rubric (100 points)",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سمات مرقمة وقرارات مبررة",
                "30 نقطة",
                "أرقام ومقايضات صريحة",
              ],
              cellsEn: [
                "Numbered attributes, justified decisions",
                "30 points",
                "Numbers and explicit trade-offs",
              ],
            },
            {
              cellsAr: ["حدود وحدات وبيانات", "25 نقطة", "ملكية واتساق واضحان"],
              cellsEn: [
                "Module and data boundaries",
                "25 points",
                "Clear ownership and consistency",
              ],
            },
            {
              cellsAr: [
                "موثوقية وأمن ومراقبة",
                "25 نقطة",
                "فشل وأمن وإشارات مصممة",
              ],
              cellsEn: [
                "Reliability, security, observability",
                "25 points",
                "Designed failure, security, signals",
              ],
            },
            {
              cellsAr: [
                "توثيق ADR وسياق",
                "20 نقطة",
                "لماذا قبل ماذا لقارئ لاحق",
              ],
              cellsEn: [
                "ADR and context documentation",
                "20 points",
                "Why before what for later readers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وثائق قرار وسياق للمشروع",
          en: "Decision and context documentation for the project",
        },
        paragraphs: {
          ar: [
            "ADR بداية أحادي معياري ببدائل مرفوضة وعواقب، ومخطط سياق نصي بحدود منصة واتصالاتها. توثيق يشرح لماذا قبل ماذا لقارئ بعد سنة.",
            "قرار استخراج خدمة مستقبلي يوثق بشرط دليله: ذروة وحدة أو تصادم فرق نشر، لا تاريخ اعتباطي.",
          ],
          en: [
            "A modular-monolith-start ADR with rejected alternatives and consequences, and a textual context diagram with platform boundaries and connections. Documentation explaining why before what for a reader a year later.",
            "A future service-extraction decision documented by its evidence condition: module peak or team deployment collision, not an arbitrary date.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "adr = {\n    'title': 'Start as modular monolith',\n    'context': 'Small team, seasonal peaks, strict payment consistency',\n    'decision': 'Modular monolith, SQL orders, catalog cache, internal events',\n    'alternatives': ['Microservices now: operations cost without team evidence'],\n    'consequences': ['Simple deployment', 'Extract modules on peak or team evidence'],\n}\ncontext = {'users': ['customer', 'admin'], 'system': 'Commerce Platform', 'external': ['payment gateway', 'shipping provider', 'email provider']}\nprint(adr['title'])\nprint('decision:', adr['decision'])\nprint('context:', context)",
          explanation: {
            ar: "قرار بداية موثق وسياق منصة بحدودها.",
            en: "A documented starting decision and platform context with boundaries.",
          },
          expectedOutput:
            "Start as modular monolith\ndecision: Modular monolith, SQL orders, catalog cache, internal events\ncontext: {'users': ['customer', 'admin'], 'system': 'Commerce Platform', 'external': ['payment gateway', 'shipping provider', 'email provider']}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: دافع عن قرارك بالمقايضة",
            en: "Tip: defend your decision by its trade-off",
          },
          body: {
            ar: "كل قرار في مشروعك بصيغة: اخترنا كذا لأن سمة كذا أولوية، ودفعنا ثمن كذا، ونعيد نظر عند دليل كذا. صيغة مهندس معماري كاملة.",
            en: "Every project decision in the form: we chose this because that attribute is priority, paid this price, and revisit on that evidence. The complete architect's formula.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معمارية رسم جميل",
          en: "Mistake: pretty-drawing architecture",
        },
        body: {
          ar: "مخطط بلا أرقام سمات وتبرير مقايضات لا يقنع ولا يبنى. أرقام أولًا.",
          en: "A diagram without attribute numbers and trade-off justification convinces nobody and builds nothing. Numbers first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمات مصغرة استعراضية",
          en: "Mistake: show-off microservices",
        },
        body: {
          ar: "فريق صغير بعشر خدمات تشغيل يلتهم منتجًا. أحادي معياري بدليل استخراج.",
          en: "A small team with ten services: operations devour the product. Modular monolith with extraction evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان فشل وأمن ومراقبة",
          en: "Mistake: forgetting failure, security, observability",
        },
        body: {
          ar: "مسار سعيد فقط ينهار عند أول حادث حقيقي. صمم فشلًا وأمنًا وإشارات من بداية.",
          en: "Happy path only collapses at the first real incident. Design failure, security, and signals from the start.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سمات منصة عيادة",
          en: "Exercise: clinic platform attributes",
        },
        prompt: {
          ar: "ثلاث سمات مرقمة لمنصة عيادة بسيناريو وقياس نجاح لكل منها.",
          en: "Three numbered attributes for a clinic platform with scenario and success measure each.",
        },
        requirements: {
          ar: ["أرقام وحدود نجاح.", "سيناريو ذروة أو فشل."],
          en: ["Numbers and success bounds.", "Peak or failure scenario."],
        },
        hint: {
          ar: "نفس شكل سمات الدرس.",
          en: "Same lesson attributes shape.",
        },
        solution: {
          language: "python",
          code: "attributes = [\n    ('performance', 'morning booking peak', 'p95 < 500ms'),\n    ('privacy', 'unauthorized record access', 'deny + audit always'),\n    ('availability', 'SMS provider down', 'booking continues, reminders queue'),\n]\nfor name, scenario, measure in attributes:\n    print(name, '|', scenario, '|', measure)",
          explanation: {
            ar: "سمات عيادة مرقمة تقود قرارات معمارية.",
            en: "Numbered clinic attributes driving architecture decisions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ADR استخراج خدمة",
          en: "Exercise: service-extraction ADR",
        },
        prompt: {
          ar: "ADR استخراج وحدة دفع لخدمة بشرط دليل وبدائل وعواقب.",
          en: "An ADR extracting the payment module to a service with evidence condition, alternatives, and consequences.",
        },
        requirements: {
          ar: ["شرط دليل صريح.", "بديل مرفوض بسبب."],
          en: [
            "Explicit evidence condition.",
            "Rejected alternative with reason.",
          ],
        },
        hint: {
          ar: "نفس شكل ADR الدرس.",
          en: "Same lesson ADR shape.",
        },
        solution: {
          language: "python",
          code: "adr = {\n    'title': 'Extract payment module when evidence appears',\n    'context': 'Payment load and team collisions currently low',\n    'decision': 'Keep module; extract if peak or deployment collisions measured',\n    'alternatives': ['Extract now: operations cost without evidence'],\n    'consequences': ['Simple operations now', 'Boundary kept extraction-ready'],\n}\nfor key, value in adr.items():\n    print(key, ':', value)",
          explanation: {
            ar: "قرار استخراج مشروط بدليل لا موضة.",
            en: "An extraction decision conditioned on evidence, not fashion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سمات مرقمة تقود كل قرار لاحق.",
      "أحادي معياري بداية واستخراج بدليل.",
      "موثوقية وأمن ومراقبة من بداية.",
      "ADR وسياق يوثقان لماذا قبل ماذا.",
      "قرار بمقايضة ودليل إعادة نظر.",
    ],
    takeawaysEn: [
      "Numbered attributes drive every later decision.",
      "Modular monolith start; extraction on evidence.",
      "Reliability, security, and observability from the start.",
      "ADRs and context document why before what.",
      "Decisions by trade-off and revisit evidence.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "مشروع يجمع مهارات الكورس كلها.",
          en: "A project combining all course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك تقييم",
        definition: {
          ar: "معايير نقاط واضحة للحكم على عمل.",
          en: "Clear point criteria for judging work.",
        },
      },
      {
        term: "Trade-off Defense",
        termAr: "دفاع بالمقايضة",
        definition: {
          ar: "تبرير قرار بسمة أولوية وثمن ودليل إعادة نظر.",
          en: "Justifying a decision by priority attribute, price, and revisit evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "adr = {\n    'title': 'Start as modular monolith',\n    'context': 'Small team, seasonal peaks, strict payment consistency',\n    'decision': 'Modular monolith, SQL orders, catalog cache, internal events',\n    'alternatives': ['Microservices now: operations cost without team evidence'],\n    'consequences': ['Simple deployment', 'Extract modules on peak or team evidence'],\n}\ncontext = {'users': ['customer', 'admin'], 'system': 'Commerce Platform', 'external': ['payment gateway', 'shipping provider', 'email provider']}\nprint(adr['title'])\nprint('decision:', adr['decision'])\nprint('context:', context)",
    quiz: [
      {
        questionAr: "منصة بفريق صغير وذروة موسمية ودفع صارم. بداية معمارية؟",
        questionEn:
          "Platform with small team, seasonal peak, strict payment. Architectural start?",
        optionsAr: [
          "أحادي معياري بحدود نظيفة واستخراج بدليل",
          "عشرون خدمة فورًا",
          "كرة طين سريعة",
          "قاعدة لكل وحدة فورًا",
        ],
        optionsEn: [
          "Modular monolith with clean boundaries; extraction on evidence",
          "Twenty services immediately",
          "Fast ball of mud",
          "A database per module immediately",
        ],
        answer: 0,
        explanationAr: "بساطة تشغيل وحدود تجعل ترقية ممكنة لاحقًا.",
        explanationEn:
          "Operational simplicity with boundaries making later upgrade possible.",
      },
      {
        questionAr: "أكبر وزن روبرك مشروع معماري؟",
        questionEn: "Heaviest architecture capstone rubric weight?",
        optionsAr: [
          "جمال مخطط",
          "سمات مرقمة وقرارات مبررة بمقايضات",
          "عدد تقنيات",
          "طول وثائق",
        ],
        optionsEn: [
          "Diagram beauty",
          "Numbered attributes and trade-off-justified decisions",
          "Technology count",
          "Documentation length",
        ],
        answer: 1,
        explanationAr: "أرقام وتبرير يفرقان معمارية عن رسم.",
        explanationEn:
          "Numbers and justification separate architecture from drawing.",
      },
      {
        questionAr: "مسار سعيد فقط بلا فشل وأمن ومراقبة. الحكم؟",
        questionEn:
          "Happy path only, no failure, security, or observability. Verdict?",
        optionsAr: [
          "مكتمل",
          "بسيط صحي",
          "ينهار عند أول حادث حقيقي",
          "سريع كافٍ",
        ],
        optionsEn: [
          "Complete",
          "Healthy simplicity",
          "Collapses at the first real incident",
          "Fast enough",
        ],
        answer: 2,
        explanationAr: "فشل وأمن وإشارات تصمم من بداية.",
        explanationEn: "Failure, security, and signals design from the start.",
      },
      {
        questionAr: "صيغة قرار معماري كاملة؟",
        questionEn: "The complete architectural decision formula?",
        optionsAr: [
          "اخترنا الأحدث دائمًا",
          "اخترنا الأرخص فقط",
          "اخترنا بلا بدائل",
          "اخترنا لسمة أولوية ودفعنا ثمنًا ونعيد نظر بدليل",
        ],
        optionsEn: [
          "Chose the newest always",
          "Chose cheapest only",
          "Chose without alternatives",
          "Chose for a priority attribute, paid a price, revisit on evidence",
        ],
        answer: 3,
        explanationAr: "مقايضة صريحة ودليل إعادة نظر قلب مهنة معماري.",
        explanationEn:
          "Explicit trade-off and revisit evidence are the architect profession's heart.",
      },
    ],
  },
];
