import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive simulations for the System Design course, keyed by
 * `system-design/<lesson-slug>` as `getLessonInteractive` expects.
 * The mandatory first-lesson interactive plus scaling and capstone.
 */
export const systemDesignLessonInteractives: Record<string, LessonInteractive> =
  {
    "system-design/what-is-system-design": {
      title: {
        ar: "محاكاة: رحلة طلب في نظام مقهى (Request Journey)",
        en: "Simulation: a request journey in a café system",
      },
      intro: {
        ar: "تتبّع طلب قهوة من هاتف الزبون عبر الخادم إلى قاعدة البيانات وعودة الرد، وانقر كل مكوّن لترى دوره. ثم تخيل عشرة آلاف زبون في اللحظة نفسها.",
        en: "Follow a coffee order from the customer's phone through the server to the database and back, clicking each component to see its role. Then imagine ten thousand customers at the same moment.",
      },
      layout: "flow",
      nodes: [
        {
          id: "client",
          label: { ar: "العميل (Client)", en: "Client" },
          role: {
            ar: "تطبيق الزبون يرسل الطلب",
            en: "Customer app sends the request",
          },
          detail: {
            ar: "ما يلمسه المستخدم: هاتف أو متصفح. يرسل طلبًا (Request) مثل «قهوة عربية» وينتظر الرد، ولا يحفظ الطلبات بنفسه.",
            en: "What the user touches: phone or browser. It sends a request such as 'Arabic coffee' and waits for the response; it does not store orders itself.",
          },
          examples: ["تطبيق هاتف", "متصفح", "طلب"],
          hue: 210,
        },
        {
          id: "server",
          label: { ar: "الخادم (Server)", en: "Server" },
          role: {
            ar: "يستقبل وينفذ المنطق ويرد",
            en: "Receives, runs logic, replies",
          },
          detail: {
            ar: "حاسوب بعيد يستقبل الطلبات: يتحقق من الزبون والسعر والمخزون، ثم يطلب الحفظ من قاعدة البيانات ويرجع الرد للعميل.",
            en: "A distant computer receiving requests: it checks the customer, price, and stock, asks the database to save, and returns the response to the client.",
          },
          examples: ["تحقق", "منطق", "رد"],
          hue: 170,
        },
        {
          id: "database",
          label: { ar: "قاعدة البيانات (Database)", en: "Database" },
          role: {
            ar: "تحفظ الطلب فلا يُنسى",
            en: "Stores the order so it is not forgotten",
          },
          detail: {
            ar: "مكان منظم لحفظ المعلومات: كل طلب صف برقم وحالة. الرد الجميل وحده لا يعني الحفظ؛ القاعدة هي ذاكرة النظام الدائمة.",
            en: "An organized place to store information: each order a row with id and state. A friendly reply alone does not mean saving; the database is the system's durable memory.",
          },
          examples: ["صف طلب", "حالة", "رقم فريد"],
          hue: 140,
        },
        {
          id: "crowd",
          label: { ar: "الزحام (Load)", en: "Crowd (Load)" },
          role: {
            ar: "عشرة آلاف طلب في الدقيقة",
            en: "Ten thousand requests a minute",
          },
          detail: {
            ar: "حين يشتهر المقهى ينهار خادم واحد تحت الطابور وتُسأل القاعدة عن القائمة آلاف المرات. بقية الكورس إجابات: خوادم أكثر وذاكرة مؤقتة وطوابير ونسخ.",
            en: "When the café goes viral, one server collapses under the queue and the database is asked for the menu thousands of times. The rest of the course answers: more servers, cache, queues, replicas.",
          },
          examples: ["طابور", "بطء", "توسع"],
          hue: 20,
        },
      ],
      steps: [
        {
          title: { ar: "1 · الزبون يطلب", en: "1 · Customer orders" },
          body: {
            ar: "يضغط الزبون زر الطلب فيرسل العميل طلبًا إلى الخادم.",
            en: "The customer taps order and the client sends a request to the server.",
          },
          nodeIndex: 0,
          payload: "POST /orders",
        },
        {
          title: { ar: "2 · الخادم يتحقق", en: "2 · Server checks" },
          body: {
            ar: "يتحقق الخادم من الهوية والسعر والمخزون قبل أي حفظ.",
            en: "The server checks identity, price, and stock before saving anything.",
          },
          nodeIndex: 1,
          payload: "validate",
        },
        {
          title: { ar: "3 · القاعدة تحفظ", en: "3 · Database saves" },
          body: {
            ar: "يُحفظ الطلب صفًا برقم فريد وحالة «جديد».",
            en: "The order is saved as a row with a unique id and 'new' state.",
          },
          nodeIndex: 2,
          payload: "INSERT order",
        },
        {
          title: { ar: "4 · الرد يعود", en: "4 · Response returns" },
          body: {
            ar: "يصل الزبون تأكيد برقم طلبه؛ اكتملت الرحلة.",
            en: "The customer receives confirmation with the order number; the journey completes.",
          },
          nodeIndex: 0,
          payload: "201 Created",
        },
        {
          title: { ar: "5 · ثم يأتي الزحام", en: "5 · Then the crowd arrives" },
          body: {
            ar: "عشرة آلاف زبون معًا: أين ينهار النظام أولًا؟ هذا سؤال الكورس كله.",
            en: "Ten thousand customers at once: where does the system break first? That is the whole course's question.",
          },
          nodeIndex: 3,
          payload: "10,000 req/min",
        },
      ],
    },
    "system-design/scaling-and-load-balancing": {
      title: {
        ar: "محاكاة: موازن حمل يوزع الطلبات (Load Balancer)",
        en: "Simulation: a load balancer distributing requests",
      },
      intro: {
        ar: "طلبات تصل بوابة واحدة فتتوزع على ثلاثة خوادم بلا حالة، وخادم يسقط فيخرجه فحص الصحة دون أن يشعر الزبائن.",
        en: "Requests arrive at one gateway and spread over three stateless servers; one server falls and health checks remove it without customers noticing.",
      },
      layout: "flow",
      nodes: [
        {
          id: "balancer",
          label: { ar: "موازن الحمل (Load Balancer)", en: "Load Balancer" },
          role: {
            ar: "بوابة توزع وتراقب الصحة",
            en: "Gateway distributing and health-checking",
          },
          detail: {
            ar: "يستقبل كل الطلبات ويوزعها بالتناوب أو للأقل انشغالًا، ويخرج الخادم المعطّل من التوزيع حتى يعود.",
            en: "Receives all requests and distributes round-robin or to the least busy, removing broken servers from rotation until they recover.",
          },
          examples: ["تناوب", "فحص صحة", "بوابة"],
          hue: 210,
        },
        {
          id: "server-a",
          label: {
            ar: "خادم أ بلا حالة (Stateless)",
            en: "Stateless server A",
          },
          role: { ar: "يخدم أي زبون", en: "Serves any customer" },
          detail: {
            ar: "لا يحتفظ بجلسة أو ملف محلي؛ الجلسات والملفات في مخزن مشترك، فلا يهم أي خادم يستقبل الطلب التالي.",
            en: "Keeps no local session or file; sessions and files live in shared storage, so any server can take the next request.",
          },
          examples: ["بلا حالة", "جلسة مشتركة"],
          hue: 170,
        },
        {
          id: "server-b",
          label: { ar: "خادم ب يسقط (Failure)", en: "Server B falls" },
          role: {
            ar: "فحص الصحة يخرجه فورًا",
            en: "Health check removes it at once",
          },
          detail: {
            ar: "عطل جهاز واحد لا يسقط النظام؛ الطلبات تتوزع على الباقين، وهذا جوهر التوسع الأفقي.",
            en: "One machine's failure does not fell the system; requests spread over the rest—the essence of horizontal scaling.",
          },
          examples: ["عطل", "تجاوز", "استمرار"],
          hue: 20,
        },
        {
          id: "shared",
          label: { ar: "مخزن مشترك (Shared Store)", en: "Shared store" },
          role: {
            ar: "جلسات وملفات وقاعدة بيانات",
            en: "Sessions, files, database",
          },
          detail: {
            ar: "الحالة المشتركة خارج الخوادم شرط التقاسم، لكنها قد تصبح الاختناق التالي فتحتاج ذاكرة ونسخ قراءة.",
            en: "Shared state outside servers enables sharing, but may become the next bottleneck needing cache and read replicas.",
          },
          examples: ["جلسات", "ملفات", "قاعدة"],
          hue: 140,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · طلبات تصل البوابة",
            en: "1 · Requests reach the gateway",
          },
          body: {
            ar: "كل الزبائن يعرفون عنوانًا واحدًا: موازن الحمل.",
            en: "All customers know one address: the load balancer.",
          },
          nodeIndex: 0,
          payload: "requests",
        },
        {
          title: {
            ar: "2 · توزيع بالتناوب",
            en: "2 · Round-robin distribution",
          },
          body: {
            ar: "طلب لخادم أ وآخر لب وثالث لج، بالتناوب العادل.",
            en: "One request to A, next to B, third to C, in fair rotation.",
          },
          nodeIndex: 1,
          payload: "round robin",
        },
        {
          title: { ar: "3 · خادم ب يسقط", en: "3 · Server B falls" },
          body: {
            ar: "فحص الصحة يكتشف العطل ويخرجه من التوزيع فورًا.",
            en: "Health checks detect the failure and remove it from rotation at once.",
          },
          nodeIndex: 2,
          payload: "health check ✗",
        },
        {
          title: { ar: "4 · الباقون يكملون", en: "4 · The rest carry on" },
          body: {
            ar: "الجلسات في مخزن مشترك فلا يفقد زبون تسجيل دخوله.",
            en: "Sessions are in shared storage, so no customer loses their login.",
          },
          nodeIndex: 3,
          payload: "shared sessions",
        },
      ],
    },
    "system-design/capstone-design-complete-system": {
      title: {
        ar: "محاكاة: معمارية منصة تعليم كاملة (Capstone Architecture)",
        en: "Simulation: a complete learning-platform architecture",
      },
      intro: {
        ar: "جولة في تصميم مشروعك الختامي: متعلم يفتح درسًا فيمر ببوابة وذاكرة وقاعدة تقدم وفيديو عبر CDN، وكل قرار له مقايضة مبررة.",
        en: "A tour of your capstone design: a learner opens a lesson through gateway, cache, progress database, and CDN video—every decision with a justified trade-off.",
      },
      layout: "flow",
      nodes: [
        {
          id: "gateway",
          label: { ar: "بوابة API (Gateway)", en: "API Gateway" },
          role: {
            ar: "هوية وحد معدل وتوجيه",
            en: "Identity, rate limit, routing",
          },
          detail: {
            ar: "مدخل واحد يتحقق من هوية المتعلم ويحد المعدل ويوجه كل طلب لخدمته خلفه.",
            en: "One entrance verifying learner identity, rate-limiting, and routing each request to its service behind it.",
          },
          examples: ["هوية", "429", "توجيه"],
          hue: 210,
        },
        {
          id: "cache-cdn",
          label: { ar: "ذاكرة وCDN (Cache & CDN)", en: "Cache & CDN" },
          role: {
            ar: "دروس وفيديو قرب المتعلم",
            en: "Lessons and video near the learner",
          },
          detail: {
            ar: "كتالوج ودروس قراءة ثقيلة تُجاب من ذاكرة، وفيديو بقطع متكيفة من CDN، فلا تختنق الخوادم والقاعدة.",
            en: "Read-heavy catalog and lessons answer from cache; video streams in adaptive chunks from CDN, so servers and database never choke.",
          },
          examples: ["قائمة دروس", "قطع فيديو"],
          hue: 170,
        },
        {
          id: "progress-db",
          label: { ar: "قاعدة التقدم (Progress DB)", en: "Progress database" },
          role: {
            ar: "اختبارات وبوابات وشهادات باتساق قوي",
            en: "Quizzes, gates, certificates with strong consistency",
          },
          detail: {
            ar: "حسم بوابة 60% وشهادة لا يحتمل خطأ، فاتساق قوي هنا، بينما إعجاب وتعليقات باتساق نهائي مرن.",
            en: "Deciding a 60% gate and a certificate tolerates no error, so strong consistency here, while likes and comments use flexible eventual consistency.",
          },
          examples: ["بوابة 60%", "شهادة"],
          hue: 140,
        },
        {
          id: "queue",
          label: { ar: "طابور إشعارات (Queue)", en: "Notification queue" },
          role: {
            ar: "بريد وتذكير بالخلفية",
            en: "Email and reminders in background",
          },
          detail: {
            ar: "إشعارات وشهادات PDF وتقارير مهام خلفية بمفتاح ثبات، لا تبطئ طلب المتعلم أبدًا.",
            en: "Notifications, PDF certificates, and reports are background jobs with idempotency keys, never slowing the learner's request.",
          },
          examples: ["بريد", "PDF شهادة"],
          hue: 260,
        },
      ],
      steps: [
        {
          title: {
            ar: "1 · متعلم يفتح درسًا",
            en: "1 · Learner opens a lesson",
          },
          body: {
            ar: "الطلب يمر ببوابة تتحقق من الهوية والحد.",
            en: "The request passes a gateway checking identity and limits.",
          },
          nodeIndex: 0,
          payload: "GET /lessons/7",
        },
        {
          title: {
            ar: "2 · درس وفيديو من قرب",
            en: "2 · Lesson and video from nearby",
          },
          body: {
            ar: "نص الدرس من ذاكرة وقطع الفيديو من CDN قريب.",
            en: "Lesson text from cache, video chunks from a nearby CDN.",
          },
          nodeIndex: 1,
          payload: "cache hit",
        },
        {
          title: { ar: "3 · اختبار وبوابة", en: "3 · Quiz and gate" },
          body: {
            ar: "نتيجة الاختبار تُحسم باتساق قوي عند بوابة 60%.",
            en: "The quiz result is decided with strong consistency at the 60% gate.",
          },
          nodeIndex: 2,
          payload: "score ≥ 60%",
        },
        {
          title: {
            ar: "4 · شهادة وإشعار بالخلفية",
            en: "4 · Certificate and notice in background",
          },
          body: {
            ar: "طابور يولد الشهادة ويرسل الإشعار دون انتظار المتعلم.",
            en: "A queue generates the certificate and sends the notice without making the learner wait.",
          },
          nodeIndex: 3,
          payload: "job: certificate",
        },
      ],
    },
  };
