import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for every Data Structures lesson, keyed by course/lesson slug. */
export const dataStructuresLessonInteractives: Record<
  string,
  LessonInteractive
> = {
  "data-structures/what-is-data-first-list": {
    title: {
      ar: "محاكاة: من أغراض مبعثرة إلى قائمة منظمة (Simulation: Scattered Items to an Organized List)",
      en: "Simulation: scattered items to an organized list",
    },
    intro: {
      ar: "انقر كل مكوّن لترى عمله، ثم شغّل الرحلة: معلومة تُحفظ في قائمة، تُعدّ، ويُقرأ أولها.",
      en: "Click each component to see its job, then play the journey: information stored in a list, counted, and its first item read.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "البيانات (Data)",
          en: "Data",
        },
        role: {
          ar: "معلومة نريد حفظها",
          en: "Information to store",
        },
        detail: {
          ar: "أسماء وأسعار ودرجات: أي معلومة يستعملها البرنامج لاحقًا.",
          en: "Names, prices, grades: any information the program uses later.",
        },
        examples: ["milk", "90", "Sara"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "القائمة (List)",
          en: "List",
        },
        role: {
          ar: "عناصر مرتبة",
          en: "Ordered elements",
        },
        detail: {
          ar: "هيكل يحفظ عناصر بترتيب وبفهارس تبدأ من 0.",
          en: "A structure holding elements in order, indexed from 0.",
        },
        examples: ["[ ]", "append"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "الفهرس (Index)",
          en: "Index",
        },
        role: {
          ar: "موضع من البداية",
          en: "Position from start",
        },
        detail: {
          ar: "رقم يحدد مكان العنصر: الأول 0 والثاني 1.",
          en: "A number locating an element: first is 0, second is 1.",
        },
        examples: ["[0]", "[1]", "[-1]"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "العمليات (Operations)",
          en: "Operations",
        },
        role: {
          ar: "إضافة وقراءة وحذف",
          en: "Add, read, remove",
        },
        detail: {
          ar: "ما نفعله بالهيكل: append وlen وremove وقراءة بالفهرس.",
          en: "What we do with the structure: append, len, remove, index reads.",
        },
        examples: ["append", "len", "print"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · معلومة تصل",
          en: "1 · Information arrives",
        },
        body: {
          ar: "ثلاثة أغراض تسوّق تحتاج حفظًا.",
          en: "Three shopping items need storing.",
        },
        nodeIndex: 0,
        payload: "milk, bread, eggs",
      },
      {
        title: {
          ar: "2 · تُنظّم في قائمة",
          en: "2 · Organized into a list",
        },
        body: {
          ar: "تُحفظ مرتبة داخل [] باسم shopping.",
          en: "Stored in order inside [] under the name shopping.",
        },
        nodeIndex: 1,
        payload: "shopping = [...]",
      },
      {
        title: {
          ar: "3 · تُعدّ وتُقرأ",
          en: "3 · Counted and read",
        },
        body: {
          ar: "len تعطي 3 و[0] تعطي أول غرض.",
          en: "len gives 3 and [0] gives the first item.",
        },
        nodeIndex: 2,
        payload: "len = 3",
      },
      {
        title: {
          ar: "4 · تتغير بأمان",
          en: "4 · Changes safely",
        },
        body: {
          ar: "append تضيف وremove تحذف دون كسر الترتيب.",
          en: "append adds and remove deletes without breaking order.",
        },
        nodeIndex: 3,
        payload: "append ✓",
      },
    ],
  },
  "data-structures/operations-and-cost-big-o": {
    title: {
      ar: "محاكاة: عدّ خطوات البحث (Simulation: Counting Search Steps)",
      en: "Simulation: counting search steps",
    },
    intro: {
      ar: "تتبّع بحثًا خطيًا يفحص اسمًا اسمًا، وقارنه بقراءة مباشرة بالفهرس.",
      en: "Follow a linear search checking name by name, and compare it with a direct index read.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "القائمة (List)",
          en: "List",
        },
        role: {
          ar: "n عنصرًا",
          en: "n elements",
        },
        detail: {
          ar: "أسماء مرتبة؛ n عددها الحالي.",
          en: "Ordered names; n is their current count.",
        },
        examples: ["n=4", "names"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الفحص (Check)",
          en: "Check",
        },
        role: {
          ar: "مقارنة واحدة",
          en: "One comparison",
        },
        detail: {
          ar: "سؤال: هل هذا هو المطلوب؟ خطوة واحدة.",
          en: "Asking: is this the target? One step.",
        },
        examples: ["=="],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "العدّاد (Counter)",
          en: "Counter",
        },
        role: {
          ar: "يجمع الخطوات",
          en: "Accumulates steps",
        },
        detail: {
          ar: "يزيد واحدًا مع كل فحص.",
          en: "Increases by one per check.",
        },
        examples: ["steps += 1"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "النتيجة (Result)",
          en: "Result",
        },
        role: {
          ar: "وجد أو لم يوجد",
          en: "Found or not",
        },
        detail: {
          ar: "أسوأ حالة فحص الكل: O(n).",
          en: "Worst case checks all: O(n).",
        },
        examples: ["O(n)"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية البحث",
          en: "1 · Search begins",
        },
        body: {
          ar: "نطلب Yusuf من قائمة أربعة.",
          en: "We request Yusuf from a list of four.",
        },
        nodeIndex: 0,
        payload: "target=Yusuf",
      },
      {
        title: {
          ar: "2 · فحص أول",
          en: "2 · First check",
        },
        body: {
          ar: "Omar ليس المطلوب: خطوة.",
          en: "Omar is not the target: one step.",
        },
        nodeIndex: 1,
        payload: "Omar? no",
      },
      {
        title: {
          ar: "3 · فحص ثانٍ وثالث",
          en: "3 · Second and third checks",
        },
        body: {
          ar: "Lina لا، ثم Yusuf نعم.",
          en: "Lina no, then Yusuf yes.",
        },
        nodeIndex: 2,
        payload: "steps=3",
      },
      {
        title: {
          ar: "4 · حكم النمو",
          en: "4 · Growth verdict",
        },
        body: {
          ar: "لو كان أخيرًا لفحصنا الكل: O(n).",
          en: "If last, we would check all: O(n).",
        },
        nodeIndex: 3,
        payload: "O(n) ✓",
      },
    ],
  },
  "data-structures/arrays-and-indexes": {
    title: {
      ar: "محاكاة: رفّ الخانات المرقمة (Simulation: The Numbered Shelf)",
      en: "Simulation: the numbered shelf",
    },
    intro: {
      ar: "قراءة بفهرس تقفز مباشرة، وإدراج في المنتصف يزيح الجيران.",
      en: "An index read jumps directly; a middle insertion shifts neighbors.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الخانات (Slots)",
          en: "Slots",
        },
        role: {
          ar: "متجاورة مرقمة",
          en: "Adjacent, numbered",
        },
        detail: {
          ar: "مواضع ذاكرة متتالية بحجم ثابت.",
          en: "Consecutive memory positions of fixed size.",
        },
        examples: ["[0]", "[1]", "[2]"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الفهرس (Index)",
          en: "Index",
        },
        role: {
          ar: "رقم الخانة",
          en: "Slot number",
        },
        detail: {
          ar: "يُضرب في حجم الخانة لحساب الموضع.",
          en: "Multiplied by slot size to compute position.",
        },
        examples: ["scores[2]"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "القراءة (Read)",
          en: "Read",
        },
        role: {
          ar: "O(1)",
          en: "O(1)",
        },
        detail: {
          ar: "قفزة مباشرة بلا فحص جيران.",
          en: "Direct jump without checking neighbors.",
        },
        examples: ["70"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "الإزاحة (Shift)",
          en: "Shift",
        },
        role: {
          ar: "O(n) في المنتصف",
          en: "O(n) in the middle",
        },
        detail: {
          ar: "إدراج يحرّك كل ما بعد الموضع.",
          en: "Insertion moves everything after the position.",
        },
        examples: ["insert"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · طلب فهرس",
          en: "1 · Index requested",
        },
        body: {
          ar: "نطلب scores[2].",
          en: "We request scores[2].",
        },
        nodeIndex: 1,
        payload: "index 2",
      },
      {
        title: {
          ar: "2 · حساب الموضع",
          en: "2 · Position computed",
        },
        body: {
          ar: "بداية الرف + 2 × حجم خانة.",
          en: "Shelf start + 2 × slot size.",
        },
        nodeIndex: 0,
        payload: "address",
      },
      {
        title: {
          ar: "3 · قراءة فورية",
          en: "3 · Instant read",
        },
        body: {
          ar: "القيمة 70 بلا مرور.",
          en: "Value 70 with no traversal.",
        },
        nodeIndex: 2,
        payload: "70 ✓",
      },
      {
        title: {
          ar: "4 · إدراج مكلف",
          en: "4 · Costly insertion",
        },
        body: {
          ar: "إدراج عند 1 يزيح الباقي يمينًا.",
          en: "Inserting at 1 shifts the rest right.",
        },
        nodeIndex: 3,
        payload: "shift →",
      },
    ],
  },
  "data-structures/dynamic-arrays-list-growth": {
    title: {
      ar: "محاكاة: رفّ يكبر عند الامتلاء (Simulation: A Shelf That Grows When Full)",
      en: "Simulation: a shelf that grows when full",
    },
    intro: {
      ar: "خانات فارغة تستقبل الإضافات، وعند الامتلاء نسخ واحد لرف أكبر.",
      en: "Empty slots receive appends; when full, one copy to a bigger shelf.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الحجم (Size)",
          en: "Size",
        },
        role: {
          ar: "عناصر موجودة",
          en: "Existing elements",
        },
        detail: {
          ar: "كم عنصرًا فعليًا الآن.",
          en: "How many elements actually now.",
        },
        examples: ["size=5"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "السعة (Capacity)",
          en: "Capacity",
        },
        role: {
          ar: "خانات محجوزة",
          en: "Reserved slots",
        },
        detail: {
          ar: "رف أكبر من الحجم تحسبًا للنمو.",
          en: "A shelf bigger than size, anticipating growth.",
        },
        examples: ["capacity=8"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "الإضافة (Append)",
          en: "Append",
        },
        role: {
          ar: "O(1) غالبًا",
          en: "Usually O(1)",
        },
        detail: {
          ar: "ملء خانة فارغة في النهاية.",
          en: "Filling an empty end slot.",
        },
        examples: ["append"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "النسخ (Copy)",
          en: "Copy",
        },
        role: {
          ar: "O(n) نادرًا",
          en: "Rarely O(n)",
        },
        detail: {
          ar: "رف مضاعف ونسخ الكل عند الامتلاء.",
          en: "Doubled shelf, copy all when full.",
        },
        examples: ["resize"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · خانة فارغة",
          en: "1 · Empty slot",
        },
        body: {
          ar: "حجم 5 وسعة 8: مكان جاهز.",
          en: "Size 5, capacity 8: room ready.",
        },
        nodeIndex: 1,
        payload: "5/8",
      },
      {
        title: {
          ar: "2 · إضافة رخيصة",
          en: "2 · Cheap append",
        },
        body: {
          ar: "append تملأ خانة بلا نسخ.",
          en: "append fills a slot, no copying.",
        },
        nodeIndex: 2,
        payload: "size=6",
      },
      {
        title: {
          ar: "3 · امتلاء",
          en: "3 · Full",
        },
        body: {
          ar: "الحجم يساوي السعة أخيرًا.",
          en: "Size finally equals capacity.",
        },
        nodeIndex: 0,
        payload: "8/8",
      },
      {
        title: {
          ar: "4 · نسخ ونمو",
          en: "4 · Copy and grow",
        },
        body: {
          ar: "رف 16 ونسخ الكل مرة واحدة.",
          en: "A 16 shelf and one full copy.",
        },
        nodeIndex: 3,
        payload: "resize ✓",
      },
    ],
  },
  "data-structures/linked-lists-nodes": {
    title: {
      ar: "محاكاة: سلسلة أسهم (Simulation: A Chain of Arrows)",
      en: "Simulation: a chain of arrows",
    },
    intro: {
      ar: "من الرأس عبر الأسهم حتى None، عقدة عقدة.",
      en: "From head through arrows to None, node by node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الرأس (Head)",
          en: "Head",
        },
        role: {
          ar: "عنوان البداية",
          en: "Start address",
        },
        detail: {
          ar: "أول عقدة؛ فقدانه فقدان السلسلة.",
          en: "First node; losing it loses the chain.",
        },
        examples: ["head"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "العقدة (Node)",
          en: "Node",
        },
        role: {
          ar: "قيمة وسهم",
          en: "Value and arrow",
        },
        detail: {
          ar: "صندوقان: ما نحفظه وأين التالي.",
          en: "Two boxes: what we store and where next is.",
        },
        examples: ["value", "next"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "السهم (Arrow)",
          en: "Arrow",
        },
        role: {
          ar: "مرجع للتالية",
          en: "Reference to next",
        },
        detail: {
          ar: "يقود لعقدة أينما كانت في الذاكرة.",
          en: "Leads to a node wherever it is in memory.",
        },
        examples: ["->"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "النهاية (None)",
          en: "None",
        },
        role: {
          ar: "لا شيء بعد",
          en: "Nothing after",
        },
        detail: {
          ar: "علامة انتهاء المشي.",
          en: "The walk's end marker.",
        },
        examples: ["None"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عند الرأس",
          en: "1 · At the head",
        },
        body: {
          ar: "نبدأ من أول عقدة milk.",
          en: "Start at the first node, milk.",
        },
        nodeIndex: 0,
        payload: "milk",
      },
      {
        title: {
          ar: "2 · اتبع السهم",
          en: "2 · Follow the arrow",
        },
        body: {
          ar: "سهم milk يقود إلى bread.",
          en: "milk's arrow leads to bread.",
        },
        nodeIndex: 2,
        payload: "-> bread",
      },
      {
        title: {
          ar: "3 · عقدة أخيرة",
          en: "3 · Last node",
        },
        body: {
          ar: "eggs وسهمها None.",
          en: "eggs, its arrow None.",
        },
        nodeIndex: 1,
        payload: "eggs",
      },
      {
        title: {
          ar: "4 · نهاية المشي",
          en: "4 · Walk ends",
        },
        body: {
          ar: "None توقف الحلقة بأمان.",
          en: "None stops the loop safely.",
        },
        nodeIndex: 3,
        payload: "None ✓",
      },
    ],
  },
  "data-structures/linked-list-operations": {
    title: {
      ar: "محاكاة: جراحة أسهم آمنة (Simulation: Safe Arrow Surgery)",
      en: "Simulation: safe arrow surgery",
    },
    intro: {
      ar: "إدراج مقدمة ثم حذف منتصف، مع حفظ قبل القطع.",
      en: "Front insertion then middle deletion, saving before cutting.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "العقدة الجديدة (New Node)",
          en: "New Node",
        },
        role: {
          ar: "تنتظر الربط",
          en: "Awaiting linking",
        },
        detail: {
          ar: "سهمها أولًا للرأس القديم.",
          en: "Its arrow first to the old head.",
        },
        examples: ["milk"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الرأس (Head)",
          en: "Head",
        },
        role: {
          ar: "يُحدَّث أخيرًا",
          en: "Updated last",
        },
        detail: {
          ar: "يصبح العقدة الجديدة بعد الربط.",
          en: "Becomes the new node after linking.",
        },
        examples: ["head"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "السابق (Previous)",
          en: "Previous",
        },
        role: {
          ar: "صاحب سهم التجاوز",
          en: "Bypass arrow owner",
        },
        detail: {
          ar: "سهمه يتجاوز المحذوفة.",
          en: "Its arrow bypasses the deleted node.",
        },
        examples: ["previous"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "المحذوفة (Deleted)",
          en: "Deleted",
        },
        role: {
          ar: "تخرج من السلسلة",
          en: "Leaves the chain",
        },
        detail: {
          ar: "لا سهم يشير إليها فتُنسى.",
          en: "No arrow points to it; forgotten.",
        },
        examples: ["bread"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · ربط الجديدة",
          en: "1 · Link the new",
        },
        body: {
          ar: "سهم milk إلى bread.",
          en: "milk's arrow to bread.",
        },
        nodeIndex: 0,
        payload: "milk -> bread",
      },
      {
        title: {
          ar: "2 · تحديث الرأس",
          en: "2 · Update head",
        },
        body: {
          ar: "الرأس يصبح milk.",
          en: "Head becomes milk.",
        },
        nodeIndex: 1,
        payload: "head=milk",
      },
      {
        title: {
          ar: "3 · تجاوز المحذوفة",
          en: "3 · Bypass deleted",
        },
        body: {
          ar: "سهم milk إلى eggs مباشرة.",
          en: "milk's arrow straight to eggs.",
        },
        nodeIndex: 2,
        payload: "milk -> eggs",
      },
      {
        title: {
          ar: "4 · سلسلة سليمة",
          en: "4 · Sound chain",
        },
        body: {
          ar: "milk ثم eggs بلا فقدان.",
          en: "milk then eggs, nothing lost.",
        },
        nodeIndex: 3,
        payload: "✓",
      },
    ],
  },
  "data-structures/stacks-lifo": {
    title: {
      ar: "محاكاة: كومة أطباق LIFO (Simulation: LIFO Plate Pile)",
      en: "Simulation: LIFO plate pile",
    },
    intro: {
      ar: "دفع على القمة وسحب منها فقط، بترتيب معكوس.",
      en: "Push onto the top and pop only from it, in reverse order.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "القاعدة (Base)",
          en: "Base",
        },
        role: {
          ar: "أول مدفوع",
          en: "First pushed",
        },
        detail: {
          ar: "أعمق عنصر يخرج أخيرًا.",
          en: "Deepest element exits last.",
        },
        examples: ["plate1"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الوسط (Middle)",
          en: "Middle",
        },
        role: {
          ar: "ينتظر فوقه",
          en: "Waits for above",
        },
        detail: {
          ar: "لا وصول إليه حتى يزول ما فوقه.",
          en: "Unreachable until above is removed.",
        },
        examples: ["plate2"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "القمة (Top)",
          en: "Top",
        },
        role: {
          ar: "موضع العمل الوحيد",
          en: "Only work position",
        },
        detail: {
          ar: "دفع وسحب ونظر هنا فقط.",
          en: "Push, pop, peek only here.",
        },
        examples: ["plate3"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "الخارج (Out)",
          en: "Out",
        },
        role: {
          ar: "آخر داخل أول خارج",
          en: "Last in first out",
        },
        detail: {
          ar: "ترتيب خروج معكوس للدخول.",
          en: "Exit order reverses entry.",
        },
        examples: ["pop"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دفع أول",
          en: "1 · First push",
        },
        body: {
          ar: "plate1 قاعدة الكومة.",
          en: "plate1 is the pile base.",
        },
        nodeIndex: 0,
        payload: "plate1",
      },
      {
        title: {
          ar: "2 · دفع فوقه",
          en: "2 · Push above",
        },
        body: {
          ar: "plate2 ثم plate3 قمة.",
          en: "plate2 then plate3 on top.",
        },
        nodeIndex: 2,
        payload: "plate3",
      },
      {
        title: {
          ar: "3 · سحب القمة",
          en: "3 · Pop the top",
        },
        body: {
          ar: "plate3 تخرج أولًا.",
          en: "plate3 exits first.",
        },
        nodeIndex: 3,
        payload: "pop plate3",
      },
      {
        title: {
          ar: "4 · قمة جديدة",
          en: "4 · New top",
        },
        body: {
          ar: "plate2 تنكشف للنظر أو السحب.",
          en: "plate2 revealed for peek or pop.",
        },
        nodeIndex: 1,
        payload: "top=plate2",
      },
    ],
  },
  "data-structures/queues-deques": {
    title: {
      ar: "محاكاة: صف انتظار عادل (Simulation: A Fair Waiting Line)",
      en: "Simulation: a fair waiting line",
    },
    intro: {
      ar: "وصول في الخلف وخدمة من المقدمة بترتيب الوصول.",
      en: "Arrival at the back, service from the front in arrival order.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الخلف (Back)",
          en: "Back",
        },
        role: {
          ar: "موضع الوصول",
          en: "Arrival position",
        },
        detail: {
          ar: "جديد ينضم هنا بـappend.",
          en: "Newcomers join here via append.",
        },
        examples: ["append"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الوسط (Middle)",
          en: "Middle",
        },
        role: {
          ar: "ينتظر دوره",
          en: "Waits its turn",
        },
        detail: {
          ar: "يتقدم كلما خُدم من قبله.",
          en: "Advances as those ahead are served.",
        },
        examples: ["Omar"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "المقدمة (Front)",
          en: "Front",
        },
        role: {
          ar: "موضع الخدمة",
          en: "Service position",
        },
        detail: {
          ar: "الأقدم يُؤخذ بـpopleft.",
          en: "Oldest taken via popleft.",
        },
        examples: ["popleft"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "الخارج (Out)",
          en: "Out",
        },
        role: {
          ar: "مخدوم بترتيب",
          en: "Served in order",
        },
        detail: {
          ar: "ترتيب خروج يساوي ترتيب دخول.",
          en: "Exit order equals entry order.",
        },
        examples: ["FIFO"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · وصول",
          en: "1 · Arrival",
        },
        body: {
          ar: "Yusuf ينضم للخلف.",
          en: "Yusuf joins the back.",
        },
        nodeIndex: 0,
        payload: "append Yusuf",
      },
      {
        title: {
          ar: "2 · انتظار",
          en: "2 · Waiting",
        },
        body: {
          ar: "Omar وLina يتقدمان تدريجيًا.",
          en: "Omar and Lina advance gradually.",
        },
        nodeIndex: 1,
        payload: "wait",
      },
      {
        title: {
          ar: "3 · خدمة الأقدم",
          en: "3 · Serve oldest",
        },
        body: {
          ar: "Sara تخرج أولًا.",
          en: "Sara exits first.",
        },
        nodeIndex: 2,
        payload: "popleft Sara",
      },
      {
        title: {
          ar: "4 · عدالة محفوظة",
          en: "4 · Fairness kept",
        },
        body: {
          ar: "لا أحد يتجاوز من قبله.",
          en: "Nobody overtakes those ahead.",
        },
        nodeIndex: 3,
        payload: "FIFO ✓",
      },
    ],
  },
  "data-structures/hash-tables-idea": {
    title: {
      ar: "محاكاة: من الاسم إلى الخانة (Simulation: From Name to Slot)",
      en: "Simulation: from name to slot",
    },
    intro: {
      ar: "مفتاح يُجزأ لرقم خانة، وقيمة تُقرأ مباشرة.",
      en: "A key hashes to a slot number; the value reads directly.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "المفتاح (Key)",
          en: "Key",
        },
        role: {
          ar: "اسم البحث",
          en: "Lookup name",
        },
        detail: {
          ar: "Sara مفتاح نبحث به.",
          en: "Sara is the key we search by.",
        },
        examples: ["Sara"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "دالة التجزئة (Hash)",
          en: "Hash",
        },
        role: {
          ar: "مفتاح إلى رقم",
          en: "Key to number",
        },
        detail: {
          ar: "حتمية وموزعة وسريعة.",
          en: "Deterministic, distributing, fast.",
        },
        examples: ["hash()"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "الخانة (Bucket)",
          en: "Bucket",
        },
        role: {
          ar: "موضع التخزين",
          en: "Storage slot",
        },
        detail: {
          ar: "باقي القسمة على عدد الخانات.",
          en: "Remainder modulo slot count.",
        },
        examples: ["% n"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "القيمة (Value)",
          en: "Value",
        },
        role: {
          ar: "الرقم المرتبط",
          en: "Associated number",
        },
        detail: {
          ar: "تُقرأ بلا فحص بقية المفاتيح.",
          en: "Read without checking other keys.",
        },
        examples: ["0100"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مفتاح يصل",
          en: "1 · Key arrives",
        },
        body: {
          ar: "نطلب رقم Sara.",
          en: "We request Sara's number.",
        },
        nodeIndex: 0,
        payload: "Sara",
      },
      {
        title: {
          ar: "2 · تجزئة",
          en: "2 · Hashing",
        },
        body: {
          ar: "الاسم يتحول لرقم ثابت.",
          en: "The name becomes a fixed number.",
        },
        nodeIndex: 1,
        payload: "hash(Sara)",
      },
      {
        title: {
          ar: "3 · خانة",
          en: "3 · Slot",
        },
        body: {
          ar: "باقي القسمة يحدد الخانة.",
          en: "Remainder picks the slot.",
        },
        nodeIndex: 2,
        payload: "slot 4",
      },
      {
        title: {
          ar: "4 · قيمة مباشرة",
          en: "4 · Direct value",
        },
        body: {
          ar: "الرقم يُقرأ فورًا O(1).",
          en: "The number reads instantly, O(1).",
        },
        nodeIndex: 3,
        payload: "0100 ✓",
      },
    ],
  },
  "data-structures/hash-collisions-resizing-sets": {
    title: {
      ar: "محاكاة: تصادم وإعادة توزيع (Simulation: Collision and Redistribution)",
      en: "Simulation: collision and redistribution",
    },
    intro: {
      ar: "مفاتيح تتصادم في خانة، وحمل يرتفع، وجدول يكبر.",
      en: "Keys collide in a slot, load rises, the table grows.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "المفاتيح (Keys)",
          en: "Keys",
        },
        role: {
          ar: "تصل تباعًا",
          en: "Arrive in turn",
        },
        detail: {
          ar: "كل مفتاح يُجزأ لخانة.",
          en: "Each key hashes to a slot.",
        },
        examples: ["Sara", "Lina"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الخانة المزدحمة (Crowded Slot)",
          en: "Crowded Slot",
        },
        role: {
          ar: "تصادم",
          en: "Collision",
        },
        detail: {
          ar: "قائمة صغيرة تحمل المتصادمين.",
          en: "A small list holds colliders.",
        },
        examples: ["chain"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "عامل الحمل (Load Factor)",
          en: "Load Factor",
        },
        role: {
          ar: "ازدحام يقاس",
          en: "Crowding measured",
        },
        detail: {
          ar: "عناصر على خانات؛ عتبة تقترب.",
          en: "Elements over slots; threshold nears.",
        },
        examples: ["0.7"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "إعادة التجزئة (Rehash)",
          en: "Rehash",
        },
        role: {
          ar: "خانات أكثر",
          en: "More slots",
        },
        detail: {
          ar: "توزيع جديد أخف ازدحامًا.",
          en: "New, less crowded distribution.",
        },
        examples: ["resize"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مفتاحان خانة واحدة",
          en: "1 · Two keys, one slot",
        },
        body: {
          ar: "Sara وLina تتصادمان.",
          en: "Sara and Lina collide.",
        },
        nodeIndex: 1,
        payload: "collision",
      },
      {
        title: {
          ar: "2 · تسلسل يدير",
          en: "2 · Chaining manages",
        },
        body: {
          ar: "قائمة الخانة تحملهما معًا.",
          en: "The slot list holds both.",
        },
        nodeIndex: 1,
        payload: "[Sara, Lina]",
      },
      {
        title: {
          ar: "3 · حمل يرتفع",
          en: "3 · Load rises",
        },
        body: {
          ar: "عامل الحمل يتجاوز العتبة.",
          en: "Load factor passes the threshold.",
        },
        nodeIndex: 2,
        payload: "0.8",
      },
      {
        title: {
          ar: "4 · جدول أكبر",
          en: "4 · Bigger table",
        },
        body: {
          ar: "خانات مضاعفة وتوزيع أخف.",
          en: "Doubled slots, lighter distribution.",
        },
        nodeIndex: 3,
        payload: "rehash ✓",
      },
    ],
  },
  "data-structures/trees-vocabulary-binary-trees": {
    title: {
      ar: "محاكاة: نزول من الجذر لورقة (Simulation: Root-to-Leaf Descent)",
      en: "Simulation: root-to-leaf descent",
    },
    intro: {
      ar: "قرار يسار أو يمين عند كل عقدة حتى ورقة.",
      en: "A left-or-right decision at each node until a leaf.",
    },
    layout: "tree",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الجذر (Root)",
          en: "Root",
        },
        role: {
          ar: "بداية النزول",
          en: "Descent start",
        },
        detail: {
          ar: "لا أب له وعمقه صفر.",
          en: "No parent, depth zero.",
        },
        examples: ["10"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الابن الأيسر (Left)",
          en: "Left",
        },
        role: {
          ar: "فرع أصغر هنا",
          en: "Smaller branch here",
        },
        detail: {
          ar: "قرار يسار عند الجذر.",
          en: "Left decision at root.",
        },
        examples: ["5"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "الابن الأيمن (Right)",
          en: "Right",
        },
        role: {
          ar: "فرع أكبر هنا",
          en: "Larger branch here",
        },
        detail: {
          ar: "قرار يمين بديل.",
          en: "Alternative right decision.",
        },
        examples: ["15"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "الورقة (Leaf)",
          en: "Leaf",
        },
        role: {
          ar: "نهاية فرع",
          en: "Branch end",
        },
        detail: {
          ar: "لا أبناء؛ النزول ينتهي.",
          en: "No children; descent ends.",
        },
        examples: ["3"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عند الجذر",
          en: "1 · At root",
        },
        body: {
          ar: "قيمة 10 وقرار اتجاه.",
          en: "Value 10 and a direction decision.",
        },
        nodeIndex: 0,
        payload: "10",
      },
      {
        title: {
          ar: "2 · يسارًا",
          en: "2 · Go left",
        },
        body: {
          ar: "ننزل لابن 5.",
          en: "Descend to child 5.",
        },
        nodeIndex: 1,
        payload: "5",
      },
      {
        title: {
          ar: "3 · يسارًا ثانية",
          en: "3 · Left again",
        },
        body: {
          ar: "ننزل لحفيد 3.",
          en: "Descend to grandchild 3.",
        },
        nodeIndex: 3,
        payload: "3",
      },
      {
        title: {
          ar: "4 · ورقة",
          en: "4 · Leaf",
        },
        body: {
          ar: "لا أبناء؛ طريق طوله سهمان.",
          en: "No children; path length two arrows.",
        },
        nodeIndex: 3,
        payload: "leaf ✓",
      },
    ],
  },
  "data-structures/tree-traversals-recursion": {
    title: {
      ar: "محاكاة: نزول وعودة تكرارية (Simulation: Recursive Descent and Return)",
      en: "Simulation: recursive descent and return",
    },
    intro: {
      ar: "نداءات تتكدس نزولًا ثم تعود صعودًا من حالة الأساس.",
      en: "Calls stack downward then return upward from the base case.",
    },
    layout: "tree",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الجذر (Root)",
          en: "Root",
        },
        role: {
          ar: "نداء أول",
          en: "First call",
        },
        detail: {
          ar: "مرور يبدأ من الجذر.",
          en: "Traversal starts at root.",
        },
        examples: ["10"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "اليسار (Left)",
          en: "Left",
        },
        role: {
          ar: "نداء أصغر",
          en: "Smaller call",
        },
        detail: {
          ar: "شجرة فرعية يسارية كاملة.",
          en: "Whole left subtree.",
        },
        examples: ["5"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "الأساس (Base)",
          en: "Base",
        },
        role: {
          ar: "None يعود",
          en: "None returns",
        },
        detail: {
          ar: "عقدة فارغة توقف النزول.",
          en: "Empty node stops descent.",
        },
        examples: ["None"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "العودة (Return)",
          en: "Return",
        },
        role: {
          ar: "صعود للمكدس",
          en: "Stack unwinds",
        },
        detail: {
          ar: "نتائج ترجع لمن نادى.",
          en: "Results return to callers.",
        },
        examples: ["pop"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · نداء جذر",
          en: "1 · Root call",
        },
        body: {
          ar: "مرور على 10 يبدأ.",
          en: "Traversal on 10 begins.",
        },
        nodeIndex: 0,
        payload: "walk(10)",
      },
      {
        title: {
          ar: "2 · نزول يسار",
          en: "2 · Descend left",
        },
        body: {
          ar: "نداء على 5 يتكدس.",
          en: "Call on 5 stacks.",
        },
        nodeIndex: 1,
        payload: "walk(5)",
      },
      {
        title: {
          ar: "3 · أساس فارغ",
          en: "3 · Empty base",
        },
        body: {
          ar: "يسار 5 فارغ فيعود فورًا.",
          en: "5's left empty, returns at once.",
        },
        nodeIndex: 2,
        payload: "None",
      },
      {
        title: {
          ar: "4 · صعود وعرض",
          en: "4 · Return and show",
        },
        body: {
          ar: "5 تعرض ثم 10 ثم يمينها.",
          en: "5 shows, then 10, then right.",
        },
        nodeIndex: 3,
        payload: "5,10,15 ✓",
      },
    ],
  },
  "data-structures/binary-search-trees": {
    title: {
      ar: "محاكاة: نزول بحث يستبعد فروعًا (Simulation: Search Descent Discarding Branches)",
      en: "Simulation: search descent discarding branches",
    },
    intro: {
      ar: "كل مقارنة تستبعد شجرة فرعية كاملة يسارًا أو يمينًا.",
      en: "Each comparison discards a whole subtree left or right.",
    },
    layout: "tree",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الجذر (Root)",
          en: "Root",
        },
        role: {
          ar: "مقارنة أولى",
          en: "First comparison",
        },
        detail: {
          ar: "أصغر يسارًا وأكبر يمينًا.",
          en: "Smaller left, larger right.",
        },
        examples: ["10"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "اليسار (Left)",
          en: "Left",
        },
        role: {
          ar: "فرع الأصغر",
          en: "Smaller branch",
        },
        detail: {
          ar: "كل قيمه أصغر من الجذر.",
          en: "All its values smaller than root.",
        },
        examples: ["5", "7"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "اليمين (Right)",
          en: "Right",
        },
        role: {
          ar: "فرع الأكبر",
          en: "Larger branch",
        },
        detail: {
          ar: "كل قيمه أكبر من الجذر.",
          en: "All its values larger than root.",
        },
        examples: ["15"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "الهدف (Target)",
          en: "Target",
        },
        role: {
          ar: "وجد أو غياب",
          en: "Found or absent",
        },
        detail: {
          ar: "None يؤكد الغياب.",
          en: "None confirms absence.",
        },
        examples: ["7"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · قارن بالجذر",
          en: "1 · Compare at root",
        },
        body: {
          ar: "7 أصغر من 10.",
          en: "7 is smaller than 10.",
        },
        nodeIndex: 0,
        payload: "7 < 10",
      },
      {
        title: {
          ar: "2 · استبعد اليمين",
          en: "2 · Discard right",
        },
        body: {
          ar: "فرع 15 كله خارج البحث.",
          en: "The whole 15 branch is out.",
        },
        nodeIndex: 2,
        payload: "discard",
      },
      {
        title: {
          ar: "3 · قارن يسارًا",
          en: "3 · Compare left",
        },
        body: {
          ar: "7 أكبر من 5 فيمينها.",
          en: "7 larger than 5, so its right.",
        },
        nodeIndex: 1,
        payload: "7 > 5",
      },
      {
        title: {
          ar: "4 · وجد",
          en: "4 · Found",
        },
        body: {
          ar: "عقدة 7 ورقة في موضعها.",
          en: "Node 7 leaf in its place.",
        },
        nodeIndex: 3,
        payload: "found ✓",
      },
    ],
  },
  "data-structures/balanced-trees-btrees-tries": {
    title: {
      ar: "محاكاة: دوران يوازن سلسلة (Simulation: Rotation Balances a Chain)",
      en: "Simulation: rotation balances a chain",
    },
    intro: {
      ar: "سلسلة يسارية ترتفع وسطها جذرًا بلا كسر ترتيب.",
      en: "A left chain lifts its middle to root without breaking order.",
    },
    layout: "tree",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "الجذر المنحرف (Skewed Root)",
          en: "Skewed Root",
        },
        role: {
          ar: "ارتفاع كبير",
          en: "Large height",
        },
        detail: {
          ar: "سلسلة 3-2-1 بحثها خطي.",
          en: "Chain 3-2-1, linear search.",
        },
        examples: ["3"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الابن الأوسط (Middle)",
          en: "Middle",
        },
        role: {
          ar: "مرشح رفع",
          en: "Lift candidate",
        },
        detail: {
          ar: "دوران يرفعه جذرًا فرعيًا.",
          en: "Rotation lifts it to subtree root.",
        },
        examples: ["2"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "الفرع الأوسط (Middle Branch)",
          en: "Middle Branch",
        },
        role: {
          ar: "يُحفظ ويوصّل",
          en: "Saved and attached",
        },
        detail: {
          ar: "لا فرع يفقد أثناء الدوران.",
          en: "No branch lost during rotation.",
        },
        examples: ["save"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "متوازنة (Balanced)",
          en: "Balanced",
        },
        role: {
          ar: "ارتفاع صغير",
          en: "Small height",
        },
        detail: {
          ar: "ترتيب محفوظ ونزول أسرع.",
          en: "Order kept, descent faster.",
        },
        examples: ["2 root"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · انحراف",
          en: "1 · Skew",
        },
        body: {
          ar: "سلسلة يسارية ارتفاعها 2 لثلاث عقد.",
          en: "Left chain height 2 for three nodes.",
        },
        nodeIndex: 0,
        payload: "3-2-1",
      },
      {
        title: {
          ar: "2 · رفع الأوسط",
          en: "2 · Lift middle",
        },
        body: {
          ar: "دوران يمين يرفع 2.",
          en: "Right rotation lifts 2.",
        },
        nodeIndex: 1,
        payload: "rotate",
      },
      {
        title: {
          ar: "3 · وصل الفروع",
          en: "3 · Attach branches",
        },
        body: {
          ar: "1 يسارًا و3 يمينًا بلا فقدان.",
          en: "1 left, 3 right, nothing lost.",
        },
        nodeIndex: 2,
        payload: "attach",
      },
      {
        title: {
          ar: "4 · توازن",
          en: "4 · Balance",
        },
        body: {
          ar: "ارتفاع 1 وترتيب 1،2،3.",
          en: "Height 1 and order 1,2,3.",
        },
        nodeIndex: 3,
        payload: "balanced ✓",
      },
    ],
  },
  "data-structures/graphs-representations": {
    title: {
      ar: "محاكاة: مدن وطرق مجاورة (Simulation: Cities and Adjacent Roads)",
      en: "Simulation: cities and adjacent roads",
    },
    intro: {
      ar: "عقدة وجيرانها المباشرون عبر حواف مسجلة بطرفين.",
      en: "A vertex and its direct neighbors via edges recorded at both ends.",
    },
    layout: "topology",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "القاهرة (Cairo)",
          en: "Cairo",
        },
        role: {
          ar: "عقدة درجة 2",
          en: "Vertex degree 2",
        },
        detail: {
          ar: "جيرانها إسكندرية وجيزة.",
          en: "Neighbors Alexandria and Giza.",
        },
        examples: ["degree 2"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الإسكندرية (Alexandria)",
          en: "Alexandria",
        },
        role: {
          ar: "جار مباشر",
          en: "Direct neighbor",
        },
        detail: {
          ar: "طريقها للقاهرة مسجل بطرفين.",
          en: "Its Cairo road recorded at both ends.",
        },
        examples: ["220 km"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "الجيزة (Giza)",
          en: "Giza",
        },
        role: {
          ar: "جار مباشر",
          en: "Direct neighbor",
        },
        detail: {
          ar: "طريق قصير للقاهرة.",
          en: "Short road to Cairo.",
        },
        examples: ["20 km"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "الحافة (Edge)",
          en: "Edge",
        },
        role: {
          ar: "رابط بطرفين",
          en: "Two-ended link",
        },
        detail: {
          ar: "غير موجهة فتسجل مرتين.",
          en: "Undirected, so recorded twice.",
        },
        examples: ["<->"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · عقدة بداية",
          en: "1 · Start vertex",
        },
        body: {
          ar: "نقف عند Cairo.",
          en: "Stand at Cairo.",
        },
        nodeIndex: 0,
        payload: "Cairo",
      },
      {
        title: {
          ar: "2 · جيران مباشرون",
          en: "2 · Direct neighbors",
        },
        body: {
          ar: "قائمة مجاورة تعرض جارين.",
          en: "Adjacency list shows two neighbors.",
        },
        nodeIndex: 3,
        payload: "[Alex, Giza]",
      },
      {
        title: {
          ar: "3 · عبور حافة",
          en: "3 · Cross an edge",
        },
        body: {
          ar: "طريق للجيزة 20 كم.",
          en: "Road to Giza, 20 km.",
        },
        nodeIndex: 2,
        payload: "20 km",
      },
      {
        title: {
          ar: "4 · عودة ممكنة",
          en: "4 · Return possible",
        },
        body: {
          ar: "تسجيل الطرفين يحفظ العودة.",
          en: "Two-end recording preserves return.",
        },
        nodeIndex: 1,
        payload: "<-> ✓",
      },
    ],
  },
  "data-structures/graph-traversal-bfs-dfs": {
    title: {
      ar: "محاكاة: تموج BFS مستوى بعد مستوى (Simulation: BFS Ripples Level by Level)",
      en: "Simulation: BFS ripples level by level",
    },
    intro: {
      ar: "طابور يزور الأقرب أولًا ومُزارة تمنع التكرار.",
      en: "A queue visits nearest first; visited prevents repeats.",
    },
    layout: "topology",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "البداية (Start)",
          en: "Start",
        },
        role: {
          ar: "مستوى صفر",
          en: "Level zero",
        },
        detail: {
          ar: "عقدة الانطلاق في الطابور.",
          en: "Starting vertex in queue.",
        },
        examples: ["Cairo"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الجيران (Neighbors)",
          en: "Neighbors",
        },
        role: {
          ar: "مستوى واحد",
          en: "Level one",
        },
        detail: {
          ar: "مباشرون يزارون أولًا.",
          en: "Direct neighbors visited first.",
        },
        examples: ["Giza", "Alex"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "جيران الجيران (Next Level)",
          en: "Next Level",
        },
        role: {
          ar: "مستوى اثنان",
          en: "Level two",
        },
        detail: {
          ar: "أبعد بخطوة يزار لاحقًا.",
          en: "One step farther, visited later.",
        },
        examples: ["Fayoum"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "المُزارة (Visited)",
          en: "Visited",
        },
        role: {
          ar: "ذاكرة اكتشاف",
          en: "Discovery memory",
        },
        detail: {
          ar: "تمنع دفع عقدة مرتين.",
          en: "Prevents enqueueing twice.",
        },
        examples: ["set"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بداية بطابور",
          en: "1 · Queue start",
        },
        body: {
          ar: "Cairo تدخل ومُزارة تعلّمها.",
          en: "Cairo enqueues and visited marks it.",
        },
        nodeIndex: 0,
        payload: "Cairo",
      },
      {
        title: {
          ar: "2 · جيران يدفعون",
          en: "2 · Neighbors enqueue",
        },
        body: {
          ar: "Giza وAlexandria خلف الطابور.",
          en: "Giza and Alexandria enqueue behind.",
        },
        nodeIndex: 1,
        payload: "level 1",
      },
      {
        title: {
          ar: "3 · مستوى تالٍ",
          en: "3 · Next level",
        },
        body: {
          ar: "Fayoum تكتشف من Giza.",
          en: "Fayoum discovered from Giza.",
        },
        nodeIndex: 2,
        payload: "level 2",
      },
      {
        title: {
          ar: "4 · لا تكرار",
          en: "4 · No repeats",
        },
        body: {
          ar: "مُزارة تمنع عودة Cairo.",
          en: "Visited prevents Cairo returning.",
        },
        nodeIndex: 3,
        payload: "visited ✓",
      },
    ],
  },
  "data-structures/weighted-graphs-dijkstra-dag": {
    title: {
      ar: "محاكاة: تثبيت الأقرب كلفة (Simulation: Finalizing Cheapest Cost)",
      en: "Simulation: finalizing cheapest cost",
    },
    intro: {
      ar: "مسافات مؤقتة تتنافس، والأصغر تثبت نهائية وترخي جيرانها.",
      en: "Tentative distances compete; smallest finalizes and relaxes neighbors.",
    },
    layout: "topology",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "البداية (Start)",
          en: "Start",
        },
        role: {
          ar: "مسافة صفر",
          en: "Distance zero",
        },
        detail: {
          ar: "مصدر الطريق وكلفة صفر.",
          en: "Path source, zero cost.",
        },
        examples: ["A=0"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "المؤقتة (Tentative)",
          en: "Tentative",
        },
        role: {
          ar: "أفضل معلوم حتى الآن",
          en: "Best known so far",
        },
        detail: {
          ar: "قد تتحسن بطريق أرخص.",
          en: "May improve via cheaper path.",
        },
        examples: ["C=10"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "التثبيت (Finalize)",
          en: "Finalize",
        },
        role: {
          ar: "أصغر مؤقتة نهائية",
          en: "Smallest tentative final",
        },
        detail: {
          ar: "لا طريق أرخص قادم بلا سالب.",
          en: "No cheaper path coming, no negatives.",
        },
        examples: ["B=1"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "الاسترخاء (Relax)",
          en: "Relax",
        },
        role: {
          ar: "تحديث جار أرخص",
          en: "Update cheaper neighbor",
        },
        detail: {
          ar: "C من 10 إلى 3 عبر B.",
          en: "C from 10 to 3 via B.",
        },
        examples: ["C=3"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · مسافات أولى",
          en: "1 · Initial distances",
        },
        body: {
          ar: "A صفر وB واحد وC عشرة.",
          en: "A zero, B one, C ten.",
        },
        nodeIndex: 0,
        payload: "A0 B1 C10",
      },
      {
        title: {
          ar: "2 · تثبيت B",
          en: "2 · Finalize B",
        },
        body: {
          ar: "أصغر مؤقتة بعد A تثبت.",
          en: "Smallest tentative after A finalizes.",
        },
        nodeIndex: 2,
        payload: "B=1",
      },
      {
        title: {
          ar: "3 · استرخاء C",
          en: "3 · Relax C",
        },
        body: {
          ar: "عبر B تصبح C ثلاثة.",
          en: "Via B, C becomes three.",
        },
        nodeIndex: 3,
        payload: "C=3",
      },
      {
        title: {
          ar: "4 · تثبيت C",
          en: "4 · Finalize C",
        },
        body: {
          ar: "أقصر كلفة نهائية 3.",
          en: "Final shortest cost 3.",
        },
        nodeIndex: 2,
        payload: "C=3 ✓",
      },
    ],
  },
  "data-structures/heaps-priority-queues": {
    title: {
      ar: "محاكاة: صعود قيمة صغيرة للقمة (Simulation: A Small Value Bubbles to Top)",
      en: "Simulation: a small value bubbles to top",
    },
    intro: {
      ar: "دفع في النهاية ومبادلات صاعدة حتى خاصية الكومة تستقر.",
      en: "Push at the end and swap upward until heap property settles.",
    },
    layout: "tree",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "النهاية (End)",
          en: "End",
        },
        role: {
          ar: "موضع دفع جديد",
          en: "New push position",
        },
        detail: {
          ar: "شكل كامل يضيف آخر خانة.",
          en: "Complete shape adds last slot.",
        },
        examples: ["push"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "الأب (Parent)",
          en: "Parent",
        },
        role: {
          ar: "مقارنة صعود",
          en: "Upward comparison",
        },
        detail: {
          ar: "إن أكبر من الجديد يتبادلان.",
          en: "If larger than new, they swap.",
        },
        examples: ["parent"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "القمة (Top)",
          en: "Top",
        },
        role: {
          ar: "أصغر الكل",
          en: "Smallest of all",
        },
        detail: {
          ar: "جذر كومة دنيا مضمون.",
          en: "Guaranteed min-heap root.",
        },
        examples: ["min"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "السحب (Pop)",
          en: "Pop",
        },
        role: {
          ar: "أخير للجذر ثم نزول",
          en: "Last to root, then down",
        },
        detail: {
          ar: "مبادلة مع أصغر ابنين.",
          en: "Swap with smaller child.",
        },
        examples: ["pop"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · دفع نهاية",
          en: "1 · Push at end",
        },
        body: {
          ar: "قيمة 1 تدخل آخر خانة.",
          en: "Value 1 enters last slot.",
        },
        nodeIndex: 0,
        payload: "push 1",
      },
      {
        title: {
          ar: "2 · صعود",
          en: "2 · Bubble up",
        },
        body: {
          ar: "تبادل أبًا أكبر حتى الجذر.",
          en: "Swap larger parents to root.",
        },
        nodeIndex: 1,
        payload: "swap up",
      },
      {
        title: {
          ar: "3 · قمة صغرى",
          en: "3 · Smallest top",
        },
        body: {
          ar: "1 جذر كومة دنيا.",
          en: "1 is min-heap root.",
        },
        nodeIndex: 2,
        payload: "top=1",
      },
      {
        title: {
          ar: "4 · سحب ونزول",
          en: "4 · Pop and sink",
        },
        body: {
          ar: "أخير للجذر وينزل لمكانه.",
          en: "Last to root, sinks to place.",
        },
        nodeIndex: 3,
        payload: "pop ✓",
      },
    ],
  },
  "data-structures/heap-applications-top-k": {
    title: {
      ar: "محاكاة: عتبة أكبر K (Simulation: Top-K Threshold)",
      en: "Simulation: top-K threshold",
    },
    intro: {
      ar: "قمة كومة صغيرة عتبة: فوقها يدخل ودونها يرفض.",
      en: "Small heap top is threshold: above enters, below rejects.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "التدفق (Stream)",
          en: "Stream",
        },
        role: {
          ar: "قيم تصل تباعًا",
          en: "Values arrive in turn",
        },
        detail: {
          ar: "لا حفظ كامل للتدفق.",
          en: "No full stream storage.",
        },
        examples: ["70", "95", "60"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "العتبة (Threshold)",
          en: "Threshold",
        },
        role: {
          ar: "قمة كومة دنيا",
          en: "Min-heap top",
        },
        detail: {
          ar: "أصغر المحفوظة حاليًا.",
          en: "Smallest currently kept.",
        },
        examples: ["heap[0]"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "المحفوظة (Kept)",
          en: "Kept",
        },
        role: {
          ar: "أفضل K حتى الآن",
          en: "Best K so far",
        },
        detail: {
          ar: "حجم ثابت K فقط.",
          en: "Fixed size K only.",
        },
        examples: ["K=3"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "المرفوضة (Rejected)",
          en: "Rejected",
        },
        role: {
          ar: "دون عتبة",
          en: "Below threshold",
        },
        detail: {
          ar: "تُنسى فورًا بلا ذاكرة.",
          en: "Forgotten instantly, no memory.",
        },
        examples: ["60"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · امتلاء أولي",
          en: "1 · Initial fill",
        },
        body: {
          ar: "أول ثلاث تدخل الكومة.",
          en: "First three enter heap.",
        },
        nodeIndex: 2,
        payload: "fill K",
      },
      {
        title: {
          ar: "2 · عتبة تظهر",
          en: "2 · Threshold appears",
        },
        body: {
          ar: "أصغر المحفوظة قمة.",
          en: "Smallest kept is top.",
        },
        nodeIndex: 1,
        payload: "threshold",
      },
      {
        title: {
          ar: "3 · قيمة أكبر",
          en: "3 · Larger value",
        },
        body: {
          ar: "92 تتجاوز عتبة فتستبدلها.",
          en: "92 passes threshold, replaces it.",
        },
        nodeIndex: 0,
        payload: "92 in",
      },
      {
        title: {
          ar: "4 · قيمة أصغر",
          en: "4 · Smaller value",
        },
        body: {
          ar: "75 دون عتبة فترفض.",
          en: "75 below threshold, rejected.",
        },
        nodeIndex: 3,
        payload: "75 out",
      },
    ],
  },
  "data-structures/choosing-data-structure": {
    title: {
      ar: "محاكاة: من عملية إلى هيكل (Simulation: From Operation to Structure)",
      en: "Simulation: from operation to structure",
    },
    intro: {
      ar: "أسئلة عمليات وتكرار وحجم تقود لقرار مبرر ومقاس.",
      en: "Operation, frequency, and size questions lead to a justified, measured decision.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "العمليات (Operations)",
          en: "Operations",
        },
        role: {
          ar: "ماذا نفعل؟",
          en: "What do we do?",
        },
        detail: {
          ar: "بحث وإضافة وترتيب وأولوية وعلاقات.",
          en: "Lookup, add, order, priority, relations.",
        },
        examples: ["search", "insert"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "التكرار والحجم (Frequency & Size)",
          en: "Frequency & Size",
        },
        role: {
          ar: "كم مرة وكم عنصرًا؟",
          en: "How often, how many?",
        },
        detail: {
          ar: "عملية حاكمة ونمو متوقع.",
          en: "Governing operation and expected growth.",
        },
        examples: ["n", "freq"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "المقايضة (Trade-off)",
          en: "Trade-off",
        },
        role: {
          ar: "وقت وذاكرة وبساطة",
          en: "Time, memory, simplicity",
        },
        detail: {
          ar: "كلف خفية على الطاولة.",
          en: "Hidden costs on the table.",
        },
        examples: ["memory"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "القياس (Benchmark)",
          en: "Benchmark",
        },
        role: {
          ar: "حكم بأرقام واقعية",
          en: "Realistic-number verdict",
        },
        detail: {
          ar: "بديلان بسيطان يقاسان ويقارنان.",
          en: "Two simple alternatives measured and compared.",
        },
        examples: ["timeit"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · حدد عمليات",
          en: "1 · Define operations",
        },
        body: {
          ar: "بحث اسم ألف مرة وإضافة نادرة.",
          en: "Name lookup a thousand times, rare addition.",
        },
        nodeIndex: 0,
        payload: "lookup",
      },
      {
        title: {
          ar: "2 · حجم وتكرار",
          en: "2 · Size and frequency",
        },
        body: {
          ar: "مليون جهة ونمو مستمر.",
          en: "A million contacts, steady growth.",
        },
        nodeIndex: 1,
        payload: "n=1M",
      },
      {
        title: {
          ar: "3 · قارن مقايضة",
          en: "3 · Compare trade-off",
        },
        body: {
          ar: "قاموس ذاكرة مقابل بحث فوري.",
          en: "Dict memory for instant lookup.",
        },
        nodeIndex: 2,
        payload: "dict",
      },
      {
        title: {
          ar: "4 · قِس وتحقق",
          en: "4 · Measure and verify",
        },
        body: {
          ar: "معيار واقعي يؤكد القرار.",
          en: "Realistic benchmark confirms decision.",
        },
        nodeIndex: 3,
        payload: "benchmark ✓",
      },
    ],
  },
  "data-structures/data-structures-capstone": {
    title: {
      ar: "محاكاة: مكتبة بهياكل متعاونة (Simulation: Library of Cooperating Structures)",
      en: "Simulation: library of cooperating structures",
    },
    intro: {
      ar: "بحث قاموس وطلب طابور وموعد كومة وتوصية رسم حول مصدر حقيقة واحد.",
      en: "Dict lookup, queue request, heap due date, and graph recommendation around one source of truth.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n1",
        label: {
          ar: "قاموس الكتب (Books Dict)",
          en: "Books Dict",
        },
        role: {
          ar: "مصدر حقيقة وبحث فوري",
          en: "Source of truth, instant lookup",
        },
        detail: {
          ar: "معرف لعنوان بقفزة تجزئة.",
          en: "ID to title by hash jump.",
        },
        examples: ["101"],
        hue: 210,
      },
      {
        id: "n2",
        label: {
          ar: "طابور الطلبات (Request Queue)",
          en: "Request Queue",
        },
        role: {
          ar: "عدالة وصول",
          en: "Arrival fairness",
        },
        detail: {
          ar: "أقدم قارئ يخدم أولًا.",
          en: "Oldest reader served first.",
        },
        examples: ["FIFO"],
        hue: 175,
      },
      {
        id: "n3",
        label: {
          ar: "كومة المواعيد (Due Heap)",
          en: "Due Heap",
        },
        role: {
          ar: "أقرب إرجاع قمة",
          en: "Soonest return on top",
        },
        detail: {
          ar: "أصغر موعد يخرج أولًا.",
          en: "Smallest deadline exits first.",
        },
        examples: ["min-heap"],
        hue: 140,
      },
      {
        id: "n4",
        label: {
          ar: "رسم التوصيات (Recommendation Graph)",
          en: "Recommendation Graph",
        },
        role: {
          ar: "أقرب كتاب مرتبط",
          en: "Nearest related book",
        },
        detail: {
          ar: "BFS من كتاب مقروء لجيرانه.",
          en: "BFS from a read book to neighbors.",
        },
        examples: ["BFS"],
        hue: 105,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · بحث معرف",
          en: "1 · ID lookup",
        },
        body: {
          ar: "كتاب 102 يظهر فوريًا.",
          en: "Book 102 appears instantly.",
        },
        nodeIndex: 0,
        payload: "Trees",
      },
      {
        title: {
          ar: "2 · خدمة طلب",
          en: "2 · Serve request",
        },
        body: {
          ar: "Sara أقدم طلب تخدم.",
          en: "Sara oldest request served.",
        },
        nodeIndex: 1,
        payload: "serve Sara",
      },
      {
        title: {
          ar: "3 · أقرب موعد",
          en: "3 · Soonest due",
        },
        body: {
          ar: "Algorithms موعده 3 قمة.",
          en: "Algorithms deadline 3 on top.",
        },
        nodeIndex: 2,
        payload: "due 3",
      },
      {
        title: {
          ar: "4 · توصية قريبة",
          en: "4 · Near recommendation",
        },
        body: {
          ar: "BFS يقترح Trees وGraphs.",
          en: "BFS suggests Trees and Graphs.",
        },
        nodeIndex: 3,
        payload: "recommend ✓",
      },
    ],
  },
};
