import type { CourseLesson } from "@/data/course-types";

export const cloudUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "serverless-and-events",
    titleAr:
      "بلا خادم والأحداث (Serverless & Events): وظائف وقوائم وبوابات API",
    titleEn: "Serverless and events: functions, queues, and API gateways",
    summaryAr:
      "معمارية بلا خادم تبني من وظائف صغيرة تستجيب لأحداث، وقوائم رسائل (Queues) تفصل المنتج عن المستهلك، وناقل أحداث (Event Bus) يوزع إشعارات، وبوابة API (API Gateway) واجهة آمنة بمفاتيح وحدود معدل. نصمم معالجة طلبات متجر حدثيًا: طلب يُنشأ فينطلق دفع وبريد ومخزون دون ترابط هش، مع إعادة محاولة ورسائل ميتة (Dead-Letter Queue) وعدم تكرار أثر (Idempotency).",
    summaryEn:
      "Serverless architecture builds from small functions responding to events, message queues decoupling producer from consumer, an event bus distributing notifications, and an API gateway as a secure face with keys and rate limits. We design event-driven store order processing: an order is created and payment, email, and inventory trigger without brittle coupling, with retries, a dead-letter queue, and idempotency.",
    duration: "60 دقيقة",
    source: "https://aws.amazon.com/serverless/",
    prerequisitesAr: [
      "دروس سابقة: نماذج خدمة وFaaS وتوسع وقواعد بيانات.",
      "فكرة API وطلب HTTP وحدث رفع ملف.",
      "لا حساب مطلوب؛ التصاميم على مخططات ومحاكاة قوائم.",
    ],
    prerequisitesEn: [
      "Previous lessons: service models, FaaS, scaling, databases.",
      "Idea of APIs, HTTP requests, and file-upload events.",
      "No account needed; designs on diagrams and queue simulation.",
    ],
    objectivesAr: [
      "تصميم وظائف حدثية قصيرة عديمة حالة بمدخل ومخرج واضحين.",
      "استخدام قائمة رسائل لفصل منتج عن مستهلك وامتصاص ذروات.",
      "ضبط إعادة محاولة وقائمة رسائل ميتة وتنبيه عليها.",
      "جعل معالجة حدث غير مكررة الأثر بمفتاح Idempotency.",
      "وضع بوابة API بمصادقة وحد معدل وتحقق أمام وظائف.",
    ],
    objectivesEn: [
      "Design short stateless event functions with clear input and output.",
      "Use a message queue to decouple producer from consumer and absorb peaks.",
      "Configure retries, a dead-letter queue, and alerting on it.",
      "Make event processing idempotent with an idempotency key.",
      "Place an API gateway with authentication, rate limiting, and validation before functions.",
    ],
    explanationAr: [
      "الوظيفة بلا خادم وحدة منطق صغيرة: حدث يدخل — طلب HTTP، رسالة قائمة، رفع ملف، جدول زمني — كود يعمل ثوانٍ، نتيجة تخرج، وبيئة تختفي. لا حالة محلية دائمة ولا خادم تديره؛ الحالة في قاعدة أو تخزين، والإعدادات والأسرار من خدمات خارجية. وظائف كثيرة صغيرة أحادية الغرض أسهل اختبارًا ونشرًا واستبدالًا من وظيفة عملاقة تفعل كل شيء.",
      "قائمة الرسائل (Message Queue) وسيط يخزن مهام بين منتج سريع ومستهلك أبطأ: متجر يقبل ألف طلب في دقيقة يضعها قائمة، وعمال معالجة يستهلكون بمعدلهم الآمن دون إسقاط طلبات أو خنق قاعدة. القائمة تمتص الذروة وتحول انفجارًا لحمل ممتد، وتفصل توفر القبول عن توفر المعالجة. طول القائمة مؤشر توسع وتأخر يراقب وينبه.",
      "الأحداث قد تتكرر وتتأخر وتفشل: إعادة محاولة (Retry) بتراجع زمني تعالج عطلًا عابرًا، وقائمة رسائل ميتة (Dead-Letter Queue — DLQ) تعزل رسالة فاشلة متكررًا لفحص بشري بدل إيقاف القائمة كلها. عدم تكرار الأثر (Idempotency) يعني معالجة الرسالة نفسها مرتين لا تخصم دفعًا مرتين: مفتاح فريد للعملية يُحفظ ويُفحص قبل التنفيذ. بلا هذه الثلاثة معمارية حدثية هشة عند أول عطل حقيقي.",
      "بوابة API (API Gateway) واجهة عامة أمام وظائف وخدمات: مصادقة بمفاتيح أو رموز، حد معدل لكل عميل، تحقق من شكل الطلب، توجيه بإصدارات، وسجلات ومقاييس. تحمي ما خلفها من إساءة وتخفي بنيته الداخلية، وتمكن تغيير التنفيذ دون كسر عملاء. بوابة بلا حد معدل ومصادقة باب مفتوح لاستنزاف وظائفك وفاتورتك.",
    ],
    explanationEn: [
      "A serverless function is a small logic unit: an event enters—HTTP request, queue message, file upload, schedule—code runs seconds, a result exits, the environment vanishes. No durable local state and no server to manage; state lives in database or storage, settings and secrets in external services. Many small single-purpose functions are easier to test, deploy, and replace than one giant function doing everything.",
      "A message queue is a buffer storing tasks between a fast producer and slower consumer: a store accepting a thousand orders in a minute queues them, and processing workers consume at their safe rate without dropping orders or choking the database. The queue absorbs the peak, turning an explosion into extended load, and decouples acceptance availability from processing availability. Queue length is a scaling and lag metric to monitor and alert on.",
      "Events can repeat, delay, and fail: retry with backoff handles transient failure, and a dead-letter queue (DLQ) isolates a repeatedly failing message for human inspection instead of halting the whole queue. Idempotency means processing the same message twice does not charge payment twice: a unique operation key is stored and checked before execution. Without these three, event architecture is fragile at the first real failure.",
      "An API gateway is the public face before functions and services: authentication by keys or tokens, per-client rate limiting, request-shape validation, versioned routing, logs and metrics. It protects what is behind it from abuse, hides internal structure, and lets implementation change without breaking clients. A gateway without rate limiting and authentication is an open door to exhausting your functions and bill.",
    ],
    sections: [
      {
        title: {
          ar: "طلب متجر حدثيًا من القبول للإتمام",
          en: "A store order event-driven from acceptance to completion",
        },
        paragraphs: {
          ar: [
            "عميل يرسل طلبًا عبر بوابة API تتحقق وتصادق، وظيفة قبول تحفظ الطلب وتضع حدث «طلب أُنشئ» في قائمة، ثم عمال متوازون: دفع، حجز مخزون، بريد تأكيد، كل بمفتاح عدم تكرار. فشل البريد يعاد ولا يعطل الدفع، ورسالة سامة تعزل DLQ بتنبيه. قبول الطلب سريع دائمًا لأن المعالجة الثقيلة خلف قائمة.",
            "قارن بمعالجة متزامنة واحدة تفعل كل شيء في طلب واحد: بطء أي خطوة يبطئ الكل، وفشل بريد قد يلغي طلبًا مدفوعًا. الفصل الحدثي يشتري مرونة بتعقيد تتبع؛ معرف ارتباط (Correlation ID) يرافق الحدث عبر كل خطوة ليجعل التتبع ممكنًا.",
          ],
          en: [
            "A customer submits an order via an API gateway that validates and authenticates; an acceptance function saves the order and puts an 'order created' event on a queue; then parallel workers—payment, inventory reservation, confirmation email—each with an idempotency key. Email failure retries without blocking payment, and a poison message isolates to the DLQ with an alert. Order acceptance stays fast because heavy processing sits behind a queue.",
            "Compare with one synchronous process doing everything in a single request: any step's slowness slows all, and email failure may cancel a paid order. Event decoupling buys resilience with tracing complexity; a correlation ID accompanying the event through every step makes tracing possible.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Queue simulation: burst producer, steady consumer\nqueue=[]; processed=0\nfor minute in range(6):\n    arrivals=100 if minute==0 else 10   # burst then normal\n    queue.extend(range(arrivals))\n    done=min(30,len(queue)); queue=queue[done:]; processed+=done\n    print(f'min {minute}: queue={len(queue)} processed={processed}')",
          explanation: {
            ar: "محاكاة قائمة تمتص انفجارًا وتعالجه بمعدل آمن ثابت.",
            en: "Queue simulation absorbing a burst and processing at a safe steady rate.",
          },
          expectedOutput: "min 0: queue=70 processed=30\nmin 1: queue=50 processed=60\nmin 2: queue=30 processed=90\nmin 3: queue=10 processed=120\nmin 4: queue=0 processed=140\nmin 5: queue=0 processed=150",
        },
        table: {
          title: {
            ar: "قرار: متزامن أم حدثي؟",
            en: "Decision: synchronous or event-driven?",
          },
          headers: {
            ar: ["العملية", "الأسلوب", "التعليل"],
            en: ["Operation", "Style", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "عرض صفحة منتج",
                "متزامن طلب/رد",
                "نتيجة فورية للمستخدم",
              ],
              cellsEn: [
                "Product page view",
                "Synchronous request/response",
                "Instant result for user",
              ],
            },
            {
              cellsAr: ["بريد تأكيد طلب", "حدثي بقائمة", "لا يعطل قبول الطلب"],
              cellsEn: [
                "Order confirmation email",
                "Event-driven via queue",
                "Does not block order acceptance",
              ],
            },
            {
              cellsAr: [
                "تصغير صورة مرفوعة",
                "حدث رفع ملف",
                "معالجة خلفية عند الحدث",
              ],
              cellsEn: [
                "Resize uploaded image",
                "File-upload event",
                "Background processing on event",
              ],
            },
            {
              cellsAr: [
                "خصم دفع",
                "متزامن مع Idempotency",
                "نتيجة حاسمة بلا تكرار",
              ],
              cellsEn: [
                "Payment charge",
                "Synchronous with idempotency",
                "Decisive result without duplication",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قائمة بلا مراقبة طول تخفي تأخرًا",
            en: "Note: a queue without length monitoring hides lag",
          },
          body: {
            ar: "قائمة تنمو بلا تنبيه تعني معالجة تتأخر ساعات بصمت؛ راقب الطول وعمر أقدم رسالة ونبه بعتبة.",
            en: "A growing queue without alerting means processing silently lags hours; monitor length and oldest-message age and alert on threshold.",
          },
        },
      },
      {
        title: {
          ar: "إعادة محاولة ورسائل ميتة وعدم تكرار",
          en: "Retries, dead letters, and idempotency",
        },
        paragraphs: {
          ar: [
            "إعادة فورية متكررة بلا تراجع تضرب خدمة متعثرة أكثر؛ تراجع أسي (Exponential Backoff) مع عشوائية يمنحها تنفسًا. حد محاولات ثم DLQ بتنبيه وفحص سبب: بيانات فاسدة، صلاحية ناقصة، خدمة خارجية ساقطة. إعادة تشغيل DLQ بعد إصلاح السبب بأداة مضبوطة لا حذف صامت.",
            "مفتاح عدم تكرار يولده العميل أو النظام لكل عملية حساسة ويحفظ مع نتيجتها؛ تكرار الطلب يعيد النتيجة المحفوظة دون تنفيذ ثانٍ. دفع وشحن وإنشاء حساب عمليات لا تحتمل تكرارًا أبدًا.",
          ],
          en: [
            "Immediate repeated retries hammer a struggling service more; exponential backoff with jitter gives it breathing room. Attempt limit then DLQ with alert and cause inspection: corrupt data, missing permission, down external service. Replay the DLQ after fixing the cause with a controlled tool, not silent deletion.",
            "An idempotency key generated by client or system per sensitive operation is stored with its result; a repeated request returns the stored result without second execution. Payment, shipping, and account creation never tolerate duplication.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Idempotency: same key processed twice, charged once\nprocessed={}\ndef charge(key, amount):\n    if key in processed: return processed[key]\n    processed[key]=f'charged ${amount} once'\n    return processed[key]\nprint(charge('order-42', 50))\nprint(charge('order-42', 50))  # retry: same result, no second charge",
          explanation: {
            ar: "مفتاح عدم تكرار يحمي دفعًا من إعادة محاولة شبكية.",
            en: "An idempotency key protects payment from network retry.",
          },
          expectedOutput: "charged $50 once\ncharged $50 once",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الأحداث بصيغة الماضي",
            en: "Tip: name events in past tense",
          },
          body: {
            ar: "«طلب أُنشئ» و«دفع اكتمل» حقائق وقعت يستجيب لها من يشاء؛ أوامر بصيغة «افعل» ترابط آمرًا بمأمور محدد.",
            en: "'Order created' and 'payment completed' are facts anyone may react to; imperative 'do X' commands couple commander to a specific executor.",
          },
        },
      },
      {
        title: {
          ar: "بوابة API حماية واجهة",
          en: "API gateway as face protection",
        },
        paragraphs: {
          ar: [
            "بوابة تضبط من يدخل وبأي معدل وبأي شكل طلب قبل أن تلمس وظائفك. مفاتيح لكل عميل تتيح إلغاء مسيء واحد دون غيره، وحد معدل يوقف استنزافًا، وتحقق شكل يرفض طلبات فاسدة مبكرًا رخيصًا. إصدارات API تسمح تطورًا دون كسر عملاء قدامى بمهلة انتقال معلنة.",
            "سجلات البوابة ومقاييسها أول مكان تشخيص: أخطاء مصادقة، تجاوز معدل، زمن استجابة لكل مسار. بلا قياس واجهة لا تعرف إن كان البطء عندك أم عند عميل يسيء الاستخدام.",
          ],
          en: [
            "A gateway controls who enters, at what rate, and with what request shape before touching your functions. Per-client keys let you revoke one abuser without others, rate limiting stops exhaustion, and shape validation rejects corrupt requests early and cheaply. API versions allow evolution without breaking old clients, with an announced migration window.",
            "Gateway logs and metrics are the first diagnostic place: authentication errors, rate excess, response time per route. Without face measurement you cannot tell whether slowness is yours or an abusing client's.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# API gateway policy sketch\ncat > gateway.txt <<'EOF'\nauth: API key per client + JWT for users\nrate limit: 100 req/min per key, burst 20\nvalidation: JSON schema on POST /orders\nversioning: /v1 stable, /v2 beta\nlogs: status, latency, client key id\nEOF\ncat gateway.txt",
          explanation: {
            ar: "سياسة بوابة بمصادقة ومعدل وتحقق وإصدارات وسجلات.",
            en: "Gateway policy with auth, rate, validation, versions, and logs.",
          },
          expectedOutput: "auth: API key per client + JWT for users",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: وظيفة بلا حد زمن وكلفة",
            en: "Warning: a function without time and cost limits",
          },
          body: {
            ar: "حلقة لا نهائية أو استدعاء ذاتي حدثي قد يشغل وظائف بلا توقف وفاتورة؛ حدود تنفيذ وتزامن وتنبيه كلفة حواجز واجبة.",
            en: "An infinite loop or self-triggering event can run functions endlessly and bill; execution and concurrency limits plus cost alerts are mandatory guards.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل شيء متزامن في طلب واحد",
          en: "Mistake: everything synchronous in one request",
        },
        body: {
          ar: "بطء خطوة جانبية يعطل قبولًا حاسمًا؛ افصل خلفيًا بقائمة.",
          en: "A side step's slowness blocks decisive acceptance; decouple in background via queue.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: إعادة محاولة بلا عدم تكرار لدفع",
          en: "Mistake: retrying payment without idempotency",
        },
        body: {
          ar: "خصم مزدوج عند غموض شبكي؛ مفتاح عملية فريد دائمًا.",
          en: "Double charge on network ambiguity; always a unique operation key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DLQ بلا تنبيه وفحص",
          en: "Mistake: DLQ without alert and inspection",
        },
        body: {
          ar: "رسائل ميتة تتراكم بصمت وطلبات تضيع؛ تنبيه وسبب وإعادة مضبوطة.",
          en: "Dead messages pile silently and orders vanish; alert, cause, controlled replay.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم معالجة رفع صور حدثيًا",
          en: "Exercise: design event-driven image upload processing",
        },
        prompt: {
          ar: "مستخدم يرفع صورة، تحتاج تصغيرًا وفحص محتوى وإشعارًا. صمم أحداثًا وقوائم وإعادة وDLQ وعدم تكرار.",
          en: "A user uploads an image needing resize, content check, and notification. Design events, queues, retries, DLQ, and idempotency.",
        },
        requirements: {
          ar: ["حدث رفع وقائمة معالجة وDLQ ومفتاح عدم تكرار لكل صورة."],
          en: [
            "Upload event, processing queue, DLQ, idempotency key per image.",
          ],
        },
        hint: {
          ar: "قبول الرفع فوري والمعالجة خلفية متوازية.",
          en: "Upload acceptance instant, processing parallel in background.",
        },
        solution: {
          language: "bash",
          code: "cat > image-flow.txt <<'EOF'\nupload -> object storage -> event ImageUploaded\nqueue -> resize worker + moderation worker (parallel)\nretry x3 backoff -> DLQ + alert\nidempotency key: image id + operation\nnotify user on completion event\nEOF\ncat image-flow.txt",
          explanation: {
            ar: "فصل حدثي يجعل رفعًا سريعًا ومعالجة مرنة.",
            en: "Event decoupling makes upload fast and processing resilient.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة قائمة وذروة",
          en: "Exercise: queue and peak simulation",
        },
        prompt: {
          ar: "قائمة تستقبل 600 رسالة دفعة وتعالج 50 بالدقيقة. كم دقيقة لتصفيرها؟ وكم عاملًا لتصفيرها في 3 دقائق؟",
          en: "A queue receives 600 messages at once and processes 50 per minute. How many minutes to drain? How many workers to drain in 3 minutes?",
        },
        requirements: {
          ar: ["حساب زمن تصفير وعدد عمال صحيحان."],
          en: ["Correct drain time and worker count."],
        },
        hint: {
          ar: "الزمن يساوي الرسائل على معدل المعالجة.",
          en: "Time equals messages divided by processing rate.",
        },
        solution: {
          language: "python",
          code: "msgs=600; rate=50\nprint('one worker minutes:',msgs//rate)\nprint('workers for 3 min:',msgs//(rate*3))",
          explanation: {
            ar: "حساب قائمة يقرر عدد عمال قبل ذروة لا أثناءها.",
            en: "Queue math decides worker count before a peak, not during it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وظائف حدثية قصيرة عديمة حالة وحدة بناء بلا خادم.",
      "قائمة رسائل تمتص ذروة وتفصل قبولًا عن معالجة.",
      "إعادة بتراجع وDLQ بتنبيه وعدم تكرار ثلاثي أمان حدثي.",
      "بوابة API مصادقة ومعدل وتحقق وإصدارات أمام وظائف.",
      "أحداث بصيغة ماضٍ ومعرف ارتباط يجعلان نظامًا قابلًا للتتبع.",
    ],
    takeawaysEn: [
      "Short stateless event functions are the serverless building unit.",
      "A message queue absorbs peaks and decouples acceptance from processing.",
      "Backoff retries, alerted DLQ, and idempotency are the event safety trio.",
      "API gateway: authentication, rate, validation, versions before functions.",
      "Past-tense events and correlation IDs make a system traceable.",
    ],
    glossary: [
      {
        term: "قائمة الرسائل (Message Queue)",
        definition: {
          ar: "وسيط مهام بين منتج ومستهلك يمتص الذروات.",
          en: "Task buffer between producer and consumer absorbing peaks.",
        },
      },
      {
        term: "قائمة الرسائل الميتة (Dead-Letter Queue)",
        definition: {
          ar: "عزل رسائل فاشلة متكررًا لفحص وإعادة مضبوطة.",
          en: "Isolating repeatedly failing messages for inspection and controlled replay.",
        },
      },
      {
        term: "عدم تكرار الأثر (Idempotency)",
        definition: {
          ar: "تنفيذ مكرر للطلب نفسه بلا أثر إضافي.",
          en: "Repeated execution of same request with no extra effect.",
        },
      },
      {
        term: "بوابة API (API Gateway)",
        definition: {
          ar: "واجهة مصادقة ومعدل وتحقق أمام خدمات خلفية.",
          en: "Authentication, rate, and validation face before backend services.",
        },
      },
      {
        term: "ناقل الأحداث (Event Bus)",
        definition: {
          ar: "موزع إشعارات أحداث لمشتركين مهتمين.",
          en: "Distributor of event notifications to interested subscribers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Queue drain time\nprint('minutes:',600//50,'workers for 3min:',600//150)",
    quiz: [
      {
        questionAr: "بريد تأكيد يعطل قبول طلبات عند بطئه. الحل المعماري؟",
        questionEn:
          "Confirmation email blocks order acceptance when slow. Architectural solution?",
        optionsAr: [
          "خادم بريد أكبر فقط",
          "قائمة رسائل ومعالجة خلفية حدثية",
          "إلغاء البريد",
          "طلب متزامن أطول",
        ],
        optionsEn: [
          "Only a bigger mail server",
          "Message queue with event-driven background processing",
          "Cancel email",
          "Longer synchronous request",
        ],
        answer: 1,
        explanationAr: "فصل القبول عن المعالجة الجانبية بقائمة.",
        explanationEn: "Decouple acceptance from side processing with a queue.",
      },
      {
        questionAr: "إعادة إرسال طلب دفع بسبب غموض شبكي خصمت مرتين. الغائب؟",
        questionEn:
          "Resending a payment request due to network ambiguity charged twice. What was missing?",
        optionsAr: [
          "موازن أحمال",
          "ذاكرة مؤقتة",
          "مفتاح عدم تكرار (Idempotency Key)",
          "منطقة ثانية",
        ],
        optionsEn: [
          "Load balancer",
          "Cache",
          "An idempotency key",
          "Second region",
        ],
        answer: 2,
        explanationAr: "المفتاح يجعل التكرار يعيد النتيجة دون تنفيذ ثانٍ.",
        explanationEn:
          "The key makes repetition return the result without second execution.",
      },
      {
        questionAr: "رسالة فاسدة توقف قائمة معالجة كلها مرارًا. التصميم الصحيح؟",
        questionEn:
          "A corrupt message repeatedly halts the whole processing queue. Correct design?",
        optionsAr: [
          "إعادة لا نهائية فورية",
          "حذف القائمة",
          "تجاهل كل الرسائل",
          "حد محاولات ثم DLQ بتنبيه وفحص",
        ],
        optionsEn: [
          "Infinite immediate retries",
          "Delete the queue",
          "Ignore all messages",
          "Attempt limit then DLQ with alert and inspection",
        ],
        answer: 3,
        explanationAr: "عزل السامة يحمي بقية الرسائل ويكشف السبب.",
        explanationEn:
          "Isolating the poison protects other messages and reveals the cause.",
      },
      {
        questionAr: "واجهة API عامة تُستنزف بطلبات عميل واحد. حماية البوابة؟",
        questionEn:
          "A public API is exhausted by one client's requests. Gateway protection?",
        optionsAr: [
          "حد معدل لكل مفتاح عميل مع مصادقة",
          "فتح كل المنافذ",
          "إلغاء السجلات",
          "وظائف أكبر فقط",
        ],
        optionsEn: [
          "Per-client-key rate limiting with authentication",
          "Open all ports",
          "Cancel logs",
          "Only bigger functions",
        ],
        answer: 0,
        explanationAr: "المعدل لكل عميل يوقف مسيئًا دون معاقبة الجميع.",
        explanationEn:
          "Per-client rate stops an abuser without punishing everyone.",
      },
    ],
  },
  {
    slug: "devops-cicd-iac",
    titleAr:
      "DevOps والتكامل والنشر والبنية ككود (DevOps, CI/CD & IaC): من كود إلى إنتاج بأمان",
    titleEn:
      "DevOps, CI/CD, and infrastructure as code: from code to production safely",
    summaryAr:
      "DevOps ثقافة وممارسات تجعل بناء البرمجيات وتشغيلها مسؤولية فريق واحد بأتمتة وقياس. خط تكامل مستمر (CI) يبني ويختبر كل تغيير، ونشر مستمر (CD) يوصل لإنتاج تدريجيًا برجوع آمن، وبنية تحتية ككود (IaC) تصف خوادم وشبكات بملفات مراجعة ومكررة. نبني خطًا كاملًا ببيئات منفصلة واختبارات وفحص أمن وأسرار خارج كود، ونشر أزرق-أخضر وكاناري.",
    summaryEn:
      "DevOps is culture and practices making building and running software one team's responsibility with automation and measurement. Continuous integration (CI) builds and tests every change, continuous delivery/deployment (CD) reaches production gradually with safe rollback, and infrastructure as code (IaC) describes servers and networks in reviewed repeatable files. We build a full pipeline with separate environments, tests, security scanning, secrets outside code, and blue-green and canary releases.",
    duration: "65 دقيقة",
    source: "https://aws.amazon.com/devops/what-is-devops/",
    prerequisitesAr: [
      "Git وفروع وطلبات دمج أساسية مفيدة.",
      "دروس سابقة: حوسبة وشبكات وصلاحيات وأسرار.",
      "لا حساب مطلوب؛ خطوط وملفات أمثلة للقراءة والمحاكاة.",
    ],
    prerequisitesEn: [
      "Git, branches, and pull requests basics help.",
      "Previous lessons: compute, networking, permissions, secrets.",
      "No account needed; pipelines and files are examples to read and simulate.",
    ],
    objectivesAr: [
      "شرح CI وCD وفرق تسليم مستمر عن نشر مستمر.",
      "بناء خط خطوات: بناء واختبار وفحص أمن ونشر تدريجي.",
      "وصف بنية ككود IaC بمراجعة وخطة تغيير قبل تطبيق.",
      "فصل بيئات تطوير وتجربة وإنتاج ببيانات وأسرار مستقلة.",
      "نشر كاناري أو أزرق-أخضر برجوع فوري عند مؤشرات سيئة.",
    ],
    objectivesEn: [
      "Explain CI and CD and delivery vs deployment difference.",
      "Build a pipeline: build, test, security scan, gradual deploy.",
      "Describe infrastructure as code with review and change plan before applying.",
      "Separate development, staging, and production environments with independent data and secrets.",
      "Release canary or blue-green with instant rollback on bad metrics.",
    ],
    explanationAr: [
      "DevOps ليس أداة ولا قسمًا جديدًا؛ هو إلغاء جدار «المطورون يكتبون والتشغيل يعاني» بمسؤولية مشتركة وأتمتة وقياس وتغذية راجعة سريعة. فريق يبني ميزة يرى أثرها في إنتاج بسجلات ومقاييس، ويصلح خط النشر الذي يبطئه. أدوات CI/CD وIaC والمراقبة تجسد الثقافة ولا تستبدلها؛ أتمتة عملية فوضوية تنتج فوضى أسرع.",
      "التكامل المستمر (Continuous Integration — CI): كل دمج كود يطلق بناءً واختبارات آلية وفحص جودة وأمن، فيكتشف كسر التكامل خلال دقائق لا ليلة إطلاق. التسليم المستمر (Continuous Delivery) يجعل كل تغيير ناجح جاهزًا لنشر إنتاج بقرار بشري؛ النشر المستمر (Continuous Deployment) ينشره آليًا فور نجاحه. الثاني يحتاج ثقة اختبارات ومراقبة ورجوعًا أعلى، ويناسب فرقًا ناضجة ومنتجات سريعة.",
      "البنية ككود (Infrastructure as Code — IaC) بأدوات مثل Terraform وCloudFormation تصف VPC وخوادم وقواعد وصلاحيات بملفات نصية في Git: مراجعة قبل تطبيق، خطة تغيير (Plan) تري ما سيُنشأ ويُعدل ويُحذف، وتكرار بيئة متطابقة في منطقة أو حساب آخر. نقر يدوي في لوحة تحكم لا يُراجع ولا يُكرر ولا يُعرف من غيّر ماذا؛ كود البنية يجعل التغيير قابلًا للتدقيق والرجوع.",
      "بيئات منفصلة تحمي إنتاجًا من تجربة: تطوير محلي، تجربة (Staging) تشبه إنتاجًا ببيانات مصطنعة، وإنتاج بأسرار وصلاحيات مستقلة. نشر تدريجي كاناري (Canary) يوجه نسبة صغيرة من مستخدمين لإصدار جديد ويراقب أخطاءه قبل تعميم؛ أزرق-أخضر (Blue-Green) بيئتان كاملتان يبدل بينهما توجيه فورًا ورجوعًا. نشر للجميع دفعة واحدة بلا مراقبة مقامرة لا إطلاق.",
    ],
    explanationEn: [
      "DevOps is not a tool or new department; it removes the wall of 'developers write, operations suffers' through shared responsibility, automation, measurement, and fast feedback. A team building a feature sees its production effect in logs and metrics and fixes the pipeline slowing it. CI/CD, IaC, and monitoring tools embody the culture, not replace it; automating a chaotic process produces faster chaos.",
      "Continuous integration (CI): every code merge triggers automated build, tests, and quality/security checks, discovering integration breakage in minutes, not launch night. Continuous delivery makes every successful change ready for production release by human decision; continuous deployment releases it automatically on success. The latter needs higher test, monitoring, and rollback confidence, fitting mature teams and fast products.",
      "Infrastructure as code (IaC) with tools like Terraform and CloudFormation describes VPC, servers, databases, and permissions in text files in Git: review before applying, a change plan showing what will be created, modified, and deleted, and repeatable identical environments in another region or account. Manual console clicking is unreviewable, unrepeatable, and untracked; infrastructure code makes change auditable and reversible.",
      "Separate environments protect production from experiment: local development, staging resembling production with synthetic data, and production with independent secrets and permissions. Canary release routes a small user percentage to the new version and watches errors before generalizing; blue-green keeps two full environments switching routing instantly and back. Releasing to everyone at once without monitoring is gambling, not launching.",
    ],
    sections: [
      {
        title: {
          ar: "خط نشر من دمج إلى إنتاج",
          en: "Pipeline from merge to production",
        },
        paragraphs: {
          ar: [
            "مطور يدمج طلبًا بعد مراجعة، CI يبني ويختبر ويفحص تبعيات وأسرارًا، صورة بإصدار تُحفظ في سجل، نشر تجربة واختبارات دخان، ثم كاناري 5% إنتاج بمقاييس أخطاء وزمن، تعميم تدريجي أو رجوع آلي عند تجاوز عتبة. كل خطوة سجل ومالك وزمن؛ فشل مبكر رخيص وفشل إنتاجي مراقب ومحدود.",
            "أسرار النشر لا تسكن كودًا: خط CI يتقمص دورًا مؤقتًا باتحاد OIDC لينشر، وأسرار التطبيق من مدير أسرار وقت تشغيل. مفتاح دائم في إعدادات خط مسرب يعادل مفتاح إنتاج مسربًا.",
          ],
          en: [
            "A developer merges after review; CI builds, tests, and scans dependencies and secrets; a versioned image is stored in a registry; staging deploy and smoke tests; then 5% production canary with error and latency metrics; gradual generalization or automatic rollback past a threshold. Each step has logs, owner, and timing; early failure is cheap, production failure monitored and bounded.",
            "Deploy secrets do not live in code: the CI pipeline assumes a temporary role via OIDC federation to deploy, and app secrets come from a secrets manager at runtime. A permanent key in pipeline settings equals a leaked production key.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# CI/CD pipeline sketch (generic YAML)\nstages: [build, test, scan, staging, canary, production]\nbuild:   {script: 'build image app:$VERSION'}\ntest:    {script: 'unit + integration tests'}\nscan:    {script: 'dependency + secret scan'}\ncanary:  {script: 'deploy 5%, watch errors 15m'}\nproduction: {script: 'promote or auto-rollback'}",
          explanation: {
            ar: "مخطط خط مراحل من بناء لكاناري لإنتاج أو رجوع.",
            en: "Pipeline stages sketch from build to canary to production or rollback.",
          },
          expectedOutput:
            "stages: build, test, scan, staging, canary, production",
        },
        table: {
          title: {
            ar: "قرار: أسلوب إطلاق",
            en: "Decision: release style",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "التعليل"],
            en: ["Case", "Style", "Reasoning"],
          },
          rows: [
            {
              cellsAr: [
                "ميزة خطرة على مستخدمين كثيرين",
                "كاناري تدريجي",
                "أثر محدود ومراقبة قبل تعميم",
              ],
              cellsEn: [
                "Risky feature, many users",
                "Gradual canary",
                "Limited impact, monitored before generalizing",
              ],
            },
            {
              cellsAr: [
                "تبديل نسخة كاملة ورجوع فوري",
                "أزرق-أخضر",
                "بيئتان وتوجيه يبدل لحظيًا",
              ],
              cellsEn: [
                "Full version switch, instant rollback",
                "Blue-green",
                "Two environments, routing switches instantly",
              ],
            },
            {
              cellsAr: [
                "إصلاح أمني عاجل صغير مختبر",
                "نشر سريع مراقب",
                "سرعة مع مقاييس ورجوع جاهز",
              ],
              cellsEn: [
                "Small tested urgent security fix",
                "Fast monitored deploy",
                "Speed with metrics and ready rollback",
              ],
            },
            {
              cellsAr: [
                "تغيير قاعدة بيانات لا رجعة فيه",
                "خطة مرحلية ونسخة واختبار استعادة",
                "لا كاناري ينقذ حذف بيانات",
              ],
              cellsEn: [
                "Irreversible database change",
                "Phased plan, backup, restore test",
                "No canary saves deleted data",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اختبارات ضعيفة ونشر آلي يضاعفان الخطر",
            en: "Note: weak tests plus automatic deployment multiply risk",
          },
          body: {
            ar: "سرعة بلا شبكة أمان توصل أخطاء أسرع؛ ارفع ثقة اختبار ومراقبة ورجوع قبل رفع سرعة نشر.",
            en: "Speed without a safety net delivers errors faster; raise test, monitoring, and rollback confidence before raising deploy speed.",
          },
        },
      },
      {
        title: {
          ar: "بنية ككود: خطة قبل تطبيق",
          en: "IaC: plan before apply",
        },
        paragraphs: {
          ar: [
            "ملف IaC يعلن الحالة المرغوبة: شبكة وخوادم وقاعدة بمواصفات. أداة تقارن بالواقع وتعرض خطة: إنشاء 3، تعديل 1، حذف 0. مراجعة خطة فيها حذف قاعدة إنتاج توقف التطبيق قبل كارثة. حالة البنية (State) ملف حساس يقفل ويحفظ مشفرًا بعيدًا؛ عبث يدوي خارج كود يخلق انحرافًا (Drift) تكشفه خطة لاحقة.",
            "وحدات IaC قابلة لإعادة استخدام تنشر بيئة تجربة وإنتاج بمعلمات مختلفة لا نسخ ملفات متباعدة. تغيير وحدة واحدة يراجع أثره في كل بيئة بخطط منفصلة قبل تطبيق أي منها.",
          ],
          en: [
            "An IaC file declares desired state: network, servers, database with specs. The tool compares reality and shows a plan: create 3, modify 1, delete 0. Reviewing a plan containing production database deletion stops application before disaster. Infrastructure state is a sensitive file, locked and stored encrypted remotely; manual changes outside code create drift a later plan reveals.",
            "Reusable IaC modules deploy staging and production with different parameters, not diverging file copies. Changing one module reviews its effect in each environment with separate plans before applying any.",
          ],
        },
        code: {
          language: "hcl",
          snippet:
            '# Terraform-style sketch: desired state, reviewed plan before apply\nresource "aws_s3_bucket" "images" {\n  bucket = "store-images-prod"\n}\nresource "aws_s3_bucket_public_access_block" "images" {\n  bucket                  = aws_s3_bucket.images.id\n  block_public_acls       = true\n  block_public_policy     = true\n  ignore_public_acls      = true\n  restrict_public_buckets = true\n}',
          explanation: {
            ar: "وصف بنية ككود بحاوية محجوبة عامة افتراضيًا.",
            en: "Infrastructure as code describing a bucket public-blocked by default.",
          },
          expectedOutput: "plan: 2 to add, 0 to change, 0 to destroy",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجعل خط النشر سريعًا ليُستخدم",
            en: "Tip: make the pipeline fast so it gets used",
          },
          body: {
            ar: "خط يستغرق ساعة يدفع مطورين لتجاوزه؛ اختبارات متوازية وذاكرة بناء ومراحل مبكرة رخيصة تبقيه دقائق.",
            en: "An hour-long pipeline pushes developers to bypass it; parallel tests, build cache, and cheap early stages keep it minutes.",
          },
        },
      },
      {
        title: {
          ar: "بيئات وأسرار وبيانات تجربة",
          en: "Environments, secrets, and test data",
        },
        paragraphs: {
          ar: [
            "بيئة تجربة ببيانات إنتاج حقيقية تسرب خصوصية وتخاطر بعمليات حقيقية كدفع وبريد لعملاء. بيانات مصطنعة واقعية الشكل، أسرار تجربة مستقلة، وخدمات خارجية بوضع اختبار. تشابه تجربة مع إنتاج في بنية وإصدارات لا في أسرار وبيانات شخصية.",
            "تكوين بيئة بمتغيرات لا فروع كود منفصلة: الكود نفسه يمر تجربة ثم إنتاجًا بإعدادات مختلفة، وإلا اختبرت شيئًا ونشرت آخر. صورة واحدة بإصدار تترقى عبر بيئات هي جوهر ثقة النشر.",
          ],
          en: [
            "A staging environment with real production data leaks privacy and risks real operations like charging and emailing customers. Synthetic realistic-shaped data, independent staging secrets, and external services in test mode. Staging resembles production in structure and versions, not in secrets and personal data.",
            "Configure environments by variables, not separate code branches: the same code passes staging then production with different settings, or you tested one thing and shipped another. One versioned image promoted across environments is the essence of release confidence.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Environment separation checklist\ncat > envs.txt <<'EOF'\ndev:     local, synthetic data, test keys\nstaging: prod-like infra, synthetic data, test payments\nprod:    locked, real secrets in manager, audit logs\nsame image version promotes dev -> staging -> prod\nEOF\ncat envs.txt",
          explanation: {
            ar: "قائمة فصل بيئات ببيانات وأسرار مستقلة وصورة واحدة.",
            en: "Environment separation checklist with independent data/secrets and one image.",
          },
          expectedOutput: "same image version promotes dev -> staging -> prod",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تعديل يدوي في إنتاج خارج كود",
            en: "Warning: manual production change outside code",
          },
          body: {
            ar: "إصلاح نقري منسي يختفي عند إعادة بناء أو يتعارض مع خطة IaC؛ كل تغيير إنتاج عبر كود ومراجعة أو يوثق ويُدخل كودًا فورًا بعد طارئ.",
            en: "A forgotten click-fix vanishes on rebuild or conflicts with the IaC plan; every production change goes through code and review, or is documented and coded immediately after an emergency.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: DevOps شراء أداة خط نشر",
          en: "Mistake: DevOps is buying a pipeline tool",
        },
        body: {
          ar: "ثقافة مسؤولية وقياس وتغذية راجعة؛ الأداة تجسدها لا تخلقها.",
          en: "Culture of responsibility, measurement, feedback; tools embody, not create it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر للجميع دفعة بلا مراقبة",
          en: "Mistake: releasing to everyone at once unmonitored",
        },
        body: {
          ar: "كاناري أو أزرق-أخضر بمقاييس ورجوع يحد أثر خطأ.",
          en: "Canary or blue-green with metrics and rollback bounds error impact.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بيانات إنتاج حقيقية في تجربة",
          en: "Mistake: real production data in staging",
        },
        body: {
          ar: "تسريب خصوصية وعمليات حقيقية؛ بيانات مصطنعة وأسرار مستقلة.",
          en: "Privacy leak and real operations; synthetic data and independent secrets.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم خط نشر تطبيق ويب",
          en: "Exercise: design a web app pipeline",
        },
        prompt: {
          ar: "صمم مراحل من دمج كود لإنتاج باختبارات وفحص أمن وتجربة وكاناري ورجوع، وحدد أين تسكن الأسرار.",
          en: "Design stages from code merge to production with tests, security scan, staging, canary, and rollback; specify where secrets live.",
        },
        requirements: {
          ar: ["مراحل مرتبة وفشل مبكر وكاناري مراقب وأسرار خارج كود."],
          en: [
            "Ordered stages, early failure, monitored canary, secrets outside code.",
          ],
        },
        hint: {
          ar: "كل مرحلة أرخص تكتشف خطأ قبل مرحلة أغلى.",
          en: "Each cheaper stage catches errors before a costlier stage.",
        },
        solution: {
          language: "yaml",
          code: "stages:\n  - build image\n  - unit/integration tests\n  - dependency + secret scan\n  - deploy staging + smoke tests\n  - canary 5% watch errors\n  - promote or auto-rollback\nsecrets: OIDC role + secrets manager",
          explanation: {
            ar: "خط كامل يجعل إطلاقًا عاديًا لا حدثًا مرعبًا.",
            en: "A complete pipeline makes release ordinary, not a terrifying event.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راجع خطة IaC خطرة",
          en: "Exercise: review a dangerous IaC plan",
        },
        prompt: {
          ar: "خطة تقول إنشاء 2 وتعديل 1 وحذف قاعدة بيانات إنتاج. قرارك وخطواتك قبل أي تطبيق؟",
          en: "A plan says create 2, modify 1, delete the production database. Your decision and steps before any apply?",
        },
        requirements: {
          ar: ["إيقاف تطبيق وفحص سبب حذف ونسخة وخطة بديلة."],
          en: ["Stop apply, inspect deletion cause, backup, alternative plan."],
        },
        hint: {
          ar: "حذف في خطة إشارة توقف لا تفصيل يمر.",
          en: "A deletion in a plan is a stop signal, not a passing detail.",
        },
        solution: {
          language: "bash",
          code: "cat > plan-review.txt <<'EOF'\nSTOP: plan deletes production DB\ninspect code change causing replacement\nbackup + restore test first\nsafer phased migration, re-plan, peer review\nEOF\ncat plan-review.txt",
          explanation: {
            ar: "مراجعة خطة منعت كارثة قبل حدوثها.",
            en: "Plan review prevented a disaster before it happened.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DevOps مسؤولية مشتركة وأتمتة وقياس لا أداة وحدها.",
      "CI يختبر كل دمج وCD يوصل تدريجيًا برجوع آمن.",
      "IaC بنية مراجعة بخطة تغيير وتكرار بيئات متطابقة.",
      "بيئات منفصلة ببيانات مصطنعة وأسرار مستقلة وصورة واحدة تترقى.",
      "كاناري وأزرق-أخضر يحدان أثر إطلاق فاشل.",
    ],
    takeawaysEn: [
      "DevOps is shared responsibility, automation, and measurement—not a tool alone.",
      "CI tests every merge; CD delivers gradually with safe rollback.",
      "IaC is reviewed infrastructure with change plans and repeatable environments.",
      "Separate environments, synthetic data, independent secrets, one promoted image.",
      "Canary and blue-green bound a failed release's impact.",
    ],
    glossary: [
      {
        term: "التكامل المستمر (CI)",
        definition: {
          ar: "بناء واختبار آلي عند كل دمج كود.",
          en: "Automated build and test on every code merge.",
        },
      },
      {
        term: "النشر المستمر (CD)",
        definition: {
          ar: "توصيل تغيير ناجح لإنتاج تدريجيًا أو آليًا.",
          en: "Delivering successful change to production gradually or automatically.",
        },
      },
      {
        term: "البنية ككود (IaC)",
        definition: {
          ar: "وصف بنية بملفات مراجعة قابلة للتكرار.",
          en: "Describing infrastructure in reviewed repeatable files.",
        },
      },
      {
        term: "نشر كاناري (Canary Release)",
        definition: {
          ar: "إصدار جديد لنسبة صغيرة مراقبة قبل تعميم.",
          en: "New version to a small monitored percentage before generalizing.",
        },
      },
      {
        term: "انحراف البنية (Drift)",
        definition: {
          ar: "فرق بين بنية واقعية ووصفها في كود.",
          en: "Difference between real infrastructure and its code description.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Pipeline stages in order\nstages=['build','test','scan','staging','canary','production']\nprint(' -> '.join(stages))",
    quiz: [
      {
        questionAr: "كل دمج كود يبني ويختبر آليًا خلال دقائق. هذا؟",
        questionEn:
          "Every code merge builds and tests automatically within minutes. This is?",
        optionsAr: [
          "نسخ احتياطي",
          "موازن أحمال",
          "تكامل مستمر (CI)",
          "أرشفة تخزين",
        ],
        optionsEn: [
          "Backup",
          "Load balancer",
          "Continuous integration (CI)",
          "Storage archiving",
        ],
        answer: 2,
        explanationAr: "اكتشاف كسر تكامل مبكرًا جوهر CI.",
        explanationEn: "Early integration-break discovery is CI's essence.",
      },
      {
        questionAr: "خطة IaC تتضمن حذف قاعدة إنتاج. التصرف؟",
        questionEn:
          "An IaC plan includes deleting the production database. Action?",
        optionsAr: [
          "تطبيق فوري للسرعة",
          "تجاهل الخطة",
          "حذف ملف الحالة",
          "إيقاف التطبيق وفحص السبب ونسخة وخطة بديلة",
        ],
        optionsEn: [
          "Apply immediately for speed",
          "Ignore the plan",
          "Delete the state file",
          "Stop applying, inspect cause, backup, alternative plan",
        ],
        answer: 3,
        explanationAr: "مراجعة الخطة حاجز أمان قبل تغيير لا رجعة فيه.",
        explanationEn:
          "Plan review is a safety barrier before irreversible change.",
      },
      {
        questionAr: "إصدار جديد وصل 5% مستخدمين وارتفعت أخطاؤه. الإجراء؟",
        questionEn:
          "A new version reached 5% of users and errors rose. Procedure?",
        optionsAr: [
          "رجوع آلي أو فوري قبل التعميم",
          "تعميم أسرع",
          "إيقاف المراقبة",
          "حذف سجلات الأخطاء",
        ],
        optionsEn: [
          "Automatic or immediate rollback before generalizing",
          "Generalize faster",
          "Stop monitoring",
          "Delete error logs",
        ],
        answer: 0,
        explanationAr: "الكاناري وجد ليحد الأثر ويرجع بأمان.",
        explanationEn: "Canary exists to bound impact and roll back safely.",
      },
      {
        questionAr: "بيئة تجربة ببيانات عملاء حقيقية وأسرار إنتاج. الحكم؟",
        questionEn:
          "Staging with real customer data and production secrets. Verdict?",
        optionsAr: [
          "مثالية للواقعية",
          "خطر خصوصية وتشغيل؛ بيانات مصطنعة وأسرار مستقلة",
          "مطلوبة قانونيًا دائمًا",
          "آمنة بلا كلمة مرور",
        ],
        optionsEn: [
          "Ideal for realism",
          "Privacy and operations risk; synthetic data and independent secrets",
          "Always legally required",
          "Safe without a password",
        ],
        answer: 1,
        explanationAr: "تشابه البنية لا يعني مشاركة بيانات وأسرار.",
        explanationEn:
          "Structural similarity does not mean sharing data and secrets.",
      },
    ],
  },
  {
    slug: "observability-and-incidents",
    titleAr:
      "المراقبة والاستجابة للحوادث (Observability & Incidents): سجلات ومقاييس وتتبع وتنبيه",
    titleEn:
      "Observability and incident response: logs, metrics, traces, and alerts",
    summaryAr:
      "لا تستطيع إصلاح ما لا تراه. المراقبة (Observability) ثلاث ركائز: سجلات (Logs) ماذا حدث، مقاييس (Metrics) كم وبأي معدل، تتبع موزع (Traces) أين تأخر طلب عبر خدمات. نبني لوحات وتنبيهات على أعراض مستخدم لا ضجيج خوادم، وسجلات منظمة بلا أسرار، وخطة حادث بأدوار وتواصل ومراجعة بلا لوم (Blameless Postmortem) تحول كل سقوط لدرس نظامي.",
    summaryEn:
      "You cannot fix what you cannot see. Observability has three pillars: logs—what happened; metrics—how much and how fast; distributed traces—where a request delayed across services. We build dashboards and alerts on user symptoms, not server noise; structured logs without secrets; and an incident plan with roles, communication, and a blameless postmortem turning every outage into a systemic lesson.",
    duration: "60 دقيقة",
    source: "https://sre.google/sre-book/table-of-contents/",
    prerequisitesAr: [
      "دروس سابقة: نشر وتوسع وأهداف مستوى خدمة SLO.",
      "فكرة سجل خطأ وزمن استجابة أساسية.",
      "لا حساب مطلوب؛ أمثلة سجلات ومقاييس محاكاة.",
    ],
    prerequisitesEn: [
      "Previous lessons: deployment, scaling, and SLOs.",
      "Basic idea of error logs and response time.",
      "No account needed; log and metric examples are simulated.",
    ],
    objectivesAr: [
      "التمييز بين سجلات ومقاييس وتتبع وسؤال كل ركيزة.",
      "كتابة سجل منظم بمعرف ارتباط وبلا أسرار أو بيانات شخصية.",
      "ضبط تنبيهات على أعراض مستخدم ومعدل حرق ميزانية خطأ.",
      "قيادة حادث بأدوار وتواصل وتخفيف قبل سبب جذري.",
      "كتابة مراجعة ما بعد حادث بلا لوم بإجراءات متابعة مالكة ومؤرخة.",
    ],
    objectivesEn: [
      "Distinguish logs, metrics, and traces and each pillar's question.",
      "Write a structured log with correlation ID and no secrets or personal data.",
      "Set alerts on user symptoms and error-budget burn rate.",
      "Lead an incident with roles, communication, and mitigation before root cause.",
      "Write a blameless postmortem with owned, dated follow-up actions.",
    ],
    explanationAr: [
      "المقاييس (Metrics) أرقام عبر زمن: طلبات بالثانية، نسبة أخطاء، زمن استجابة عند المئوي 95 (p95)، استخدام معالج وذاكرة وطول قائمة. تخبرك أن شيئًا يحدث ومدى خطورته وتنبهك. السجلات (Logs) أحداث مفصلة بزمن وسياق تخبرك ماذا حدث لطلب بعينه. التتبع الموزع (Distributed Tracing) يربط رحلة طلب عبر خدمات كثيرة بمعرف واحد فيري أين قضى زمنه: بوابة أم تطبيق أم قاعدة أم خدمة خارجية.",
      "سجل منظم (Structured Log) بصيغة JSON بحقول ثابتة: زمن ومستوى وخدمة ومعرف ارتباط ورسالة وسياق آمن، قابل بحث وتصفية وتنبيه آليًا. لا أسرار ولا كلمات مرور ولا رموز ولا بيانات شخصية كاملة في سجلات؛ قنّع واختصر وحدد احتفاظًا. سجل يقول «خطأ حدث» بلا سياق ضجيج؛ سجل بمعرف طلب ومسار وزمن وسبب مصنف أداة تشخيص.",
      "تنبيه جيد يوقظ بشرًا لعرض مستخدم حقيقي: نسبة أخطاء تتجاوز عتبة، زمن p95 يتدهور، معدل حرق ميزانية خطأ سريع. تنبيه على معالج 80% وحده قد يكون ذروة صحية؛ وتنبيهات كثيرة كاذبة تعلم الفريق تجاهل كل شيء فيفوت الحادث الحقيقي. كل تنبيه له مالك وإجراء أول موثق (Runbook) وخطورة؛ تنبيه بلا إجراء معلومة لوحة لا إيقاظ ليلي.",
      "عند حادث: أعلن وسمِّ قائد حادث (Incident Commander) ينسق، وفريق تخفيف يوقف النزيف أولًا — رجوع إصدار، تحويل حركة، توسيع سعة، تعطيل ميزة بعلم (Feature Flag) — قبل مطاردة سبب جذري. تواصل منتظم لعملاء وداخليًا بما نعرف ونفعل ومتى التحديث التالي، بلا تخمينات واثقة. بعد الاستقرار مراجعة بلا لوم: خط زمني، أثر، سبب نظامي، وإجراءات متابعة بمالك وتاريخ، لا كبش فداء بشري.",
    ],
    explanationEn: [
      "Metrics are numbers over time: requests per second, error ratio, p95 response time, CPU and memory use, queue length. They tell you something is happening and how severe, and they alert you. Logs are detailed timestamped events telling what happened to a specific request. Distributed tracing links a request's journey across many services with one ID, showing where it spent time: gateway, app, database, or external service.",
      "A structured log in JSON with fixed fields—time, level, service, correlation ID, message, safe context—is searchable, filterable, and alertable automatically. No secrets, passwords, tokens, or full personal data in logs; mask, truncate, and set retention. A log saying 'an error occurred' without context is noise; a log with request ID, route, duration, and classified cause is a diagnostic tool.",
      "A good alert wakes a human for a real user symptom: error ratio past threshold, p95 degrading, fast error-budget burn rate. Alerting on 80% CPU alone may be a healthy peak; many false alerts teach the team to ignore everything and miss the real incident. Every alert has an owner, a documented first action (runbook), and severity; an alert without an action is dashboard information, not a night wake-up.",
      "During an incident: declare it and name an incident commander coordinating; a mitigation team stops bleeding first—rollback release, shift traffic, add capacity, disable a feature by flag—before chasing root cause. Communicate regularly to customers and internally with what we know, what we are doing, and when the next update comes, without confident guesses. After stability, a blameless review: timeline, impact, systemic cause, and follow-up actions with owner and date—not a human scapegoat.",
    ],
    sections: [
      {
        title: {
          ar: "ثلاث ركائز على حادث بطء واحد",
          en: "Three pillars on one slowness incident",
        },
        paragraphs: {
          ar: [
            "مقياس p95 قفز من 200ms إلى 3 ثوانٍ ونسبة أخطاء 8%: تنبيه يوقظ مناوبًا. تتبع طلبات بطيئة يري 90% زمنها في استعلام قاعدة واحد. سجلات بمعرف ارتباط تري استعلامًا بلا فهرس أطلقه إصدار اليوم. تخفيف فوري رجوع إصدار أو فهرس عاجل بحذر، ثم إصلاح جذري واختبار أداء في خط نشر يمنع تكرارًا.",
            "لاحظ ترتيب الأسئلة: مقاييس هل يوجد مشكلة وكم أثرها؟ تتبع أين؟ سجلات لماذا لهذا الطلب؟ خلط الركائز أو الاكتفاء بسجلات نصية يجعل تشخيص نظام موزع تخمينًا بطيئًا.",
          ],
          en: [
            "p95 metric jumped from 200ms to 3 seconds with 8% errors: an alert wakes the on-call. Tracing slow requests shows 90% of time in one database query. Logs by correlation ID show an unindexed query introduced by today's release. Immediate mitigation: rollback or careful urgent index; then root fix and a performance test in the pipeline preventing recurrence.",
            "Note question order: metrics—is there a problem and how big? Traces—where? Logs—why for this request? Mixing pillars or relying on text logs alone makes distributed diagnosis slow guessing.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"ts":"2026-12-28T10:15:00Z","level":"error","service":"orders","correlation_id":"req-8f42","route":"POST /orders","status":500,"duration_ms":3120,"error":"db_timeout","user_id_hash":"u_9f2"}',
          explanation: {
            ar: "سجل منظم بمعرف ارتباط وسياق آمن بلا أسرار.",
            en: "Structured log with correlation ID and safe context, no secrets.",
          },
          expectedOutput: "error db_timeout req-8f42 3120ms",
        },
        table: {
          title: {
            ar: "قرار: أي ركيزة لأي سؤال؟",
            en: "Decision: which pillar for which question?",
          },
          headers: {
            ar: ["السؤال", "الركيزة", "المثال"],
            en: ["Question", "Pillar", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "هل الخدمة تسقط الآن وكم أثرها؟",
                "مقاييس وتنبيه",
                "نسبة أخطاء وp95",
              ],
              cellsEn: [
                "Is service falling now and how big?",
                "Metrics and alert",
                "Error ratio and p95",
              ],
            },
            {
              cellsAr: [
                "أين قضى الطلب البطيء زمنه؟",
                "تتبع موزع",
                "90% في استعلام قاعدة",
              ],
              cellsEn: [
                "Where did slow request spend time?",
                "Distributed trace",
                "90% in a database query",
              ],
            },
            {
              cellsAr: [
                "لماذا فشل طلب بعينه؟",
                "سجلات منظمة",
                "سبب مصنف بمعرف ارتباط",
              ],
              cellsEn: [
                "Why did a specific request fail?",
                "Structured logs",
                "Classified cause by correlation ID",
              ],
            },
            {
              cellsAr: [
                "هل سنخرق SLO هذا الشهر؟",
                "معدل حرق ميزانية",
                "تنبيه حرق سريع وبطيء",
              ],
              cellsEn: [
                "Will we breach SLO this month?",
                "Error-budget burn rate",
                "Fast and slow burn alerts",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: متوسط زمن الاستجابة يكذب",
            en: "Note: average response time lies",
          },
          body: {
            ar: "متوسط 200ms قد يخفي 5% طلبات بثوانٍ يعانيها مستخدمون حقيقيون؛ راقب مئويات p95 وp99 لا متوسطًا وحده.",
            en: "A 200ms average can hide 5% of requests taking seconds that real users suffer; watch p95 and p99 percentiles, not average alone.",
          },
        },
      },
      {
        title: {
          ar: "تنبيهات بلا إرهاق مناوبة",
          en: "Alerts without on-call exhaustion",
        },
        paragraphs: {
          ar: [
            "راجع تنبيهات شهر: كم أيقظت؟ كم كانت قابلة إجراء؟ احذف أو خفض ضجيجًا، واجمع أعراضًا مرتبطة بتنبيه واحد بسياق. مناوبة مرهقة بتنبيهات كاذبة أخطر من تنبيه أقل حساسية بقليل؛ بشر متعب يخطئ في حادث حقيقي. تعويض وراحة بعد مناوبة جزء من نظام موثوقية لا رفاهية.",
            "دليل إجراء (Runbook) لكل تنبيه خطير: ماذا يعني، فحوص أولى، تخفيفات آمنة، تصعيد لمن، وروابط لوحات. مناوب جديد في الثالثة فجرًا يحتاج خطوات لا ذاكرة مؤسس غائب.",
          ],
          en: [
            "Review a month of alerts: how many woke someone, how many were actionable? Delete or downgrade noise and group related symptoms into one contextual alert. On-call exhausted by false alerts is more dangerous than a slightly less sensitive alert; tired humans err in real incidents. Compensation and rest after on-call are part of the reliability system, not luxury.",
            "A runbook for every serious alert: what it means, first checks, safe mitigations, who to escalate to, dashboard links. A new on-call at 3 a.m. needs steps, not an absent founder's memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Alert rule sketch: error ratio + burn over a window\ndef should_alert(error_ratio, minutes, threshold=0.02):\n    return error_ratio > threshold and minutes >= 5\nprint(should_alert(0.08, 10))  # sustained 8% errors -> page\nprint(should_alert(0.08, 1))   # brief blip -> watch, do not wake",
          explanation: {
            ar: "قاعدة تنبيه تشترط استمرار عرض لا ومضة عابرة.",
            en: "Alert rule requiring sustained symptom, not a passing blip.",
          },
          expectedOutput: "True\nFalse",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نبه على أعراض مستخدم لا أسباب داخلية",
            en: "Tip: alert on user symptoms, not internal causes",
          },
          body: {
            ar: "أخطاء وزمن مستخدم يوقظان؛ معالج وذاكرة لوحات تشخيص بعد اليقظة لا سببها غالبًا.",
            en: "User errors and latency wake; CPU and memory are diagnosis dashboards after waking, usually not its cause.",
          },
        },
      },
      {
        title: {
          ar: "قيادة حادث وتواصل ومراجعة بلا لوم",
          en: "Incident leadership, communication, blameless review",
        },
        paragraphs: {
          ar: [
            "أدوار واضحة تمنع فوضى: قائد ينسق ويقرر، منفذون يخففون ويشخصون، متواصل يحدث عملاء وفريقًا بمواعيد ثابتة. قرارات وسجل زمني أثناء الحادث يغذيان مراجعة لاحقة بلا اعتماد على ذاكرة مرهقة. تخفيف قبل كمال: رجوع إصدار يعيد خدمة ثم فهم سبب بهدوء.",
            "مراجعة بلا لوم تسأل كيف سمح نظام لخطأ بشري أن يصل إنتاجًا ويبقى، لا من أخطأ ليعاقب. إجراءات متابعة محددة بمالك وتاريخ وأولوية، وتتبع حتى إغلاق؛ مراجعة بلا إجراءات منفذة طقس اجتماعي لا تحسين موثوقية.",
          ],
          en: [
            "Clear roles prevent chaos: a commander coordinates and decides, responders mitigate and diagnose, a communicator updates customers and team on a fixed cadence. Decisions and a timeline during the incident feed later review without relying on exhausted memory. Mitigation before perfection: rolling back restores service, then understand cause calmly.",
            "A blameless review asks how the system allowed a human error to reach production and persist, not who erred to punish. Follow-up actions are specific with owner, date, and priority, tracked to closure; a review without executed actions is social ritual, not reliability improvement.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# Incident timeline sketch\ncat > incident.txt <<'EOF'\n10:02 alert: error ratio 8%, p95 3s\n10:05 commander declared, rollback started\n10:12 errors normal, service stable\n10:30 customer update: resolved, monitoring\nnext: blameless review, actions with owners/dates\nEOF\ncat incident.txt",
          explanation: {
            ar: "خط زمني حادث من تنبيه لتخفيف لاستقرار لمراجعة.",
            en: "Incident timeline from alert to mitigation to stability to review.",
          },
          expectedOutput: "10:12 errors normal, service stable",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: أسرار وبيانات شخصية في سجلات",
            en: "Warning: secrets and personal data in logs",
          },
          body: {
            ar: "سجلات تُنسخ وتُحفظ وتُشارك واسعًا؛ رمز أو كلمة مرور فيها تسريب مؤجل. قنّع واختصر وافحص آليًا.",
            en: "Logs are copied, retained, and widely shared; a token or password inside is a delayed leak. Mask, truncate, and scan automatically.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه على كل مقياس داخلي",
          en: "Mistake: alerting on every internal metric",
        },
        body: {
          ar: "ضجيج يرهق مناوبة ويخفي حادثًا حقيقيًا؛ أعراض مستخدم أولًا.",
          en: "Noise exhausts on-call and hides real incidents; user symptoms first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطاردة سبب جذري قبل تخفيف",
          en: "Mistake: chasing root cause before mitigation",
        },
        body: {
          ar: "مستخدمون يعانون أثناء تحقيق مثالي؛ أوقف نزيفًا ثم افهم.",
          en: "Users suffer during perfect investigation; stop bleeding, then understand.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة حادث بلوم شخص",
          en: "Mistake: incident review blaming a person",
        },
        body: {
          ar: "خوف يخفي أخطاء قادمة؛ أصلح نظامًا سمح للخطأ بالعبور.",
          en: "Fear hides future errors; fix the system that let error through.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم تنبيهات متجر",
          en: "Exercise: design store alerts",
        },
        prompt: {
          ar: "صمم ثلاثة تنبيهات إيقاظ بأعراض مستخدم وعتبات وإجراء أول، وتنبيهين لوحة فقط لا يوقظان، وعلل الفرق.",
          en: "Design three wake-up alerts with user symptoms, thresholds, and first action, plus two dashboard-only alerts that do not wake; justify the difference.",
        },
        requirements: {
          ar: ["إيقاظ لأعراض مستخدم وإجراء موثق لكل تنبيه خطير."],
          en: [
            "Wake-ups for user symptoms and a documented action per serious alert.",
          ],
        },
        hint: {
          ar: "اسأل: هل يعاني مستخدم الآن وهل يوجد إجراء فوري؟",
          en: "Ask: is a user suffering now and is there an immediate action?",
        },
        solution: {
          language: "bash",
          code: "cat > alerts.txt <<'EOF'\nPAGE error ratio >2% for 5m -> runbook: rollback/check DB\nPAGE p95 >2s for 10m -> trace slowest route\nPAGE checkout success drops 30% -> payments runbook\nDASHBOARD cpu>80% (diagnosis, no page)\nDASHBOARD disk 70% (plan, no page)\nEOF\ncat alerts.txt",
          explanation: {
            ar: "تنبيهات قليلة قابلة إجراء تحمي مناوبة ومستخدمين معًا.",
            en: "Few actionable alerts protect on-call and users together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكتب سجلًا منظمًا آمنًا",
          en: "Exercise: write a safe structured log",
        },
        prompt: {
          ar: "حول رسالة «فشل دفع للمستخدم أحمد ببطاقة 1234» إلى سجل JSON منظم بلا بيانات حساسة وبمعرف ارتباط وسبب مصنف.",
          en: "Turn 'payment failed for user Ahmed with card 1234' into a structured JSON log without sensitive data, with correlation ID and classified cause.",
        },
        requirements: {
          ar: ["حقول ثابتة ومعرف ارتباط وتقنيع هوية ولا أسرار."],
          en: ["Fixed fields, correlation ID, masked identity, no secrets."],
        },
        hint: {
          ar: "معرف مستخدم مجزأ وسبب مصنف يكفيان تشخيصًا.",
          en: "Hashed user ID and classified cause suffice for diagnosis.",
        },
        solution: {
          language: "json",
          code: '{"ts":"2026-12-28T11:00:00Z","level":"error","service":"payments","correlation_id":"req-91ab","event":"payment_failed","reason":"card_declined","user_id_hash":"u_7c1","duration_ms":840}',
          explanation: {
            ar: "سجل قابل بحث وتشخيص دون تسريب هوية أو بطاقة.",
            en: "Searchable diagnosable log without leaking identity or card.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقاييس هل وكم، تتبع أين، سجلات لماذا لطلب بعينه.",
      "سجل منظم بمعرف ارتباط وبلا أسرار أداة تشخيص حقيقية.",
      "تنبيه إيقاظ لعرض مستخدم قابل إجراء لا ضجيج داخلي.",
      "حادث يخفف أولًا بقائد وتواصل ثم يفهم سببه.",
      "مراجعة بلا لوم بإجراءات مالكة ومؤرخة تحسن نظامًا.",
    ],
    takeawaysEn: [
      "Metrics whether and how much, traces where, logs why for a request.",
      "Structured log with correlation ID and no secrets is a real diagnostic tool.",
      "Wake-up alerts for actionable user symptoms, not internal noise.",
      "An incident mitigates first with commander and communication, then understands cause.",
      "Blameless review with owned dated actions improves the system.",
    ],
    glossary: [
      {
        term: "السجلات (Logs)",
        definition: {
          ar: "أحداث مفصلة بزمن وسياق لطلبات وعمليات.",
          en: "Detailed timestamped events with context for requests and operations.",
        },
      },
      {
        term: "المقاييس (Metrics)",
        definition: {
          ar: "أرقام عبر زمن لمعدلات وأخطاء وزمن وموارد.",
          en: "Numbers over time for rates, errors, latency, resources.",
        },
      },
      {
        term: "التتبع الموزع (Distributed Tracing)",
        definition: {
          ar: "رحلة طلب عبر خدمات بمعرف واحد ومراحل زمنية.",
          en: "Request journey across services with one ID and timed spans.",
        },
      },
      {
        term: "معرف الارتباط (Correlation ID)",
        definition: {
          ar: "معرف يرافق طلبًا عبر كل خدمات وسجلات.",
          en: "ID accompanying a request across all services and logs.",
        },
      },
      {
        term: "مراجعة بلا لوم (Blameless Postmortem)",
        definition: {
          ar: "تحليل حادث لإصلاح نظام لا معاقبة شخص.",
          en: "Incident analysis fixing the system, not punishing a person.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# p95 vs average: tail latency users feel\nlat=[100]*90+[3000]*10\nprint('avg ms',sum(lat)//len(lat),'p95 approx ms',sorted(lat)[94])",
    quiz: [
      {
        questionAr: "نسبة أخطاء قفزت فجأة. أي ركيزة تنبه أولًا؟",
        questionEn: "Error ratio suddenly jumped. Which pillar alerts first?",
        optionsAr: [
          "سجلات نصية فقط",
          "نسخ احتياطي",
          "أرشيف تخزين",
          "مقاييس (Metrics) بعتبة وتنبيه",
        ],
        optionsEn: [
          "Text logs only",
          "Backup",
          "Storage archive",
          "Metrics with threshold and alert",
        ],
        answer: 3,
        explanationAr: "المقاييس ترصد أعراضًا رقمية وتنبه عليها.",
        explanationEn: "Metrics observe numeric symptoms and alert on them.",
      },
      {
        questionAr: "طلب بطيء عبر خمس خدمات ولا تعرف أين تأخر. الأداة؟",
        questionEn:
          "A slow request across five services, unknown where it delayed. The tool?",
        optionsAr: [
          "تتبع موزع (Distributed Tracing) بمعرف واحد",
          "تكبير كل الخوادم",
          "حذف سجلات",
          "تغيير DNS",
        ],
        optionsEn: [
          "Distributed tracing with one ID",
          "Enlarge all servers",
          "Delete logs",
          "Change DNS",
        ],
        answer: 0,
        explanationAr: "التتبع يري زمن كل مرحلة في الرحلة.",
        explanationEn: "Tracing shows each stage's time in the journey.",
      },
      {
        questionAr: "حادث إنتاج جارٍ والمستخدمون يعانون. الأولوية؟",
        questionEn:
          "A production incident is ongoing and users suffer. Priority?",
        optionsAr: [
          "اجتماع لوم فوري",
          "تخفيف فوري كرجوع إصدار قبل سبب جذري كامل",
          "انتظار تقرير شهري",
          "إخفاء الحادث",
        ],
        optionsEn: [
          "Immediate blame meeting",
          "Immediate mitigation like rollback before full root cause",
          "Wait for monthly report",
          "Hide the incident",
        ],
        answer: 1,
        explanationAr: "إيقاف معاناة مستخدم يسبق كمال التشخيص.",
        explanationEn:
          "Stopping user suffering precedes diagnostic perfection.",
      },
      {
        questionAr:
          "تنبيهات ليلية كاذبة كثيرة جعلت فريقًا يتجاهل تنبيهًا حقيقيًا. الإصلاح؟",
        questionEn:
          "Many false night alerts made the team ignore a real one. The fix?",
        optionsAr: [
          "تنبيهات أكثر حساسية لكل شيء",
          "إلغاء مراقبة",
          "تقليل ضجيج وربط إيقاظ بأعراض مستخدم قابلة إجراء",
          "معاقبة مناوب",
        ],
        optionsEn: [
          "More sensitive alerts for everything",
          "Cancel monitoring",
          "Reduce noise and tie wake-ups to actionable user symptoms",
          "Punish on-call",
        ],
        answer: 2,
        explanationAr: "تنبيهات قابلة إجراء تحفظ ثقة مناوبة.",
        explanationEn: "Actionable alerts preserve on-call trust.",
      },
    ],
  },
];
