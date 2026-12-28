import type { CourseLesson } from "@/data/course-types";

export const archUnit2Lessons: CourseLesson[] = [
  {
    slug: "microservices-architecture",
    titleAr: "الخدمات المصغرة (Microservices): استقلال فرق بثمن تشغيل موزع",
    titleEn:
      "Microservices: team independence at the price of distributed operations",
    summaryAr:
      "خدمات صغيرة مستقلة النشر لكل منها بياناتها، تنمو فرقًا وتتوسع انتقائيًا، بثمن شبكة واتساق لاحق وتشغيل معقد. تتعلم حدود خدمة صحيحة ومتى تكون القفزة خطأ مبكرًا.",
    summaryEn:
      "Small independently deployable services each owning its data, growing teams and scaling selectively, at the price of network, eventual consistency, and complex operations. You learn correct service boundaries and when the leap is a premature mistake.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Microservices",
    prerequisitesAr: [
      "الدرس السابق: التصميم المدفوع بالمجال (DDD): لغة موحدة وسياقات محددة (Bounded Contexts).",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "حدود خدمة حول قدرة عمل لا طبقة.",
      "بيانات خاصة بكل خدمة.",
      "نشر مستقل وفرق مستقلة.",
      "ثمن التوزيع: شبكة واتساق وتشغيل.",
      "متى لا تذهب للخدمات المصغرة.",
    ],
    objectivesEn: [
      "Service boundaries around business capability, not layers.",
      "Private data per service.",
      "Independent deployment and teams.",
      "Distribution price: network, consistency, operations.",
      "When not to go microservices.",
    ],
    explanationAr: [
      "خدمة مصغرة وحدة نشر مستقلة حول قدرة عمل: طلبات، دفع، مخزون. لكل خدمة بياناتها الخاصة وواجهة شبكة، وفريق يملكها من الكود للتشغيل.",
      "المكاسب استقلال: نشر خدمة دون تنسيق الجميع، توسع خدمة ساخنة وحدها، تقنية مناسبة لكل خدمة، وعزل أعطال جزئي إن صمم جيدًا.",
      "الثمن حقيقي: نداءات شبكة تفشل وتتأخر، معاملات عبر خدمات بلا ACID واحد واتساق لاحق، تتبع طلب عبر خدمات، ونشر ومراقبة لعشرات الوحدات. تعقيد انتقل من الكود للتشغيل.",
      "أحادي معياري بحدود نظيفة بداية أغلب المنتجات؛ خدمات حين فرق متعددة تتصادم نشرًا أو حمل وحدة يختلف جذريًا. قفزة مبكرة بفريق صغير أشهر خطأ معماري حديث.",
    ],
    explanationEn: [
      "A microservice is an independently deployable unit around a business capability: orders, payment, inventory. Each service owns its private data and network interface, and a team owns it from code to operations.",
      "Gains are independence: deploy a service without coordinating everyone, scale a hot service alone, fitting technology per service, and partial fault isolation if designed well.",
      "The price is real: network calls fail and delay, cross-service transactions lack single ACID with eventual consistency, tracing requests across services, and deploying and monitoring dozens of units. Complexity moved from code to operations.",
      "A modular monolith with clean boundaries starts most products; services when multiple teams collide on deployment or a module's load differs radically. A premature leap with a small team is the most famous modern architecture mistake.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) خريطة خدمات مصغرة ثلاث. (2) خدمة طلبات ببياناتها وفريقها. (3) خدمة دفع ببياناتها وفريقها. (4) خدمة مخزون ببياناتها وفريقها. (5) إغلاق خريطة الخدمات. (6) نمر على كل خدمة. (7) نطبع ملكية بياناتها وفريقها.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Map of three microservices. (2) Orders service with its data and team. (3) Payment service with its data and team. (4) Inventory service with its data and team. (5) Close the services map. (6) Iterate each service. (7) Print its data ownership and team.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "services = {\n    'orders': {'owns': 'orders data', 'team': 'orders team'},\n    'payment': {'owns': 'payment data', 'team': 'payment team'},\n    'inventory': {'owns': 'stock data', 'team': 'inventory team'},\n}\nfor name, info in services.items():\n    print(name, '|', info['owns'], '|', info['team'])",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "orders | orders data | orders team\npayment | payment data | payment team\ninventory | stock data | inventory team",
        },
      },
      {
        title: {
          ar: "نداء خدمة بفشل ومهلة",
          en: "A service call with failure and timeout",
        },
        paragraphs: {
          ar: [
            "طلبات تنادي دفعًا عبر شبكة: النداء قد يتأخر أو يفشل جزئيًا بعد تنفيذ الدفع وقبل الرد. مهلة وإعادة آمنة بمفتاح عدم تكرار (Idempotency) تصميم إلزامي لا تحسين.",
            "محاكاة تظهر حالات رد وفشل ومهلة يتعامل معها المستدعي صراحة.",
          ],
          en: [
            "Orders calls payment over a network: the call may delay or partially fail after payment executes but before replying. Timeout and safe retry with an idempotency key are mandatory design, not optimization.",
            "A simulation showing reply, failure, and timeout cases the caller handles explicitly.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def payment_service(amount, idempotency_key, processed):\n    if idempotency_key in processed:\n        return {'status': 'already_processed'}\n    processed.add(idempotency_key)\n    return {'status': 'paid', 'amount': amount}\n\nprocessed = set()\nprint(payment_service(100, 'order-1', processed))\nprint(payment_service(100, 'order-1', processed))",
          explanation: {
            ar: "إعادة نداء بمفتاح واحد لا تدفع مرتين.",
            en: "A retried call with one key never pays twice.",
          },
          expectedOutput:
            "{'status': 'paid', 'amount': 100}\n{'status': 'already_processed'}",
        },
        table: {
          title: {
            ar: "قرار: خدمات أم أحادي معياري؟",
            en: "Decision: services or modular monolith?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فرق متعددة تتصادم نشرًا",
                "خدمات مصغرة",
                "استقلال نشر حقيقي",
              ],
              cellsEn: [
                "Multiple teams colliding on deployment",
                "Microservices",
                "Real deployment independence",
              ],
            },
            {
              cellsAr: [
                "فريق صغير ومنتج مبكر",
                "أحادي معياري",
                "بساطة تشغيل أولًا",
              ],
              cellsEn: [
                "Small team, early product",
                "Modular monolith",
                "Operational simplicity first",
              ],
            },
            {
              cellsAr: [
                "اتساق فوري صارم شامل",
                "أحادي أو حدود أوسع",
                "معاملة واحدة أسهل",
              ],
              cellsEn: [
                "Strict global immediate consistency",
                "Monolith or wider boundaries",
                "One transaction is easier",
              ],
            },
            {
              cellsAr: [
                "وحدة بحمل متطرف وحيد",
                "استخراج انتقائي",
                "خدمة حيث يبرر الحمل",
              ],
              cellsEn: [
                "One module with extreme load",
                "Selective extraction",
                "A service where load justifies",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اتساق لاحق عبر أحداث",
          en: "Eventual consistency via events",
        },
        paragraphs: {
          ar: [
            "طلب يُدفع في خدمة دفع وينعكس في طلبات ومخزون بأحداث لاحقة: لحظات عدم اتساق مقبولة مصممة، وواجهة تعرض حالة معالجة بدل كذب فوري.",
            "اتساق لاحق قرار منتج قبل تقنية: هل يقبل العمل ثواني تأخير انعكاس؟ إن لا، فالحدود أو النمط خطأ.",
          ],
          en: [
            "An order paid in the payment service reflects in orders and inventory via later events: designed moments of inconsistency, and UI showing processing state instead of instant lying.",
            "Eventual consistency is a product decision before technology: does the business accept seconds of reflection delay? If not, boundaries or pattern are wrong.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "events = []\norder_state = {'status': 'new'}\n\ndef pay():\n    events.append('payment_done')\n    print('Payment done, event published')\n\ndef consume():\n    while events:\n        event = events.pop(0)\n        if event == 'payment_done':\n            order_state['status'] = 'paid'\n            print('Order updated to paid')\n\npay()\nprint('Before consume:', order_state)\nconsume()\nprint('After consume:', order_state)",
          explanation: {
            ar: "حالة تنعكس لاحقًا بحدث لا فورًا بمعاملة واحدة.",
            en: "State reflecting later via event, not instantly via one transaction.",
          },
          expectedOutput:
            "Payment done, event published\nBefore consume: {'status': 'new'}\nOrder updated to paid\nAfter consume: {'status': 'paid'}",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: أحادي موزع أسوأ العالمين",
            en: "Warning: a distributed monolith is the worst of both worlds",
          },
          body: {
            ar: "خدمات تنشر معًا دائمًا وتتقاسم قاعدة وتتعطل معًا دفعت ثمن التوزيع بلا استقلال. حدود ونشر وبيانات مستقلة أو عد لأحادي معياري.",
            en: "Services always deploying together, sharing a database, and failing together paid distribution's price without independence. Independent boundaries, deployment, and data—or return to a modular monolith.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمة لكل جدول",
          en: "Mistake: a service per table",
        },
        body: {
          ar: "حدود تقنية دقيقة تنتج نداءات شبكة لكل عملية. حدود قدرة عمل.",
          en: "Fine technical boundaries produce network calls per operation. Business-capability boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة مشتركة بين خدمات",
          en: "Mistake: shared database across services",
        },
        body: {
          ar: "مخطط واحد يربط النشر والتغيير ويلغي الاستقلال. بيانات خاصة لكل خدمة.",
          en: "One schema binds deployment and change, canceling independence. Private data per service.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفزة مبكرة بفريق صغير",
          en: "Mistake: premature leap with a small team",
        },
        body: {
          ar: "تشغيل موزع يلتهم فريقًا يبني منتجًا. أحادي معياري أولًا.",
          en: "Distributed operations devour a product-building team. Modular monolith first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة خدمات متجر",
          en: "Exercise: store service map",
        },
        prompt: {
          ar: "عرّف أربع خدمات متجر ببيانات كل منها وفريقها واطبع الخريطة.",
          en: "Define four store services with each one's data and team; print the map.",
        },
        requirements: {
          ar: ["حدود قدرة عمل.", "بيانات خاصة لكل خدمة."],
          en: ["Business-capability boundaries.", "Private data per service."],
        },
        hint: {
          ar: "نفس شكل خريطة الدرس.",
          en: "Same shape as the lesson map.",
        },
        solution: {
          language: "python",
          code: "services = {\n    'catalog': 'products data',\n    'orders': 'orders data',\n    'payment': 'payments data',\n    'shipping': 'shipments data',\n}\nfor name, data in services.items():\n    print(name, 'owns', data)",
          explanation: {
            ar: "أربع خدمات بقدرات عمل وبيانات خاصة.",
            en: "Four services with business capabilities and private data.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مفتاح عدم تكرار",
          en: "Exercise: idempotency key",
        },
        prompt: {
          ar: "خدمة شحن بمفتاح عدم تكرار ترفض شحنًا مكررًا لنفس الطلب.",
          en: "A shipping service with an idempotency key rejecting duplicate shipment for one order.",
        },
        requirements: {
          ar: ["مفتاح لكل طلب.", "ثاني نداء بلا أثر."],
          en: ["A key per order.", "Second call with no effect."],
        },
        hint: {
          ar: "نفس شكل خدمة دفع الدرس.",
          en: "Same shape as the lesson payment service.",
        },
        solution: {
          language: "python",
          code: "processed = set()\ndef ship(order_id):\n    if order_id in processed:\n        return 'already shipped'\n    processed.add(order_id)\n    return 'shipped ' + order_id\n\nprint(ship('order-9'))\nprint(ship('order-9'))",
          explanation: {
            ar: "شحن واحد رغم نداءين بنفس المفتاح.",
            en: "One shipment despite two calls with one key.",
          },
        },
      },
    ],
    takeawaysAr: [
      "خدمة حول قدرة عمل ببيانات خاصة.",
      "استقلال نشر وفرق وتوسع انتقائي.",
      "ثمن شبكة واتساق لاحق وتشغيل.",
      "عدم تكرار بمفتاح عند إعادة نداء.",
      "أحادي معياري قبل قفزة مبكرة.",
    ],
    takeawaysEn: [
      "Services around business capability with private data.",
      "Deployment, team, and selective-scale independence.",
      "Price: network, eventual consistency, operations.",
      "Idempotency keys on retried calls.",
      "Modular monolith before a premature leap.",
    ],
    glossary: [
      {
        term: "Microservices",
        termAr: "خدمات مصغرة",
        definition: {
          ar: "وحدات نشر مستقلة بقدرات عمل.",
          en: "Independently deployable business-capability units.",
        },
      },
      {
        term: "Eventual Consistency",
        termAr: "اتساق لاحق",
        definition: {
          ar: "بيانات تتسق بعد تأخير مقبول مصمم.",
          en: "Data becoming consistent after designed acceptable delay.",
        },
      },
      {
        term: "Idempotency",
        termAr: "عدم التكرار",
        definition: {
          ar: "تكرار نداء بلا أثر إضافي.",
          en: "Repeating a call with no additional effect.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "events = []\norder_state = {'status': 'new'}\n\ndef pay():\n    events.append('payment_done')\n    print('Payment done, event published')\n\ndef consume():\n    while events:\n        event = events.pop(0)\n        if event == 'payment_done':\n            order_state['status'] = 'paid'\n            print('Order updated to paid')\n\npay()\nprint('Before consume:', order_state)\nconsume()\nprint('After consume:', order_state)",
    quiz: [
      {
        questionAr: "فريق من ثلاثة ومنتج مبكر يريد عشرين خدمة. النصيحة؟",
        questionEn:
          "A team of three, early product, wants twenty services. Advice?",
        optionsAr: [
          "خدمات فورًا",
          "خدمة لكل جدول",
          "قاعدة مشتركة",
          "أحادي معياري؛ قفزة مبكرة تلتهم التشغيل",
        ],
        optionsEn: [
          "Services immediately",
          "A service per table",
          "Shared database",
          "Modular monolith; a premature leap devours operations",
        ],
        answer: 3,
        explanationAr: "استقلال بلا فرق تتصادم ثمن بلا عائد.",
        explanationEn:
          "Independence without colliding teams is price without payoff.",
      },
      {
        questionAr: "خدمات تتقاسم قاعدة وتنشر معًا دائمًا. التشخيص؟",
        questionEn:
          "Services sharing a database and always deploying together. Diagnosis?",
        optionsAr: [
          "أحادي موزع: ثمن توزيع بلا استقلال",
          "خدمات مثالية",
          "توسع أمثل",
          "أمن أعلى",
        ],
        optionsEn: [
          "Distributed monolith: distribution price without independence",
          "Ideal services",
          "Optimal scaling",
          "Higher security",
        ],
        answer: 0,
        explanationAr: "حدود ونشر وبيانات مستقلة أو لا خدمات.",
        explanationEn:
          "Independent boundaries, deployment, and data—or no services.",
      },
      {
        questionAr: "إعادة نداء دفع بعد مهلة قد تدفع مرتين. الحماية؟",
        questionEn: "Retrying payment after timeout may pay twice. Protection?",
        optionsAr: [
          "لا إعادة أبدًا",
          "مفتاح عدم تكرار يرفض المكرر",
          "دفع أسرع",
          "مهلة أطول فقط",
        ],
        optionsEn: [
          "Never retry",
          "An idempotency key rejecting duplicates",
          "Faster payment",
          "Longer timeout only",
        ],
        answer: 1,
        explanationAr: "عدم التكرار يجعل الإعادة آمنة.",
        explanationEn: "Idempotency makes retries safe.",
      },
      {
        questionAr: "حد خدمة صحيح يكون حول؟",
        questionEn: "A correct service boundary is around?",
        optionsAr: [
          "جدول واحد",
          "طبقة عرض",
          "قدرة عمل كاملة ببياناتها",
          "دالة واحدة",
        ],
        optionsEn: [
          "One table",
          "Presentation layer",
          "A complete business capability with its data",
          "One function",
        ],
        answer: 2,
        explanationAr: "قدرة العمل تقلل نداءات عابرة للحدود.",
        explanationEn: "Business capability minimizes cross-boundary calls.",
      },
    ],
  },
  {
    slug: "event-driven-architecture",
    titleAr:
      "المعمارية المدفوعة بالأحداث (Event-Driven): نشر حقائق ورد فعل مستقل",
    titleEn:
      "Event-driven architecture: publishing facts and independent reaction",
    summaryAr:
      "حدث «طلب أُتم» تستجيب له وحدات بريد ومخزون وتحليلات دون معرفة الناشر بها: اقتران زمني منفصل وتوسع مستهلكين، بثمن تتبع تدفق واتساق لاحق وترتيب أحداث.",
    summaryEn:
      "An 'order completed' event answered by email, inventory, and analytics modules unknown to the publisher: temporal decoupling and consumer scaling, at the price of flow tracing, eventual consistency, and event ordering.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Event-driven_architecture",
    prerequisitesAr: [
      "الدرس السابق: الخدمات المصغرة (Microservices): استقلال فرق بثمن تشغيل موزع.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "حدث كحقيقة ماضية لا أمر.",
      "نشر واشتراك بفصل زمني.",
      "مستهلكون مستقلون يتوسعون.",
      "ترتيب وتكرار أحداث بوعي.",
      "تتبع تدفق أحداث منتشر.",
    ],
    objectivesEn: [
      "An event as a past fact, not a command.",
      "Publish-subscribe with temporal decoupling.",
      "Independent consumers scaling.",
      "Event ordering and duplication consciously.",
      "Tracing distributed event flow.",
    ],
    explanationAr: [
      "الحدث حقيقة وقعت: «طلب أُتم»، «دفع استُلم». الناشر يعلن ولا يأمر أحدًا؛ مستهلكون يقررون رد فعلهم استقلالًا. أمر يقول افعل، وحدث يقول حدث.",
      "فصل زمني: ناشر ومستهلك لا يعملان معًا بالضرورة؛ وسيط أحداث يخزن ويسلم عند عودة المستهلك. ذروة ناشر تمتصها طوابير بدل إسقاط مستهلك بطيء.",
      "الثمن: تدفق منتشر يصعب تتبعه بلا معرفات ارتباط، أحداث قد تتكرر فيلزم مستهلك عدم تكرار، وترتيب قد يختل فيلزم تصميم يتحمل أو مفاتيح ترتيب.",
      "حدث إشعار صغير يعيد المستهلك جلب التفاصيل، وحدث محمل بالبيانات يكفي ذاتيًا؛ الأول اتساق أحدث والثاني استقلال أكبر. اختيار بحجم وخصوصية واتساق.",
    ],
    explanationEn: [
      "An event is a fact that happened: 'order completed', 'payment received'. The publisher announces and commands nobody; consumers decide their reaction independently. A command says do; an event says happened.",
      "Temporal decoupling: publisher and consumer need not run together; an event broker stores and delivers when consumers return. Publisher peaks are absorbed by queues instead of crushing slow consumers.",
      "The price: distributed flow hard to trace without correlation IDs, events may duplicate requiring idempotent consumers, and ordering may break requiring tolerant design or ordering keys.",
      "A small notification event makes consumers fetch details; a data-carrying event is self-sufficient. The first fresher consistency, the second greater independence. Choose by size, privacy, and consistency.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) ناقل أحداث ناشر ومشترك. (2) يبدأ بلا معالجات مسجلة. (3) اشتراك مستهلك بحدث. (4) إضافة معالج لقائمة الحدث. (5) نشر حدث وقع فعلًا. (6) المرور على كل مستهلك مشترك. (7) تسليم بيانات الحدث لكل منهم. (8) سطر فارغ. (9) نصنع ناقل الأحداث. (10) بريد يشترك بحدث إتمام طلب. (11) تحليلات تشترك بنفس الحدث. (12) نشر حقيقة واحدة فيستجيب الجميع.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Publish-subscribe event bus. (2) Starts with no registered handlers. (3) Subscribe a consumer to an event. (4) Append handler to the event's list. (5) Publish an event that already happened. (6) Iterate every subscribed consumer. (7) Deliver event data to each. (8) Blank line. (9) Create the event bus. (10) Email subscribes to order completion. (11) Analytics subscribes to the same event. (12) Publish one fact; everyone reacts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class EventBus:\n    def __init__(self): self.handlers = {}\n    def subscribe(self, event, fn):\n        self.handlers.setdefault(event, []).append(fn)\n    def publish(self, event, data):\n        for fn in self.handlers.get(event, []):\n            fn(data)\n\nbus = EventBus()\nbus.subscribe('order_completed', lambda d: print('Email receipt', d))\nbus.subscribe('order_completed', lambda d: print('Analytics recorded', d))\nbus.publish('order_completed', 'order-42')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "Email receipt order-42\nAnalytics recorded order-42",
        },
      },
      {
        title: {
          ar: "مستهلك عدم تكرار لأحداث مكررة",
          en: "Idempotent consumer for duplicate events",
        },
        paragraphs: {
          ar: [
            "وسيط قد يسلم حدثًا مرتين عند إعادة محاولة؛ مستهلك يسجل معرفات أحداث معالجة ويتجاهل مكررًا. عدم التكرار عند المستهلك قانون أحداث لا استثناء.",
            "محاكاة حدث مكرر يعالج مرة واحدة بمعرفه الفريد.",
          ],
          en: [
            "A broker may deliver an event twice on retry; a consumer records processed event IDs and ignores duplicates. Consumer idempotency is event law, not an exception.",
            "A simulation of a duplicated event processed once by its unique ID.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "processed = set()\ndef handle(event_id, data):\n    if event_id in processed:\n        print('Duplicate ignored:', event_id)\n        return\n    processed.add(event_id)\n    print('Processed:', data)\n\nhandle('evt-1', 'order-42')\nhandle('evt-1', 'order-42')\nhandle('evt-2', 'order-43')",
          explanation: {
            ar: "حدث مكرر يُتجاهل وجديد يعالج.",
            en: "A duplicate event ignored; a new one processed.",
          },
          expectedOutput:
            "Processed: order-42\nDuplicate ignored: evt-1\nProcessed: order-43",
        },
        table: {
          title: {
            ar: "قرار: حدث أم نداء مباشر؟",
            en: "Decision: event or direct call?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مهتمون كثيرون مستقلون",
                "حدث منشور",
                "ناشر لا يعرف مستهلكيه",
              ],
              cellsEn: [
                "Many independent interested parties",
                "Published event",
                "Publisher knows no consumers",
              ],
            },
            {
              cellsAr: [
                "رد فوري حاسم للقرار",
                "نداء مباشر",
                "نتيجة قبل المتابعة",
              ],
              cellsEn: [
                "Immediate decisive reply",
                "Direct call",
                "Result before proceeding",
              ],
            },
            {
              cellsAr: [
                "ذروات غير متزامنة",
                "حدث بطابور",
                "امتصاص ذروة وفصل زمني",
              ],
              cellsEn: [
                "Asynchronous peaks",
                "Event with queue",
                "Peak absorption, temporal decoupling",
              ],
            },
            {
              cellsAr: ["اتساق فوري صارم", "معاملة مباشرة", "حدث لاحق لا يكفي"],
              cellsEn: [
                "Strict immediate consistency",
                "Direct transaction",
                "Later events do not suffice",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ترتيب أحداث بمفتاح كيان",
          en: "Event ordering by entity key",
        },
        paragraphs: {
          ar: [
            "أحداث طلب واحد يجب أن تصل بترتيبها: أُنشئ ثم دُفع ثم شُحن؛ شحن قبل دفع يفسد حالة. مفتاح تقسيم برقم الطلب يضمن ترتيب كيان واحد دون ترتيب عالمي مكلف.",
            "ترتيب عالمي لكل الأحداث عنق زجاجة؛ ترتيب لكل كيان غالبًا يكفي صحة العمل.",
          ],
          en: [
            "One order's events must arrive in order: created, paid, shipped; shipping before payment corrupts state. A partition key by order ID guarantees one entity's order without costly global ordering.",
            "Global ordering for all events is a bottleneck; per-entity ordering usually suffices for business correctness.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import defaultdict\n\nstreams = defaultdict(list)\nevents = [('order-1', 'created'), ('order-2', 'created'), ('order-1', 'paid'), ('order-1', 'shipped')]\nfor key, event in events:\n    streams[key].append(event)\nfor key, stream in streams.items():\n    print(key, stream)",
          explanation: {
            ar: "أحداث مجمعة بمفتاح كيان بترتيبها الصحيح.",
            en: "Events grouped by entity key in correct order.",
          },
          expectedOutput:
            "order-1 ['created', 'paid', 'shipped']\norder-2 ['created']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الحدث بصيغة الماضي",
            en: "Tip: name events in past tense",
          },
          body: {
            ar: "order_completed حقيقة، وcomplete_order أمر. التسمية الماضية تذكير دائم أن الناشر يعلن ولا يتحكم في مستهلكيه.",
            en: "order_completed is a fact; complete_order is a command. Past-tense naming permanently reminds that publishers announce and do not control consumers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أحداث أوامر متنكرة",
          en: "Mistake: events as disguised commands",
        },
        body: {
          ar: "حدث يأمر مستهلكًا محددًا اقتران مقنع. أعلن حقيقة ودع المستهلكين يقررون.",
          en: "An event commanding a specific consumer is masked coupling. Announce facts; let consumers decide.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مستهلك بلا عدم تكرار",
          en: "Mistake: consumer without idempotency",
        },
        body: {
          ar: "تسليم مكرر يخصم مخزونًا مرتين. معرف حدث وفحص معالجة.",
          en: "Duplicate delivery deducts stock twice. Event IDs and processed checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدفق بلا تتبع",
          en: "Mistake: flow without tracing",
        },
        body: {
          ar: "أحداث متسلسلة بلا معرف ارتباط مستحيلة التشخيص. معرف يرافق كل حدث.",
          en: "Chained events without correlation IDs are undiagnosable. An ID accompanies every event.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حدث تسجيل مستخدم",
          en: "Exercise: user-registered event",
        },
        prompt: {
          ar: "حدث user_registered يستجيب له بريد ترحيب وتحليلات مستقلان.",
          en: "A user_registered event answered by independent welcome email and analytics.",
        },
        requirements: {
          ar: ["ناشر لا يعرف المستهلكين.", "مستهلكان مستقلان."],
          en: ["Publisher knows no consumers.", "Two independent consumers."],
        },
        hint: {
          ar: "نفس شكل ناقل الدرس.",
          en: "Same lesson bus shape.",
        },
        solution: {
          language: "python",
          code: "class EventBus:\n    def __init__(self): self.handlers = {}\n    def subscribe(self, event, fn):\n        self.handlers.setdefault(event, []).append(fn)\n    def publish(self, event, data):\n        for fn in self.handlers.get(event, []):\n            fn(data)\n\nbus = EventBus()\nbus.subscribe('user_registered', lambda u: print('Welcome email', u))\nbus.subscribe('user_registered', lambda u: print('Analytics signup', u))\nbus.publish('user_registered', 'sara@example.com')",
          explanation: {
            ar: "تسجيل واحد واستجابتان مستقلتان.",
            en: "One registration; two independent responses.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مستهلك آمن من التكرار",
          en: "Exercise: duplication-safe consumer",
        },
        prompt: {
          ar: "مستهلك خصم مخزون بمعرف حدث يتجاهل تسليمًا مكررًا.",
          en: "A stock-deduction consumer with event ID ignoring duplicate delivery.",
        },
        requirements: {
          ar: ["معرفات معالجة مسجلة.", "خصم واحد فقط."],
          en: ["Processed IDs recorded.", "Exactly one deduction."],
        },
        hint: {
          ar: "نفس شكل مستهلك الدرس.",
          en: "Same lesson consumer shape.",
        },
        solution: {
          language: "python",
          code: "stock = {'book': 5}\nprocessed = set()\ndef handle(event_id, item):\n    if event_id in processed:\n        print('ignored duplicate')\n        return\n    processed.add(event_id)\n    stock[item] -= 1\n    print('stock', item, stock[item])\n\nhandle('evt-9', 'book')\nhandle('evt-9', 'book')",
          explanation: {
            ar: "مخزون ينقص مرة رغم تسليمين.",
            en: "Stock decreases once despite two deliveries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحدث حقيقة ماضية لا أمر.",
      "ناشر لا يعرف مستهلكيه ولا ينتظرهم.",
      "فصل زمني يمتص ذروات بطوابير.",
      "مستهلك عدم تكرار قانون أحداث.",
      "ترتيب لكل كيان يكفي غالبًا.",
    ],
    takeawaysEn: [
      "An event is a past fact, not a command.",
      "Publishers know no consumers and never wait.",
      "Temporal decoupling absorbs peaks with queues.",
      "Idempotent consumers are event law.",
      "Per-entity ordering usually suffices.",
    ],
    glossary: [
      {
        term: "Event-Driven",
        termAr: "مدفوع بالأحداث",
        definition: {
          ar: "نشر حقائق ورد فعل مستقل.",
          en: "Publishing facts with independent reaction.",
        },
      },
      {
        term: "Correlation ID",
        termAr: "معرف ارتباط",
        definition: {
          ar: "معرف يرافق تدفقًا لتتبعه.",
          en: "An ID accompanying a flow to trace it.",
        },
      },
      {
        term: "Temporal Decoupling",
        termAr: "فصل زمني",
        definition: {
          ar: "ناشر ومستهلك لا يعملان معًا بالضرورة.",
          en: "Publisher and consumer need not run together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "from collections import defaultdict\n\nstreams = defaultdict(list)\nevents = [('order-1', 'created'), ('order-2', 'created'), ('order-1', 'paid'), ('order-1', 'shipped')]\nfor key, event in events:\n    streams[key].append(event)\nfor key, stream in streams.items():\n    print(key, stream)",
    quiz: [
      {
        questionAr: "حدث اسمه send_email_now لمستهلك محدد. التشخيص؟",
        questionEn:
          "An event named send_email_now for a specific consumer. Diagnosis?",
        optionsAr: [
          "أمر متنكر يقترن الناشر بمستهلكه",
          "حدث مثالي",
          "فصل كامل",
          "لا مشكلة",
        ],
        optionsEn: [
          "A disguised command coupling publisher to consumer",
          "Ideal event",
          "Full decoupling",
          "No problem",
        ],
        answer: 0,
        explanationAr: "أعلن حقيقة ماضية ودع المستهلكين يقررون.",
        explanationEn: "Announce a past fact; let consumers decide.",
      },
      {
        questionAr: "حدث خصم مخزون سُلّم مرتين فخصم مرتين. النقص؟",
        questionEn:
          "A stock-deduction event delivered twice deducted twice. Missing piece?",
        optionsAr: [
          "وسيط أسرع",
          "مستهلك عدم تكرار بمعرف حدث",
          "مخزون أكبر",
          "حدث واحد فقط دائمًا",
        ],
        optionsEn: [
          "Faster broker",
          "Idempotent consumer with event ID",
          "Bigger stock",
          "Always exactly one event",
        ],
        answer: 1,
        explanationAr: "التسليم المكرر واقع؛ المستهلك يحمي نفسه.",
        explanationEn:
          "Duplicate delivery is reality; consumers protect themselves.",
      },
      {
        questionAr: "ذروة نشر ومستهلك بطيء ينهار بنداءات مباشرة. الحل؟",
        questionEn:
          "Publishing peak crushing a slow consumer via direct calls. Fix?",
        optionsAr: [
          "مستهلك أسرع فقط",
          "حذف أحداث",
          "أحداث بطابور تمتص الذروة زمنيًا",
          "نداءات أكثر",
        ],
        optionsEn: [
          "Faster consumer only",
          "Drop events",
          "Events with a queue absorbing the peak temporally",
          "More calls",
        ],
        answer: 2,
        explanationAr: "الفصل الزمني يحمي البطيء من ذروة الناشر.",
        explanationEn:
          "Temporal decoupling protects the slow from publisher peaks.",
      },
      {
        questionAr: "شحن وصل قبل دفع لنفس طلب. الحماية؟",
        questionEn:
          "Shipping arrived before payment for one order. Protection?",
        optionsAr: [
          "ترتيب عالمي لكل شيء",
          "تجاهل",
          "حذف الشحن",
          "ترتيب بمفتاح كيان الطلب",
        ],
        optionsEn: [
          "Global ordering for everything",
          "Ignore",
          "Delete shipping",
          "Ordering by order entity key",
        ],
        answer: 3,
        explanationAr: "ترتيب لكل كيان يكفي صحة العمل.",
        explanationEn: "Per-entity ordering suffices for business correctness.",
      },
    ],
  },
  {
    slug: "messaging-queues-pubsub",
    titleAr:
      "الرسائل والطوابير والنشر والاشتراك (Messaging, Queues & Pub/Sub): تواصل موثوق غير متزامن",
    titleEn:
      "Messaging, queues, and pub/sub: reliable asynchronous communication",
    summaryAr:
      "طابور مهام يوزع عملًا على عمال، ونشر واشتراك يبث لمهتمين، ورسائل ميتة تلتقط الفاشل: بنية رسائل موثوقة بضمانات تسليم صريحة وحدود ضغط خلفي.",
    summaryEn:
      "A task queue distributing work to workers, pub/sub broadcasting to the interested, and dead letters catching failures: reliable messaging infrastructure with explicit delivery guarantees and backpressure bounds.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Message_queue",
    prerequisitesAr: [
      "الدرس السابق: المعمارية المدفوعة بالأحداث (Event-Driven): نشر حقائق ورد فعل مستقل.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "طابور مهام مقابل نشر واشتراك.",
      "ضمانات تسليم: مرة على الأقل غالبًا.",
      "رسائل ميتة وإعادة محاولة بتراجع.",
      "ضغط خلفي وحدود طابور.",
      "ترتيب وتقسيم رسائل بوعي.",
    ],
    objectivesEn: [
      "Task queue versus pub/sub.",
      "Delivery guarantees: at-least-once usually.",
      "Dead letters and retry with backoff.",
      "Backpressure and queue bounds.",
      "Message ordering and partitioning consciously.",
    ],
    explanationAr: [
      "طابور مهام: رسالة يعالجها عامل واحد من مجموعة عمال متنافسين، لتوزيع عمل وتوسع معالجة. نشر واشتراك: رسالة تصل كل مشترك مهتم، لبث حقائق. خلطهما يضاعف عملًا أو يفوّت مهتمين.",
      "ضمان تسليم واقعي غالبًا مرة على الأقل (At-Least-Once): قد تتكرر رسالة ولا تضيع، فيلزم مستهلك عدم تكرار. مرة بالضبط عبر شبكة وهم مكلف؛ صمم للتكرار الآمن.",
      "رسالة فاشلة يعاد محاولتها بتراجع زمني متزايد ثم طابور رسائل ميتة (DLQ) للفحص البشري، لا إعادة لا نهائية تخنق الطابور ولا حذف صامت يضيع عملًا.",
      "ضغط خلفي (Backpressure): طابور بلا حد يخفي انهيار مستهلك حتى تنفجر الذاكرة. حدود ورفض واضح وقياس عمق طابور إنذار مبكر لاختناق.",
    ],
    explanationEn: [
      "Task queue: a message processed by one worker from a competing pool, distributing work and scaling processing. Pub/sub: a message reaching every interested subscriber, broadcasting facts. Confusing them duplicates work or misses the interested.",
      "The realistic delivery guarantee is usually at-least-once: messages may duplicate but never vanish, requiring idempotent consumers. Exactly-once across a network is an expensive illusion; design for safe duplication.",
      "A failing message retries with increasing backoff, then a dead-letter queue (DLQ) for human inspection—not infinite retry choking the queue, nor silent deletion losing work.",
      "Backpressure: an unbounded queue hides consumer collapse until memory explodes. Bounds, clear rejection, and queue-depth measurement are early bottleneck warnings.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نستورد طابورًا ذا طرفين deque. (2) سطر فارغ. (3) طابور مهام فارغ. (4) مهمة تصغير صورة تدخل الطابور. (5) مهمة ثانية تنتظر دورها. (6) مهمة بريد تنتظر أيضًا. (7) بينما توجد مهام منتظرة... (8) عامل يسحب أقدم مهمة أولًا. (9) يعالجها ويعلن إتمامها. (10) طابور فارغ بعد معالجة الكل.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Import the double-ended queue deque. (2) Blank line. (3) An empty task queue. (4) An image-resize task enters the queue. (5) A second task waits its turn. (6) An email task also waits. (7) While waiting tasks exist... (8) A worker pulls the oldest task first. (9) Processes it and announces completion. (10) Queue empty after processing all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from collections import deque\n\nqueue = deque()\nqueue.append('resize image 1')\nqueue.append('resize image 2')\nqueue.append('send email')\nwhile queue:\n    task = queue.popleft()\n    print('Worker processing:', task)\nprint('Queue empty')",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "Worker processing: resize image 1\nWorker processing: resize image 2\nWorker processing: send email\nQueue empty",
        },
      },
      {
        title: {
          ar: "عمال متنافسون يوزعون عملًا",
          en: "Competing workers distributing work",
        },
        paragraphs: {
          ar: [
            "مهام توزع على عمال بالتناوب فيتوسع العمل بإضافة عمال دون تغيير منتجين. كل مهمة لعامل واحد فقط، عكس بث النشر والاشتراك.",
            "عامل بطيء لا يعطل غيره إن وزع الطابور بذكاء وسحب العمال عند جاهزيتهم لا دفع أعمى إليهم.",
          ],
          en: [
            "Tasks distribute across workers in turn; work scales by adding workers without changing producers. Each task to exactly one worker, unlike pub/sub broadcast.",
            "A slow worker does not block others if the queue distributes wisely and workers pull when ready rather than being blindly pushed to.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "tasks = ['task-1', 'task-2', 'task-3', 'task-4', 'task-5']\nworkers = ['worker-A', 'worker-B']\nfor index, task in enumerate(tasks):\n    worker = workers[index % len(workers)]\n    print(worker, 'processes', task)",
          explanation: {
            ar: "خمس مهام على عاملين متنافسين بالتناوب.",
            en: "Five tasks across two competing workers in turn.",
          },
          expectedOutput:
            "worker-A processes task-1\nworker-B processes task-2\nworker-A processes task-3\nworker-B processes task-4\nworker-A processes task-5",
        },
        table: {
          title: {
            ar: "قرار: طابور أم نشر واشتراك؟",
            en: "Decision: queue or pub/sub?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عمل يعالجه واحد فقط",
                "طابور مهام",
                "عمال متنافسون يتوسعون",
              ],
              cellsEn: [
                "Work processed by exactly one",
                "Task queue",
                "Competing workers scale",
              ],
            },
            {
              cellsAr: ["حقيقة تهم كثيرين", "نشر واشتراك", "بث لكل مشترك"],
              cellsEn: [
                "Fact interesting many",
                "Pub/sub",
                "Broadcast to every subscriber",
              ],
            },
            {
              cellsAr: [
                "ذروة منتجين حادة",
                "طابور بحدود",
                "ضغط خلفي وقياس عمق",
              ],
              cellsEn: [
                "Sharp producer peak",
                "Bounded queue",
                "Backpressure and depth measurement",
              ],
            },
            {
              cellsAr: ["فشل متكرر لرسالة", "إعادة ثم DLQ", "فحص بشري لا خنق"],
              cellsEn: [
                "Repeated message failure",
                "Retry then DLQ",
                "Human inspection, no choking",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إعادة محاولة ورسائل ميتة",
          en: "Retry and dead letters",
        },
        paragraphs: {
          ar: [
            "مهمة تفشل يعاد محاولتها ثلاث مرات بتراجع ثم تنتقل لطابور ميت للفحص، وبقية المهام تستمر. رسالة سامة لا توقف النظام كله.",
            "طابور ميت بلا مراقبة مقبرة صامتة؛ تنبيه عند دخول رسالة وفحص دوري جزء من التصميم.",
          ],
          en: [
            "A failing task retries three times with backoff, then moves to a dead-letter queue for inspection while other tasks continue. A poison message never stops the whole system.",
            "An unmonitored dead-letter queue is a silent graveyard; alerting on entry and periodic inspection are part of the design.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def process(task, attempts=0):\n    if task == 'poison':\n        if attempts < 3:\n            print('Retry', attempts + 1, 'for', task)\n            return process(task, attempts + 1)\n        print('Dead letter:', task)\n        return 'dead'\n    print('Processed:', task)\n    return 'done'\n\nprocess('normal')\nprocess('poison')\nprocess('another')",
          explanation: {
            ar: "رسالة سامة تنتهي ميتة وبقية العمل يستمر.",
            en: "A poison message ends dead; remaining work continues.",
          },
          expectedOutput:
            "Processed: normal\nRetry 1 for poison\nRetry 2 for poison\nRetry 3 for poison\nDead letter: poison\nProcessed: another",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عمق الطابور إنذار مبكر",
            en: "Tip: queue depth is an early warning",
          },
          body: {
            ar: "راقب عمق الطابور وعمر أقدم رسالة؛ نموهما المستمر اختناق مستهلك قبل أن يشعر المستخدم. تنبيه على العمق قبل الانهيار.",
            en: "Monitor queue depth and oldest message age; steady growth is consumer bottleneck before users feel it. Alert on depth before collapse.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط طابور بنشر",
          en: "Mistake: confusing queue with pub/sub",
        },
        body: {
          ar: "عمل يعالج مرات أو حقيقة تفوت مهتمين. واحد أم الجميع؟ سؤال التصميم الأول.",
          en: "Work processed multiple times or facts missing the interested. One or everyone? First design question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وهم مرة بالضبط",
          en: "Mistake: exactly-once illusion",
        },
        body: {
          ar: "تسليم شبكي قد يتكرر؛ مستهلك عدم تكرار هو الحل الواقعي.",
          en: "Network delivery may duplicate; idempotent consumers are the realistic solution.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طابور بلا حد",
          en: "Mistake: unbounded queue",
        },
        body: {
          ar: "ذاكرة تنفجر تخفي انهيار مستهلك. حدود وضغط خلفي وقياس عمق.",
          en: "Exploding memory hides consumer collapse. Bounds, backpressure, depth measurement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طابور بريد",
          en: "Exercise: email queue",
        },
        prompt: {
          ar: "طابور رسائل بريد يعالجها عامل واحد بترتيب دخولها.",
          en: "An email queue processed by one worker in arrival order.",
        },
        requirements: {
          ar: ["أقدم أولًا FIFO.", "طباعة كل معالجة."],
          en: ["Oldest first, FIFO.", "Print each processing."],
        },
        hint: {
          ar: "نفس شكل deque الدرس.",
          en: "Same lesson deque shape.",
        },
        solution: {
          language: "python",
          code: "from collections import deque\n\nqueue = deque(['welcome', 'receipt', 'reminder'])\nwhile queue:\n    print('Sending', queue.popleft())",
          explanation: {
            ar: "ثلاث رسائل بترتيب دخولها تمامًا.",
            en: "Three messages in exact arrival order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حد طابور وضغط خلفي",
          en: "Exercise: queue bound and backpressure",
        },
        prompt: {
          ar: "طابور بحد ثلاث مهام يرفض رابعة برسالة ضغط خلفي واضحة.",
          en: "A queue bounded at three tasks rejecting a fourth with a clear backpressure message.",
        },
        requirements: {
          ar: ["حد صريح.", "رفض واضح لا صامت."],
          en: ["Explicit bound.", "Clear rejection, not silent."],
        },
        hint: {
          ar: "افحص الطول قبل الإضافة.",
          en: "Check length before adding.",
        },
        solution: {
          language: "python",
          code: "queue = []\ndef enqueue(task):\n    if len(queue) >= 3:\n        print('Backpressure: queue full, rejected', task)\n        return\n    queue.append(task)\n    print('Queued', task)\n\nfor task in ['a', 'b', 'c', 'd']:\n    enqueue(task)",
          explanation: {
            ar: "ثلاث مهام تقبل ورابعة ترفض بوضوح.",
            en: "Three tasks accepted; a fourth clearly rejected.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طابور لعامل واحد ونشر لكل مهتم.",
      "مرة على الأقل واقع؛ عدم تكرار حماية.",
      "إعادة بتراجع ثم رسائل ميتة مراقبة.",
      "حدود وضغط خلفي وقياس عمق.",
      "رسالة سامة لا توقف النظام.",
    ],
    takeawaysEn: [
      "Queue for one worker; pub/sub for every interested party.",
      "At-least-once is reality; idempotency protects.",
      "Retry with backoff, then monitored dead letters.",
      "Bounds, backpressure, and depth measurement.",
      "A poison message never stops the system.",
    ],
    glossary: [
      {
        term: "Message Queue",
        termAr: "طابور رسائل",
        definition: {
          ar: "مهام تنتظر عاملًا يعالجها.",
          en: "Tasks waiting for a worker to process.",
        },
      },
      {
        term: "Pub/Sub",
        termAr: "نشر واشتراك",
        definition: {
          ar: "بث رسالة لكل مشترك مهتم.",
          en: "Broadcasting a message to every interested subscriber.",
        },
      },
      {
        term: "Dead Letter Queue",
        termAr: "طابور رسائل ميتة",
        definition: {
          ar: "وجهة رسائل فاشلة للفحص البشري.",
          en: "Destination of failed messages for human inspection.",
        },
      },
      {
        term: "Backpressure",
        termAr: "ضغط خلفي",
        definition: {
          ar: "إبطاء منتجين عند امتلاء مستهلكين.",
          en: "Slowing producers when consumers are full.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "def process(task, attempts=0):\n    if task == 'poison':\n        if attempts < 3:\n            print('Retry', attempts + 1, 'for', task)\n            return process(task, attempts + 1)\n        print('Dead letter:', task)\n        return 'dead'\n    print('Processed:', task)\n    return 'done'\n\nprocess('normal')\nprocess('poison')\nprocess('another')",
    quiz: [
      {
        questionAr:
          "مهمة تصغير صورة يجب أن تعالج مرة واحدة بعمال كثيرين. النمط؟",
        questionEn:
          "An image-resize task must process once across many workers. Pattern?",
        optionsAr: [
          "نشر واشتراك",
          "طابور مهام بعمال متنافسين",
          "بث للكل",
          "نداء مباشر لكل عامل",
        ],
        optionsEn: [
          "Pub/sub",
          "Task queue with competing workers",
          "Broadcast to all",
          "Direct call to every worker",
        ],
        answer: 1,
        explanationAr: "واحد فقط يعالج؛ الطابور يوزع لا يبث.",
        explanationEn:
          "Exactly one processes; queues distribute, not broadcast.",
      },
      {
        questionAr: "حقيقة إتمام طلب تهم بريدًا ومخزونًا وتحليلات. النمط؟",
        questionEn:
          "Order completion fact interests email, inventory, analytics. Pattern?",
        optionsAr: [
          "طابور عامل واحد",
          "حذف الحدث",
          "نشر واشتراك لكل مهتم",
          "نداءات متسلسلة صلبة",
        ],
        optionsEn: [
          "One-worker queue",
          "Drop the event",
          "Pub/sub to every interested party",
          "Rigid sequential calls",
        ],
        answer: 2,
        explanationAr: "الجميع يستقبل الحقيقة استقلالًا.",
        explanationEn: "Everyone receives the fact independently.",
      },
      {
        questionAr: "رسالة سامة تفشل دائمًا وتخنق الطابور. الحل؟",
        questionEn: "A poison message always fails and chokes the queue. Fix?",
        optionsAr: [
          "إعادة لا نهائية",
          "حذف صامت",
          "إيقاف النظام",
          "إعادة محدودة بتراجع ثم DLQ مراقب",
        ],
        optionsEn: [
          "Infinite retry",
          "Silent deletion",
          "Stop the system",
          "Bounded retry with backoff, then monitored DLQ",
        ],
        answer: 3,
        explanationAr: "عزل الفاشل وفحصه بشريًا وبقية العمل يستمر.",
        explanationEn:
          "Isolate the failing, inspect humanly, remaining work continues.",
      },
      {
        questionAr: "عمق طابور ينمو باستمرار وعمر رسائل يزيد. الإشارة؟",
        questionEn: "Queue depth grows steadily and message age rises. Signal?",
        optionsAr: [
          "اختناق مستهلك يحتاج توسعًا أو إصلاحًا",
          "صحة ممتازة",
          "منتجون قليلون",
          "لا إجراء",
        ],
        optionsEn: [
          "Consumer bottleneck needing scaling or fixing",
          "Excellent health",
          "Too few producers",
          "No action",
        ],
        answer: 0,
        explanationAr: "العمق إنذار مبكر قبل شعور المستخدم.",
        explanationEn: "Depth is early warning before users feel it.",
      },
    ],
  },
  {
    slug: "api-design-integration",
    titleAr:
      "تصميم واجهات API والتكامل (API Design & Integration): عقود بين أنظمة",
    titleEn: "API design and integration: contracts between systems",
    summaryAr:
      "REST وGraphQL وgRPC وأحداث: واجهة API عقد طويل العمر مع مستهلكين لا تتحكم بهم. تتعلم اختيار أسلوب تكامل وتصميم عقد قابل للتطور وإصدارات لا تكسر عملاء.",
    summaryEn:
      "REST, GraphQL, gRPC, and events: an API is a long-lived contract with consumers you do not control. You learn choosing an integration style and designing evolvable contracts and versions that never break clients.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/API",
    prerequisitesAr: [
      "الدرس السابق: الرسائل والطوابير والنشر والاشتراك (Messaging, Queues & Pub/Sub): تواصل موثوق غير متزامن.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "اختيار REST أو GraphQL أو gRPC بمعايير.",
      "عقد API قابل للتطور بلا كسر.",
      "إصدارات وتوافق خلفي بوعي.",
      "أخطاء ومهلات وإعادة آمنة.",
      "بوابة API وحدود معدل.",
    ],
    objectivesEn: [
      "Choose REST, GraphQL, or gRPC by criteria.",
      "An evolvable API contract without breaking.",
      "Versioning and backward compatibility consciously.",
      "Errors, timeouts, and safe retries.",
      "API gateway and rate limits.",
    ],
    explanationAr: [
      "API عقد: مستهلكون يبنون على شكلك وسلوكك، فتغيير كاسر يكسرهم بلا إذنك. صمم للتطور: إضافة حقول اختيارية آمنة، حذف أو إعادة تسمية كسر يستلزم إصدارًا جديدًا.",
      "REST موارد وHTTP بسيط واسع الانتشار، GraphQL استعلام عميل يطلب حقوله بالضبط لواجهات متنوعة، gRPC عقود صارمة وأداء عالٍ بين خدمات داخلية. أسلوب بحاجة مستهلك لا موضة.",
      "تكامل موثوق: مهلات على كل نداء، إعادة بمفاتيح عدم تكرار للكتابة، أخطاء بصيغة ثابتة ورموز مفهومة، وحدود معدل تحمي الخادم من عميل جامح.",
      "بوابة API مدخل موحد: مصادقة وحد معدل وتوجيه ومراقبة عند الحافة، وخدمات داخلية محمية خلفها. عقد خارجي مستقر وداخل يتطور بحرية.",
    ],
    explanationEn: [
      "An API is a contract: consumers build on your shape and behavior, so a breaking change breaks them without your permission. Design for evolution: adding optional fields is safe; removing or renaming breaks and requires a new version.",
      "REST is resources and HTTP, simple and widespread; GraphQL lets clients query exactly their fields for diverse UIs; gRPC is strict contracts and high performance between internal services. Style by consumer need, not fashion.",
      "Reliable integration: timeouts on every call, retries with idempotency keys for writes, errors in a fixed format with understandable codes, and rate limits protecting the server from a wild client.",
      "An API gateway is a unified entrance: authentication, rate limiting, routing, and monitoring at the edge, internal services protected behind it. Stable external contract, freely evolving interior.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) نقطة نهاية جلب مستخدم. (2) بيانات مستخدمين محاكاة. (3) بحث برقم المستخدم. (4) إن لم يوجد المستخدم... (5) رد 404 بخطأ ثابت الصيغة. (6) وإلا رد نجاح 200 ببياناته. (7) سطر فارغ. (8) طلب مستخدم موجود ينجح. (9) طلب غائب يرد خطأ واضحًا.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Get-user endpoint. (2) Simulated user data. (3) Look up by user ID. (4) If the user does not exist... (5) 404 reply with fixed-format error. (6) Otherwise 200 success with data. (7) Blank line. (8) Existing user request succeeds. (9) Missing request replies with clear error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def get_user(user_id):\n    users = {1: {'id': 1, 'name': 'Sara', 'email': 'sara@example.com'}}\n    user = users.get(user_id)\n    if user is None:\n        return 404, {'error': 'user_not_found'}\n    return 200, user\n\nprint(get_user(1))\nprint(get_user(99))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "(200, {'id': 1, 'name': 'Sara', 'email': 'sara@example.com'})\n(404, {'error': 'user_not_found'})",
        },
      },
      {
        title: {
          ar: "تطور عقد بلا كسر مستهلكين",
          en: "Evolving a contract without breaking consumers",
        },
        paragraphs: {
          ar: [
            "إضافة حقل اختياري جديد لا تكسر عميلًا يتجاهل المجهول، وحذف حقل أو تغيير معناه كسر صامت. قاعدة توافق: أضف ولا تحذف ولا تعيد تفسير.",
            "محاكاة عميل قديم يقرأ عقدًا جديدًا بحقل إضافي ويعمل، وعميل ينكسر بحذف حقل يعتمد عليه.",
          ],
          en: [
            "Adding a new optional field breaks no client ignoring the unknown; removing a field or changing its meaning is a silent break. Compatibility rule: add, never remove, never reinterpret.",
            "Simulating an old client reading a new contract with an extra field and working, and a client breaking when a depended field is removed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "old_response = {'id': 1, 'name': 'Sara'}\nnew_response = {'id': 1, 'name': 'Sara', 'avatar_url': 'https://example.com/a.png'}\n\ndef old_client(response):\n    return response['name']\n\nprint('old client on new contract:', old_client(new_response))\nbroken = {'id': 1, 'full_name': 'Sara'}\ntry:\n    print(old_client(broken))\nexcept KeyError as error:\n    print('broken by removed field:', error)",
          explanation: {
            ar: "إضافة آمنة وحذف كاسر لعميل قديم.",
            en: "Safe addition; removal breaking an old client.",
          },
          expectedOutput:
            "old client on new contract: Sara\nbroken by removed field: 'name'",
        },
        table: {
          title: {
            ar: "قرار: أسلوب تكامل؟",
            en: "Decision: integration style?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["موارد عامة بسيطة", "REST", "HTTP واسع وبسيط"],
              cellsEn: [
                "Simple public resources",
                "REST",
                "Widespread simple HTTP",
              ],
            },
            {
              cellsAr: [
                "واجهات متنوعة الحقول",
                "GraphQL",
                "عميل يطلب حقوله بالضبط",
              ],
              cellsEn: [
                "Diverse-field UIs",
                "GraphQL",
                "Clients query exactly their fields",
              ],
            },
            {
              cellsAr: ["خدمات داخلية أداء عالٍ", "gRPC", "عقود صارمة سريعة"],
              cellsEn: [
                "High-performance internal services",
                "gRPC",
                "Strict fast contracts",
              ],
            },
            {
              cellsAr: ["حقائق تهم كثيرين لاحقًا", "أحداث", "فصل زمني وبث"],
              cellsEn: [
                "Facts interesting many later",
                "Events",
                "Temporal decoupling and broadcast",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حد معدل يحمي الخادم",
          en: "Rate limiting protecting the server",
        },
        paragraphs: {
          ar: [
            "عميل يرسل بلا حد يستهلك الخادم ويحرم غيره؛ حد معدل لكل عميل برد 429 واضح ومهلة إعادة. حماية عدالة واستقرار معًا.",
            "حدود معدل بلا رسالة واضحة تحير عملاء شرعيين؛ أخبرهم بالحد ومتى يعيدون.",
          ],
          en: [
            "A client sending without limit consumes the server and starves others; a per-client rate limit with a clear 429 reply and retry delay. Fairness and stability protection together.",
            "Rate limits without a clear message confuse legitimate clients; tell them the limit and when to retry.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class RateLimiter:\n    def __init__(self, limit):\n        self.limit, self.counts = limit, {}\n    def allow(self, client):\n        count = self.counts.get(client, 0)\n        if count >= self.limit:\n            return False\n        self.counts[client] = count + 1\n        return True\n\nlimiter = RateLimiter(3)\nfor attempt in range(5):\n    print('request', attempt + 1, 'allowed' if limiter.allow('client-a') else '429 rate limited')",
          explanation: {
            ar: "ثلاثة طلبات تمر ورابع يحد بوضوح.",
            en: "Three requests pass; the fourth is clearly limited.",
          },
          expectedOutput:
            "request 1 allowed\nrequest 2 allowed\nrequest 3 allowed\nrequest 4 429 rate limited\nrequest 5 429 rate limited",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عقدك وعد طويل العمر",
            en: "Tip: your contract is a long-lived promise",
          },
          body: {
            ar: "كل حقل تنشره التزام صيانة؛ انشر أقل ما يكفي، وأضف اختياريًا، وأهمل تدريجيًا بإعلان ومهلة قبل حذف أي شيء.",
            en: "Every field you publish is a maintenance commitment; publish the minimum sufficient, add optionally, and deprecate gradually with announcement and grace before removing anything.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف حقل بلا إصدار",
          en: "Mistake: removing a field without versioning",
        },
        body: {
          ar: "عملاء ينكسرون بصمت في الإنتاج. إضافة آمنة وحذف بإصدار ومهلة.",
          en: "Clients break silently in production. Safe addition; removal by version and grace.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أخطاء بصيغ عشوائية",
          en: "Mistake: random-format errors",
        },
        body: {
          ar: "كل نقطة نهاية خطأ بشكل مختلف يرهق مستهلكين. صيغة خطأ ثابتة ورموز واضحة.",
          en: "Each endpoint erroring differently exhausts consumers. Fixed error format, clear codes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نداء بلا مهلة",
          en: "Mistake: calls without timeout",
        },
        body: {
          ar: "خادم بطيء يعلق عملاء للأبد ويستنزف خيوطًا. مهلة على كل نداء خارجي.",
          en: "A slow server hangs clients forever and drains threads. Timeouts on every external call.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نقطة نهاية منتج",
          en: "Exercise: product endpoint",
        },
        prompt: {
          ar: "نقطة نهاية منتج ترد 200 ببياناته أو 404 بخطأ ثابت الصيغة.",
          en: "A product endpoint replying 200 with data or 404 with fixed-format error.",
        },
        requirements: {
          ar: ["صيغة خطأ ثابتة.", "حالتا نجاح وغياب."],
          en: ["Fixed error format.", "Success and missing cases."],
        },
        hint: {
          ar: "نفس شكل get_user الدرس.",
          en: "Same lesson get_user shape.",
        },
        solution: {
          language: "python",
          code: "def get_product(product_id):\n    products = {7: {'id': 7, 'name': 'book', 'price': 100}}\n    product = products.get(product_id)\n    if product is None:\n        return 404, {'error': 'product_not_found'}\n    return 200, product\n\nprint(get_product(7))\nprint(get_product(8))",
          explanation: {
            ar: "منتج موجود ينجح وغائب يرد خطأ واضحًا.",
            en: "Existing product succeeds; missing replies clear error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توافق عقد",
          en: "Exercise: contract compatibility",
        },
        prompt: {
          ar: "عميل قديم يقرأ ردًا جديدًا بحقل إضافي ويعمل دون تعديل.",
          en: "An old client reading a new response with an extra field, working unmodified.",
        },
        requirements: {
          ar: ["حقل إضافي اختياري.", "عميل يتجاهل المجهول."],
          en: ["Optional extra field.", "Client ignores the unknown."],
        },
        hint: {
          ar: "اقرأ الحقول المعروفة فقط.",
          en: "Read only known fields.",
        },
        solution: {
          language: "python",
          code: "response = {'id': 5, 'title': 'Lesson', 'views': 1200, 'likes': 40}\ndef old_client(data):\n    return data['title'] + ' views=' + str(data['views'])\n\nprint(old_client(response))",
          explanation: {
            ar: "حقل إعجاب جديد لا يكسر عميلًا قديمًا.",
            en: "A new likes field breaking no old client.",
          },
        },
      },
    ],
    takeawaysAr: [
      "API عقد طويل العمر مع مستهلكين.",
      "أضف اختياريًا ولا تحذف ولا تعيد تفسير.",
      "أسلوب تكامل بحاجة مستهلك لا موضة.",
      "مهلات وعدم تكرار وأخطاء ثابتة.",
      "بوابة وحد معدل عند الحافة.",
    ],
    takeawaysEn: [
      "An API is a long-lived contract with consumers.",
      "Add optionally; never remove or reinterpret.",
      "Integration style by consumer need, not fashion.",
      "Timeouts, idempotency, fixed errors.",
      "Gateway and rate limits at the edge.",
    ],
    glossary: [
      {
        term: "API Contract",
        termAr: "عقد API",
        definition: {
          ar: "شكل وسلوك يبني عليه مستهلكون.",
          en: "Shape and behavior consumers build on.",
        },
      },
      {
        term: "Backward Compatibility",
        termAr: "توافق خلفي",
        definition: {
          ar: "عقد جديد لا يكسر عملاء قدامى.",
          en: "A new contract not breaking old clients.",
        },
      },
      {
        term: "Rate Limit",
        termAr: "حد معدل",
        definition: {
          ar: "سقف طلبات لكل عميل حماية وعدالة.",
          en: "A per-client request cap for protection and fairness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class RateLimiter:\n    def __init__(self, limit):\n        self.limit, self.counts = limit, {}\n    def allow(self, client):\n        count = self.counts.get(client, 0)\n        if count >= self.limit:\n            return False\n        self.counts[client] = count + 1\n        return True\n\nlimiter = RateLimiter(3)\nfor attempt in range(5):\n    print('request', attempt + 1, 'allowed' if limiter.allow('client-a') else '429 rate limited')",
    quiz: [
      {
        questionAr: "حذف حقل يعتمد عليه عملاء بلا إصدار جديد. الحكم؟",
        questionEn:
          "Removing a field clients depend on, no new version. Verdict?",
        optionsAr: [
          "تطور طبيعي",
          "تنظيف صحي",
          "كسر عقد صامت في الإنتاج",
          "لا أثر",
        ],
        optionsEn: [
          "Natural evolution",
          "Healthy cleanup",
          "Silent contract break in production",
          "No effect",
        ],
        answer: 2,
        explanationAr: "أضف آمنًا واحذف بإصدار ومهلة إهمال.",
        explanationEn: "Add safely; remove by version and deprecation grace.",
      },
      {
        questionAr: "واجهات جوال وويب بحقول مختلفة جدًا لنفس بيانات. أسلوب؟",
        questionEn:
          "Mobile and web UIs with very different fields for same data. Style?",
        optionsAr: [
          "REST بنقاط لكل شاشة",
          "gRPC للعموم",
          "أحداث فقط",
          "GraphQL يطلب كل عميل حقوله",
        ],
        optionsEn: [
          "REST endpoints per screen",
          "gRPC for public",
          "Events only",
          "GraphQL: each client queries its fields",
        ],
        answer: 3,
        explanationAr: "استعلام دقيق يمنع جلبًا زائدًا وناقصًا.",
        explanationEn: "Precise querying prevents over- and under-fetching.",
      },
      {
        questionAr: "نداء خارجي بلا مهلة وخادم بطيء. الخطر؟",
        questionEn: "External call without timeout, slow server. Danger?",
        optionsAr: [
          "تعليق عملاء واستنزاف موارد",
          "لا خطر",
          "أداء أفضل",
          "أمن أعلى",
        ],
        optionsEn: [
          "Hung clients and drained resources",
          "No danger",
          "Better performance",
          "Higher security",
        ],
        answer: 0,
        explanationAr: "مهلة على كل نداء خارجي قانون تكامل.",
        explanationEn: "Timeouts on every external call are integration law.",
      },
      {
        questionAr: "عميل جامح يستهلك الخادم ويحرم غيره. الحماية؟",
        questionEn:
          "A wild client consuming the server, starving others. Protection?",
        optionsAr: [
          "خادم أكبر فقط",
          "حد معدل لكل عميل برد واضح",
          "حظر الجميع",
          "تجاهل",
        ],
        optionsEn: [
          "Bigger server only",
          "Per-client rate limit with clear reply",
          "Block everyone",
          "Ignore",
        ],
        answer: 1,
        explanationAr: "عدالة واستقرار بحد معلن ومهلة إعادة.",
        explanationEn:
          "Fairness and stability via declared limit and retry delay.",
      },
    ],
  },
  {
    slug: "data-architecture-cqrs-event-sourcing",
    titleAr:
      "معمارية البيانات (Data Architecture): SQL وNoSQL وCQRS ومصدر الأحداث",
    titleEn: "Data architecture: SQL, NoSQL, CQRS, and event sourcing",
    summaryAr:
      "بيانات علائقية بمعاملات، ومستندات مرنة، وفصل كتابة عن قراءة، وسجل أحداث يعيد بناء الحالة: اختيار مخزن بحسب شكل وصول واتساق، لا بحسب شهرة تقنية.",
    summaryEn:
      "Relational data with transactions, flexible documents, separating writes from reads, and an event log rebuilding state: choosing a store by access shape and consistency, not technology fame.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Command%E2%80%93query_separation",
    prerequisitesAr: [
      "الدرس السابق: تصميم واجهات API والتكامل (API Design & Integration): عقود بين أنظمة.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "اختيار SQL أو NoSQL بشكل وصول.",
      "فصل أوامر كتابة عن استعلامات قراءة CQRS.",
      "مصدر أحداث يعيد بناء حالة.",
      "اتساق قوي مقابل لاحق بوعي.",
      "نماذج قراءة مهيأة لاستعلاماتها.",
    ],
    objectivesEn: [
      "Choose SQL or NoSQL by access shape.",
      "Separate write commands from read queries, CQRS.",
      "Event sourcing rebuilding state.",
      "Strong versus eventual consistency consciously.",
      "Read models shaped for their queries.",
    ],
    explanationAr: [
      "SQL علاقات ومعاملات ACID واستعلامات مرنة لبيانات مترابطة مالية وتشغيلية؛ NoSQL مستندات أو مفاتيح لتوسع أفقي وشكل وصول معروف ومرونة مخطط. شكل الوصول والاتساق يقرران لا الموضة.",
      "CQRS يفصل نموذج كتابة يحمي قواعد عن نموذج قراءة مهيأ لعرض سريع: كتابة معقدة قليلة وقراءات كثيرة متنوعة الأشكال تستفيد، وثمن مزامنة نموذجين واتساق لاحق بينهما.",
      "مصدر الأحداث (Event Sourcing) يخزن أحداثًا وقعت بدل حالة حالية فقط؛ الحالة تعاد بتشغيل الأحداث، وتاريخ كامل للتدقيق والتحليل. ثمن تعقيد إعادة تشغيل وتطور مخطط أحداث.",
      "اتساق قوي فوري لمال ومخزون حاسم، ولاحق مقبول لإعجاب وعدادات تقريبية. سؤال العمل عن تحمل تأخير الانعكاس يسبق اختيار التقنية.",
    ],
    explanationEn: [
      "SQL offers relations, ACID transactions, and flexible queries for interconnected financial and operational data; NoSQL offers documents or keys for horizontal scale, known access shapes, and schema flexibility. Access shape and consistency decide, not fashion.",
      "CQRS separates a write model protecting rules from a read model shaped for fast display: complex rare writes and many varied reads benefit, at the price of synchronizing two models with eventual consistency between them.",
      "Event sourcing stores events that happened instead of only current state; state rebuilds by replaying events, with full history for audit and analysis. Price: replay complexity and event-schema evolution.",
      "Strong immediate consistency for money and critical stock; eventual acceptable for likes and approximate counters. The business question about tolerating reflection delay precedes technology choice.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) سجل أحداث حساب بترتيب وقوعها. (2) إيداع ألف أول حدث. (3) سحب مئتين ثاني حدث. (4) إيداع خمسين ثالث حدث. (5) إغلاق سجل الأحداث. (6) رصيد يبدأ صفرًا قبل التشغيل. (7) إعادة تشغيل كل حدث بالترتيب. (8) إن كان الحدث إيداعًا... (9) نزيد الرصيد بمبلغه. (10) وإلا فهو سحب. (11) ننقص الرصيد بمبلغه. (12) رصيد نهائي معاد بناؤه من الأحداث.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Account event log in occurrence order. (2) Deposit of a thousand, first event. (3) Withdrawal of two hundred, second. (4) Deposit of fifty, third. (5) Close the event log. (6) Balance starts at zero before replay. (7) Replay every event in order. (8) If the event is a deposit... (9) Increase balance by its amount. (10) Otherwise it is a withdrawal. (11) Decrease balance by its amount. (12) Final balance rebuilt from events.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "account_events = [\n    ('deposited', 1000),\n    ('withdrawn', 200),\n    ('deposited', 50),\n]\nbalance = 0\nfor event, amount in account_events:\n    if event == 'deposited':\n        balance += amount\n    else:\n        balance -= amount\nprint('balance from events:', balance)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput: "balance from events: 850",
        },
      },
      {
        title: {
          ar: "CQRS: كتابة تحمي وقراءة تعرض",
          en: "CQRS: writes protect, reads display",
        },
        paragraphs: {
          ar: [
            "أمر وضع طلب يتحقق ويخزن، ونموذج قراءة مهيأ يعرض قائمة طلبات بأسماء عملاء ومجاميع جاهزة بلا ربط معقد عند كل عرض. كل نموذج بشكل مهمته.",
            "مزامنة نموذج القراءة بحدث بعد كتابة تعني اتساقًا لاحقًا قصيرًا يجب أن يقبله العمل والواجهة.",
          ],
          en: [
            "A place-order command validates and stores; a shaped read model displays order lists with customer names and ready totals without complex joins per display. Each model shaped for its task.",
            "Synchronizing the read model by event after writing means short eventual consistency the business and UI must accept.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "write_store = []\nread_model = []\n\ndef place_order(customer, total):\n    order = {'customer': customer, 'total': total}\n    write_store.append(order)\n    read_model.append(f\"{customer}: {total} EGP\")\n\nplace_order('Sara', 250)\nplace_order('Omar', 90)\nprint('read model:')\nfor row in read_model:\n    print(row)",
          explanation: {
            ar: "كتابة تحمي وقراءة مهيأة للعرض الفوري.",
            en: "Writes protect; reads shaped for instant display.",
          },
          expectedOutput: "read model:\nSara: 250 EGP\nOmar: 90 EGP",
        },
        table: {
          title: {
            ar: "قرار: مخزن ونموذج بيانات؟",
            en: "Decision: store and data model?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["علاقات ومعاملات مالية", "SQL", "ACID وربط مرن"],
              cellsEn: [
                "Relations and financial transactions",
                "SQL",
                "ACID and flexible joins",
              ],
            },
            {
              cellsAr: [
                "مستندات مرنة وتوسع أفقي",
                "NoSQL مستندات",
                "شكل وصول معروف",
              ],
              cellsEn: [
                "Flexible documents, horizontal scale",
                "NoSQL documents",
                "Known access shape",
              ],
            },
            {
              cellsAr: [
                "قراءات كثيرة متنوعة وكتابة معقدة",
                "CQRS",
                "نموذجان بشكل مهمتهما",
              ],
              cellsEn: [
                "Many varied reads, complex writes",
                "CQRS",
                "Two models shaped for their tasks",
              ],
            },
            {
              cellsAr: [
                "تاريخ وتدقيق كامل حاسم",
                "مصدر أحداث",
                "حالة تعاد من سجل",
              ],
              cellsEn: [
                "Critical full history and audit",
                "Event sourcing",
                "State rebuilt from log",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختيار مخزن بشكل وصول",
          en: "Choosing a store by access shape",
        },
        paragraphs: {
          ar: [
            "استعلامات علائقية مرنة وتقارير مترابطة تميل SQL، وبحث بمفتاح معروف وتوسع أفقي ضخم يميل NoSQL. محاكاة قرار بمعايير وصول واتساق لا أسماء منتجات.",
            "نظام واحد قد يجمع مخزنين لأجزاء مختلفة: مال SQL وكتالوج مستندات وعدادات مفاتيح، كل بشكل وصوله.",
          ],
          en: [
            "Flexible relational queries and interconnected reports lean SQL; known-key lookup and huge horizontal scale lean NoSQL. A decision simulation by access and consistency criteria, not product names.",
            "One system may combine stores for different parts: money in SQL, catalog in documents, counters in keys—each by its access shape.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "needs = [\n    ('payments', 'transactions + relations', 'SQL'),\n    ('catalog', 'flexible documents', 'NoSQL documents'),\n    ('sessions', 'key lookup + expiry', 'key-value'),\n    ('search', 'full-text relevance', 'search engine'),\n]\nfor part, access, store in needs:\n    print(part, '|', access, '->', store)",
          explanation: {
            ar: "أجزاء نظام بمخازن مختلفة بشكل وصول كل منها.",
            en: "System parts with different stores by each access shape.",
          },
          expectedOutput:
            "payments | transactions + relations -> SQL\ncatalog | flexible documents -> NoSQL documents\nsessions | key lookup + expiry -> key-value\nsearch | full-text relevance -> search engine",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن تحمل تأخير الانعكاس",
            en: "Tip: ask about tolerating reflection delay",
          },
          body: {
            ar: "قبل CQRS أو اتساق لاحق اسأل العمل: ثواني تأخير انعكاس مقبولة هنا؟ إجابة لا تعني اتساقًا قويًا وحدودًا مختلفة مهما أعجبتك التقنية.",
            en: "Before CQRS or eventual consistency ask the business: are seconds of reflection delay acceptable here? A no means strong consistency and different boundaries, however much you like the technology.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: NoSQL لكل شيء",
          en: "Mistake: NoSQL for everything",
        },
        body: {
          ar: "علاقات مالية في مستندات تعيد بناء معاملات يدويًا بألم. شكل وصول يقرر.",
          en: "Financial relations in documents rebuild transactions manually, painfully. Access shape decides.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CQRS لنظام بسيط",
          en: "Mistake: CQRS for a simple system",
        },
        body: {
          ar: "نموذجان ومزامنة بلا قراءات متنوعة تعقيد مجاني. حجم واختلاف شكل يبرران.",
          en: "Two models and synchronization without varied reads are free complexity. Volume and shape difference justify.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أحداث بلا تطور مخطط",
          en: "Mistake: events without schema evolution",
        },
        body: {
          ar: "حدث قديم بشكل جديد يكسر إعادة تشغيل. إصدارات أحداث وتحويل عند القراءة.",
          en: "Old events in new shape break replay. Event versions and upcasting on read.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعادة بناء رصيد",
          en: "Exercise: rebuild a balance",
        },
        prompt: {
          ar: "أحداث إيداع وسحب تعيد بناء رصيد وتطبع تاريخًا كاملًا.",
          en: "Deposit and withdrawal events rebuilding a balance and printing full history.",
        },
        requirements: {
          ar: ["تشغيل أحداث بالترتيب.", "رصيد نهائي صحيح."],
          en: ["Replay events in order.", "Correct final balance."],
        },
        hint: {
          ar: "نفس شكل أحداث الدرس.",
          en: "Same lesson events shape.",
        },
        solution: {
          language: "python",
          code: "events = [('deposited', 500), ('withdrawn', 120), ('deposited', 30)]\nbalance = 0\nfor event, amount in events:\n    balance += amount if event == 'deposited' else -amount\n    print(event, amount, 'balance', balance)\nprint('final:', balance)",
          explanation: {
            ar: "رصيد وتاريخ معاد بناؤهما من أحداث.",
            en: "Balance and history rebuilt from events.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نموذج قراءة مهيأ",
          en: "Exercise: shaped read model",
        },
        prompt: {
          ar: "كتابة منتجات ونموذج قراءة يعرض أسماء بأسعار منسقة جاهزة.",
          en: "Product writes and a read model displaying names with ready formatted prices.",
        },
        requirements: {
          ar: ["نموذجان منفصلان.", "عرض بلا حساب."],
          en: ["Two separated models.", "Display without calculation."],
        },
        hint: {
          ar: "نفس شكل CQRS الدرس.",
          en: "Same lesson CQRS shape.",
        },
        solution: {
          language: "python",
          code: "write_store = []\nread_model = []\ndef add_product(name, price):\n    write_store.append({'name': name, 'price': price})\n    read_model.append(f'{name} - {price} EGP')\n\nadd_product('book', 100)\nadd_product('pen', 10)\nfor row in read_model:\n    print(row)",
          explanation: {
            ar: "قراءة مهيأة تعرض فورًا بلا حساب.",
            en: "A shaped read model displaying instantly, no calculation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مخزن بشكل وصول واتساق لا موضة.",
      "CQRS كتابة تحمي وقراءة تعرض.",
      "مصدر أحداث تاريخ كامل يعيد حالة.",
      "اتساق قوي لمال ولاحق لعدادات.",
      "نظام قد يجمع مخازن بأجزائه.",
    ],
    takeawaysEn: [
      "Store by access shape and consistency, not fashion.",
      "CQRS: writes protect, reads display.",
      "Event sourcing: full history rebuilding state.",
      "Strong consistency for money, eventual for counters.",
      "One system may combine stores per part.",
    ],
    glossary: [
      {
        term: "CQRS",
        termAr: "فصل أوامر واستعلامات",
        definition: {
          ar: "نموذج كتابة وآخر قراءة منفصلان.",
          en: "Separate write and read models.",
        },
      },
      {
        term: "Event Sourcing",
        termAr: "مصدر الأحداث",
        definition: {
          ar: "تخزين أحداث وإعادة بناء حالة منها.",
          en: "Storing events and rebuilding state from them.",
        },
      },
      {
        term: "ACID",
        termAr: "خصائص معاملات",
        definition: {
          ar: "ذرية واتساق وعزل ودوام معاملات.",
          en: "Atomicity, consistency, isolation, durability of transactions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "needs = [\n    ('payments', 'transactions + relations', 'SQL'),\n    ('catalog', 'flexible documents', 'NoSQL documents'),\n    ('sessions', 'key lookup + expiry', 'key-value'),\n    ('search', 'full-text relevance', 'search engine'),\n]\nfor part, access, store in needs:\n    print(part, '|', access, '->', store)",
    quiz: [
      {
        questionAr: "مدفوعات مترابطة بمعاملات صارمة. مخزن؟",
        questionEn: "Interconnected payments with strict transactions. Store?",
        optionsAr: [
          "مستندات مرنة فقط",
          "مفاتيح فقط",
          "ملفات نصية",
          "SQL بمعاملات ACID",
        ],
        optionsEn: [
          "Flexible documents only",
          "Keys only",
          "Text files",
          "SQL with ACID transactions",
        ],
        answer: 3,
        explanationAr: "علاقات واتساق قوي موطن SQL.",
        explanationEn: "Relations and strong consistency are SQL's home.",
      },
      {
        questionAr: "قراءات عرض متنوعة كثيرة وكتابة قواعد معقدة. النمط؟",
        questionEn: "Many varied display reads, complex rule writes. Pattern?",
        optionsAr: [
          "CQRS بنموذجي كتابة وقراءة",
          "نموذج واحد لكل شيء",
          "حذف قراءات",
          "كاش فقط",
        ],
        optionsEn: [
          "CQRS with write and read models",
          "One model for everything",
          "Remove reads",
          "Cache only",
        ],
        answer: 0,
        explanationAr: "كل نموذج بشكل مهمته ومزامنة لاحقة مقبولة.",
        explanationEn:
          "Each model shaped for its task, acceptable eventual sync.",
      },
      {
        questionAr: "تدقيق مالي يحتاج تاريخ كل تغير. النمط؟",
        questionEn: "Financial audit needing every change's history. Pattern?",
        optionsAr: [
          "حالة حالية فقط",
          "مصدر أحداث بسجل كامل",
          "حذف قديم",
          "نسخ ليلية",
        ],
        optionsEn: [
          "Current state only",
          "Event sourcing with a full log",
          "Delete old",
          "Nightly copies",
        ],
        answer: 1,
        explanationAr: "الأحداث تاريخ يعيد بناء أي لحظة.",
        explanationEn: "Events are history rebuilding any moment.",
      },
      {
        questionAr: "عداد إعجاب يتأخر انعكاسه ثواني. اتساق؟",
        questionEn: "A like counter reflecting seconds late. Consistency?",
        optionsAr: [
          "قوي فوري حتمًا",
          "معاملة موزعة",
          "لاحق مقبول بلا تعقيد قوي",
          "قفل شامل",
        ],
        optionsEn: [
          "Strong immediate always",
          "Distributed transaction",
          "Eventual acceptable without strong complexity",
          "Global lock",
        ],
        answer: 2,
        explanationAr: "تحمل العمل للتأخير يقرر قوة الاتساق.",
        explanationEn: "Business delay tolerance decides consistency strength.",
      },
    ],
  },
  {
    slug: "caching-performance-architecture",
    titleAr:
      "التخزين المؤقت والأداء (Caching & Performance): طبقات سرعة بحدود اتساق",
    titleEn: "Caching and performance: speed layers with consistency bounds",
    summaryAr:
      "كاش متصفح وCDN وتطبيق وقاعدة بيانات: كل طبقة تسرع وتخاطر بقدم بيانات. تتعلم استراتيجيات إبطال وقياس زمن مئوي واختناقات قبل إضافة طبقات عمياء.",
    summaryEn:
      "Browser, CDN, application, and database caches: each layer speeds and risks stale data. You learn invalidation strategies, percentile latency measurement, and bottlenecks before adding blind layers.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Cache_(computing)",
    prerequisitesAr: [
      "الدرس السابق: معمارية البيانات (Data Architecture): SQL وNoSQL وCQRS ومصدر الأحداث.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "طبقات كاش من متصفح لقاعدة.",
      "إبطال بزمن أو حدث أو كتابة.",
      "قياس مئوي p95 لا متوسط فقط.",
      "اختناق يقاس قبل تحسينه.",
      "كاش لا يخفي تصميمًا بطيئًا جذريًا.",
    ],
    objectivesEn: [
      "Cache layers from browser to database.",
      "Invalidation by time, event, or write.",
      "Percentile p95 measurement, not only averages.",
      "Bottlenecks measured before optimizing.",
      "Cache never hiding a fundamentally slow design.",
    ],
    explanationAr: [
      "كاش نسخة قريبة سريعة من بيانات أبطأ أصلًا: متصفح وCDN عند الحافة، تطبيق في ذاكرة، قاعدة بصفحات ساخنة. كل طبقة أقرب أسرع وأقدم احتمالًا.",
      "إبطال الكاش أصعب مشكلاته: انتهاء زمني TTL بساطة وقدم محدود، إبطال عند كتابة حداثة وتعقيد، وكتابة عبر كاش تحديث متزامن. اختيار بحسب تحمل قدم البيانات.",
      "أداء يقاس بمئويات: متوسط 50 مللي ثانية قد يخفي p95 بثانيتين لخمسة بالمئة مستخدمين غاضبين. ذيل الزمن تجربة حقيقية لا إحصاء تجميلي.",
      "اختناق يقاس قبل تحسين: ملف تعريف يظهر أين يذهب الزمن فعلًا؛ تحسين بلا قياس تخمين يسرع جزءًا لا يهم ويعقد نظامًا.",
    ],
    explanationEn: [
      "A cache is a fast nearby copy of slower-origin data: browser and CDN at the edge, application in memory, database hot pages. Each nearer layer is faster and likelier stale.",
      "Cache invalidation is its hardest problem: TTL expiry is simplicity with bounded staleness, write invalidation is freshness with complexity, write-through updates synchronously. Choose by staleness tolerance.",
      "Performance measures in percentiles: a 50-millisecond average may hide a two-second p95 for five percent of angry users. Latency tail is real experience, not cosmetic statistics.",
      "Bottlenecks measure before optimizing: profiling shows where time actually goes; unmeasured optimization guesses, speeding an irrelevant part and complicating the system.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) كاش ذاكرة فارغ يبدأ. (2) جلب سعر منتج عبر كاش. (3) إن وجد في الكاش... (4) إصابة كاش بلا تحميل أصل. (5) إعادة قيمة مخزنة سريعة. (6) غياب كاش يستلزم تحميلًا. (7) تحميل سعر من مصدر بطيء محاكى. (8) تخزينه لطلبات قادمة. (9) إعادة السعر المحمل. (10) سطر فارغ. (11) طلب أول يغيب ويحمل. (12) طلب ثانٍ يصيب الكاش. (13) منتج آخر يغيب ويحمل.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Memory cache starts empty. (2) Fetch a product price via cache. (3) If present in cache... (4) Cache hit, no origin loading. (5) Return fast stored value. (6) Cache miss requires loading. (7) Load price from simulated slow origin. (8) Store it for coming requests. (9) Return loaded price. (10) Blank line. (11) First request misses and loads. (12) Second request hits cache. (13) Another product misses and loads.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "cache = {}\ndef get_price(item):\n    if item in cache:\n        print('cache hit:', item)\n        return cache[item]\n    print('cache miss, loading:', item)\n    price = {'book': 100, 'pen': 10}[item]\n    cache[item] = price\n    return price\n\nprint(get_price('book'))\nprint(get_price('book'))\nprint(get_price('pen'))",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "cache miss, loading: book\n100\ncache hit: book\n100\ncache miss, loading: pen\n10",
        },
      },
      {
        title: {
          ar: "إبطال عند كتابة وTTL",
          en: "Write invalidation and TTL",
        },
        paragraphs: {
          ar: [
            "سعر يتغير فيبطل كاشه فورًا عند كتابة لحداثة حاسمة، وبيانات كتالوج تنتهي بزمن دقائق لقدم مقبول. استراتيجية لكل بيانات بحسب تحمل قدمها.",
            "محاكاة إبطال كتابة تظهر سعرًا جديدًا فورًا بعد تغيره بدل انتظار انتهاء زمني.",
          ],
          en: [
            "A price changes and its cache invalidates immediately on write for critical freshness; catalog data expires in minutes for acceptable staleness. A strategy per data by staleness tolerance.",
            "A write-invalidation simulation showing a new price instantly after change instead of waiting for time expiry.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "cache = {'book': 100}\ndef update_price(item, price):\n    print('Updating', item, 'to', price)\n    cache.pop(item, None)\n    cache[item] = price\n\nprint('before:', cache['book'])\nupdate_price('book', 120)\nprint('after:', cache['book'])",
          explanation: {
            ar: "سعر جديد يظهر فورًا بإبطال عند كتابة.",
            en: "A new price appearing instantly via write invalidation.",
          },
          expectedOutput: "before: 100\nUpdating book to 120\nafter: 120",
        },
        table: {
          title: {
            ar: "قرار: استراتيجية كاش؟",
            en: "Decision: cache strategy?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["قدم دقائق مقبول", "TTL زمني", "بساطة وقدم محدود"],
              cellsEn: [
                "Minutes of staleness acceptable",
                "Time TTL",
                "Simplicity, bounded staleness",
              ],
            },
            {
              cellsAr: [
                "حداثة حاسمة فورية",
                "إبطال عند كتابة",
                "تعقيد بثمن حداثة",
              ],
              cellsEn: [
                "Critical instant freshness",
                "Write invalidation",
                "Complexity for freshness",
              ],
            },
            {
              cellsAr: [
                "محتوى ثابت عالمي",
                "CDN عند الحافة",
                "قرب جغرافي من مستخدم",
              ],
              cellsEn: [
                "Global static content",
                "Edge CDN",
                "Geographic user proximity",
              ],
            },
            {
              cellsAr: [
                "حساب مكلف متكرر",
                "كاش تطبيق ذاكرة",
                "نتيجة جاهزة بمفتاح",
              ],
              cellsEn: [
                "Repeated expensive computation",
                "In-memory app cache",
                "Ready result by key",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مئويات زمن تكشف ذيلًا مؤلمًا",
          en: "Latency percentiles reveal a painful tail",
        },
        paragraphs: {
          ar: [
            "مئة طلب أغلبها سريع وخمسة بطيئة جدًا: متوسط يبدو مقبولًا وp95 يكشف تجربة أسوأ مستخدمين. صمم وقس للذيل لا للمتوسط.",
            "محاكاة تحسب متوسطًا ومئويًا 95 من نفس الأزمنة فترى الفرق قرارًا لا إحصاء.",
          ],
          en: [
            "A hundred requests mostly fast, five very slow: the average looks acceptable and p95 reveals the worst users' experience. Design and measure for the tail, not the average.",
            "A simulation computing average and 95th percentile from the same latencies, showing the difference as a decision, not statistics.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "latencies = [50] * 95 + [2000] * 5\naverage = sum(latencies) / len(latencies)\nsorted_lat = sorted(latencies)\np95 = sorted_lat[int(len(sorted_lat) * 0.95) - 1]\np99 = sorted_lat[int(len(sorted_lat) * 0.99) - 1]\nprint('average ms:', average)\nprint('p95 ms:', p95)\nprint('p99 ms:', p99)",
          explanation: {
            ar: "متوسط مطمئن وذيل مئوي مؤلم بنفس البيانات.",
            en: "A reassuring average and painful percentile tail in the same data.",
          },
          expectedOutput: "average ms: 147.5\np95 ms: 50\np99 ms: 2000",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: كاش بلا إبطال بيانات كاذبة",
            en: "Warning: cache without invalidation is false data",
          },
          body: {
            ar: "كل كاش بسياسة انتهاء أو إبطال معلنة وقياس إصابة؛ كاش صامت بلا سياسة يعرض أسعارًا وأرصدة قديمة بثقة كاملة.",
            en: "Every cache with a declared expiry or invalidation policy and hit measurement; a silent policy-less cache displays old prices and balances with full confidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط يخفي ذيلًا",
          en: "Mistake: average hiding the tail",
        },
        body: {
          ar: "p95 مؤلم خلف متوسط مطمئن يغضب أسوأ مستخدمين. قس مئويات دائمًا.",
          en: "A painful p95 behind a reassuring average angers worst users. Always measure percentiles.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش يخفي استعلامًا كارثيًا",
          en: "Mistake: cache hiding a disastrous query",
        },
        body: {
          ar: "استعلام بلا فهرس يسرع بالكاش حتى يبطل فينهار أصل. أصلح الأصل أولًا.",
          en: "An unindexed query sped by cache collapses origin on invalidation. Fix the origin first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات كاش بلا قياس إصابة",
          en: "Mistake: cache layers without hit measurement",
        },
        body: {
          ar: "طبقة إصابتها نادرة تعقيد بلا عائد. قس إصابة كل طبقة واحذف العقيم.",
          en: "A rarely-hit layer is complexity without payoff. Measure each layer's hits; remove sterile ones.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كاش بTTL محاكى",
          en: "Exercise: simulated TTL cache",
        },
        prompt: {
          ar: "كاش بقيم ووقت انتهاء يعيد تحميلًا بعد انتهاء صلاحية محاكاة.",
          en: "A cache with values and expiry time reloading after simulated expiry.",
        },
        requirements: {
          ar: ["انتهاء زمني صريح.", "إعادة تحميل بعد انتهاء."],
          en: ["Explicit time expiry.", "Reload after expiry."],
        },
        hint: {
          ar: "خزن قيمة ووقت انتهاء معًا.",
          en: "Store value and expiry together.",
        },
        solution: {
          language: "python",
          code: "cache = {}\ndef get(item, now):\n    entry = cache.get(item)\n    if entry and entry[1] > now:\n        print('hit', item)\n        return entry[0]\n    print('miss or expired, loading', item)\n    value = {'book': 100}[item]\n    cache[item] = (value, now + 60)\n    return value\n\nprint(get('book', 0))\nprint(get('book', 30))\nprint(get('book', 120))",
          explanation: {
            ar: "إصابة داخل صلاحية وتحميل بعد انتهائها.",
            en: "Hit within validity; reload after expiry.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مئوي زمن",
          en: "Exercise: latency percentile",
        },
        prompt: {
          ar: "احسب p95 لأزمنة طلبات معطاة واطبعه مع المتوسط.",
          en: "Compute p95 for given request latencies; print it with the average.",
        },
        requirements: {
          ar: ["ترتيب أزمنة.", "مئوي ومتوسط معًا."],
          en: ["Sort latencies.", "Percentile and average together."],
        },
        hint: {
          ar: "نفس شكل محاكاة الدرس.",
          en: "Same lesson simulation shape.",
        },
        solution: {
          language: "python",
          code: "latencies = [40, 45, 50, 55, 60, 65, 70, 80, 90, 500]\nordered = sorted(latencies)\np95 = ordered[int(len(ordered) * 0.95) - 1]\nprint('average:', sum(latencies) / len(latencies))\nprint('p95:', p95)",
          explanation: {
            ar: "ذيل بطيء يظهر في المئوي لا المتوسط.",
            en: "A slow tail appearing in percentile, not average.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كاش نسخة قريبة سريعة بقدم محتمل.",
      "إبطال بزمن أو كتابة بحسب تحمل قدم.",
      "مئويات تكشف ذيل زمن مؤلم.",
      "اختناق يقاس قبل تحسينه.",
      "أصلح أصلًا بطيئًا قبل تغطيته بكاش.",
    ],
    takeawaysEn: [
      "Cache is a fast nearby copy with possible staleness.",
      "Invalidate by time or write, by staleness tolerance.",
      "Percentiles reveal a painful latency tail.",
      "Bottlenecks measure before optimizing.",
      "Fix a slow origin before covering it with cache.",
    ],
    glossary: [
      {
        term: "Cache",
        termAr: "تخزين مؤقت",
        definition: {
          ar: "نسخة قريبة سريعة من بيانات أبطأ.",
          en: "A fast nearby copy of slower data.",
        },
      },
      {
        term: "TTL",
        termAr: "مدة صلاحية",
        definition: {
          ar: "زمن انتهاء قيمة مخزنة مؤقتًا.",
          en: "Expiry time of a cached value.",
        },
      },
      {
        term: "p95 Latency",
        termAr: "مئوي 95 للزمن",
        definition: {
          ar: "زمن لا يتجاوزه 95% طلبات.",
          en: "Latency not exceeded by 95% of requests.",
        },
      },
      {
        term: "CDN",
        termAr: "شبكة توصيل محتوى",
        definition: {
          ar: "نسخ حافة قريبة جغرافيًا من مستخدمين.",
          en: "Edge copies geographically near users.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "latencies = [50] * 95 + [2000] * 5\naverage = sum(latencies) / len(latencies)\nsorted_lat = sorted(latencies)\np95 = sorted_lat[int(len(sorted_lat) * 0.95) - 1]\np99 = sorted_lat[int(len(sorted_lat) * 0.99) - 1]\nprint('average ms:', average)\nprint('p95 ms:', p95)\nprint('p99 ms:', p99)",
    quiz: [
      {
        questionAr: "متوسط زمن 50ms ومستخدمون يشتكون بطئًا شديدًا. الفحص؟",
        questionEn:
          "Average latency 50ms, users complain of severe slowness. Check?",
        optionsAr: [
          "مئويات p95 وp99 تكشف الذيل",
          "متوسط أدق",
          "تجاهل شكاوى",
          "خادم أكبر فورًا",
        ],
        optionsEn: [
          "p95 and p99 percentiles revealing the tail",
          "More precise average",
          "Ignore complaints",
          "Bigger server immediately",
        ],
        answer: 0,
        explanationAr: "الذيل تجربة أسوأ مستخدمين لا المتوسط.",
        explanationEn: "The tail is worst users' experience, not the average.",
      },
      {
        questionAr: "سعر يتغير وكاش يعرض قديمًا ساعات. النقص؟",
        questionEn: "Price changes, cache shows old for hours. Missing piece?",
        optionsAr: [
          "كاش أكبر",
          "سياسة إبطال عند كتابة أو TTL قصير",
          "طبقات أكثر",
          "تجاهل",
        ],
        optionsEn: [
          "Bigger cache",
          "Write invalidation or short TTL policy",
          "More layers",
          "Ignore",
        ],
        answer: 1,
        explanationAr: "كاش بلا إبطال بيانات كاذبة بثقة.",
        explanationEn: "Cache without invalidation is confidently false data.",
      },
      {
        questionAr: "استعلام كارثي بلا فهرس مغطى بكاش. الخطر عند إبطال؟",
        questionEn:
          "A disastrous unindexed query covered by cache. Danger on invalidation?",
        optionsAr: [
          "لا خطر",
          "سرعة دائمة",
          "انهيار أصل تحت حمل مفاجئ",
          "أمن أعلى",
        ],
        optionsEn: [
          "No danger",
          "Permanent speed",
          "Origin collapse under sudden load",
          "Higher security",
        ],
        answer: 2,
        explanationAr: "أصلح الأصل؛ الكاش تسريع لا إخفاء كارثة.",
        explanationEn:
          "Fix the origin; cache accelerates, never hides disaster.",
      },
      {
        questionAr: "محتوى ثابت لمستخدمين عالميين بطيء من خادم واحد. الحل؟",
        questionEn:
          "Static content for global users slow from one server. Fix?",
        optionsAr: [
          "خادم أضخم مركزي",
          "ضغط فقط",
          "حذف محتوى",
          "CDN بنسخ حافة قريبة جغرافيًا",
        ],
        optionsEn: [
          "Huger central server",
          "Compression only",
          "Remove content",
          "CDN with geographically near edge copies",
        ],
        answer: 3,
        explanationAr: "القرب الجغرافي يختصر زمن انتقال شبكة.",
        explanationEn: "Geographic proximity cuts network latency.",
      },
    ],
  },
  {
    slug: "scalability-load-balancing",
    titleAr:
      "قابلية التوسع وموازنة الحمل (Scalability & Load Balancing): نمو بلا إعادة بناء",
    titleEn: "Scalability and load balancing: growing without rebuilding",
    summaryAr:
      "توسع عمودي بآلة أكبر وأفقي بنسخ كثيرة، وموازن حمل يوزع طلبات ويفحص صحة، وخدمات بلا حالة تتوسع بحرية: نمو مصمم قبل ذروة تقتله.",
    summaryEn:
      "Vertical scaling with a bigger machine, horizontal with many replicas, a load balancer distributing requests and health-checking, and stateless services scaling freely: growth designed before a peak kills it.",
    duration: "75 دقيقة",
    source: "https://en.wikipedia.org/wiki/Load_balancing_(computing)",
    prerequisitesAr: [
      "الدرس السابق: التخزين المؤقت والأداء (Caching & Performance): طبقات سرعة بحدود اتساق.",
    ],
    prerequisitesEn: ["Previous lesson in this course."],
    objectivesAr: [
      "توسع عمودي مقابل أفقي بحدود.",
      "موازن حمل وتوزيع وفحص صحة.",
      "خدمة بلا حالة تتوسع بحرية.",
      "عنق زجاجة قاعدة بيانات عند توسع.",
      "توسع انتقائي لوحدة ساخنة.",
    ],
    objectivesEn: [
      "Vertical versus horizontal scaling with limits.",
      "Load balancer distribution and health checks.",
      "Stateless services scaling freely.",
      "Database bottleneck under scaling.",
      "Selective scaling of a hot module.",
    ],
    explanationAr: [
      "توسع عمودي آلة أكبر أبسط وله سقف وتكلفة متصاعدة ونقطة فشل واحدة؛ أفقي نسخ كثيرة خلف موازن حمل بلا سقف عملي وتعقيد توزيع وحالة.",
      "موازن حمل يوزع طلبات على نسخ سليمة بفحص صحة دوري ويخرج مريضة من التوزيع. خوارزميات تناوب وأقل اتصالات ووزن بحسب قدرة نسخ.",
      "خدمة بلا حالة محلية (Stateless) أي نسخة تخدم أي طلب فتتوسع بحرية؛ حالة جلسة في ذاكرة نسخة تقيد طلباتها بها وتكسر التوزيع والفشل. حالة في مخزن مشترك أو رمز عميل.",
      "توسع تطبيق يكشف عنق قاعدة بيانات: نسخ قراءة وكاش وتجميع اتصالات وتقسيم بيانات مراحل متدرجة. قس عنقًا فعليًا قبل شراء توسع.",
    ],
    explanationEn: [
      "Vertical scaling is a bigger machine: simpler, with a ceiling, rising cost, and a single failure point. Horizontal is many replicas behind a load balancer: no practical ceiling, with distribution and state complexity.",
      "A load balancer distributes requests to healthy replicas with periodic health checks, removing sick ones from rotation. Round-robin, least-connections, and weighted algorithms by replica capacity.",
      "A stateless service lets any replica serve any request, scaling freely; session state in one replica's memory binds its requests to it and breaks distribution and failure handling. State belongs in shared store or client tokens.",
      "Scaling the app exposes the database bottleneck: read replicas, cache, connection pooling, and data partitioning are graduated stages. Measure the actual bottleneck before buying scale.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مثال صغير يعمل فورًا قبل أي تفصيل. انسخه وشغّله بـpython3 ثم غيّر قيمة واحدة ولاحظ الفرق. الشرح سطرًا سطرًا: (1) ثلاث نسخ خادم خلف موازن. (2) ستة طلبات واردة للتوزيع. (3) نمر على طلبات بفهارسها. (4) تناوب دائري يختار خادمًا بالدور. (5) نطبع طلبًا وخادمه الموزع إليه.",
          ],
          en: [
            "A small example that runs immediately, before any detail. Copy it, run it with python3, then change one value and notice the difference. Line by line: (1) Three server replicas behind a balancer. (2) Six incoming requests to distribute. (3) Iterate requests with indexes. (4) Round-robin chooses a server in turn. (5) Print request and its assigned server.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "servers = ['server-1', 'server-2', 'server-3']\nrequests = ['req-1', 'req-2', 'req-3', 'req-4', 'req-5', 'req-6']\nfor index, request in enumerate(requests):\n    server = servers[index % len(servers)]\n    print(request, '->', server)",
          explanation: {
            ar: "مثال البداية السهل؛ كل سطر مشروح مرقّمًا في الفقرة أعلاه.",
            en: "The easy starter example; every line is explained numbered above.",
          },
          expectedOutput:
            "req-1 -> server-1\nreq-2 -> server-2\nreq-3 -> server-3\nreq-4 -> server-1\nreq-5 -> server-2\nreq-6 -> server-3",
        },
      },
      {
        title: {
          ar: "فحص صحة يخرج نسخة مريضة",
          en: "Health checks removing a sick replica",
        },
        paragraphs: {
          ar: [
            "موازن يفحص صحة نسخ دوريًا ويوزع على سليمة فقط؛ نسخة مريضة تخرج حتى تتعافى فلا يصلها طلب يفشل. فشل نسخة حدث عادي مصمم لا كارثة.",
            "محاكاة توزيع يستبعد خادمًا غير سليم تلقائيًا.",
          ],
          en: [
            "A balancer periodically health-checks replicas and distributes only to healthy ones; a sick replica leaves rotation until recovery, receiving no failing requests. Replica failure is a designed ordinary event, not disaster.",
            "A simulation of distribution automatically excluding an unhealthy server.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "servers = [\n    {'name': 'server-1', 'healthy': True},\n    {'name': 'server-2', 'healthy': False},\n    {'name': 'server-3', 'healthy': True},\n]\nhealthy = [s['name'] for s in servers if s['healthy']]\nfor index in range(4):\n    print('request', index + 1, '->', healthy[index % len(healthy)])",
          explanation: {
            ar: "طلبات لنسخ سليمة فقط ومريضة مستبعدة.",
            en: "Requests to healthy replicas only; sick one excluded.",
          },
          expectedOutput:
            "request 1 -> server-1\nrequest 2 -> server-3\nrequest 3 -> server-1\nrequest 4 -> server-3",
        },
        table: {
          title: {
            ar: "قرار: كيف تتوسع؟",
            en: "Decision: how to scale?",
          },
          headers: {
            ar: ["الحاجة أو الحالة", "الاختيار", "لماذا"],
            en: ["Need or case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حمل متوسط وآلة صغيرة",
                "توسع عمودي أولًا",
                "بساطة بلا توزيع",
              ],
              cellsEn: [
                "Moderate load, small machine",
                "Vertical first",
                "Simplicity without distribution",
              ],
            },
            {
              cellsAr: [
                "ذروات ضخمة ونمو مستمر",
                "أفقي بموازن حمل",
                "نسخ بلا سقف عملي",
              ],
              cellsEn: [
                "Huge peaks, steady growth",
                "Horizontal with balancer",
                "Replicas, no practical ceiling",
              ],
            },
            {
              cellsAr: [
                "قراءات تخنق قاعدة",
                "نسخ قراءة وكاش",
                "تخفيف أصل قبل تقسيم",
              ],
              cellsEn: [
                "Reads choking database",
                "Read replicas and cache",
                "Relieve origin before partitioning",
              ],
            },
            {
              cellsAr: [
                "وحدة ساخنة وحيدة",
                "توسع انتقائي",
                "نسخ حيث الحمل فقط",
              ],
              cellsEn: [
                "One hot module",
                "Selective scaling",
                "Replicas only where load is",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بلا حالة: أي نسخة تخدم أي طلب",
          en: "Stateless: any replica serves any request",
        },
        paragraphs: {
          ar: [
            "جلسة في مخزن مشترك أو رمز موقع يجعل نسخًا قابلة للتبادل؛ طلب ثانٍ لنسخة أخرى يجد جلسته كاملة. حالة محلية كانت ستقيده بنسخته الأولى.",
            "بلا حالة شرط توسع أفقي وفشل نسخة بلا فقدان جلسات مستخدمين.",
          ],
          en: [
            "Sessions in a shared store or signed token make replicas interchangeable; a second request to another replica finds its session complete. Local state would bind it to its first replica.",
            "Statelessness is the condition for horizontal scaling and replica failure without losing user sessions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "shared_sessions = {}\ndef handle(server, user, action):\n    session = shared_sessions.setdefault(user, {'cart': []})\n    session['cart'].append(action)\n    print(server, 'cart for', user, session['cart'])\n\nhandle('server-1', 'sara', 'book')\nhandle('server-2', 'sara', 'pen')",
          explanation: {
            ar: "جلستان على نسختين وسلة واحدة مشتركة.",
            en: "Two requests on two replicas; one shared cart.",
          },
          expectedOutput:
            "server-1 cart for sara ['book']\nserver-2 cart for sara ['book', 'pen']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بلا حالة من أول يوم",
            en: "Tip: stateless from day one",
          },
          body: {
            ar: "جلسات وحالة في مخزن مشترك أو رموز من البداية يجعل التوسع الأفقي إضافة نسخ؛ حالة محلية متراكمة تجعله إعادة بناء مؤلمة.",
            en: "Sessions and state in shared store or tokens from the start make horizontal scaling adding replicas; accumulated local state makes it a painful rebuild.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة جلسة محلية",
          en: "Mistake: local session state",
        },
        body: {
          ar: "طلبات مقيدة بنسخة وفشلها يفقد جلسات. مخزن مشترك أو رمز موقع.",
          en: "Requests bound to a replica; its failure loses sessions. Shared store or signed token.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موازن بلا فحص صحة",
          en: "Mistake: balancer without health checks",
        },
        body: {
          ar: "طلبات لنسخ ميتة تفشل بانتظام. فحص دوري وإخراج مريض.",
          en: "Requests to dead replicas fail regularly. Periodic checks; remove the sick.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توسع قبل قياس عنق",
          en: "Mistake: scaling before measuring the bottleneck",
        },
        body: {
          ar: "نسخ تطبيق وقاعدة مختنقة تزيد الضغط عليها. قس عنقًا فعليًا أولًا.",
          en: "App replicas with a choked database increase its pressure. Measure the real bottleneck first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: موازن تناوبي",
          en: "Exercise: round-robin balancer",
        },
        prompt: {
          ar: "وزع ثمانية طلبات على أربعة خوادم بتناوب دائري واطبع التوزيع.",
          en: "Distribute eight requests across four servers round-robin; print distribution.",
        },
        requirements: {
          ar: ["تناوب بباقي قسمة.", "كل خادم طلبان."],
          en: ["Round-robin by modulo.", "Two requests per server."],
        },
        hint: {
          ar: "نفس شكل مثال الدرس.",
          en: "Same lesson example shape.",
        },
        solution: {
          language: "python",
          code: "servers = ['s1', 's2', 's3', 's4']\nfor index in range(8):\n    print('request', index + 1, '->', servers[index % len(servers)])",
          explanation: {
            ar: "ثمانية طلبات موزعة بالتساوي على أربعة خوادم.",
            en: "Eight requests evenly across four servers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استبعاد مريض",
          en: "Exercise: exclude the sick",
        },
        prompt: {
          ar: "وزع طلبات على خوادم سليمة فقط مستبعدًا خادمين مريضين.",
          en: "Distribute requests to healthy servers only, excluding two sick ones.",
        },
        requirements: {
          ar: ["ترشيح صحة أولًا.", "توزيع على سليم فقط."],
          en: ["Filter health first.", "Distribute to healthy only."],
        },
        hint: {
          ar: "نفس شكل فحص صحة الدرس.",
          en: "Same lesson health-check shape.",
        },
        solution: {
          language: "python",
          code: "servers = [\n    ('s1', True), ('s2', False), ('s3', True), ('s4', False),\n]\nhealthy = [name for name, ok in servers if ok]\nfor index in range(4):\n    print('request', index + 1, '->', healthy[index % len(healthy)])",
          explanation: {
            ar: "طلبات لخادمين سليمين ومريضان مستبعدان.",
            en: "Requests to two healthy servers; two sick excluded.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمودي بسيط بسقف وأفقي بلا سقف بتعقيد.",
      "موازن يوزع على سليم بفحص صحة.",
      "بلا حالة شرط توسع حر وفشل آمن.",
      "عنق قاعدة يكشف بعد توسع تطبيق.",
      "قس اختناقًا قبل شراء توسع.",
    ],
    takeawaysEn: [
      "Vertical is simple with a ceiling; horizontal ceilingless with complexity.",
      "Balancers distribute to healthy replicas via health checks.",
      "Statelessness conditions free scaling and safe failure.",
      "Database bottlenecks surface after app scaling.",
      "Measure the bottleneck before buying scale.",
    ],
    glossary: [
      {
        term: "Load Balancer",
        termAr: "موازن حمل",
        definition: {
          ar: "يوزع طلبات على نسخ سليمة.",
          en: "Distributes requests to healthy replicas.",
        },
      },
      {
        term: "Horizontal Scaling",
        termAr: "توسع أفقي",
        definition: {
          ar: "إضافة نسخ كثيرة خلف موازن.",
          en: "Adding many replicas behind a balancer.",
        },
      },
      {
        term: "Stateless",
        termAr: "بلا حالة",
        definition: {
          ar: "أي نسخة تخدم أي طلب.",
          en: "Any replica serves any request.",
        },
      },
      {
        term: "Health Check",
        termAr: "فحص صحة",
        definition: {
          ar: "اختبار دوري لسلامة نسخة.",
          en: "Periodic test of replica health.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "shared_sessions = {}\ndef handle(server, user, action):\n    session = shared_sessions.setdefault(user, {'cart': []})\n    session['cart'].append(action)\n    print(server, 'cart for', user, session['cart'])\n\nhandle('server-1', 'sara', 'book')\nhandle('server-2', 'sara', 'pen')",
    quiz: [
      {
        questionAr: "جلسات في ذاكرة نسخة وطلبات مقيدة بها. المشكلة؟",
        questionEn:
          "Sessions in replica memory, requests bound to it. Problem?",
        optionsAr: [
          "أداء مثالي",
          "حالة محلية تكسر توزيعًا وفشلًا آمنًا",
          "أمن أعلى",
          "بساطة دائمة",
        ],
        optionsEn: [
          "Ideal performance",
          "Local state breaking distribution and safe failure",
          "Higher security",
          "Permanent simplicity",
        ],
        answer: 1,
        explanationAr: "مخزن مشترك أو رمز يجعل النسخ قابلة للتبادل.",
        explanationEn: "Shared store or tokens make replicas interchangeable.",
      },
      {
        questionAr: "طلبات تفشل بانتظام على نسخة ميتة خلف موازن. النقص؟",
        questionEn:
          "Requests regularly fail on a dead replica behind a balancer. Missing piece?",
        optionsAr: [
          "نسخ أكثر فقط",
          "موازن أسرع",
          "فحص صحة يخرج المريض من التوزيع",
          "تجاهل",
        ],
        optionsEn: [
          "More replicas only",
          "Faster balancer",
          "Health checks removing the sick from rotation",
          "Ignore",
        ],
        answer: 2,
        explanationAr: "فشل نسخة حدث عادي يصمم له الموازن.",
        explanationEn:
          "Replica failure is an ordinary event balancers design for.",
      },
      {
        questionAr: "حمل متوسط وآلة صغيرة وفريق محدود. توسع أول؟",
        questionEn:
          "Moderate load, small machine, limited team. First scaling?",
        optionsAr: [
          "أفقي بعشر نسخ فورًا",
          "تقسيم قاعدة",
          "خدمات مصغرة",
          "عمودي بسيط قبل تعقيد توزيع",
        ],
        optionsEn: [
          "Horizontal ten replicas now",
          "Database partitioning",
          "Microservices",
          "Simple vertical before distribution complexity",
        ],
        answer: 3,
        explanationAr: "بساطة حتى سقف عمودي أو دليل حمل.",
        explanationEn:
          "Simplicity until the vertical ceiling or load evidence.",
      },
      {
        questionAr: "نسخ تطبيق كثيرة وقاعدة مختنقة تزداد سوءًا. السبب؟",
        questionEn: "Many app replicas, choked database worsening. Cause?",
        optionsAr: [
          "توسع قبل قياس عنق فعلي",
          "نسخ قليلة",
          "موازن بطيء",
          "كاش زائد",
        ],
        optionsEn: [
          "Scaling before measuring the real bottleneck",
          "Too few replicas",
          "Slow balancer",
          "Excess cache",
        ],
        answer: 0,
        explanationAr: "عنق قاعدة يحتاج نسخ قراءة وكاشًا لا ضغط تطبيق.",
        explanationEn:
          "A database bottleneck needs read replicas and cache, not app pressure.",
      },
    ],
  },
];
