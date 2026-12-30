import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive instruction-execution simulation for the first Assembly lesson. */
export const assemblyLessonInteractives: Record<string, LessonInteractive> = {
  "assembly-fundamentals/assembly-from-zero-fetch-decode-execute": {
    title: {
      ar: "محاكاة تنفيذ تعليمات: جلب وفك وتنفيذ دالة add2 (Instruction Execution Simulation)",
      en: "Instruction execution simulation: fetch, decode, execute add2",
    },
    intro: {
      ar: "تتبع المعالج وهو يجلب تعليمة lea من عنوان RIP ويفكها وينفذها على سجلين ثم يعود بـret، وانقر كل عقدة.",
      en: "Trace the CPU fetching the lea instruction at RIP, decoding it, executing it on two registers, then returning with ret. Click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "rip",
        label: { ar: "مؤشر التعليمة (RIP)", en: "Instruction pointer (RIP)" },
        role: { ar: "عنوان التعليمة التالية", en: "Next instruction address" },
        detail: {
          ar: "يبدأ RIP عند وسم add2. الوسم اسم لعنوان، والمعالج يجلب البايتات من هذا العنوان.",
          en: "RIP starts at the add2 label. A label names an address, and the CPU fetches bytes from it.",
        },
        examples: ["RIP = &add2"],
        hue: 265,
      },
      {
        id: "fetch-decode",
        label: { ar: "جلب وفك (Fetch & Decode)", en: "Fetch and decode" },
        role: {
          ar: "بايتات تصبح عملية ومعاملات",
          en: "Bytes become operation and operands",
        },
        detail: {
          ar: "يجلب المعالج بايتات lea (%rdi,%rsi),%rax ويفكها: عملية حساب عنوان، ومصدران rdi وrsi، ووجهة rax.",
          en: "The CPU fetches the bytes of lea (%rdi,%rsi),%rax and decodes: address computation, sources rdi and rsi, destination rax.",
        },
        examples: ["lea", "rdi + rsi"],
        hue: 230,
      },
      {
        id: "registers",
        label: { ar: "السجلات (Registers)", en: "Registers" },
        role: { ar: "rdi=40 وrsi=2", en: "rdi=40 and rsi=2" },
        detail: {
          ar: "اتفاقية System V وضعت الوسيطين في rdi وrsi قبل النداء. التنفيذ يحسب 40+2 ويكتب 42 في rax دون لمس الذاكرة.",
          en: "System V placed the arguments in rdi and rsi before the call. Execution computes 40+2 and writes 42 into rax without touching memory.",
        },
        examples: ["40 + 2", "rax = 42"],
        hue: 160,
      },
      {
        id: "ret",
        label: { ar: "العودة (ret)", en: "Return (ret)" },
        role: { ar: "RIP من المكدس", en: "RIP from the stack" },
        detail: {
          ar: "يتقدم RIP إلى ret فتسحب عنوان العودة من المكدس وتقفز إليه، فيطبع برنامج C القيمة 42 من rax.",
          en: "RIP advances to ret, which pops the return address from the stack and jumps there; the C program prints 42 from rax.",
        },
        examples: ["ret", "print 42"],
        hue: 35,
      },
    ],
    steps: [
      {
        title: { ar: "1 · جلب من RIP", en: "1 · Fetch at RIP" },
        body: {
          ar: "RIP عند add2 فيجلب المعالج بايتات أول تعليمة.",
          en: "RIP is at add2; the CPU fetches the first instruction's bytes.",
        },
        nodeIndex: 0,
        payload: "fetch",
      },
      {
        title: { ar: "2 · فك الترميز", en: "2 · Decode" },
        body: {
          ar: "البايتات تعني lea: احسب rdi+rsi واكتب في rax.",
          en: "The bytes mean lea: compute rdi+rsi, write rax.",
        },
        nodeIndex: 1,
        payload: "lea",
      },
      {
        title: { ar: "3 · تنفيذ على سجلات", en: "3 · Execute on registers" },
        body: {
          ar: "40+2 يساوي 42 في rax، وRIP يتقدم إلى ret.",
          en: "40+2 equals 42 in rax; RIP advances to ret.",
        },
        nodeIndex: 2,
        payload: "rax=42",
      },
      {
        title: { ar: "4 · عودة وطباعة", en: "4 · Return and print" },
        body: {
          ar: "ret تعيد التحكم للمنادي فيطبع 42. جربناها فعليًا بـgcc.",
          en: "ret returns control to the caller, which prints 42. We actually ran this with gcc.",
        },
        nodeIndex: 3,
        payload: "42 ✓",
      },
    ],
  },
};
