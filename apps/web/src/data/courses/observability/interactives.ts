import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Observability lesson. */
export const observabilityLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "observability/observability-vs-monitoring-first-signals": {
    title: {
      ar: "محاكاة: من عرض مستخدم إلى سبب (Symptom to Cause Simulation)",
      en: "Simulation: from user symptom to cause",
    },
    intro: {
      ar: "شغّل الرحلة وتابع طلب دفع بطيئًا عبر الركائز الثلاث: مقياس يكشف الحجم، وتتبع يحدد أين ضاع الوقت، وسجل يشرح لماذا، ثم قرار إصلاح متحقق منه بالبيانات.",
      en: "Play the journey and follow a slow payment request through the three pillars: a metric reveals the size, a trace locates where time went, a log explains why, then a data-verified fix decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "node-1",
        label: {
          ar: "طلب مستخدم (User Request)",
          en: "User request",
        },
        role: {
          ar: "دفع يستغرق 3.4 ثانية",
          en: "Payment taking 3.4 seconds",
        },
        detail: {
          ar: "المستخدم لا يرى خوادم ولا قواعد بيانات؛ يرى انتظارًا. كل قياس يبدأ من هذه التجربة لا من حرارة معالج.",
          en: "The user sees no servers or databases; they see waiting. Every measurement starts from this experience, not CPU temperature.",
        },
        examples: ["checkout", "3.4s", "p95"],
        hue: 265,
      },
      {
        id: "node-2",
        label: {
          ar: "المقاييس (Metrics)",
          en: "Metrics",
        },
        role: {
          ar: "هل المشكلة موجودة وكم حجمها؟",
          en: "Does the problem exist and how big?",
        },
        detail: {
          ar: "نسبة أخطاء الدفع قفزت من 0.3% إلى 6.2% منذ 14:03 وp95 تجاوز ثانيتين: مشكلة حقيقية واسعة لا شكوى فردية.",
          en: "Payment error ratio jumped from 0.3% to 6.2% since 14:03 and p95 passed two seconds: a real wide problem, not one complaint.",
        },
        examples: ["error_ratio 6.2%", "p95 2.1s", "burn 14.4"],
        hue: 215,
      },
      {
        id: "node-3",
        label: {
          ar: "التتبع الموزع (Trace)",
          en: "Distributed trace",
        },
        role: {
          ar: "أين ضاع الوقت بالضبط؟",
          en: "Where exactly did time go?",
        },
        detail: {
          ar: "مثال رابط من نقطة المقياس يقود لتتبع طلب بطيء: امتداد المخزون يستهلك 2.8 ثانية من أصل 3.4، فعنق الزجاجة محدد برقم.",
          en: "An exemplar from the metric point leads to a slow request trace: the inventory span consumes 2.8s of 3.4s, so the bottleneck is located by number.",
        },
        examples: ["inventory 2.8s", "exemplar", "trace_id"],
        hue: 190,
      },
      {
        id: "node-4",
        label: {
          ar: "السجلات (Logs)",
          en: "Logs",
        },
        role: {
          ar: "لماذا حدث ذلك؟",
          en: "Why did it happen?",
        },
        detail: {
          ar: "سجل المخزون بنفس معرّف التتبع يقول: انتهت مهلة قاعدة البيانات بعد ثلاث محاولات لاستعلام بلا فهرس جاء مع نشر 14:00.",
          en: "The inventory log with the same trace ID says: database timeout after three retries on an unindexed query shipped in the 14:00 deploy.",
        },
        examples: ["db timeout", "unindexed query", "deploy 14:00"],
        hue: 160,
      },
      {
        id: "node-5",
        label: {
          ar: "قرار متحقق (Verified Decision)",
          en: "Verified decision",
        },
        role: {
          ar: "تراجع ثم تحقق بSLI",
          en: "Rollback, then verify by SLI",
        },
        detail: {
          ar: "يُتراجع عن النشر فتهبط نسبة الأخطاء وتعود SLI طبيعية عشرين دقيقة: إصلاح مثبت بالبيانات لا بانطباع هدوء.",
          en: "The deploy is rolled back, error ratio falls, and the SLI stays normal for twenty minutes: a fix proven by data, not a calm impression.",
        },
        examples: ["rollback", "SLI normal", "20m verified"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب مستخدم (User Request)",
          en: "1 · User request",
        },
        body: {
          ar: "المستخدم لا يرى خوادم ولا قواعد بيانات؛ يرى انتظارًا. كل قياس يبدأ من هذه التجربة لا من حرارة معالج.",
          en: "The user sees no servers or databases; they see waiting. Every measurement starts from this experience, not CPU temperature.",
        },
        nodeIndex: 0,
        payload: "checkout 3.4s",
      },
      {
        title: {
          ar: "2 · المقاييس (Metrics)",
          en: "2 · Metrics",
        },
        body: {
          ar: "نسبة أخطاء الدفع قفزت من 0.3% إلى 6.2% منذ 14:03 وp95 تجاوز ثانيتين: مشكلة حقيقية واسعة لا شكوى فردية.",
          en: "Payment error ratio jumped from 0.3% to 6.2% since 14:03 and p95 passed two seconds: a real wide problem, not one complaint.",
        },
        nodeIndex: 1,
        payload: "error_ratio 6.2%",
      },
      {
        title: {
          ar: "3 · التتبع الموزع (Trace)",
          en: "3 · Distributed trace",
        },
        body: {
          ar: "مثال رابط من نقطة المقياس يقود لتتبع طلب بطيء: امتداد المخزون يستهلك 2.8 ثانية من أصل 3.4، فعنق الزجاجة محدد برقم.",
          en: "An exemplar from the metric point leads to a slow request trace: the inventory span consumes 2.8s of 3.4s, so the bottleneck is located by number.",
        },
        nodeIndex: 2,
        payload: "inventory 2.8s",
      },
      {
        title: {
          ar: "4 · السجلات (Logs)",
          en: "4 · Logs",
        },
        body: {
          ar: "سجل المخزون بنفس معرّف التتبع يقول: انتهت مهلة قاعدة البيانات بعد ثلاث محاولات لاستعلام بلا فهرس جاء مع نشر 14:00.",
          en: "The inventory log with the same trace ID says: database timeout after three retries on an unindexed query shipped in the 14:00 deploy.",
        },
        nodeIndex: 3,
        payload: "db timeout",
      },
      {
        title: {
          ar: "5 · قرار متحقق (Verified Decision)",
          en: "5 · Verified decision",
        },
        body: {
          ar: "يُتراجع عن النشر فتهبط نسبة الأخطاء وتعود SLI طبيعية عشرين دقيقة: إصلاح مثبت بالبيانات لا بانطباع هدوء.",
          en: "The deploy is rolled back, error ratio falls, and the SLI stays normal for twenty minutes: a fix proven by data, not a calm impression.",
        },
        nodeIndex: 4,
        payload: "SLI normal ✓",
      },
    ],
  },
};
