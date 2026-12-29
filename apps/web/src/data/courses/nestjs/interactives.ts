import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulation for the first NestJS lesson: request journey. */
export const nestjsLessonInteractives: Record<string, LessonInteractive> = {
  "nestjs/why-nestjs-first-api": {
    title: {
      ar: "محاكاة: رحلة طلب داخل NestJS (Request Journey)",
      en: "Simulation: a request journey inside NestJS",
    },
    intro: {
      ar: "تتبّع طلب GET من العميل عبر الحارس والمتحكم والخدمة حتى الرد، وانقر كل عقدة لترى دورها.",
      en: "Follow a GET request from client through guard, controller, and service to the response, clicking each node to see its role.",
    },
    layout: "flow",
    nodes: [
      {
        id: "client",
        label: { ar: "العميل (Client)", en: "Client" },
        role: {
          ar: "يرسل طلب HTTP برمز Bearer",
          en: "Sends HTTP request with Bearer token",
        },
        detail: {
          ar: "متصفح أو جوال أو curl: طلب GET /api/v1/tasks مع ترويسة Authorization. العميل لا يعرف بنية الخادم الداخلية، فقط عقد المسارات والردود.",
          en: "Browser, mobile, or curl: GET /api/v1/tasks with an Authorization header. The client knows only the route and response contract, not server internals.",
        },
        examples: ["GET /api/v1/tasks", "Authorization: Bearer …"],
        hue: 350,
      },
      {
        id: "guard",
        label: { ar: "الحارس (Guard)", en: "Guard" },
        role: {
          ar: "يتحقق من الهوية قبل المتحكم",
          en: "Verifies identity before the controller",
        },
        detail: {
          ar: "حارس JWT يفك توقيع الرمز ويرفض المجهول بـ401 قبل أي منطق. الافتراضي مغلق، والمسارات العامة مستثناة صراحة بـ@Public.",
          en: "The JWT guard verifies the token signature and rejects anonymous requests with 401 before any logic. Default closed; public routes are explicitly exempted with @Public.",
        },
        examples: ["401 without token", "@Public() health"],
        hue: 20,
      },
      {
        id: "controller",
        label: { ar: "المتحكم (Controller)", en: "Controller" },
        role: {
          ar: "يترجم HTTP لنداء خدمة",
          en: "Translates HTTP to a service call",
        },
        detail: {
          ar: "طبقة رقيقة: يقرأ Params وQuery وBody بعد تحقق الأنابيب، ينادي الخدمة، ويشكل الرد بحالة دلالية. لا منطق عمل هنا.",
          en: "A thin layer: reads params, query, and body after pipe validation, calls the service, and shapes the response with a semantic status. No business logic here.",
        },
        examples: ["@Get()", "@Param('id', ParseIntPipe)"],
        hue: 160,
      },
      {
        id: "service",
        label: {
          ar: "الخدمة والوحدة (Service & Module)",
          en: "Service & Module",
        },
        role: {
          ar: "منطق عمل محقون داخل حدود وحدة",
          en: "Injected business logic inside a module boundary",
        },
        detail: {
          ar: "الخدمة صاحبة قواعد العمل والملكية، تصلها تبعياتها حقنًا من حاوي الوحدة. حدود الوحدة تخفي داخلها وتصدّر عقدًا صغيرًا فقط.",
          en: "The service owns business rules and ownership; dependencies arrive by injection from the module container. The module boundary hides internals and exports only a small contract.",
        },
        examples: ["@Injectable()", "exports: [TasksService]"],
        hue: 210,
      },
      {
        id: "response",
        label: { ar: "الرد (Response)", en: "Response" },
        role: {
          ar: "JSON بحالة دلالية وشكل آمن",
          en: "JSON with semantic status and safe shape",
        },
        detail: {
          ar: "DTO رد بقائمة بيضاء يمنع تسرب حقول داخلية، ومعترض يغلف النجاح ومرشح يشكل الخطأ. العميل يستلم عقدًا واضحًا نجاحًا وفشلًا.",
          en: "A response DTO allowlist prevents internal-field leaks; an interceptor envelopes success and a filter shapes errors. The client receives a clear contract for success and failure.",
        },
        examples: ["200 { data: [...] }", "404 { message, requestId }"],
        hue: 280,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلب العميل", en: "1 · Client request" },
        body: {
          ar: "يرسل العميل GET /api/v1/tasks برمز Bearer في ترويسة Authorization.",
          en: "The client sends GET /api/v1/tasks with a Bearer token in the Authorization header.",
        },
        nodeIndex: 0,
        payload: "GET /api/v1/tasks",
      },
      {
        title: { ar: "2 · فحص الحارس", en: "2 · Guard check" },
        body: {
          ar: "يتحقق حارس JWT من التوقيع والعمر ويرفق المستخدم بالطلب، أو يرفض 401.",
          en: "The JWT guard verifies signature and expiry and attaches the user, or rejects 401.",
        },
        nodeIndex: 1,
        payload: "verify token -> user",
      },
      {
        title: { ar: "3 · ترجمة المتحكم", en: "3 · Controller translation" },
        body: {
          ar: "يقرأ المتحكم الاستعلام بعد أنابيب التحقق وينادي خدمة المهام بمعرف المالك.",
          en: "The controller reads the query after validation pipes and calls the tasks service with the owner id.",
        },
        nodeIndex: 2,
        payload: "findMine(user.id)",
      },
      {
        title: { ar: "4 · منطق الخدمة", en: "4 · Service logic" },
        body: {
          ar: "تنفذ الخدمة قواعد الملكية والاستعلام داخل حدود وحدتها المحقونة.",
          en: "The service runs ownership rules and the query inside its injected module boundary.",
        },
        nodeIndex: 3,
        payload: "where ownerId = user.id",
      },
      {
        title: { ar: "5 · رد آمن", en: "5 · Safe response" },
        body: {
          ar: "يرجع JSON مغلفًا بحقول معلنة فقط وحالة 200، أو خطأ موحد بمعرف طلب.",
          en: "JSON returns enveloped with declared fields only and status 200, or a uniform error with request id.",
        },
        nodeIndex: 4,
        payload: "200 { data: [...] }",
      },
    ],
  },
};
