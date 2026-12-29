import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first lesson, keyed by course/lesson slug. */
export const sreLessonInteractives: Record<string, LessonInteractive> = {
  "site-reliability-engineering/what-is-sre-toil-devops": {
    title: {
      ar: "محاكاة: رحلة طلب دفع وموثوقية متجر (Checkout Reliability Journey)",
      en: "Simulation: checkout reliability journey",
    },
    intro: {
      ar: "تتبّع طلب دفع عبر مكونات المتجر، وانقر كل عقدة لترى أثر فشلها على المستخدم وعلاقتها بـToil والموثوقية.",
      en: "Follow a payment request across store components; click each node for user impact and its link to toil and reliability.",
    },
    layout: "flow",
    nodes: [
      {
        id: "user",
        label: {
          ar: "المستخدم (User)",
          en: "User",
        },
        role: {
          ar: "يدفع وينتظر تأكيدًا",
          en: "Pays and awaits confirmation",
        },
        detail: {
          ar: "الموثوقية تقاس من هنا: نجاح رحلة الدفع كاملة لا نبض خادم.",
          en: "Reliability is measured here: whole checkout success, not server heartbeat.",
        },
        examples: ["checkout", "confirmation"],
        hue: 210,
      },
      {
        id: "web",
        label: {
          ar: "واجهة ويب (Web)",
          en: "Web",
        },
        role: {
          ar: "تستقبل طلبًا وتعرض نتيجة",
          en: "Receives request, shows result",
        },
        detail: {
          ar: "فشلها يمنع بدء الرحلة؛ بطؤها تأخير محسوس يقتل تحويلًا.",
          en: "Its failure blocks the journey; slowness is felt latency killing conversion.",
        },
        examples: ["HTTP", "p95"],
        hue: 180,
      },
      {
        id: "orders",
        label: {
          ar: "خدمة طلبات (Orders)",
          en: "Orders",
        },
        role: {
          ar: "تنشئ طلبًا وتحفظ حالته",
          en: "Creates order, stores state",
        },
        detail: {
          ar: "قلب رحلة شراء؛ أخطاؤها طلبات ضائعة أو مكررة.",
          en: "Heart of purchase journey; its errors are lost or duplicated orders.",
        },
        examples: ["order id", "state"],
        hue: 150,
      },
      {
        id: "payments",
        label: {
          ar: "خدمة دفع (Payments)",
          en: "Payments",
        },
        role: {
          ar: "تخصم وتؤكد مالًا",
          en: "Charges and confirms money",
        },
        detail: {
          ar: "أخطر عقدة أثرًا: فشلها SEV1 وهدفها أشد SLO في المتجر.",
          en: "Highest-impact node: its failure is SEV1, strictest store SLO.",
        },
        examples: ["provider", "idempotency"],
        hue: 20,
      },
      {
        id: "database",
        label: {
          ar: "قاعدة بيانات (Database)",
          en: "Database",
        },
        role: {
          ar: "تحفظ طلبات ومدفوعات",
          en: "Stores orders and payments",
        },
        detail: {
          ar: "تشبعها يبطئ الكل؛ سلامة بياناتها فوق سرعة استعادة.",
          en: "Its saturation slows everything; data integrity above restore speed.",
        },
        examples: ["connections", "replication"],
        hue: 260,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب مستخدم",
          en: "1 · User request",
        },
        body: {
          ar: "يضغط المستخدم ادفع فيبدأ قياس موثوقية رحلته.",
          en: "User clicks pay; journey reliability measurement starts.",
        },
        nodeIndex: 0,
        payload: "pay click",
      },
      {
        title: {
          ar: "2 · واجهة وطلبات",
          en: "2 · Web and orders",
        },
        body: {
          ar: "واجهة تمرر وطلبات تنشئ طلبًا بمعرف فريد.",
          en: "Web forwards, orders creates uniquely identified order.",
        },
        nodeIndex: 2,
        payload: "order created",
      },
      {
        title: {
          ar: "3 · دفع",
          en: "3 · Payment",
        },
        body: {
          ar: "دفع يخصم عبر مزود بمفتاح عدم تكرار ويؤكد.",
          en: "Payment charges via provider with idempotency key and confirms.",
        },
        nodeIndex: 3,
        payload: "charge",
      },
      {
        title: {
          ar: "4 · حفظ وتأكيد",
          en: "4 · Store and confirm",
        },
        body: {
          ar: "قاعدة تحفظ ومستخدم يرى تأكيدًا؛ رحلة ناجحة تحسب SLI.",
          en: "Database stores, user sees confirmation; successful journey counts in SLI.",
        },
        nodeIndex: 4,
        payload: "confirmed",
      },
      {
        title: {
          ar: "5 · فشل وToil",
          en: "5 · Failure and toil",
        },
        body: {
          ar: "إن فشل دفع ليلًا مرارًا فإصلاح يدوي Toil يجب هندسته لا بطولته.",
          en: "If payments fail nightly repeatedly, manual fixing is toil to engineer away, not heroics.",
        },
        nodeIndex: 3,
        payload: "alert",
      },
    ],
  },
};
