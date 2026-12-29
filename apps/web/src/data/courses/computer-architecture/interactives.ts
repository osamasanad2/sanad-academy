import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for every computer-architecture lesson. */
export const computerArchitectureInteractives: Record<
  string,
  LessonInteractive
> = {
  "computer-architecture/what-is-computer-architecture": {
    title: {
      ar: "محاكاة: طبقات الحاسوب من الترانزستور إلى التطبيق",
      en: "Simulation: computer layers from transistor to application",
    },
    intro: {
      ar: "انقر أي طبقة لترى عملها، ثم شغّل الرحلة لترى كيف يصعد طلبك من التطبيق إلى الترانزستور ويعود.",
      en: "Click any layer to see its job, then play the journey to watch your request descend from application to transistor and back.",
    },
    layout: "stack",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "التطبيق (Application)",
          en: "Application",
        },
        role: {
          ar: "ما تلمسه",
          en: "What you touch",
        },
        detail: {
          ar: "برنامجك يطلب جمع عددين بلغة عالية المستوى دون معرفة العتاد.",
          en: "Your program asks to add two numbers in a high-level language, knowing nothing of hardware.",
        },
        examples: ["Python", "Browser"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "نظام التشغيل (Operating System)",
          en: "Operating System",
        },
        role: {
          ar: "يدير الموارد",
          en: "Manages resources",
        },
        detail: {
          ar: "يترجم طلب التطبيق إلى تعليمات ويدير الذاكرة والصلاحيات والأجهزة.",
          en: "Translates the application request into instructions and manages memory, permissions, and devices.",
        },
        examples: ["Linux", "Windows"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "المعالج (Processor)",
          en: "Processor",
        },
        role: {
          ar: "ينفذ التعليمات",
          en: "Executes instructions",
        },
        detail: {
          ar: "يجلب التعليمة ويفكها وينفذها في سجلات ووحدة حساب.",
          en: "Fetches, decodes, and executes instructions in registers and the arithmetic unit.",
        },
        examples: ["CPU", "RISC-V"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "البوابات (Logic Gates)",
          en: "Logic Gates",
        },
        role: {
          ar: "تقرر 0 و1",
          en: "Decide 0 and 1",
        },
        detail: {
          ar: "دوائر صغيرة تنفذ AND وOR وNOT وتصنع الجامعات والسجلات.",
          en: "Small circuits implementing AND, OR, NOT, building adders and registers.",
        },
        examples: ["AND", "XOR"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الترانزستورات (Transistors)",
          en: "Transistors",
        },
        role: {
          ar: "مفاتيح كهربائية",
          en: "Electric switches",
        },
        detail: {
          ar: "مليارات المفاتيح تفتح وتغلق لتمثل البتات وتجري الحساب فعليًا.",
          en: "Billions of switches opening and closing to represent bits and physically compute.",
        },
        examples: ["FinFET", "3 nm"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "التطبيق (Application)",
          en: "Application",
        },
        body: {
          ar: "برنامجك يطلب جمع عددين بلغة عالية المستوى دون معرفة العتاد.",
          en: "Your program asks to add two numbers in a high-level language, knowing nothing of hardware.",
        },
        nodeIndex: 0,
        payload: "Python",
      },
      {
        title: {
          ar: "نظام التشغيل (Operating System)",
          en: "Operating System",
        },
        body: {
          ar: "يترجم طلب التطبيق إلى تعليمات ويدير الذاكرة والصلاحيات والأجهزة.",
          en: "Translates the application request into instructions and manages memory, permissions, and devices.",
        },
        nodeIndex: 1,
        payload: "Linux",
      },
      {
        title: {
          ar: "المعالج (Processor)",
          en: "Processor",
        },
        body: {
          ar: "يجلب التعليمة ويفكها وينفذها في سجلات ووحدة حساب.",
          en: "Fetches, decodes, and executes instructions in registers and the arithmetic unit.",
        },
        nodeIndex: 2,
        payload: "CPU",
      },
      {
        title: {
          ar: "البوابات (Logic Gates)",
          en: "Logic Gates",
        },
        body: {
          ar: "دوائر صغيرة تنفذ AND وOR وNOT وتصنع الجامعات والسجلات.",
          en: "Small circuits implementing AND, OR, NOT, building adders and registers.",
        },
        nodeIndex: 3,
        payload: "AND",
      },
      {
        title: {
          ar: "الترانزستورات (Transistors)",
          en: "Transistors",
        },
        body: {
          ar: "مليارات المفاتيح تفتح وتغلق لتمثل البتات وتجري الحساب فعليًا.",
          en: "Billions of switches opening and closing to represent bits and physically compute.",
        },
        nodeIndex: 4,
        payload: "FinFET",
      },
    ],
  },
  "computer-architecture/bits-bytes-number-systems": {
    title: {
      ar: "محاكاة: من البت إلى البايت إلى الكلمة",
      en: "Simulation: bit to byte to word",
    },
    intro: {
      ar: "انقر كل مستوى لترى كيف تتجمع البتات في بايتات وكلمات وعناوين.",
      en: "Click each level to see how bits gather into bytes, words, and addresses.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "بت (Bit)",
          en: "Bit",
        },
        role: {
          ar: "0 أو 1",
          en: "0 or 1",
        },
        detail: {
          ar: "حالة مفتاح واحد؛ كل المعلومات تبدأ هنا.",
          en: "One switch state; all information starts here.",
        },
        examples: ["0", "1"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "بايت (Byte)",
          en: "Byte",
        },
        role: {
          ar: "8 بتات",
          en: "8 bits",
        },
        detail: {
          ar: "256 قيمة ووحدة عنونة الذاكرة الأساسية.",
          en: "256 values and the basic memory addressing unit.",
        },
        examples: ["0xFF", "256"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "كلمة (Word)",
          en: "Word",
        },
        role: {
          ar: "64 بتًا غالبًا",
          en: "Usually 64 bits",
        },
        detail: {
          ar: "ما يعالجه المعالج دفعة واحدة في سجلاته.",
          en: "What the processor handles at once in its registers.",
        },
        examples: ["64-bit"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "عنوان (Address)",
          en: "Address",
        },
        role: {
          ar: "رقم البايت",
          en: "Byte number",
        },
        detail: {
          ar: "كل بايت له عنوان فريد كرقم منزل في شارع.",
          en: "Each byte has a unique address like a house number.",
        },
        examples: ["0x7FFF..."],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الذاكرة (Memory)",
          en: "Memory",
        },
        role: {
          ar: "مصفوفة بايتات",
          en: "Array of bytes",
        },
        detail: {
          ar: "مليارات البايتات المعنونة تحفظ البرامج والبيانات.",
          en: "Billions of addressed bytes holding programs and data.",
        },
        examples: ["RAM", "16 GiB"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "بت (Bit)",
          en: "Bit",
        },
        body: {
          ar: "حالة مفتاح واحد؛ كل المعلومات تبدأ هنا.",
          en: "One switch state; all information starts here.",
        },
        nodeIndex: 0,
        payload: "0",
      },
      {
        title: {
          ar: "بايت (Byte)",
          en: "Byte",
        },
        body: {
          ar: "256 قيمة ووحدة عنونة الذاكرة الأساسية.",
          en: "256 values and the basic memory addressing unit.",
        },
        nodeIndex: 1,
        payload: "0xFF",
      },
      {
        title: {
          ar: "كلمة (Word)",
          en: "Word",
        },
        body: {
          ar: "ما يعالجه المعالج دفعة واحدة في سجلاته.",
          en: "What the processor handles at once in its registers.",
        },
        nodeIndex: 2,
        payload: "64-bit",
      },
      {
        title: {
          ar: "عنوان (Address)",
          en: "Address",
        },
        body: {
          ar: "كل بايت له عنوان فريد كرقم منزل في شارع.",
          en: "Each byte has a unique address like a house number.",
        },
        nodeIndex: 3,
        payload: "0x7FFF...",
      },
      {
        title: {
          ar: "الذاكرة (Memory)",
          en: "Memory",
        },
        body: {
          ar: "مليارات البايتات المعنونة تحفظ البرامج والبيانات.",
          en: "Billions of addressed bytes holding programs and data.",
        },
        nodeIndex: 4,
        payload: "RAM",
      },
    ],
  },
  "computer-architecture/signed-integers-twos-complement": {
    title: {
      ar: "محاكاة: عجلة الأعداد الموقعة",
      en: "Simulation: the signed number wheel",
    },
    intro: {
      ar: "تتبع كيف يلتف الجمع بعد أقصى موجب إلى أقصى سالب في بايت واحد.",
      en: "Follow how addition wraps past the maximum positive to the maximum negative in one byte.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "127 أقصى موجب",
          en: "127 max positive",
        },
        role: {
          ar: "01111111",
          en: "01111111",
        },
        detail: {
          ar: "أكبر قيمة موقعة في بايت.",
          en: "Largest signed byte value.",
        },
        examples: ["0x7F"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "+1 يتجاوز",
          en: "Plus one overflows",
        },
        role: {
          ar: "الحمل يقلب الإشارة",
          en: "Carry flips the sign",
        },
        detail: {
          ar: "النتيجة 10000000 تُقرأ -128 موقعًا.",
          en: "Result 10000000 reads as -128 signed.",
        },
        examples: ["overflow"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "-128 أقصى سالب",
          en: "-128 min negative",
        },
        role: {
          ar: "10000000",
          en: "10000000",
        },
        detail: {
          ar: "لا مقابل موجب له في نفس العرض.",
          en: "It has no positive counterpart at this width.",
        },
        examples: ["0x80"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "-1 كل البتات 1",
          en: "-1 all ones",
        },
        role: {
          ar: "11111111",
          en: "11111111",
        },
        detail: {
          ar: "إضافة 1 إليه تعطي صفرًا مع حمل خارج.",
          en: "Adding 1 gives zero with carry out.",
        },
        examples: ["0xFF"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الصفر واحد",
          en: "One zero",
        },
        role: {
          ar: "00000000",
          en: "00000000",
        },
        detail: {
          ar: "لا صفر سالب في المتمم الثنائي.",
          en: "No negative zero in two's complement.",
        },
        examples: ["0x00"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "127 أقصى موجب",
          en: "127 max positive",
        },
        body: {
          ar: "أكبر قيمة موقعة في بايت.",
          en: "Largest signed byte value.",
        },
        nodeIndex: 0,
        payload: "0x7F",
      },
      {
        title: {
          ar: "+1 يتجاوز",
          en: "Plus one overflows",
        },
        body: {
          ar: "النتيجة 10000000 تُقرأ -128 موقعًا.",
          en: "Result 10000000 reads as -128 signed.",
        },
        nodeIndex: 1,
        payload: "overflow",
      },
      {
        title: {
          ar: "-128 أقصى سالب",
          en: "-128 min negative",
        },
        body: {
          ar: "لا مقابل موجب له في نفس العرض.",
          en: "It has no positive counterpart at this width.",
        },
        nodeIndex: 2,
        payload: "0x80",
      },
      {
        title: {
          ar: "-1 كل البتات 1",
          en: "-1 all ones",
        },
        body: {
          ar: "إضافة 1 إليه تعطي صفرًا مع حمل خارج.",
          en: "Adding 1 gives zero with carry out.",
        },
        nodeIndex: 3,
        payload: "0xFF",
      },
      {
        title: {
          ar: "الصفر واحد",
          en: "One zero",
        },
        body: {
          ar: "لا صفر سالب في المتمم الثنائي.",
          en: "No negative zero in two's complement.",
        },
        nodeIndex: 4,
        payload: "0x00",
      },
    ],
  },
  "computer-architecture/floating-point-ieee754": {
    title: {
      ar: "محاكاة: تشريح عدد فاصلة عائمة",
      en: "Simulation: anatomy of a float",
    },
    intro: {
      ar: "انقر أجزاء العدد لترى دور الإشارة والأس والكسر في القيمة النهائية.",
      en: "Click the parts to see how sign, exponent, and fraction shape the final value.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الإشارة (Sign)",
          en: "Sign",
        },
        role: {
          ar: "بت واحد",
          en: "One bit",
        },
        detail: {
          ar: "يقرر موجبًا أم سالبًا، وحتى الصفر له إشارة.",
          en: "Decides positive or negative; even zero has a sign.",
        },
        examples: ["0 / 1"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "الأس (Exponent)",
          en: "Exponent",
        },
        role: {
          ar: "11 بتًا منحازًا",
          en: "11 biased bits",
        },
        detail: {
          ar: "يحرّك الفاصلة فيمنح مدى حتى 10^308.",
          en: "Moves the point, giving range to 10^308.",
        },
        examples: ["bias 1023"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "الكسر (Fraction)",
          en: "Fraction",
        },
        role: {
          ar: "52 بت دقة",
          en: "52 precision bits",
        },
        detail: {
          ar: "يحمل الأرقام المعنوية ببت خفي ضمني.",
          en: "Carries significant digits with an implicit hidden bit.",
        },
        examples: ["~16 digits"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "التقريب (Rounding)",
          en: "Rounding",
        },
        role: {
          ar: "لأقرب قيمة",
          en: "To nearest",
        },
        detail: {
          ar: "ما لا يُمثَّل بدقة يُقرَّب، والخطأ يتراكم.",
          en: "What cannot be represented rounds, and error accumulates.",
        },
        examples: ["0.1+0.2"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "القيم الخاصة",
          en: "Special values",
        },
        role: {
          ar: "NaN و∞",
          en: "NaN and infinity",
        },
        detail: {
          ar: "تعلن التجاوز والنتائج غير المعرفة.",
          en: "Announce overflow and undefined results.",
        },
        examples: ["NaN", "inf"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "الإشارة (Sign)",
          en: "Sign",
        },
        body: {
          ar: "يقرر موجبًا أم سالبًا، وحتى الصفر له إشارة.",
          en: "Decides positive or negative; even zero has a sign.",
        },
        nodeIndex: 0,
        payload: "0 / 1",
      },
      {
        title: {
          ar: "الأس (Exponent)",
          en: "Exponent",
        },
        body: {
          ar: "يحرّك الفاصلة فيمنح مدى حتى 10^308.",
          en: "Moves the point, giving range to 10^308.",
        },
        nodeIndex: 1,
        payload: "bias 1023",
      },
      {
        title: {
          ar: "الكسر (Fraction)",
          en: "Fraction",
        },
        body: {
          ar: "يحمل الأرقام المعنوية ببت خفي ضمني.",
          en: "Carries significant digits with an implicit hidden bit.",
        },
        nodeIndex: 2,
        payload: "~16 digits",
      },
      {
        title: {
          ar: "التقريب (Rounding)",
          en: "Rounding",
        },
        body: {
          ar: "ما لا يُمثَّل بدقة يُقرَّب، والخطأ يتراكم.",
          en: "What cannot be represented rounds, and error accumulates.",
        },
        nodeIndex: 3,
        payload: "0.1+0.2",
      },
      {
        title: {
          ar: "القيم الخاصة",
          en: "Special values",
        },
        body: {
          ar: "تعلن التجاوز والنتائج غير المعرفة.",
          en: "Announce overflow and undefined results.",
        },
        nodeIndex: 4,
        payload: "NaN",
      },
    ],
  },
  "computer-architecture/boolean-logic-gates": {
    title: {
      ar: "محاكاة: بوابات تقرر",
      en: "Simulation: gates deciding",
    },
    intro: {
      ar: "تتبع إشارتين عبر البوابات الأساسية لترى كيف يولد القرار من البتات.",
      en: "Follow two signals through the basic gates to see decisions born from bits.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "AND",
          en: "AND",
        },
        role: {
          ar: "الكل أو لا شيء",
          en: "All or nothing",
        },
        detail: {
          ar: "1 فقط إن كان المدخلان 1؛ بوابة الاشتراط.",
          en: "1 only if both inputs are 1; the requirement gate.",
        },
        examples: ["1&1=1"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "OR",
          en: "OR",
        },
        role: {
          ar: "أي واحد يكفي",
          en: "Any suffices",
        },
        detail: {
          ar: "1 إن كان أي مدخل 1؛ بوابة البدائل.",
          en: "1 if any input is 1; the alternatives gate.",
        },
        examples: ["1|0=1"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "NOT",
          en: "NOT",
        },
        role: {
          ar: "القلب",
          en: "The flip",
        },
        detail: {
          ar: "يعكس القيمة؛ أساس النفي والطرح.",
          en: "Inverts the value; basis of negation and subtraction.",
        },
        examples: ["~1=0"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "XOR",
          en: "XOR",
        },
        role: {
          ar: "كاشف الاختلاف",
          en: "Difference detector",
        },
        detail: {
          ar: "1 عند الاختلاف؛ قلب الجمع بلا حمل.",
          en: "1 on difference; heart of carry-less addition.",
        },
        examples: ["1^0=1"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "NAND",
          en: "NAND",
        },
        role: {
          ar: "البوابة الشاملة",
          en: "Universal gate",
        },
        detail: {
          ar: "وحدها تبني كل البوابات الأخرى.",
          en: "Alone builds every other gate.",
        },
        examples: ["NAND"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "AND",
          en: "AND",
        },
        body: {
          ar: "1 فقط إن كان المدخلان 1؛ بوابة الاشتراط.",
          en: "1 only if both inputs are 1; the requirement gate.",
        },
        nodeIndex: 0,
        payload: "1&1=1",
      },
      {
        title: {
          ar: "OR",
          en: "OR",
        },
        body: {
          ar: "1 إن كان أي مدخل 1؛ بوابة البدائل.",
          en: "1 if any input is 1; the alternatives gate.",
        },
        nodeIndex: 1,
        payload: "1|0=1",
      },
      {
        title: {
          ar: "NOT",
          en: "NOT",
        },
        body: {
          ar: "يعكس القيمة؛ أساس النفي والطرح.",
          en: "Inverts the value; basis of negation and subtraction.",
        },
        nodeIndex: 2,
        payload: "~1=0",
      },
      {
        title: {
          ar: "XOR",
          en: "XOR",
        },
        body: {
          ar: "1 عند الاختلاف؛ قلب الجمع بلا حمل.",
          en: "1 on difference; heart of carry-less addition.",
        },
        nodeIndex: 3,
        payload: "1^0=1",
      },
      {
        title: {
          ar: "NAND",
          en: "NAND",
        },
        body: {
          ar: "وحدها تبني كل البوابات الأخرى.",
          en: "Alone builds every other gate.",
        },
        nodeIndex: 4,
        payload: "NAND",
      },
    ],
  },
  "computer-architecture/combinational-circuits-adder-alu": {
    title: {
      ar: "محاكاة: رحلة حمل عبر الجامعات",
      en: "Simulation: a carry journey through adders",
    },
    intro: {
      ar: "تتبع حملًا يتموج عبر المواضع حتى يكتمل المجموع وتُرفع الأعلام.",
      en: "Follow a carry rippling across positions until the sum completes and flags rise.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المدخلان A وB",
          en: "Inputs A and B",
        },
        role: {
          ar: "عددان للجمع",
          en: "Two numbers",
        },
        detail: {
          ar: "يصلان من سجلين إلى مدخلي ALU.",
          en: "Arrive from two registers into the ALU inputs.",
        },
        examples: ["A=9", "B=6"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "الجامعات الكاملة",
          en: "Full adders",
        },
        role: {
          ar: "موضعًا موضعًا",
          en: "Position by position",
        },
        detail: {
          ar: "كل جامع ينتج بت مجموع وحملًا للتالي.",
          en: "Each adder produces a sum bit and carry to the next.",
        },
        examples: ["XOR", "majority"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "الحمل المتموج",
          en: "Ripple carry",
        },
        role: {
          ar: "مصدر التأخر",
          en: "Source of delay",
        },
        detail: {
          ar: "ينتظر كل موضع حمل سابقه قبل الحسم.",
          en: "Each position waits for the previous carry.",
        },
        examples: ["lookahead"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "المضاعف",
          en: "Multiplexer",
        },
        role: {
          ar: "يختار العملية",
          en: "Selects operation",
        },
        detail: {
          ar: "إشارات التحكم تختار نتيجة الجمع أو المنطق.",
          en: "Control signals choose arithmetic or logic result.",
        },
        examples: ["MUX"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الأعلام",
          en: "Flags",
        },
        role: {
          ar: "تقرير النتيجة",
          en: "Result report",
        },
        detail: {
          ar: "صفر وسالب وحمل تقرر التفرع التالي.",
          en: "Zero, negative, carry decide the next branch.",
        },
        examples: ["Z", "N", "C"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "المدخلان A وB",
          en: "Inputs A and B",
        },
        body: {
          ar: "يصلان من سجلين إلى مدخلي ALU.",
          en: "Arrive from two registers into the ALU inputs.",
        },
        nodeIndex: 0,
        payload: "A=9",
      },
      {
        title: {
          ar: "الجامعات الكاملة",
          en: "Full adders",
        },
        body: {
          ar: "كل جامع ينتج بت مجموع وحملًا للتالي.",
          en: "Each adder produces a sum bit and carry to the next.",
        },
        nodeIndex: 1,
        payload: "XOR",
      },
      {
        title: {
          ar: "الحمل المتموج",
          en: "Ripple carry",
        },
        body: {
          ar: "ينتظر كل موضع حمل سابقه قبل الحسم.",
          en: "Each position waits for the previous carry.",
        },
        nodeIndex: 2,
        payload: "lookahead",
      },
      {
        title: {
          ar: "المضاعف",
          en: "Multiplexer",
        },
        body: {
          ar: "إشارات التحكم تختار نتيجة الجمع أو المنطق.",
          en: "Control signals choose arithmetic or logic result.",
        },
        nodeIndex: 3,
        payload: "MUX",
      },
      {
        title: {
          ar: "الأعلام",
          en: "Flags",
        },
        body: {
          ar: "صفر وسالب وحمل تقرر التفرع التالي.",
          en: "Zero, negative, carry decide the next branch.",
        },
        nodeIndex: 4,
        payload: "Z",
      },
    ],
  },
  "computer-architecture/sequential-circuits-registers-clock": {
    title: {
      ar: "محاكاة: نبضة ساعة تلتقط نتيجة",
      en: "Simulation: a clock tick captures a result",
    },
    intro: {
      ar: "تتبع قيمة تُحسب توافقيًا ثم تلتقطها السجلات عند الحافة لتبدأ الدورة التالية.",
      en: "Follow a value computed combinationally then captured by registers at the edge to start the next cycle.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "السجلات الحالية",
          en: "Current registers",
        },
        role: {
          ar: "قيم مستقرة",
          en: "Stable values",
        },
        detail: {
          ar: "تحمل مدخلات هذه الدورة بثبات.",
          en: "Hold this cycle's inputs steadily.",
        },
        examples: ["Q"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "المنطق التوافقي",
          en: "Combinational logic",
        },
        role: {
          ar: "يحسب ويتموج",
          en: "Computes and ripples",
        },
        detail: {
          ar: "ALU ومضاعفات تنتج القيمة التالية وتستقر.",
          en: "ALU and muxes produce and settle the next value.",
        },
        examples: ["ALU"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "حافة الساعة",
          en: "Clock edge",
        },
        role: {
          ar: "لحظة الالتقاط",
          en: "Capture moment",
        },
        detail: {
          ar: "كل السجلات تلتقط معًا بانضباط واحد.",
          en: "All registers capture together in one discipline.",
        },
        examples: ["rising edge"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "السجلات الجديدة",
          en: "New registers",
        },
        role: {
          ar: "حالة تالية",
          en: "Next state",
        },
        detail: {
          ar: "القيم الملتقطة تصبح مدخلات الدورة التالية.",
          en: "Captured values become next cycle's inputs.",
        },
        examples: ["D -> Q"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "المسار الحرج",
          en: "Critical path",
        },
        role: {
          ar: "يحدد التردد",
          en: "Limits frequency",
        },
        detail: {
          ar: "أطول حساب بين سجلين يفرض زمن الدورة.",
          en: "Longest computation between registers sets cycle time.",
        },
        examples: ["setup"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "السجلات الحالية",
          en: "Current registers",
        },
        body: {
          ar: "تحمل مدخلات هذه الدورة بثبات.",
          en: "Hold this cycle's inputs steadily.",
        },
        nodeIndex: 0,
        payload: "Q",
      },
      {
        title: {
          ar: "المنطق التوافقي",
          en: "Combinational logic",
        },
        body: {
          ar: "ALU ومضاعفات تنتج القيمة التالية وتستقر.",
          en: "ALU and muxes produce and settle the next value.",
        },
        nodeIndex: 1,
        payload: "ALU",
      },
      {
        title: {
          ar: "حافة الساعة",
          en: "Clock edge",
        },
        body: {
          ar: "كل السجلات تلتقط معًا بانضباط واحد.",
          en: "All registers capture together in one discipline.",
        },
        nodeIndex: 2,
        payload: "rising edge",
      },
      {
        title: {
          ar: "السجلات الجديدة",
          en: "New registers",
        },
        body: {
          ar: "القيم الملتقطة تصبح مدخلات الدورة التالية.",
          en: "Captured values become next cycle's inputs.",
        },
        nodeIndex: 3,
        payload: "D -> Q",
      },
      {
        title: {
          ar: "المسار الحرج",
          en: "Critical path",
        },
        body: {
          ar: "أطول حساب بين سجلين يفرض زمن الدورة.",
          en: "Longest computation between registers sets cycle time.",
        },
        nodeIndex: 4,
        payload: "setup",
      },
    ],
  },
  "computer-architecture/von-neumann-fetch-decode-execute": {
    title: {
      ar: "محاكاة: دورة جلب وفك وتنفيذ",
      en: "Simulation: fetch-decode-execute cycle",
    },
    intro: {
      ar: "تتبع تعليمة من الذاكرة إلى التنفيذ وعودة PC للعنوان التالي.",
      en: "Follow an instruction from memory to execution and PC to the next address.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "عداد البرنامج PC",
          en: "Program counter",
        },
        role: {
          ar: "عنوان التالية",
          en: "Next address",
        },
        detail: {
          ar: "يشير دائمًا للتعليمة القادمة.",
          en: "Always points to the coming instruction.",
        },
        examples: ["PC=0x100"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "الجلب Fetch",
          en: "Fetch",
        },
        role: {
          ar: "من الذاكرة",
          en: "From memory",
        },
        detail: {
          ar: "تُقرأ التعليمة عند PC إلى سجل التعليمة.",
          en: "Instruction at PC is read into the instruction register.",
        },
        examples: ["IR"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "الفك Decode",
          en: "Decode",
        },
        role: {
          ar: "معنى التعليمة",
          en: "Instruction meaning",
        },
        detail: {
          ar: "تُترجم البتات إلى عملية ومعاملات وإشارات تحكم.",
          en: "Bits become operation, operands, and control signals.",
        },
        examples: ["add"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "التنفيذ Execute",
          en: "Execute",
        },
        role: {
          ar: "في ALU أو الذاكرة",
          en: "In ALU or memory",
        },
        detail: {
          ar: "تُحسب النتيجة أو تُقرأ البيانات أو تُكتب.",
          en: "Result computed or data read or written.",
        },
        examples: ["ALU"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "التقدم أو القفز",
          en: "Advance or jump",
        },
        role: {
          ar: "PC جديد",
          en: "New PC",
        },
        detail: {
          ar: "PC يتقدم أو يقفز بحسب التفرع والأعلام.",
          en: "PC advances or jumps per branch and flags.",
        },
        examples: ["branch"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "عداد البرنامج PC",
          en: "Program counter",
        },
        body: {
          ar: "يشير دائمًا للتعليمة القادمة.",
          en: "Always points to the coming instruction.",
        },
        nodeIndex: 0,
        payload: "PC=0x100",
      },
      {
        title: {
          ar: "الجلب Fetch",
          en: "Fetch",
        },
        body: {
          ar: "تُقرأ التعليمة عند PC إلى سجل التعليمة.",
          en: "Instruction at PC is read into the instruction register.",
        },
        nodeIndex: 1,
        payload: "IR",
      },
      {
        title: {
          ar: "الفك Decode",
          en: "Decode",
        },
        body: {
          ar: "تُترجم البتات إلى عملية ومعاملات وإشارات تحكم.",
          en: "Bits become operation, operands, and control signals.",
        },
        nodeIndex: 2,
        payload: "add",
      },
      {
        title: {
          ar: "التنفيذ Execute",
          en: "Execute",
        },
        body: {
          ar: "تُحسب النتيجة أو تُقرأ البيانات أو تُكتب.",
          en: "Result computed or data read or written.",
        },
        nodeIndex: 3,
        payload: "ALU",
      },
      {
        title: {
          ar: "التقدم أو القفز",
          en: "Advance or jump",
        },
        body: {
          ar: "PC يتقدم أو يقفز بحسب التفرع والأعلام.",
          en: "PC advances or jumps per branch and flags.",
        },
        nodeIndex: 4,
        payload: "branch",
      },
    ],
  },
  "computer-architecture/isa-registers-addressing": {
    title: {
      ar: "محاكاة: تعليمة تصل إلى معاملاتها",
      en: "Simulation: an instruction reaches its operands",
    },
    intro: {
      ar: "تتبع تعليمة تجمع سجلين وتحمل قيمة من الذاكرة بنمط عنونة.",
      en: "Follow an instruction adding registers and loading from memory by an addressing mode.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "التعليمة",
          en: "Instruction",
        },
        role: {
          ar: "بتات مرمزة",
          en: "Encoded bits",
        },
        detail: {
          ar: "كود عملية وحقول سجلات وقيمة فورية.",
          en: "Opcode, register fields, and immediate.",
        },
        examples: ["addi"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "ملف السجلات",
          en: "Register file",
        },
        role: {
          ar: "قراءة فورية",
          en: "Instant read",
        },
        detail: {
          ar: "يقرأ مصدرين ويكتب هدفًا في دورة واحدة.",
          en: "Reads two sources, writes one destination per cycle.",
        },
        examples: ["x10", "x11"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "حساب العنوان",
          en: "Address computation",
        },
        role: {
          ar: "قاعدة + إزاحة",
          en: "Base + offset",
        },
        detail: {
          ar: "ALU تحسب عنوان الذاكرة للمصفوفات والبنى.",
          en: "ALU computes memory address for arrays and structs.",
        },
        examples: ["base+8"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الذاكرة",
          en: "Memory",
        },
        role: {
          ar: "تحميل وحفظ فقط",
          en: "Load/store only",
        },
        detail: {
          ar: "في RISC لا تلمس الذاكرة إلا تعليمات مخصصة.",
          en: "In RISC only dedicated instructions touch memory.",
        },
        examples: ["ld", "sd"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الكتابة الراجعة",
          en: "Write-back",
        },
        role: {
          ar: "نتيجة للسجل",
          en: "Result to register",
        },
        detail: {
          ar: "النتيجة تسكن سجل الهدف لدورات قادمة.",
          en: "Result lands in the destination register for later cycles.",
        },
        examples: ["rd"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "التعليمة",
          en: "Instruction",
        },
        body: {
          ar: "كود عملية وحقول سجلات وقيمة فورية.",
          en: "Opcode, register fields, and immediate.",
        },
        nodeIndex: 0,
        payload: "addi",
      },
      {
        title: {
          ar: "ملف السجلات",
          en: "Register file",
        },
        body: {
          ar: "يقرأ مصدرين ويكتب هدفًا في دورة واحدة.",
          en: "Reads two sources, writes one destination per cycle.",
        },
        nodeIndex: 1,
        payload: "x10",
      },
      {
        title: {
          ar: "حساب العنوان",
          en: "Address computation",
        },
        body: {
          ar: "ALU تحسب عنوان الذاكرة للمصفوفات والبنى.",
          en: "ALU computes memory address for arrays and structs.",
        },
        nodeIndex: 2,
        payload: "base+8",
      },
      {
        title: {
          ar: "الذاكرة",
          en: "Memory",
        },
        body: {
          ar: "في RISC لا تلمس الذاكرة إلا تعليمات مخصصة.",
          en: "In RISC only dedicated instructions touch memory.",
        },
        nodeIndex: 3,
        payload: "ld",
      },
      {
        title: {
          ar: "الكتابة الراجعة",
          en: "Write-back",
        },
        body: {
          ar: "النتيجة تسكن سجل الهدف لدورات قادمة.",
          en: "Result lands in the destination register for later cycles.",
        },
        nodeIndex: 4,
        payload: "rd",
      },
    ],
  },
  "computer-architecture/assembly-language-hands-on": {
    title: {
      ar: "محاكاة: استدعاء دالة وعودة",
      en: "Simulation: function call and return",
    },
    intro: {
      ar: "تتبع معاملات بسجلات وقفزًا وحفظ عودة على المكدس ثم استئناف المستدعي.",
      en: "Follow register arguments, a jump, return saved on stack, and caller resuming.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "المعاملات a0-a1",
          en: "Arguments a0-a1",
        },
        role: {
          ar: "في سجلات",
          en: "In registers",
        },
        detail: {
          ar: "المستدعي يضع القيم قبل القفز.",
          en: "Caller places values before jumping.",
        },
        examples: ["a0", "a1"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "jal",
          en: "jal",
        },
        role: {
          ar: "قفز وحفظ عودة",
          en: "Jump and link",
        },
        detail: {
          ar: "PC يقفز للدالة وra يحفظ عنوان الاستئناف.",
          en: "PC jumps to function, ra saves resume address.",
        },
        examples: ["ra"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "إطار المكدس",
          en: "Stack frame",
        },
        role: {
          ar: "حفظ ومحليات",
          en: "Saved and locals",
        },
        detail: {
          ar: "الدالة تحجز مساحة وتحفظ ما ستحتاجه.",
          en: "Function allocates space and saves what it needs.",
        },
        examples: ["sp"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الحساب والعودة",
          en: "Compute and return",
        },
        role: {
          ar: "النتيجة في a0",
          en: "Result in a0",
        },
        detail: {
          ar: "ret يقفز إلى ra فيستأنف المستدعي.",
          en: "ret jumps to ra and the caller resumes.",
        },
        examples: ["ret"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "المستدعي يكمل",
          en: "Caller continues",
        },
        role: {
          ar: "نتيجة جاهزة",
          en: "Result ready",
        },
        detail: {
          ar: "يقرأ a0 ويكمل من حيث توقف تمامًا.",
          en: "Reads a0 and continues exactly where it stopped.",
        },
        examples: ["a0"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "المعاملات a0-a1",
          en: "Arguments a0-a1",
        },
        body: {
          ar: "المستدعي يضع القيم قبل القفز.",
          en: "Caller places values before jumping.",
        },
        nodeIndex: 0,
        payload: "a0",
      },
      {
        title: {
          ar: "jal",
          en: "jal",
        },
        body: {
          ar: "PC يقفز للدالة وra يحفظ عنوان الاستئناف.",
          en: "PC jumps to function, ra saves resume address.",
        },
        nodeIndex: 1,
        payload: "ra",
      },
      {
        title: {
          ar: "إطار المكدس",
          en: "Stack frame",
        },
        body: {
          ar: "الدالة تحجز مساحة وتحفظ ما ستحتاجه.",
          en: "Function allocates space and saves what it needs.",
        },
        nodeIndex: 2,
        payload: "sp",
      },
      {
        title: {
          ar: "الحساب والعودة",
          en: "Compute and return",
        },
        body: {
          ar: "ret يقفز إلى ra فيستأنف المستدعي.",
          en: "ret jumps to ra and the caller resumes.",
        },
        nodeIndex: 3,
        payload: "ret",
      },
      {
        title: {
          ar: "المستدعي يكمل",
          en: "Caller continues",
        },
        body: {
          ar: "يقرأ a0 ويكمل من حيث توقف تمامًا.",
          en: "Reads a0 and continues exactly where it stopped.",
        },
        nodeIndex: 4,
        payload: "a0",
      },
    ],
  },
  "computer-architecture/datapath-control-unit": {
    title: {
      ar: "محاكاة: إشارات تحكم تقود مسار بيانات",
      en: "Simulation: control signals driving a datapath",
    },
    intro: {
      ar: "تتبع تعليمة تحميل عبر المحطات وإشارات التحكم التي تفتح كل مسار.",
      en: "Follow a load instruction across stations and the control signals opening each path.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "ذاكرة التعليمات",
          en: "Instruction memory",
        },
        role: {
          ar: "الجلب",
          en: "Fetch",
        },
        detail: {
          ar: "PC يجلب التعليمة إلى وحدة التحكم ومسار البيانات.",
          en: "PC fetches the instruction to control and datapath.",
        },
        examples: ["fetch"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "وحدة التحكم",
          en: "Control unit",
        },
        role: {
          ar: "تولّد الإشارات",
          en: "Generates signals",
        },
        detail: {
          ar: "كود العملية يصبح إشارات كتابة وقراءة واختيار.",
          en: "Opcode becomes write, read, and select signals.",
        },
        examples: ["signals"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "ملف السجلات وALU",
          en: "Register file and ALU",
        },
        role: {
          ar: "قراءة وحساب",
          en: "Read and compute",
        },
        detail: {
          ar: "تُقرأ المعاملات وتحسب ALU العنوان أو النتيجة.",
          en: "Operands read; ALU computes address or result.",
        },
        examples: ["ALU"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "ذاكرة البيانات",
          en: "Data memory",
        },
        role: {
          ar: "تحميل أو حفظ",
          en: "Load or store",
        },
        detail: {
          ar: "تقرأ قيمة أو تكتبها بحسب الإشارات.",
          en: "Reads or writes a value per signals.",
        },
        examples: ["ld/sd"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الكتابة الراجعة",
          en: "Write-back",
        },
        role: {
          ar: "نتيجة للسجل",
          en: "Result to register",
        },
        detail: {
          ar: "مضاعف يختار المصدر ويُكتب عند الحافة.",
          en: "Mux selects source; written at the edge.",
        },
        examples: ["reg_write"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "ذاكرة التعليمات",
          en: "Instruction memory",
        },
        body: {
          ar: "PC يجلب التعليمة إلى وحدة التحكم ومسار البيانات.",
          en: "PC fetches the instruction to control and datapath.",
        },
        nodeIndex: 0,
        payload: "fetch",
      },
      {
        title: {
          ar: "وحدة التحكم",
          en: "Control unit",
        },
        body: {
          ar: "كود العملية يصبح إشارات كتابة وقراءة واختيار.",
          en: "Opcode becomes write, read, and select signals.",
        },
        nodeIndex: 1,
        payload: "signals",
      },
      {
        title: {
          ar: "ملف السجلات وALU",
          en: "Register file and ALU",
        },
        body: {
          ar: "تُقرأ المعاملات وتحسب ALU العنوان أو النتيجة.",
          en: "Operands read; ALU computes address or result.",
        },
        nodeIndex: 2,
        payload: "ALU",
      },
      {
        title: {
          ar: "ذاكرة البيانات",
          en: "Data memory",
        },
        body: {
          ar: "تقرأ قيمة أو تكتبها بحسب الإشارات.",
          en: "Reads or writes a value per signals.",
        },
        nodeIndex: 3,
        payload: "ld/sd",
      },
      {
        title: {
          ar: "الكتابة الراجعة",
          en: "Write-back",
        },
        body: {
          ar: "مضاعف يختار المصدر ويُكتب عند الحافة.",
          en: "Mux selects source; written at the edge.",
        },
        nodeIndex: 4,
        payload: "reg_write",
      },
    ],
  },
  "computer-architecture/pipelining-hazards": {
    title: {
      ar: "محاكاة: خمس تعليمات في خط واحد",
      en: "Simulation: five instructions in one pipeline",
    },
    intro: {
      ar: "شاهد تعليمات متعاقبة تملأ المراحل وتخرج واحدة كل دورة بعد الامتلاء.",
      en: "Watch successive instructions fill stages and exit one per cycle once full.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "الجلب IF",
          en: "Fetch IF",
        },
        role: {
          ar: "تعليمة جديدة",
          en: "New instruction",
        },
        detail: {
          ar: "PC يجلب تعليمة كل دورة تقريبًا.",
          en: "PC fetches an instruction nearly every cycle.",
        },
        examples: ["IF"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "الفك ID",
          en: "Decode ID",
        },
        role: {
          ar: "قراءة سجلات",
          en: "Register read",
        },
        detail: {
          ar: "تُفك التعليمة وتُقرأ معاملاتها.",
          en: "Instruction decoded, operands read.",
        },
        examples: ["ID"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "التنفيذ EX",
          en: "Execute EX",
        },
        role: {
          ar: "في ALU",
          en: "In the ALU",
        },
        detail: {
          ar: "حساب أو عنوان أو مقارنة تفرع.",
          en: "Computation, address, or branch comparison.",
        },
        examples: ["EX"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الذاكرة MEM",
          en: "Memory MEM",
        },
        role: {
          ar: "تحميل وحفظ",
          en: "Load and store",
        },
        detail: {
          ar: "تصل ذاكرة البيانات عند الحاجة فقط.",
          en: "Data memory accessed only when needed.",
        },
        examples: ["MEM"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الكتابة WB",
          en: "Write-back WB",
        },
        role: {
          ar: "نتيجة للسجل",
          en: "Result to register",
        },
        detail: {
          ar: "تكتمل التعليمة وتسكن نتيجتها سجلها.",
          en: "Instruction completes; result lands in its register.",
        },
        examples: ["WB"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "الجلب IF",
          en: "Fetch IF",
        },
        body: {
          ar: "PC يجلب تعليمة كل دورة تقريبًا.",
          en: "PC fetches an instruction nearly every cycle.",
        },
        nodeIndex: 0,
        payload: "IF",
      },
      {
        title: {
          ar: "الفك ID",
          en: "Decode ID",
        },
        body: {
          ar: "تُفك التعليمة وتُقرأ معاملاتها.",
          en: "Instruction decoded, operands read.",
        },
        nodeIndex: 1,
        payload: "ID",
      },
      {
        title: {
          ar: "التنفيذ EX",
          en: "Execute EX",
        },
        body: {
          ar: "حساب أو عنوان أو مقارنة تفرع.",
          en: "Computation, address, or branch comparison.",
        },
        nodeIndex: 2,
        payload: "EX",
      },
      {
        title: {
          ar: "الذاكرة MEM",
          en: "Memory MEM",
        },
        body: {
          ar: "تصل ذاكرة البيانات عند الحاجة فقط.",
          en: "Data memory accessed only when needed.",
        },
        nodeIndex: 3,
        payload: "MEM",
      },
      {
        title: {
          ar: "الكتابة WB",
          en: "Write-back WB",
        },
        body: {
          ar: "تكتمل التعليمة وتسكن نتيجتها سجلها.",
          en: "Instruction completes; result lands in its register.",
        },
        nodeIndex: 4,
        payload: "WB",
      },
    ],
  },
  "computer-architecture/performance-cpi-amdahl": {
    title: {
      ar: "محاكاة: معادلة الأداء بثلاثة عوامل",
      en: "Simulation: the three-factor performance equation",
    },
    intro: {
      ar: "انقر كل عامل لترى من يتحكم فيه وكيف يغير زمن التنفيذ الكلي.",
      en: "Click each factor to see who controls it and how it changes total execution time.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "عدد التعليمات",
          en: "Instruction count",
        },
        role: {
          ar: "خوارزمية ومترجم",
          en: "Algorithm and compiler",
        },
        detail: {
          ar: "بحث ثنائي يقلله أسيًا مقابل خطي.",
          en: "Binary search cuts it exponentially versus linear.",
        },
        examples: ["IC"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "CPI",
          en: "CPI",
        },
        role: {
          ar: "معمارية وذاكرة",
          en: "Architecture and memory",
        },
        detail: {
          ar: "توقفات وتنبؤ ومخبئية تحدد متوسطه.",
          en: "Stalls, prediction, and cache set its average.",
        },
        examples: ["CPI"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "زمن الدورة",
          en: "Cycle time",
        },
        role: {
          ar: "تقنية وتردد",
          en: "Technology and frequency",
        },
        detail: {
          ar: "عقدة تصنيع أصغر وخط أعمق يقصرانه بكلفة طاقة.",
          en: "Smaller node and deeper pipeline shorten it at energy cost.",
        },
        examples: ["GHz"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الاختناق",
          en: "Bottleneck",
        },
        role: {
          ar: "الجزء الأكبر",
          en: "Largest fraction",
        },
        detail: {
          ar: "أمدال يجعله أولوية التحسين الوحيدة العاقلة.",
          en: "Amdahl makes it the only sane optimization priority.",
        },
        examples: ["profile"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "زمن التنفيذ",
          en: "Execution time",
        },
        role: {
          ar: "النتيجة الكلية",
          en: "Total result",
        },
        detail: {
          ar: "حاصل ضرب العوامل الثلاثة هو الحكم العادل.",
          en: "Product of the three factors is the fair verdict.",
        },
        examples: ["seconds"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "عدد التعليمات",
          en: "Instruction count",
        },
        body: {
          ar: "بحث ثنائي يقلله أسيًا مقابل خطي.",
          en: "Binary search cuts it exponentially versus linear.",
        },
        nodeIndex: 0,
        payload: "IC",
      },
      {
        title: {
          ar: "CPI",
          en: "CPI",
        },
        body: {
          ar: "توقفات وتنبؤ ومخبئية تحدد متوسطه.",
          en: "Stalls, prediction, and cache set its average.",
        },
        nodeIndex: 1,
        payload: "CPI",
      },
      {
        title: {
          ar: "زمن الدورة",
          en: "Cycle time",
        },
        body: {
          ar: "عقدة تصنيع أصغر وخط أعمق يقصرانه بكلفة طاقة.",
          en: "Smaller node and deeper pipeline shorten it at energy cost.",
        },
        nodeIndex: 2,
        payload: "GHz",
      },
      {
        title: {
          ar: "الاختناق",
          en: "Bottleneck",
        },
        body: {
          ar: "أمدال يجعله أولوية التحسين الوحيدة العاقلة.",
          en: "Amdahl makes it the only sane optimization priority.",
        },
        nodeIndex: 3,
        payload: "profile",
      },
      {
        title: {
          ar: "زمن التنفيذ",
          en: "Execution time",
        },
        body: {
          ar: "حاصل ضرب العوامل الثلاثة هو الحكم العادل.",
          en: "Product of the three factors is the fair verdict.",
        },
        nodeIndex: 4,
        payload: "seconds",
      },
    ],
  },
  "computer-architecture/interrupts-io-dma": {
    title: {
      ar: "محاكاة: مقاطعة ونقل DMA",
      en: "Simulation: interrupt and DMA transfer",
    },
    intro: {
      ar: "تتبع ضغطة مفتاح تقطع برنامجًا ونقل قرص يتم بـDMA دون إشغال المعالج.",
      en: "Follow a key press interrupting a program and a disk transfer done by DMA without occupying the CPU.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "البرنامج الرئيسي",
          en: "Main program",
        },
        role: {
          ar: "يعمل بحرية",
          en: "Works freely",
        },
        detail: {
          ar: "ينفذ تعليماته حتى ينبّه جهاز.",
          en: "Executes until a device signals.",
        },
        examples: ["main"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "تنبيه الجهاز",
          en: "Device signal",
        },
        role: {
          ar: "مقاطعة",
          en: "Interrupt",
        },
        detail: {
          ar: "لوحة مفاتيح أو قرص يعلن الجاهزية.",
          en: "Keyboard or disk announces readiness.",
        },
        examples: ["IRQ"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "حفظ السياق",
          en: "Context save",
        },
        role: {
          ar: "PC وسجلات",
          en: "PC and registers",
        },
        detail: {
          ar: "يُحفظ موضع الاستئناف كاملًا.",
          en: "Resume point saved completely.",
        },
        examples: ["stack"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "معالج المقاطعة وDMA",
          en: "Handler and DMA",
        },
        role: {
          ar: "خدمة ونقل كتل",
          en: "Service and block move",
        },
        detail: {
          ar: "خدمة قصيرة ونقل كتل بلا معالج.",
          en: "Short service; blocks move without CPU.",
        },
        examples: ["DMA"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الاستئناف",
          en: "Resume",
        },
        role: {
          ar: "كأن شيئًا لم يكن",
          en: "As if nothing happened",
        },
        detail: {
          ar: "يستعيد السياق ويكمل البرنامج من موضعه.",
          en: "Context restored; program continues from its place.",
        },
        examples: ["resume"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "البرنامج الرئيسي",
          en: "Main program",
        },
        body: {
          ar: "ينفذ تعليماته حتى ينبّه جهاز.",
          en: "Executes until a device signals.",
        },
        nodeIndex: 0,
        payload: "main",
      },
      {
        title: {
          ar: "تنبيه الجهاز",
          en: "Device signal",
        },
        body: {
          ar: "لوحة مفاتيح أو قرص يعلن الجاهزية.",
          en: "Keyboard or disk announces readiness.",
        },
        nodeIndex: 1,
        payload: "IRQ",
      },
      {
        title: {
          ar: "حفظ السياق",
          en: "Context save",
        },
        body: {
          ar: "يُحفظ موضع الاستئناف كاملًا.",
          en: "Resume point saved completely.",
        },
        nodeIndex: 2,
        payload: "stack",
      },
      {
        title: {
          ar: "معالج المقاطعة وDMA",
          en: "Handler and DMA",
        },
        body: {
          ar: "خدمة قصيرة ونقل كتل بلا معالج.",
          en: "Short service; blocks move without CPU.",
        },
        nodeIndex: 3,
        payload: "DMA",
      },
      {
        title: {
          ar: "الاستئناف",
          en: "Resume",
        },
        body: {
          ar: "يستعيد السياق ويكمل البرنامج من موضعه.",
          en: "Context restored; program continues from its place.",
        },
        nodeIndex: 4,
        payload: "resume",
      },
    ],
  },
  "computer-architecture/memory-hierarchy-locality": {
    title: {
      ar: "محاكاة: صعود هرمية الذاكرة",
      en: "Simulation: climbing the memory hierarchy",
    },
    intro: {
      ar: "تتبع طلب بيانات يصيب أو يخطئ عبر المستويات حتى يصل المعالج.",
      en: "Follow a data request hitting or missing across levels until it reaches the processor.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "السجلات",
          en: "Registers",
        },
        role: {
          ar: "دورة واحدة",
          en: "One cycle",
        },
        detail: {
          ar: "أسرع تخزين داخل قلب المعالج.",
          en: "Fastest storage in the processor's heart.",
        },
        examples: ["32 regs"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "مخبئية L1",
          en: "L1 cache",
        },
        role: {
          ar: "نحو دورة",
          en: "About a cycle",
        },
        detail: {
          ar: "عشرات الكيلوبايت لمجموعة العمل الساخنة.",
          en: "Tens of kilobytes for the hot working set.",
        },
        examples: ["32KB"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "مخبئية L2/L3",
          en: "L2/L3 cache",
        },
        role: {
          ar: "بضع إلى عشرات الدورات",
          en: "Few to tens of cycles",
        },
        detail: {
          ar: "ميغابايتات تمتص إخطاءات L1.",
          en: "Megabytes absorbing L1 misses.",
        },
        examples: ["MBs"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الذاكرة الرئيسية",
          en: "Main memory",
        },
        role: {
          ar: "مئات الدورات",
          en: "Hundreds of cycles",
        },
        detail: {
          ar: "غيغابايتات DRAM بزمن وصول عالٍ.",
          en: "Gigabytes of DRAM at high latency.",
        },
        examples: ["RAM"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "التخزين",
          en: "Storage",
        },
        role: {
          ar: "آلاف الدورات فأكثر",
          en: "Thousands of cycles plus",
        },
        detail: {
          ar: "SSD وقرص للبقاء لا للسرعة.",
          en: "SSD and disk for persistence, not speed.",
        },
        examples: ["SSD"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "السجلات",
          en: "Registers",
        },
        body: {
          ar: "أسرع تخزين داخل قلب المعالج.",
          en: "Fastest storage in the processor's heart.",
        },
        nodeIndex: 0,
        payload: "32 regs",
      },
      {
        title: {
          ar: "مخبئية L1",
          en: "L1 cache",
        },
        body: {
          ar: "عشرات الكيلوبايت لمجموعة العمل الساخنة.",
          en: "Tens of kilobytes for the hot working set.",
        },
        nodeIndex: 1,
        payload: "32KB",
      },
      {
        title: {
          ar: "مخبئية L2/L3",
          en: "L2/L3 cache",
        },
        body: {
          ar: "ميغابايتات تمتص إخطاءات L1.",
          en: "Megabytes absorbing L1 misses.",
        },
        nodeIndex: 2,
        payload: "MBs",
      },
      {
        title: {
          ar: "الذاكرة الرئيسية",
          en: "Main memory",
        },
        body: {
          ar: "غيغابايتات DRAM بزمن وصول عالٍ.",
          en: "Gigabytes of DRAM at high latency.",
        },
        nodeIndex: 3,
        payload: "RAM",
      },
      {
        title: {
          ar: "التخزين",
          en: "Storage",
        },
        body: {
          ar: "SSD وقرص للبقاء لا للسرعة.",
          en: "SSD and disk for persistence, not speed.",
        },
        nodeIndex: 4,
        payload: "SSD",
      },
    ],
  },
  "computer-architecture/cache-mapping-policies": {
    title: {
      ar: "محاكاة: بحث في مجموعة مخبئية",
      en: "Simulation: searching a cache set",
    },
    intro: {
      ar: "تتبع عنوانًا ينقسم وسمًا ومجموعة وإزاحة ويقارن بطرق المجموعة.",
      en: "Follow an address splitting into tag, set, offset and comparing against the set's ways.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "العنوان",
          en: "Address",
        },
        role: {
          ar: "بتات كاملة",
          en: "Full bits",
        },
        detail: {
          ar: "ينقسم وسمًا ومجموعة وإزاحة خط.",
          en: "Splits into tag, set, and line offset.",
        },
        examples: ["0x1234"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "المجموعة",
          en: "Set",
        },
        role: {
          ar: "مكان البحث",
          en: "Where to look",
        },
        detail: {
          ar: "فهرس المجموعة يحدد الطرق المرشحة.",
          en: "Set index selects candidate ways.",
        },
        examples: ["set 12"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "مقارنة الوسوم",
          en: "Tag comparison",
        },
        role: {
          ar: "إصابة أم إخطاء",
          en: "Hit or miss",
        },
        detail: {
          ar: "وسم مطابق وصلاحية تعني إصابة.",
          en: "Matching tag and valid means hit.",
        },
        examples: ["tag match"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "الخط والجيران",
          en: "Line and neighbors",
        },
        role: {
          ar: "64 بايتًا",
          en: "64 bytes",
        },
        detail: {
          ar: "الإزاحة تختار البايت داخل الخط المحمل.",
          en: "Offset selects the byte inside the loaded line.",
        },
        examples: ["offset"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الاستبدال",
          en: "Replacement",
        },
        role: {
          ar: "عند إخطاء وامتلاء",
          en: "On miss when full",
        },
        detail: {
          ar: "LRU تطرد الأبرد وتكتب القذر للذاكرة.",
          en: "LRU evicts coldest, writing dirty back to memory.",
        },
        examples: ["LRU"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "العنوان",
          en: "Address",
        },
        body: {
          ar: "ينقسم وسمًا ومجموعة وإزاحة خط.",
          en: "Splits into tag, set, and line offset.",
        },
        nodeIndex: 0,
        payload: "0x1234",
      },
      {
        title: {
          ar: "المجموعة",
          en: "Set",
        },
        body: {
          ar: "فهرس المجموعة يحدد الطرق المرشحة.",
          en: "Set index selects candidate ways.",
        },
        nodeIndex: 1,
        payload: "set 12",
      },
      {
        title: {
          ar: "مقارنة الوسوم",
          en: "Tag comparison",
        },
        body: {
          ar: "وسم مطابق وصلاحية تعني إصابة.",
          en: "Matching tag and valid means hit.",
        },
        nodeIndex: 2,
        payload: "tag match",
      },
      {
        title: {
          ar: "الخط والجيران",
          en: "Line and neighbors",
        },
        body: {
          ar: "الإزاحة تختار البايت داخل الخط المحمل.",
          en: "Offset selects the byte inside the loaded line.",
        },
        nodeIndex: 3,
        payload: "offset",
      },
      {
        title: {
          ar: "الاستبدال",
          en: "Replacement",
        },
        body: {
          ar: "LRU تطرد الأبرد وتكتب القذر للذاكرة.",
          en: "LRU evicts coldest, writing dirty back to memory.",
        },
        nodeIndex: 4,
        payload: "LRU",
      },
    ],
  },
  "computer-architecture/virtual-memory-tlb": {
    title: {
      ar: "محاكاة: ترجمة عنوان افتراضي",
      en: "Simulation: virtual address translation",
    },
    intro: {
      ar: "تتبع عنوانًا افتراضيًا عبر TLB وجدول الصفحات إلى إطار فيزيائي وبياناته.",
      en: "Follow a virtual address through TLB and page table to a physical frame and its data.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "العنوان الافتراضي",
          en: "Virtual address",
        },
        role: {
          ar: "صفحة + إزاحة",
          en: "Page + offset",
        },
        detail: {
          ar: "البرنامج يرى فضاءه الخاص فقط.",
          en: "Program sees only its private space.",
        },
        examples: ["VA"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "TLB",
          en: "TLB",
        },
        role: {
          ar: "ترجمة سريعة",
          en: "Fast translation",
        },
        detail: {
          ar: "إصابة تعني إطارًا فوريًا بلا جولة جداول.",
          en: "Hit means instant frame without table walk.",
        },
        examples: ["TLB hit"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "جدول الصفحات",
          en: "Page table",
        },
        role: {
          ar: "عند إخطاء TLB",
          en: "On TLB miss",
        },
        detail: {
          ar: "جولة مستويات تبحث الإطار والصلاحيات.",
          en: "Level walk finds frame and permissions.",
        },
        examples: ["walk"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "فحص الحماية",
          en: "Protection check",
        },
        role: {
          ar: "قراءة/كتابة/تنفيذ",
          en: "Read/write/execute",
        },
        detail: {
          ar: "مخالفة تثير خطأ صفحة قاتلًا.",
          en: "Violation raises a fatal page fault.",
        },
        examples: ["W^X"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "الإطار الفيزيائي",
          en: "Physical frame",
        },
        role: {
          ar: "بيانات حقيقية",
          en: "Real data",
        },
        detail: {
          ar: "العنوان الفيزيائي يصل مخبئية وذاكرة.",
          en: "Physical address reaches cache and memory.",
        },
        examples: ["PA"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "العنوان الافتراضي",
          en: "Virtual address",
        },
        body: {
          ar: "البرنامج يرى فضاءه الخاص فقط.",
          en: "Program sees only its private space.",
        },
        nodeIndex: 0,
        payload: "VA",
      },
      {
        title: {
          ar: "TLB",
          en: "TLB",
        },
        body: {
          ar: "إصابة تعني إطارًا فوريًا بلا جولة جداول.",
          en: "Hit means instant frame without table walk.",
        },
        nodeIndex: 1,
        payload: "TLB hit",
      },
      {
        title: {
          ar: "جدول الصفحات",
          en: "Page table",
        },
        body: {
          ar: "جولة مستويات تبحث الإطار والصلاحيات.",
          en: "Level walk finds frame and permissions.",
        },
        nodeIndex: 2,
        payload: "walk",
      },
      {
        title: {
          ar: "فحص الحماية",
          en: "Protection check",
        },
        body: {
          ar: "مخالفة تثير خطأ صفحة قاتلًا.",
          en: "Violation raises a fatal page fault.",
        },
        nodeIndex: 3,
        payload: "W^X",
      },
      {
        title: {
          ar: "الإطار الفيزيائي",
          en: "Physical frame",
        },
        body: {
          ar: "العنوان الفيزيائي يصل مخبئية وذاكرة.",
          en: "Physical address reaches cache and memory.",
        },
        nodeIndex: 4,
        payload: "PA",
      },
    ],
  },
  "computer-architecture/multicore-parallelism-coherence": {
    title: {
      ar: "محاكاة: أنوية تتشارك خط مخبئية",
      en: "Simulation: cores sharing a cache line",
    },
    intro: {
      ar: "تتبع كتابة نواة تبطل خطًا عند أخرى وقراءة تجلبه مشتركًا من جديد.",
      en: "Follow one core's write invalidating a line at another and a read fetching it shared again.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "نواة 0 تقرأ",
          en: "Core 0 reads",
        },
        role: {
          ar: "خط مشترك S",
          en: "Shared line S",
        },
        detail: {
          ar: "تجلب الخط لمخبئيتها الخاصة.",
          en: "Fetches the line into its private cache.",
        },
        examples: ["S"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "نواة 1 تقرأ",
          en: "Core 1 reads",
        },
        role: {
          ar: "نسخة مشتركة",
          en: "Shared copy",
        },
        detail: {
          ar: "نسختان قراءة متسقتان بلا صراع.",
          en: "Two read copies consistent, no conflict.",
        },
        examples: ["S"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "نواة 0 تكتب",
          en: "Core 0 writes",
        },
        role: {
          ar: "إبطال عند الباقي",
          en: "Invalidate others",
        },
        detail: {
          ar: "رسائل إبطال تجعل نسخة نواة 1 غير صالحة.",
          en: "Invalidation messages make core 1's copy invalid.",
        },
        examples: ["I"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "خط معدل M",
          en: "Modified line M",
        },
        role: {
          ar: "أحدث نسخة وحيدة",
          en: "Newest sole copy",
        },
        detail: {
          ar: "نواة 0 وحدها تحمل القيمة الحديثة.",
          en: "Core 0 alone holds the newest value.",
        },
        examples: ["M"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "نواة 1 تقرأ مجددًا",
          en: "Core 1 reads again",
        },
        role: {
          ar: "جلب مشترك",
          en: "Shared fetch",
        },
        detail: {
          ar: "يُمرر الخط أو يكتب ثم يشارك باتساق.",
          en: "Line forwarded or written back then shared consistently.",
        },
        examples: ["S"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "نواة 0 تقرأ",
          en: "Core 0 reads",
        },
        body: {
          ar: "تجلب الخط لمخبئيتها الخاصة.",
          en: "Fetches the line into its private cache.",
        },
        nodeIndex: 0,
        payload: "S",
      },
      {
        title: {
          ar: "نواة 1 تقرأ",
          en: "Core 1 reads",
        },
        body: {
          ar: "نسختان قراءة متسقتان بلا صراع.",
          en: "Two read copies consistent, no conflict.",
        },
        nodeIndex: 1,
        payload: "S",
      },
      {
        title: {
          ar: "نواة 0 تكتب",
          en: "Core 0 writes",
        },
        body: {
          ar: "رسائل إبطال تجعل نسخة نواة 1 غير صالحة.",
          en: "Invalidation messages make core 1's copy invalid.",
        },
        nodeIndex: 2,
        payload: "I",
      },
      {
        title: {
          ar: "خط معدل M",
          en: "Modified line M",
        },
        body: {
          ar: "نواة 0 وحدها تحمل القيمة الحديثة.",
          en: "Core 0 alone holds the newest value.",
        },
        nodeIndex: 3,
        payload: "M",
      },
      {
        title: {
          ar: "نواة 1 تقرأ مجددًا",
          en: "Core 1 reads again",
        },
        body: {
          ar: "يُمرر الخط أو يكتب ثم يشارك باتساق.",
          en: "Line forwarded or written back then shared consistently.",
        },
        nodeIndex: 4,
        payload: "S",
      },
    ],
  },
  "computer-architecture/gpu-simd-accelerators": {
    title: {
      ar: "محاكاة: warp خيوط ينفذ تعليمة واحدة",
      en: "Simulation: a warp executing one instruction",
    },
    intro: {
      ar: "تتبع 32 خيطًا يجمعون عناصر متجاورة بوصولات مدمجة وبلا تفرع متباين.",
      en: "Follow 32 threads adding neighboring elements with coalesced access and no divergence.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "إطلاق خيوط",
          en: "Thread launch",
        },
        role: {
          ar: "آلاف خيوط",
          en: "Thousands of threads",
        },
        detail: {
          ar: "كل خيط يعالج عنصرًا أو بكسلًا مستقلًا.",
          en: "Each thread processes an independent element or pixel.",
        },
        examples: ["threads"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "تجميع warps",
          en: "Warp grouping",
        },
        role: {
          ar: "32 معًا",
          en: "32 together",
        },
        detail: {
          ar: "خيوط warp تنفذ نفس التعليمة بخطوة واحدة.",
          en: "Warp threads execute the same instruction in lockstep.",
        },
        examples: ["warp"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "وصول مدمج",
          en: "Coalesced access",
        },
        role: {
          ar: "عناوين متجاورة",
          en: "Neighboring addresses",
        },
        detail: {
          ar: "معاملات ذاكرة واسعة قليلة تشبع النطاق.",
          en: "Few wide memory transactions saturate bandwidth.",
        },
        examples: ["coalesce"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "حساب متماثل",
          en: "Uniform compute",
        },
        role: {
          ar: "بلا تفرع متباين",
          en: "No divergence",
        },
        detail: {
          ar: "كل الخيوط تسلك المسار نفسه فلا تسلسل.",
          en: "All threads take the same path, no serialization.",
        },
        examples: ["SIMT"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "نتائج للذاكرة",
          en: "Results to memory",
        },
        role: {
          ar: "كتابة مدمجة",
          en: "Coalesced write",
        },
        detail: {
          ar: "تُكتب النتائج متجاورة وتبقى مقيمة لعمل تالٍ.",
          en: "Results written contiguously and stay resident for next work.",
        },
        examples: ["resident"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "إطلاق خيوط",
          en: "Thread launch",
        },
        body: {
          ar: "كل خيط يعالج عنصرًا أو بكسلًا مستقلًا.",
          en: "Each thread processes an independent element or pixel.",
        },
        nodeIndex: 0,
        payload: "threads",
      },
      {
        title: {
          ar: "تجميع warps",
          en: "Warp grouping",
        },
        body: {
          ar: "خيوط warp تنفذ نفس التعليمة بخطوة واحدة.",
          en: "Warp threads execute the same instruction in lockstep.",
        },
        nodeIndex: 1,
        payload: "warp",
      },
      {
        title: {
          ar: "وصول مدمج",
          en: "Coalesced access",
        },
        body: {
          ar: "معاملات ذاكرة واسعة قليلة تشبع النطاق.",
          en: "Few wide memory transactions saturate bandwidth.",
        },
        nodeIndex: 2,
        payload: "coalesce",
      },
      {
        title: {
          ar: "حساب متماثل",
          en: "Uniform compute",
        },
        body: {
          ar: "كل الخيوط تسلك المسار نفسه فلا تسلسل.",
          en: "All threads take the same path, no serialization.",
        },
        nodeIndex: 3,
        payload: "SIMT",
      },
      {
        title: {
          ar: "نتائج للذاكرة",
          en: "Results to memory",
        },
        body: {
          ar: "تُكتب النتائج متجاورة وتبقى مقيمة لعمل تالٍ.",
          en: "Results written contiguously and stay resident for next work.",
        },
        nodeIndex: 4,
        payload: "resident",
      },
    ],
  },
  "computer-architecture/power-reliability-security": {
    title: {
      ar: "محاكاة: من طاقة وحرارة إلى حماية",
      en: "Simulation: from power and heat to protection",
    },
    intro: {
      ar: "تتبع عبئًا يرفع حرارة فيخنق ترددًا، وذاكرة ECC تصحح قلب بت، وحماية تخمين تغلق تسربًا.",
      en: "Follow load raising heat and throttling frequency, ECC correcting a bit flip, and speculation protection closing a leak.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "عبء ونشاط تبديل",
          en: "Load and switching",
        },
        role: {
          ar: "طاقة ديناميكية",
          en: "Dynamic power",
        },
        detail: {
          ar: "ترانزستورات تبدل بمربع جهد وتردد.",
          en: "Transistors switch with voltage squared and frequency.",
        },
        examples: ["watts"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "حرارة وخنق",
          en: "Heat and throttling",
        },
        role: {
          ar: "حماية شريحة",
          en: "Chip protection",
        },
        detail: {
          ar: "تردد ينخفض ليستدام الأداء بأمان.",
          en: "Frequency drops for safe sustained performance.",
        },
        examples: ["thermal"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "ذاكرة ECC",
          en: "ECC memory",
        },
        role: {
          ar: "تصحيح قلب بت",
          en: "Bit-flip correction",
        },
        detail: {
          ar: "بتات فحص تصحح خطأ واحدًا صامتًا.",
          en: "Check bits silently correct one error.",
        },
        examples: ["ECC"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "تنفيذ تخميني",
          en: "Speculative execution",
        },
        role: {
          ar: "سرعة بمخاطرة",
          en: "Speed with risk",
        },
        detail: {
          ar: "تنبؤ يسرّع وآثار مخبئية قد تسرب.",
          en: "Prediction speeds; cache traces may leak.",
        },
        examples: ["Spectre"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "حمايات معمارية",
          en: "Architectural protections",
        },
        role: {
          ar: "عزل وحواجز",
          en: "Isolation and barriers",
        },
        detail: {
          ar: "كلفة أداء مدروسة مقابل أمن حقيقي.",
          en: "Considered performance cost for real security.",
        },
        examples: ["mitigation"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "عبء ونشاط تبديل",
          en: "Load and switching",
        },
        body: {
          ar: "ترانزستورات تبدل بمربع جهد وتردد.",
          en: "Transistors switch with voltage squared and frequency.",
        },
        nodeIndex: 0,
        payload: "watts",
      },
      {
        title: {
          ar: "حرارة وخنق",
          en: "Heat and throttling",
        },
        body: {
          ar: "تردد ينخفض ليستدام الأداء بأمان.",
          en: "Frequency drops for safe sustained performance.",
        },
        nodeIndex: 1,
        payload: "thermal",
      },
      {
        title: {
          ar: "ذاكرة ECC",
          en: "ECC memory",
        },
        body: {
          ar: "بتات فحص تصحح خطأ واحدًا صامتًا.",
          en: "Check bits silently correct one error.",
        },
        nodeIndex: 2,
        payload: "ECC",
      },
      {
        title: {
          ar: "تنفيذ تخميني",
          en: "Speculative execution",
        },
        body: {
          ar: "تنبؤ يسرّع وآثار مخبئية قد تسرب.",
          en: "Prediction speeds; cache traces may leak.",
        },
        nodeIndex: 3,
        payload: "Spectre",
      },
      {
        title: {
          ar: "حمايات معمارية",
          en: "Architectural protections",
        },
        body: {
          ar: "كلفة أداء مدروسة مقابل أمن حقيقي.",
          en: "Considered performance cost for real security.",
        },
        nodeIndex: 4,
        payload: "mitigation",
      },
    ],
  },
  "computer-architecture/capstone-design-mini-computer": {
    title: {
      ar: "محاكاة: حاسوبك المصغر يعمل كاملًا",
      en: "Simulation: your miniature computer running whole",
    },
    intro: {
      ar: "تتبع برنامجًا من ISA موثقة عبر معالج ومخبئية ومقاطعة إلى مخرجات مقاسة.",
      en: "Follow a program from documented ISA through processor, cache, and interrupt to measured outputs.",
    },
    layout: "flow",
    nodes: [
      {
        id: "n0",
        label: {
          ar: "ISA موثقة",
          en: "Documented ISA",
        },
        role: {
          ar: "عقد التصميم",
          en: "Design contract",
        },
        detail: {
          ar: "تعليمات وسجلات وعنونة مبررة مكتوبة.",
          en: "Justified written instructions, registers, addressing.",
        },
        examples: ["ISA"],
        hue: 265,
      },
      {
        id: "n1",
        label: {
          ar: "معالج محاكى",
          en: "Simulated processor",
        },
        role: {
          ar: "جلب وفك وتنفيذ",
          en: "Fetch-decode-execute",
        },
        detail: {
          ar: "سجلات وALU وأعلام وPC يعملون معًا.",
          en: "Registers, ALU, flags, and PC working together.",
        },
        examples: ["CPU"],
        hue: 225,
      },
      {
        id: "n2",
        label: {
          ar: "مخبئية مقاسة",
          en: "Measured cache",
        },
        role: {
          ar: "إصابة وإخطاء",
          en: "Hit and miss",
        },
        detail: {
          ar: "عدّادات تثبت أثر المحلية بالأرقام.",
          en: "Counters prove locality effect in numbers.",
        },
        examples: ["cache"],
        hue: 190,
      },
      {
        id: "n3",
        label: {
          ar: "مقاطعة شفافة",
          en: "Transparent interrupt",
        },
        role: {
          ar: "حفظ سياق",
          en: "Context save",
        },
        detail: {
          ar: "خدمة واستئناف بلا إفساد برنامج رئيسي.",
          en: "Service and resume without corrupting main program.",
        },
        examples: ["IRQ"],
        hue: 150,
      },
      {
        id: "n4",
        label: {
          ar: "تقرير وشهادة",
          en: "Report and certificate",
        },
        role: {
          ar: "روبرك 100",
          en: "100-point rubric",
        },
        detail: {
          ar: "قياس ومقايضات واجتياز بوابات وشهادة.",
          en: "Measurement, trade-offs, passed gates, certificate.",
        },
        examples: ["100 pts"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: {
          ar: "ISA موثقة",
          en: "Documented ISA",
        },
        body: {
          ar: "تعليمات وسجلات وعنونة مبررة مكتوبة.",
          en: "Justified written instructions, registers, addressing.",
        },
        nodeIndex: 0,
        payload: "ISA",
      },
      {
        title: {
          ar: "معالج محاكى",
          en: "Simulated processor",
        },
        body: {
          ar: "سجلات وALU وأعلام وPC يعملون معًا.",
          en: "Registers, ALU, flags, and PC working together.",
        },
        nodeIndex: 1,
        payload: "CPU",
      },
      {
        title: {
          ar: "مخبئية مقاسة",
          en: "Measured cache",
        },
        body: {
          ar: "عدّادات تثبت أثر المحلية بالأرقام.",
          en: "Counters prove locality effect in numbers.",
        },
        nodeIndex: 2,
        payload: "cache",
      },
      {
        title: {
          ar: "مقاطعة شفافة",
          en: "Transparent interrupt",
        },
        body: {
          ar: "خدمة واستئناف بلا إفساد برنامج رئيسي.",
          en: "Service and resume without corrupting main program.",
        },
        nodeIndex: 3,
        payload: "IRQ",
      },
      {
        title: {
          ar: "تقرير وشهادة",
          en: "Report and certificate",
        },
        body: {
          ar: "قياس ومقايضات واجتياز بوابات وشهادة.",
          en: "Measurement, trade-offs, passed gates, certificate.",
        },
        nodeIndex: 4,
        payload: "100 pts",
      },
    ],
  },
};
