import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Tailwind CSS lesson simulation: how a utility class string becomes
 * generated CSS, keyed by `${courseSlug}/${lessonSlug}`.
 */
export const tailwindInteractives: Record<string, LessonInteractive> = {
  "tailwind-css/utility-first-philosophy": {
    title: {
      ar: "محاكاة: من سلسلة كلاسات إلى CSS مولّد (Class String to Generated CSS)",
      en: "Simulation: from a class string to generated CSS",
    },
    intro: {
      ar: "تتبّع بطاقة مكتوبة بكلاسات Tailwind: كل محطة تحوّل الوصف المباشر في HTML إلى قواعد CSS حقيقية، وانقر أي محطة لترى ما يحدث فيها وما قد يفسدها.",
      en: "Follow a card written with Tailwind classes: each station turns the direct HTML description into real CSS rules; click any station to see what happens there and what could break it.",
    },
    layout: "flow",
    nodes: [
      {
        id: "markup",
        label: { ar: "الوصف في HTML (Markup)", en: "Markup description" },
        role: {
          ar: "كلاسات أحادية الغرض على العنصر",
          en: "Single-purpose classes on the element",
        },
        detail: {
          ar: "تكتب rounded-xl bg-sky-600 p-6 text-white على البطاقة نفسها بدل اختراع اسم .card وقاعدة منفصلة. كل كلاس يصف خاصية واحدة: زوايا، خلفية، حشوة، لون نص.",
          en: "You write rounded-xl bg-sky-600 p-6 text-white on the card itself instead of inventing a .card name and separate rule. Each class describes one property: radius, background, padding, text color.",
        },
        examples: ["rounded-xl", "bg-sky-600", "p-6", "text-white"],
        hue: 205,
      },
      {
        id: "scan",
        label: { ar: "مسح المصدر (Source scan)", en: "Source scan" },
        role: {
          ar: "اكتشاف أسماء كاملة نصيًا",
          en: "Textual detection of complete names",
        },
        detail: {
          ar: "يمسح Tailwind v4 ملفات مشروعك نصيًا باحثًا عن أسماء كلاسات كاملة دون تنفيذ كودك. اسم مبني بدمج سلاسل مثل bg-${color}-500 لا يظهر كاملًا فلا يُكتشف أبدًا.",
          en: "Tailwind v4 scans your project files as text hunting complete class names without executing code. A concatenated name like bg-${color}-500 never appears complete, so it is never detected.",
        },
        examples: ["@source", "complete names", "no execution"],
        hue: 190,
      },
      {
        id: "theme",
        label: { ar: "رموز الثيم (Theme tokens)", en: "Theme tokens" },
        role: { ar: "مقاييس وألوان موحدة", en: "Unified scales and colors" },
        detail: {
          ar: "كل رقم ودرجة يأتي من مقياس مقيد: p-6 تعني 1.5rem وsky-600 درجة من لوحة. تخصيصك في @theme يبدّل القيم مركزيًا فتتبعها كل الكلاسات.",
          en: "Every number and shade comes from a constrained scale: p-6 means 1.5rem and sky-600 is a palette shade. Your @theme customization swaps values centrally and every class follows.",
        },
        examples: ["@theme", "--color-brand-500", "0.25rem scale"],
        hue: 170,
      },
      {
        id: "generate",
        label: { ar: "توليد القواعد (Rule generation)", en: "Rule generation" },
        role: {
          ar: "قاعدة واحدة لكل كلاس مستخدم",
          en: "One rule per used class",
        },
        detail: {
          ar: "يُولَّد CSS عادي فيه قاعدة لكل كلاس مستخدم مرة واحدة مهما تكرر في الصفحات، ولا شيء لآلاف الكلاسات غير المستخدمة. لهذا يتوقف حجم CSS عن النمو مع كبر المشروع.",
          en: "Plain CSS is generated with one rule per used class however often it repeats across pages, and nothing for thousands of unused utilities. That is why CSS size stops growing as the project scales.",
        },
        examples: [".p-6 { padding: 1.5rem }", "used only", "gzip tens of KB"],
        hue: 150,
      },
      {
        id: "browser",
        label: { ar: "المتصفح (Browser)", en: "Browser" },
        role: { ar: "CSS عادي بلا runtime", en: "Plain CSS, no runtime" },
        detail: {
          ar: "يصل الزائر ملف CSS ثابت قابل للتخزين المؤقت؛ لا مترجم في المتصفح ولا JavaScript للتنسيق. Play CDN وحده يشحن المترجم، ولهذا هو للتجربة فقط لا للإنتاج.",
          en: "Visitors receive a static cacheable CSS file; no in-browser compiler and no styling JavaScript. Only the Play CDN ships the compiler, which is why it is for experiments, not production.",
        },
        examples: ["static CSS", "cacheable", "no runtime"],
        hue: 130,
      },
    ],
    steps: [
      {
        title: { ar: "1 · الوصف في HTML", en: "1 · Markup description" },
        body: {
          ar: "تصف البطاقة مباشرة بكلاسات صغيرة بدل تسميتها ثم وصفها في ملف آخر.",
          en: "You describe the card directly with small classes instead of naming it then describing it elsewhere.",
        },
        nodeIndex: 0,
        payload: 'class="rounded-xl bg-sky-600 p-6" →',
      },
      {
        title: { ar: "2 · مسح المصدر", en: "2 · Source scan" },
        body: {
          ar: "الماسح النصي يلتقط الأسماء الكاملة من ملفاتك دون تنفيذ أي كود.",
          en: "The textual scanner picks complete names from your files without executing any code.",
        },
        nodeIndex: 1,
        payload: "scan →",
      },
      {
        title: { ar: "3 · رموز الثيم", en: "3 · Theme tokens" },
        body: {
          ar: "تُحل الأرقام والدرجات من مقاييس موحدة أو من @theme الخاص بعلامتك.",
          en: "Numbers and shades resolve from unified scales or your brand @theme.",
        },
        nodeIndex: 2,
        payload: "p-6 = 1.5rem →",
      },
      {
        title: { ar: "4 · توليد القواعد", en: "4 · Rule generation" },
        body: {
          ar: "قاعدة CSS واحدة لكل كلاس مستخدم، ولا شيء لغير المستخدم.",
          en: "One CSS rule per used class, and nothing for the unused.",
        },
        nodeIndex: 3,
        payload: ".bg-sky-600 { ... } →",
      },
      {
        title: { ar: "5 · المتصفح", en: "5 · Browser" },
        body: {
          ar: "CSS ثابت سريع قابل للتخزين المؤقت يرسم البطاقة كما وصفتها تمامًا.",
          en: "Fast static cacheable CSS paints the card exactly as you described it.",
        },
        nodeIndex: 4,
        payload: "paint ✓",
      },
    ],
  },
};
