import type { CourseLesson } from "@/data/course-types";

/**
 * وحدة متقدمة مضافة في نهاية الكورس (تدقيق Full Stack 2026-12-28):
 * تسد فجوات Express وORM والزمن الحقيقي وJWT دون كسر ترتيب الدروس المنشورة.
 */
export const nodejsUnit4Lessons: CourseLesson[] = [
  {
    slug: "nodejs-express-middleware-routing-security",
    titleAr:
      "Express بعمق: التوجيه والوسائط `Middleware` ومعالجة الأخطاء والتحصين",
    titleEn:
      "Express in depth: routing, middleware, error handling, and hardening",
    summaryAr:
      "بناء واجهة `REST` إنتاجية بـ`Express 5` فوق خادم `node:http` الذي بنيته يدويًا: سلسلة الوسائط (`Middleware Chain`) وترتيبها الحاسم، الموجّهات (`Router`) وتقسيم المسارات، التحقق من المدخلات بـ`Zod` قبل وصولها لمنطق الأعمال، معالج أخطاء مركزي بأربع وسائط يحوّل كل فشل إلى غلاف خطأ موحد، وتحصين الحافة بـ`helmet` و`cors` مقيد الأصول و`express-rate-limit` وحدود حجم الجسم، مع فهم ما يفعله Express داخليًا فوق `node:http` ومتى تختاره مقابل بدائل أخف أو أطر أثقل.",
    summaryEn:
      "Building a production REST API with Express 5 on top of the node:http server you built by hand: the middleware chain and why its order is decisive, routers that split routes by resource, Zod validation before input reaches business logic, a central four-argument error handler that turns every failure into one error envelope, and edge hardening with helmet, origin-restricted cors, express-rate-limit, and body-size limits—plus what Express actually does over node:http and when to choose it over lighter or heavier frameworks.",
    duration: "130 دقيقة",
    source: "https://expressjs.com/en/guide/using-middleware.html",
    prerequisitesAr: [
      "بناء خادم `node:http` يدويًا وفهم الطلب والرد والترويسات كما في الوحدة الأولى.",
      "تصميم `REST` والتحقق من المدخلات وأغلفة الأخطاء كما في الوحدة الثانية.",
      "إتقان `async`/`await` ومعالجة الأخطاء والوحدات `ESM`.",
    ],
    prerequisitesEn: [
      "Building a node:http server by hand and understanding requests, responses, and headers from Unit 1.",
      "REST design, input validation, and error envelopes from Unit 2.",
      "Fluency with async/await, error handling, and ESM modules.",
    ],
    objectivesAr: [
      "شرح سلسلة الوسائط في Express وترتيب تنفيذها ودور `next()` و`next(err)`.",
      "تقسيم المسارات بموجّهات `Router` لكل مورد وتركيبها تحت بادئة إصدار.",
      "التحقق من جسم الطلب بـ`Zod` في وسيط واحد يعيد `422` بغلاف موحد.",
      "بناء معالج أخطاء مركزي يميّز أخطاء العميل المتوقعة عن أعطال الخادم ولا يسرّب التفاصيل الداخلية.",
      "تحصين الحافة بـ`helmet` و`cors` وحدّ المعدل وحدّ حجم الجسم وإخفاء `x-powered-by`.",
    ],
    objectivesEn: [
      "Explain the Express middleware chain, its execution order, and the roles of next() and next(err).",
      "Split routes with one Router per resource and mount them under a version prefix.",
      "Validate request bodies with Zod in one middleware that returns 422 in a unified envelope.",
      "Build a central error handler that separates expected client errors from server faults without leaking internals.",
      "Harden the edge with helmet, cors, rate limiting, body-size limits, and removing x-powered-by.",
    ],
    explanationAr: [
      "في الوحدة الأولى بنيت خادم `HTTP` بيدك: قرأت الجسم قطعة قطعة، وفحصت المسار والطريقة بسلسلة شروط، وكتبت الترويسات بنفسك. **Express** لا يلغي شيئًا من ذلك؛ هو طبقة تنظيم رقيقة فوق `node:http` تمنحك ثلاث أدوات: **موجّهًا** يطابق الطريقة والمسار بأنماط مثل `/notes/:id`، و**سلسلة وسائط** (`Middleware`) تمر عليها كل طلباتك بالترتيب، وكائنَي `req`/`res` موسّعين بمساعدات مثل `res.json()`. فهم هذا مهم: كل ما تعلمته عن الترويسات والتدفقات والإيقاف الرشيق يبقى ساريًا، وExpress مجرد هيكل يجعل الكود قابلًا للنمو بدل سلسلة شروط عملاقة.",
      "الوسيط دالة بثلاث وسائط `(req, res, next)`: تفعل شيئًا (تقرأ الجسم، تتحقق من هوية، تضيف ترويسة) ثم إما تنهي الرد أو تستدعي `next()` لتمرير الطلب للوسيط التالي. **الترتيب هو التصميم**: `helmet` أولًا ليضع ترويسات الأمان على كل رد حتى ردود الأخطاء، ثم `cors`، ثم محلل `JSON` بحدّ حجم، ثم حدّ المعدل، ثم الموجّهات، ثم معالج «مسار غير موجود»، وأخيرًا معالج الأخطاء. وسيط يأتي بعد الموجّهات لن يرى الطلبات التي أجاب عنها الموجّه، ومعالج أخطاء قبل الموجّهات لن يلتقط أخطاءها. في Express 5 أصبحت الأخطاء المرمية داخل معالجات `async` تصل تلقائيًا إلى معالج الأخطاء دون لفّها بـ`try/catch` أو تمريرها يدويًا، وهو تغيير جوهري عن Express 4 الذي كان يترك الرفض غير المعالج يعلّق الطلب.",
      "معالج الأخطاء يميّزه عدد وسائطه: **أربع وسائط** `(err, req, res, next)` حتى لو لم تستخدم `next`. وظيفته تحويل كل فشل إلى غلاف واحد `{ error: { code, message } }` كما صممته في درس REST: أخطاء متوقعة تحمل `status` و`code` (تحقق `422`، غير موجود `404`) تُعاد رسالتها للعميل، وأي خطأ آخر يُسجَّل داخليًا بكامل تفاصيله ويُعاد للعميل `500` برسالة عامة لا تسرّب أسماء جداول أو مسارات ملفات. والتحقق بـ`Zod` يحدث في وسيط قبل المعالج: مخطط يصف شكل الجسم، و`safeParse` إما يعيد بيانات نظيفة مكتوبة الأنواع تحل محل `req.body`، أو يمرر خطأ `422` لمعالج الأخطاء؛ هكذا لا يرى منطق الأعمال مدخلات غير موثوقة أبدًا.",
      "التحصين عند الحافة أربع طبقات صغيرة: `helmet()` يضبط ترويسات مثل `X-Content-Type-Options: nosniff` وسياسة أمان المحتوى، و`cors({ origin: [...] })` يسمح فقط لأصول واجهتك المعروفة (لا `*` مع بيانات اعتماد)، و`express-rate-limit` يحدّ الطلبات لكل عنوان في نافذة زمنية ويعيد ترويسات `RateLimit` القياسية، و`express.json({ limit: '16kb' })` يرفض الأجسام العملاقة قبل تحليلها في الذاكرة. أضف `app.disable('x-powered-by')` حتى لا تعلن إطارك مجانًا. هذه الطبقات لا تغني عن مصادقة وتفويض وتحقق، لكنها تغلق فئات كاملة من الهجمات الرخيصة قبل أن تصل شيفرتك.",
    ],
    explanationEn: [
      "In Unit 1 you built an HTTP server by hand: reading the body chunk by chunk, matching path and method with a chain of conditions, writing headers yourself. Express removes none of that; it is a thin organizing layer over node:http giving you three tools: a router matching method and path patterns like /notes/:id, a middleware chain every request flows through in order, and req/res objects extended with helpers like res.json(). This matters because everything you learned about headers, streams, and graceful shutdown still applies—Express is simply the structure that lets code grow instead of becoming one giant if-chain.",
      "Middleware is a three-argument function (req, res, next): it does something—parses the body, checks identity, adds a header—then either ends the response or calls next() to pass the request along. Order is the design: helmet first so security headers land on every response including errors, then cors, then the JSON parser with a size limit, then rate limiting, then routers, then a route-not-found handler, and finally the error handler. Middleware placed after routers never sees requests a router answered, and an error handler before routers cannot catch their errors. In Express 5, errors thrown inside async handlers reach the error handler automatically, a major change from Express 4 where unhandled rejections left requests hanging.",
      "The error handler is identified by its arity: four arguments (err, req, res, next) even if next is unused. Its job is converting every failure into one envelope { error: { code, message } } as designed in the REST lesson: expected errors carrying status and code (validation 422, not found 404) return their message to the client, while anything else is logged internally in full and returned as a generic 500 that leaks no table names or file paths. Zod validation happens in middleware before the handler: a schema describes the body shape, and safeParse either returns clean typed data replacing req.body or forwards a 422 to the error handler, so business logic never sees untrusted input.",
      "Edge hardening is four small layers: helmet() sets headers such as X-Content-Type-Options: nosniff and a content security policy, cors({ origin: [...] }) allows only your known frontend origins (never * with credentials), express-rate-limit caps requests per address per window and returns standard RateLimit headers, and express.json({ limit: '16kb' }) rejects giant bodies before parsing them into memory. Add app.disable('x-powered-by') so you do not advertise your framework for free. These layers do not replace authentication, authorization, or validation, but they close whole classes of cheap attacks before your code runs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — واجهة ملاحظات كاملة في ملف واحد",
          en: "Start here: an easy example first—a complete notes API in one file",
        },
        paragraphs: {
          ar: [
            "ثبّت الحزم: `npm i express helmet cors express-rate-limit zod`. ثم اقرأ المثال سطرًا سطرًا: (1) نستورد Express وأدوات التحصين والتحقق. (2) `app.disable('x-powered-by')` يخفي ترويسة تعلن الإطار. (3) `helmet()` أول وسيط ليغطي كل الردود. (4) `cors` بقائمة أصول صريحة لا نجمة. (5) محلل JSON بحدّ `16kb` يرفض الأجسام العملاقة مبكرًا. (6) حدّ معدل 100 طلب/دقيقة على `/api` مع ترويسات قياسية. (7) مخطط `Zod` يفرض عنوانًا غير فارغ حتى 120 حرفًا. (8) وسيط التحقق: نجاح يعني بيانات نظيفة في `req.body` ثم `next()`، وفشل يعني `next(err)` بخطأ يحمل `422`. (9) الموجّه يعرّف إنشاء ملاحظة وجلبها، والغير موجود يمرر خطأ `404`. (10) تركيب الموجّه تحت `/api`، ثم معالج مسار مجهول، ثم معالج الأخطاء ذو الوسائط الأربع أخيرًا. غيّر حدّ المعدل إلى `2` وأعد التشغيل لترى `429` بنفسك.",
          ],
          en: [
            "Install the packages: npm i express helmet cors express-rate-limit zod. Then read the example line by line: (1) import Express plus hardening and validation tools. (2) app.disable('x-powered-by') hides the framework-advertising header. (3) helmet() is the first middleware so it covers every response. (4) cors with an explicit origin list, never a wildcard. (5) the JSON parser capped at 16kb rejects giant bodies early. (6) a 100-requests-per-minute rate limit on /api with standard headers. (7) a Zod schema requiring a non-empty title up to 120 characters. (8) the validation middleware: success puts clean data in req.body and calls next(), failure forwards a 422 error via next(err). (9) the router defines note creation and fetch, with not-found forwarding a 404. (10) mount the router under /api, then the unknown-route handler, then the four-argument error handler last. Change the rate limit to 2 and rerun to see a 429 yourself.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `import express from "express";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: ["https://app.example.com"] }));
app.use(express.json({ limit: "16kb" }));
app.use("/api", rateLimit({ windowMs: 60_000, limit: 100, standardHeaders: true, legacyHeaders: false }));

const notes = [];
const createNote = z.object({ title: z.string().trim().min(1).max(120) });

const validate = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return next(Object.assign(new Error("Validation failed"), { status: 422, code: "VALIDATION" }));
  req.body = parsed.data;
  next();
};

const router = express.Router();
router.post("/notes", validate(createNote), (req, res) => {
  const note = { id: notes.length + 1, title: req.body.title };
  notes.push(note);
  res.status(201).json({ data: note });
});
router.get("/notes/:id", (req, res, next) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return next(Object.assign(new Error("Note not found"), { status: 404, code: "NOT_FOUND" }));
  res.json({ data: note });
});
app.use("/api", router);
app.use((req, res) => res.status(404).json({ error: { code: "ROUTE_NOT_FOUND" } }));
app.use((err, req, res, next) => {
  res.status(err.status ?? 500).json({ error: { code: err.code ?? "INTERNAL", message: err.status ? err.message : "Internal error" } });
});

const server = app.listen(0, async () => {
  const base = \`http://127.0.0.1:\${server.address().port}\`;
  const bad = await fetch(\`\${base}/api/notes\`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "" }) });
  console.log("invalid ->", bad.status, (await bad.json()).error.code);
  const ok = await fetch(\`\${base}/api/notes\`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "Express middleware" }) });
  console.log("created ->", ok.status, JSON.stringify((await ok.json()).data));
  console.log("helmet nosniff:", ok.headers.get("x-content-type-options"), "| powered-by:", ok.headers.get("x-powered-by"));
  const missing = await fetch(\`\${base}/api/notes/99\`);
  console.log("missing ->", missing.status, (await missing.json()).error.code);
  server.close();
});`,
          explanation: {
            ar: "سلسلة الوسائط مرتبة: تحصين ثم تحليل ثم حدّ معدل ثم موجّه ثم معالجا المجهول والأخطاء؛ التحقق بـZod يرفض العنوان الفارغ بـ422 قبل المعالج، والإنشاء الصحيح يعيد 201 مع ترويسة nosniff وبدون x-powered-by، والملاحظة الغائبة تعود 404 من معالج الأخطاء المركزي.",
            en: "The middleware chain is ordered: hardening, parsing, rate limit, router, then not-found and error handlers; Zod validation rejects the empty title with 422 before the handler, a valid create returns 201 with the nosniff header and no x-powered-by, and a missing note returns 404 from the central error handler.",
          },
          expectedOutput: `invalid -> 422 VALIDATION
created -> 201 {"id":1,"title":"Express middleware"}
helmet nosniff: nosniff | powered-by: null
missing -> 404 NOT_FOUND`,
        },
      },
      {
        title: {
          ar: "الداخل: كيف يعمل Express فوق node:http وحدود اختياره",
          en: "Inside: how Express works over node:http and the limits of choosing it",
        },
        paragraphs: {
          ar: [
            "عند `app.listen` ينشئ Express خادم `node:http` عاديًا ويمرر كل طلب إلى دالة التوجيه الداخلية التي تمشي على طبقات (`Layers`) مسجلة بترتيب إضافتها: كل طبقة إما وسيط أو مسار أو موجّه فرعي له طبقاته. المطابقة تعتمد الطريقة ونمط المسار المحوّل إلى تعبير منتظم، و`next()` تنقل المؤشر للطبقة التالية، و`next(err)` تقفز متجاوزة كل الطبقات العادية إلى أول طبقة بأربع وسائط. لهذا السبب بالذات حذف وسيط من `next` في معالج الأخطاء يحوّله بصمت إلى وسيط عادي لا يُستدعى عند الأخطاء — خطأ صامت كلاسيكي. وكائنات `req`/`res` هي كائنات Node الأصلية نفسها بعد تزيينها بنماذج Express، فتستطيع دائمًا النزول إلى `req.socket` أو التدفقات الخام عند الحاجة.",
            "اختر Express عندما تريد أكبر منظومة وسائط وتوظيفًا سهلًا وواجهات تقليدية؛ واختر بدائل أخف مثل Fastify عندما يكون الأداء الخام وسرعة التحقق بالمخططات أولوية، أو NestJS عندما تريد بنية مؤسسية مفروضة (وحدات وحقن تبعيات) فوق Express أو Fastify. لا تبنِ إطارك الخاص فوق `node:http` في إنتاج حقيقي إلا لسبب مقاس: كل وسيط تعيد كتابته (تحليل جسم، CORS، حدّ معدل) سطح أخطاء أمنية جديد. وفي المقابل لا تجعل Express يبتلع منطق الأعمال: المعالجات رقيقة تستدعي خدمات، والخدمات لا تعرف `req`/`res`، حتى يبقى الاختبار والاستبدال ممكنين كما في المشروع الختامي.",
          ],
          en: [
            "On app.listen, Express creates a plain node:http server and passes each request to its internal router, which walks layers registered in insertion order: each layer is middleware, a route, or a sub-router with its own layers. Matching uses the method and a path pattern compiled to a regular expression; next() advances the cursor, while next(err) skips every normal layer to the first four-argument one. That is exactly why dropping the next parameter from an error handler silently turns it into normal middleware never invoked on errors—a classic silent bug. And req/res are Node's original objects decorated with Express prototypes, so you can always drop down to req.socket or raw streams when needed.",
            "Choose Express when you want the largest middleware ecosystem, easy hiring, and conventional APIs; choose lighter alternatives like Fastify when raw throughput and schema validation speed dominate, or NestJS when you want enforced enterprise structure (modules, dependency injection) over Express or Fastify. Do not build your own framework over node:http in real production without a measured reason: every middleware you rewrite (body parsing, CORS, rate limiting) is a new security-error surface. Conversely, do not let Express swallow business logic: handlers stay thin and call services, services never see req/res, so testing and replacement remain possible as in the capstone.",
          ],
        },
        table: {
          title: {
            ar: "قرار اختيار طبقة HTTP في Node.js",
            en: "Choosing the HTTP layer in Node.js",
          },
          headers: {
            ar: ["الخيار", "الأنسب لـ", "الثمن"],
            en: ["Option", "Best for", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "`node:http` الخام",
                "تعلم الأساس، خوادم متخصصة صغيرة، SSE بسيط",
                "تعيد بناء التوجيه والتحليل والتحصين بنفسك",
              ],
              cellsEn: [
                "Raw node:http",
                "Learning the base, tiny specialized servers, simple SSE",
                "You rebuild routing, parsing, and hardening yourself",
              ],
            },
            {
              cellsAr: [
                "`Express 5`",
                "واجهات REST تقليدية وأكبر منظومة وسائط",
                "أداء خام أقل من Fastify وبنية تفرضها أنت",
              ],
              cellsEn: [
                "Express 5",
                "Conventional REST APIs and the largest middleware ecosystem",
                "Lower raw throughput than Fastify; structure is on you",
              ],
            },
            {
              cellsAr: [
                "`Fastify`",
                "أداء عالٍ وتحقق بالمخططات مدمج",
                "منظومة أصغر من Express",
              ],
              cellsEn: [
                "Fastify",
                "High throughput with built-in schema validation",
                "Smaller ecosystem than Express",
              ],
            },
            {
              cellsAr: [
                "`NestJS`",
                "فرق كبيرة وبنية مؤسسية مفروضة",
                "منحنى تعلم وطبقات تجريد أكثر",
              ],
              cellsEn: [
                "NestJS",
                "Large teams and enforced enterprise structure",
                "Steeper learning curve and more abstraction layers",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "معالج أخطاء بثلاث وسائط لا يُستدعى أبدًا عند الخطأ",
          en: "A three-argument error handler is never invoked on errors",
        },
        body: {
          ar: "Express يميّز معالج الأخطاء بعدد الوسائط المعلنة (`fn.length`). كتابة `(err, req, res)` دون `next` تجعله وسيطًا عاديًا، فتتجاوزه الأخطاء إلى معالج Express الافتراضي الذي يعيد HTML ويسرّب مكدس الاستدعاء في التطوير. أبقِ الوسائط الأربع دائمًا حتى لو لم تستخدم `next`، وضع المعالج آخر طبقة في السلسلة.",
          en: "Express identifies error handlers by declared arity (fn.length). Writing (err, req, res) without next makes it normal middleware, so errors skip past it to Express's default handler, which returns HTML and leaks stack traces in development. Always keep all four parameters even if next is unused, and place the handler last in the chain.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "`cors({ origin: '*' })` مع بيانات الاعتماد أو واجهة خاصة",
          en: "cors({ origin: '*' }) with credentials or a private frontend",
        },
        body: {
          ar: "النجمة تسمح لأي موقع بقراءة ردود واجهتك من متصفحات زواره، ومع `credentials: true` يرفضها المتصفح أصلًا فتتعطل المصادقة بالكوكيز. حدّد قائمة أصول واجهتك صراحة من متغيرات البيئة، وفعّل `credentials` فقط عند الحاجة الفعلية للكوكيز عبر الأصول.",
          en: "The wildcard lets any site read your API responses from its visitors' browsers, and with credentials: true browsers reject it outright, breaking cookie authentication. List your frontend origins explicitly from environment variables, and enable credentials only when cross-origin cookies are genuinely required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحليل الجسم بلا حدّ حجم وحدّ معدل في الذاكرة خلف موازِن أحمال",
          en: "Unbounded body parsing and in-memory rate limits behind a load balancer",
        },
        body: {
          ar: "`express.json()` بلا `limit` يحمّل جسمًا عملاقًا كاملًا في الذاكرة قبل أي تحقق، وحدّ المعدل الافتراضي يخزّن العدّادات في ذاكرة العملية فتتضاعف الحدود بعدد النسخ ولا يرى عنوان العميل الحقيقي خلف وكيل دون ضبط `trust proxy` بوعي. حدّد حجم الجسم دائمًا، وانقل عدّادات المعدل إلى Redis عند تعدد النسخ، واضبط `trust proxy` فقط بقدر الوكلاء الذين تثق بهم فعلًا وإلا زوّر العملاء عناوينهم بترويسة `X-Forwarded-For`.",
          en: "express.json() without a limit loads a giant body fully into memory before any validation, and the default rate limiter stores counters in process memory, so limits multiply by replica count and it cannot see the real client address behind a proxy without deliberate trust proxy settings. Always cap body size, move rate-limit counters to Redis when running multiple replicas, and trust only the proxies you actually operate—otherwise clients forge their addresses via X-Forwarded-For.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "موجّه موارد كامل مع تحقق لكل عملية",
          en: "A full resource router with validation per operation",
        },
        prompt: {
          ar: "ابنِ موجّه `tasks` فيه إنشاء وجلب وقائمة وتحديث جزئي وحذف، مع مخطط Zod لكل عملية كتابة، وتركيبه تحت `/api/v1`، ومعالج أخطاء مركزي واحد لكل التطبيق.",
          en: "Build a tasks router with create, fetch, list, partial update, and delete, a Zod schema per write operation, mounted under /api/v1, with one central error handler for the whole app.",
        },
        requirements: {
          ar: [
            "وسيط تحقق عام يأخذ المخطط ويعيد `422` بغلاف موحد عند الفشل.",
            "حذف مورد غير موجود يعيد `404` لا `204`.",
            "لا يظهر أي `try/catch` داخل المعالجات؛ الأخطاء تصل للمعالج المركزي.",
          ],
          en: [
            "A generic validation middleware taking the schema and returning 422 in the unified envelope on failure.",
            "Deleting a missing resource returns 404, not 204.",
            "No try/catch inside handlers; errors reach the central handler.",
          ],
        },
        hint: {
          ar: "في Express 5 الخطأ المرمى داخل معالج `async` يصل لمعالج الأخطاء تلقائيًا؛ ارمِ خطأً يحمل `status` و`code`.",
          en: "In Express 5 an error thrown inside an async handler reaches the error handler automatically; throw an error carrying status and code.",
        },
        solution: {
          language: "javascript",
          code: `import express from "express";
import { z } from "zod";

const tasks = new Map();
let seq = 0;
const createTask = z.object({ title: z.string().trim().min(1).max(120), done: z.boolean().default(false) });
const patchTask = createTask.partial().refine((v) => Object.keys(v).length > 0, "empty patch");

const validate = (schema) => (req, res, next) => {
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return next(Object.assign(new Error("Validation failed"), { status: 422, code: "VALIDATION" }));
  req.body = parsed.data;
  next();
};
const notFound = () => Object.assign(new Error("Task not found"), { status: 404, code: "NOT_FOUND" });

const router = express.Router();
router.post("/", validate(createTask), (req, res) => {
  const task = { id: ++seq, ...req.body };
  tasks.set(task.id, task);
  res.status(201).json({ data: task });
});
router.get("/", (req, res) => res.json({ data: [...tasks.values()] }));
router.get("/:id", (req, res) => {
  const task = tasks.get(Number(req.params.id));
  if (!task) throw notFound();
  res.json({ data: task });
});
router.patch("/:id", validate(patchTask), (req, res) => {
  const task = tasks.get(Number(req.params.id));
  if (!task) throw notFound();
  Object.assign(task, req.body);
  res.json({ data: task });
});
router.delete("/:id", (req, res) => {
  if (!tasks.delete(Number(req.params.id))) throw notFound();
  res.status(204).end();
});

const app = express();
app.use(express.json({ limit: "16kb" }));
app.use("/api/v1/tasks", router);
app.use((err, req, res, next) => {
  res.status(err.status ?? 500).json({ error: { code: err.code ?? "INTERNAL", message: err.status ? err.message : "Internal error" } });
});
app.listen(3000, () => console.log("tasks api on :3000"));`,
          explanation: {
            ar: "مخطط لكل عملية كتابة، ورمي أخطاء مصنفة بدل الرد داخل المعالجات، وحذف الغائب 404 صريح؛ المعالج المركزي وحده يرسم الغلاف.",
            en: "One schema per write operation, classified errors thrown instead of responses inside handlers, and explicit 404 on deleting a missing task; only the central handler draws the envelope.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص سلسلة وسائط مكسورة الترتيب",
          en: "Diagnosing a broken middleware order",
        },
        prompt: {
          ar: "تطبيق يضع `helmet` بعد الموجّهات ومعالج الأخطاء قبلها و`express.json()` بعد مسارات POST. صف الأعراض الثلاثة المتوقعة وأعد الترتيب الصحيح مبررًا كل موضع.",
          en: "An app places helmet after the routers, the error handler before them, and express.json() after the POST routes. Describe the three expected symptoms and give the correct order, justifying each position.",
        },
        requirements: {
          ar: [
            "عرَض واحد واضح لكل خطأ ترتيب.",
            "ترتيب نهائي كامل من التحصين إلى معالج الأخطاء.",
          ],
          en: [
            "One clear symptom per ordering mistake.",
            "A complete final order from hardening to the error handler.",
          ],
        },
        solution: {
          language: "javascript",
          code: `// الأعراض: ردود الموجّه بلا ترويسات helmet لأن الرد انتهى قبلها؛
// أخطاء الموجّه تتجاوز معالج الأخطاء السابق لها فتقع في الافتراضي HTML؛
// req.body غير معرف في POST لأن المحلل لم يعمل بعد.
// الترتيب الصحيح:
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "16kb" }));
app.use("/api", rateLimit({ windowMs: 60_000, limit: 100 }));
app.use("/api/v1", apiRouter);
app.use((req, res) => res.status(404).json({ error: { code: "ROUTE_NOT_FOUND" } }));
app.use((err, req, res, next) => { /* غلاف موحد */ });`,
          explanation: {
            ar: "كل وسيط لا يرى إلا الطلبات التي لم يُجَب عنها قبله، ومعالج الأخطاء لا يلتقط إلا ما بعده؛ لذلك التحصين والتحليل قبل الموجّهات والمعالجان الختاميان بعدها.",
            en: "Each middleware only sees requests not already answered before it, and the error handler only catches what comes after it; hence hardening and parsing precede routers, and the two closing handlers follow them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Express طبقة تنظيم فوق `node:http`: موجّه وسلسلة وسائط وكائنات موسعة، وكل أساسيات الوحدة الأولى تبقى سارية.",
      "ترتيب الوسائط هو التصميم: تحصين، CORS، تحليل محدود الحجم، حدّ معدل، موجّهات، مجهول، أخطاء أخيرًا.",
      "معالج الأخطاء أربع وسائط ويحوّل كل فشل لغلاف موحد دون تسريب تفاصيل داخلية.",
      "التحقق بـZod في وسيط قبل المعالج؛ منطق الأعمال لا يرى مدخلات غير موثوقة.",
    ],
    takeawaysEn: [
      "Express is an organizing layer over node:http: a router, a middleware chain, and decorated objects; all Unit 1 fundamentals still apply.",
      "Middleware order is the design: hardening, CORS, size-limited parsing, rate limit, routers, not-found, errors last.",
      "The error handler takes four arguments and converts every failure into one envelope without leaking internals.",
      "Zod validation runs in middleware before handlers; business logic never sees untrusted input.",
    ],
    glossary: [
      {
        term: "Middleware",
        termAr: "الوسيط",
        definition: {
          ar: "دالة `(req, res, next)` تمر عليها الطلبات بالترتيب قبل المعالج النهائي.",
          en: "A (req, res, next) function requests flow through in order before the final handler.",
        },
      },
      {
        term: "Router",
        termAr: "الموجّه",
        definition: {
          ar: "مجموعة مسارات ووسائط فرعية تُركَّب تحت بادئة مسار واحدة.",
          en: "A set of routes and sub-middleware mounted under one path prefix.",
        },
      },
      {
        term: "Error handler",
        termAr: "معالج الأخطاء",
        definition: {
          ar: "وسيط بأربع وسائط `(err, req, res, next)` يلتقط كل أخطاء الطبقات السابقة له.",
          en: "Four-argument middleware (err, req, res, next) catching errors from all layers before it.",
        },
      },
    ],
    code: `// app.mjs — هيكل تطبيق Express إنتاجي مصغر
import express from "express";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";

export function createApp({ allowedOrigins, notesRouter }) {
  const app = express();
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: allowedOrigins }));
  app.use(express.json({ limit: "16kb" }));
  app.use("/api", rateLimit({ windowMs: 60_000, limit: 100, standardHeaders: true, legacyHeaders: false }));
  app.use("/api/v1/notes", notesRouter);
  app.use((req, res) => res.status(404).json({ error: { code: "ROUTE_NOT_FOUND" } }));
  app.use((err, req, res, next) => {
    if (!err.status) console.error("[unhandled]", err);
    res.status(err.status ?? 500).json({
      error: { code: err.code ?? "INTERNAL", message: err.status ? err.message : "Internal error" },
    });
  });
  return app;
}`,
    quiz: [
      {
        questionAr:
          "معالج أخطاء مكتوب `(err, req, res)` وموضوع آخر السلسلة، لكن الأخطاء تعود HTML من Express. ما السبب والإصلاح؟",
        questionEn:
          "An error handler written as (err, req, res) sits last in the chain, yet errors return Express HTML. What is the cause and fix?",
        optionsAr: [
          "Express يميّز معالج الأخطاء بعدد الوسائط؛ ثلاث وسائط تجعله وسيطًا عاديًا تتجاوزه الأخطاء. أضف `next` رابعة حتى لو لم تستخدمها.",
          "الموضع خاطئ؛ انقله قبل الموجّهات.",
          "يجب تسمية الوسيط الأول `error` لا `err`.",
          "HTML يعني أن `helmet` غير مثبت.",
        ],
        optionsEn: [
          "Express identifies error handlers by arity; three parameters make it normal middleware that errors skip. Add next as a fourth parameter even if unused.",
          "The position is wrong; move it before the routers.",
          "The first parameter must be named error, not err.",
          "HTML means helmet is not installed.",
        ],
        answer: 0,
        explanationAr:
          "التمييز بعدد الوسائط المعلنة `fn.length`، فحذف `next` يلغي صفة معالج الأخطاء بصمت.",
        explanationEn:
          "Identification is by declared arity (fn.length), so omitting next silently removes error-handler status.",
      },
      {
        questionAr:
          "طلب POST يصل إلى المعالج و`req.body` غير معرّف رغم وجود `express.json()`. ما التفسير الأرجح؟",
        questionEn:
          "A POST reaches its handler with req.body undefined despite express.json() existing. What is the most likely explanation?",
        optionsAr: [
          "Zod حذف الجسم.",
          "المحلل مسجل بعد الموجّهات فلا يعمل قبل المعالج، أو نوع المحتوى ليس `application/json` فتخطاه المحلل؛ الترتيب ونوع المحتوى هما الفحصان الأولان.",
          "Express 5 ألغى تحليل JSON.",
          "حدّ المعدل استهلك الجسم.",
        ],
        optionsEn: [
          "Zod deleted the body.",
          "The parser is registered after the routers so it never runs before the handler, or the content type is not application/json so the parser skipped it; order and content type are the first two checks.",
          "Express 5 removed JSON parsing.",
          "The rate limiter consumed the body.",
        ],
        answer: 1,
        explanationAr:
          "الوسيط لا يعمل إلا إذا مرّ الطلب عليه قبل الإجابة، والمحلل لا يتدخل إلا لأنواع المحتوى المطابقة.",
        explanationEn:
          "Middleware only runs if the request passes it before being answered, and the parser only engages for matching content types.",
      },
      {
        questionAr: "لماذا يوضع `helmet` قبل الموجّهات لا بعدها؟",
        questionEn:
          "Why does helmet go before the routers rather than after them?",
        optionsAr: [
          "لأنه أسرع في بداية الملف.",
          "لأن Express يفرض ترتيبًا أبجديًا للوسائط.",
          "لأن الرد الذي ينهيه الموجّه لا يمر بما بعده؛ وضعه أولًا يضمن ترويسات الأمان على كل رد بما فيه ردود الأخطاء والمجهول.",
          "لأن `cors` يحتاج ترويساته ليحسب الأصول.",
        ],
        optionsEn: [
          "Because it is faster at the top of the file.",
          "Because Express enforces alphabetical middleware order.",
          "Because a response ended by a router never reaches what follows; placing it first guarantees security headers on every response, including errors and not-found.",
          "Because cors needs its headers to compute origins.",
        ],
        answer: 2,
        explanationAr:
          "سلسلة الوسائط خطية: ما بعد نقطة الإجابة لا يُنفَّذ لذلك الطلب.",
        explanationEn:
          "The middleware chain is linear: anything after the answering point does not run for that request.",
      },
      {
        questionAr:
          "خدمة بأربع نسخ خلف موازِن أحمال وحدّ معدل افتراضي في الذاكرة بحدّ 100/دقيقة. ما الحد الفعلي والمشكلة؟",
        questionEn:
          "A service runs four replicas behind a load balancer with the default in-memory rate limit of 100/minute. What is the effective limit and the problem?",
        optionsAr: [
          "100 بالضبط؛ الموازِن يوزع العدّادات.",
          "25 لكل نسخة تلقائيًا.",
          "لا حدّ لأن الذاكرة لا تُشارك.",
          "حتى 400/دقيقة لأن كل نسخة تعدّ وحدها؛ الحل مخزن مشترك مثل Redis وضبط `trust proxy` بقدر الوكلاء الموثوقين ليرى عنوان العميل الحقيقي دون قبول تزوير `X-Forwarded-For`.",
        ],
        optionsEn: [
          "Exactly 100; the load balancer distributes counters.",
          "25 per replica automatically.",
          "No limit because memory is not shared.",
          "Up to 400/minute because each replica counts alone; the fix is a shared store such as Redis and trust proxy set to exactly the trusted proxies, seeing the real client address without accepting forged X-Forwarded-For.",
        ],
        answer: 3,
        explanationAr:
          "العدّادات المحلية تتضاعف بعدد النسخ، والعنوان الحقيقي خلف وكيل يحتاج ثقة مضبوطة لا عمياء.",
        explanationEn:
          "Local counters multiply by replica count, and the real address behind a proxy needs calibrated—not blind—trust.",
      },
    ],
  },
  {
    slug: "nodejs-orm-prisma-drizzle-migrations-pooling",
    titleAr:
      "طبقة البيانات بـORM: Prisma وDrizzle والهجرات `Migrations` وتجميع الاتصالات",
    titleEn:
      "The data layer with an ORM: Prisma, Drizzle, migrations, and connection pooling",
    summaryAr:
      "الانتقال من SQL اليدوي بمشغّل `pg` إلى طبقة ORM ناضجة دون فقدان فهم ما يحدث في قاعدة البيانات: نموذج Prisma التصريحي مقابل Drizzle القريب من SQL، العلاقات والاستعلامات المكتوبة الأنواع، الهجرات المُصدَّرة والمراجعة قبل التطبيق، المعاملات التفاعلية وحدودها، مشكلة N+1 وكشفها، وتجميع الاتصالات (`Connection Pooling`) وحساب ميزانيته عبر النسخ ومتى تحتاج PgBouncer، مع قاعدة ذهبية: ORM يولّد SQL ومسؤوليتك قراءته وقياسه.",
    summaryEn:
      "Moving from hand-written SQL with the pg driver to a mature ORM layer without losing sight of the database: Prisma's declarative model versus Drizzle's SQL-close style, relations and typed queries, versioned migrations reviewed before applying, interactive transactions and their limits, the N+1 problem and how to detect it, and connection pooling—budgeting it across replicas and knowing when PgBouncer is needed—under one golden rule: the ORM generates SQL, and reading and measuring that SQL remains your job.",
    duration: "135 دقيقة",
    source: "https://www.prisma.io/docs/orm/prisma-schema",
    prerequisitesAr: [
      "PostgreSQL والتجميعات والمعاملات بـSQL اليدوي كما في الوحدة الثانية.",
      "تصميم الجداول والمفاتيح والفهارس من كورس قواعد البيانات.",
      "TypeScript بأنواع صارمة وفهم توليد الشيفرة (`Code Generation`).",
    ],
    prerequisitesEn: [
      "PostgreSQL, pools, and transactions with hand-written SQL from Unit 2.",
      "Table, key, and index design from the databases course.",
      "Strict TypeScript and an understanding of code generation.",
    ],
    objectivesAr: [
      "التمييز بين نموذج Prisma التصريحي وأسلوب Drizzle القريب من SQL واختيار الأنسب لفريقك.",
      "تعريف نموذج وعلاقاته وتوليد عميل مكتوب الأنواع واستعلام العلاقات دون N+1.",
      "إنشاء هجرة ومراجعة SQL المولّد وتطبيقها بأمان في الإنتاج بلا `db push`.",
      "تنفيذ معاملة تفاعلية متعددة الخطوات وفهم حدود مهلتها وعزلها.",
      "حساب ميزانية تجميع الاتصالات عبر النسخ واختيار وضع PgBouncer المناسب.",
    ],
    objectivesEn: [
      "Distinguish Prisma's declarative model from Drizzle's SQL-close style and choose for your team.",
      "Define a model and its relations, generate a typed client, and query relations without N+1.",
      "Create a migration, review the generated SQL, and apply it safely in production without db push.",
      "Run a multi-step interactive transaction and understand its timeout and isolation limits.",
      "Budget connection pooling across replicas and pick the right PgBouncer mode.",
    ],
    explanationAr: [
      "في الوحدة الثانية كتبت SQL بيدك عبر `pg`: استعلامات مهيأة (`Parameterized`) وتجميع اتصالات ومعاملات صريحة. **ORM** (ربط الكائنات بالعلائق) لا يلغي تلك المعرفة بل يبني فوقها: يعرّف مخططك مرة واحدة، ويولّد عميلًا مكتوب الأنواع يستحيل معه تمرير عمود غير موجود أو نوع خاطئ دون خطأ ترجمة، ويدير الهجرات كملفات مُصدَّرة في Git. الثمن طبقة تجريد قد تولّد SQL رديئًا إن لم تراقبه؛ لذلك القاعدة الذهبية لهذا الدرس: **فعّل تسجيل الاستعلامات في التطوير، واقرأ SQL المولّد لأي استعلام ساخن، وقِس بـ`EXPLAIN` كما تعلمت**.",
      "**Prisma** يبدأ من ملف `schema.prisma` تصريحي: نماذج وعلاقات وسمات مثل `@unique` و`@default(now())`، ثم `prisma generate` يولّد العميل، و`prisma migrate dev` يولّد هجرة SQL من فرق المخطط. **Drizzle** يعرّف الجداول بشيفرة TypeScript نفسها (`pgTable`) واستعلاماته تشبه SQL حرفيًا (`select().from().where(eq(...))`)، وهجراته عبر `drizzle-kit`. Prisma أسرع انطلاقًا وأوضح للمبتدئ بعلاقاته المدمجة (`include`)، وDrizzle أقرب لعقلية SQL وأخف بلا محرك استعلام منفصل ويمنحك تحكمًا أدق في الاستعلامات المعقدة. كلاهما صحيح إنتاجيًا؛ الاختيار قرار فريق لا عقيدة، والمعايير في جدول القرار أدناه.",
      "الهجرات عقد تاريخي لقاعدة بياناتك: كل تغيير مخطط ملف SQL مُصدَّر يُراجَع في طلب سحب كما تُراجَع الشيفرة، ويُطبَّق في الإنتاج بأمر نشر (`migrate deploy`) لا بأدوات تطوير. احذر `prisma db push` في الإنتاج: يزامن المخطط مباشرة بلا ملف هجرة ولا سجل، فيضيع تاريخ التغيير ويستحيل التراجع المنظم. والتغييرات الكاسرة (حذف عمود، تضييق نوع) تُنفَّذ على مراحل توسعة ثم انكماش (`Expand/Contract`): أضف الجديد، انشر شيفرة تكتب الاثنين، املأ البيانات، ثم احذف القديم في هجرة لاحقة، حتى لا تنكسر النسخ القديمة أثناء النشر المتدحرج.",
      "تجميع الاتصالات ميزانية مشتركة لا إعداد محلي: قاعدة بحدّ 100 اتصال و4 نسخ تطبيق يعني نحو 22 اتصالًا لكل نسخة بعد احتياطي للإدارة والهجرات، ورفع تجميع كل نسخة إلى 50 يعني انهيارًا عند ذروة تزامن. عندما تتجاوز النسخ أو الدوال عديمة الخادم قدرة القاعدة على قبول الاتصالات، يقف **PgBouncer** وسيطًا: وضع `transaction` يعيد الاتصال للمجموعة بعد كل معاملة وهو الأنسب لمعظم واجهات الويب، لكنه يكسر الميزات المرتبطة بجلسة الاتصال مثل `LISTEN/NOTIFY` والجداول المؤقتة والأقفال الاستشارية الطويلة، فتلك تحتاج وضع `session` أو اتصالًا مباشرًا منفصلًا. والمعاملات التفاعلية في ORM (`$transaction(async (tx) => ...)`) تمسك اتصالًا طوال مدتها، فاجعلها قصيرة ولا تنادِ خدمات خارجية داخلها أبدًا.",
    ],
    explanationEn: [
      "In Unit 2 you wrote SQL by hand through pg: parameterized queries, explicit pools, explicit transactions. An ORM (object-relational mapping) does not erase that knowledge; it builds on it: define your schema once, generate a typed client where passing a nonexistent column or wrong type is a compile error, and manage migrations as versioned files in Git. The price is an abstraction layer that can generate poor SQL if unwatched, hence this lesson's golden rule: enable query logging in development, read the generated SQL for any hot query, and measure with EXPLAIN as you learned.",
      "Prisma starts from a declarative schema.prisma file: models, relations, and attributes like @unique and @default(now()); prisma generate builds the client and prisma migrate dev generates a SQL migration from the schema diff. Drizzle defines tables in TypeScript itself (pgTable) and its queries read like SQL literally (select().from().where(eq(...))), with migrations via drizzle-kit. Prisma starts faster and is clearer for beginners with built-in relation loading (include); Drizzle stays closer to a SQL mindset, is lighter with no separate query engine, and gives finer control over complex queries. Both are production-correct; the choice is a team decision, not doctrine, with criteria in the decision table below.",
      "Migrations are your database's historical contract: every schema change is a versioned SQL file reviewed in a pull request like code, applied in production with a deploy command (migrate deploy), never with development tools. Beware prisma db push in production: it syncs the schema directly with no migration file and no record, destroying change history and making orderly rollback impossible. Breaking changes (dropping a column, narrowing a type) run as expand/contract: add the new shape, deploy code writing both, backfill data, then drop the old in a later migration, so old replicas never break during a rolling deploy.",
      "Connection pooling is a shared budget, not a local setting: a database capped at 100 connections with 4 app replicas means roughly 22 connections per replica after reserving headroom for administration and migrations, and raising each replica's pool to 50 means collapse at peak concurrency. When replicas or serverless functions exceed what the database can accept, PgBouncer stands in between: transaction mode returns the connection after each transaction and suits most web APIs, but breaks session-bound features like LISTEN/NOTIFY, temporary tables, and long advisory locks, which need session mode or a separate direct connection. Interactive ORM transactions ($transaction(async (tx) => ...)) hold a connection for their whole duration, so keep them short and never call external services inside them.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هجرة ومعاملة وميزانية تجميع بمفاهيم قابلة للتشغيل",
          en: "Start here: an easy example first—migration, transaction, and pool budget as runnable concepts",
        },
        paragraphs: {
          ar: [
            "قبل أدوات ORM، شغّل المفاهيم الثلاثة نفسها بـ`node:sqlite` المدمج لتثبيتها بيدك. سطرًا سطرًا: (1) جدول `_migrations` يسجل ما طُبّق. (2) كل هجرة معرّف وSQL، وتُتخطى إن سُجلت — هذه هي الإيدمبوتنسية (`Idempotency`) التي تضمنها Prisma وDrizzle. (3) الهجرة ومعها تسجيلها داخل معاملة واحدة فلا توجد حالة نصف مطبقة. (4) معاملة تكتب مستخدمًا ثم تفشل بمفتاح خارجي، فيتراجع كل شيء ويبقى عدد المستخدمين صفرًا. (5) دالة ميزانية التجميع تقسم حدّ القاعدة على النسخ بعد احتياطي. غيّر عدد النسخ إلى 10 ولاحظ انكماش نصيب كل نسخة.",
          ],
          en: [
            "Before ORM tooling, run the same three concepts with built-in node:sqlite to fix them by hand. Line by line: (1) a _migrations table records what was applied. (2) each migration is an id plus SQL, skipped if already recorded—the idempotency Prisma and Drizzle guarantee. (3) the migration and its record commit in one transaction, so no half-applied state exists. (4) a transaction writes a user then fails on a foreign key, so everything rolls back and the user count stays zero. (5) the pool-budget function divides the database cap across replicas after a reserve. Change replicas to 10 and watch each share shrink.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync(":memory:");
db.exec("CREATE TABLE IF NOT EXISTS _migrations (id TEXT PRIMARY KEY, applied_at TEXT)");
const migrations = [
  { id: "0001_users", sql: "CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL)" },
  { id: "0002_notes", sql: "CREATE TABLE notes (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), title TEXT NOT NULL)" },
];
for (const m of migrations) {
  if (db.prepare("SELECT id FROM _migrations WHERE id = ?").get(m.id)) continue;
  db.exec("BEGIN"); db.exec(m.sql);
  db.prepare("INSERT INTO _migrations VALUES (?, datetime('now'))").run(m.id);
  db.exec("COMMIT");
  console.log("applied", m.id);
}
try {
  db.exec("BEGIN");
  db.prepare("INSERT INTO users (email) VALUES (?)").run("a@example.com");
  db.prepare("INSERT INTO notes (user_id, title) VALUES (?, ?)").run(999, "orphan");
  db.exec("COMMIT");
} catch (e) { db.exec("ROLLBACK"); console.log("rolled back:", e.message); }
console.log("users after rollback:", db.prepare("SELECT COUNT(*) c FROM users").get().c);
const poolPerReplica = (dbMax, replicas, reserve = 10) => Math.floor((dbMax - reserve) / replicas);
console.log("pool per replica (max=100, replicas=4):", poolPerReplica(100, 4));`,
          explanation: {
            ar: "هجرتان تُطبقان مرة واحدة وتُسجلان، ومعاملة فاشلة تتراجع بالكامل فلا يبقى مستخدم يتيم، وميزانية التجميع 22 اتصالًا لكل نسخة من أربع.",
            en: "Two migrations apply once and are recorded, a failing transaction rolls back completely leaving no orphan user, and the pool budget is 22 connections per replica out of four.",
          },
          expectedOutput: `applied 0001_users
applied 0002_notes
rolled back: FOREIGN KEY constraint failed
users after rollback: 0
pool per replica (max=100, replicas=4): 22`,
        },
      },
      {
        title: {
          ar: "الداخل: مخطط Prisma واستعلامات Drizzle وN+1",
          en: "Inside: Prisma schema, Drizzle queries, and N+1",
        },
        paragraphs: {
          ar: [
            "مخطط Prisma يعرّف العلاقة من الطرفين ويولّد عميلًا يجلب العلاقات بـ`include` في استعلامات مجمعة لا حلقة استعلام لكل صف. مشكلة **N+1** تظهر عندما تجلب قائمة ثم تستعلم داخل حلقة عن علاقة كل عنصر: استعلام واحد للقائمة وN استعلامًا للعناصر، فينهار الأداء مع نمو البيانات دون أن يتغير الكود. علاجها جلب العلاقة دفعة واحدة (`include` في Prisma، أو `with` في Drizzle، أو `JOIN` صريح)، وكشفها بتسجيل الاستعلامات وعدّها في اختبار: اختبار يؤكد أن جلب 50 ملاحظة بكاتبيها لا يتجاوز استعلامين يحرسك من رجوعها. وفي المعاملة التفاعلية كل العمليات عبر `tx` لا العميل العام، وخلطهما خطأ صامت يخرج بعض الكتابات من المعاملة.",
          ],
          en: [
            "A Prisma schema declares the relation from both sides and generates a client that loads relations with include in batched queries, not one query per row in a loop. The N+1 problem appears when you fetch a list then query each item's relation inside a loop: one query for the list plus N for the items, collapsing performance as data grows with no code change. The cure is loading the relation in one batch (include in Prisma, with in Drizzle, or an explicit JOIN), and detection is query logging plus counting in a test: asserting that fetching 50 notes with authors takes at most two queries guards against its return. Inside an interactive transaction every operation goes through tx, never the global client; mixing them silently moves some writes outside the transaction.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// schema.prisma
// model User { id Int @id @default(autoincrement())  email String @unique  notes Note[] }
// model Note { id Int @id @default(autoincrement())  title String
//              authorId Int  author User @relation(fields: [authorId], references: [id])
//              createdAt DateTime @default(now())  @@index([authorId, createdAt]) }

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient({ log: ["query"] }); // تطوير فقط: راقب SQL المولد

// جلب العلاقة دفعة واحدة — لا N+1
const notes = await prisma.note.findMany({
  take: 50,
  orderBy: { createdAt: "desc" },
  include: { author: { select: { id: true, email: true } } },
});

// معاملة تفاعلية: كل العمليات عبر tx وقصيرة العمر
await prisma.$transaction(async (tx) => {
  const user = await tx.user.create({ data: { email: "a@example.com" } });
  await tx.note.create({ data: { title: "First", authorId: user.id } });
});

// Drizzle بالمقابل: الجدول شيفرة والاستعلام يشبه SQL
// const notes = pgTable("notes", { id: serial("id").primaryKey(), title: text("title").notNull() });
// const rows = await db.select().from(notes).where(eq(notes.authorId, 1)).limit(50);`,
          explanation: {
            ar: "المخطط التصريحي يولّد عميلًا مكتوب الأنواع، وinclude يجلب الكاتب دفعة واحدة، والمعاملة التفاعلية عبر tx وحده، بينما Drizzle يبقي الجدول والاستعلام قريبين من SQL.",
            en: "The declarative schema generates a typed client, include loads authors in one batch, the interactive transaction goes through tx alone, while Drizzle keeps table and query close to SQL.",
          },
          expectedOutput: `prisma:query SELECT ... FROM "Note" ORDER BY "createdAt" DESC LIMIT 50
prisma:query SELECT ... FROM "User" WHERE "id" IN (...)
(استعلامان لقائمة كاملة بعلاقتها، لا 51 استعلامًا)`,
        },
        table: {
          title: {
            ar: "قرار Prisma مقابل Drizzle مقابل SQL اليدوي",
            en: "Choosing Prisma vs Drizzle vs hand-written SQL",
          },
          headers: {
            ar: ["الخيار", "الأنسب لـ", "الثمن"],
            en: ["Option", "Best for", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "`Prisma`",
                "انطلاق سريع وعلاقات مدمجة وفريق يتعلم ORM",
                "طبقة تجريد أثقل وSQL مولد يحتاج مراقبة",
              ],
              cellsEn: [
                "Prisma",
                "Fast start, built-in relations, teams learning ORMs",
                "Heavier abstraction; generated SQL needs watching",
              ],
            },
            {
              cellsAr: [
                "`Drizzle`",
                "عقلية SQL وتحكم دقيق واستعلامات معقدة",
                "علاقات وتجميع أكثر يدوية من Prisma",
              ],
              cellsEn: [
                "Drizzle",
                "SQL mindset, fine control, complex queries",
                "Relations and aggregation more manual than Prisma",
              ],
            },
            {
              cellsAr: [
                "`pg` + SQL يدوي",
                "استعلامات متخصصة جدًا وأداء مقاس بدقة",
                "لا أنواع مولدة ولا هجرات مدارة تلقائيًا",
              ],
              cellsEn: [
                "pg + hand SQL",
                "Highly specialized queries, precisely measured performance",
                "No generated types or managed migrations",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "`db push` في الإنتاج يمحو تاريخ الهجرات",
          en: "db push in production erases migration history",
        },
        body: {
          ar: "مزامنة المخطط مباشرة بلا ملف هجرة تعني لا مراجعة ولا سجل ولا تراجع منظم، وقد تحذف عمودًا ببياناته بصمت. في الإنتاج هجرات مُصدَّرة فقط وتُطبَّق بأمر النشر، و`db push` للنماذج الأولية المحلية حصرًا.",
          en: "Syncing the schema directly with no migration file means no review, no record, and no orderly rollback—and it can silently drop a column with its data. Production gets versioned migrations applied by the deploy command only; db push is for local prototypes exclusively.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "N+1 الصامتة داخل حلقة علاقات",
          en: "Silent N+1 inside a relation loop",
        },
        body: {
          ar: "الكود يعمل ويجتاز الاختبارات ببيانات صغيرة ثم ينهار عند ألف صف. فعّل تسجيل الاستعلامات، واجلب العلاقات دفعة واحدة، وأضف اختبارًا يعدّ الاستعلامات لقائمة كبيرة حتى لا تعود المشكلة خفية.",
          en: "The code works and passes tests on small data, then collapses at a thousand rows. Enable query logging, batch-load relations, and add a test counting queries for a large list so the problem cannot return unseen.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تجميع اتصالات مفرط وPgBouncer بوضع يكسر ميزات الجلسة",
          en: "Oversized pools and a PgBouncer mode that breaks session features",
        },
        body: {
          ar: "رفع تجميع كل نسخة بلا حساب ميزانية القاعدة يحوّل ذروة التزامن إلى رفض اتصالات شامل، ووضع `transaction` في PgBouncer يكسر `LISTEN/NOTIFY` والجداول المؤقتة والأقفال الطويلة بصمت. احسب الميزانية عبر النسخ، واعزل ميزات الجلسة على اتصال مباشر أو وضع `session` مخصص.",
          en: "Raising every replica's pool without budgeting the database turns peak concurrency into wholesale connection refusal, and PgBouncer transaction mode silently breaks LISTEN/NOTIFY, temporary tables, and long locks. Budget across replicas, and isolate session features on a direct connection or a dedicated session-mode pool.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "هجرة توسعة وانكماش لإعادة تسمية عمود",
          en: "An expand/contract migration to rename a column",
        },
        prompt: {
          ar: "عمود `name` في `users` يجب أن يصبح `full_name` دون كسر نسخ قديمة أثناء نشر متدحرج. اكتب خطة الهجرات والشيفرة على مراحل.",
          en: "A users.name column must become full_name without breaking old replicas during a rolling deploy. Write the staged migration and code plan.",
        },
        requirements: {
          ar: [
            "ثلاث مراحل على الأقل بهجرة لكل مرحلة.",
            "لا مرحلة تكسر نسخة تعمل بالشيفرة السابقة.",
          ],
          en: [
            "At least three stages with a migration each.",
            "No stage breaks a replica running the previous code.",
          ],
        },
        solution: {
          language: "sql",
          code: `-- المرحلة 1 (توسعة): عمود جديد قابل للفراغ، الشيفرة القديمة لا تتأثر
ALTER TABLE users ADD COLUMN full_name TEXT;
-- المرحلة 2: شيفرة تكتب العمودين وتقرأ full_name مع رجوع لـname، ثم ملء خلفي
UPDATE users SET full_name = name WHERE full_name IS NULL;
-- المرحلة 3 (انكماش) بعد اكتمال النشر: إلزام الجديد وحذف القديم
ALTER TABLE users ALTER COLUMN full_name SET NOT NULL;
ALTER TABLE users DROP COLUMN name;`,
          explanation: {
            ar: "كل مرحلة متوافقة مع الشيفرة قبلها وبعدها، فلا توجد لحظة تنكسر فيها نسخة أثناء التدحرج.",
            en: "Each stage is compatible with the code before and after it, so no moment breaks a replica mid-rollout.",
          },
        },
      },
      {
        title: {
          ar: "حساب ميزانية تجميع لأسطول نسخ",
          en: "Budgeting a pool for a replica fleet",
        },
        prompt: {
          ar: "قاعدة بحدّ 200 اتصال، 8 نسخ تطبيق، احتياطي 20 للإدارة والهجرات، وعامل خلفي بنسختين يحتاج 5 اتصالات لكل منهما. احسب نصيب نسخة التطبيق واذكر متى تضيف PgBouncer.",
          en: "A database capped at 200 connections, 8 app replicas, a reserve of 20 for administration and migrations, and a background worker in 2 replicas needing 5 connections each. Compute the app replica share and state when you would add PgBouncer.",
        },
        requirements: {
          ar: ["حساب صريح بالأرقام.", "شرط واضح لإضافة PgBouncer ووضعها."],
          en: [
            "Explicit arithmetic.",
            "A clear condition for adding PgBouncer and its mode.",
          ],
        },
        solution: {
          language: "javascript",
          code: `const budget = 200 - 20 - 2 * 5; // 170 لنسخ التطبيق
const perReplica = Math.floor(budget / 8); // 21 اتصالًا لكل نسخة
console.log(perReplica);
// PgBouncer عند نمو النسخ أو دوال عديمة الخادم بما يتجاوز حد القاعدة،
// بوضع transaction للواجهات، واتصال مباشر منفصل لميزات الجلسة.`,
          explanation: {
            ar: "الميزانية تُقسم بعد خصم الاحتياطي والعمال، وPgBouncer يفك ارتباط عدد النسخ بعدد اتصالات القاعدة.",
            en: "The budget is divided after reserving admin and worker shares, and PgBouncer decouples replica count from database connection count.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ORM يبني فوق SQL اليدوي لا يلغيه: اقرأ SQL المولّد وقِسه دائمًا.",
      "Prisma تصريحي سريع الانطلاق وDrizzle قريب من SQL؛ الاختيار قرار فريق.",
      "الهجرات ملفات مُصدَّرة مراجعة، والتغيير الكاسر توسعة ثم انكماش، ولا `db push` في الإنتاج.",
      "تجميع الاتصالات ميزانية عبر النسخ، وPgBouncer بوضع transaction للواجهات مع عزل ميزات الجلسة.",
    ],
    takeawaysEn: [
      "An ORM builds on hand-written SQL, not instead of it: always read and measure the generated SQL.",
      "Prisma is declarative and fast to start; Drizzle stays close to SQL; the choice is a team decision.",
      "Migrations are reviewed versioned files, breaking changes are expand/contract, and db push never touches production.",
      "Pooling is a budget across replicas; PgBouncer transaction mode serves APIs while session features stay isolated.",
    ],
    glossary: [
      {
        term: "ORM",
        termAr: "ربط الكائنات بالعلائق",
        definition: {
          ar: "طبقة تولّد عميلًا مكتوب الأنواع واستعلامات SQL من مخطط معرّف مرة واحدة.",
          en: "A layer generating a typed client and SQL queries from a schema defined once.",
        },
      },
      {
        term: "Migration",
        termAr: "الهجرة",
        definition: {
          ar: "ملف SQL مُصدَّر يغيّر المخطط ويُسجَّل تطبيقه في جدول تتبع.",
          en: "A versioned SQL file changing the schema, with its application recorded in a tracking table.",
        },
      },
      {
        term: "N+1 problem",
        termAr: "مشكلة N+1",
        definition: {
          ar: "استعلام للقائمة ثم استعلام لكل عنصر بدل جلب العلاقة دفعة واحدة.",
          en: "One query for a list plus one per item instead of batch-loading the relation.",
        },
      },
      {
        term: "Connection pooling",
        termAr: "تجميع الاتصالات",
        definition: {
          ar: "إعادة استخدام مجموعة اتصالات محدودة بميزانية محسوبة عبر كل النسخ.",
          en: "Reusing a bounded set of connections under a budget computed across all replicas.",
        },
      },
    ],
    code: `// data-layer.mjs — عقد طبقة البيانات: عميل واحد وميزانية تجميع محسوبة
export function poolPerReplica(dbMaxConnections, replicas, reserve = 10) {
  if (replicas < 1) throw new Error("replicas must be >= 1");
  return Math.max(1, Math.floor((dbMaxConnections - reserve) / replicas));
}
// Prisma: new PrismaClient() واحد لكل عملية، لا لكل طلب.
// Drizzle: drizzle(pool) واحد يشارك التجميع نفسه.
// في الحالتين: معاملة قصيرة، علاقات دفعة واحدة، وهجرات مُصدَّرة فقط.`,
    quiz: [
      {
        questionAr:
          "قائمة 200 ملاحظة بكاتبيها تستغرق ثانيتين وسجل الاستعلامات يظهر 201 استعلامًا. ما المشكلة والعلاج؟",
        questionEn:
          "A list of 200 notes with authors takes two seconds and the query log shows 201 queries. What is the problem and cure?",
        optionsAr: [
          "الفهرس مفقود على العنوان.",
          "N+1: استعلام للقائمة واستعلام لكل كاتب؛ العلاج جلب العلاقة دفعة واحدة بـ`include`/`with` أو JOIN واختبار يعدّ الاستعلامات.",
          "تجميع الاتصالات صغير؛ ارفعه إلى 200.",
          "المعاملة طويلة؛ قصّرها.",
        ],
        optionsEn: [
          "A missing index on title.",
          "N+1: one query for the list and one per author; cure by batch-loading the relation with include/with or a JOIN, guarded by a query-counting test.",
          "The pool is too small; raise it to 200.",
          "The transaction is long; shorten it.",
        ],
        answer: 1,
        explanationAr:
          "عدد الاستعلامات ينمو مع عدد الصفوف، وهي بصمة N+1 الكلاسيكية لا مشكلة فهرس أو تجميع.",
        explanationEn:
          "Query count growing with row count is the classic N+1 fingerprint, not an index or pool problem.",
      },
      {
        questionAr: "لماذا يُمنع `prisma db push` في الإنتاج؟",
        questionEn: "Why is prisma db push forbidden in production?",
        optionsAr: [
          "لأنه أبطأ من الهجرات.",
          "لأنه يعمل على SQLite فقط.",
          "لأنه يزامن المخطط بلا ملف هجرة مُصدَّر ولا مراجعة ولا سجل، فيضيع تاريخ التغيير والتراجع المنظم وقد يحذف بيانات بصمت.",
          "لأنه يحتاج صلاحيات مدير قاعدة البيانات.",
        ],
        optionsEn: [
          "Because it is slower than migrations.",
          "Because it only works on SQLite.",
          "Because it syncs the schema with no versioned migration file, review, or record, destroying change history and orderly rollback and possibly dropping data silently.",
          "Because it needs database admin privileges.",
        ],
        answer: 2,
        explanationAr:
          "الهجرة عقد مراجع قابل للتراجع؛ المزامنة المباشرة تلغي العقد كله.",
        explanationEn:
          "A migration is a reviewed, reversible contract; direct sync abolishes the contract entirely.",
      },
      {
        questionAr:
          "قاعدة بحدّ 100 اتصال و10 نسخ تطبيق كل منها بتجميع 30. ما النتيجة عند الذروة والإصلاح؟",
        questionEn:
          "A database capped at 100 connections, 10 app replicas each pooling 30. What happens at peak and what is the fix?",
        optionsAr: [
          "لا مشكلة؛ التجميع ينتظر دوره.",
          "الأداء يتحسن لأن الاتصالات أكثر.",
          "PostgreSQL يرفع حدّه تلقائيًا.",
          "طلب 300 اتصال مقابل حدّ 100 يعني رفض اتصالات وانهيارًا متسلسلًا؛ الإصلاح ميزانية محسوبة (نحو 9 لكل نسخة بعد احتياطي) أو PgBouncer بوضع transaction يفك الارتباط.",
        ],
        optionsEn: [
          "No problem; pools queue politely.",
          "Performance improves with more connections.",
          "PostgreSQL raises its cap automatically.",
          "Demanding 300 connections against a 100 cap means refused connections and cascading failure; fix with a computed budget (about 9 per replica after reserve) or PgBouncer in transaction mode decoupling the counts.",
        ],
        answer: 3,
        explanationAr:
          "التجميع ميزانية مشتركة عبر النسخ لا إعداد محلي لكل نسخة.",
        explanationEn:
          "Pooling is a shared budget across replicas, not a per-replica local setting.",
      },
      {
        questionAr:
          "داخل معاملة تفاعلية استدعى مطور العميل العام بدل `tx` لكتابة واحدة ثم فشلت المعاملة. ماذا حدث لتلك الكتابة؟",
        questionEn:
          "Inside an interactive transaction a developer used the global client instead of tx for one write, then the transaction failed. What happened to that write?",
        optionsAr: [
          "بقيت مطبقة لأنها خرجت من المعاملة على اتصال آخر، فانكسرت الذرية بصمت؛ كل عمليات المعاملة عبر `tx` حصرًا.",
          "تراجعت مع بقية المعاملة تلقائيًا.",
          "رفضها ORM بخطأ ترجمة.",
          "انتظرت حتى انتهت المعاملة ثم طُبقت.",
        ],
        optionsEn: [
          "It stayed applied because it ran outside the transaction on another connection, silently breaking atomicity; every transaction operation must go through tx alone.",
          "It rolled back with the rest automatically.",
          "The ORM rejected it with a compile error.",
          "It waited for the transaction to end, then applied.",
        ],
        answer: 0,
        explanationAr:
          "المعاملة مرتبطة باتصالها وعميلها `tx`؛ العميل العام اتصال آخر خارجها تمامًا.",
        explanationEn:
          "A transaction is bound to its connection and its tx client; the global client is a different connection entirely outside it.",
      },
    ],
  },
  {
    slug: "nodejs-realtime-websockets-sse-uploads",
    titleAr: "الزمن الحقيقي ورفع الملفات: WebSockets وSSE و`multer` الآمن",
    titleEn: "Real-time and file uploads: WebSockets, SSE, and safe multer",
    summaryAr:
      "اختيار قناة الزمن الحقيقي الصحيحة وبناؤها بأمان: أحداث الخادم (`Server-Sent Events`) لبث أحادي الاتجاه فوق HTTP عادي، و`WebSockets` لقناة ثنائية الاتجاه بمصافحة ترقية (`Upgrade`) ومصادقة قبل القبول ونبض قلب (`Heartbeat`) يكشف الاتصالات الميتة، وغرف وبث جماعي وتوسيع عبر نسخ متعددة بناقل نشر/اشتراك، ثم رفع الملفات بـ`multer` بحدود حجم وعدد صارمة وتحقق من النوع بالبايتات السحرية (`Magic Bytes`) لا بالامتداد، وتخزين خارج جذر الويب بأسماء مولدة.",
    summaryEn:
      "Choosing and safely building the right real-time channel: Server-Sent Events for one-way streaming over plain HTTP, WebSockets for a bidirectional channel with an upgrade handshake, authentication before acceptance, and heartbeats that expose dead connections, plus rooms, broadcast, and scaling across replicas with a pub/sub backplane—then file uploads with multer under strict size and count limits, type verification by magic bytes rather than extension, and storage outside the web root under generated names.",
    duration: "130 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
    prerequisitesAr: [
      "خادم `node:http` والترويسات والتدفقات وضغطها العكسي من الوحدة الأولى.",
      "مصادقة الجلسات والرموز من الوحدة الثانية.",
      "Redis والنشر/الاشتراك من درس التخزين المؤقت.",
    ],
    prerequisitesEn: [
      "node:http servers, headers, streams, and backpressure from Unit 1.",
      "Session and token authentication from Unit 2.",
      "Redis and pub/sub from the caching lesson.",
    ],
    objectivesAr: [
      "الاختيار بين SSE وWebSocket والاستطلاع حسب اتجاه البيانات وتكرارها.",
      "بناء نقطة SSE تعيد الاتصال تلقائيًا مع معرّفات أحداث واستئناف.",
      "قبول WebSocket بمصادقة أثناء الترقية ونبض قلب ينهي الاتصالات الميتة.",
      "بث رسائل لغرف محددة وتوسيعها عبر النسخ بناقل Redis.",
      "رفع ملفات بحدود صارمة وتحقق بايتات سحرية وتخزين آمن خارج جذر الويب.",
    ],
    objectivesEn: [
      "Choose between SSE, WebSocket, and polling by data direction and frequency.",
      "Build an SSE endpoint with automatic reconnection, event ids, and resume.",
      "Accept WebSockets with authentication during upgrade and heartbeats that kill dead connections.",
      "Broadcast to rooms and scale across replicas with a Redis backplane.",
      "Upload files under strict limits with magic-byte verification and safe storage outside the web root.",
    ],
    explanationAr: [
      "ليست كل ميزة «لحظية» تحتاج WebSocket. إذا كان الخادم وحده من يرسل — إشعارات، تقدم مهمة، أسعار، سجلات حية — فـ**SSE** أبسط وأقوى: طلب `GET` عادي يبقى مفتوحًا، والخادم يكتب أحداثًا نصية بصيغة `event:` و`data:`، والمتصفح يعيد الاتصال تلقائيًا عند الانقطاع ويرسل آخر معرّف حدث في ترويسة `Last-Event-ID` لتستأنف من حيث توقف. يمر عبر الوكلاء وموازِنات الأحمال كـHTTP عادي، ويحمل كوكيز المصادقة نفسها. حدوده: اتجاه واحد، ونص فقط، وحدّ اتصالات المتصفح لكل أصل في HTTP/1.1 (يخف كثيرًا مع HTTP/2).",
      "**WebSocket** قناة ثنائية الاتجاه كاملة تبدأ طلب HTTP بترويسة `Upgrade: websocket` ثم تتحول الاتصالة إلى إطارات (`Frames`) ثنائية أو نصية فوق TCP نفسه. النقطة الأمنية الحاسمة: **صادِق أثناء الترقية قبل قبول الاتصال**، لأن المتصفح لا يستطيع إضافة ترويسة `Authorization` لطلب WebSocket؛ الخيارات كوكي جلسة يرسل تلقائيًا، أو رمز قصير العمر في الاستعلام (يظهر في السجلات فاجعله لمرة واحدة وقصيرًا جدًا)، أو رسالة مصادقة أولى قبل أي معالجة. وبعد القبول لا تثق بالعميل: حدّد حجم الإطار، وتحقق من مخطط كل رسالة كما تتحقق من جسم REST، وحدّد معدل الرسائل لكل اتصال.",
      "الاتصالات الطويلة تموت بصمت: شبكة جوال تنقطع، حاسوب ينام، وكيل يغلق الخامل. **نبض القلب** (`Heartbeat`) يكشفها: الخادم يرسل `ping` دوريًا ويتوقع `pong`، ومن لا يرد يُنهى بـ`terminate()` حتى لا تتراكم مقابس ميتة وذاكرة غرف. وعند تعدد نسخ الخادم، عميل على النسخة أ لا يرى بث عميل على النسخة ب؛ الحل ناقل نشر/اشتراك (`Redis Pub/Sub`) تنشر عليه كل نسخة وتشترك فيه كلها فتصل الرسالة لكل الغرف أينما كان أعضاؤها، مع بقاء حالة الاتصال نفسها محلية لكل نسخة. لا تحلها بجلسات لاصقة؛ هي تخفي المشكلة وتكسر التوازن كما في درس التوسّع.",
      "رفع الملفات سطح هجوم كلاسيكي: جسم `multipart/form-data` يصل أجزاءً، و**multer** يحلله بحدود تفرضها أنت: حجم أقصى لكل ملف، وعدد ملفات، وحقول نصية محدودة. لا تثق بامتداد الاسم ولا بـ`Content-Type` المعلن؛ تحقق من **البايتات السحرية** في بداية الملف (PNG تبدأ `89 50 4E 47`)، وأعد ترميز الصور عند الإمكان. خزّن خارج جذر الويب أو في تخزين كائنات، باسم مولّد من الخادم لا اسم المستخدم (يمنع اجتياز المسار والكتابة فوق ملفات)، وقدّم التنزيل عبر مسار مصادق يضبط `Content-Disposition` و`nosniff`. والملفات الكبيرة تُبث تدفقًا إلى التخزين لا تُحمَّل كاملة في الذاكرة، وإلا أسقط رفعٌ واحدٌ متزامنٌ العملية كلها.",
    ],
    explanationEn: [
      "Not every 'real-time' feature needs WebSockets. When only the server sends—notifications, job progress, prices, live logs—SSE is simpler and stronger: an ordinary GET stays open, the server writes text events as event: and data: lines, and the browser reconnects automatically after a drop, sending the last event id in Last-Event-ID so you resume where it stopped. It passes proxies and load balancers as plain HTTP and carries the same auth cookies. Its limits: one direction, text only, and per-origin browser connection caps under HTTP/1.1 (largely relieved by HTTP/2).",
      "A WebSocket is a full bidirectional channel beginning as an HTTP request with Upgrade: websocket, after which the connection becomes binary or text frames over the same TCP socket. The critical security point: authenticate during the upgrade, before accepting, because browsers cannot add an Authorization header to a WebSocket request; options are a session cookie sent automatically, a short-lived token in the query (it lands in logs, so make it single-use and very short), or a first-message authentication before any processing. After acceptance, do not trust the client: cap frame size, validate every message schema as you validate a REST body, and rate-limit messages per connection.",
      "Long-lived connections die silently: mobile networks drop, laptops sleep, proxies close idle sockets. Heartbeats expose them: the server pings periodically and expects pong; non-responders are terminated so dead sockets and room memory do not accumulate. With multiple server replicas, a client on replica A cannot see broadcasts from replica B; the fix is a pub/sub backplane (Redis) every replica publishes to and subscribes from, so messages reach rooms wherever members live, while connection state itself stays local per replica. Do not solve it with sticky sessions; they hide the problem and break balancing, as in the scaling lesson.",
      "File upload is a classic attack surface: a multipart/form-data body arrives in parts, and multer parses it under limits you impose—maximum size per file, file count, bounded text fields. Never trust the filename extension or the declared Content-Type; verify magic bytes at the file's start (PNG begins 89 50 4E 47) and re-encode images where possible. Store outside the web root or in object storage under a server-generated name, never the user's (blocking path traversal and overwrites), and serve downloads through an authenticated route setting Content-Disposition and nosniff. Large files stream to storage rather than loading fully into memory, or one concurrent upload drops the whole process.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — SSE وWebSocket ورفع آمن في ملف واحد",
          en: "Start here: an easy example first—SSE, WebSocket, and safe upload in one file",
        },
        paragraphs: {
          ar: [
            "ثبّت `npm i express multer ws`. سطرًا سطرًا: (1) نقطة `/events` ترد بترويسات SSE وحدث جاهزية فورًا وتبقي الاتصال مفتوحًا، وتزيل العميل عند الإغلاق. (2) حدث `upgrade` يفحص الرمز قبل قبول WebSocket ويرفض الخاطئ بـ401 على المقبس الخام. (3) كل اتصال مقبول له علم حياة يجدده `pong`، ومؤقّت نبض ينهي الصامتين. (4) الرسائل تُرد صدى بعد تحويلها نصًا. (5) `multer` بذاكرة مؤقتة وحدّ 1MB وملف واحد للملفات الصغيرة فقط. (6) التحقق من بايتات PNG السحرية يقرر 201 أو 415 بصرف النظر عن الاسم المعلن. غيّر بايتات الملف المرفوع إلى نص ولاحظ الرفض رغم اسم `.png`.",
          ],
          en: [
            "Install npm i express multer ws. Line by line: (1) the /events endpoint replies with SSE headers and an immediate ready event, keeps the connection open, and removes the client on close. (2) the upgrade event checks the token before accepting a WebSocket and rejects a wrong one with 401 on the raw socket. (3) each accepted connection carries a liveness flag renewed by pong, and a heartbeat timer terminates the silent. (4) messages echo back as text. (5) multer with memory storage, a 1MB cap, and one file—small files only. (6) PNG magic-byte verification decides 201 or 415 regardless of the declared name. Change the uploaded bytes to text and watch rejection despite the .png name.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `import { createServer } from "node:http";
import { WebSocketServer, WebSocket } from "ws";
import express from "express";
import multer from "multer";

const sseClients = new Set();
const httpServer = createServer((req, res) => {
  if (req.url === "/events") {
    res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache", connection: "keep-alive" });
    res.write('event: ready\\ndata: {"ok":true}\\n\\n');
    sseClients.add(res);
    req.on("close", () => sseClients.delete(res));
    return;
  }
  res.writeHead(404).end();
});

const wss = new WebSocketServer({ noServer: true });
httpServer.on("upgrade", (req, socket, head) => {
  if (new URL(req.url, "http://x").searchParams.get("token") !== "demo-token") {
    socket.write("HTTP/1.1 401 Unauthorized\\r\\n\\r\\n"); socket.destroy(); return;
  }
  wss.handleUpgrade(req, socket, head, (ws) => wss.emit("connection", ws, req));
});
wss.on("connection", (ws) => {
  ws.isAlive = true;
  ws.on("pong", () => { ws.isAlive = true; });
  ws.on("message", (data) => ws.send(JSON.stringify({ echo: data.toString() })));
});
const heartbeat = setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.isAlive) { ws.terminate(); continue; }
    ws.isAlive = false; ws.ping();
  }
}, 30_000);

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 1024 * 1024, files: 1 } });
const app = express();
app.post("/upload", upload.single("file"), (req, res) => {
  const isPng = req.file.buffer.subarray(0, 4).toString("hex") === "89504e47";
  res.status(isPng ? 201 : 415).json({ name: req.file.originalname, bytes: req.file.size, isPng });
});
app.use((err, req, res, next) => res.status(413).json({ error: err.code }));

await new Promise((r) => httpServer.listen(0, r));
const port = httpServer.address().port;
const ac = new AbortController();
const sseRes = await fetch(\`http://127.0.0.1:\${port}/events\`, { signal: ac.signal });
const chunk = await sseRes.body.getReader().read();
console.log("sse first chunk:", JSON.stringify(new TextDecoder().decode(chunk.value)));
ac.abort();

const ws = new WebSocket(\`ws://127.0.0.1:\${port}/?token=demo-token\`);
await new Promise((r) => ws.on("open", r));
ws.send("hello");
console.log("ws reply:", await new Promise((r) => ws.on("message", (d) => r(d.toString()))));
ws.close();
const bad = new WebSocket(\`ws://127.0.0.1:\${port}/?token=wrong\`);
console.log("ws bad token:", await new Promise((r) => bad.on("error", (e) => r(e.message))));

const up = app.listen(0, async () => {
  const form = new FormData();
  form.append("file", new Blob([Buffer.from([0x89, 0x50, 0x4e, 0x47, 1, 2, 3])], { type: "image/png" }), "dot.png");
  const res = await fetch(\`http://127.0.0.1:\${up.address().port}/upload\`, { method: "POST", body: form });
  console.log("upload ->", res.status, JSON.stringify(await res.json()));
  up.close(); httpServer.close(); clearInterval(heartbeat);
});`,
          explanation: {
            ar: "SSE يبث حدث جاهزية فورًا، وWebSocket يرد الصدى للمصادق ويرفض الرمز الخاطئ 401 قبل القبول، والرفع يقبل بايتات PNG الحقيقية 201 بعد تحقق سحري لا اسمي.",
            en: "SSE streams a ready event immediately, the WebSocket echoes for the authenticated client and rejects a wrong token with 401 before acceptance, and the upload accepts real PNG bytes with 201 after magic-byte—not name—verification.",
          },
          expectedOutput: `sse first chunk: "event: ready\\ndata: {\\"ok\\":true}\\n\\n"
ws reply: {"echo":"hello"}
ws bad token: Unexpected server response: 401
upload -> 201 {"name":"dot.png","bytes":7,"isPng":true}`,
        },
        table: {
          title: {
            ar: "قرار قناة الزمن الحقيقي",
            en: "Choosing the real-time channel",
          },
          headers: {
            ar: ["القناة", "الأنسب لـ", "الثمن"],
            en: ["Channel", "Best for", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "`SSE`",
                "بث خادم أحادي: إشعارات وتقدم وأسعار",
                "اتجاه واحد ونص فقط وحدّ اتصالات HTTP/1.1",
              ],
              cellsEn: [
                "SSE",
                "One-way server push: notifications, progress, prices",
                "One direction, text only, HTTP/1.1 connection caps",
              ],
            },
            {
              cellsAr: [
                "`WebSocket`",
                "محادثة وتعاون لحظي وألعاب ثنائية الاتجاه",
                "مصادقة ترقية ونبض وتوسيع بناقل نشر/اشتراك",
              ],
              cellsEn: [
                "WebSocket",
                "Chat, live collaboration, bidirectional games",
                "Upgrade auth, heartbeats, pub/sub scaling",
              ],
            },
            {
              cellsAr: [
                "استطلاع `Polling`",
                "تحديثات نادرة وبساطة قصوى",
                "طلبات مهدرة وزمن تأخر حتى الاستطلاع التالي",
              ],
              cellsEn: [
                "Polling",
                "Rare updates and maximum simplicity",
                "Wasted requests and delay until the next poll",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "قبول WebSocket ثم المصادقة لاحقًا أو رمز طويل العمر في الاستعلام",
          en: "Accepting the WebSocket before authenticating, or a long-lived token in the query",
        },
        body: {
          ar: "اتصال مقبول بلا هوية يستهلك موارد ويصل لغرف قبل الفحص، ورمز في رابط الاستعلام يُسجَّل في سجلات الوكلاء والمتصفح. صادِق أثناء الترقية بكوكي جلسة أو رمز لمرة واحدة قصير جدًا، وارفض على المقبس قبل إنشاء الاتصال.",
          en: "An accepted unauthenticated connection consumes resources and can reach rooms before checks, and a query-string token lands in proxy and browser logs. Authenticate during upgrade with a session cookie or a very short single-use token, rejecting on the socket before the connection exists.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بلا نبض قلب تتراكم اتصالات ميتة وذاكرة غرف",
          en: "Without heartbeats, dead connections and room memory accumulate",
        },
        body: {
          ar: "انقطاع الشبكة الصامت لا يطلق حدث إغلاق، فتبقى المقابس والعضويات وهمية ويبث الخادم للعدم. نبض دوري بـ`ping`/`pong` وإنهاء الصامتين، مع تنظيف العضويات عند الإغلاق والانهاء معًا.",
          en: "Silent network drops fire no close event, leaving phantom sockets and memberships while the server broadcasts into the void. Periodic ping/pong with termination of the silent, and membership cleanup on both close and termination.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "الثقة بامتداد الملف وتخزينه باسم المستخدم داخل جذر الويب",
          en: "Trusting the file extension and storing under the user's name in the web root",
        },
        body: {
          ar: "ملف تنفيذي متنكر بامتداد صورة أو اسم فيه `../` يكتب فوق ملفات التطبيق ويُنفَّذ عند طلبه. تحقق بالبايتات السحرية، وخزّن خارج جذر الويب باسم مولّد، وقدّم عبر مسار مصادق بـ`Content-Disposition` و`nosniff`، وبحدود حجم وعدد قبل أي معالجة.",
          en: "An executable disguised with an image extension, or a name containing ../, overwrites application files and executes when requested. Verify magic bytes, store outside the web root under a generated name, serve through an authenticated route with Content-Disposition and nosniff, under size and count limits before any processing.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نقطة SSE بتقدم مهمة واستئناف",
          en: "An SSE job-progress endpoint with resume",
        },
        prompt: {
          ar: "ابنِ نقطة `/jobs/:id/events` تبث أحداث تقدم بمعرّفات متزايدة، وعند إعادة اتصال بـ`Last-Event-ID` تستأنف من الحدث التالي لا من الصفر، وتنهي الاتصال عند اكتمال المهمة.",
          en: "Build /jobs/:id/events streaming progress events with increasing ids; on reconnect with Last-Event-ID it resumes from the next event, not zero, and ends the connection when the job completes.",
        },
        requirements: {
          ar: [
            "كل حدث يحمل `id` و`event` و`data` JSON.",
            "تعليق نبض دوري يمنع الوكلاء من إغلاق الخامل.",
          ],
          en: [
            "Every event carries id, event, and JSON data.",
            "A periodic heartbeat comment prevents proxies closing the idle stream.",
          ],
        },
        solution: {
          language: "javascript",
          code: `import { createServer } from "node:http";

const history = []; // أحداث المهمة بمعرفات متزايدة (في إنتاج: مخزن دائم)
let seq = 0;
export function emitProgress(percent) {
  history.push({ id: ++seq, percent });
}
const server = createServer((req, res) => {
  if (!req.url.startsWith("/jobs/")) return res.writeHead(404).end();
  const lastId = Number(req.headers["last-event-id"] ?? 0);
  res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache", connection: "keep-alive" });
  for (const e of history.filter((e) => e.id > lastId)) {
    res.write(\`id: \${e.id}\\nevent: progress\\ndata: \${JSON.stringify({ percent: e.percent })}\\n\\n\`);
  }
  const beat = setInterval(() => res.write(": heartbeat\\n\\n"), 15_000);
  req.on("close", () => clearInterval(beat));
});
server.listen(3000);`,
          explanation: {
            ar: "المعرّفات المتزايدة مع Last-Event-ID تجعل إعادة الاتصال استئنافًا لا إعادة من الصفر، وتعليق النبض يبقي الاتصال حيًا عبر الوكلاء.",
            en: "Increasing ids with Last-Event-ID make reconnection a resume rather than a restart, and the heartbeat comment keeps the connection alive through proxies.",
          },
        },
      },
      {
        title: {
          ar: "رفع صورة آمن بحدود وتحقق سحري واسم مولّد",
          en: "Safe image upload with limits, magic bytes, and a generated name",
        },
        prompt: {
          ar: "مسار رفع صورة شخصية: حدّ 2MB وملف واحد، قبول PNG/JPEG بالبايتات السحرية فقط، تخزين خارج جذر الويب باسم UUID، وردّ 413 عند تجاوز الحجم و415 عند نوع مزيف.",
          en: "An avatar upload route: 2MB limit, one file, PNG/JPEG accepted by magic bytes only, stored outside the web root under a UUID name, returning 413 on oversize and 415 on a fake type.",
        },
        requirements: {
          ar: [
            "لا يُستخدم اسم المستخدم في مسار التخزين إطلاقًا.",
            "أخطاء multer تتحول لغلاف خطأ موحد لا صفحة HTML.",
          ],
          en: [
            "The user's filename never appears in the storage path.",
            "Multer errors become the unified error envelope, not an HTML page.",
          ],
        },
        solution: {
          language: "javascript",
          code: `import express from "express";
import multer from "multer";
import { randomUUID } from "node:crypto";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024, files: 1 } });
const app = express();
const MAGIC = { png: "89504e47", jpg: "ffd8ffe0" };

app.post("/avatar", upload.single("file"), async (req, res, next) => {
  const head = req.file.buffer.subarray(0, 4).toString("hex");
  const ext = Object.keys(MAGIC).find((k) => MAGIC[k] === head);
  if (!ext) return next(Object.assign(new Error("Unsupported image type"), { status: 415, code: "BAD_TYPE" }));
  const dir = path.resolve("storage/avatars"); // خارج جذر الويب
  await mkdir(dir, { recursive: true });
  const name = \`\${randomUUID()}.\${ext}\`;
  await writeFile(path.join(dir, name), req.file.buffer);
  res.status(201).json({ data: { avatar: name } });
});
app.use((err, req, res, next) => {
  const status = err.code === "LIMIT_FILE_SIZE" ? 413 : err.status ?? 500;
  res.status(status).json({ error: { code: err.code ?? "INTERNAL" } });
});
app.listen(3000);`,
          explanation: {
            ar: "النوع يُحسم بالبايتات لا الاسم، والاسم مولّد بالكامل، والحدود تسبق أي كتابة على القرص.",
            en: "Type is decided by bytes, not name; the stored name is fully generated; limits precede any disk write.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SSE لبث الخادم الأحادي بإعادة اتصال واستئناف مدمجين، وWebSocket للثنائي الاتجاه فقط.",
      "المصادقة أثناء ترقية WebSocket قبل القبول، ونبض القلب ينهي الميت الصامت.",
      "التوسيع عبر النسخ بناقل Redis لا بجلسات لاصقة.",
      "الرفع بحدود صارمة وبايتات سحرية واسم مولّد خارج جذر الويب.",
    ],
    takeawaysEn: [
      "SSE for one-way server push with built-in reconnect and resume; WebSocket only for bidirectional needs.",
      "Authenticate during the WebSocket upgrade before acceptance; heartbeats terminate the silently dead.",
      "Scale across replicas with a Redis backplane, not sticky sessions.",
      "Uploads under strict limits, magic-byte verification, generated names outside the web root.",
    ],
    glossary: [
      {
        term: "Server-Sent Events (SSE)",
        termAr: "أحداث الخادم",
        definition: {
          ar: "بث نصي أحادي الاتجاه فوق HTTP مع إعادة اتصال واستئناف تلقائيين.",
          en: "One-way text streaming over HTTP with automatic reconnection and resume.",
        },
      },
      {
        term: "Upgrade handshake",
        termAr: "مصافحة الترقية",
        definition: {
          ar: "طلب HTTP يحوّل الاتصال إلى بروتوكول WebSocket بالإطارات.",
          en: "The HTTP request converting a connection to the WebSocket frame protocol.",
        },
      },
      {
        term: "Magic bytes",
        termAr: "البايتات السحرية",
        definition: {
          ar: "بايتات بداية الملف التي تحدد نوعه الحقيقي بصرف النظر عن اسمه.",
          en: "The leading file bytes identifying its real type regardless of its name.",
        },
      },
    ],
    code: `// realtime.mjs — قرار القناة في شيفرة
export function chooseChannel({ serverToClientOnly, bidirectional, updatesPerMinute }) {
  if (bidirectional) return "websocket"; // محادثة/تعاون: مصادقة ترقية + نبض + ناقل Redis
  if (serverToClientOnly && updatesPerMinute > 1) return "sse"; // بث أحادي متكرر
  return "polling"; // تحديثات نادرة: أبسط ما يعمل
}`,
    quiz: [
      {
        questionAr:
          "ميزة إشعارات يرسل فيها الخادم فقط تحديثات كل بضع ثوانٍ. ما القناة الأنسب ولماذا؟",
        questionEn:
          "A notifications feature where only the server sends updates every few seconds. Which channel fits and why?",
        optionsAr: [
          "WebSocket لأنه الأحدث دائمًا.",
          "استطلاع كل ثانية من كل عميل.",
          "SSE: بث أحادي فوق HTTP عادي بإعادة اتصال واستئناف تلقائيين وكوكيز المصادقة نفسها، دون كلفة مصافحة ونبض WebSocket.",
          "بريد إلكتروني فوري.",
        ],
        optionsEn: [
          "WebSocket because it is always the newest.",
          "Polling every second from every client.",
          "SSE: one-way push over plain HTTP with automatic reconnection, resume, and the same auth cookies, without WebSocket handshake and heartbeat cost.",
          "Instant email.",
        ],
        answer: 2,
        explanationAr:
          "اتجاه البيانات واحد، فالقناة الأحادية الأبسط تكسب بميزات استئناف مدمجة.",
        explanationEn:
          "Data flows one way, so the simpler one-way channel wins with built-in resume.",
      },
      {
        questionAr:
          "لماذا تُصادَق اتصالات WebSocket أثناء الترقية لا بعد القبول؟",
        questionEn:
          "Why authenticate WebSocket connections during upgrade rather than after acceptance?",
        optionsAr: [
          "لأن الترويسات تُحذف بعد الترقية.",
          "لأن المتصفح لا يضيف Authorization لطلب WebSocket، واتصال مقبول بلا هوية يستهلك موارد ويصل للغرف قبل الفحص؛ الرفض على المقبس يمنع وجود الاتصال أصلًا.",
          "لأن المصادقة أسرع قبل الترقية.",
          "لأن Redis يتطلب ذلك.",
        ],
        optionsEn: [
          "Because headers are deleted after upgrade.",
          "Because browsers cannot add Authorization to a WebSocket request, and an accepted unauthenticated connection consumes resources and reaches rooms before checks; rejecting on the socket prevents the connection existing at all.",
          "Because authentication is faster before upgrade.",
          "Because Redis requires it.",
        ],
        answer: 1,
        explanationAr: "حدّ الثقة عند المصافحة: لا اتصال قبل إثبات الهوية.",
        explanationEn:
          "The trust boundary is the handshake: no connection before proven identity.",
      },
      {
        questionAr:
          "ملف اسمه `photo.png` ونوعه المعلن `image/png` لكن بايتاته تبدأ بـ`MZ` التنفيذية. ما الحكم الصحيح؟",
        questionEn:
          "A file named photo.png declaring image/png starts with executable MZ bytes. What is the correct verdict?",
        optionsAr: [
          "قبوله؛ الاسم والنوع المعلن متفقان.",
          "قبوله بعد إعادة تسميته.",
          "رفضه 415: النوع الحقيقي تحدده البايتات السحرية لا الاسم ولا الترويسة، وكلاهما بيد المهاجم.",
          "تحويله إلى PNG تلقائيًا.",
        ],
        optionsEn: [
          "Accept it; name and declared type agree.",
          "Accept it after renaming.",
          "Reject with 415: real type is decided by magic bytes, not name or header—both are attacker-controlled.",
          "Convert it to PNG automatically.",
        ],
        answer: 2,
        explanationAr: "الاسم والترويسة ادعاءات عميل؛ البايتات وحدها دليل.",
        explanationEn:
          "Name and header are client claims; bytes alone are evidence.",
      },
      {
        questionAr:
          "محادثة تعمل على نسخة واحدة وتفشل رسائلها بين عملاء على نسخ مختلفة. ما الإصلاح المعماري؟",
        questionEn:
          "Chat works on one replica but messages fail between clients on different replicas. What is the architectural fix?",
        optionsAr: [
          "جلسات لاصقة تربط كل عميل بنسخته.",
          "ناقل نشر/اشتراك Redis تنشر عليه كل نسخة وتشترك فيه كلها، فتصل الرسالة لغرف كل النسخ مع بقاء الاتصالات محلية.",
          "رفع حدّ الإطار الأقصى.",
          "نبض قلب أسرع.",
        ],
        optionsEn: [
          "Sticky sessions pinning each client to its replica.",
          "A Redis pub/sub backplane every replica publishes to and subscribes from, so messages reach rooms on all replicas while connections stay local.",
          "Raising the maximum frame size.",
          "Faster heartbeats.",
        ],
        answer: 1,
        explanationAr:
          "حالة الاتصال محلية بطبيعتها؛ البث يحتاج ناقلًا مشتركًا لا تثبيت عملاء.",
        explanationEn:
          "Connection state is inherently local; broadcast needs a shared backplane, not pinned clients.",
      },
    ],
  },
  {
    slug: "nodejs-jwt-refresh-rotation-api-testing",
    titleAr: "مصادقة JWT بتدوير رموز التحديث واختبار الواجهات بـsupertest",
    titleEn:
      "JWT authentication with refresh-token rotation and API testing with supertest",
    summaryAr:
      "استكمال صورة المصادقة بعد درس الجلسات: رموز وصول JWT قصيرة العمر موقعة ومُتحقق من مُصدرها وجمهورها، ورموز تحديث طويلة تُدوَّر عند كل استخدام مع كشف إعادة الاستخدام وإبطال عائلة الرموز كاملة عند الاشتباه بالسرقة، وتخزين رموز التحديث مجزأة لا صريحة، وتفويض بالأدوار في وسيط، ثم إثبات كل ذلك باختبارات واجهة حقيقية بـ`supertest` مع `node:test` دون فتح منفذ، وسجلات منظمة بـ`pino` وإدارة عملية بـ`PM2` كمدخل تشغيلي.",
    summaryEn:
      "Completing the authentication picture after the sessions lesson: short-lived signed JWT access tokens verified for issuer and audience, long-lived refresh tokens rotated on every use with reuse detection that revokes the whole token family on suspected theft, refresh tokens stored hashed rather than in plain text, role-based authorization in middleware, then proving it all with real API tests using supertest and node:test without opening a port, structured logging with pino, and PM2 process management as an operations entry point.",
    duration: "130 دقيقة",
    source: "https://datatracker.ietf.org/doc/html/rfc7519",
    prerequisitesAr: [
      "مصادقة الجلسات والكوكيز وCSRF من الوحدة الثانية.",
      "التشفير والتجزئة بـ`node:crypto` من الوحدة الثانية.",
      "اختبار `node:test` واختبار التكامل من الوحدة الثالثة وExpress من هذه الوحدة.",
    ],
    prerequisitesEn: [
      "Session authentication, cookies, and CSRF from Unit 2.",
      "Hashing and cryptography with node:crypto from Unit 2.",
      "node:test and integration testing from Unit 3, plus Express from this unit.",
    ],
    objectivesAr: [
      "إصدار رمز وصول JWT قصير والتحقق من توقيعه ومُصدره وجمهوره وانتهائه.",
      "تدوير رمز التحديث عند كل استخدام وكشف إعادة استخدام رمز مدوَّر وإبطال عائلته.",
      "تخزين رموز التحديث مجزأة بـSHA-256 لا صريحة في قاعدة البيانات.",
      "تفويض بالأدوار في وسيط يفصل المصادقة عن الصلاحية.",
      "اختبار مسارات المصادقة كاملة بـsupertest دون منفذ حقيقي.",
    ],
    objectivesEn: [
      "Issue a short-lived JWT access token and verify its signature, issuer, audience, and expiry.",
      "Rotate the refresh token on every use, detect reuse of a rotated token, and revoke its family.",
      "Store refresh tokens hashed with SHA-256, never in plain text.",
      "Authorize by role in middleware that separates authentication from permission.",
      "Test the full authentication flows with supertest and no real port.",
    ],
    explanationAr: [
      "درست الجلسات في الوحدة الثانية: حالة على الخادم وكوكي يحمل معرّفًا. **JWT** ينقل الحالة إلى الرمز نفسه: ثلاث قطع Base64URL (ترويسة وحمولة وتوقيع) تحمل ادعاءات (`Claims`) مثل `sub` للموضوع و`exp` للانتهاء و`iss` للمُصدر و`aud` للجمهور، وتوقيعًا بمفتاح الخادم يمنع التلاعب. الميزة تحقق بلا قاعدة بيانات في كل طلب وتوزيع عبر خدمات، والثمن الجوهري: **لا إبطال فوريًا** لرمز وصول مسروق قبل انتهائه. لذلك يكون عمر رمز الوصول قصيرًا (5–15 دقيقة) ويحمل الحد الأدنى من الادعاءات، ولا يوضع فيه سر أبدًا لأن حمولته مقروءة لأي حامل — التوقيع يمنع التعديل لا القراءة.",
      "رمز **التحديث** (`Refresh Token`) هو مفتاح الجلسة الطويل: قيمة عشوائية معتمة لا JWT بالضرورة، تُحفظ في كوكي `HttpOnly` مقيد المسار أو تخزين آمن، ويُخزَّن في القاعدة **مجزأً** بـSHA-256 حتى لا يمنح تسرب القاعدة رموزًا صالحة. عند كل تحديث يُدوَّر الرمز: القديم يُوسم مستخدمًا ويُصدر جديد من **العائلة** نفسها. فإذا قُدّم رمز مدوَّر سابقًا مرة أخرى، فأحد الطرفين سارق حتمًا — الشرعي يستخدم الأحدث دائمًا — فيُبطل الخادم **العائلة كاملة** ويجبر تسجيل دخول جديد. كشف إعادة الاستخدام هذا هو ما يجعل سرقة رمز التحديث حدثًا مكشوفًا محدود الضرر بدل مفتاح دائم صامت.",
      "المصادقة تجيب «من أنت» والتفويض يجيب «ماذا يحق لك»: وسيط مصادقة يتحقق من الرمز ويضع `req.user`، ووسيط أدوار منفصل يفحص `role` ويعيد `403` لمن ثبتت هويته ولا يملك الصلاحية، مقابل `401` لمن لم تثبت هويته أصلًا — خلط الرمزين يربك العملاء والمراقبة. والتحقق من JWT يجب أن يفرض الخوارزمية المتوقعة والمُصدر والجمهور صراحة في مكتبة التحقق، لا قبول ما تعلنه ترويسة الرمز؛ هجمات خلط الخوارزميات (`alg: none` وتبديل RS256/HS256) تاريخية وحقيقية وتُغلق بتثبيت الخوارزمية من جهة الخادم.",
      "إثبات ذلك كله يكون باختبارات واجهة لا بقراءة الكود: **supertest** يمرر تطبيق Express نفسه دون فتح منفذ شبكي، فيختبر الدخول والوصول والرفض والتدوير وكشف إعادة الاستخدام في أجزاء الثانية داخل `node:test`. وتشغيليًا: سجلات منظمة بـ**pino** (JSON سريع بحدّ أدنى من العبء على حلقة الأحداث، مع تنقيح الحقول الحساسة) تكمل درس المراقبة، و**PM2** مدير عمليات لبيئات بلا حاويات: إعادة تشغيل عند الانهيار، وضع تجميع (`Cluster Mode`) لاستغلال الأنوية، وإعادة تحميل بلا توقف — مع تذكر أن الحاويات وموازِنات الأحمال الحديثة تقوم بكثير من هذا، فهو خيار بيئة لا عقيدة.",
    ],
    explanationEn: [
      "You studied sessions in Unit 2: server-side state with a cookie carrying an identifier. A JWT moves state into the token itself: three Base64URL parts (header, payload, signature) carrying claims such as sub for subject, exp for expiry, iss for issuer, and aud for audience, signed with the server key to prevent tampering. The benefit is verification without a database hit per request and distribution across services; the essential price is no instant revocation of a stolen access token before it expires. Hence access tokens live briefly (5–15 minutes), carry minimal claims, and never hold secrets, because the payload is readable by any holder—the signature prevents modification, not reading.",
      "The refresh token is the long-lived session key: an opaque random value, not necessarily a JWT, kept in an HttpOnly path-restricted cookie or secure storage, and stored in the database hashed with SHA-256 so a database leak grants no usable tokens. On every refresh the token rotates: the old one is marked used and a new one from the same family is issued. If an already-rotated token is presented again, one of the two presenters is necessarily a thief—the legitimate client always uses the newest—so the server revokes the entire family and forces a fresh login. This reuse detection is what turns refresh-token theft into a detected, bounded event instead of a silent permanent key.",
      "Authentication answers 'who are you' and authorization answers 'what may you do': an authentication middleware verifies the token and sets req.user, and a separate role middleware checks role and returns 403 for an identified user lacking permission, versus 401 for one not identified at all—confusing the two codes misleads clients and monitoring. JWT verification must pin the expected algorithm, issuer, and audience explicitly in the verification library, never accepting what the token header declares; algorithm-confusion attacks (alg: none, RS256/HS256 swapping) are historical and real, and are closed by fixing the algorithm server-side.",
      "All of this is proven by API tests, not code reading: supertest drives the Express app itself without opening a network port, testing login, access, rejection, rotation, and reuse detection in fractions of a second inside node:test. Operationally, structured logging with pino (fast JSON with minimal event-loop overhead and sensitive-field redaction) completes the observability lesson, and PM2 is a process manager for non-container environments: restart on crash, cluster mode to use all cores, zero-downtime reload—remembering that modern containers and load balancers do much of this, so it is an environment choice, not doctrine.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دخول وتدوير وكشف إعادة استخدام مختبرًا بـsupertest",
          en: "Start here: an easy example first—login, rotation, and reuse detection tested with supertest",
        },
        paragraphs: {
          ar: [
            "ثبّت `npm i express jsonwebtoken` و`npm i -D supertest`. سطرًا سطرًا: (1) مخزن رموز تحديث بمفتاح تجزئة SHA-256 فلا يُحفظ رمز صريح. (2) الإصدار يوقّع JWT بعمر 15 دقيقة ومُصدر وجمهور، وينشئ رمز تحديث عشوائيًا ضمن عائلة. (3) التحديث يرفض المجهول، ويكشف إعادة استخدام المدوَّر فيبطل العائلة كاملة، وإلا يوسم القديم ويصدر جديدًا. (4) وسيط المصادقة يتحقق بالتوقيع والمُصدر والجمهور معًا. (5) الاختبار يقود التطبيق بـsupertest بلا منفذ: دخول، وصول بالرمز، رفض بلا رمز، تدوير، ثم إعادة استخدام القديم تُكشف. شغّله بـ`node --test` وغيّر عمر الرمز إلى ثانية وانتظر لترى الرفض بعد الانتهاء.",
          ],
          en: [
            "Install npm i express jsonwebtoken and npm i -D supertest. Line by line: (1) the refresh store is keyed by SHA-256 hash so no plain token is stored. (2) issuing signs a 15-minute JWT with issuer and audience and creates a random refresh token inside a family. (3) refresh rejects unknown tokens, detects reuse of a rotated one and revokes the whole family, otherwise marks the old used and issues a new one. (4) the auth middleware verifies signature, issuer, and audience together. (5) the test drives the app with supertest and no port: login, access with token, rejection without, rotation, then reuse of the old token detected. Run it with node --test, and set the token lifetime to one second and wait to see post-expiry rejection.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `import express from "express";
import jwt from "jsonwebtoken";
import { createHash, randomUUID } from "node:crypto";
import request from "supertest";
import { test } from "node:test";
import assert from "node:assert/strict";

const SECRET = "demo-secret-at-least-32-characters-long";
const refreshStore = new Map(); // sha256(token) -> { userId, family, used }
const hash = (t) => createHash("sha256").update(t).digest("hex");

function issueTokens(userId, family = randomUUID()) {
  const accessToken = jwt.sign({ sub: userId, role: "user" }, SECRET,
    { expiresIn: "15m", issuer: "sanad-api", audience: "sanad-web" });
  const refreshToken = randomUUID() + "." + randomUUID();
  refreshStore.set(hash(refreshToken), { userId, family, used: false });
  return { accessToken, refreshToken };
}

const app = express();
app.use(express.json());
app.post("/auth/login", (req, res) => res.json(issueTokens("u1")));
app.post("/auth/refresh", (req, res) => {
  const record = refreshStore.get(hash(req.body.refreshToken ?? ""));
  if (!record) return res.status(401).json({ error: "INVALID_REFRESH" });
  if (record.used) { // إعادة استخدام مدوَّر = إشارة سرقة: أبطل العائلة
    for (const [k, v] of refreshStore) if (v.family === record.family) refreshStore.delete(k);
    return res.status(401).json({ error: "REFRESH_REUSE_DETECTED" });
  }
  record.used = true;
  res.json(issueTokens(record.userId, record.family));
});
const requireAuth = (req, res, next) => {
  try {
    req.user = jwt.verify((req.headers.authorization ?? "").replace("Bearer ", ""), SECRET,
      { issuer: "sanad-api", audience: "sanad-web" });
    next();
  } catch { res.status(401).json({ error: "UNAUTHORIZED" }); }
};
app.get("/me", requireAuth, (req, res) => res.json({ id: req.user.sub, role: req.user.role }));

test("login, access, rotation, and reuse detection", async () => {
  const login = await request(app).post("/auth/login").expect(200);
  const me = await request(app).get("/me")
    .set("Authorization", \`Bearer \${login.body.accessToken}\`).expect(200);
  assert.equal(me.body.id, "u1");
  await request(app).get("/me").expect(401);
  const rotated = await request(app).post("/auth/refresh")
    .send({ refreshToken: login.body.refreshToken }).expect(200);
  assert.notEqual(rotated.body.refreshToken, login.body.refreshToken);
  const reuse = await request(app).post("/auth/refresh")
    .send({ refreshToken: login.body.refreshToken }).expect(401);
  assert.equal(reuse.body.error, "REFRESH_REUSE_DETECTED");
  console.log("jwt flow: login 200, /me 200, no-token 401, rotation ok, reuse ->", reuse.body.error);
});`,
          explanation: {
            ar: "الاختبار يثبت المسار كاملًا بلا منفذ: دخول ووصول ورفض وتدوير، وإعادة تقديم رمز التحديث القديم تُكشف وتُبطل العائلة.",
            en: "The test proves the full flow with no port: login, access, rejection, rotation, and re-presenting the old refresh token is detected and revokes the family.",
          },
          expectedOutput: `jwt flow: login 200, /me 200, no-token 401, rotation ok, reuse -> REFRESH_REUSE_DETECTED
✔ login, access, rotation, and reuse detection
ℹ pass 1
ℹ fail 0`,
        },
        table: {
          title: {
            ar: "قرار جلسات الخادم مقابل JWT مع تدوير",
            en: "Choosing server sessions vs JWT with rotation",
          },
          headers: {
            ar: ["النموذج", "الأنسب لـ", "الثمن"],
            en: ["Model", "Best for", "Cost"],
          },
          rows: [
            {
              cellsAr: [
                "جلسات خادم + كوكي",
                "واجهة ويب واحدة وإبطال فوري بسيط",
                "حالة مشتركة (Redis) عند تعدد النسخ وحماية CSRF",
              ],
              cellsEn: [
                "Server sessions + cookie",
                "One web frontend and simple instant revocation",
                "Shared state (Redis) across replicas and CSRF protection",
              ],
            },
            {
              cellsAr: [
                "JWT قصير + تحديث مدوَّر",
                "واجهات لعملاء متعددين وخدمات موزعة",
                "لا إبطال فوري لرمز الوصول؛ تعقيد تدوير وكشف إعادة استخدام",
              ],
              cellsEn: [
                "Short JWT + rotated refresh",
                "APIs for many clients and distributed services",
                "No instant access-token revocation; rotation and reuse-detection complexity",
              ],
            },
            {
              cellsAr: [
                "JWT طويل بلا تحديث",
                "لا شيء إنتاجي تقريبًا",
                "سرقة واحدة تعني وصولًا حتى الانتهاء البعيد بلا كشف",
              ],
              cellsEn: [
                "Long JWT with no refresh",
                "Almost nothing in production",
                "One theft means access until distant expiry with no detection",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "وضع أسرار في حمولة JWT أو عمر وصول طويل",
          en: "Secrets in the JWT payload or a long access-token lifetime",
        },
        body: {
          ar: "الحمولة Base64 مقروءة لأي حامل؛ التوقيع يمنع التعديل لا القراءة. ادعاءات حدّ أدنى وعمر 5–15 دقيقة، لأن رمز الوصول المسروق لا يُبطل فوريًا ويعيش حتى انتهائه.",
          en: "The payload is Base64 readable by any holder; the signature prevents modification, not reading. Minimal claims and a 5–15 minute lifetime, because a stolen access token cannot be revoked instantly and lives until expiry.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تخزين رموز التحديث صريحة أو بلا تدوير",
          en: "Storing refresh tokens in plain text or without rotation",
        },
        body: {
          ar: "تسرب قاعدة برموز صريحة يمنح جلسات صالحة فورًا، وبلا تدوير تبقى السرقة صامتة حتى الانتهاء البعيد. تجزئة SHA-256 عند التخزين، وتدوير عند كل استخدام، وكشف إعادة استخدام يبطل العائلة.",
          en: "A database leak with plain tokens grants valid sessions instantly, and without rotation theft stays silent until distant expiry. Hash with SHA-256 at rest, rotate on every use, and let reuse detection revoke the family.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قبول خوارزمية الرمز كما تعلنها ترويسته وخلط 401 بـ403",
          en: "Accepting the token's declared algorithm and confusing 401 with 403",
        },
        body: {
          ar: "هجمات `alg: none` وخلط RS256/HS256 تستغل مكتبات تقبل إعلان الرمز؛ ثبّت الخوارزمية والمُصدر والجمهور من جهة الخادم. و`401` لغياب الهوية و`403` لنقص الصلاحية بعد ثبوتها، وخلطهما يكسر منطق العملاء والتنبيهات.",
          en: "alg: none and RS256/HS256 confusion attacks exploit libraries accepting the token's declaration; pin algorithm, issuer, and audience server-side. And 401 means missing identity while 403 means insufficient permission after identity, confusing them breaks client logic and alerting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وسيط أدوار فوق المصادقة",
          en: "A role middleware above authentication",
        },
        prompt: {
          ar: "أضف `requireRole('admin')` بعد `requireAuth` على مسار حذف، واختبر بـsupertest ثلاث حالات: بلا رمز 401، ومستخدم عادي 403، ومدير 204.",
          en: "Add requireRole('admin') after requireAuth on a delete route, and test three cases with supertest: no token 401, regular user 403, admin 204.",
        },
        requirements: {
          ar: [
            "المصادقة والتفويض وسيطان منفصلان.",
            "الاختبارات الثلاثة تمر دون منفذ حقيقي.",
          ],
          en: [
            "Authentication and authorization are separate middleware.",
            "All three tests pass with no real port.",
          ],
        },
        solution: {
          language: "javascript",
          code: `const requireRole = (role) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: "UNAUTHORIZED" });
  if (req.user.role !== role) return res.status(403).json({ error: "FORBIDDEN" });
  next();
};
app.delete("/admin/notes/:id", requireAuth, requireRole("admin"), (req, res) => {
  res.status(204).end();
});
// اختبارات: بلا ترويسة -> 401، رمز role=user -> 403، رمز role=admin -> 204`,
          explanation: {
            ar: "فصل الهوية عن الصلاحية يجعل كل رفض برمزه الصحيح وقابلًا للاختبار مستقلًا.",
            en: "Separating identity from permission gives each rejection its correct code and independent testability.",
          },
        },
      },
      {
        title: {
          ar: "سجلات pino منقحة وإعداد PM2",
          en: "Redacted pino logs and a PM2 setup",
        },
        prompt: {
          ar: "هيئ مسجل pino ينقح ترويسة Authorization وكلمات المرور، وملف نظام PM2 بتشغيل تجميعي وإعادة تشغيل عند الانهيار وحدّ ذاكرة، مع ذكر متى تستغني عنه بالحاويات.",
          en: "Configure a pino logger redacting the Authorization header and passwords, and a PM2 ecosystem file with cluster mode, crash restart, and a memory cap, noting when containers make it unnecessary.",
        },
        requirements: {
          ar: ["لا يظهر سر في أي سجل.", "إعداد PM2 صريح بالأنوية وحدّ الذاكرة."],
          en: [
            "No secret appears in any log line.",
            "Explicit PM2 settings for cores and memory cap.",
          ],
        },
        solution: {
          language: "javascript",
          code: `import pino from "pino";
export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: ["req.headers.authorization", "password", "refreshToken"],
});

// ecosystem.config.cjs — لبيئات بلا حاويات؛ مع Docker/Kubernetes تتولى المنصة ذلك
module.exports = {
  apps: [{
    name: "sanad-api",
    script: "dist/server.js",
    instances: "max",
    exec_mode: "cluster",
    max_memory_restart: "512M",
    env: { NODE_ENV: "production" },
  }],
};`,
          explanation: {
            ar: "التنقيح عند مصدر السجل يمنع تسرب الأسرار، وPM2 يدير العملية حيث لا توجد منصة حاويات تديرها.",
            en: "Redaction at the log source prevents secret leakage, and PM2 manages the process where no container platform does.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رمز وصول JWT قصير بادعاءات حدّ أدنى، وحمولته مقروءة فلا أسرار فيها.",
      "رمز التحديث معتم ومجزأ التخزين ومدوَّر كل استخدام، وإعادة الاستخدام تبطل العائلة.",
      "401 للهوية الغائبة و403 للصلاحية الناقصة، والخوارزمية مثبتة من الخادم.",
      "supertest يثبت مسارات المصادقة بلا منفذ، وpino وPM2 مدخل تشغيلي لا عقيدة.",
    ],
    takeawaysEn: [
      "Short JWT access tokens with minimal claims; the payload is readable, so no secrets inside.",
      "Refresh tokens are opaque, hashed at rest, rotated every use, and reuse revokes the family.",
      "401 for missing identity, 403 for missing permission, algorithm pinned server-side.",
      "supertest proves auth flows with no port; pino and PM2 are an operations entry point, not doctrine.",
    ],
    glossary: [
      {
        term: "Access token",
        termAr: "رمز الوصول",
        definition: {
          ar: "JWT قصير العمر يثبت الهوية والصلاحيات الأساسية لكل طلب.",
          en: "A short-lived JWT proving identity and basic permissions per request.",
        },
      },
      {
        term: "Refresh-token rotation",
        termAr: "تدوير رمز التحديث",
        definition: {
          ar: "إصدار رمز تحديث جديد وإبطال القديم عند كل استخدام، مع كشف إعادة الاستخدام.",
          en: "Issuing a new refresh token and invalidating the old on every use, with reuse detection.",
        },
      },
      {
        term: "Token family",
        termAr: "عائلة الرموز",
        definition: {
          ar: "سلسلة رموز تحديث من جلسة واحدة تُبطل كاملة عند اشتباه سرقة.",
          en: "The chain of refresh tokens from one session, revoked entirely on suspected theft.",
        },
      },
    ],
    code: `// auth.mjs — عقد المصادقة في سطور
// وصول: JWT 15m، ادعاءات حد أدنى، تحقق توقيع+iss+aud+خوارزمية مثبتة.
// تحديث: معتم، مجزأ SHA-256 عند التخزين، مدوَّر كل استخدام.
// إعادة استخدام مدوَّر => إبطال العائلة كاملة وإجبار دخول جديد.
// 401 هوية غائبة، 403 صلاحية ناقصة، واختبارات supertest تثبت الكل.`,
    quiz: [
      {
        questionAr:
          "رمز تحديث مدوَّر سابقًا قُدّم مرة أخرى بعد نجاح تحديث شرعي. ما التفسير والإجراء؟",
        questionEn:
          "An already-rotated refresh token is presented again after a successful legitimate refresh. What is the interpretation and action?",
        optionsAr: [
          "سباق شبكي عادي؛ اقبله مرة أخيرة.",
          "مدّد عمر الرمز تلقائيًا.",
          "تجاهله دون إبطال أي شيء.",
          "العميل الشرعي يستخدم الأحدث دائمًا، فإعادة القديم تعني سرقة محتملة؛ أبطل عائلة الرموز كاملة وأجبر دخولًا جديدًا وسجّل الحدث أمنيًا.",
        ],
        optionsEn: [
          "A normal network race; accept it one last time.",
          "Extend the token lifetime automatically.",
          "Ignore it without revoking anything.",
          "The legitimate client always uses the newest, so replaying the old means probable theft; revoke the whole token family, force a fresh login, and log the security event.",
        ],
        answer: 3,
        explanationAr:
          "كشف إعادة الاستخدام يحول سرقة صامتة إلى حدث مكشوف محدود الضرر.",
        explanationEn:
          "Reuse detection turns silent theft into a detected, bounded event.",
      },
      {
        questionAr:
          "لماذا يُخزَّن رمز التحديث مجزأً بـSHA-256 لا صريحًا ولا بتجزئة كلمات مرور بطيئة؟",
        questionEn:
          "Why store refresh tokens hashed with SHA-256—neither plain nor with a slow password hash?",
        optionsAr: [
          "التجزئة السريعة تكفي لأن الرمز عشوائي عالي الإنتروبيا لا كلمة مرور بشرية، وتمنع تسرب القاعدة من منح جلسات صالحة؛ البطيئة مخصصة لأسرار منخفضة الإنتروبيا وتكلف كل تحديث بلا مكسب.",
          "الصريح أسرع والبطيء أأمن دائمًا.",
          "لأن JWT يتطلب SHA-256.",
          "لأن قاعدة البيانات لا تقبل نصوصًا طويلة.",
        ],
        optionsEn: [
          "A fast hash suffices because the token is high-entropy random, not a human password, and it stops a database leak granting valid sessions; slow hashes are for low-entropy secrets and would tax every refresh for no gain.",
          "Plain is faster and slow is always safer.",
          "Because JWT requires SHA-256.",
          "Because databases reject long strings.",
        ],
        answer: 0,
        explanationAr:
          "اختيار التجزئة يتبع إنتروبيا السر: عشوائي طويل يكفيه سريع، وبشري قصير يحتاج بطيئًا مملحًا.",
        explanationEn:
          "Hash choice follows secret entropy: long random needs only fast; short human needs slow and salted.",
      },
      {
        questionAr: "مستخدم مصادق بدور user طلب مسار admin فعاد 401. ما الخطأ؟",
        questionEn:
          "An authenticated user-role account requested an admin route and got 401. What is wrong?",
        optionsAr: [
          "لا خطأ؛ 401 لكل رفض.",
          "يجب أن يعود 404 دائمًا لإخفاء المسار.",
          "يجب أن يعود 500 لأن الدور غير متوقع.",
          "الهوية ثابتة والصلاحية ناقصة فالرمز الصحيح 403؛ 401 لغياب الهوية أو فسادها، وخلطهما يكسر منطق العملاء والتنبيهات.",
        ],
        optionsEn: [
          "Nothing; 401 covers every rejection.",
          "It must always return 404 to hide the route.",
          "It must return 500 because the role is unexpected.",
          "Identity is proven and permission is missing, so the correct code is 403; 401 is for absent or invalid identity, and confusing them breaks client logic and alerting.",
        ],
        answer: 3,
        explanationAr: "المصادقة والتفويض سؤالان مختلفان ولكل رفض رمزه.",
        explanationEn:
          "Authentication and authorization are different questions, each rejection with its own code.",
      },
      {
        questionAr:
          "ما ميزة supertest على اختبار خادم بمنفذ حقيقي في اختبارات الواجهة؟",
        questionEn:
          "What advantage does supertest have over testing a server on a real port?",
        optionsAr: [
          "يقود تطبيق Express مباشرة دون منفذ شبكي، فلا تعارض منافذ ولا انتظار إقلاع، واختبارات أسرع وأكثر حتمية داخل node:test.",
          "يختبر TLS أيضًا.",
          "يولّد بيانات اختبار تلقائيًا.",
          "يلغي الحاجة لاختبارات تكامل بقاعدة حقيقية في كل الحالات.",
        ],
        optionsEn: [
          "It drives the Express app directly with no network port, so no port conflicts or startup waits—faster, more deterministic tests inside node:test.",
          "It also tests TLS.",
          "It generates test data automatically.",
          "It removes the need for real-database integration tests in all cases.",
        ],
        answer: 0,
        explanationAr:
          "إزالة الشبكة من اختبار منطق الواجهة تجعله سريعًا وحتميًا، وتبقى اختبارات التكامل الكاملة لمستواها.",
        explanationEn:
          "Removing the network from API-logic tests makes them fast and deterministic, while full integration tests keep their own level.",
      },
    ],
  },
];
