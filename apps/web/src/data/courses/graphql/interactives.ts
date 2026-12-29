import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive simulations for the GraphQL course: the first lesson's
 * over/under-fetching mental model and the N+1/DataLoader lesson.
 * Keyed by `${courseSlug}/${lessonSlug}`.
 */
export const graphqlLessonInteractives: Record<string, LessonInteractive> = {
  "graphql/why-graphql-over-under-fetching": {
    title: {
      ar: "محاكاة: رحلة استعلام واحد بدل طلبات متسلسلة (One Query Journey)",
      en: "Simulation: one query instead of chained requests",
    },
    intro: {
      ar: "انقر كل عقدة لتتبع شاشة دورة: ما يجلبه REST بإفراط ونقص، وكيف يطلب استعلام GraphQL واحد الحقول والعلاقات المطلوبة فقط فيعود الرد بالشكل نفسه.",
      en: "Click each node to follow a course screen: what REST over- and under-fetches, and how one GraphQL query requests only the needed fields and relations, returning exactly that shape.",
    },
    layout: "flow",
    nodes: [
      {
        id: "screen",
        label: { ar: "شاشة الدورة (Screen)", en: "Course screen" },
        role: {
          ar: "عنوان وعدد دروس واسم مدرّس",
          en: "Title, lesson count, instructor name",
        },
        detail: {
          ar: "الشاشة تحتاج ثلاثة حقول فقط من كيانين مترابطين: عنوان الدورة وعدد دروسها واسم مدرّسها. كل ما عداها هدر أو رحلة إضافية.",
          en: "The screen needs only three fields from two related entities: course title, lesson count, and instructor name. Everything else is waste or an extra trip.",
        },
        examples: ["title", "lessonsCount", "instructor.name"],
        hue: 320,
      },
      {
        id: "over",
        label: { ar: "إفراط الجلب (Over-fetching)", en: "Over-fetching" },
        role: {
          ar: "رد REST كامل لشاشة صغيرة",
          en: "Full REST response for a small screen",
        },
        detail: {
          ar: "نقطة نهاية REST تعيد كائن الدورة كاملًا: وصفًا طويلًا وروابط فيديو وإعدادات داخلية لا تعرضها البطاقة، فتسافر بايتات وتُحلَّل بلا فائدة.",
          en: "The REST endpoint returns the whole course object: long description, video links, and internal settings the card never shows, so bytes travel and parse uselessly.",
        },
        examples: ["description", "videoUrls", "internalSettings"],
        hue: 20,
      },
      {
        id: "under",
        label: { ar: "نقص الجلب (Under-fetching)", en: "Under-fetching" },
        role: {
          ar: "طلبات متسلسلة لكل علاقة",
          en: "Chained requests per relation",
        },
        detail: {
          ar: "اسم المدرّس يحتاج طلبًا ثانيًا بمعرّفه، والدروس طلبًا ثالثًا، وكل رحلة تنتظر سابقتها فتتراكم أزمنة الشبكة قبل رسم الشاشة.",
          en: "The instructor name needs a second request by id, lessons a third, each trip waiting on the previous so network times stack before painting.",
        },
        examples: ["GET /courses", "GET /instructors/{id}", "GET /lessons"],
        hue: 45,
      },
      {
        id: "query",
        label: { ar: "استعلام GraphQL (Query)", en: "GraphQL query" },
        role: {
          ar: "حقول وعلاقات بوصف العميل",
          en: "Fields and relations as the client describes",
        },
        detail: {
          ar: "العميل يرسل استعلامًا واحدًا يصف الحقول الثلاثة والعلاقة المتداخلة، فيتحقق الخادم منه ضد المخطط ثم ينفذ محلل كل حقل مطلوب فقط.",
          en: "The client sends one query describing the three fields and the nested relation; the server validates it against the schema, then executes only requested field resolvers.",
        },
        examples: ["{ course { title lessonsCount instructor { name } } }"],
        hue: 280,
      },
      {
        id: "response",
        label: { ar: "رد بالشكل نفسه (Response)", en: "Same-shape response" },
        role: {
          ar: "ثلاثة حقول داخل data فقط",
          en: "Exactly three fields under data",
        },
        detail: {
          ar: "الرد يعود بالشكل المطلوب نفسه داخل مفتاح data: لا وصف زائد ولا رحلة ثانية، وثمن ذلك عمل خادم أذكى ستتعلم حمايته وتجميعه لاحقًا.",
          en: "The response returns in exactly the requested shape under data: no extra description, no second trip, at the price of smarter server work you will learn to protect and batch later.",
        },
        examples: ['{ "data": { "course": { "title": "..." } } }'],
        hue: 150,
      },
    ],
    steps: [
      {
        title: {
          ar: "الشاشة تطلب ثلاثة حقول",
          en: "The screen wants three fields",
        },
        body: {
          ar: "عنوان وعدد دروس واسم مدرّس من كيانين مترابطين.",
          en: "Title, lesson count, and instructor name from two related entities.",
        },
        nodeIndex: 0,
        payload: "3 fields",
      },
      {
        title: { ar: "REST يفرط في الجلب", en: "REST over-fetches" },
        body: {
          ar: "كائن دورة كامل بوصف وروابط لا تعرضها البطاقة.",
          en: "A whole course object with description and links the card never shows.",
        },
        nodeIndex: 1,
        payload: "4096 bytes",
      },
      {
        title: { ar: "ثم ينقص الجلب", en: "Then it under-fetches" },
        body: {
          ar: "طلب مدرّس وطلب دروس متسلسلان يضيفان رحلات انتظار.",
          en: "Chained instructor and lessons requests add waiting trips.",
        },
        nodeIndex: 2,
        payload: "3 trips",
      },
      {
        title: {
          ar: "استعلام واحد يصف الشكل",
          en: "One query describes the shape",
        },
        body: {
          ar: "حقول وعلاقة متداخلة في طلب واحد يتحقق منه المخطط.",
          en: "Fields and a nested relation in one schema-validated request.",
        },
        nodeIndex: 3,
        payload: "1 query",
      },
      {
        title: { ar: "رد بالشكل نفسه", en: "Same-shape response" },
        body: {
          ar: "ثلاثة حقول فقط داخل data، بلا هدر ولا رحلة ثانية.",
          en: "Exactly three fields under data, no waste, no second trip.",
        },
        nodeIndex: 4,
        payload: "data",
      },
    ],
  },
  "graphql/relations-n-plus-one-dataloader": {
    title: {
      ar: "محاكاة: من 51 استعلامًا إلى 2 بـDataLoader (N+1 to Batched)",
      en: "Simulation: from 51 queries to 2 with DataLoader",
    },
    intro: {
      ar: "انقر كل عقدة لتتبع قائمة خمسين دورة بمدرّسيها: كيف تولد مشكلة N+1 من محللات بريئة، وكيف يجمع DataLoader الطلبات المتزامنة في دفعة واحدة داخل سياق الطلب.",
      en: "Click each node to follow a fifty-course list with instructors: how N+1 is born of innocent resolvers, and how DataLoader batches concurrent requests into one inside request context.",
    },
    layout: "flow",
    nodes: [
      {
        id: "list",
        label: { ar: "قائمة الدورات (List Query)", en: "Course list" },
        role: { ar: "استعلام قاعدة واحد أول", en: "One first database query" },
        detail: {
          ar: "محلل القائمة يجلب خمسين دورة باستعلام قاعدة واحد، وكل دورة تحمل مفتاح مدرّسها الداخلي الذي لا يخرج للعميل.",
          en: "The list resolver fetches fifty courses in one database query; each carries its instructor's internal key, never exposed to clients.",
        },
        examples: ["SELECT * FROM courses LIMIT 50"],
        hue: 210,
      },
      {
        id: "nplus",
        label: { ar: "مشكلة N+1", en: "The N+1 problem" },
        role: {
          ar: "استعلام مدرّس لكل دورة",
          en: "An instructor query per course",
        },
        detail: {
          ar: "محلل علاقة المدرّس صحيح منفردًا، لكنه يستدعى خمسين مرة فيصنع خمسين استعلامًا منفصلًا زائد استعلام القائمة: 1 + 50.",
          en: "The instructor relation resolver is correct alone, but called fifty times it makes fifty separate queries plus the list query: 1 + 50.",
        },
        examples: ["1 + 50 = 51 queries"],
        hue: 15,
      },
      {
        id: "batch",
        label: { ar: "تجميع DataLoader (Batching)", en: "DataLoader batching" },
        role: {
          ar: "مفاتيح متزامنة في دفعة واحدة",
          en: "Concurrent keys in one batch",
        },
        detail: {
          ar: "المحمّل في سياق الطلب يجمع مفاتيح المدرّسين المطلوبة متزامنة وينتظر نهاية دورة الحدث ثم يستدعي دالة دفعات واحدة بكل المفاتيح.",
          en: "The loader in request context collects concurrently requested instructor keys, waits for the event-loop tick to end, then calls one batch function with all keys.",
        },
        examples: ["load(7), load(9), load(7) -> batch [7, 9]"],
        hue: 280,
      },
      {
        id: "one-query",
        label: { ar: "استعلام واحد (One Query)", en: "One query" },
        role: {
          ar: "WHERE id IN بكل المفاتيح",
          en: "WHERE id IN with all keys",
        },
        detail: {
          ar: "دالة الدفعات تجلب كل المدرّسين باستعلام واحد وتعيد النتائج بترتيب المفاتيح وطولها، والمكرر داخل الطلب يعود من ذاكرة المحمّل.",
          en: "The batch function fetches all instructors in one query and returns results in key order and length; repeats within the request come from loader memory.",
        },
        examples: ["WHERE id IN (7, 9, ...)", "1 + 1 = 2 queries"],
        hue: 150,
      },
    ],
    steps: [
      {
        title: { ar: "قائمة باستعلام واحد", en: "List in one query" },
        body: {
          ar: "خمسون دورة تصل، وكل منها تحتاج مدرّسها.",
          en: "Fifty courses arrive, each needing its instructor.",
        },
        nodeIndex: 0,
        payload: "50 courses",
      },
      {
        title: { ar: "محللات بريئة تتكرر", en: "Innocent resolvers repeat" },
        body: {
          ar: "خمسون استعلام مدرّس منفصلًا: مشكلة N+1 كاملة.",
          en: "Fifty separate instructor queries: the full N+1 problem.",
        },
        nodeIndex: 1,
        payload: "51 queries",
      },
      {
        title: { ar: "المحمّل يجمع المفاتيح", en: "The loader collects keys" },
        body: {
          ar: "طلبات متزامنة في سياق طلب واحد تصبح دفعة واحدة.",
          en: "Concurrent requests in one request context become one batch.",
        },
        nodeIndex: 2,
        payload: "batch",
      },
      {
        title: { ar: "استعلامان فقط", en: "Only two queries" },
        body: {
          ar: "قائمة ودفعة مدرّسين بترتيب مفاتيح مضمون.",
          en: "List plus instructor batch with guaranteed key order.",
        },
        nodeIndex: 3,
        payload: "2 queries",
      },
    ],
  },
};
