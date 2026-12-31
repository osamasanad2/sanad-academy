import type { CourseLesson } from "@/data/course-types";

export const kafkaStreamingUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "event-driven-architecture-patterns-dlq-saga",
    titleAr:
      "أنماط معمارية مدفوعة بالأحداث (Event-Driven Architecture): قائمة ميتة وSaga وChoreography وOrchestration",
    titleEn:
      "Event-driven architecture patterns: DLQ, saga, choreography, and orchestration",
    summaryAr:
      "بناء نظام خدمات تتعاون بالأحداث بلا فوضى: حدود أحداث عمل، رسائل سامة وقائمة ميتة، ومعاملات موزعة بـSaga تعويضية، واختيار تنسيق رقصي أو مركزي.",
    summaryEn:
      "Building services collaborating by events without chaos: business-event boundaries, poison messages and DLQ, distributed transactions via compensating sagas, and choosing choreography or orchestration.",
    duration: "90 دقيقة",
    source: "https://kafka.apache.org/documentation/",
    prerequisitesAr: [
      "Outbox وضمانات تسليم وقائمة ميتة من دروس سابقة.",
      "فكرة خدمات مستقلة لكل منها قاعدة بياناتها.",
    ],
    prerequisitesEn: [
      "Outbox, delivery guarantees, and DLQ from earlier lessons.",
      "The idea of independent services each with its database.",
    ],
    objectivesAr: [
      "تصميم حدث عمل مستقر بحدود ملكية واضحة لا تسريب جداول داخلية.",
      "معالجة رسالة سامة بمحاولات محدودة وقائمة ميتة وإعادة تشغيل آمنة.",
      "شرح Saga خطوات محلية وتعويضات عند فشل خطوة لاحقة.",
      "تمييز Choreography رقصية من Orchestration مركزية واختيار بحسب تعقيد.",
      "محاكاة Saga طلب بدفع وشحن وتعويض عند فشل شحن.",
    ],
    objectivesEn: [
      "Design a stable business event with clear ownership boundaries, not leaked internal tables.",
      "Handle a poison message with bounded retries, DLQ, and safe replay.",
      "Explain saga local steps and compensations when a later step fails.",
      "Distinguish choreography from orchestration and choose by complexity.",
      "Simulate an order saga with payment, shipping, and compensation on shipping failure.",
    ],
    explanationAr: [
      "معمارية مدفوعة بالأحداث (Event-Driven Architecture) خدمات مستقلة تعلن حقائق عمل وقعت — order-paid — وتتفاعل خدمات أخرى دون نداءات مباشرة متشابكة. قوتها فك ارتباط وتوسع مستقل، وخطرها فوضى إن غابت حدود: أحداث بلا مالك، أسماء غامضة، تسريب جداول داخلية، وسلاسل تفاعل لا أحد يراها كاملة. حدث عمل جيد ماضٍ بصيغة اسم واضح، مالك خدمة واحدة، مخطط مرقّم، وحقول يحتاجها مستهلكون لا كل أعمدة جدولك. وثّق خريطة أحداث ومنتجين ومستهلكين كوثيقة معمارية حية.",
      "رسالة سامة (Poison Message) تفشل معالجتها دائمًا لفساد بيانات أو خطأ منطق، فتعلّق قسمها إن أعدت محاولتها بلا حد. نمط معالجة ناضج: محاولات محدودة بتراجع زمني متزايد (Exponential Backoff) لأخطاء عابرة، ثم قائمة رسائل ميتة (DLQ) بسياق خطأ وموضوع أصلي وإزاحة، وتنبيه ومراجعة وإصلاح سبب ثم إعادة تشغيل آمنة بأثر عديم تكرار. DLQ بلا مراقبة ومراجعة مقبرة أخطاء صامتة؛ حجمها وعمر أقدم رسالة فيها مؤشرا صحة.",
      "معاملة عمل عبر خدمات — طلب ودفع وحجز مخزون وشحن — لا معاملة قاعدة واحدة تجمعها. نمط Saga يقسمها خطوات محلية متعاقبة لكل خدمة معاملتها، ولكل خطوة تعويض (Compensation) يلغي أثرها منطقيًا عند فشل لاحق: فشل شحن بعد دفع يعوّض باسترداد دفع وتحرير مخزون، لا محو تاريخ. Saga ليست ذرية فورية: حالات وسيطة مرئية كطلب قيد المعالجة يجب أن يفهمها عمل وواجهة. صمم كل خطوة عديمة تكرار وتعويضها آمنًا عند تكراره، لأن رسائل Saga نفسها على الأقل مرة.",
      "تنسيق Saga أسلوبان: رقصي (Choreography) كل خدمة تتفاعل مع أحداث سابقتها بلا منسق مركزي، بسيط لخطوات قليلة لكن تتبع سلسلة طويلة وفشلها صعب. مركزي (Orchestration) منسق Saga صريح يأمر خطوات ويتابع حالتها ويطلق تعويضات، أوضح لعمليات معقدة طويلة لكنه مكوّن حرج يصمم بعناية. ابدأ رقصيًا لثلاث خطوات واضحة، وانتقل مركزيًا عندما يصبح سؤال «أين وصل هذا الطلب ولماذا توقف؟» صعب الإجابة من أحداث متناثرة.",
    ],
    explanationEn: [
      "Event-driven architecture is independent services announcing business facts that happened — order-paid — with other services reacting without tangled direct calls. Its strength is decoupling and independent scaling; its danger is chaos without boundaries: ownerless events, vague names, leaked internal tables, reaction chains nobody sees whole. A good business event is past-tense with a clear name, one owning service, versioned schema, and fields consumers need, not all your table columns. Document an event map of producers and consumers as a living architecture document.",
      "A poison message always fails processing from corrupt data or logic bug, hanging its partition if retried unboundedly. Mature handling pattern: bounded retries with exponential backoff for transient errors, then a dead letter queue with error context, original topic and offset, alert, review, root-cause fix, and safe replay with idempotent effect. A DLQ without monitoring and review is a silent error graveyard; its size and oldest-message age are health indicators.",
      "A business transaction across services — order, payment, inventory reservation, shipping — has no single database transaction spanning it. The saga pattern splits it into sequential local steps, each service its own transaction, each step with a compensation logically undoing its effect on later failure: shipping failure after payment compensates with payment refund and inventory release, not history erasure. A saga is not instant atomicity: intermediate states like order-processing are visible and must be understood by business and interface. Design every step idempotent and its compensation safe under repetition, because saga messages themselves are at-least-once.",
      "Saga coordination has two styles: choreography, each service reacting to the previous event with no central coordinator, simple for few steps but hard to trace long chains and failures. Orchestration, an explicit saga coordinator commanding steps, tracking state, and launching compensations, clearer for complex long processes but a critical component designed carefully. Start choreographed for three clear steps; move to orchestration when 'where is this order and why did it stop?' becomes hard to answer from scattered events.",
    ],
    sections: [
      {
        title: {
          ar: "محاكاة: Saga طلب تتعوض عند فشل شحن",
          en: "Simulation: order saga compensating on shipping failure",
        },
        paragraphs: {
          ar: [
            "خطوات طلب ودفع وحجز تنجح، شحن يفشل، فتعويضات عكسية تسترد دفعًا وتحرر مخزونًا وتلغي طلبًا بأحداث معلنة لا محو صامت.",
          ],
          en: [
            "Order, payment, and reservation steps succeed; shipping fails; reverse compensations refund payment, release inventory, and cancel the order with declared events, not silent erasure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# Saga: خطوات محلية وتعويضات عكسية عند فشل\nsteps = ["create-order", "take-payment", "reserve-inventory"]\nfor step in steps:\n    print("done:", step)\nprint("failed: ship-order")\ncompensations = {\n    "reserve-inventory": "release-inventory",\n    "take-payment": "refund-payment",\n    "create-order": "cancel-order",\n}\nfor step in reversed(steps):\n    print("compensate:", compensations[step])',
          explanation: {
            ar: "التعويض عكسي الترتيب وكل تعويض حدث عمل جديد يبقي تاريخًا قابلًا للتدقيق. استرداد دفع ليس حذف دفع بل عملية مالية عكسية بمرجعها. كل خطوة وتعويض عديم تكرار لأن رسائل قد تتكرر.",
            en: "Compensation is reverse-order and each compensation is a new business event keeping auditable history. A payment refund is not deleting payment but a reverse financial operation with its reference. Every step and compensation is idempotent because messages may repeat.",
          },
          expectedOutput:
            "done: create-order\ndone: take-payment\ndone: reserve-inventory\nfailed: ship-order\ncompensate: release-inventory\ncompensate: refund-payment\ncompensate: cancel-order",
        },
      },
      {
        title: {
          ar: "محاكاة رسالة سامة: محاولات محدودة ثم قائمة ميتة",
          en: "Poison-message simulation: bounded retries then DLQ",
        },
        paragraphs: {
          ar: [
            "رسالة فاسدة تحاول ثلاث مرات بتراجع متزايد ثم تعزل، ورسائل سليمة بعدها تكمل. لا تعليق قسم ولا فقد صامت.",
          ],
          en: [
            "A corrupt message retries three times with growing backoff then is isolated, and healthy messages after it continue. No partition hang, no silent loss.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# رسالة سامة: محاولات محدودة ثم عزل ورسائل سليمة تكمل\nmessages = ["order:1", "order:BAD", "order:2"]\ndlq = []\nfor msg in messages:\n    if "BAD" in msg:\n        for attempt, wait in enumerate([1, 2, 4], 1):\n            print(msg, "attempt", attempt, "failed, backoff", wait, "s")\n        dlq.append(msg)\n        print(msg, "-> dead letter queue, alert raised")\n    else:\n        print("processed", msg)\nprint("dlq:", dlq)',
          explanation: {
            ar: "تراجع متزايد يعالج أخطاء عابرة دون إغراق، وحد محاولات يمنع تعليق قسم برسالة سامة. DLQ بسياق خطأ وتنبيه ومراجعة وإعادة آمنة بعد إصلاح سبب.",
            en: "Growing backoff handles transient errors without flooding; a retry bound prevents a poison message hanging the partition. DLQ with error context, alert, review, and safe replay after root-cause fix.",
          },
          expectedOutput:
            "processed order:1\norder:BAD attempt 1 failed, backoff 1 s\norder:BAD attempt 2 failed, backoff 2 s\norder:BAD attempt 3 failed, backoff 4 s\norder:BAD -> dead letter queue, alert raised\nprocessed order:2\ndlq: ['order:BAD']",
        },
      },
      {
        title: {
          ar: "قرار تنسيق Saga وحدود أحداث",
          en: "Saga coordination and event-boundary decision",
        },
        paragraphs: {
          ar: [
            "خطوات قليلة واضحة رقصية، عملية طويلة معقدة بحالات وتعويضات كثيرة مركزية. وفي الحالين خريطة أحداث ومالكون ومخططات مرقّمة وتتبع بمعرف ارتباط واحد عبر السلسلة.",
          ],
          en: [
            "Few clear steps choreographed; long complex process with many states and compensations orchestrated. Either way an event map, owners, versioned schemas, and one correlation ID tracing the chain.",
          ],
        },
        table: {
          title: {
            ar: "قرار تنسيق Saga",
            en: "Saga coordination decision",
          },
          headers: {
            ar: ["الوضع", "الأسلوب", "المبرر والحد"],
            en: ["Situation", "Style", "Reason and limit"],
          },
          rows: [
            {
              cellsAr: [
                "ثلاث خطوات واضحة فرق قليلة",
                "رقصي Choreography",
                "بساطة بلا منسق، تتبع أصعب مع النمو",
              ],
              cellsEn: [
                "Three clear steps, few teams",
                "Choreography",
                "Simplicity without coordinator; tracing harder as it grows",
              ],
            },
            {
              cellsAr: [
                "عملية طويلة تعويضات وحالات كثيرة",
                "مركزي Orchestration",
                "حالة صريحة وإجابة أين توقف الطلب",
              ],
              cellsEn: [
                "Long process, many compensations/states",
                "Orchestration",
                "Explicit state answering where the order stopped",
              ],
            },
            {
              cellsAr: [
                "حدث بلا مالك أو مخطط",
                "مرفوض حتى يوثق مالك وعقد",
                "فوضى أحداث تكسر مستهلكين بصمت",
              ],
              cellsEn: [
                "Event without owner or schema",
                "Rejected until owner and contract documented",
                "Event chaos breaks consumers silently",
              ],
            },
            {
              cellsAr: [
                "رسالة سامة بلا DLQ مراقبة",
                "مرفوض: عزل وتنبيه ومراجعة",
                "تعليق قسم أو فقد صامت كلاهما أسوأ",
              ],
              cellsEn: [
                "Poison message without monitored DLQ",
                "Rejected: isolate, alert, review",
                "Partition hang or silent loss, both worse",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "معرف ارتباط عبر السلسلة",
            en: "Correlation ID across the chain",
          },
          body: {
            ar: "معرف ارتباط واحد يتبع طلبًا عبر أحداث وخدمات وتعويضات يجعل سؤال أين توقف ولماذا قابلًا لإجابة سريعة.",
            en: "One correlation ID tracing an order across events, services, and compensations makes where-it-stopped and why quickly answerable.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "أحداث بلا مالك وخريطة",
          en: "Events without owner and map",
        },
        body: {
          ar: "سلاسل تفاعل لا يراها أحد كاملة تجعل تغيير حدث مغامرة؛ خريطة أحداث حية بمالك ومخطط ومستهلكين وثيقة معمارية إلزامية.",
          en: "Reaction chains nobody sees whole make changing an event an adventure; a living event map with owner, schema, and consumers is a mandatory architecture document.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعويض غير عديم التكرار",
          en: "Non-idempotent compensation",
        },
        body: {
          ar: "استرداد دفع يتكرر بلا مفتاح عدم تكرار يدفع مرتين؛ خطوات Saga وتعويضاتها كلها آمنة عند إعادة رسائلها.",
          en: "A repeated payment refund without idempotency key pays twice; all saga steps and compensations are safe under message repetition.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "DLQ مقبرة بلا مراجعة",
          en: "DLQ graveyard without review",
        },
        body: {
          ar: "قائمة ميتة لا تراقب ولا تراجع فقد صامت مؤجل؛ حجم وعمر أقدم رسالة وتنبيه ومالك مراجعة دورية.",
          en: "An unmonitored, unreviewed DLQ is deferred silent loss; size, oldest-message age, alert, and periodic-review owner required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم Saga حجز سفر",
          en: "Exercise: design a travel-booking saga",
        },
        prompt: {
          ar: "خطوات: حجز طيران، دفع، حجز فندق، تأكيد. فشل فندق بعد دفع وطيران. صمم تعويضات وحالات وسيطة يراها عميل واختر تنسيقًا.",
          en: "Steps: flight reservation, payment, hotel booking, confirmation. Hotel fails after payment and flight. Design compensations, customer-visible intermediate states, and choose coordination.",
        },
        requirements: {
          ar: [
            "تعويض لكل خطوة منجزة.",
            "حالة وسيطة مفهومة للعميل وتنسيق مبرر.",
          ],
          en: [
            "Compensation per completed step.",
            "Customer-understandable intermediate state and justified coordination.",
          ],
        },
        hint: {
          ar: "تعويض عكسي الترتيب وكل خطوة عديمة تكرار.",
          en: "Reverse-order compensation; every step idempotent.",
        },
        solution: {
          language: "python",
          code: '# Saga سفر وتعويضات عكسية عند فشل فندق\ndone = ["reserve-flight", "take-payment"]\nprint("customer sees: booking in progress")\nprint("failed: book-hotel")\nfor step in reversed(done):\n    print("compensate", step)\nprint("customer sees: booking failed, payment refunded")',
          explanation: {
            ar: "حالة وسيطة صريحة وتعويضات معلنة لا اختفاء صامت للحجز.",
            en: "Explicit intermediate state and declared compensations, no silent booking disappearance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة رسالة سامة لفوترة",
          en: "Exercise: poison-message policy for billing",
        },
        prompt: {
          ar: "مستهلك فوترة تصله رسالة فاسدة وأخطاء قاعدة عابرة. صمم محاولات وتراجعًا وDLQ وتنبيهًا وإعادة تشغيل آمنة.",
          en: "Billing consumer receives a corrupt message and transient database errors. Design retries, backoff, DLQ, alert, and safe replay.",
        },
        requirements: {
          ar: [
            "تمييز عابر من سام بحد محاولات.",
            "إعادة آمنة بأثر عديم تكرار ومراجعة مالك.",
          ],
          en: [
            "Distinguish transient from poison by retry bound.",
            "Safe replay with idempotent effect and review owner.",
          ],
        },
        hint: {
          ar: "عابر يشفى بانتظار، سام يعزل بعد حد.",
          en: "Transient heals by waiting; poison isolates after a bound.",
        },
        solution: {
          language: "python",
          code: '# سياسة سامة فوترة: تراجع ثم عزل ثم إعادة آمنة\npolicy = {\n    "max_attempts": 5,\n    "backoff_seconds": [1, 2, 4, 8, 16],\n    "dlq": "billing-dlq with error context",\n    "alert": "dlq size > 0 for 10 minutes",\n    "replay": "after fix, idempotent by payment_id",\n}\nfor k, v in policy.items():\n    print(k, "=", v)',
          explanation: {
            ar: "سياسة كاملة من فشل لمراجعة لإعادة بلا فوترة مكررة.",
            en: "Complete policy from failure to review to replay without duplicate billing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حدث عمل ماضٍ بمالك ومخطط مرقّم وحقول يحتاجها مستهلكون.",
      "خريطة أحداث حية تمنع فوضى سلاسل لا يراها أحد كاملة.",
      "رسالة سامة محاولات محدودة وتراجع ثم DLQ مراقبة ومراجعة.",
      "Saga خطوات محلية وتعويضات عكسية لا ذرية فورية عبر خدمات.",
      "كل خطوة وتعويض عديم تكرار لأن رسائل Saga على الأقل مرة.",
      "رقصي لخطوات قليلة ومركزي لعملية طويلة معقدة الحالات.",
    ],
    takeawaysEn: [
      "Business event is past-tense with owner, versioned schema, consumer-needed fields.",
      "Living event map prevents chaos of chains nobody sees whole.",
      "Poison message: bounded retries, backoff, monitored reviewed DLQ.",
      "Saga is local steps and reverse compensations, not instant cross-service atomicity.",
      "Every step and compensation idempotent because saga messages are at-least-once.",
      "Choreography for few steps; orchestration for long stateful processes.",
    ],
    glossary: [
      {
        term: "معمارية مدفوعة بالأحداث (EDA)",
        definition: {
          ar: "خدمات مستقلة تتعاون بإعلان حقائق عمل والتفاعل معها.",
          en: "Independent services collaborating by announcing and reacting to business facts.",
        },
      },
      {
        term: "الرسالة السامة (Poison Message)",
        definition: {
          ar: "رسالة تفشل معالجتها دائمًا فتعلّق قسمها بلا عزل.",
          en: "Message always failing processing, hanging its partition without isolation.",
        },
      },
      {
        term: "Saga",
        definition: {
          ar: "معاملة موزعة خطوات محلية وتعويضات عند فشل لاحق.",
          en: "Distributed transaction of local steps and compensations on later failure.",
        },
      },
      {
        term: "التعويض (Compensation)",
        definition: {
          ar: "عملية عكسية تلغي أثر خطوة منطقيًا بحدث جديد.",
          en: "Reverse operation logically undoing a step's effect with a new event.",
        },
      },
      {
        term: "الرقصي (Choreography)",
        definition: {
          ar: "تنسيق بتفاعل خدمات مع أحداث بلا منسق مركزي.",
          en: "Coordination by services reacting to events, no central coordinator.",
        },
      },
      {
        term: "المركزي (Orchestration)",
        definition: {
          ar: "منسق صريح يأمر خطوات Saga ويتابع حالتها وتعويضاتها.",
          en: "Explicit coordinator commanding saga steps, tracking state and compensations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Saga تتعوض عكسيًا عند فشل خطوة لاحقة\ndone=['create-order','take-payment','reserve-inventory']\nprint('failed ship-order')\nfor s in reversed(done): print('compensate',s)",
    quiz: [
      {
        questionAr: "شحن فشل بعد دفع وحجز مخزون في Saga. التعامل الصحيح؟",
        questionEn:
          "Shipping fails after payment and inventory reservation in a saga. Correct handling?",
        optionsAr: [
          "محمو تاريخ الدفع والحجز صامتًا",
          "تعويضات عكسية: تحرير مخزون واسترداد دفع وإلغاء طلب",
          "ترك طلب مدفوع بلا شحن ولا إشعار",
          "إعادة شحن بلا حد للأبد",
        ],
        optionsEn: [
          "Silently erase payment and reservation history",
          "Reverse compensations: release inventory, refund payment, cancel order",
          "Leave paid order unshipped with no notice",
          "Retry shipping unboundedly forever",
        ],
        answer: 1,
        explanationAr:
          "تعويض معلن يبقي تاريخًا قابلًا لتدقيق وعميلًا مفهوم الحالة.",
        explanationEn:
          "Declared compensation keeps auditable history and understandable customer state.",
      },
      {
        questionAr: "رسالة سامة تعلّق قسم فوترة. نمط ناضج؟",
        questionEn: "Poison message hangs a billing partition. Mature pattern?",
        optionsAr: [
          "محاولات لا نهائية حتى تنجح بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
          "حذف كل رسائل القسم",
          "محاولات محدودة بتراجع ثم DLQ مراقبة ومراجعة وإعادة آمنة",
          "تجاهل صامت بلا سجل",
        ],
        optionsEn: [
          "Infinite retries until success regardless of data sensitivity and operating cost",
          "Delete all partition messages",
          "Bounded retries with backoff, monitored reviewed DLQ, safe replay",
          "Silent ignoring with no record",
        ],
        answer: 2,
        explanationAr: "عزل مع سياق وتنبيه يحمي قسمًا وبيانات معًا.",
        explanationEn:
          "Isolation with context and alert protects partition and data together.",
      },
      {
        questionAr:
          "عملية Saga طويلة بحالات وتعويضات كثيرة وسؤال أين توقف متكرر. تنسيق أنسب؟",
        questionEn:
          "Long saga, many states/compensations, frequent where-stopped question. Best coordination?",
        optionsAr: [
          "رقصي بلا أي تتبع دون حاجة لأي ضبط أو مراقبة لاحقة",
          "أحداث بلا مالك",
          "حذف تعويضات",
          "مركزي Orchestration بحالة صريحة",
        ],
        optionsEn: [
          "Choreography with no tracing with no need for any later tuning or monitoring",
          "Ownerless events",
          "Deleting compensations",
          "Orchestration with explicit state",
        ],
        answer: 3,
        explanationAr: "منسق صريح يجعل حالة عملية معقدة قابلة لإجابة وتدقيق.",
        explanationEn:
          "Explicit coordinator makes complex process state answerable and auditable.",
      },
      {
        questionAr: "استرداد دفع تعويضي وصل مرتين. حماية إلزامية؟",
        questionEn:
          "Compensating payment refund arrives twice. Mandatory protection?",
        optionsAr: [
          "مفتاح عدم تكرار وقيد فريد يمنع دفعًا ثانيًا",
          "دفع مرتين لأن رسالة تكررت",
          "حذف حساب عميل",
          "إيقاف كل Saga مستقبلًا",
        ],
        optionsEn: [
          "Idempotency key and unique constraint preventing second payment",
          "Pay twice because message repeated",
          "Delete customer account",
          "Stop all future sagas",
        ],
        answer: 0,
        explanationAr: "تعويضات Saga عديمة تكرار كخطواتها تمامًا.",
        explanationEn:
          "Saga compensations are idempotent exactly like their steps.",
      },
    ],
  },
  {
    slug: "capstone-event-driven-order-pipeline",
    titleAr:
      "المشروع الختامي: خط طلبات مدفوع بالأحداث بمخطط وعدم تكرار وقائمة ميتة ومراقبة",
    titleEn:
      "Capstone: event-driven order pipeline with schema, idempotency, DLQ, and monitoring",
    summaryAr:
      "مشروع تخرج الكورس: تصميم وبناء محاكاة كاملة لخط طلبات إنتاجي الشكل — موضوعات ومخططات وOutbox ومجموعات وSaga وقائمة ميتة ومراقبة تأخر — بسلم تقييم 100 نقطة.",
    summaryEn:
      "Course capstone: design and build a complete production-shaped order pipeline simulation — topics, schemas, outbox, groups, saga, DLQ, and lag monitoring — with a 100-point rubric.",
    duration: "180 دقيقة",
    source: "https://kafka.apache.org/documentation/",
    prerequisitesAr: [
      "دروس الكورس كلها من أحداث لأمن وتشغيل ومعمارية.",
      "مشروعا وحدة 1 ووحدة 2 ومحاكاتهما.",
    ],
    prerequisitesEn: [
      "All course lessons from events to security, operations, architecture.",
      "Unit 1 and Unit 2 projects and their simulations.",
    ],
    objectivesAr: [
      "تصميم معمارية خط طلبات كاملة بمبرر لكل قرار رئيسي.",
      "بناء محاكاة تعمل: Outbox ومنتج ومجموعات وDLQ وتنبيه تأخر.",
      "تطبيق مخطط مرقّم وأثر عديم تكرار وأمن أقل امتياز في تصميم.",
      "توثيق تشغيل: مؤشرات وتنبيهات وسعة وخطة استرداد وحدود تحقق.",
      "تقييم ذاتي بسلم 100 نقطة مع أدلة لكل بند.",
    ],
    objectivesEn: [
      "Design a complete order-pipeline architecture justifying every major decision.",
      "Build a working simulation: outbox, producer, groups, DLQ, lag alert.",
      "Apply versioned schema, idempotent effect, and least-privilege security in design.",
      "Document operations: indicators, alerts, capacity, recovery plan, verification limits.",
      "Self-assess with a 100-point rubric with evidence per item.",
    ],
    explanationAr: [
      "المشروع الختامي يجمع الكورس في نظام واحد: متجر يستقبل طلبات، يدفع، يحجز مخزونًا، يشحن، يفوتر، يحلل، وينبه عند فشل أو تأخر. معماريتك: تطبيق طلبات يكتب طلبًا وحدث Outbox بمعاملة واحدة، ناشر CDC ينشر order-created بمخطط Avro مرقّم لمفتاح customer_id، موضوعات orders وpayments منفصلة حساسية، ستة أقسام وثلاث نسخ وحد أدنى متزامن اثنتان واحتفاظ مبرر، مجموعات فوترة وشحن وتحليل مستقلة، Saga رقصية أو مركزية مبررة لخطوات دفع وحجز وشحن وتعويضاتها، DLQ مراقبة لكل مستهلك مهم، وأمن TLS ومصادقة وACLs أقل امتياز لكل خدمة.",
      "المحاكاة التالية قلب قابل للتشغيل: Outbox ينشر، فوترة عديمة تكرار، شحن يعزل فاسدًا، ومراقب تأخر ينبه عند نمو. ليست عنقود Kafka حقيقيًا ولا تدعي ذلك؛ تثبت منطق تصميم وسيناريوهات فشل، بينما أداء عنقود وموت وسيط وحمل ذروة خطوات تحقق لاحقة موثقة. وسّعها بخدمة تحليل وسيناريو تعويض Saga وحدث متأخر حتى تغطي سلم التقييم كاملًا.",
      "وثيقة مشروعك تسلم مع المحاكاة: خريطة أحداث ومالكون ومخططات، جدول قرارات بمبررات وبدائل مرفوضة، حساب سعة وتخزين، مؤشرات وتنبيهات بمالك وخطوة أولى، خطة استرداد بـRTO وRPO وتمرين فشل، وقائمة حدود تحقق صادقة. مهندس يقدم كودًا بلا وثيقة قرارات يترك فريقًا يخمن أسباب أرقامه عند أول حادث؛ وثيقتك هي ما يجعل مشروعك قابلًا لتشغيل وصيانة وتدقيق.",
      "سلم التقييم 100 نقطة يوزع: تصميم أحداث وموضوعات ومفاتيح 15، مخططات وتوافق 10، منتج وضمانات وOutbox 15، مستهلكون ومجموعات وأثر عديم تكرار وDLQ 15، Saga وتعويضات 10، أمن 10، مراقبة وسعة وتنبيهات 10، استرداد وحدود تحقق 5، محاكاة تعمل وسيناريوهات فشل مختبرة 10. قيّم نفسك بأدلة: كل بند يشير لسطر محاكاة أو فقرة وثيقة، لا انطباع عام. ما دون 85 راجع بنوده الناقصة قبل اعتبار نفسك جاهزًا لمشروع إنتاجي حقيقي بمرافقة فريق خبرة.",
    ],
    explanationEn: [
      "The capstone combines the course in one system: a store taking orders, paying, reserving inventory, shipping, billing, analysing, and alerting on failure or lag. Your architecture: order app writes order and outbox event in one transaction; CDC publisher publishes order-created with versioned Avro schema keyed by customer_id; orders and payments topics separated by sensitivity; six partitions, three replicas, minimum ISR two, justified retention; independent billing, shipping, and analytics groups; justified choreographed or orchestrated saga for payment, reservation, shipping and compensations; monitored DLQ per important consumer; TLS, authentication, and least-privilege ACLs per service.",
      "The following simulation is a runnable core: outbox publishes, billing is idempotent, shipping isolates corrupt events, and a lag monitor alerts on growth. It is not a real Kafka cluster and does not claim to be; it proves design logic and failure scenarios, while cluster performance, broker death, and peak load are documented later verification steps. Extend it with an analytics service, a saga compensation scenario, and a late event to cover the full rubric.",
      "Your project document ships with the simulation: event map, owners, and schemas; decisions table with justifications and rejected alternatives; capacity and storage calculation; indicators and alerts with owner and first step; recovery plan with RTO, RPO, and failure drill; and an honest verification-limits list. An engineer delivering code without a decisions document leaves a team guessing why numbers exist at the first incident; your document makes the project operable, maintainable, and auditable.",
      "The 100-point rubric distributes: event/topic/key design 15, schemas and compatibility 10, producer/guarantees/outbox 15, consumers/groups/idempotent effect/DLQ 15, saga and compensations 10, security 10, monitoring/capacity/alerts 10, recovery and verification limits 5, working simulation and tested failure scenarios 10. Assess yourself with evidence: each item points to a simulation line or document paragraph, not general impression. Below 85, revisit missing items before considering yourself ready for a real production project alongside an experienced team.",
    ],
    sections: [
      {
        title: {
          ar: "المحاكاة الختامية: Outbox وفوترة وشحن وقائمة ميتة ومراقب تأخر",
          en: "Capstone simulation: outbox, billing, shipping, DLQ, lag monitor",
        },
        paragraphs: {
          ar: [
            "طلبان سليمان أحدهما مكرر النشر وواحد فاسد للشحن. فوترة لا تكرر، شحن يعزل فاسدًا، ومراقب تأخر يحسب نموًا وينبه. تتبع كل رسالة من Outbox لمصيرها.",
          ],
          en: [
            "Two healthy orders, one republished duplicate, and one corrupt for shipping. Billing does not duplicate, shipping isolates corrupt, lag monitor computes growth and alerts. Trace each message from outbox to its fate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خط طلبات ختامي صغير: Outbox وفوترة وشحن وDLQ وتأخر\noutbox = ["order-created:42", "order-created:43", "order-created:42", "order:BAD"]\nbilled, shipped, dlq = set(), [], []\nfor event in outbox:\n    print("publisher sends", event)\n    if "BAD" in event:\n        dlq.append(event)\n        print("shipping isolates corrupt -> DLQ")\n        continue\n    if event in billed:\n        print("billing skips duplicate", event)\n    else:\n        billed.add(event)\n        print("billing charges", event)\n    if event not in shipped:\n        shipped.append(event)\nprint("shipped:", shipped)\nprint("dead letter queue:", dlq)\nlag_samples = [10, 40, 90, 160]\nprint("lag growth:", lag_samples[-1] - lag_samples[0], "-> alert team")',
          explanation: {
            ar: "تكرار نشر Outbox عولج بفوترة عديمة تكرار وشحن لا يكرر، وفاسد عزل بلا إيقاف خط، وتأخر نامٍ نبه فريقًا. هذه سيناريوهات فشل صغيرة يجب أن يختبرها كل خط إنتاجي بشكل أكبر على عنقود حقيقي.",
            en: "Outbox republication was handled by idempotent billing and non-duplicating shipping; corrupt was isolated without halting the pipeline; growing lag alerted the team. These miniature failure scenarios must be tested at larger scale on a real cluster by every production pipeline.",
          },
          expectedOutput:
            "publisher sends order-created:42\nbilling charges order-created:42\npublisher sends order-created:43\nbilling charges order-created:43\npublisher sends order-created:42\nbilling skips duplicate order-created:42\npublisher sends order:BAD\nshipping isolates corrupt -> DLQ\nshipped: ['order-created:42', 'order-created:43']\ndead letter queue: ['order:BAD']\nlag growth: 150 -> alert team",
        },
      },
      {
        title: {
          ar: "سلم تقييم 100 نقطة بأدلة",
          en: "100-point rubric with evidence",
        },
        paragraphs: {
          ar: [
            "قيّم كل بند بدليل محدد من محاكاتك ووثيقتك. بند بلا دليل صفر مهما بدا مفهومًا في رأسك؛ التقييم المهني يقيس ما سلمته لا ما نويت تسليمه.",
          ],
          en: [
            "Assess each item with specific evidence from your simulation and document. An item without evidence scores zero however understood it feels in your head; professional assessment measures what you delivered, not intended.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# سلم تقييم مشروع ختامي يجمع مئة نقطة\nrubric = {\n    "events topics keys": 15,\n    "schemas compatibility": 10,\n    "producer guarantees outbox": 15,\n    "consumers idempotency dlq": 15,\n    "saga compensations": 10,\n    "security least privilege": 10,\n    "monitoring capacity alerts": 10,\n    "recovery verification limits": 5,\n    "working simulation failure tests": 10,\n}\nfor item, points in rubric.items():\n    print(item, points)\nprint("total", sum(rubric.values()))',
          explanation: {
            ar: "توزيع يعكس أولويات إنتاج: تصميم وضمانات ومستهلكون أثقل بنود، واسترداد وحدود تحقق حاضرة لا منسية. عدّل توزيعًا لفريقك إن وثقت سببًا، وحافظ على مجموع مئة وأدلة لكل بند.",
            en: "Distribution reflects production priorities: design, guarantees, and consumers heaviest; recovery and verification limits present, not forgotten. Adjust distribution for your team with documented reason, keeping total one hundred and evidence per item.",
          },
          expectedOutput:
            "events topics keys 15\nschemas compatibility 10\nproducer guarantees outbox 15\nconsumers idempotency dlq 15\nsaga compensations 10\nsecurity least privilege 10\nmonitoring capacity alerts 10\nrecovery verification limits 5\nworking simulation failure tests 10\ntotal 100",
        },
      },
      {
        title: {
          ar: "قرارات ختامية وحدود تحقق",
          en: "Capstone decisions and verification limits",
        },
        paragraphs: {
          ar: [
            "جدول قراراتك النهائي يربط كل اختيار رئيسي بمبرره وبديله المرفوض وحد تحققه. هذا الجدول مع خريطة أحداث وسلّم تقييم بأدلة هو تسليم مشروعك، لا محاكاة وحدها.",
          ],
          en: [
            "Your final decisions table links each major choice to justification, rejected alternative, and verification limit. This table with event map and evidence rubric is your project delivery, not simulation alone.",
          ],
        },
        table: {
          title: {
            ar: "قرارات مشروع ختامي",
            en: "Capstone decisions",
          },
          headers: {
            ar: ["القرار", "الاختيار", "المبرر وحد التحقق"],
            en: ["Decision", "Choice", "Justification and verification limit"],
          },
          rows: [
            {
              cellsAr: [
                "نشر أحداث طلب",
                "Outbox + ناشر CDC",
                "لا كتابة مزدوجة؛ تكرار نشر يعالج بعدم تكرار مستهلك",
              ],
              cellsEn: [
                "Order event publishing",
                "Outbox + CDC publisher",
                "No dual write; republication handled by consumer idempotency",
              ],
            },
            {
              cellsAr: [
                "مفتاح وأقسام ونسخ",
                "customer_id، 6 أقسام، 3 نسخ، حد أدنى 2",
                "ترتيب عميل وتوازٍ ومتانة؛ حمل حقيقي لم يختبر بعد",
              ],
              cellsEn: [
                "Key, partitions, replicas",
                "customer_id, 6 partitions, 3 replicas, min ISR 2",
                "Customer order, parallelism, durability; real load untested yet",
              ],
            },
            {
              cellsAr: [
                "تنسيق دفع وحجز وشحن",
                "Saga مبررة بتعويضات عديمة تكرار",
                "حالات وسيطة معلنة؛ فشل منطقة لم يختبر فعليًا",
              ],
              cellsEn: [
                "Payment/reservation/shipping coordination",
                "Justified saga, idempotent compensations",
                "Declared intermediate states; zone failure not actually tested",
              ],
            },
            {
              cellsAr: [
                "أمن ومراقبة",
                "TLS ومصادقة وACLs وتأخر وDLQ منبهة",
                "أقل امتياز وإنذار مبكر؛ اختبار رفض وتمرين فشل قبل إطلاق",
              ],
              cellsEn: [
                "Security and monitoring",
                "TLS, auth, ACLs, alerted lag and DLQ",
                "Least privilege and early warning; denial test and failure drill before launch",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "دليل لكل بند تقييم",
            en: "Evidence for every rubric item",
          },
          body: {
            ar: "كل بند سلم يشير لسطر محاكاة أو فقرة وثيقة؛ بند بلا دليل صفر حتى يبنى ويسلم فعلًا.",
            en: "Every rubric item points to a simulation line or document paragraph; an item without evidence is zero until actually built and delivered.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاكاة ناجحة تدعي جاهزية إنتاج",
          en: "Successful simulation claiming production readiness",
        },
        body: {
          ar: "محاكاة تثبت منطقًا وسيناريوهات، لا أداء عنقود وموت وسيط وحمل ذروة وأمنًا مختبرًا برفض فعلي؛ حدود تحقق مكتوبة جزء من تسليم مهني.",
          en: "Simulation proves logic and scenarios, not cluster performance, broker death, peak load, and security tested by actual denial; written verification limits are part of professional delivery.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تقييم ذاتي بلا أدلة",
          en: "Self-assessment without evidence",
        },
        body: {
          ar: "نقاط سلم بلا إشارة لسطر محاكاة أو فقرة وثيقة انطباع لا تقييم؛ كل بند دليل أو صفر حتى يبنى.",
          en: "Rubric points without pointing to a simulation line or document paragraph are impression, not assessment; every item has evidence or zero until built.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "وثيقة قرارات غائبة",
          en: "Missing decisions document",
        },
        body: {
          ar: "كود بلا أسباب أرقام وبدائل مرفوضة يترك فريقًا يخمن عند أول حادث؛ وثّق قرارًا ومبررًا وحد تحقق لكل اختيار رئيسي.",
          en: "Code without reasons for numbers and rejected alternatives leaves a team guessing at the first incident; document decision, justification, and verification limit per major choice.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين ختامي: وسّع المحاكاة بتحليل وتعويض",
          en: "Capstone exercise: extend simulation with analytics and compensation",
        },
        prompt: {
          ar: "أضف مجموعة تحليل تعد طلبات، وسيناريو فشل شحن بعد دفع يطلق تعويض استرداد، وحدثًا متأخرًا بسياسة معلنة. شغل ووثق مخرجات وسيناريوهات.",
          en: "Add an analytics group counting orders, a shipping-failure-after-payment scenario launching refund compensation, and a late event with declared policy. Run and document outputs and scenarios.",
        },
        requirements: {
          ar: [
            "ثلاث إضافات تعمل فعليًا بالمحاكاة.",
            "توثيق سيناريو ومخرج متوقع لكل إضافة.",
          ],
          en: [
            "Three additions actually working in simulation.",
            "Documented scenario and expected output per addition.",
          ],
        },
        hint: {
          ar: "تحليل مجموعة مستقلة، تعويض حدث عكسي، متأخر تحديث أو مخرج جانبي معلن.",
          en: "Analytics independent group; compensation reverse event; late update or declared side output.",
        },
        solution: {
          language: "python",
          code: '# توسيع ختامي: تحليل وتعويض وحدث متأخر\norders = ["order:42", "order:43"]\nprint("analytics counted orders:", len(orders))\nprint("shipping failed after payment -> compensate refund-payment:42")\nprint("late event order:41 -> side output for review, policy declared")',
          explanation: {
            ar: "ثلاثة سيناريوهات تغطي استقلال مجموعات وSaga وتأخرًا بسياسة معلنة.",
            en: "Three scenarios covering group independence, saga, and declared lateness policy.",
          },
        },
      },
      {
        title: {
          ar: "تمرين ختامي: قيّم مشروعك بالسلم",
          en: "Capstone exercise: assess your project by the rubric",
        },
        prompt: {
          ar: "امنح نفسك نقاط كل بند بسلم 100 مع دليل سطر أو فقرة لكل بند، وحدد بندين أضعف وخطة إصلاحهما قبل أي إطلاق.",
          en: "Award yourself each rubric item's points with line or paragraph evidence per item, and identify your two weakest items and a fix plan before any launch.",
        },
        requirements: {
          ar: [
            "نقاط ودليل لكل بند من تسعة.",
            "بندان أضعف وخطة إصلاح بموعد ومالك.",
          ],
          en: [
            "Points and evidence for all nine items.",
            "Two weakest items and fix plan with date and owner.",
          ],
        },
        hint: {
          ar: "بند بلا دليل صفر حتى تبنيه وتسلمه.",
          en: "Item without evidence is zero until built and delivered.",
        },
        solution: {
          language: "python",
          code: '# تقييم ذاتي بأدلة وخطة إصلاح أضعف بندين\nscores = {"design": 13, "schemas": 8, "outbox": 14, "consumers": 13,\n          "saga": 8, "security": 7, "monitoring": 8, "recovery": 3, "simulation": 9}\nprint("total score:", sum(scores.values()), "/ 100")\nweakest = sorted(scores, key=scores.get)[:2]\nprint("weakest items to fix first:", weakest)',
          explanation: {
            ar: "أرقام نموذجية لشكل تقييم؛ نقاطك الحقيقية بأدلة مشروعك أنت لا بهذا المثال.",
            en: "Model numbers for assessment shape; your real points come from your project's evidence, not this example.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي منظومة: أحداث ومخططات وOutbox ومجموعات وSaga وأمن ومراقبة.",
      "محاكاة تعمل تثبت منطقًا وسيناريوهات فشل لا جاهزية عنقود حقيقي.",
      "وثيقة قرارات وخريطة أحداث وسعة واسترداد جزء من تسليم مهني.",
      "سلم 100 نقطة بأدلة لكل بند، وبند بلا دليل صفر حتى يبنى.",
      "حدود تحقق صادقة وخطة اختبار حمل وفشل وأمن قبل إطلاق حقيقي.",
      "جاهزية إنتاج حقيقية عمل فريق خبرة بمراجعة وتمرين فشل لا مشروع فردي وحده.",
    ],
    takeawaysEn: [
      "Capstone is a system: events, schemas, outbox, groups, saga, security, monitoring.",
      "Working simulation proves logic and failure scenarios, not real-cluster readiness.",
      "Decisions document, event map, capacity, and recovery are part of professional delivery.",
      "100-point rubric with evidence per item; item without evidence is zero until built.",
      "Honest verification limits and load/failure/security test plan before real launch.",
      "Real production readiness is experienced-team work with review and failure drills, not a solo project alone.",
    ],
    glossary: [
      {
        term: "المشروع الختامي (Capstone)",
        definition: {
          ar: "مشروع متكامل يجمع مهارات كورس في نظام واحد مقيّم.",
          en: "Integrated project combining course skills in one assessed system.",
        },
      },
      {
        term: "سلم التقييم (Rubric)",
        definition: {
          ar: "بنود نقاط معلنة تقيم عملًا بأدلة لكل بند.",
          en: "Declared point items assessing work with evidence per item.",
        },
      },
      {
        term: "خريطة الأحداث (Event Map)",
        definition: {
          ar: "وثيقة أحداث ومنتجين ومستهلكين ومالكين ومخططات.",
          en: "Document of events, producers, consumers, owners, schemas.",
        },
      },
      {
        term: "حدود التحقق (Verification Limits)",
        definition: {
          ar: "ما لم يختبر فعليًا وخطة اختباره قبل اعتماد إنتاجي.",
          en: "What was not actually tested and its test plan before production reliance.",
        },
      },
      {
        term: "وثيقة قرارات (Decisions Document)",
        definition: {
          ar: "سجل اختيارات ومبررات وبدائل مرفوضة وحدود تحقق.",
          en: "Record of choices, justifications, rejected alternatives, verification limits.",
        },
      },
      {
        term: "جاهزية إنتاج (Production Readiness)",
        definition: {
          ar: "اكتمال تصميم وبناء واختبار وتشغيل وأمن واسترداد لنظام حقيقي.",
          en: "Completeness of design, build, test, operations, security, recovery for a real system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# خط ختامي: نشر وفوترة عديمة تكرار وعزل فاسد\nfor e in ['order:42','order:42','order:BAD']:\n    print(e,'->','DLQ' if 'BAD' in e else 'billed once / duplicate skipped')",
    quiz: [
      {
        questionAr:
          "ناشر Outbox أعاد نشر order-created:42. فوترة صحيحة التصميم؟",
        questionEn:
          "Outbox publisher republishes order-created:42. Correctly designed billing?",
        optionsAr: [
          "تفوتر مرتين لأن رسالة وصلت مرتين",
          "تتخطى تكرارًا بمفتاح عدم تكرار وقيد فريد",
          "توقف مجموعة فوترة نهائيًا",
          "تحذف موضوع طلبات",
        ],
        optionsEn: [
          "Bills twice because message arrived twice",
          "Skips duplicate via idempotency key and unique constraint",
          "Stops billing group forever",
          "Deletes orders topic",
        ],
        answer: 1,
        explanationAr: "نشر على الأقل مرة يقابل أثرًا عديم تكرار عند مستهلك.",
        explanationEn:
          "At-least-once publishing meets idempotent consumer effect.",
      },
      {
        questionAr: "محاكاة ختامية نجحت بكل سيناريوهاتها. ما لم يثبت بعد؟",
        questionEn:
          "Capstone simulation passed all scenarios. What remains unproven?",
        optionsAr: [
          "منطق عزل فاسد أساسي",
          "منع فوترة مكررة منطقيًا",
          "أداء عنقود حقيقي وموت وسيط وحمل ذروة وأمن برفض فعلي",
          "استقلال مجموعات منطقيًا",
        ],
        optionsEn: [
          "Basic corrupt isolation logic",
          "Logical duplicate-billing prevention",
          "Real cluster performance, broker death, peak load, security by actual denial",
          "Logical group independence",
        ],
        answer: 2,
        explanationAr: "محاكاة منطق لا بديل اختبار عنقود وحمل وفشل وأمن.",
        explanationEn:
          "Logic simulation does not replace cluster, load, failure, and security testing.",
      },
      {
        questionAr:
          "بند سلم تقييم تفهمه جيدًا لكن بلا محاكاة أو وثيقة تسلمه. نقاطه؟",
        questionEn:
          "Rubric item you understand well but deliver no simulation or document for it. Its points?",
        optionsAr: [
          "كاملة لحسن فهمك",
          "نصف نقاط تقديرًا",
          "تؤجل بلا أثر في مجموع بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
          "صفر حتى يبنى ويسلم بدليل",
        ],
        optionsEn: [
          "Full for good understanding",
          "Half points as appreciation",
          "Deferred with no total effect regardless of data sensitivity and operating cost",
          "Zero until built and delivered with evidence",
        ],
        answer: 3,
        explanationAr: "تقييم مهني يقيس مسلمًا بدليل لا نية وفهمًا داخليًا.",
        explanationEn:
          "Professional assessment measures delivered evidence, not intention and internal understanding.",
      },
      {
        questionAr: "تسليم مشروع ختامي مهني كامل يشمل؟",
        questionEn: "Complete professional capstone delivery includes?",
        optionsAr: [
          "محاكاة تعمل ووثيقة قرارات وخريطة أحداث وسعة واسترداد وحدود تحقق وسلّم بأدلة",
          "كود فقط بلا أي وثيقة",
          "أرقام إعدادات بلا مبررات",
          "ادعاء جاهزية إنتاج بلا اختبار عنقود دون حاجة لأي ضبط أو مراقبة لاحقة بصرف النظر عن حساسية البيانات وكلفتها التشغيلية",
        ],
        optionsEn: [
          "Working simulation, decisions document, event map, capacity, recovery, verification limits, evidence rubric",
          "Code only with no document",
          "Setting numbers without justifications",
          "Production-readiness claim without cluster testing with no need for any later tuning or monitoring regardless of data sensitivity and operating cost",
        ],
        answer: 0,
        explanationAr: "منظومة تسليم قابلة لتشغيل وصيانة وتدقيق لا كود وحده.",
        explanationEn:
          "A delivery system operable, maintainable, auditable — not code alone.",
      },
    ],
  },
];
