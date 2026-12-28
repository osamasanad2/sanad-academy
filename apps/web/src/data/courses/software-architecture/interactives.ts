import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first Software Architecture lesson. */
export const softwareArchitectureInteractives: Record<
  string,
  LessonInteractive
> = {
  "software-architecture/what-is-architecture-quality-attributes": {
    title: {
      ar: "محاكاة: رحلة طلب وسمات جودته (Request & Quality Attributes Journey)",
      en: "Simulation: a request journey and its quality attributes",
    },
    intro: {
      ar: "تتبّع طلبًا من مستخدم عبر بوابة وخدمة لقاعدة بيانات، ولاحظ سمة جودة تقاس عند كل عقدة، وانقر كل عقدة.",
      en: "Follow a request from a user through a gateway and service to a database, noticing a measured quality attribute at each node, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "user",
        label: { ar: "المستخدم (User)", en: "User" },
        role: { ar: "يبدأ الطلب وينتظر", en: "Starts the request and waits" },
        detail: {
          ar: "تجربة المستخدم تقاس بزمن استجابة مئوي p95 لا بمتوسط مطمئن؛ ذيل الزمن هو ألم أسوأ مستخدمين.",
          en: "User experience measures by p95 percentile latency, not a reassuring average; the latency tail is the worst users' pain.",
        },
        examples: ["p95 < 300ms"],
        hue: 210,
      },
      {
        id: "gateway",
        label: { ar: "بوابة API (Gateway)", en: "API gateway" },
        role: { ar: "مصادقة وحد معدل وتوجيه", en: "Auth, rate limit, routing" },
        detail: {
          ar: "حد ثقة أول: مصادقة وحد معدل يحميان ما خلفهما، وتوجيه لخدمة مناسبة بمراقبة عند الحافة.",
          en: "First trust boundary: authentication and rate limiting protect what is behind; routing to the right service with edge monitoring.",
        },
        examples: ["auth", "rate limit", "routing"],
        hue: 180,
      },
      {
        id: "service",
        label: { ar: "خدمة التطبيق (Service)", en: "Application service" },
        role: { ar: "منطق عمل ومهلات", en: "Business logic and timeouts" },
        detail: {
          ar: "منطق يعمل بمهلات على نداءات خارجية وقاطع دائرة حول تبعيات مريضة، فلا يسقط نظام بخطأ غيره.",
          en: "Logic running with timeouts on external calls and a circuit breaker around sick dependencies, so the system never falls by another's fault.",
        },
        examples: ["timeout", "circuit breaker"],
        hue: 150,
      },
      {
        id: "database",
        label: { ar: "قاعدة البيانات (Database)", en: "Database" },
        role: {
          ar: "اتساق وتوافر مقاسان",
          en: "Measured consistency and availability",
        },
        detail: {
          ar: "اتساق قوي لمال وطلبات، وتوافر بتسعات محسوبة الثمن؛ قرار مخزن بشكل وصول واتساق لا موضة.",
          en: "Strong consistency for money and orders, availability in priced nines; a store decision by access shape and consistency, not fashion.",
        },
        examples: ["ACID", "99.9% availability"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلب مستخدم", en: "1 · User request" },
        body: {
          ar: "طلب يبدأ وساعة زمن استجابة مئوي تبدأ معه.",
          en: "A request starts, and its percentile latency clock starts with it.",
        },
        nodeIndex: 0,
        payload: "GET /orders",
      },
      {
        title: { ar: "2 · حد الثقة", en: "2 · Trust boundary" },
        body: {
          ar: "بوابة تتحقق هوية وحد معدل ثم توجه لخدمة مناسبة.",
          en: "The gateway verifies identity and rate limit, then routes to the right service.",
        },
        nodeIndex: 1,
        payload: "auth + routing",
      },
      {
        title: { ar: "3 · منطق بمهلات", en: "3 · Logic with timeouts" },
        body: {
          ar: "خدمة تنفذ قواعدها بمهلات تحمي خيوطها من تبعيات معلقة.",
          en: "The service executes its rules with timeouts protecting its threads from hung dependencies.",
        },
        nodeIndex: 2,
        payload: "timeout 2s",
      },
      {
        title: { ar: "4 · بيانات متسقة", en: "4 · Consistent data" },
        body: {
          ar: "قاعدة تحفظ باتساق قوي وترد، فيكتمل طلب ضمن حد زمنه المقاس.",
          en: "The database stores with strong consistency and replies; the request completes within its measured bound.",
        },
        nodeIndex: 3,
        payload: "200 OK ✓",
      },
    ],
  },
};
