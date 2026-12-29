import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first lesson, keyed by course/lesson slug. */
export const oopLessonInteractives: Record<string, LessonInteractive> = {
  "object-oriented-programming/objects-classes-first-steps": {
    title: {
      ar: "محاكاة: من قالب فئة إلى كائنات حية (Class to Objects)",
      en: "Simulation: from class template to live objects",
    },
    intro: {
      ar: "تتبّع ولادة كتابين من قالب Book واحد، وانقر كل عقدة لترى فرق فئة وكائن وبيانات وسلوك.",
      en: "Follow two books born from one Book template; click each node for class vs object, data vs behavior.",
    },
    layout: "flow",
    nodes: [
      {
        id: "class",
        label: {
          ar: "فئة Book (Class)",
          en: "Book class",
        },
        role: {
          ar: "قالب يعرّف شكل كتاب",
          en: "Template defining book shape",
        },
        detail: {
          ar: "القالب وحده ليس كتابًا حقيقيًا؛ يعلن خصائص وتوابع كل كتاب.",
          en: "Template alone is no real book; declares every book attributes and methods.",
        },
        examples: ["class Book"],
        hue: 210,
      },
      {
        id: "book-a",
        label: {
          ar: "كائن كتاب أ (Object A)",
          en: "Object A",
        },
        role: {
          ar: "نسخة بعنوانها الخاص",
          en: "Instance with own title",
        },
        detail: {
          ar: "بياناته مستقلة: عنوانه Python ومتاح للإعارة.",
          en: "Own data: title Python, available to borrow.",
        },
        examples: ["title='Python'", "available=True"],
        hue: 150,
      },
      {
        id: "book-b",
        label: {
          ar: "كائن كتاب ب (Object B)",
          en: "Object B",
        },
        role: {
          ar: "نسخة ثانية مستقلة",
          en: "Second independent instance",
        },
        detail: {
          ar: "تغيير كتاب أ لا يمس ب؛ استقلال نسخ أساس نمذجة.",
          en: "Changing A does not touch B; instance independence models reality.",
        },
        examples: ["title='OOP'", "available=True"],
        hue: 120,
      },
      {
        id: "method",
        label: {
          ar: "تابع borrow (Method)",
          en: "borrow method",
        },
        role: {
          ar: "سلوك يغير حالة بقاعدة",
          en: "Behavior changing state by rule",
        },
        detail: {
          ar: "borrow يرفض إعارة ثانية؛ قواعد مع بياناتها لا متناثرة خارجًا.",
          en: "borrow refuses second loan; rules with data, not scattered outside.",
        },
        examples: ["book.borrow()"],
        hue: 20,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · تعريف قالب",
          en: "1 · Define template",
        },
        body: {
          ar: "class Book تعلن شكل كتاب بلا كتاب حقيقي بعد.",
          en: "class Book declares book shape, no real book yet.",
        },
        nodeIndex: 0,
        payload: "class Book",
      },
      {
        title: {
          ar: "2 · ولادة كائن أ",
          en: "2 · Object A born",
        },
        body: {
          ar: "Book() يصنع نسخة ببياناتها الخاصة.",
          en: "Book() makes instance with own data.",
        },
        nodeIndex: 1,
        payload: "Book()",
      },
      {
        title: {
          ar: "3 · ولادة كائن ب",
          en: "3 · Object B born",
        },
        body: {
          ar: "نسخة ثانية من قالب نفسه مستقلة تمامًا.",
          en: "Second instance same template, fully independent.",
        },
        nodeIndex: 2,
        payload: "Book()",
      },
      {
        title: {
          ar: "4 · سلوك إعارة",
          en: "4 · Borrow behavior",
        },
        body: {
          ar: "borrow() على أ يغير حالته وحده ويرفض تكرارًا.",
          en: "borrow() on A changes only its state and refuses repeat.",
        },
        nodeIndex: 3,
        payload: "borrow()",
      },
    ],
  },
};
