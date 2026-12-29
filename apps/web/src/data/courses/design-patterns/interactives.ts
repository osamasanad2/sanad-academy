import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Design Patterns lesson. */
export const designPatternsInteractives: Record<string, LessonInteractive> = {
  "design-patterns/why-patterns-coupling-cohesion": {
    title: {
      ar: "محاكاة: رحلة إشعار عبر واجهة واحدة (Notification Interface Journey)",
      en: "Simulation: a notification journey through one interface",
    },
    intro: {
      ar: "تتبّع إشعارًا من دالة notify إلى قناة إرسال دون أن تعرف الدالة نوع القناة، وانقر كل عقدة.",
      en: "Follow a notification from the notify function to a sending channel without the function knowing the channel type, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "caller",
        label: { ar: "المستدعي (Caller)", en: "Caller" },
        role: { ar: "يطلب إشعارًا فقط", en: "Only requests a notification" },
        detail: {
          ar: "كود التطبيق يطلب إرسال رسالة ولا يعرف قناة بعينها؛ يعرف واجهة send الصغيرة فقط، وهذا اقتران منخفض.",
          en: "Application code requests sending a message and knows no specific channel; only the small send interface. That is low coupling.",
        },
        examples: ["notify(channel, msg)"],
        hue: 210,
      },
      {
        id: "interface",
        label: { ar: "الواجهة send (Interface)", en: "send interface" },
        role: { ar: "عقد صغير ثابت", en: "A small stable contract" },
        detail: {
          ar: "كل قناة تنفذ send بنفس التوقيع؛ إضافة قناة جديدة كلاس جديد بلا تعديل في المستدعي، وهذا فتح للإضافة وإغلاق للتعديل.",
          en: "Every channel implements send with the same signature; a new channel is a new class with no caller edits—open for extension, closed for modification.",
        },
        examples: ["send(msg)"],
        hue: 180,
      },
      {
        id: "email",
        label: { ar: "قناة بريد (Email)", en: "Email channel" },
        role: { ar: "تنفيذ ملموس واحد", en: "One concrete implementation" },
        detail: {
          ar: "كلاس صغير متماسك مسؤوليته الإرسال بالبريد فقط؛ سبب واحد للتغيير وتماسك عالٍ.",
          en: "A small cohesive class whose only responsibility is email sending; one reason to change, high cohesion.",
        },
        examples: ["Email().send(msg)"],
        hue: 150,
      },
      {
        id: "sms",
        label: { ar: "قناة رسائل (SMS)", en: "SMS channel" },
        role: {
          ar: "بديل يتبادل بحرية",
          en: "A freely interchangeable alternative",
        },
        detail: {
          ar: "نفس الواجهة بتنفيذ مختلف؛ تبديل القناة وقت التشغيل بالتركيب دون وراثة ودون لمس المستدعي.",
          en: "Same interface, different implementation; swap channels at runtime by composition, without inheritance and without touching the caller.",
        },
        examples: ["Sms().send(msg)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلب إشعار", en: "1 · Request notification" },
        body: {
          ar: "المستدعي ينادي notify بقناة ورسالة دون معرفة نوع القناة.",
          en: "The caller invokes notify with a channel and message, not knowing the channel type.",
        },
        nodeIndex: 0,
        payload: "notify(channel, msg)",
      },
      {
        title: { ar: "2 · عبر الواجهة", en: "2 · Through the interface" },
        body: {
          ar: "النداء يعبر عقد send الصغير الثابت مهما كان التنفيذ خلفه.",
          en: "The call crosses the small stable send contract whatever implementation sits behind it.",
        },
        nodeIndex: 1,
        payload: "send(msg)",
      },
      {
        title: { ar: "3 · تنفيذ بريد", en: "3 · Email executes" },
        body: {
          ar: "قناة البريد ترسل فعليًا بمسؤوليتها الواحدة المتماسكة.",
          en: "The email channel actually sends with its single cohesive responsibility.",
        },
        nodeIndex: 2,
        payload: "Email: Order shipped",
      },
      {
        title: { ar: "4 · تبديل قناة", en: "4 · Swap channel" },
        body: {
          ar: "نفس المستدعي مع قناة رسائل؛ لا تعديل في كود الطلب إطلاقًا.",
          en: "Same caller with an SMS channel; zero edits to requesting code.",
        },
        nodeIndex: 3,
        payload: "SMS: Order shipped",
      },
    ],
  },
};
