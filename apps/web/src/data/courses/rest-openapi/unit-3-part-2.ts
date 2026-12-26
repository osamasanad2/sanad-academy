import type { CourseLesson } from "@/data/course-types";

export const restOpenapiUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "api-observability-lifecycle-deprecation",
    titleAr: "قابلية المراقبة ودورة حياة الواجهة: تتبع وإصدارات وإهمال منظم",
    titleEn:
      "Observability and API lifecycle: tracing, versioning, and orderly deprecation",
    summaryAr:
      "تشغيل واجهة إنتاجية تستطيع فهمها عند أول حادث لا تخمينها: معرفات طلبات (`Request IDs`) وتتبع موزع (`Distributed Tracing`) يربطان سجلات العميل والخادم والخدمات، وسجلات منظمة (`Structured Logs`) بلا أسرار، ومقاييس وأهداف مستوى خدمة (`Metrics`/`SLOs`) تنذر قبل شكاوى العملاء، ثم دورة حياة العقد: إصدارات في الإنتاج بلا كسر صامت، وإهمال (`Deprecation`) معلن بترويسات `Deprecation` و`Sunset` وجداول زمنية محترمة، وسجل تغييرات (`Changelog`) وتواصل استباقي يجعل ترقية العملاء حدثًا مجدولًا لا أزمة مفاجئة.",
    summaryEn:
      "Operating a production API you can understand at the first incident rather than guess at: request IDs and distributed tracing linking client, server, and service logs, structured logs without secrets, metrics and service-level objectives (SLOs) that warn before customer complaints, then contract lifecycle: production versioning without silent breakage, declared deprecation with Deprecation and Sunset headers and respectful timelines, and a changelog with proactive communication making client upgrades a scheduled event, not a surprise crisis.",
    duration: "60 دقيقة",
    source: "https://www.rfc-editor.org/rfc/rfc8594.html",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية من دورة `REST/OpenAPI` ودروس هذه الوحدة السابقة؛ فالمراقبة ترصد المصادقة والحدود والتخزين وعدم التكرار معًا.",
      "إتمام دورة باك إند (`Node.js` أو `Django`)؛ هذه الدورة تخصص يليهما في المسار الموجّه، وتفترض نشر خدمة وسجلات خادم أساسية.",
      "معرفة إصدارات العقد من الوحدة الثانية، لأن الإهمال المنظم يبدأ من تمييز التغيير الكاسر من غير الكاسر.",
    ],
    prerequisitesEn: [
      "Units 1–2 of this REST/OpenAPI course and this unit's earlier lessons; observability watches auth, limits, caching, and idempotency together.",
      "A backend course (Node.js or Django); this course is a specialization following them in the guided path and assumes deploying a service with basic server logs.",
      "Contract versioning from Unit 2, because orderly deprecation starts by distinguishing breaking from non-breaking change.",
    ],
    objectivesAr: [
      "تصميم معرف طلب وتتبع موزع يربطان خطأ عميل واحدًا بسجلات كل خدمة لمسته دون تسريب أسرار.",
      "بناء سجلات منظمة قابلة للبحث بمستويات وحقول ثابتة وسياسة حجب صريحة للبيانات الحساسة.",
      "اختيار مقاييس و`SLOs` لواجهة (توفر وزمن استجابة وأخطاء) وتنبيهات على أعراض المستخدم لا ضجيج داخلي.",
      "إدارة إصدارات إنتاج بلا كسر صامت: تغييرات متوافقة أولًا وإصدار جديد عند الكسر الحقيقي فقط.",
      "تنفيذ إهمال منظم: ترويسات `Deprecation`/`Sunset` وجدول معلن وسجل تغييرات وتواصل وقياس تبنّي قبل الإيقاف.",
    ],
    objectivesEn: [
      "Design request IDs and distributed tracing linking one client error to every service log it touched, without leaking secrets.",
      "Build searchable structured logs with levels, fixed fields, and an explicit sensitive-data redaction policy.",
      "Choose API metrics and SLOs (availability, latency, errors) with alerts on user symptoms, not internal noise.",
      "Manage production versions without silent breakage: compatible changes first, a new version only for real breaks.",
      "Execute orderly deprecation: Deprecation/Sunset headers, a declared schedule, changelog, communication, and adoption measurement before shutdown.",
    ],
    explanationAr: [
      "أول سؤال عند حادث إنتاجي: ماذا حدث بالضبط، ولمن، ومتى بدأ؟ واجهة بلا قابلية مراقبة تجيب بتخمينات واجتماعات، وواجهة مصممة للمراقبة تجيب بمعرف طلب واحد يفتح قصة كاملة. الأساس معرف طلب (`Request ID`) فريد يولّده الخادم أو يقبله من العميل بحذر ويعيده في ترويسة الرد وجسم الخطأ، ويكتبه في كل سجل يخص الطلب، وينقله إلى الخدمات التالية. وفوقه التتبع الموزع (`Distributed Tracing`) بمعيار `OpenTelemetry` وسياق `W3C Trace Context` (`traceparent`) يربط مقاطع العمل (`Spans`) عبر بوابة وواجهة وقاعدة بيانات وطابور في شجرة زمنية واحدة، فترى أين قضى الطلب البطيء وقته فعلًا بدل اتهام أول خدمة تخطر ببالك.",
      "السجلات المنظمة (`Structured Logs`) نصوص `JSON` بحقول ثابتة — زمن ومستوى وخدمة ومعرف طلب ومسار ورمز حالة ومدة ومعرف عميل مجزّأ أو مقنّع — قابلة للبحث والتجميع والتنبيه، بخلاف سطور حرة لا يقرأها إلا من كتبها. مستوياتها منضبطة: `ERROR` لما يحتاج تدخلًا، و`WARN` لتدهور يحتمل، و`INFO` لأحداث عمل مهمة، و`DEBUG` يطفأ في الإنتاج غالبًا. وسياسة الحجب غير قابلة للتفاوض: لا كلمات مرور ولا رموز ولا مفاتيح ولا أجسام طلب كاملة تحمل بيانات شخصية في السجلات أبدًا؛ سجّل معرفات ورموز خطأ وأحجامًا لا محتوى حساسًا، لأن السجلات تُنسخ وتُحفظ وتُقرأ على نطاق أوسع من قاعدة بياناتك نفسها غالبًا.",
      "المقاييس (`Metrics`) تجيب «هل الخدمة سليمة الآن وباتجاه أين؟» بأرقام مجمعة رخيصة: معدل طلبات وأخطاء ومدة (`RED` لكل عملية)، وتشبع موارد، ونسبة `429` و`304` وإعادة خطافات. وأهداف مستوى الخدمة (`SLOs`) تحوّلها إلى وعود قابلة للقياس: توفر 99.9% شهريًا، و95% من الطلبات تحت 300 مللي ثانية، مع ميزانية خطأ (`Error Budget`) تقرر متى تتوقف الميزات لصالح الموثوقية. والتنبيهات على أعراض يشعر بها المستخدم — ارتفاع أخطاء `5xx` أو زمن استجابة عملية حيوية — لا على كل تذبذب داخلي يوقظ الفريق ليلًا بلا إجراء. ولوحة لكل عملية رئيسية ترى فيها المعدل والأخطاء والمدة معًا هي الحد الأدنى لتشغيل محترم.",
      "دورة حياة العقد نصف الدرس الثاني: واجهة منشورة التزام طويل، وكل تغيير إما متوافق رجعيًا (حقل اختياري جديد، عملية جديدة، قيمة تعداد موثقة التوسع) فيمر بلا إصدار، أو كاسر (حذف حقل، تغيير معنى، تشديد تحقق) فيحتاج إصدارًا جديدًا وفترة تعايش. الإهمال المنظم يعلن قبل أن يؤلم: ترويسة `Deprecation` (`RFC 9745`) تشير لتوثيق الإهمال، وترويسة `Sunset` (`RFC 8594`) تعلن تاريخ الإيقاف، وسجل تغييرات (`Changelog`) مؤرخ يشرح البديل وخطوات الترحيل، وتواصل مباشر مع أكبر المستهلكين، وقياس حركة الإصدار القديم حتى تقترب من الصفر قبل الإطفاء. إيقاف مفاجئ يكسر عملاء شرعيين ليس حزمًا هندسيًا بل خيانة عقد؛ والجدول الزمني المحترم يقاس بالأشهر للواجهات العامة لا بالأيام.",
    ],
    explanationEn: [
      "The first question at a production incident: what exactly happened, to whom, and when did it start? An API without observability answers with guesses and meetings; one designed for it answers with a single request ID opening the full story. The foundation is a unique request ID the server generates or cautiously accepts from the client, returns in the response header and error body, writes into every log for that request, and propagates to downstream services. Above it, distributed tracing via OpenTelemetry and W3C Trace Context (traceparent) links work spans across gateway, API, database, and queue into one timeline, so you see where a slow request actually spent its time instead of blaming the first service that comes to mind.",
      "Structured logs are JSON with fixed fields—time, level, service, request ID, route, status, duration, hashed or masked client ID—searchable, aggregatable, and alertable, unlike free-form lines only their author can read. Levels are disciplined: ERROR for what needs intervention, WARN for tolerable degradation, INFO for important business events, DEBUG usually off in production. The redaction policy is non-negotiable: never passwords, tokens, keys, or full request bodies carrying personal data in logs; log identifiers, error codes, and sizes, not sensitive content, because logs are copied, retained, and read more broadly than your database itself, usually.",
      "Metrics answer 'is the service healthy now and trending where?' with cheap aggregates: request rate, errors, and duration (RED per operation), resource saturation, and 429/304/webhook-retry ratios. Service-level objectives turn them into measurable promises: 99.9% monthly availability, 95% of requests under 300ms, with an error budget deciding when features pause for reliability. Alerts fire on user-felt symptoms—rising 5xx or vital-operation latency—not every internal wobble waking the team at night with no action. A dashboard per major operation showing rate, errors, and duration together is the minimum for respectable operations.",
      "Contract lifecycle is the lesson's second half: a published API is a long commitment, and every change is either backward-compatible (new optional field, new operation, documented enum expansion) passing without a version, or breaking (field removal, meaning change, tightened validation) needing a new version and coexistence period. Orderly deprecation announces before it hurts: a Deprecation header (RFC 9745) pointing to deprecation documentation, a Sunset header (RFC 8594) declaring the shutdown date, a dated changelog explaining the alternative and migration steps, direct outreach to top consumers, and measuring old-version traffic until near zero before switching off. A surprise shutdown breaking legitimate clients is not engineering firmness but contract betrayal; a respectful timeline for public APIs is measured in months, not days.",
    ],
    sections: [
      {
        title: {
          ar: "معرف الطلب والتتبع الموزع: قصة واحدة من العميل إلى قاعدة البيانات",
          en: "Request ID and distributed tracing: one story from client to database",
        },
        paragraphs: {
          ar: [
            "ولّد معرف طلب فريدًا لكل طلب وارد (أو اقبل معرف عميل بصيغة مقيدة وحدّد طوله حتى لا يلوث سجلاتك)، وضعه في سياق الطلب وكل سجل، وأعده في ترويسة `X-Request-Id` وفي جسم الخطأ، ومرّره مع سياق التتبع `traceparent` إلى كل خدمة وطابور وخطاف لاحق. عندها يستطيع عميل يبلّغ عن خطأ أن يعطيك معرفًا واحدًا تفتح به سجلات البوابة والواجهة وقاعدة البيانات مرتبة زمنيًا. واجعل أخذ عينات التتبع (`Sampling`) ذكيًا: كل الأخطاء والطلبات البطيئة، ونسبة من الناجحة، حتى لا تغرق في كلفة تخزين مقاطع لا تقرأها. وانتبه ألا تحمل سمات المقاطع (`Span Attributes`) أسرارًا أو بيانات شخصية؛ التتبع سجل آخر يخضع لسياسة الحجب نفسها.",
            "وثّق في العقد ترويسات معرف الطلب وسياق التتبع المقبولة والمعادة، وعلّم العملاء في أمثلة الشيفرة إرفاق المعرف عند فتح تذكرة دعم وتسجيله عند كل خطأ. واربط معرف الطلب بسجل تسليم الخطافات وبمفتاح عدم التكرار عند الحاجة، فتستطيع تتبع عملية منطقية واحدة عبر محاولاتها وإشعاراتها. هذه الخيوط الصغيرة هي الفرق بين حادث يُحسم بساعة بحث وحادث يستهلك أسبوع تخمين واجتماعات لوم.",
          ],
          en: [
            "Generate a unique request ID per incoming request (or accept a client ID in restricted format and length so it cannot pollute your logs), place it in request context and every log, return it in an X-Request-Id header and the error body, and propagate it with traceparent trace context to every downstream service, queue, and webhook. A client reporting an error can then give you one ID opening gateway, API, and database logs in time order. Sample traces smartly: all errors and slow requests, a fraction of successes, so you do not drown in storage cost for spans nobody reads. Ensure span attributes carry no secrets or personal data; tracing is another log under the same redaction policy.",
            "Document accepted and returned request-ID and trace-context headers in the contract, and teach clients in code samples to attach the ID when opening a support ticket and log it on every error. Link the request ID to webhook delivery logs and the idempotency key where relevant, tracing one logical operation across its attempts and notifications. These small threads are the difference between an incident settled in an hour of searching and one consuming a week of guessing and blame meetings.",
          ],
        },
        code: {
          language: "http",
          snippet: `# Client sends (optionally) its own id; server always returns one
POST /api/v1/orders HTTP/1.1
Host: api.example.com
Authorization: Bearer PLACEHOLDER_TOKEN
Idempotency-Key: 7f3a9c2e-PLACEHOLDER-UUID
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
Content-Type: application/json

{"course_id": 7, "amount_cents": 4900}

# Error response carries the same identifiers for support correlation
HTTP/1.1 502 Bad Gateway
Content-Type: application/problem+json
X-Request-Id: req_01JPLACEHOLDER
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-7a1b2c3d4e5f6071-01

{
  "type": "https://example.com/problems/upstream",
  "title": "Payment provider unavailable",
  "status": 502,
  "code": "UPSTREAM_UNAVAILABLE",
  "request_id": "req_01JPLACEHOLDER"
}

# One search by request_id / trace_id now reconstructs the story:
# gateway log -> API log -> payment call span -> timeout -> 502,
# with durations per span showing exactly where time went.`,
          explanation: {
            ar: "معرف طلب وسياق تتبع يرافقان الطلب والرد والخطأ والخدمات التالية، فيتحول بلاغ عميل غامض إلى قصة قابلة للبحث بمعرف واحد.",
            en: "A request ID and trace context accompanying request, response, error, and downstream services, turning a vague client report into a one-ID searchable story.",
          },
          expectedOutput: `# Support ticket with request_id -> full log/trace story in minutes
# Slow request -> span timeline shows the slow hop, not a guess
# No tokens, bodies, or personal data appear in any log or span`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعد معرف الطلب في كل رد لا الأخطاء فقط",
            en: "Tip: return the request ID on every response, not only errors",
          },
          body: {
            ar: "عميل يلاحظ بطئًا في رد ناجح يحتاج المعرف نفسه لتتبع مقاطعه، ومكتبات العملاء تستطيع تسجيله تلقائيًا عند تجاوز زمن معين. الترويسة رخيصة وقيمتها عند أول حادث لا تقدر.",
            en: "A client noticing slowness in a successful response needs the same ID to trace its spans, and client libraries can log it automatically past a latency threshold. The header is cheap and priceless at the first incident.",
          },
        },
      },
      {
        title: {
          ar: "سجلات منظمة ومقاييس و`SLOs`: إنذار قبل شكوى العميل",
          en: "Structured logs, metrics, and SLOs: warning before the customer complains",
        },
        paragraphs: {
          ar: [
            "اكتب سجلًا منظمًا واحدًا لكل طلب مكتمل على الأقل: زمن بصيغة قياسية ومستوى وخدمة وإصدار ومسار قالب (`/courses/{id}` لا العنوان الخام بمعرفاته حتى تتجمع المقاييس) ومنهج ورمز حالة ومدة ومعرف طلب ومعرف عميل مقنّع ورمز خطأ آلي عند الفشل. وأضف سجلات أحداث عمل مهمة (شراء اكتمل، خطاف استنفد إعادة) بنفس الحقول. حجب صريح في طبقة التسجيل نفسها: قائمة حقول ممنوعة (كلمة مرور ورمز ومفتاح وترويسة تفويض) تُستبدل بقيمة محجوبة تلقائيًا حتى لو أخطأ مطوّر ومرّرها، ومراجعة دورية بعينات سجلات بحثًا عن تسرب. واحتفظ بالسجلات مدة معلنة توازن التحقيق والخصوصية والكلفة، مع وصول مقيد ومدقق.",
            "على المقاييس، لوحة `RED` لكل عملية رئيسية (معدل وأخطاء ومدة بمئويات لا متوسطات تخفي الذيل) و`SLOs` معلنة للفريق والعملاء الكبار: توفر وزمن استجابة ونسبة أخطاء، وميزانية خطأ شهرية حين تنفد تتقدم الموثوقية على الميزات بقرار متفق عليه سلفًا لا بجدال أثناء الحادث. تنبيهات قليلة قابلة للتنفيذ: كل تنبيه له مالك وخطوات استجابة (`Runbook`) وعتبة تعني ألم مستخدم حقيقيًا، وما لا إجراء له يصبح لوحة مراقبة لا إيقاظًا ليليًا. وراجع بعد كل حادث: أي إشارة كانت ستنذر أبكر؟ وأضفها مقياسًا أو تنبيهًا أو سجلًا، فتتحسن المراقبة بكل ألم بدل تكراره.",
          ],
          en: [
            "Write at least one structured log per completed request: standard-format time, level, service and version, route template (/courses/{id}, not the raw URL with IDs, so metrics aggregate), method, status, duration, request ID, masked client ID, and machine error code on failure. Add important business-event logs (purchase completed, webhook retries exhausted) with the same fields. Enforce explicit redaction in the logging layer itself: a denylist of fields (password, token, key, authorization header) auto-replaced with a redacted value even if a developer mistakenly passes them, plus periodic log-sample reviews hunting leaks. Retain logs for a declared period balancing investigation, privacy, and cost, with restricted audited access.",
            "For metrics, a RED dashboard per major operation (rate, errors, duration by percentiles, not averages hiding the tail) and SLOs declared to the team and major clients: availability, latency, error ratio, and a monthly error budget whose exhaustion puts reliability ahead of features by pre-agreed decision, not incident-time argument. Few actionable alerts: each has an owner, runbook steps, and a threshold meaning real user pain; anything without an action becomes a dashboard, not a night waking. After each incident review: which signal would have warned earlier? Add it as metric, alert, or log, so observability improves with every pain instead of repeating it.",
          ],
        },
        code: {
          language: "json",
          snippet: [
            "{",
            '  "ts": "2026-12-26T18:04:11.120Z",',
            '  "level": "error",',
            '  "service": "api",',
            '  "version": "1.42.0",',
            '  "request_id": "req_01JPLACEHOLDER",',
            '  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",',
            '  "route": "POST /api/v1/orders",',
            '  "status": 502,',
            '  "duration_ms": 3012,',
            '  "client_id_hash": "sha256:9f2c...",',
            '  "error_code": "UPSTREAM_UNAVAILABLE",',
            '  "upstream": "payments",',
            '  "idempotency_key_hash": "sha256:71ab..."',
            "}",
            "// Deliberately absent: Authorization header, token, request body,",
            "// email, card data. Identifiers are hashed; content never logged.",
            "// Metrics derived from the same fields:",
            "//   http_requests_total{route,status}  http_request_duration_ms{route}",
            "//   slo: availability 99.9%/30d, p95 latency < 300ms per vital route,",
            "//        error budget burn alert at 2x for 1h -> page with runbook",
          ].join("\n"),
          explanation: {
            ar: "سجل منظم بحقول ثابتة قابلة للتجميع والتنبيه، ومعرفات مجزّأة وغياب مقصود لأي سر أو محتوى حساس، ومقاييس و`SLO` مشتقة من الحقول نفسها.",
            en: "A structured log with fixed aggregatable, alertable fields, hashed identifiers and deliberate absence of any secret or sensitive content, with metrics and SLO derived from the same fields.",
          },
          expectedOutput: `# Search request_id -> this log + gateway + upstream span, one story
# Dashboard per route: rate, error %, p50/p95/p99 duration
# Alert fires on error-budget burn with runbook link, not on noise`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: السجلات نسخة ثانية من أسرارك إن أهملتها",
            en: "Security: logs are a second copy of your secrets if neglected",
          },
          body: {
            ar: "ترويسة تفويض أو جسم طلب في سجل يعني رموزًا وبيانات شخصية محفوظة ومنسوخة ومقروءة على نطاق واسع. حجب تلقائي في طبقة التسجيل ومراجعة عينات دورية ووصول مقيد مدقق، لا اعتماد على انتباه كل مطوّر.",
            en: "An authorization header or request body in a log means tokens and personal data stored, copied, and broadly read. Automatic redaction in the logging layer, periodic sample reviews, and restricted audited access—not reliance on every developer's attention.",
          },
        },
      },
      {
        title: {
          ar: "إصدارات وإهمال منظم: تطور العقد دون كسر عملاء شرعيين",
          en: "Versioning and orderly deprecation: evolving the contract without breaking legitimate clients",
        },
        paragraphs: {
          ar: [
            "فضّل التطور المتوافق دائمًا: أضف حقولًا اختيارية وعمليات جديدة، ولا تحذف ولا تعيد تسمية ولا تغيّر معنى ولا تشدد تحققًا على مدخل كان مقبولًا ضمن الإصدار نفسه، وعلّم العملاء في الوثائق تجاهل الحقول غير المعروفة حتى لا تكسرهم إضافاتك. حين يصبح الكسر ضروريًا حقًا، أطلق إصدارًا جديدًا بجانب القديم بفترة تعايش معلنة، وانشر دليل ترحيل بأمثلة قبل وبعد، وقس تبني الجديد وحركة القديم لكل عميل كبير. وتذكّر أن إصدار المسار (`/v1/` و`/v2/`) أو ترويسة إصدار قرار عقد موثق من الوحدة الثانية؛ المهم تشغيليًا ألا يتغير سلوك إصدار قائم صامتًا تحت أقدام عملائه.",
            "إهمال عملية أو حقل أو إصدار يعلن بثلاث قنوات معًا: ترويسة `Deprecation` في ردود المهمل تشير لصفحة توثيق، وترويسة `Sunset` بتاريخ إيقاف صريح، وسجل تغييرات مؤرخ وتواصل مباشر مع أكبر المستهلكين بمهلة أشهر للواجهات العامة. راقب حركة المهمل أسبوعيًا وذكّر من لم يرحل، ووفّر بديلًا يعمل ومتكافئًا قبل بدء العد التنازلي لا وعدًا به، واختبر الإيقاف في بيئة تجريبية أو بنافذة إطفاء مؤقتة معلنة (`Brownout`) قبل الإطفاء النهائي إن كان الخطر عاليًا. والجدول التالي يلخص قرارات المراقبة ودورة الحياة التي تحسمها وتوثقها قبل أول عميل إنتاجي يعتمد عليك.",
          ],
          en: [
            "Always prefer compatible evolution: add optional fields and new operations; never remove, rename, change meaning, or tighten validation on previously accepted input within the same version; and teach clients in docs to ignore unknown fields so your additions do not break them. When a break is truly necessary, launch a new version beside the old with a declared coexistence period, publish a migration guide with before/after examples, and measure new adoption and old traffic per major client. Whether versioning is path (/v1/, /v2/) or header is a contract decision documented in Unit 2; operationally what matters is that a live version's behavior never changes silently under its clients' feet.",
            "Deprecating an operation, field, or version announces through three channels together: a Deprecation header on deprecated responses pointing to documentation, a Sunset header with an explicit shutdown date, and a dated changelog plus direct outreach to top consumers with months of notice for public APIs. Monitor deprecated traffic weekly and remind those who have not migrated, provide a working equivalent alternative before starting the countdown—not a promise of one—and test shutdown in staging or an announced temporary brownout before final switch-off if risk is high. The table below summarizes observability and lifecycle decisions to settle and document before the first production client depends on you.",
          ],
        },
        code: {
          language: "http",
          snippet: `# Deprecated operation still works, but announces its end honestly
GET /api/v1/courses/legacy-list HTTP/1.1
Host: api.example.com

HTTP/1.1 200 OK
Content-Type: application/json
Deprecation: @1798761600
Sunset: Wed, 01 Jul 2027 00:00:00 GMT
Link: <https://example.com/docs/deprecations/legacy-list>; rel="deprecation"
X-Request-Id: req_01JPLACEHOLDER

{"data": [{"id": 7, "title": "REST basics"}]}

# Changelog entry (dated, with migration path) published the same day:
# ## 2026-12-26 - Deprecation notice
# GET /v1/courses/legacy-list is deprecated; use GET /v1/courses
# (cursor pagination). Sunset: 2027-07-01. After sunset: 410 Gone.
# Migration guide: /docs/migrations/legacy-list (before/after examples).
# Top consumers contacted directly; traffic reviewed weekly until ~0.

# After sunset, a clear terminal response instead of a mysterious 404:
HTTP/1.1 410 Gone
Content-Type: application/problem+json

{"type": "https://example.com/problems/sunset",
 "title": "This API version has been sunset", "status": 410,
 "code": "API_SUNSET", "detail": "Use GET /api/v1/courses instead."}
# Lifecycle operations attached to every deprecation:
# - Weekly traffic report per deprecated operation and top client,
#   reviewed until traffic is ~0 or sunset date arrives.
# - Reminder at T-3 months and T-1 month to clients still calling,
#   with migration guide and a named contact, not a generic notice.
# - Announced brownout window before final shutdown when risk is
#   high, with instant rollback and status-page notice.
# - After sunset: code path removed only after 410 traffic confirms
#   stragglers have migrated or accepted the break knowingly.`,
          explanation: {
            ar: "إهمال معلن بترويستي `Deprecation` و`Sunset` ورابط توثيق وسجل تغييرات وبديل عامل، وإيقاف نهائي يرد `410` واضحًا لا `404` غامضًا.",
            en: "Deprecation announced via Deprecation and Sunset headers, a documentation link, changelog, and a working alternative, with final shutdown answering a clear 410, not a mysterious 404.",
          },
          expectedOutput: `# Clients see deprecation in responses, docs, and direct outreach
# Deprecated traffic dashboard trends to ~0 before the sunset date
# After sunset: 410 API_SUNSET pointing at the replacement operation`,
        },
        table: {
          title: {
            ar: "قرارات المراقبة ودورة الحياة قبل أول عميل إنتاجي",
            en: "Observability and lifecycle decisions before the first production client",
          },
          headers: {
            ar: ["القرار", "الاختيار السليم", "الخطأ الشائع"],
            en: ["Decision", "Sound choice", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "ربط قصة الطلب",
                "معرف طلب و`traceparent` عبر كل خدمة ورد وخطأ",
                "سجلات منفصلة لكل خدمة بلا مفتاح ربط عند الحادث",
              ],
              cellsEn: [
                "Linking the request story",
                "Request ID and traceparent across every service, response, and error",
                "Separate per-service logs with no join key at incident time",
              ],
            },
            {
              cellsAr: [
                "محتوى السجلات",
                "حقول منظمة ومعرفات مجزّأة وحجب تلقائي للأسرار",
                "أجسام طلب وترويسات تفويض محفوظة في سجلات واسعة القراءة",
              ],
              cellsEn: [
                "Log content",
                "Structured fields, hashed identifiers, automatic secret redaction",
                "Request bodies and authorization headers stored in broadly read logs",
              ],
            },
            {
              cellsAr: [
                "التنبيه",
                "أعراض مستخدم وميزانية خطأ ومالك و`Runbook` لكل تنبيه",
                "تنبيه لكل تذبذب داخلي حتى يتجاهل الفريق كل التنبيهات",
              ],
              cellsEn: [
                "Alerting",
                "User symptoms, error budget, owner, and runbook per alert",
                "Alerting on every internal wobble until the team ignores all alerts",
              ],
            },
            {
              cellsAr: [
                "تطور العقد",
                "متوافق أولًا وإصدار جديد عند كسر حقيقي مع تعايش",
                "تغيير معنى حقل صامتًا في إصدار قائم يكسر عملاء شرعيين",
              ],
              cellsEn: [
                "Contract evolution",
                "Compatible first, new version only for real breaks with coexistence",
                "Silently changing a field's meaning in a live version, breaking legitimate clients",
              ],
            },
            {
              cellsAr: [
                "الإهمال",
                "`Deprecation`/`Sunset` وسجل تغييرات وتواصل وقياس تبنّي",
                "إطفاء مفاجئ أو مهلة أيام لواجهة عامة يعتمد عليها كثيرون",
              ],
              cellsEn: [
                "Deprecation",
                "Deprecation/Sunset, changelog, outreach, adoption measurement",
                "Surprise shutdown or days of notice for a widely depended-on public API",
              ],
            },
            {
              cellsAr: [
                "بعد الإيقاف",
                "`410 Gone` برمز آلي يشير للبديل",
                "`404` غامض يجعل العميل يظن خطأ في عنوانه",
              ],
              cellsEn: [
                "After shutdown",
                "410 Gone with a machine code pointing to the replacement",
                "A mysterious 404 making clients think their URL is wrong",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مهلة إهمال قصيرة كسر مقنّع",
            en: "Warning: a short deprecation window is a disguised break",
          },
          body: {
            ar: "إعلان إيقاف بعد أسبوعين لواجهة يعتمد عليها عملاء خارجيون ليس إهمالًا منظمًا بل كسرًا بإنذار شكلي. قس حركة المهمل وتواصل مع أكبر مستهلكيه وامنح أشهرًا وبديلًا عاملًا ودليل ترحيل قبل أي عد تنازلي.",
            en: "Announcing shutdown in two weeks for an API external clients depend on is not orderly deprecation but a break with formal notice. Measure deprecated traffic, contact top consumers, and grant months, a working alternative, and a migration guide before any countdown.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "أسرار وبيانات شخصية في سجلات ومقاطع تتبع",
          en: "Secrets and personal data in logs and trace spans",
        },
        body: {
          ar: "سجل يحمل رمزًا أو جسم طلب حساسًا ينسخ الخطر إلى نظام أوسع قراءة وأطول حفظًا من قاعدة البيانات. حجب تلقائي في طبقة التسجيل وسمات مقاطع مقيدة ومراجعة عينات دورية ووصول مدقق.",
          en: "A log carrying a token or sensitive request body copies risk into a broader-read, longer-retained system than the database. Automatic logging-layer redaction, restricted span attributes, periodic sample reviews, and audited access.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنبيهات ضجيج بلا مالك ولا إجراء",
          en: "Noise alerts with no owner and no action",
        },
        body: {
          ar: "تنبيه يوقظ الفريق بلا خطوة استجابة يعلمهم تجاهل التنبيهات كلها بما فيها الحقيقي. كل تنبيه عرض مستخدم وعتبة مبررة ومالك و`Runbook`، وما عداه لوحة مراقبة.",
          en: "An alert waking the team with no response step teaches them to ignore all alerts, including real ones. Every alert needs a user symptom, justified threshold, owner, and runbook; the rest is a dashboard.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "كسر صامت داخل إصدار قائم",
          en: "A silent break inside a live version",
        },
        body: {
          ar: "حذف حقل أو تغيير معناه أو تشديد تحقق دون إصدار جديد وإهمال معلن يكسر عملاء لم يغيروا شيئًا. تطور متوافق أولًا، وعند الكسر الحقيقي إصدار وتعايش وجدول إهمال محترم.",
          en: "Removing a field, changing its meaning, or tightening validation without a new version and declared deprecation breaks clients who changed nothing. Compatible evolution first; for real breaks, a version, coexistence, and a respectful deprecation schedule.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حزمة مراقبة دنيا لواجهة إنتاجية",
          en: "A minimum observability bundle for a production API",
        },
        prompt: {
          ar: "صمّم حزمة مراقبة دنيا: معرف طلب وسياق تتبع، وحقول سجل منظم وسياسة حجب، ولوحة `RED` لكل عملية حيوية، وثلاثة `SLOs` وتنبيهين قابلين للتنفيذ بمالك و`Runbook`. برّر كل عنصر بحادث يكشفه أبكر.",
          en: "Design a minimum observability bundle: request ID and trace context, structured log fields and redaction policy, a RED dashboard per vital operation, three SLOs, and two actionable alerts with owner and runbook. Justify each element by an incident it reveals earlier.",
        },
        requirements: {
          ar: [
            "معرف يربط رد العميل وسجلات الخدمات ومقاطع التتبع ببحث واحد.",
            "حقول سجل ثابتة وحجب تلقائي يمنع أسرارًا وبيانات شخصية.",
            "`SLOs` قابلة للقياس وتنبيهات أعراض مستخدم لا ضجيج داخلي.",
          ],
          en: [
            "An ID linking client response, service logs, and trace spans in one search.",
            "Fixed log fields and automatic redaction barring secrets and personal data.",
            "Measurable SLOs and user-symptom alerts, not internal noise.",
          ],
        },
        hint: {
          ar: "ابدأ من بلاغ عميل غامض «الشراء فشل أمس» واسأل ما الذي تحتاجه لتحويله إلى قصة كاملة في دقائق.",
          en: "Start from a vague client report, 'checkout failed yesterday', and ask what turns it into a full story in minutes.",
        },
        solution: {
          language: "text",
          code: `Minimum observability bundle
Identity: X-Request-Id on every response + error body; W3C traceparent
  propagated to services/queues/webhooks; sampled traces (all errors
  and slow, 5% success). Support asks for request_id first.
Logs: one JSON line per request {ts, level, service, version, route
  template, method, status, duration_ms, request_id, trace_id,
  client_id_hash, error_code}. Redaction denylist enforced in the
  logging layer: authorization, token, password, api_key, body.
  Retention 30d hot, access restricted + audited, monthly leak sample.
Metrics: RED per vital route (rate, error %, p50/p95/p99 duration),
  plus 429 rate, 304 rate, webhook dead-letter depth.
SLOs (30d): availability 99.9%; p95 < 300ms on read routes;
  webhook delivery success 99% within 1h. Error budget reviewed weekly.
Alerts (owner + runbook each):
  1. 5xx burn rate 2x budget for 1h -> page on-call, runbook: check
     deploys, upstream spans by trace_id, rollback criteria.
  2. Dead-letter depth > 0 for 15m -> ticket + owner alert, runbook:
     inspect delivery log, contact endpoint owner, replay path.
Everything else is a dashboard, not a page.
Post-incident loop attached to the bundle:
- Every incident review names the earliest signal that would have
  warned sooner; it becomes a metric, alert, or log field within
  the same sprint, with an owner.
- Monthly: alert audit deletes or demotes any alert with no action
  taken in 90 days; SLO review decides feature-vs-reliability
  priority from remaining error budget, not from optimism.
- Client-facing status page mirrors SLO state in plain language;
  support macros ask for request_id before any other detail.`,
          explanation: {
            ar: "حزمة دنيا تربط قصة الطلب وتمنع تسرب السجلات وتنذر بأعراض مستخدم قابلة للتنفيذ، وكل عنصر مبرر بحادث يكشفه أبكر.",
            en: "A minimum bundle linking the request story, barring log leaks, and alerting on actionable user symptoms, each element justified by an incident it reveals earlier.",
          },
        },
      },
      {
        title: {
          ar: "خطة إهمال عملية قديمة بجدول محترم",
          en: "A deprecation plan for a legacy operation on a respectful schedule",
        },
        prompt: {
          ar: "ضع خطة إهمال عملية قائمة يستخدمها عملاء خارجيون: بديل عامل ودليل ترحيل، وترويسات `Deprecation`/`Sunset`، وسجل تغييرات وتواصل، وقياس حركة وتذكير، واختبار إطفاء، ورد ما بعد الإيقاف. حدد مددًا مبررة بحجم الاعتماد.",
          en: "Plan deprecating a live operation used by external clients: working alternative and migration guide, Deprecation/Sunset headers, changelog and outreach, traffic measurement and reminders, shutdown testing, and the post-shutdown response. Set durations justified by dependence scale.",
        },
        requirements: {
          ar: [
            "بديل متكافئ يعمل ودليل ترحيل قبل بدء العد التنازلي.",
            "إعلان بثلاث قنوات ومهلة أشهر وقياس حركة أسبوعي لكل عميل كبير.",
            "اختبار إطفاء ورد `410` واضح يشير للبديل بعد الإيقاف.",
          ],
          en: [
            "An equivalent working alternative and migration guide before the countdown starts.",
            "Three-channel announcement, months of notice, weekly traffic measurement per major client.",
            "Shutdown testing and a clear 410 pointing to the replacement after switch-off.",
          ],
        },
        hint: {
          ar: "قائمة أكبر مستهلكي المهمل وحركة كل منهم هي خطة التواصل الحقيقية؛ الإعلان العام وحده لا يصل من يعتمد عليك فعلًا.",
          en: "The list of top deprecated-operation consumers and each one's traffic is the real communication plan; a public announcement alone never reaches those truly depending on you.",
        },
        solution: {
          language: "text",
          code: `Deprecation plan: GET /v1/courses/legacy-list -> GET /v1/courses
T-6 months: replacement at parity + migration guide (before/after,
  cursor pagination examples) published; contract marks legacy
  deprecated: true with sunset date.
T-6 months: announce three channels same week:
  - Deprecation + Sunset headers + Link rel=deprecation on responses
  - dated changelog entry with alternative and deadline
  - direct email to top 20 consumers by traffic, named contact
T-6..T-1: weekly dashboard of legacy traffic per client; reminder
  at T-3 and T-1 to anyone still calling; office hours for migration.
T-2 weeks: announced 1-hour brownout (410) in a low-traffic window
  with instant rollback, to surface forgotten integrations safely.
T-0 (2027-07-01): sunset. Legacy returns 410 API_SUNSET with
  replacement pointer; monitoring for stragglers + support macro.
T+1 month: remove code path after traffic confirmed zero; archive
  migration guide; postmortem on adoption curve vs plan.`,
          explanation: {
            ar: "خطة ببديل سابق للعد التنازلي وإعلان ثلاثي القنوات وقياس تبنّي واختبار إطفاء آمن وإيقاف واضح الرد.",
            en: "A plan with the alternative preceding the countdown, three-channel announcement, adoption measurement, safe shutdown testing, and a clear terminal response.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معرف طلب وسياق تتبع عبر كل خدمة ورد وخطأ يحولان حادثًا غامضًا إلى قصة قابلة للبحث بمعرف واحد.",
      "سجلات منظمة بحقول ثابتة وحجب تلقائي للأسرار؛ السجل نسخة ثانية من بياناتك فعامله بحساسية قاعدة البيانات.",
      "مقاييس `RED` و`SLOs` وميزانية خطأ وتنبيهات أعراض مستخدم بمالك و`Runbook` تنذر قبل شكوى العميل.",
      "تطور متوافق أولًا وإصدار جديد عند كسر حقيقي فقط، ولا تغيير صامت داخل إصدار قائم أبدًا.",
      "إهمال منظم ببديل عامل وترويستي `Deprecation`/`Sunset` وسجل تغييرات وتواصل وقياس تبنّي ومهلة أشهر ورد `410` واضح.",
    ],
    takeawaysEn: [
      "A request ID and trace context across every service, response, and error turn a vague incident into a one-ID searchable story.",
      "Structured logs with fixed fields and automatic secret redaction; a log is a second copy of your data, so treat it with database sensitivity.",
      "RED metrics, SLOs, an error budget, and user-symptom alerts with owner and runbook warn before customer complaints.",
      "Compatible evolution first, a new version only for real breaks, and never a silent change inside a live version.",
      "Orderly deprecation: working alternative, Deprecation/Sunset headers, changelog, outreach, adoption measurement, months of notice, and a clear 410.",
    ],
    glossary: [
      {
        term: "Request ID",
        definition: {
          ar: "معرف فريد لكل طلب يعاد للعميل ويكتب في كل سجل وينقل للخدمات التالية فيربط قصة الطلب كاملة ببحث واحد.",
          en: "A unique per-request identifier returned to the client, written in every log, and propagated downstream, linking the full request story in one search.",
        },
      },
      {
        term: "Distributed Tracing",
        definition: {
          ar: "ربط مقاطع عمل طلب عبر خدمات متعددة بسياق `traceparent` في شجرة زمنية تظهر أين قضى الطلب وقته.",
          en: "Linking a request's work spans across services via traceparent context into a timeline showing where the request spent its time.",
        },
      },
      {
        term: "SLO",
        definition: {
          ar: "هدف مستوى خدمة قابل للقياس كتوفر 99.9% أو زمن استجابة مئوي، مع ميزانية خطأ تقرر أولوية الموثوقية.",
          en: "A measurable service-level objective such as 99.9% availability or percentile latency, with an error budget deciding reliability priority.",
        },
      },
      {
        term: "Sunset Header",
        definition: {
          ar: "ترويسة `RFC 8594` تعلن تاريخ إيقاف عملية أو إصدار مهمل صراحة حتى يجدول العملاء ترحيلهم قبل الموعد.",
          en: "An RFC 8594 header explicitly declaring a deprecated operation's or version's shutdown date so clients schedule migration beforehand.",
        },
      },
      {
        term: "Error Budget",
        definition: {
          ar: "هامش فشل مسموح ضمن `SLO`؛ حين ينفد تتقدم أعمال الموثوقية على الميزات بقرار متفق عليه سلفًا.",
          en: "The allowed failure margin within an SLO; when exhausted, reliability work outranks features by pre-agreed decision.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// request-id-structured-log-demo.js - run: node <file>
// Simulates request-id propagation, structured logging with redaction,
// and RED-style metric aggregation per route template.
const crypto = require("node:crypto");

const REDACTED = new Set(["authorization", "token", "password", "api_key"]);
function redact(fields) {
  const out = {};
  for (const [k, v] of Object.entries(fields)) {
    out[k] = REDACTED.has(k.toLowerCase()) ? "[REDACTED]" : v;
  }
  return out;
}

const logs = [];
const metrics = new Map(); // route -> { count, errors, durations[] }

function handleRequest(route, status, durationMs, extra = {}) {
  const requestId = "req_" + crypto.randomUUID().slice(0, 8);
  const entry = redact({
    ts: new Date().toISOString(),
    level: status >= 500 ? "error" : "info",
    service: "api",
    request_id: requestId,
    route, // template like "POST /api/v1/orders", never raw ids
    status,
    duration_ms: durationMs,
    ...extra,
  });
  logs.push(entry);
  const m = metrics.get(route) || { count: 0, errors: 0, durations: [] };
  m.count += 1;
  if (status >= 500) m.errors += 1;
  m.durations.push(durationMs);
  metrics.set(route, m);
  return { status, headers: { "X-Request-Id": requestId } };
}

// A developer mistakenly passes a token: redaction must catch it.
handleRequest("GET /api/v1/courses", 200, 42);
handleRequest("POST /api/v1/orders", 201, 180, { token: "PLACEHOLDER" });
const failed = handleRequest("POST /api/v1/orders", 502, 3012, {
  error_code: "UPSTREAM_UNAVAILABLE",
});

console.log("failed response header:", JSON.stringify(failed.headers));
for (const line of logs) console.log(JSON.stringify(line));

for (const [route, m] of metrics) {
  const sorted = [...m.durations].sort((a, b) => a - b);
  const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
  console.log(route, "count=" + m.count, "errors=" + m.errors, "p95_ms=" + p95);
}


// --- SLO error-budget burn: alert on user pain, not noise ---
function sloReport(totalRequests, failedRequests, targetAvailability) {
  const availability = 1 - failedRequests / totalRequests;
  const allowedFailures = totalRequests * (1 - targetAvailability);
  const budgetUsedPct = Math.round((failedRequests / allowedFailures) * 100);
  return {
    availability: availability.toFixed(4),
    error_budget_used_pct: budgetUsedPct,
    action: budgetUsedPct >= 100
      ? "budget exhausted: reliability before features"
      : budgetUsedPct >= 50
        ? "watch: review top error routes this week"
        : "healthy",
  };
}
console.log("SLO:", JSON.stringify(sloReport(100000, 40, 0.999)));
console.log("SLO:", JSON.stringify(sloReport(100000, 160, 0.999)));

// --- Deprecation headers: clients can detect and schedule migration ---
function deprecationStatus(headers, todayIso) {
  if (!headers.Sunset) return "not deprecated";
  const daysLeft = Math.round(
    (Date.parse(headers.Sunset) - Date.parse(todayIso)) / 86400000);
  return "deprecated, sunset in " + daysLeft + " days; see " +
    (headers.Link || "changelog");
}
console.log(deprecationStatus(
  { Sunset: "2027-07-01T00:00:00Z", Link: "/docs/deprecations" },
  "2026-12-26T00:00:00Z"));

// Output (ids/timestamps vary):
// failed response header: {"X-Request-Id":"req_..."}
// {...,"route":"GET /api/v1/courses","status":200,...}
// {...,"token":"[REDACTED]",...}   <- secret never reaches the log
// {...,"status":502,"error_code":"UPSTREAM_UNAVAILABLE"}
// GET /api/v1/courses count=1 errors=0 p95_ms=42
// POST /api/v1/orders count=2 errors=1 p95_ms=3012`,
    quiz: [
      {
        questionAr:
          "يبلّغ عميل أن شراءه فشل «أمس مساءً» ولا معرف لديه، وسجلات كل خدمة منفصلة بلا مفتاح ربط. ما الإصلاح البنيوي؟",
        questionEn:
          "A client reports checkout failed 'yesterday evening' with no identifier, and each service's logs are separate with no join key. What is the structural fix?",
        optionsAr: [
          "طلب لقطات شاشة أدق من كل عميل يبلّغ عن خطأ",
          "معرف طلب يعاد في كل رد وخطأ ويكتب في كل سجل وينقل بسياق تتبع للخدمات التالية، فيفتح بلاغ واحد القصة كاملة ببحث واحد",
          "دمج كل الخدمات في عملية واحدة حتى تتحد السجلات",
          "حفظ أجسام الطلب كاملة في السجلات للبحث بالمحتوى",
        ],
        optionsEn: [
          "Ask every reporting client for more precise screenshots",
          "A request ID returned on every response and error, written in every log, propagated with trace context downstream, so one report opens the full story in one search",
          "Merge all services into one process so logs unify",
          "Store full request bodies in logs for content searching",
        ],
        answer: 1,
        explanationAr:
          "الربط بمعرف وسياق تتبع هو الحل القياسي؛ لقطات الشاشة لا تربط خدمات، والدمج يلغي معمارية لأجل سجل، وحفظ الأجسام يسرّب بيانات حساسة.",
        explanationEn:
          "Joining by ID and trace context is the standard fix; screenshots do not link services, merging abolishes architecture for a log, and storing bodies leaks sensitive data.",
      },
      {
        questionAr:
          "وجدت مراجعة أن سجلات الإنتاج تحمل ترويسات `Authorization` كاملة منذ أشهر. ما الاستجابة الصحيحة؟",
        questionEn:
          "A review finds production logs have carried full Authorization headers for months. What is the correct response?",
        optionsAr: [
          "حادث أمني: أوقف التسرب بحجب تلقائي في طبقة التسجيل، وقيّد وصول السجلات ودققه، ودوّر الرموز/الأسرار المكشوفة بحسب تقييم، وطهّر أو قصّر حفظ النسخ الملوثة وفق سياسة ومسؤولية",
          "لا خطر لأن السجلات داخلية ولا يقرأها إلا الفريق",
          "حذف سطر التسجيل فقط ومتابعة العمل كالمعتاد",
          "تشفير السجلات الجديدة يكفي ويغني عن معالجة القديمة",
        ],
        optionsEn: [
          "A security incident: stop the leak with logging-layer automatic redaction, restrict and audit log access, rotate exposed tokens/secrets per assessment, and purge or shorten retention of contaminated copies per policy and responsibility",
          "No risk because logs are internal and only the team reads them",
          "Delete the logging line only and carry on as usual",
          "Encrypting new logs suffices and replaces handling the old ones",
        ],
        answer: 0,
        explanationAr:
          "رموز محفوظة منسوخة واسعة القراءة تسرب فعلي لا ملاحظة شكلية. إصلاح المصدر وحده يترك نسخًا ملوثة واعتماديات مكشوفة بلا معالجة.",
        explanationEn:
          "Stored, copied, broadly read tokens are an actual leak, not a formality. Fixing the source alone leaves contaminated copies and exposed credentials unhandled.",
      },
      {
        questionAr:
          "فريق يريد حذف حقل من رد `v1` وتغيير معنى آخر «لأنه أنظف» دون إصدار جديد أو إعلان. ما التقييم؟",
        questionEn:
          "A team wants to remove a field from the v1 response and change another's meaning 'because it is cleaner', with no new version or announcement. What is the assessment?",
        optionsAr: [
          "تحسين مشروع ما دامت الاختبارات الداخلية خضراء",
          "يكفي ذكر التغيير في رسالة التزام الشيفرة (`Commit`)",
          "كسر صامت داخل إصدار قائم يخون عقد العملاء؛ تطور متوافق أولًا، وعند ضرورة الكسر إصدار جديد وتعايش وإهمال معلن بمهلة محترمة",
          "العملاء يجب أن يتحملوا أي تغيير ما دامت الواجهة مجانية",
        ],
        optionsEn: [
          "A legitimate improvement while internal tests are green",
          "Mentioning the change in a commit message suffices",
          "A silent break inside a live version betraying the client contract; compatible evolution first, and when a break is necessary, a new version, coexistence, and declared deprecation with respectful notice",
          "Clients must tolerate any change while the API is free",
        ],
        answer: 2,
        explanationAr:
          "اختباراتك لا تمثل عملاءك، ورسالة التزام لا تصلهم. نظافة التصميم لا تبرر كسر اعتماد قائم بلا إصدار وجدول ترحيل.",
        explanationEn:
          "Your tests do not represent your clients, and a commit message never reaches them. Design cleanliness does not justify breaking live dependence without a version and migration schedule.",
      },
      {
        questionAr:
          "تنبيهات الفريق توقظه أسبوعيًا لتذبذبات داخلية بلا إجراء، فبدأ يتجاهلها، ثم فات حادث أخطاء حقيقي. ما إعادة التصميم؟",
        questionEn:
          "Team alerts wake them weekly for internal wobbles with no action, so they began ignoring them, then missed a real error incident. What is the redesign?",
        optionsAr: [
          "مزيد من التنبيهات بعتبات أشد حساسية حتى لا يفوت شيء",
          "إلغاء التنبيهات كلها والاعتماد على شكاوى العملاء",
          "تنبيه واحد يومي ملخص يخفي توقيت الحوادث الحقيقية",
          "تنبيهات قليلة على أعراض مستخدم وميزانية خطأ، لكل منها مالك و`Runbook` وإجراء واضح، وما عداها لوحات مراقبة لا إيقاظ",
        ],
        optionsEn: [
          "More alerts with more sensitive thresholds so nothing is missed",
          "Abolish all alerts and rely on customer complaints",
          "One daily summary alert hiding real incident timing",
          "Few alerts on user symptoms and error budget, each with owner, runbook, and clear action; everything else is dashboards, not paging",
        ],
        answer: 3,
        explanationAr:
          "إرهاق التنبيه عطل تصميم: إشارة بلا إجراء تعلّم التجاهل. حساسية أعلى تزيد الضجيج، والإلغاء يعمّي، والملخص اليومي يؤخر الاستجابة.",
        explanationEn:
          "Alert fatigue is a design failure: signal without action teaches ignoring. Higher sensitivity adds noise, abolition blinds, and a daily summary delays response.",
      },
    ],
  },
  {
    slug: "api-security-owasp-hardening",
    titleAr: "تصليب أمن الواجهة: مخاطر `OWASP API Security Top 10` عمليًا",
    titleEn: "API security hardening: OWASP API Security Top 10 in practice",
    summaryAr:
      "تحويل قائمة `OWASP API Security Top 10` من ملصق إلى اختبارات وضوابط عملية: كسر تفويض مستوى الكائن (`BOLA`/IDOR) وتفويض مستوى الوظيفة، وكسر المصادقة، والتعرض المفرط للبيانات، والإسناد الجماعي، وتزوير طلبات الخادم (`SSRF`)، والحقن (`Injection`)، وإدارة جرد غير سليمة وواجهات ظل (`Shadow APIs`)، مع تحقق مدخلات صارم وأقل صلاحية ودفاع متطبق واختبارات سلبية منهجية لكل خطر، وترتيب أولويات بحسب أثر واجهة تعليمية تحمل حسابات وتقدمًا ودفعًا.",
    summaryEn:
      "Turning the OWASP API Security Top 10 from a poster into practical tests and controls: broken object-level authorization (BOLA/IDOR) and function-level authorization, broken authentication, excessive data exposure, mass assignment, server-side request forgery (SSRF), injection, improper inventory management and shadow APIs, with strict input validation, least privilege, defense in depth, and systematic negative tests per risk, prioritized by impact for a learning API carrying accounts, progress, and payment.",
    duration: "65 دقيقة",
    source: "https://owasp.org/API-Security/",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية من دورة `REST/OpenAPI` ودروس هذه الوحدة، خصوصًا المصادقة والنطاقات وتحديد المعدل ومخططات الإدخال والإخراج.",
      "إتمام دورة باك إند (`Node.js` أو `Django`)؛ هذه الدورة تخصص يليهما في المسار الموجّه، وتفترض فهم الاستعلامات والصلاحيات في الخادم.",
      "معرفة أن المصادقة تثبت الهوية والتفويض يقرر المسموح، وأن كل طلب وارد غير موثوق حتى يثبت العكس في الخادم.",
    ],
    prerequisitesEn: [
      "Units 1–2 of this REST/OpenAPI course and this unit's lessons, especially authentication, scopes, rate limiting, and input/output schemas.",
      "A backend course (Node.js or Django); this course is a specialization following them in the guided path and assumes server queries and permissions fluency.",
      "Knowing authentication proves identity while authorization decides permission, and every incoming request is untrusted until the server proves otherwise.",
    ],
    objectivesAr: [
      "منع `BOLA` بفحص ملكية أو صلاحية كل كائن في كل طلب واختباره بمستخدمين ومعرفات متبادلة.",
      "منع كسر تفويض الوظيفة والمصادقة بصلاحيات خادمية ونطاقات وحدود محاولات وإدارة رموز سليمة.",
      "منع التعرض المفرط والإسناد الجماعي بمخططات إخراج قوائم سماح وإدخال ضيق مقيّد.",
      "صد `SSRF` والحقن بتحقق مدخلات وقوائم سماح واستعلامات معلمية وشبكة مقيدة للطلبات الصادرة.",
      "بناء جرد واجهات حيّ يكشف واجهات الظل والإصدارات القديمة ويربط كل عملية بمالك وضوابط واختبارات.",
    ],
    objectivesEn: [
      "Prevent BOLA by checking ownership or permission for every object on every request, testing with swapped user identifiers.",
      "Prevent broken function authorization and authentication with server-side permissions, scopes, attempt limits, and sound token management.",
      "Prevent excessive data exposure and mass assignment with allowlist output schemas and narrow constrained input.",
      "Block SSRF and injection with input validation, allowlists, parameterized queries, and restricted outbound networking.",
      "Build a living API inventory exposing shadow APIs and old versions, tying every operation to an owner, controls, and tests.",
    ],
    explanationAr: [
      "أخطر ثغرات الواجهات ليست غريبة بل منطقية: مستخدم مسجل يغيّر معرفًا في العنوان فيقرأ بيانات غيره. قائمة `OWASP API Security Top 10` ترتب هذه المخاطر من خبرة حوادث حقيقية، وقيمتها ليست حفظ أسمائها بل تحويل كل خطر إلى ضابط في الشيفرة واختبار سلبي يثبت عمله. في واجهة تعليمية تحمل حسابات وتقدم متعلمين وشهادات ودفعًا، الأولوية العملية: كسر تفويض مستوى الكائن (`BOLA`) أولًا لأنه الأشيع والأسهل استغلالًا، ثم كسر المصادقة وتفويض الوظيفة، ثم التعرض المفرط والإسناد الجماعي، ثم `SSRF` والحقن وإدارة الجرد. وكل دروس الوحدة السابقة تصب هنا: مصادقة ونطاقات وحدود وتخزين حذر وعدم تكرار ومراقبة هي طبقات الدفاع المتطبق نفسه.",
      "`BOLA` يعني أن الخادم تحقق من هوية الطالب لكنه لم يتحقق أن هذا الكائن بعينه له أو ضمن صلاحيته، فيكفي تبديل `id` في `GET /orders/{id}` أو `GET /me/progress` بمعرف آخر. الضابط فحص ملكية أو صلاحية في طبقة الخدمة لكل كائن وكل عملية — قراءة وكتابة وحذفًا وعمليات فرعية — لا في الواجهة الأمامية ولا مرة عند تسجيل الدخول، مع رد موحد `404` أو `403` موثق لا يكشف وجود كائنات الغير عند الحساسية. ويقابله كسر تفويض مستوى الوظيفة: مستخدم عادي يستدعي عملية إدارية (`DELETE /admin/users/{id}`) لأن الخادم أخفاها من الواجهة فقط. الإخفاء ليس تفويضًا؛ كل عملية تعلن صلاحيتها أو نطاقها ويتحقق الخادم منها في كل طلب، واختباراتك تستدعي كل عملية حساسة بكل دور متوقع الرفض.",
      "التعرض المفرط للبيانات وإسنادها الجماعي وجهان لمخططات مهملة: إخراج يعيد كائن قاعدة البيانات كاملًا فيتسرب بريد وملاحظات داخلية وتجزئات، وإدخال يقبل أي حقل مرسل فيحفظ `is_admin=true` أو `price=0` أو مالكًا آخر. الضابط مخططا إدخال وإخراج منفصلان قوائم سماح كما تعلمت في الوحدات السابقة، مع تحقق أنواع وحدود وأطوال وقيم تعداد ورفض حقول غير معروفة أو تجاهلها بوعي موثق. وكسر المصادقة يكمل الصورة: رموز طويلة العمر لا تلغى، واسترداد كلمة مرور ضعيف، وغياب حدود محاولات على الدخول والرموز، وقبول خوارزميات أو جمهور خاطئ في `JWT` — وكلها عالجها درس المصادقة وتحديد المعدل وتختبر هنا كسيناريوهات هجوم لا كقائمة نظرية.",
      "`SSRF` يخدع خادمك ليطلب عناوين داخلية نيابة عن مهاجم — رابط صورة أو خطاف أو استيراد من عنوان يمرره العميل فيصل خادمك إلى خدمة بيانات وصفية سحابية أو إدارة داخلية. الضابط قائمة سماح بالمضيفين والمنافذ والمخططات، وحل أسماء وفحص عناوين خاصة قبل الطلب وبعد كل إعادة توجيه، ومهلة وحجم رد مقيدان، وشبكة صادرة مقيدة بلا وصول لخدمات داخلية. والحقن (`Injection`) يمرر مدخلًا غير معقم إلى استعلام أو أمر أو قالب؛ ضابطه استعلامات معلمية (`Parameterized`) وأدوات إطار آمنة وتحقق قائمة سماح لقيم ترتيب وتصفية، لا تجميع نصوص بمدخلات عميل أبدًا. وأخيرًا إدارة الجرد: واجهات ظل (`Shadow APIs`) وإصدارات قديمة وبيئات تجريبية مكشوفة بلا ضوابط هي أبواب نسيتها الخريطة؛ جرد حيّ من العقد والبوابة والسجلات يربط كل عملية بمالك وضوابط واختبار، ومراجعة دورية تحذف ما لا مالك له.",
    ],
    explanationEn: [
      "The gravest API flaws are not exotic but logical: a logged-in user changes an identifier in the URL and reads someone else's data. The OWASP API Security Top 10 ranks these risks from real incident experience, and its value is not memorizing names but turning each risk into a code control and a negative test proving it works. In a learning API carrying accounts, learner progress, certificates, and payment, practical priority runs: broken object-level authorization (BOLA) first as commonest and easiest to exploit, then broken authentication and function-level authorization, then excessive data exposure and mass assignment, then SSRF, injection, and inventory management. Every earlier lesson in this unit flows here: authentication, scopes, limits, careful caching, idempotency, and observability are the defense-in-depth layers themselves.",
      "BOLA means the server verified the requester's identity but not that this specific object is theirs or within their permission, so swapping an id in GET /orders/{id} or a progress URL suffices. The control is an ownership or permission check in the service layer for every object and operation—read, write, delete, and sub-operations—not in the frontend and not once at login, with a documented uniform 404 or 403 not revealing others' objects where sensitive. Its sibling is broken function-level authorization: an ordinary user calls an admin operation (DELETE /admin/users/{id}) because the server only hid it from the UI. Hiding is not authorization; every operation declares its permission or scope and the server enforces it per request, and your tests call every sensitive operation with every role expected to be refused.",
      "Excessive data exposure and mass assignment are two faces of neglected schemas: output returning the full database object, leaking email, internal notes, and hashes; input accepting any sent field, saving is_admin=true, price=0, or another owner. The control is separate allowlist input/output schemas as learned in earlier units, with type, bound, length, and enum validation and conscious documented rejection or ignoring of unknown fields. Broken authentication completes the picture: long-lived unrevocable tokens, weak password recovery, missing attempt limits on login and codes, accepting wrong JWT algorithms or audiences—all handled in the authentication and rate-limiting lessons and tested here as attack scenarios, not theory lists.",
      "SSRF tricks your server into requesting internal addresses for an attacker—a client-supplied image URL, webhook, or import address making your server reach a cloud metadata service or internal admin. Controls: allowlists of hosts, ports, and schemes; name resolution and private-address checks before the request and after every redirect; bounded timeout and response size; and restricted outbound networking with no internal-service reach. Injection passes unsanitized input into a query, command, or template; its control is parameterized queries, safe framework tools, and allowlist validation for sort/filter values—never string-building with client input. Finally inventory management: shadow APIs, old versions, and exposed staging environments without controls are doors the map forgot; a living inventory from contract, gateway, and logs ties every operation to owner, controls, and test, with periodic review deleting ownerless surfaces.",
    ],
    sections: [
      {
        title: {
          ar: "`BOLA` وتفويض الوظيفة: فحص كل كائن وكل عملية في الخادم",
          en: "BOLA and function authorization: checking every object and operation server-side",
        },
        paragraphs: {
          ar: [
            "اكتب قاعدة لا استثناء لها: لا كائن يُقرأ أو يعدّل أو يحذف بمعرفه وحده؛ الاستعلام نفسه مقيد بالمالك أو الصلاحية (`WHERE id = ? AND owner_id = current_user`) أو فحص صريح بعد الجلب في طبقة الخدمة يغطي العمليات الفرعية والروابط المتداخلة (`/courses/{id}/lessons/{lesson_id}` يفحص انتماء الدرس للدورة وصلاحية الطالب معًا). المعرفات غير القابلة للتخمين (`UUID`) تقلل الاكتشاف ولا تغني عن التفويض؛ مهاجم يحصل على معرف مسرّب واحد يجب أن يصطدم بفحص الملكية لا بنجاح فوري. ووحّد رد الغير: `404` يخفي الوجود للكائنات الحساسة أو `403` موثق حيث الوجود معلوم، واختبر الحالتين بثبات حتى لا تتسرب معلومة من اختلاف الردود أو أزمنتها.",
            "للوظائف، جدول صلاحيات معلن لكل عملية في العقد والشيفرة: الدور أو النطاق اللازم، وافتراض رفض (`Default Deny`) لما لا إعلان له، وفحص خادمي في وسيط أو طبقة خدمة لا يمكن تجاوزه باستدعاء مباشر. واختبر منهجيًا بمصفوفة أدوار وعمليات: كل عملية حساسة بزائر ومستخدم عادي ومدير ونطاق ناقص، وكل كائن بمالكه وغير مالكه ومدير. هذه الاختبارات السلبية أثمن من اختبارات نجاح كثيرة لأنها تثبت أن الأبواب مغلقة فعلًا لا أن الطريق السعيد يعمل فقط.",
          ],
          en: [
            "Write a rule with no exceptions: no object is read, modified, or deleted by its identifier alone; the query itself is scoped by owner or permission (WHERE id = ? AND owner_id = current_user) or an explicit post-fetch check in the service layer covers sub-operations and nested paths (/courses/{id}/lessons/{lesson_id} checks lesson-belongs-to-course and requester permission together). Unguessable UUIDs reduce discovery but never replace authorization; an attacker obtaining one leaked identifier must hit the ownership check, not instant success. Unify the non-owner response: 404 hiding existence for sensitive objects or documented 403 where existence is known, testing both consistently so no information leaks via response or timing differences.",
            "For functions, a declared permission table per operation in contract and code: required role or scope, default deny for anything undeclared, and server-side enforcement in middleware or service layer unbypassable by direct call. Test systematically with a role-by-operation matrix: every sensitive operation as guest, ordinary user, admin, and missing-scope token; every object as owner, non-owner, and admin. These negative tests are worth more than many success tests because they prove doors are actually closed, not only that the happy path works.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// BOLA defense: every object access is owner-scoped in the query itself,
// and every operation declares its required scope (default deny).
const orders = [
  { id: "ord_1", ownerId: "user-a", total_cents: 4900 },
  { id: "ord_2", ownerId: "user-b", total_cents: 9900 },
];

function getOrder(currentUser, orderId) {
  // Scoped lookup: a non-owner simply finds nothing (uniform 404).
  const order = orders.find(
    (o) => o.id === orderId && o.ownerId === currentUser.id,
  );
  if (!order) return { status: 404, code: "NOT_FOUND" };
  return { status: 200, body: { id: order.id, total_cents: order.total_cents } };
}

const OPERATION_SCOPES = {
  "GET /orders/{id}": "orders:read",
  "DELETE /admin/users/{id}": "admin:users",
  "POST /certificates/issue": "certs:issue",
};

function authorizeOperation(operation, tokenScopes) {
  const required = OPERATION_SCOPES[operation];
  if (!required) return { status: 403, code: "FORBIDDEN" }; // default deny
  if (!tokenScopes.includes(required)) {
    return { status: 403, code: "INSUFFICIENT_SCOPE", required };
  }
  return { status: 200 };
}

console.log(getOrder({ id: "user-a" }, "ord_1")); // owner: 200
console.log(getOrder({ id: "user-a" }, "ord_2")); // BOLA attempt: 404
console.log(authorizeOperation("DELETE /admin/users/{id}", ["orders:read"]));
console.log(authorizeOperation("GET /unknown", ["admin:users"])); // deny`,
          explanation: {
            ar: "استعلام مقيد بالمالك يرد `404` موحدًا لغير المالك، وجدول نطاقات لكل عملية برفض افتراضي لما لا إعلان له.",
            en: "An owner-scoped query answering uniform 404 to non-owners, and a per-operation scope table with default deny for anything undeclared.",
          },
          expectedOutput: `# Owner reads own order            -> 200
# Swapped identifier (BOLA)        -> 404, existence not revealed
# User token on admin operation    -> 403 INSUFFICIENT_SCOPE
# Undeclared operation             -> 403 FORBIDDEN (default deny)`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: معرف غير قابل للتخمين ليس تفويضًا",
            en: "Security: an unguessable identifier is not authorization",
          },
          body: {
            ar: "`UUID` يصعّب التعداد لكنه يتسرب في روابط وسجلات ورسائل، ومن يملكه يمر إن لم تفحص الملكية. عامل كل معرف كمعلومة عامة محتملة، واجعل فحص الصلاحية في الخادم هو الباب الوحيد.",
            en: "A UUID hinders enumeration but leaks in links, logs, and messages, and whoever holds it passes without an ownership check. Treat every identifier as potentially public, making the server permission check the only door.",
          },
        },
      },
      {
        title: {
          ar: "بيانات لا تتسرب ومدخلات لا تُسند جماعيًا ومصادقة لا تُكسر بسهولة",
          en: "Data that does not leak, input never mass-assigned, authentication not easily broken",
        },
        paragraphs: {
          ar: [
            "راجع كل مخطط إخراج كقائمة سماح منشورة: هل يحتاج العميل هذا الحقل فعلًا؟ بريد مستخدم آخر وملاحظات مراجعة داخلية وحقول تكلفة وحالة احتيال لا تخرج لمجرد وجودها في النموذج، وقوائم المستخدمين خصوصًا لا تعيد إلا أدنى ما تعرضه الواجهة. وبالمقابل مخطط إدخال ضيق يرفض أو يتجاهل بوعي حقولًا كـ`is_admin` و`owner_id` و`price_cents` حيث يحسبها الخادم، مع حدود أنواع وأطوال وقيم تعداد وحجم جسم وعدد عناصر قوائم حتى لا تتحول المدخلات إلى استنزاف موارد. ووثّق في العقد الحقول المقبولة والمعادة بدقة؛ غموض العقد يخفي تسربًا وإسنادًا معًا.",
            "كسر المصادقة يختبر كسيناريوهات: تجريب كلمات مرور بلا حد محاولات، ورمز تحقق قصير بلا انتهاء أو حد، واسترداد حساب يسرّب وجود البريد أو يقبل رمزًا معادًا، ورمز `JWT` بخوارزمية أو جمهور خاطئ يقبل، وجلسة لا تلغى بعد تغيير كلمة المرور. ضوابطك من دروس سابقة تجتمع هنا: حدود محاولات لكل حساب وعنوان، ورموز قصيرة دوّارة وإلغاء فوري، ورسائل استرداد موحدة لا تكشف وجود حساب، وتحقق صارم من مطالبات الرمز، وتنبيه عند أنماط تجريب. واختبر كل سيناريو سلبيًا في بيئة آمنة وببيانات اختبار، وسجّل النتائج في مراجعة أمن دورية لا في ذاكرة مطوّر واحد.",
          ],
          en: [
            "Review every output schema as a published allowlist: does the client truly need this field? Another user's email, internal review notes, cost fields, and fraud state do not leave merely for existing on the model, and user lists especially return only the minimum the UI shows. Conversely, a narrow input schema rejects or consciously ignores fields like is_admin, owner_id, and price_cents where the server computes them, with type, length, enum, body-size, and list-count bounds so input cannot become resource exhaustion. Document accepted and returned fields precisely in the contract; contract vagueness hides leaks and assignment alike.",
            "Broken authentication is tested as scenarios: password guessing without attempt limits, a short verification code with no expiry or limit, account recovery leaking email existence or accepting a reused code, a JWT with wrong algorithm or audience accepted, a session not revoked after password change. Your earlier-lesson controls gather here: attempt limits per account and address, short rotating tokens with instant revocation, uniform recovery messages not revealing account existence, strict token-claim verification, and alerting on stuffing patterns. Test each scenario negatively in a safe environment with test data, recording results in a periodic security review, not one developer's memory.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# Allowlist schemas: output publishes chosen fields only, input accepts
# chosen fields only. Server-computed fields are absent from input.
components:
  schemas:
    LearnerPublicOut:
      type: object
      additionalProperties: false
      properties:
        id: { type: integer }
        display_name: { type: string }
        avatar_url: { type: [string, "null"] }
        # Absent on purpose: email, password_hash, internal_notes,
        # fraud_flags, cost_data. What is not declared cannot leak.
    CourseUpdateIn:
      type: object
      additionalProperties: false   # unknown fields rejected, not saved
      properties:
        title: { type: string, minLength: 3, maxLength: 140 }
        summary: { type: string, maxLength: 500 }
        level: { type: string, enum: [beginner, intermediate, advanced] }
        # Absent on purpose: owner_id, is_published, price_cents,
        # is_admin. Sending them is a 422, never a silent save.
    Problem:
      type: object
      properties:
        type: { type: string }
        title: { type: string }
        status: { type: integer }
        code: { type: string }
        request_id: { type: string }

# Negative tests that must stay green:
# POST update {is_admin: true}        -> 422, role unchanged in DB
# GET learner list                    -> no email/hash/internal fields
# 11th login attempt in 15 min        -> 429, alert on stuffing pattern
# Reused password-reset code          -> 400, sessions revoked on reset
# Additional negative tests in the same matrix:
# GET /learners list as learner       -> only public fields, no email
# POST /imports/image internal URL    -> 422 SSRF_BLOCKED, no egress
# GET /courses?sort=<injection>       -> 422, treated as bad enum
# GET /v0/* shadow version            -> 410 or full controls enforced
# Token with wrong aud/iss/alg        -> 401, security event logged
# Oversized body / list payload       -> 413/422, no partial save`,
          explanation: {
            ar: "مخططات قوائم سماح تمنع التسرب والإسناد الجماعي بنيويًا، واختبارات سلبية موثقة للمصادقة والاسترداد وحدود المحاولات.",
            en: "Allowlist schemas structurally preventing leaks and mass assignment, with documented negative tests for authentication, recovery, and attempt limits.",
          },
          expectedOutput: `# Mass-assignment attempt   -> 422, privileged fields never saved
# Learner list response     -> only id, display_name, avatar_url
# Credential stuffing       -> 429 after limit + security alert
# Reset code reuse          -> rejected; prior sessions revoked`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تجاهل الحقول الزائدة صامتًا يخفي هجمات وأخطاء",
            en: "Warning: silently ignoring extra fields hides attacks and bugs",
          },
          body: {
            ar: "إن أرسل عميل `is_admin` وتجاهلته صامتًا لم يعرف فريقك محاولة إسناد ولا خطأ تكامل مشروع يرسل حقلًا قديمًا. ارفض ب`422` في العمليات الحساسة أو سجّل وتنبّه، وقرر ووثّق لكل عملية.",
            en: "If a client sends is_admin and you silently ignore it, your team learns neither of an assignment attempt nor a legitimate integration sending a stale field. Reject with 422 on sensitive operations or log and alert; decide and document per operation.",
          },
        },
      },
      {
        title: {
          ar: "`SSRF` والحقن والجرد: إغلاق أبواب الخادم والخريطة المنسية",
          en: "SSRF, injection, and inventory: closing server doors and the forgotten map",
        },
        paragraphs: {
          ar: [
            "كل عنوان يمرره عميل ليطلبه خادمك — صورة ملف شخصي، واستيراد محتوى، وخطاف صادر، ومعاينة رابط — سطح `SSRF` محتمل. لا تطلب عنوانًا خامًا كما جاء: اسمح بمخططي `https` (و`http` لسبب موثق فقط) ومنافذ قياسية ومضيفين بقائمة سماح إن أمكن، وحلّل الاسم وارفض عناوين خاصة ومحلية وبيانات وصفية سحابية قبل الاتصال، وأعد الفحص بعد كل إعادة توجيه لأن مضيفًا عامًا قد يحوّل لداخلي، وقيّد مهلة وحجم رد ونوع محتوى، وشغّل الجالب في شبكة صادرة لا تصل لخدمات داخلية أصلًا. واختبر عناوين داخلية مشفرة الصيغ وإعادة توجيه خبيثة واسمًا يحل لعنوان خاص؛ فحوص نصية ساذجة على العنوان تتجاوزها صيغ بديلة كثيرة.",
            "الحقن يغلق بأدوات لا بانتباه فردي: استعلامات معلمية و`ORM` آمن، وقوائم سماح لقيم لا تقبل معلمة كأسماء أعمدة ترتيب واتجاهه، وتجنب أوامر نظام وقوالب بمدخلات عميل، وتحقق أنواع وحدود قبل أي استعمال. والجرد يغلق الخريطة: قائمة حية بكل عملية وإصدار وبيئة ومالك وضوابط، مولّدة من العقد والبوابة ومراجعة سجلات حركة فعلية تكشف عمليات لا عقد لها، وحذف أو حماية إصدارات قديمة وبيئات تجريبية مكشوفة ووثائق داخلية عامة. والجدول التالي يحول مخاطر `OWASP` الأهم لواجهتك إلى ضابط واختبار سلبي لكل منها.",
          ],
          en: [
            "Every client-supplied URL your server fetches—profile image, content import, outbound webhook, link preview—is a potential SSRF surface. Never fetch a raw URL as given: allow https scheme (http only for documented reason), standard ports, and allowlisted hosts where possible; resolve the name and reject private, local, and cloud-metadata addresses before connecting; re-check after every redirect because a public host may redirect inward; bound timeout, response size, and content type; and run the fetcher on an outbound network reaching no internal services at all. Test encoded internal addresses, malicious redirects, and names resolving to private addresses; naive textual URL checks are bypassed by many alternative forms.",
            "Injection closes with tools, not individual vigilance: parameterized queries and safe ORM use, allowlists for values that cannot be parameters like sort column names and direction, avoiding system commands and templates with client input, and type/bound validation before any use. Inventory closes the map: a living list of every operation, version, environment, owner, and control, generated from contract and gateway plus review of actual traffic logs revealing operations with no contract, deleting or protecting old versions, exposed staging, and public internal docs. The table below turns the OWASP risks most relevant to your API into a control and negative test each.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// SSRF guard sketch for client-supplied URLs the server must fetch.
// Production code also resolves DNS and checks every resolved address,
// re-checks after redirects, and runs on a restricted outbound network.
const dns = require("node:dns").promises;
const net = require("node:net");

const ALLOWED_HOSTS = new Set(["images.example.com", "cdn.example.com"]);

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 169 && b === 254); // link-local incl. cloud metadata
  }
  const lower = ip.toLowerCase();
  return lower === "::1" || lower.startsWith("fe80:") ||
    lower.startsWith("fc") || lower.startsWith("fd");
}

async function assertFetchableUrl(rawUrl) {
  const url = new URL(rawUrl); // throws on malformed input
  if (url.protocol !== "https:") throw new Error("scheme not allowed");
  if (url.port && url.port !== "443") throw new Error("port not allowed");
  if (!ALLOWED_HOSTS.has(url.hostname)) throw new Error("host not allowlisted");
  const addresses = await dns.lookup(url.hostname, { all: true });
  for (const { address } of addresses) {
    if (isPrivateIp(address)) throw new Error("resolves to private address");
  }
  return url; // fetch with timeout, size cap, redirect re-checks
}

// assertFetchableUrl("https://images.example.com/a.png")  -> ok
// assertFetchableUrl("https://169.254.169.254/latest/")   -> host rejected
// assertFetchableUrl("http://localhost/admin")            -> scheme/host rejected
// Injection companion rule: parameterized queries only, e.g.
//   db.query("SELECT * FROM courses WHERE id = $1", [id])
// sort columns/directions chosen from an allowlist, never interpolated.`,
          explanation: {
            ar: "حارس `SSRF` بقوائم سماح مخطط ومضيف ومنفذ وفحص عناوين محللة خاصة، وقاعدة حقن مرافقة: استعلامات معلمية وقوائم سماح لقيم الترتيب.",
            en: "An SSRF guard with scheme/host/port allowlists and resolved-private-address checks, plus the companion injection rule: parameterized queries and allowlists for sort values.",
          },
          expectedOutput: `# Allowlisted https image URL        -> fetch proceeds with caps
# Cloud metadata / localhost / admin -> rejected before any connection
# Public host redirecting inward     -> rejected at redirect re-check
# Sort input outside allowlist       -> 422, never reaches SQL text`,
        },
        table: {
          title: {
            ar: "مخاطر `OWASP` الأهم: ضابط واختبار سلبي لكل خطر",
            en: "Top OWASP risks: a control and negative test per risk",
          },
          headers: {
            ar: ["الخطر", "الضابط", "الاختبار السلبي"],
            en: ["Risk", "Control", "Negative test"],
          },
          rows: [
            {
              cellsAr: [
                "`BOLA` كسر تفويض الكائن",
                "استعلام مقيد بمالك/صلاحية لكل كائن وعملية فرعية",
                "تبديل معرفات بين مستخدمين يرد `404`/`403` دائمًا",
              ],
              cellsEn: [
                "BOLA, broken object authorization",
                "Owner/permission-scoped query per object and sub-operation",
                "Swapping identifiers between users always answers 404/403",
              ],
            },
            {
              cellsAr: [
                "كسر المصادقة",
                "رموز قصيرة دوّارة وحدود محاولات واسترداد موحد الرسائل",
                "تجريب دخول ورمز معاد و`JWT` جمهور خاطئ كلها مرفوضة",
              ],
              cellsEn: [
                "Broken authentication",
                "Short rotating tokens, attempt limits, uniform recovery messages",
                "Login stuffing, reused code, wrong-audience JWT all rejected",
              ],
            },
            {
              cellsAr: [
                "تعرض مفرط للبيانات",
                "مخطط إخراج قائمة سماح بأدنى حقول لازمة",
                "فحص رد قائمة يثبت غياب بريد وتجزئة وملاحظات داخلية",
              ],
              cellsEn: [
                "Excessive data exposure",
                "Allowlist output schema with minimum necessary fields",
                "List-response inspection proves no email, hash, or internal notes",
              ],
            },
            {
              cellsAr: [
                "إسناد جماعي وكسر وظيفة",
                "إدخال ضيق يرفض حقول خادمية ونطاقات لكل عملية برفض افتراضي",
                "`is_admin=true` يرد `422` وعملية إدارية بدور عادي ترد `403`",
              ],
              cellsEn: [
                "Mass assignment and broken function auth",
                "Narrow input rejecting server fields; per-operation scopes, default deny",
                "is_admin=true answers 422; admin operation as ordinary role answers 403",
              ],
            },
            {
              cellsAr: [
                "`SSRF`",
                "قوائم سماح وفحص عناوين محللة وإعادة توجيه وشبكة صادرة مقيدة",
                "عناوين داخلية وبيانات وصفية وتحويل لداخلي كلها مرفوضة",
              ],
              cellsEn: [
                "SSRF",
                "Allowlists, resolved-address and redirect checks, restricted outbound network",
                "Internal addresses, metadata, and inward redirects all rejected",
              ],
            },
            {
              cellsAr: [
                "حقن وجرد غير سليم",
                "استعلامات معلمية وقوائم سماح ترتيب وجرد حيّ بمالك لكل عملية",
                "مدخل حقن يعامل كبيانات؛ عملية بلا عقد أو مالك تظهر في مراجعة الجرد",
              ],
              cellsEn: [
                "Injection and improper inventory",
                "Parameterized queries, sort allowlists, living inventory with owner per operation",
                "Injection input treated as data; contractless/ownerless operation surfaces in inventory review",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حوّل القائمة إلى مصفوفة اختبارات سلبية دائمة",
            en: "Tip: turn the list into a permanent negative-test matrix",
          },
          body: {
            ar: "لكل خطر اختبار آلي في خط أنابيبك يستدعي العملية كمهاجم: معرف مبدّل ودور ناقص وحقل محظور وعنوان داخلي ومدخل حقن. قائمة على جدار لا تحمي؛ اختبار أحمر عند كسر ضابط يحمي.",
            en: "For each risk, an automated pipeline test calling the operation as an attacker: swapped identifier, missing role, forbidden field, internal URL, injection input. A poster on a wall protects nothing; a red test when a control breaks does.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تفويض في الواجهة الأمامية وإخفاء أزرار فقط",
          en: "Authorization in the frontend and hidden buttons only",
        },
        body: {
          ar: "مهاجم لا يستخدم واجهتك؛ يستدعي الواجهة البرمجية مباشرة بمعرفات وأدوار يختارها. كل فحص ملكية وصلاحية ونطاق في الخادم لكل طلب، والواجهة تعكس القرار تجميليًا فقط.",
          en: "An attacker does not use your UI; they call the API directly with identifiers and roles they choose. Every ownership, permission, and scope check lives server-side per request; the UI merely reflects the decision cosmetically.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص ملكية عند القراءة ونسيانه عند الكتابة والعمليات الفرعية",
          en: "Ownership checked on read, forgotten on write and sub-operations",
        },
        body: {
          ar: "ثغرة `BOLA` تختبئ في `PATCH` وحذف وتنزيل مرفق وعملية متداخلة لم تراجع. طبّق الفحص في طبقة خدمة مركزية تغطي كل مسار للكائن، واختبر مصفوفة عمليات لا نقطة قراءة واحدة.",
          en: "A BOLA flaw hides in PATCH, delete, attachment download, and an unreviewed nested operation. Enforce in a central service layer covering every path to the object, testing an operation matrix, not one read endpoint.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "واجهات ظل وإصدارات قديمة خارج الجرد",
          en: "Shadow APIs and old versions outside the inventory",
        },
        body: {
          ar: "بيئة تجريبية مكشوفة أو إصدار قديم بلا حدود ومصادقة حديثة باب خلفي شرعي الشكل. جرد حيّ من عقد وبوابة وسجلات حركة ومراجعة دورية تحذف أو تحمي كل سطح بلا مالك.",
          en: "An exposed staging environment or old version without modern limits and auth is a legitimate-looking back door. A living inventory from contract, gateway, and traffic logs, with periodic review deleting or protecting every ownerless surface.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مصفوفة اختبارات سلبية لواجهة تعليمية",
          en: "A negative-test matrix for a learning API",
        },
        prompt: {
          ar: "ابنِ مصفوفة اختبارات سلبية لعمليات تقدم وطلبات شراء ولوحة إدارة واستيراد صورة من عنوان: لكل عملية هجوم متوقع من مخاطر `OWASP` والرد المطلوب ودليل عدم تغير حالة قاعدة البيانات، مرتبة بأولوية أثر.",
          en: "Build a negative-test matrix for progress, purchase orders, admin dashboard, and image-import-from-URL operations: per operation an expected OWASP attack, required response, and evidence database state did not change, ordered by impact priority.",
        },
        requirements: {
          ar: [
            "هجوم واحد على الأقل لكل خطر: `BOLA` ووظيفة وإسناد جماعي و`SSRF` وحقن ومصادقة.",
            "رد متوقع برمز حالة ورمز خطأ آلي لكل هجوم.",
            "دليل حالة: فحص قاعدة بيانات يثبت عدم قراءة أو تعديل أو إنشاء غير مشروع.",
          ],
          en: [
            "At least one attack per risk: BOLA, function, mass assignment, SSRF, injection, authentication.",
            "Expected response with status and machine error code per attack.",
            "State evidence: a database check proving no illegitimate read, change, or creation.",
          ],
        },
        hint: {
          ar: "اكتب الاختبار من منظور مهاجم مسجل بحساب عادي؛ معظم ثغرات الواجهات يستغلها مستخدم شرعي الهوية فاسد النية.",
          en: "Write tests from the viewpoint of an attacker logged in with an ordinary account; most API flaws are exploited by a legitimately identified, ill-intentioned user.",
        },
        solution: {
          language: "text",
          code: `Negative-test matrix (attacker = ordinary logged-in learner)
#  Operation / attack                         Expected        State evidence
-  -----------------------------------------  --------------  ------------------
1  GET /orders/{other_id}        (BOLA)       404 NOT_FOUND   no order data in body
2  PATCH /me/progress {user_id: other}         422             other progress row
   (mass assignment + BOLA)                                    unchanged
3  DELETE /admin/users/{id} as learner         403 FORBIDDEN   user still exists
4  POST /courses {is_admin:true, price:0}      422             no course created,
   (mass assignment)                                           role unchanged
5  POST /imports/image {url: metadata IP}      422 SSRF_BLOCKED no outbound conn.
   {url: public -> redirect internal}          422 SSRF_BLOCKED logged + alert
6  GET /courses?sort=title;DROP... (injection) 422             table intact,
                                               treated as invalid enum value
7  11 login attempts / reset code reuse        429 / 400       sessions revoked
   (broken authentication)                                     after real reset
8  GET /v0/courses (shadow old version)        410 or auth+    inventory flags
                                               limits enforced ownerless surface

All run in CI against seeded two-user data; any green-to-red flip
blocks merge. Reviewed quarterly against OWASP API Security Top 10.
Ownership of the matrix: API owner reviews failures weekly; a test
disabled for flakiness needs a ticket and a re-enable date, because
a silently skipped negative test is an open door with paperwork.
New operations cannot merge without their row in this matrix:
operation, attack, expected response, and state evidence are part
of the definition of done, reviewed beside the contract diff.
blocks merge. Reviewed quarterly against OWASP API Security Top 10.`,
          explanation: {
            ar: "مصفوفة هجمات مرتبة بالأثر بردود متوقعة وأدلة حالة، تعمل آليًا في خط الأنابيب فتمنع تراجع أي ضابط صامتًا.",
            en: "An impact-ordered attack matrix with expected responses and state evidence, running automatically in the pipeline so no control regresses silently.",
          },
        },
      },
      {
        title: {
          ar: "جرد واجهات حيّ يكشف الأسطح المنسية",
          en: "A living API inventory exposing forgotten surfaces",
        },
        prompt: {
          ar: "صمّم عملية جرد لواجهة قائمة: مصادر اكتشاف (عقد وبوابة وسجلات حركة وبيئات)، وحقول كل عملية (مالك وضوابط وإصدار وحركة أخيرة)، وقواعد حذف أو حماية سطح بلا مالك أو حركة، وإيقاع مراجعة دورية.",
          en: "Design an inventory process for an existing API: discovery sources (contract, gateway, traffic logs, environments), per-operation fields (owner, controls, version, last traffic), rules for deleting or protecting ownerless or trafficless surfaces, and a periodic review cadence.",
        },
        requirements: {
          ar: [
            "مصادر اكتشاف متعددة تكشف عملية بلا عقد وحركة بلا مالك.",
            "حقول جرد تربط كل عملية بمالك وضوابط مصادقة وحدود واختبارات سلبية.",
            "قواعد قرار وإيقاع مراجعة يحذف أو يحمي الأسطح المنسية بجدول معلن.",
          ],
          en: [
            "Multiple discovery sources revealing contractless operations and ownerless traffic.",
            "Inventory fields tying each operation to owner, auth/limit controls, and negative tests.",
            "Decision rules and review cadence deleting or protecting forgotten surfaces on a declared schedule.",
          ],
        },
        hint: {
          ar: "قارن ثلاث قوائم: ما يعلنه العقد، وما تمرره البوابة، وما تظهره سجلات الحركة فعلًا؛ فروقها هي واجهات الظل.",
          en: "Compare three lists: what the contract declares, what the gateway routes, and what traffic logs actually show; their differences are the shadow APIs.",
        },
        solution: {
          language: "text",
          code: `Living API inventory process
Discovery sources (reconciled monthly):
  1. OpenAPI contracts in repo (declared operations + versions)
  2. Gateway route table (actually routable operations)
  3. 30 days of traffic logs by route template (actually called)
  4. Environment list: prod, staging, preview, legacy hosts
  Differences between lists = shadow/ownerless surface report.

Per-operation record:
  route + method, version, owner team, auth pattern + scopes,
  rate-limit layer, cache policy, negative tests present (Y/N),
  last traffic date, top clients, deprecation/sunset status.

Decision rules:
  - Traffic but no contract/owner -> assign owner in 2 weeks or
    block at gateway with announced brownout.
  - Contract but no traffic 6 months -> deprecation plan or delete.
  - Staging/preview publicly reachable -> auth + IP allowlist or
    take offline; never production data outside production controls.
  - Old version past sunset -> 410 API_SUNSET, then code removal.
Cadence: monthly reconciliation diff reviewed by API owner;
quarterly OWASP negative-test matrix review; inventory exported
to the same dashboard as RED metrics and deprecation traffic.`,
          explanation: {
            ar: "جرد بمقارنة عقد وبوابة وحركة فعلية يكشف الظل، وسجل مالك وضوابط لكل عملية، وقواعد حذف وحماية بإيقاع مراجعة ثابت.",
            en: "An inventory comparing contract, gateway, and actual traffic to reveal shadow surfaces, an owner-and-controls record per operation, and delete/protect rules on a fixed review cadence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`OWASP API Security Top 10` خريطة ضوابط واختبارات سلبية لا ملصق؛ كل خطر بضابط شيفرة واختبار مهاجم آلي.",
      "`BOLA` الأشيع: فحص ملكية أو صلاحية كل كائن وكل عملية فرعية في الخادم، والمعرف غير القابل للتخمين ليس تفويضًا.",
      "مخططات قوائم سماح إدخالًا وإخراجًا تمنع التعرض المفرط والإسناد الجماعي بنيويًا، ونطاقات برفض افتراضي تمنع كسر الوظيفة.",
      "`SSRF` يقفل بقوائم سماح وفحص عناوين محللة وإعادة توجيه وشبكة مقيدة، والحقن باستعلامات معلمية وقوائم سماح.",
      "جرد حيّ بمقارنة عقد وبوابة وحركة فعلية يكشف واجهات الظل والإصدارات المنسية قبل أن يكشفها مهاجم.",
    ],
    takeawaysEn: [
      "The OWASP API Security Top 10 is a map of controls and negative tests, not a poster; every risk gets a code control and an automated attacker test.",
      "BOLA is commonest: ownership or permission checks for every object and sub-operation server-side, and unguessable identifiers are not authorization.",
      "Allowlist input/output schemas structurally prevent excessive exposure and mass assignment; default-deny scopes prevent broken function authorization.",
      "SSRF closes with allowlists, resolved-address and redirect checks, and restricted networking; injection with parameterized queries and allowlists.",
      "A living inventory comparing contract, gateway, and actual traffic reveals shadow APIs and forgotten versions before an attacker does.",
    ],
    glossary: [
      {
        term: "BOLA",
        definition: {
          ar: "كسر تفويض مستوى الكائن: خادم يتحقق من الهوية دون ملكية الكائن المطلوب فيقرأ مستخدم بيانات غيره بتبديل معرف.",
          en: "Broken object-level authorization: the server verifies identity without object ownership, so a user reads another's data by swapping an identifier.",
        },
      },
      {
        term: "Mass Assignment",
        definition: {
          ar: "حفظ حقول مرسلة غير مقصودة كـ`is_admin` لأن مخطط الإدخال قبل كل ما أرسله العميل دون قائمة سماح ضيقة.",
          en: "Saving unintended sent fields like is_admin because the input schema accepted everything the client sent without a narrow allowlist.",
        },
      },
      {
        term: "SSRF",
        definition: {
          ar: "تزوير طلبات خادم يخدع خادمك ليطلب عناوين داخلية أو بيانات وصفية سحابية نيابة عن مهاجم عبر عنوان مرره العميل.",
          en: "Server-side request forgery tricking your server into requesting internal addresses or cloud metadata for an attacker via a client-supplied URL.",
        },
      },
      {
        term: "Shadow API",
        definition: {
          ar: "عملية أو إصدار أو بيئة مكشوفة خارج العقد والجرد والضوابط، يكشفها مقارنة بوابة وسجلات حركة بالعقد المعلن.",
          en: "An operation, version, or environment exposed outside contract, inventory, and controls, revealed by comparing gateway and traffic logs with the declared contract.",
        },
      },
      {
        term: "Default Deny",
        definition: {
          ar: "افتراض رفض أي عملية لا إعلان صلاحية لها، فلا يمر مسار جديد نسي مطوّره التفويض إلى الإنتاج مفتوحًا.",
          en: "Assuming refusal for any operation with no declared permission, so a new route whose developer forgot authorization never reaches production open.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// owasp-negative-tests-demo.js - run: node <file>
// Miniature attacker matrix: BOLA, function auth, mass assignment,
// injection-shaped input. Each attack must be refused with no state change.

const db = {
  orders: [
    { id: "ord_1", ownerId: "user-a", total_cents: 4900 },
    { id: "ord_2", ownerId: "user-b", total_cents: 9900 },
  ],
  users: [{ id: "user-a", is_admin: false }],
};

function getOrder(user, orderId) {
  const order = db.orders.find((o) => o.id === orderId && o.ownerId === user.id);
  return order
    ? { status: 200, body: { id: order.id, total_cents: order.total_cents } }
    : { status: 404, code: "NOT_FOUND" }; // uniform: existence not revealed
}

const ALLOWED_UPDATE_FIELDS = new Set(["display_name", "avatar_url"]);
function updateProfile(user, payload) {
  for (const field of Object.keys(payload)) {
    if (!ALLOWED_UPDATE_FIELDS.has(field)) {
      return { status: 422, code: "FIELD_NOT_ALLOWED", field };
    }
  }
  return { status: 200, updated: Object.keys(payload) };
}

const SORT_ALLOWLIST = new Set(["title", "created_at", "-created_at"]);
function listCourses(sort) {
  if (!SORT_ALLOWLIST.has(sort)) return { status: 422, code: "BAD_SORT" };
  return { status: 200, sort }; // value never interpolated into SQL text
}

const learner = { id: "user-a", scopes: ["orders:read"] };
console.log("own order        ->", JSON.stringify(getOrder(learner, "ord_1")));
console.log("BOLA swapped id  ->", JSON.stringify(getOrder(learner, "ord_2")));
console.log("mass assignment  ->", JSON.stringify(updateProfile(learner, { is_admin: true })));
console.log("legit update     ->", JSON.stringify(updateProfile(learner, { display_name: "A" })));
console.log("injection sort   ->", JSON.stringify(listCourses("title; DROP TABLE courses")));
console.log("admin op, no scope ->",
  learner.scopes.includes("admin:users") ? "ALLOWED (BUG)" : "403 FORBIDDEN");
console.log("state intact: is_admin =", db.users[0].is_admin,
  "| orders =", db.orders.length);


// --- Inventory reconciliation: contract vs gateway vs traffic ---
const declared = new Set(["GET /courses", "POST /orders", "GET /me/progress"]);
const routed = new Set(["GET /courses", "POST /orders", "GET /me/progress",
  "GET /v0/courses", "POST /debug/echo"]);
const shadow = [...routed].filter((op) => !declared.has(op));
console.log("shadow operations (routed, undeclared):", shadow.join(", "));

// --- Auth attempt limiting: credential stuffing defense ---
const attempts = new Map(); // account+ip -> { count, windowStart }
function loginAttempt(accountKey, nowMin) {
  const rec = attempts.get(accountKey) || { count: 0, windowStart: nowMin };
  if (nowMin - rec.windowStart >= 15) { rec.count = 0; rec.windowStart = nowMin; }
  rec.count += 1;
  attempts.set(accountKey, rec);
  return rec.count > 10
    ? "429 TOO_MANY_ATTEMPTS + alert"
    : "attempt " + rec.count + " allowed";
}
let last = "";
for (let i = 0; i < 11; i++) last = loginAttempt("learner@example.com|203.0.113.9", 0);
console.log("11th login attempt ->", last);
console.log("after window ->", loginAttempt("learner@example.com|203.0.113.9", 16));

// Output:
// own order        -> {"status":200,...}
// BOLA swapped id  -> {"status":404,"code":"NOT_FOUND"}
// mass assignment  -> {"status":422,"code":"FIELD_NOT_ALLOWED","field":"is_admin"}
// legit update     -> {"status":200,"updated":["display_name"]}
// injection sort   -> {"status":422,"code":"BAD_SORT"}
// admin op, no scope -> 403 FORBIDDEN
// state intact: is_admin = false | orders = 2`,
    quiz: [
      {
        questionAr:
          "مستخدم مسجل غيّر معرف طلب في العنوان فقرأ طلب غيره كاملًا، رغم أن المصادقة سليمة والمعرفات `UUID`. ما الثغرة والضابط؟",
        questionEn:
          "A logged-in user changed an order identifier in the URL and read another's full order, despite sound authentication and UUID identifiers. What flaw and control?",
        optionsAr: [
          "كسر مصادقة يعالج برموز أطول عمرًا",
          "تعرض مفرط يعالج بضغط الرد",
          "`BOLA`: تحقق هوية بلا فحص ملكية الكائن؛ الضابط استعلام مقيد بالمالك أو فحص صلاحية خادمي لكل كائن وعملية ورد موحد لغير المالك",
          "غياب تخزين مؤقت يجعل الردود تختلط بين المستخدمين",
        ],
        optionsEn: [
          "Broken authentication, treated with longer-lived tokens",
          "Excessive exposure, treated by compressing the response",
          "BOLA: identity verified without object-ownership check; control is an owner-scoped query or server permission check per object and operation with a uniform non-owner response",
          "Missing caching mixing responses between users",
        ],
        answer: 2,
        explanationAr:
          "الهوية سليمة والمعرف صعب التخمين لكنه مسرّب أو معروف؛ غياب فحص الملكية هو الثغرة. طول الرمز والضغط والتخزين لا علاقة لها بالتفويض على الكائن.",
        explanationEn:
          "Identity is sound and the identifier hard to guess but leaked or known; missing ownership check is the flaw. Token length, compression, and caching are unrelated to object authorization.",
      },
      {
        questionAr:
          "عملية تحديث ملف تقبل جسمًا كاملًا وتحفظه، فأرسل مستخدم `is_admin: true` فأصبح مديرًا. ما التصنيف والإصلاح البنيوي؟",
        questionEn:
          "A profile-update operation accepts a full body and saves it, so a user sent is_admin: true and became admin. Classification and structural fix?",
        optionsAr: [
          "حقن يعالج بترميز الجسم قبل الحفظ",
          "`SSRF` يعالج بقائمة سماح مضيفين",
          "كسر تفويض وظيفة يعالج بإخفاء زر الإدارة أفضل",
          "إسناد جماعي: مخطط إدخال ضيق قائمة سماح يرفض حقولًا خادمية ب`422`، وحقول الصلاحية لا تدخل إدخال العميل أصلًا",
        ],
        optionsEn: [
          "Injection, treated by encoding the body before saving",
          "SSRF, treated with a host allowlist",
          "Broken function authorization, treated by hiding the admin button better",
          "Mass assignment: a narrow allowlist input schema rejecting server fields with 422, with permission fields never in client input at all",
        ],
        answer: 3,
        explanationAr:
          "المشكلة قبول وحفظ حقل لم يكن يجب أن يكون قابلًا للإرسال. الترميز وقوائم المضيفين وإخفاء الواجهة لا تمنع حفظ حقل صلاحية مرسل مباشرة للواجهة.",
        explanationEn:
          "The problem is accepting and saving a field that should never be sendable. Encoding, host allowlists, and UI hiding do not prevent saving a permission field sent directly to the API.",
      },
      {
        questionAr:
          "ميزة استيراد صورة من عنوان يجلبه الخادم، فمرر مهاجم عنوان بيانات وصفية سحابية داخلي وحصل على رد. ما الضابط الكامل؟",
        questionEn:
          "An import-image-from-URL feature fetches server-side, and an attacker passed an internal cloud-metadata address and got a response. What is the complete control?",
        optionsAr: [
          "`SSRF` يقفل بقوائم سماح مخطط ومضيف ومنفذ وفحص عناوين محللة خاصة قبل الطلب وبعد كل إعادة توجيه ومهلة وحجم مقيدين وشبكة صادرة لا تصل لداخلي",
          "فحص نصي يرفض كلمة `metadata` في العنوان فقط",
          "طلب العنوان من متصفح العميل بدل الخادم دون أي فحص",
          "تخزين الصور المستوردة مؤقتًا حتى لا يتكرر الطلب الداخلي",
        ],
        optionsEn: [
          "SSRF closed by scheme/host/port allowlists, resolved-private-address checks before the request and after every redirect, bounded timeout/size, and an outbound network reaching nothing internal",
          "A textual check rejecting only the word metadata in the URL",
          "Fetching the URL from the client browser instead with no checks",
          "Caching imported images so the internal request does not repeat",
        ],
        answer: 0,
        explanationAr:
          "فحوص نصية تتجاوزها صيغ عناوين بديلة وإعادة توجيه وأسماء تحل لخاص. الدفاع المتطبق يفحص ما سيتصل به الخادم فعلًا ويقيد شبكته الصادرة أصلًا.",
        explanationEn:
          "Textual checks are bypassed by alternative address forms, redirects, and names resolving to private. Layered defense checks what the server will actually connect to and restricts its outbound network by design.",
      },
      {
        questionAr:
          "اكتشفت سجلات حركة عملية `v0` قديمة تستدعى أسبوعيًا بلا عقد ولا مالك ولا حدود، بينما عقدك يعلن `v1` فقط. ما التقييم والخطوة؟",
        questionEn:
          "Traffic logs reveal an old v0 operation called weekly with no contract, owner, or limits, while your contract declares only v1. Assessment and step?",
        optionsAr: [
          "حركة قليلة فلا خطر يستحق الانتباه",
          "واجهة ظل وإدارة جرد غير سليمة: عيّن مالكًا فورًا وطبّق مصادقة وحدودًا واختبارات أو أهملها وأطفئها بجدول معلن، وأضف مقارنة جرد دورية تكشف أمثالها",
          "وثّقها في العقد كما هي بلا ضوابط حتى يكتمل الجرد شكليًا",
          "أعد تسميتها `v1` حتى تطابق العقد دون تغيير سلوكها",
        ],
        optionsEn: [
          "Low traffic, so no risk worth attention",
          "A shadow API and improper inventory: assign an owner immediately and apply auth, limits, and tests, or deprecate and shut it down on a declared schedule, adding periodic inventory reconciliation to reveal its kind",
          "Document it in the contract as-is without controls so the inventory looks complete",
          "Rename it v1 to match the contract without changing its behavior",
        ],
        answer: 1,
        explanationAr:
          "سطح مكشوف بلا ضوابط خطر مهما قلّت حركته، والتوثيق أو إعادة التسمية الشكلية لا يغلقان بابًا. الملكية والضوابط أو الإطفاء المنظم هما الخياران الصادقان.",
        explanationEn:
          "An exposed uncontrolled surface is a risk however low its traffic, and cosmetic documentation or renaming closes no door. Ownership with controls or orderly shutdown are the honest options.",
      },
    ],
  },
  {
    slug: "rest-openapi-capstone-production-api",
    titleAr:
      "المشروع الختامي: تصميم وتوثيق واختبار واجهة إنتاجية من الطرف إلى الطرف",
    titleEn:
      "Capstone: design, document, and mock-test a production API end to end",
    summaryAr:
      "مشروع ختامي يجمع الدورة كلها في نظام واحد متماسك: تصميم واجهة إنتاجية لنطاق تعليمي مصغر، وتوثيق عقدها كاملًا بـ`OpenAPI 3.1` نظيف الفحص (`Lint-Clean`) بنموذج أخطاء `RFC 9457` في كل رد، وتحديد مصادقة وحدود معدل وعدم تكرار وتخزين وترقيم صفحات وإصدارات بقرارات موثقة، وبناء خادم محاكاة (`Mock`) من العقد واختبارات عقد (`Contract Tests`) لا تقل عن اثني عشر اختبارًا ضده، بمعايير قبول قابلة للقياس وسلّم تقييم موزون من 100 نقطة بأدلة مطلوبة وخصومات صريحة معلنة قبل التقييم.",
    summaryEn:
      "A capstone gathering the whole course into one coherent system: designing a production API for a mini learning domain, documenting its full contract in lint-clean OpenAPI 3.1 with an RFC 9457 error model in every response, specifying authentication, rate limiting, idempotency, caching, pagination, and versioning as documented decisions, and building a mock server from the contract with at least twelve contract tests against it, under measurable acceptance criteria and a weighted 100-point rubric with required evidence and explicit deductions declared before grading.",
    duration: "65 دقيقة",
    source: "https://spec.openapis.org/oas/latest.html",
    prerequisitesAr: [
      "إتمام وحدات `REST/OpenAPI` الثلاث كلها: تصميم الموارد والعقد في الأوليين، والمصادقة والحدود والتخزين وعدم التكرار والمراقبة والأمن في هذه الوحدة.",
      "إتمام دورة باك إند (`Node.js` أو `Django`)؛ هذه الدورة تخصص يليهما في المسار الموجّه، والمشروع يفترض قدرتك على تشغيل خادم محاكاة واختبارات محليًا.",
      "معرفة `JSON` و`YAML` وأدوات فحص عقد أساسية، لأن العقد هنا منتج يفحص ويلنّت ويولّد محاكاة لا وثيقة جانبية.",
    ],
    prerequisitesEn: [
      "All three REST/OpenAPI units: resource and contract design in the first two, and authentication, limits, caching, idempotency, observability, and security in this unit.",
      "A backend course (Node.js or Django); this course is a specialization following them in the guided path, and the project assumes you can run a mock server and tests locally.",
      "JSON, YAML, and basic contract-lint tooling, because here the contract is a product that is linted and generates a mock, not a side document.",
    ],
    objectivesAr: [
      "تصميم واجهة نطاق متماسكة بموارد وعمليات وعلاقات وملكية مستخدم وعملية معاملة متعددة الخطوات.",
      "كتابة عقد `OpenAPI 3.1` كامل نظيف الفحص يعلن كل عملية ومخطط ورد خطأ ومخطط أمان وترويسة.",
      "حسم قرارات إنتاج موثقة: مصادقة ونطاقات وحدود معدل وعدم تكرار وتخزين وترقيم وإصدارات وإهمال.",
      "بناء محاكاة من العقد واختبارات عقد لا تقل عن اثني عشر تغطي نجاحًا وأخطاء وأمنًا وحدودًا.",
      "تقييم عملك بسلّم موزون ومعايير قبول قابلة لإعادة الفحص قبل أي تسليم أو مراجعة خارجية.",
    ],
    objectivesEn: [
      "Design a coherent domain API with resources, operations, relationships, user ownership, and a multi-step transactional operation.",
      "Write a complete lint-clean OpenAPI 3.1 contract declaring every operation, schema, error response, security scheme, and header.",
      "Settle documented production decisions: authentication and scopes, rate limits, idempotency, caching, pagination, versioning, and deprecation.",
      "Build a mock from the contract and at least twelve contract tests covering success, errors, security, and limits.",
      "Assess your work with a weighted rubric and re-checkable acceptance criteria before any submission or external review.",
    ],
    explanationAr: [
      "المشروع الختامي محاكاة مصغرة لهندسة واجهات إنتاجية: نظام واحد يجب أن تتسق فيه كل قرارات الدورة، ولا يكفي أن يعمل مسار سعيد مرة على جهازك، بل يجب أن يصمد العقد أمام مدخلات عدائية وعميل يعيد المحاولة وذاكرة مشتركة ومراجع يسأل لماذا. النطاق المقترح منصة تعليم مصغرة — دورات ودروس وتقدم متعلم وامتحان يقيّم خادميًا وشهادة تصدر بحدث خطاف — أو نطاق مكافئ متفق عليه فيه موارد مملوكة لمستخدم وعلاقات حقيقية وعملية معاملة متعددة الخطوات وحدث يطلق إشعارًا. ألفة النطاق مقصودة: التقييم على جودة الهندسة لا غرابة الفكرة، وهو نطاق أكاديمية سند نفسه فتستطيع مقارنة قراراتك بنظام حقيقي وعقده في `docs/api-contract/openapi.yaml` مثالًا جاريًا لا نسخة تنسخها.",
      "المنتج الأول عقد `OpenAPI 3.1` كامل لا هيكل عمليات: كل مسار وعملية بمعرف عملية فريد ووسوم وملخص، ومخططات إدخال وإخراج قوائم سماح منفصلة، وردود نجاح وخطأ معلنة لكل رمز ممكن بنموذج مشكلة `RFC 9457` واحد (`type` و`title` و`status` و`detail` و`code` و`request_id`)، ومخططات أمان ونطاقات لكل عملية، وترويسات حدود معدل ومعرف طلب و`ETag` حيث تنطبق، وأمثلة صالحة لكل مخطط رئيسي. العقد يفحص بأداة تلنيت (`Lint`) بقواعد معلنة ويمر نظيفًا بلا تحذيرات متجاهلة، ويولّد محاكاة يستطيع عميل واجهة أمامية التطوير ضدها قبل وجود خادم حقيقي. قاعدة صارمة: سلوك غير معلن في العقد غير موجود، ورد فعلي يخالف العقد خطأ في أحدهما يجب إصلاحه لا توثيقه كاستثناء.",
      "المنتج الثاني قرارات إنتاج موثقة لا افتراضات صامتة، لكل قرار سجل قصير (`ADR`) أو قسم في وثائق المشروع: نمط مصادقة لكل نوع عميل ونطاقاته وعمر رموزه، وحدود معدل وحصص بخوارزمية ومفتاح عدّ ورد `429` كامل، وعمليات عدم تكرار بمفتاح وبصمة واحتفاظ، وسياسة تخزين لكل عملية قراءة بـ`Cache-Control` و`ETag` وحد أقصى لقِدم، وترقيم صفحات بمؤشر (`Cursor`) وترتيب حتمي وحدود حجم، وإصدارات وتطور متوافق وإهمال بترويستي `Deprecation`/`Sunset`، ومراقبة بمعرف طلب وسجلات منظمة ومقاييس، وأمن بفحص ملكية كل كائن واختبارات سلبية لمخاطر `OWASP`. قرار بلا بدائل مدروسة وسبب مكتوب سيبدو بعد عام حادثًا تاريخيًا لا هندسة.",
      "المنتج الثالث أدلة لا ادعاءات: محاكاة مولّدة أو مبنية من العقد واختبارات عقد آلية لا تقل عن اثني عشر اختبارًا تشغّل بأمر واحد وتغطي مسارات نجاح وأخطاء تحقق ومصادقة وصلاحية وملكية وحد معدل وعدم تكرار وتخزين شرطي وترقيم، وكلها خضراء في خط أنابيب أو سكربت تحقق واحد. معايير القبول في هذا الدرس قابلة للقياس وإعادة الفحص بأمر أو طلب أو تقرير، وسلّم التقييم موزون بمئة نقطة يوزع الدرجات على محاور تعكس أولويات الإنتاج ويعلن خصومات صريحة لأخطاء هيكلية قبل التقييم، فتصلحها قبل التسليم بدل اكتشافها في الدرجة. ابدأ بشريحة عمودية واحدة مكتملة — عملية واحدة بعقدها ومحاكاتها واختباراتها وضوابطها — ثم وسّع فوق أساس مثبت.",
    ],
    explanationEn: [
      "The capstone is a miniature simulation of production API engineering: one system where every course decision must cohere, where a happy path working once on your machine is not enough, and where the contract must withstand hostile input, a retrying client, a shared cache, and a reviewer asking why. The suggested domain is a mini learning platform—courses, lessons, learner progress, a server-graded exam, and a certificate issued via webhook event—or an equivalent agreed domain with user-owned resources, real relationships, a multi-step transactional operation, and an event firing a notification. Domain familiarity is deliberate: grading targets engineering quality, not idea novelty, and it is Sanad Academy's own domain, so you can compare decisions with a real system and its contract in docs/api-contract/openapi.yaml as a running example, not a copy to transcribe.",
      "The first product is a complete OpenAPI 3.1 contract, not an operation skeleton: every path and operation with unique operation ID, tags, and summary; separate allowlist input/output schemas; declared success and error responses for every possible status under one RFC 9457 problem model (type, title, status, detail, code, request_id); security schemes and scopes per operation; rate-limit, request-ID, and ETag headers where applicable; and valid examples for every major schema. The contract is linted under declared rules and passes clean with no ignored warnings, and generates a mock a frontend client can develop against before a real server exists. A strict rule: behavior undeclared in the contract does not exist, and an actual response violating the contract is a bug in one of them to fix, not an exception to document.",
      "The second product is documented production decisions, not silent assumptions, each with a short decision record or project-docs section: authentication pattern per client type with scopes and token lifetimes; rate limits and quotas with algorithm, counting key, and complete 429 response; idempotent operations with key, fingerprint, and retention; per-read caching policy with Cache-Control, ETag, and maximum staleness; cursor pagination with deterministic ordering and size bounds; versioning, compatible evolution, and Deprecation/Sunset deprecation; observability with request IDs, structured logs, and metrics; and security with per-object ownership checks and OWASP negative tests. A decision without considered alternatives and a written reason will look, in a year, like a historical accident rather than engineering.",
      "The third product is evidence, not claims: a mock generated or built from the contract and automated contract tests, at least twelve, runnable by one command, covering success paths, validation errors, authentication, permission, ownership, rate limits, idempotency, conditional caching, and pagination, all green in a pipeline or single verification script. This lesson's acceptance criteria are measurable and re-checkable by command, request, or report, and the rubric distributes 100 points over axes reflecting production priorities, declaring explicit deductions for structural errors before grading, so you fix them before submission instead of discovering them in the grade. Start with one complete vertical slice—one operation with its contract, mock, tests, and controls—then expand on a proven foundation.",
    ],
    sections: [
      {
        title: {
          ar: "مواصفة المشروع والمعمارية وحدود القرارات القابلة للفحص",
          en: "Project specification, architecture, and reviewable decision boundaries",
        },
        paragraphs: {
          ar: [
            "ثبّت المواصفة قبل العقد: موارد النطاق وعلاقاتها وملكيتها (دورة ودروس وتقدم وامتحان وشهادة)، وعمليات كل مورد وصلاحياتها، وعملية معاملة واحدة على الأقل متعددة الخطوات (تسليم امتحان يقيّم خادميًا ويحفظ محاولة ويطلق حدث شهادة عند النجاح)، وحدث خطاف واحد على الأقل موقّع. ارسم حدود الطبقات: عقد `OpenAPI` مصدر حقيقة، ومحاكاة تولّد منه أو تتحقق ضده، واختبارات عقد تستدعي المحاكاة كما يستدعيها عميل حقيقي، ووثائق قرارات بجانب العقد لا في رؤوس الفريق. وكل عملية في الجرد لها مالك ومخطط أمان وحد معدل وسياسة تخزين أو سبب غيابها؛ عملية بلا قرارات معلنة سطح ظل منذ اليوم الأول.",
            "ابدأ بشريحة عمودية واحدة كاملة قبل أي توسع: عملية تسليم امتحان مثلًا بعقدها الكامل ومخططاتها وردود أخطائها ومصادقتها وحد معدلها ومفتاح عدم تكرارها ومحاكاتها وثلاثة اختبارات عقد لها على الأقل (نجاح وملكية غيرك وإعادة بمفتاح نفسه). شريحة تثبت كل الطبقات مبكرًا تكشف صعوبات العقد والمحاكاة والاختبار وهي رخيصة، بينما عشر عمليات هيكلية بلا ضوابط تنهار عند أول مراجعة أمن. والجدول التالي حدود طبقات قابلة للفحص في مراجعة شيفرة وعقد معًا.",
          ],
          en: [
            "Fix the specification before the contract: domain resources, relationships, and ownership (course, lessons, progress, exam, certificate), each resource's operations and permissions, at least one multi-step transactional operation (exam submission graded server-side, saving an attempt, firing a certificate event on pass), and at least one signed webhook event. Draw layer boundaries: the OpenAPI contract as source of truth, a mock generated from or validated against it, contract tests calling the mock as a real client would, and decision docs beside the contract, not in team members' heads. Every inventoried operation has an owner, security scheme, rate-limit layer, and caching policy or a reason for its absence; an operation without declared decisions is a shadow surface from day one.",
            "Start with one complete vertical slice before any expansion: exam submission, say, with its full contract, schemas, error responses, authentication, rate limit, idempotency key, mock, and at least three contract tests (success, another user's ownership, same-key retry). A slice proving every layer early exposes contract, mock, and testing difficulties while cheap, whereas ten skeletal operations without controls collapse at the first security review. The table below gives layer boundaries inspectable in code and contract review together.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# openapi.yaml (excerpt): contract as source of truth, lint-clean.
# Full file declares every operation, schema, error, and security scheme.
openapi: 3.1.0
info:
  title: Sanad Learning API
  version: 1.0.0
  description: Courses, progress, server-graded exams, certificates.
servers:
  - url: https://api.example.com/api/v1
paths:
  /exams/{exam_id}/submissions:
    post:
      operationId: submitExam
      tags: [Exams]
      summary: Submit answers; grading happens server-side only
      security:
        - oauth2: ["exams:submit"]
      parameters:
        - name: exam_id
          in: path
          required: true
          schema: { type: integer, minimum: 1 }
        - name: Idempotency-Key
          in: header
          required: true
          schema: { type: string, format: uuid }
          description: One key per logical submission; retries reuse it.
      requestBody:
        required: true
        content:
          application/json:
            schema: { $ref: "#/components/schemas/ExamSubmissionIn" }
            # NOTE: no score field exists in input. Server grades.
      responses:
        "201":
          description: Graded attempt created (or replayed for same key)
          headers:
            X-Request-Id: { $ref: "#/components/headers/XRequestId" }
            RateLimit-Remaining: { $ref: "#/components/headers/RateLimitRemaining" }
          content:
            application/json:
              schema: { $ref: "#/components/schemas/ExamAttemptOut" }
        "401": { $ref: "#/components/responses/Unauthorized" }
        "403": { $ref: "#/components/responses/Forbidden" }
        "404": { $ref: "#/components/responses/NotFound" }
        "409": { $ref: "#/components/responses/IdempotencyInProgress" }
        "422": { $ref: "#/components/responses/ValidationProblem" }
        "429": { $ref: "#/components/responses/RateLimited" }`,
          explanation: {
            ar: "عملية واحدة بعقد كامل: أمان ونطاق ومفتاح عدم تكرار ومخطط بلا درجة وردود خطأ معلنة كلها وترويسات مراقبة وحدود، قابلة للتلنيت وتوليد محاكاة.",
            en: "One operation with a complete contract: security and scope, idempotency key, score-less schema, every error response declared, observability and limit headers, ready to lint and generate a mock.",
          },
          expectedOutput: `# Contract lint: 0 errors, 0 warnings under declared rules
# Mock generated from contract serves submitExam with example responses
# Client generator emits typed submitExam with required Idempotency-Key`,
        },
        table: {
          title: {
            ar: "حدود الطبقات القابلة للفحص في مراجعة العقد والشيفرة",
            en: "Layer boundaries inspectable in contract and code review",
          },
          headers: {
            ar: ["الطبقة", "مسؤوليتها", "علامة كسر الحد"],
            en: ["Layer", "Responsibility", "Sign the boundary is broken"],
          },
          rows: [
            {
              cellsAr: [
                "عقد `OpenAPI`",
                "مصدر حقيقة كل عملية ومخطط ورد وأمان وترويسة",
                "سلوك فعلي غير معلن أو رد يخالف مخططه المعلن",
              ],
              cellsEn: [
                "OpenAPI contract",
                "Source of truth for every operation, schema, response, security, header",
                "Actual behavior undeclared, or a response violating its declared schema",
              ],
            },
            {
              cellsAr: [
                "مخططات إدخال/إخراج",
                "قوائم سماح منفصلة تمنع تسربًا وإسنادًا جماعيًا",
                "حقل داخلي في إخراج أو حقل صلاحية في إدخال عميل",
              ],
              cellsEn: [
                "Input/output schemas",
                "Separate allowlists preventing leaks and mass assignment",
                "Internal field in output, or permission field in client input",
              ],
            },
            {
              cellsAr: [
                "قرارات إنتاج موثقة",
                "مصادقة وحدود وعدم تكرار وتخزين وترقيم وإصدارات بأسباب",
                "قيم سحرية في شيفرة بلا بدائل مدروسة أو سبب مكتوب",
              ],
              cellsEn: [
                "Documented production decisions",
                "Auth, limits, idempotency, caching, pagination, versioning with reasons",
                "Magic values in code with no considered alternatives or written reason",
              ],
            },
            {
              cellsAr: [
                "محاكاة من العقد",
                "خادم تجريبي يطابق العقد ليطوّر العميل ضده مبكرًا",
                "محاكاة يدوية تنحرف عن العقد فتختبر وهمًا لا واجهة",
              ],
              cellsEn: [
                "Mock from contract",
                "A trial server matching the contract for early client development",
                "A hand-written mock drifting from the contract, testing an illusion",
              ],
            },
            {
              cellsAr: [
                "اختبارات عقد",
                "أدلة آلية نجاح وخطأ وأمن وحدود بأمر واحد",
                "اختبارات مسار سعيد فقط أو ادعاءات بلا تشغيل قابل للإعادة",
              ],
              cellsEn: [
                "Contract tests",
                "Automated success, error, security, and limit evidence in one command",
                "Happy-path-only tests, or claims with no re-runnable execution",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عمليات كثيرة أولًا وضوابط أخيرًا وصفة ثغرات",
            en: "Warning: many operations first, controls last is a recipe for holes",
          },
          body: {
            ar: "مشروع يبدأ بعشر عمليات هيكلية ثم يحاول لصق مصادقة وملكية وحدود واختبارات في الأسبوع الأخير ينتهي بعقد متناقض وثغرات هيكلية. شريحة عمودية مكتملة واحدة أولًا تثبت كل الطبقات، ثم توسع فوق أساس مختبر وآمن.",
            en: "A project starting with ten skeletal operations then bolting on auth, ownership, limits, and tests in the final week ends with a contradictory contract and structural holes. One complete vertical slice first proves every layer; then expand on a tested, secure foundation.",
          },
        },
      },
      {
        title: {
          ar: "تدفق طلب متكامل ومعايير قبول قابلة للقياس",
          en: "One integrated request flow and measurable acceptance criteria",
        },
        paragraphs: {
          ar: [
            "تتبع تسليم امتحان من الطرف إلى الطرف: حد معدل على نقطة التسليم، ومصادقة `OAuth` بنطاق `exams:submit`، ومفتاح عدم تكرار يحجز العملية، ومخطط إجابات ضيق بلا حقل درجة، وفحص ملكية تسجيل المتعلم في الدورة، وتقييم خادمي داخل معاملة يحفظ المحاولة، وحدث خطاف شهادة موقّع بعد الالتزام عند النجاح، ورد `201` بغلاف ثابت ومعرف طلب وسجل منظم. أي فشل يصبح مشكلة `RFC 9457` برمز آلي ثابت بلا تسرب داخلي، ومورد مستخدم آخر `404` موحد، وقائمة دورات مرقمة بمؤشر وترتيب حتمي ومخزنة مؤقتًا بسياسة معلنة. إن استطعت سرد طلبك هكذا بلا فجوة فتصميمك متماسك؛ وحيث تتعثر القصة موقع عملك التالي.",
            "معايير القبول التالية أرقام وعتبات وأدلة لا انطباعات: عقد يلنّت نظيفًا، وكل رد خطأ بنموذج مشكلة واحد، ومصادقة وحدود وعدم تكرار محددة ومختبرة، واثنا عشر اختبار عقد على الأقل ضد محاكاة، وقرارات ترقيم وتخزين وإصدارات موثقة. كل معيار يستطيع مراجع إعادة فحصه بأمر أو طلب أو تقرير دون ثقة بكلامك، وما يمكن أتمتته في سكربت تحقق واحد أو خط أنابيب. والجدول يربط كل معيار بدليل تحققه صراحة.",
          ],
          en: [
            "Trace an exam submission end to end: rate limiting on the submission endpoint, OAuth authentication with exams:submit scope, an idempotency key reserving the operation, a narrow answers schema with no score field, an ownership check on the learner's course enrollment, server-side grading inside a transaction saving the attempt, a signed certificate webhook event after commit on pass, and a 201 in a fixed envelope with request ID and structured log. Any failure becomes an RFC 9457 problem with a stable machine code and no internal leak, another user's resource is a unified 404, and the course list is cursor-paginated with deterministic ordering and cached under a declared policy. If you can narrate your request this way with no gap, your design coheres; where the story stumbles is your next work site.",
            "The acceptance criteria below are numbers, thresholds, and evidence, not impressions: a lint-clean contract, every error response under one problem model, authentication, limits, and idempotency specified and tested, at least twelve contract tests against a mock, and documented pagination, caching, and versioning decisions. Every criterion is re-checkable by a reviewer via command, request, or report without trusting your word, with whatever can be automated in one verification script or pipeline. The table ties each criterion explicitly to its verification evidence.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// contract-tests.test.js - at least 12 tests against the mock,
// runnable by one command. Sketch with node:test + assert; the mock
// base URL comes from the contract-generated mock server.
const { test } = require("node:test");
const assert = require("node:assert");

const BASE = process.env.MOCK_BASE_URL || "http://127.0.0.1:4010/api/v1";
const learner = { Authorization: "Bearer PLACEHOLDER_LEARNER_TOKEN" };

async function call(method, path, { headers = {}, body } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, headers: res.headers,
           json: await res.json().catch(() => null) };
}

test("1. course list paginates with cursor and deterministic order", async () => {
  const r = await call("GET", "/courses?limit=2");
  assert.equal(r.status, 200);
  assert.ok(Array.isArray(r.json.data) && r.json.next_cursor !== undefined);
});
test("2. course detail revalidates with ETag to 304", async () => {
  const first = await call("GET", "/courses/7");
  const second = await call("GET", "/courses/7", {
    headers: { "If-None-Match": first.headers.get("etag") } });
  assert.equal(second.status, 304);
});
test("3. missing auth on progress is 401 problem+json", async () => {
  const r = await call("GET", "/me/progress");
  assert.equal(r.status, 401);
  assert.equal(r.json.code, "UNAUTHENTICATED");
  assert.ok(r.json.request_id);
});
test("4. other learner progress by swapped id is uniform 404 (BOLA)", async () => {
  const r = await call("GET", "/learners/other-id/progress", { headers: learner });
  assert.equal(r.status, 404);
});
test("5. exam submit without Idempotency-Key is 422", async () => {
  const r = await call("POST", "/exams/1/submissions",
    { headers: learner, body: { answers: [] } });
  assert.equal(r.status, 422);
});
test("6. exam submit grades server-side; client score field rejected", async () => {
  const r = await call("POST", "/exams/1/submissions", {
    headers: { ...learner, "Idempotency-Key": crypto.randomUUID() },
    body: { answers: [{ question_id: 1, choice: "b" }], score: 100 } });
  assert.equal(r.status, 422); // score is not an accepted input field
});
// Tests 7-12 (same style, all must exist and pass):
// 7. same idempotency key + same body replays identical 201 attempt id
// 8. same key + different body is 422 IDEMPOTENCY_KEY_REUSED
// 9. rate limit exceeded is 429 with Retry-After + RateLimit headers
// 10. validation error lists fields in RFC 9457 problem shape
// 11. admin operation with learner scope is 403 INSUFFICIENT_SCOPE
// 12. deprecated operation carries Deprecation + Sunset headers`,
          explanation: {
            ar: "اختبارات عقد ضد محاكاة تغطي ترقيمًا وتخزينًا شرطيًا ومصادقة وملكية وعدم تكرار وتقييمًا خادميًا، وتكمل لاثني عشر بحدود وصلاحيات وإهمال.",
            en: "Contract tests against a mock covering pagination, conditional caching, authentication, ownership, idempotency, and server-side grading, completing to twelve with limits, permissions, and deprecation.",
          },
          expectedOutput: `$ MOCK_BASE_URL=http://127.0.0.1:4010/api/v1 node --test contract-tests.test.js
# tests 12  pass 12  fail 0
# Every failure response asserted as RFC 9457 problem with code + request_id`,
        },
        table: {
          title: {
            ar: "معايير قبول قابلة للقياس وأدلة تحققها",
            en: "Measurable acceptance criteria and their verification evidence",
          },
          headers: {
            ar: ["معيار القبول", "العتبة", "دليل التحقق"],
            en: ["Acceptance criterion", "Threshold", "Verification evidence"],
          },
          rows: [
            {
              cellsAr: [
                "عقد كامل نظيف الفحص",
                "`OpenAPI 3.1` يلنّت بـ0 أخطاء و0 تحذيرات معلنة القواعد",
                "تقرير تلنيت في سكربت تحقق أو خط أنابيب",
              ],
              cellsEn: [
                "Complete lint-clean contract",
                "OpenAPI 3.1 lints with 0 errors, 0 warnings under declared rules",
                "Lint report in verification script or pipeline",
              ],
            },
            {
              cellsAr: [
                "نموذج أخطاء موحد",
                "كل رد خطأ `RFC 9457` بـ`code` و`request_id` بلا استثناء",
                "اختبارات عقد تفحص شكل كل خطأ معلن",
              ],
              cellsEn: [
                "Unified error model",
                "Every error response RFC 9457 with code and request_id, no exceptions",
                "Contract tests asserting every declared error shape",
              ],
            },
            {
              cellsAr: [
                "مصادقة وحدود وعدم تكرار محددة",
                "مخططات أمان ونطاقات و`429` كامل ومفتاح عدم تكرار موثقة ومختبرة",
                "اختبارات `401`/`403`/`429` وإعادة مفتاح وصراع جسم",
              ],
              cellsEn: [
                "Auth, limits, idempotency specified",
                "Security schemes, scopes, complete 429, idempotency key documented and tested",
                "401/403/429 tests plus key replay and body-conflict tests",
              ],
            },
            {
              cellsAr: [
                "اختبارات عقد ضد محاكاة",
                "12 اختبارًا على الأقل، أمر واحد، كلها خضراء",
                "تقرير تشغيل محاكاة واختبارات قابل لإعادة التشغيل",
              ],
              cellsEn: [
                "Contract tests against a mock",
                "At least 12 tests, one command, all green",
                "Re-runnable mock-plus-tests execution report",
              ],
            },
            {
              cellsAr: [
                "قرارات ترقيم وتخزين وإصدارات",
                "مؤشر وترتيب حتمي وسياسة تخزين لكل قراءة وإهمال موثقة بأسباب",
                "وثائق قرارات واختبارات ترقيم و`304` وترويسات إهمال",
              ],
              cellsEn: [
                "Pagination, caching, versioning decisions",
                "Cursor with deterministic order, per-read cache policy, deprecation, all reasoned",
                "Decision docs plus pagination, 304, and deprecation-header tests",
              ],
            },
            {
              cellsAr: [
                "أمن وملكية ومراقبة",
                "فحص ملكية كل كائن واختبارات `OWASP` سلبية ومعرف طلب في كل رد",
                "مصفوفة اختبارات مهاجم خضراء وفحص ترويسات وسجلات عينة",
              ],
              cellsEn: [
                "Security, ownership, observability",
                "Per-object ownership checks, OWASP negative tests, request ID on every response",
                "Green attacker-test matrix plus header and sample-log inspection",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: معيار لا يُعاد فحصه ادعاء لا معيار",
            en: "Note: a criterion that cannot be re-checked is a claim, not a criterion",
          },
          body: {
            ar: "كل معيار قبول يجب أن يستطيع مراجع التحقق منه بأمر أو طلب أو تقرير دون ثقة بكلامك. حوّل ما يمكن أتمتته إلى سكربت تحقق واحد، واترك الحكمي لمراجعة موثقة بأدلة مرفقة.",
            en: "Every acceptance criterion must be verifiable by a reviewer via a command, request, or report without trusting your word. Automate what can be automated into one verification script; leave judgement-based items to documented review with attached evidence.",
          },
        },
      },
      {
        title: {
          ar: "سلّم التقييم الموزون: أوزان وأدلة وخصومات صريحة",
          en: "The weighted rubric: weights, evidence, and explicit deductions",
        },
        paragraphs: {
          ar: [
            "السلّم يوزع 100 نقطة على ستة محاور تعكس أولويات إنتاج حقيقية: عقد كامل نظيف الفحص 25، وأمن ومصادقة وملكية 20، وموثوقية إعادة وحدود وتخزين 15، واختبارات عقد ومحاكاة 15، وقرارات دورة حياة وترقيم وإصدارات 10، ومراقبة ووثائق وتواصل 15. لكل محور أدلة مطلوبة معلنة في الجدول؛ عمل بلا دليل قابل لإعادة التشغيل لا يأخذ نقاط محوره مهما بدا مقنعًا في عرض. والخصومات الصريحة لأخطاء هيكلية — سر في عقد أو أمثلة، ودرجة امتحان من العميل، وملكية مكشوفة بتبديل معرف، ورد خطأ خارج نموذج المشكلة، وعملية بلا مصادقة معلنة — معلنة قبل التقييم بقيم محددة، فتصلحها قبل التسليم بدل مفاجأة الدرجة.",
            "قبل التسليم راجع عملك كخصم بسلّم التقييم نفسه: شغّل سكربت التحقق من نسخة نظيفة، وحاول درجة مزورة وملكية غيرك وكتابة بلا نطاق وتجاوز حد معدل وإعادة مفتاح بجسم مختلف وعنوان خطاف داخلي، وافحص العقد بحثًا عن أسرار وأمثلة حقيقية البيانات، وتأكد أن المحاكاة والاختبارات تعملان بأمر واحد موثق. وثّق كل نتيجة وإصلاح في ملف مراجعة ذاتية مرفق؛ مراجع يرى أدلة وخصومات أصلحتها بنفسك يثق ببقية عملك أكثر من عرض لامع بلا فحوص. والجدول التالي السلّم الكامل بأوزانه وأدلته وخصوماته.",
          ],
          en: [
            "The rubric distributes 100 points over six axes reflecting real production priorities: complete lint-clean contract 25, security, authentication, and ownership 20, retry reliability, limits, and caching 15, contract tests and mock 15, lifecycle, pagination, and versioning decisions 10, observability, documentation, and communication 15. Each axis has required evidence declared in the table; work without re-runnable evidence earns no axis points however convincing in a presentation. Explicit deductions for structural errors—a secret in contract or examples, a client-supplied exam score, ownership exposed by identifier swapping, an error response outside the problem model, an operation with no declared authentication—are declared before grading at specified values, so you fix them before submission instead of being surprised by the grade.",
            "Before submission, review your work as a hostile reviewer using the rubric itself: run the verification script from a clean copy; attempt a forged score, another's ownership, a scope-less write, rate-limit bypass, key reuse with a different body, and an internal webhook URL; scan the contract for secrets and real-data examples; and confirm mock and tests run by one documented command. Document every result and fix in an attached self-review file; a reviewer seeing evidence and deductions you fixed yourself trusts the rest of your work more than a glossy presentation without checks. The table below is the full rubric with weights, evidence, and deductions.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# verify.sh - one command re-checks every automatable criterion.
# A reviewer runs this from a clean copy; claims become evidence.
set -euo pipefail

echo "== 1. Contract lint (declared rules, zero warnings tolerated) =="
npx --yes @redocly/cli lint openapi.yaml --max-problems 0

echo "== 2. Contract parses as YAML and examples validate =="
python3 -c "import yaml,sys; d=yaml.safe_load(open('openapi.yaml')); \\
  assert d['openapi'].startswith('3.1'); \\
  assert len(d['paths']) >= 6, 'too few operations'; \\
  print('paths:', len(d['paths']))"

echo "== 3. No secrets in contract, examples, or docs =="
# Placeholder-only policy: fail on credential-shaped strings.
if grep -RInE "(sk_live_[A-Za-z0-9]{16,}|AKIA[0-9A-Z]{16}|BEGIN (RSA|EC) PRIVATE KEY)" \\
     openapi.yaml docs/ examples/; then
  echo "SECRET-LIKE STRING FOUND - rotate and remove"; exit 1
fi
echo "secret scan clean"

echo "== 4. Mock from contract + contract tests (at least 12) =="
# Start your contract mock (tool of choice), then:
# MOCK_BASE_URL=http://127.0.0.1:4010/api/v1 node --test contract-tests.test.js
node --test contract-tests.test.js

echo "== 5. Decision docs present =="
for f in docs/decisions/auth.md docs/decisions/rate-limits.md \\
         docs/decisions/idempotency.md docs/decisions/caching.md \\
         docs/decisions/pagination-versioning.md CHANGELOG.md; do
  test -f "$f" || { echo "missing $f"; exit 1; }
done
echo "ALL CHECKS PASSED"`,
          explanation: {
            ar: "سكربت تحقق واحد يجمع تلنيت العقد وفحص بنيته ومسح أسرار حذرًا واختبارات عقد ووثائق قرارات، فيتحول القبول من ادعاء إلى دليل قابل لإعادة التشغيل.",
            en: "One verification script gathering contract lint, structure checks, a cautious secret scan, contract tests, and decision docs, turning acceptance from claim into re-runnable evidence.",
          },
          expectedOutput: `$ bash verify.sh
== 1. Contract lint ==  ... no problems found
== 2. Contract parses == paths: 8
== 3. No secrets == secret scan clean
== 4. Mock + tests == tests 12  pass 12  fail 0
== 5. Decision docs present == ALL CHECKS PASSED`,
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي: أوزان وأدلة وخصومات صريحة",
            en: "Capstone rubric: weights, evidence, and explicit deductions",
          },
          headers: {
            ar: ["المحور (الوزن)", "الأدلة المطلوبة", "خصومات صريحة معلنة"],
            en: [
              "Axis (weight)",
              "Required evidence",
              "Declared explicit deductions",
            ],
          },
          rows: [
            {
              cellsAr: [
                "عقد كامل نظيف الفحص (25)",
                "تلنيت 0/0 وكل عملية ومخطط ورد خطأ `RFC 9457` وأمثلة صالحة",
                "رد خطأ خارج نموذج المشكلة −5؛ عملية بلا ردود خطأ معلنة −5 لكل",
              ],
              cellsEn: [
                "Complete lint-clean contract (25)",
                "Lint 0/0; every operation, schema, RFC 9457 error, valid examples",
                "Error outside problem model −5; operation with no declared errors −5 each",
              ],
            },
            {
              cellsAr: [
                "أمن ومصادقة وملكية (20)",
                "مخططات أمان ونطاقات وفحص ملكية واختبارات `OWASP` سلبية خضراء",
                "ملكية مكشوفة بتبديل معرف −15؛ درجة من العميل −15؛ سر في عقد/أمثلة −10",
              ],
              cellsEn: [
                "Security, auth, ownership (20)",
                "Security schemes, scopes, ownership checks, green OWASP negative tests",
                "Ownership exposed by id swap −15; client-supplied score −15; secret in contract/examples −10",
              ],
            },
            {
              cellsAr: [
                "موثوقية وحدود وتخزين (15)",
                "عدم تكرار و`429` كامل وسياسة تخزين لكل قراءة موثقة ومختبرة",
                "إنشاء مالي بلا مفتاح عدم تكرار −8؛ رد خاص `public` −10",
              ],
              cellsEn: [
                "Reliability, limits, caching (15)",
                "Idempotency, complete 429, per-read cache policy documented and tested",
                "Financial create without idempotency key −8; private response public −10",
              ],
            },
            {
              cellsAr: [
                "اختبارات عقد ومحاكاة (15)",
                "محاكاة من العقد و12 اختبارًا على الأقل بأمر واحد كلها خضراء",
                "أقل من 12 اختبارًا −1 لكل ناقص؛ اختبارات مسار سعيد فقط −8",
              ],
              cellsEn: [
                "Contract tests and mock (15)",
                "Mock from contract and at least 12 tests, one command, all green",
                "Fewer than 12 tests −1 each missing; happy-path-only tests −8",
              ],
            },
            {
              cellsAr: [
                "دورة حياة وترقيم وإصدارات (10)",
                "مؤشر وترتيب حتمي وتطور متوافق وإهمال `Deprecation`/`Sunset` موثق",
                "ترقيم بلا ترتيب حتمي −4؛ كسر صامت بلا إصدار/إهمال −8",
              ],
              cellsEn: [
                "Lifecycle, pagination, versioning (10)",
                "Cursor, deterministic order, compatible evolution, documented Deprecation/Sunset",
                "Pagination without deterministic order −4; silent break without version/deprecation −8",
              ],
            },
            {
              cellsAr: [
                "مراقبة ووثائق وتواصل (15)",
                "معرف طلب وسجلات منظمة ومقاييس وسجل تغييرات ووثائق قرارات",
                "أسرار في سجلات عينة −10؛ قرارات إنتاج بلا وثائق أسباب −5",
              ],
              cellsEn: [
                "Observability, docs, communication (15)",
                "Request IDs, structured logs, metrics, changelog, decision docs",
                "Secrets in sample logs −10; production decisions without reasoned docs −5",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: خصومات معلنة قبل التقييم لا مفاجآت بعده",
            en: "Security: deductions declared before grading, no surprises after",
          },
          body: {
            ar: "سر في العقد أو درجة من العميل أو ملكية مكشوفة أخطاء يعرف الطالب ثمنها مسبقًا من السلّم، فيصلحها قبل التسليم بدل اكتشافها في الدرجة. الإعلان المسبق عدالة تقييم وأداة تعليم معًا: يجعل الأولويات الهندسية صريحة قابلة للاتباع.",
            en: "A secret in the contract, a client-supplied score, or exposed ownership are errors whose price students know in advance from the rubric, fixing them before submission instead of discovering them in the grade. Prior declaration is both grading fairness and a teaching tool: it makes engineering priorities explicit and followable.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بناء العمليات كلها ثم لصق الأمن والاختبارات أخيرًا",
          en: "Building all operations, then bolting on security and tests last",
        },
        body: {
          ar: "مشروع واسع بلا مصادقة وملكية وحدود واختبارات حتى الأسبوع الأخير ينتهي بعقد متناقض وثغرات هيكلية لا يصلحها ترقيع متعجل. شريحة عمودية مكتملة أولًا بكل طبقاتها، ثم توسع فوق أساس آمن مختبر.",
          en: "A wide project without auth, ownership, limits, and tests until the final week ends with a contradictory contract and structural holes no hurried patching fixes. One complete vertical slice first with all layers, then expand on a secure, tested foundation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تسليم عقد جميل بلا محاكاة ولا اختبارات قابلة للتشغيل",
          en: "Submitting a beautiful contract with no runnable mock or tests",
        },
        body: {
          ar: "عقد يقرأ جيدًا ولا يلنّت نظيفًا ولا يولّد محاكاة ولا تمر ضده اختبارات عقد ادعاء لا دليل. سكربت تحقق واحد من نسخة نظيفة يثبت التلنيت والمحاكاة والاختبارات والوثائق معًا قبل أي عرض.",
          en: "A contract that reads well but does not lint clean, generate a mock, or pass contract tests is a claim, not evidence. One verification script from a clean copy proves lint, mock, tests, and docs together before any presentation.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مطاردة توسعات براقة قبل استيفاء الأساس",
          en: "Chasing shiny extensions before completing the foundation",
        },
        body: {
          ar: "بحث متقدم وإشعارات لحظية وتقارير فوق عقد مخترق أو غير مختبر تزيد سطح الهجوم وكلفة الصيانة دون رفع التقييم. السلّم يوزن الأساس أولًا؛ استوفِ معايير القبول كاملة ثم توسع مرتبًا بالأثر والمخاطرة.",
          en: "Advanced search, realtime notifications, and reports atop a breached or untested contract increase attack surface and maintenance cost without raising the grade. The rubric weights the foundation first; meet every acceptance criterion, then extend ordered by impact and risk.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "شريحة عمودية مكتملة قبل أي توسع",
          en: "One complete vertical slice before any expansion",
        },
        prompt: {
          ar: "ابنِ شريحة واحدة كاملة عبر كل الطبقات: تسليم امتحان بعقد `OpenAPI` كامل ومصادقة ونطاق وحد معدل ومفتاح عدم تكرار وفحص ملكية وتقييم خادمي ومحاكاة وثلاثة اختبارات عقد على الأقل، ووثّق أدلة كل طبقة قبل كتابة عملية ثانية.",
          en: "Build one complete slice through every layer: exam submission with full OpenAPI contract, authentication and scope, rate limit, idempotency key, ownership check, server-side grading, mock, and at least three contract tests, documenting each layer's evidence before writing a second operation.",
        },
        requirements: {
          ar: [
            "عقد عملية واحدة يلنّت نظيفًا بردود خطأ `RFC 9457` معلنة كلها.",
            "محاكاة من العقد واختبارات نجاح وملكية غيرك وإعادة مفتاح خضراء.",
            "وثيقة قرارات قصيرة للمصادقة والحد وعدم التكرار بأسباب وبدائل.",
          ],
          en: [
            "One operation's contract linting clean with every RFC 9457 error declared.",
            "Mock from the contract with green success, other-owner, and key-retry tests.",
            "A short decision doc for auth, limit, and idempotency with reasons and alternatives.",
          ],
        },
        hint: {
          ar: "قاوم إغراء العملية الثانية حتى تمر الشريحة الأولى تلنيتًا ومحاكاة واختبارات؛ فهي تكشف صعوبات العقد كلها وهي رخيصة.",
          en: "Resist the second operation until the first slice passes lint, mock, and tests; it reveals every contract difficulty while cheap.",
        },
        solution: {
          language: "text",
          code: `Vertical slice: POST /exams/{exam_id}/submissions
Contract: OpenAPI 3.1 operation, oauth2 exams:submit, required
  Idempotency-Key, answers-only input schema (no score field),
  201/401/403/404/409/422/429 all declared as RFC 9457 problems,
  X-Request-Id + RateLimit headers. Lint: 0 errors, 0 warnings.
Mock: generated from contract; serves example 201 and problem shapes.
Contract tests (green, one command):
  1. valid submission -> 201, server-computed score in response
  2. other learner enrollment -> uniform 404, no attempt created
  3. same key + same body retry -> identical 201 attempt id, replayed
  4. client-sent score field -> 422, nothing graded or saved
Decisions doc: PKCE user flow + 10-min tokens; token bucket
  10 submissions/min/learner; idempotency retention 24h.
Evidence attached: lint report, test report, decision doc link.
Only now expand to courses/progress/certificates on this foundation.
Expansion order after the slice (each with contract + mock + tests):
  1. Course catalog reads (pagination, caching, ETag revalidation)
  2. Learner progress (private caching, BOLA matrix rows)
  3. Certificate issuance (signed webhook, delivery log, replay)
  4. Admin operations (scope table, default deny, audit log)
Each expansion re-runs the full verification script; the slice tests
stay green throughout, proving expansion did not break the foundation.
Definition of done per expansion operation:
  - contract operation + schemas + every error response declared
  - security scheme, scope, rate-limit layer, cache policy decided
  - mock serves it; at least two contract tests (success + failure)
  - negative-test matrix row added for its OWASP-relevant attack
  - changelog entry and decision-doc update in the same change
An operation missing any line is not done, however well it demos.
stay green throughout, proving expansion did not break the foundation.`,
          explanation: {
            ar: "شريحة واحدة تثبت العقد والمصادقة والملكية وعدم التكرار والمحاكاة والاختبارات معًا، فتصبح كل عملية لاحقة توسعًا فوق أرض مثبتة.",
            en: "One slice proving contract, authentication, ownership, idempotency, mock, and tests together, making every later operation expansion on proven ground.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة خصم ذاتية بسلّم التقييم قبل التسليم",
          en: "Hostile self-review with the rubric before submission",
        },
        prompt: {
          ar: "راجع تسليمك بسلّم التقييم كخصم: حاول درجة مزورة وملكية غيرك وكتابة بلا نطاق وتجاوز حد معدل وإعادة مفتاح بجسم مختلف وعنوان خطاف داخلي، وابحث عن أسرار في العقد والأمثلة والسجلات، وشغّل سكربت التحقق من نسخة نظيفة، ووثّق كل نتيجة وإصلاح.",
          en: "Review your submission with the rubric as a hostile reviewer: attempt a forged score, another's ownership, a scope-less write, rate-limit bypass, key reuse with a different body, and an internal webhook URL; search contract, examples, and logs for secrets; run the verification script from a clean copy; document every result and fix.",
        },
        requirements: {
          ar: [
            "هجمات مرتبة بأكبر الخصومات أولًا ونتائج موثقة برد وحالة قاعدة بيانات.",
            "مسح أسرار للعقد والأمثلة والسجلات ونتائجه موثقة لا مدعاة.",
            "سكربت تحقق من نسخة نظيفة يمر كاملًا قبل التسليم النهائي.",
          ],
          en: [
            "Attacks ordered by largest deductions first, results documented with response and database state.",
            "Secret scan of contract, examples, and logs with documented, not claimed, results.",
            "Verification script passing fully from a clean copy before final submission.",
          ],
        },
        hint: {
          ar: "ابدأ بالخصومات الأكبر في السلّم — سر في العقد ودرجة من العميل وملكية مكشوفة — فهي الأعلى ثمنًا والأسهل فحصًا بنفسك.",
          en: "Start with the rubric's largest deductions—a secret in the contract, client-supplied score, exposed ownership—as they cost most and are easiest to check yourself.",
        },
        solution: {
          language: "text",
          code: `Hostile self-review (rubric order, largest deductions first)
[ ] Secret scan contract/examples/logs -> clean / rotated + removed: ___
[ ] Forged score field in submission   -> 422, no attempt saved: ___
[ ] Swapped owner identifiers (BOLA)   -> uniform 404 everywhere: ___
[ ] Admin operation, learner scope     -> 403 INSUFFICIENT_SCOPE: ___
[ ] Rate-limit burst past allowance    -> 429 + Retry-After: ___
[ ] Idempotency key, different body    -> 422 KEY_REUSED: ___
[ ] Webhook URL to internal address    -> 422 SSRF_BLOCKED: ___
[ ] Private response cache headers     -> private/no-store verified: ___
[ ] Deprecated op headers              -> Deprecation + Sunset present: ___
[ ] Clean-copy verify.sh               -> lint 0/0, 12+ tests green: ___

Each line: attack request, actual response, DB state check, fix commit.
Attach this file to the submission; unresolved lines state the risk
and planned fix date honestly instead of hiding behind a demo.`,
          explanation: {
            ar: "مراجعة خصم منهجية بأكبر الخصومات أولًا وأدلة قابلة لإعادة التشغيل، فتحول مفاجآت التقييم إلى إصلاحات هادئة قبل التسليم.",
            en: "Methodical hostile review starting with the largest deductions and re-runnable evidence, turning grading surprises into quiet pre-submission fixes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العقد منتج لا وثيقة جانبية: `OpenAPI 3.1` كامل نظيف الفحص يولّد محاكاة ويحكم اختبارات وعميلًا أماميًا.",
      "نموذج أخطاء `RFC 9457` واحد في كل رد، ومخططات قوائم سماح، ومخططات أمان ونطاقات لكل عملية بلا استثناء.",
      "قرارات مصادقة وحدود وعدم تكرار وتخزين وترقيم وإصدارات موثقة بأسباب وبدائل، لا قيم سحرية صامتة.",
      "أدلة قبل ادعاءات: محاكاة من العقد و12 اختبار عقد على الأقل وسكربت تحقق واحد من نسخة نظيفة.",
      "سلّم موزون بمعايير قبول قابلة للقياس وخصومات معلنة يحول التقييم من مفاجأة إلى خطة إصلاح قبل التسليم.",
    ],
    takeawaysEn: [
      "The contract is a product, not a side document: complete lint-clean OpenAPI 3.1 generating a mock and governing tests and frontend clients.",
      "One RFC 9457 error model in every response, allowlist schemas, and security schemes with scopes per operation without exception.",
      "Authentication, limits, idempotency, caching, pagination, and versioning decisions documented with reasons and alternatives, not silent magic values.",
      "Evidence before claims: a mock from the contract, at least 12 contract tests, and one verification script from a clean copy.",
      "A weighted rubric with measurable acceptance criteria and declared deductions turns grading from surprise into a pre-submission fix plan.",
    ],
    glossary: [
      {
        term: "Contract Test",
        definition: {
          ar: "اختبار آلي يستدعي محاكاة أو خادمًا كما يستدعيه عميل حقيقي ويفحص مطابقة الرد للعقد المعلن شكلًا ورمزًا وترويسات.",
          en: "An automated test calling a mock or server as a real client would, asserting the response matches the declared contract in shape, status, and headers.",
        },
      },
      {
        term: "Mock Server",
        definition: {
          ar: "خادم تجريبي مولّد من عقد `OpenAPI` يخدم ردودًا مطابقة للمخططات ليطوّر العملاء ويختبروا قبل وجود خادم حقيقي.",
          en: "A trial server generated from the OpenAPI contract serving schema-matching responses so clients develop and test before a real server exists.",
        },
      },
      {
        term: "RFC 9457 Problem Details",
        definition: {
          ar: "نموذج خطأ قياسي بحقول `type` و`title` و`status` و`detail` يوسع برمز آلي ومعرف طلب في كل رد خطأ.",
          en: "A standard error model with type, title, status, and detail fields, extended with a machine code and request ID in every error response.",
        },
      },
      {
        term: "Vertical Slice",
        definition: {
          ar: "شريحة وظيفية ضيقة مكتملة عبر كل الطبقات من العقد إلى الاختبارات تثبت المعمارية مبكرًا قبل التوسع.",
          en: "A narrow functional slice complete through every layer from contract to tests, proving the architecture early before expansion.",
        },
      },
      {
        term: "Weighted Rubric",
        definition: {
          ar: "سلّم تقييم يوزع 100 نقطة على محاور بأوزان تعكس الأولويات الهندسية وأدلة مطلوبة وخصومات صريحة معلنة مسبقًا.",
          en: "A grading rubric distributing 100 points over axes weighted by engineering priorities, with required evidence and pre-declared explicit deductions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// capstone-contract-harness-demo.js - run: node <file>
// A miniature mock + 12 contract tests in one file, proving the
// acceptance pattern: success, errors, auth, ownership, limits,
// idempotency, caching, pagination, deprecation. No server needed.
const assert = require("node:assert");

// --- Mock implementing the declared contract (subset) ---
const attempts = new Map(); // idempotency key -> attempt
let requestSeq = 0;
function problem(status, code) {
  return { status, body: { type: "https://example.com/problems/" + code,
    title: code, status, code, request_id: "req_" + (++requestSeq) } };
}
function mock(method, path, { token, scopes = [], key, body, etag } = {}) {
  if (method === "GET" && path.startsWith("/courses?")) {
    return { status: 200, body: { data: [{ id: 7 }, { id: 8 }], next_cursor: "c2" } };
  }
  if (method === "GET" && path === "/courses/7") {
    if (etag === '"course-7-v3"') return { status: 304, body: null };
    return { status: 200, etag: '"course-7-v3"', body: { id: 7, title: "REST" } };
  }
  if (method === "GET" && path === "/me/progress") {
    if (!token) return problem(401, "UNAUTHENTICATED");
    return { status: 200, body: { completed_lessons: 23 } };
  }
  if (method === "GET" && path === "/learners/other/progress") {
    return problem(404, "NOT_FOUND"); // BOLA: uniform, existence hidden
  }
  if (method === "DELETE" && path.startsWith("/admin/")) {
    if (!scopes.includes("admin:users")) return problem(403, "INSUFFICIENT_SCOPE");
  }
  if (method === "POST" && path === "/exams/1/submissions") {
    if (!key) return problem(422, "IDEMPOTENCY_KEY_REQUIRED");
    if (body && "score" in body) return problem(422, "FIELD_NOT_ALLOWED");
    if (attempts.has(key)) {
      const prior = attempts.get(key);
      if (prior.fingerprint !== JSON.stringify(body)) {
        return problem(422, "IDEMPOTENCY_KEY_REUSED");
      }
      return { status: 201, body: { ...prior.attempt, replayed: true } };
    }
    const attempt = { id: "att_1", score: 80 }; // graded server-side
    attempts.set(key, { fingerprint: JSON.stringify(body), attempt });
    return { status: 201, body: attempt };
  }
  if (method === "GET" && path === "/courses/legacy-list") {
    return { status: 200, headers: { Deprecation: "@1798761600",
      Sunset: "Wed, 01 Jul 2027 00:00:00 GMT" }, body: { data: [] } };
  }
  return problem(404, "NOT_FOUND");
}

// --- 12 contract tests ---
let passed = 0;
function check(name, fn) { fn(); passed += 1; console.log("ok " + passed + " - " + name); }

check("paginated list has data + next_cursor", () => {
  const r = mock("GET", "/courses?limit=2");
  assert.equal(r.status, 200); assert.ok(r.body.next_cursor);
});
check("conditional GET revalidates to 304", () => {
  const first = mock("GET", "/courses/7");
  assert.equal(mock("GET", "/courses/7", { etag: first.etag }).status, 304);
});
check("missing auth is 401 RFC 9457 problem", () => {
  const r = mock("GET", "/me/progress");
  assert.equal(r.status, 401); assert.ok(r.body.request_id);
});
check("own progress succeeds with token", () => {
  assert.equal(mock("GET", "/me/progress", { token: "t" }).status, 200);
});
check("other learner progress is uniform 404 (BOLA)", () => {
  assert.equal(mock("GET", "/learners/other/progress", { token: "t" }).status, 404);
});
check("admin op without scope is 403", () => {
  assert.equal(mock("DELETE", "/admin/users/9", { scopes: [] }).status, 403);
});
check("submit without idempotency key is 422", () => {
  assert.equal(mock("POST", "/exams/1/submissions", { body: {} }).status, 422);
});
check("client-sent score field is rejected", () => {
  const r = mock("POST", "/exams/1/submissions",
    { key: "k1", body: { answers: [], score: 100 } });
  assert.equal(r.status, 422);
});
check("valid submit grades server-side 201", () => {
  const r = mock("POST", "/exams/1/submissions",
    { key: "k2", body: { answers: [{ q: 1, choice: "b" }] } });
  assert.equal(r.status, 201); assert.equal(r.body.score, 80);
});
check("same key + same body replays identical attempt", () => {
  const r = mock("POST", "/exams/1/submissions",
    { key: "k2", body: { answers: [{ q: 1, choice: "b" }] } });
  assert.equal(r.body.id, "att_1"); assert.equal(r.body.replayed, true);
});
check("same key + different body is 422 KEY_REUSED", () => {
  const r = mock("POST", "/exams/1/submissions",
    { key: "k2", body: { answers: [] } });
  assert.equal(r.body.code, "IDEMPOTENCY_KEY_REUSED");
});
check("deprecated op carries Deprecation + Sunset", () => {
  const r = mock("GET", "/courses/legacy-list");
  assert.ok(r.headers.Deprecation && r.headers.Sunset);
});
console.log("contract tests: " + passed + "/12 passed");


// --- Rubric calculator: weighted axes minus declared deductions ---
const rubric = [
  { axis: "contract", weight: 25, earned: 25 },
  { axis: "security", weight: 20, earned: 20 },
  { axis: "reliability", weight: 15, earned: 13 },
  { axis: "tests", weight: 15, earned: 15 },
  { axis: "lifecycle", weight: 10, earned: 9 },
  { axis: "observability", weight: 15, earned: 14 },
];
const deductions = [
  // { label: "secret in examples", points: 10 },
];
const axisTotal = rubric.reduce((sum, a) => sum + Math.min(a.earned, a.weight), 0);
const deductionTotal = deductions.reduce((sum, d) => sum + d.points, 0);
const finalScore = Math.max(0, axisTotal - deductionTotal);
for (const a of rubric) console.log(a.axis + ": " + a.earned + "/" + a.weight);
console.log("deductions:", deductionTotal, "| final score:", finalScore + "/100");
assert.equal(rubric.reduce((s, a) => s + a.weight, 0), 100);

// Output: ok 1..12 lines, then "contract tests: 12/12 passed"`,
    quiz: [
      {
        questionAr:
          "عقد يلنّت نظيفًا لكن محاكاته يدوية انحرفت عنه واختباراته مسار سعيد فقط، فيفشل عميل أمامي عند أول خطأ حقيقي. ما الخلل البنيوي؟",
        questionEn:
          "A contract lints clean but its hand-written mock drifted from it and tests are happy-path only, so a frontend client fails at the first real error. What is the structural flaw?",
        optionsAr: [
          "المحاكاة والاختبارات يجب أن يشتقا من العقد ويغطيا أخطاء وأمنًا وحدودًا، وإلا اختبرت وهمًا لا الواجهة المعلنة",
          "التلنيت النظيف وحده يضمن سلوك كل عميل",
          "العميل الأمامي يجب ألا يعالج أخطاء أصلًا",
          "مزيد من العمليات الهيكلية يصلح انحراف المحاكاة",
        ],
        optionsEn: [
          "Mock and tests must derive from the contract and cover errors, security, and limits, or you tested an illusion, not the declared API",
          "Clean lint alone guarantees every client's behavior",
          "The frontend client should never handle errors at all",
          "More skeletal operations fix mock drift",
        ],
        answer: 0,
        explanationAr:
          "التلنيت يفحص شكل العقد لا صدق المحاكاة ولا تغطية السلوك. اشتقاق المحاكاة والاختبارات من العقد وتغطية الفشل هما ما يجعلان الأدلة حقيقية.",
        explanationEn:
          "Lint checks contract shape, not mock truthfulness or behavior coverage. Deriving mock and tests from the contract and covering failure make the evidence real.",
      },
      {
        questionAr:
          "تسليم فيه عملية شراء بلا مفتاح عدم تكرار ورد تقدم خاص معلّم `public` ودرجة امتحان يقبلها من العميل. كيف يعالجه السلّم؟",
        questionEn:
          "A submission has a purchase operation without an idempotency key, a private progress response marked public, and an exam score accepted from the client. How does the rubric treat it?",
        optionsAr: [
          "نقاط كاملة ما دام المسار السعيد يعمل في العرض",
          "خصومات صريحة معلنة مسبقًا لكل خطأ هيكلي، فيصلحها الطالب قبل التسليم بدل اكتشافها مفاجأة في الدرجة",
          "رفض المشروع كاملًا دون أي تغذية راجعة",
          "تجاهلها لأنها تفاصيل تشغيل لا تصميم عقد",
        ],
        optionsEn: [
          "Full points while the happy path works in the demo",
          "Pre-declared explicit deductions per structural error, so the student fixes them before submission instead of discovering them as a grade surprise",
          "Rejecting the whole project with no feedback",
          "Ignoring them as operations details, not contract design",
        ],
        answer: 1,
        explanationAr:
          "هذه أخطاء هيكلية بأثمان معلنة في السلّم تحديدًا لتصلح قبل التسليم. العرض السعيد لا يمحو خصم مكررًا أو تسربًا أو درجة مزورة.",
        explanationEn:
          "These are structural errors with prices declared in the rubric precisely to be fixed before submission. A happy demo does not erase a double charge, a leak, or a forged score.",
      },
      {
        questionAr:
          "معيار قبول يقول «الواجهة سريعة وآمنة وموثقة جيدًا» بلا أرقام أو أدلة. ما إعادة صياغته الصحيحة؟",
        questionEn:
          "An acceptance criterion says 'the API is fast, secure, and well documented' with no numbers or evidence. What is its correct reformulation?",
        optionsAr: [
          "إضافة صفات أقوى مثل سريعة جدًا وآمنة تمامًا",
          "حذف المعيار لأنه حكمي بطبيعته ولا يقاس",
          "أرقام وعتبات وأدلة قابلة لإعادة الفحص: تلنيت 0/0 و12 اختبار عقد خضراء واختبارات ملكية سلبية وسياسة تخزين موثقة لكل قراءة",
          "وعد شفهي من الفريق يراجع عند التسليم",
        ],
        optionsEn: [
          "Adding stronger adjectives like very fast and completely secure",
          "Deleting the criterion because it is inherently judgement-based and unmeasurable",
          "Numbers, thresholds, and re-checkable evidence: lint 0/0, 12 green contract tests, negative ownership tests, documented per-read cache policy",
          "A verbal team promise reviewed at submission",
        ],
        answer: 2,
        explanationAr:
          "معيار بلا عتبة ودليل ادعاء لا معيار. الصفات الأقوى تزيد الغموض، والحذف يفقد هدفًا قابلًا للقياس فعلًا بأدوات العقد والاختبار.",
        explanationEn:
          "A criterion without threshold and evidence is a claim, not a criterion. Stronger adjectives add vagueness, and deletion loses a goal genuinely measurable with contract and test tools.",
      },
      {
        questionAr:
          "فريق بنى عشر عمليات هيكلية في أسبوع ثم اكتشف أن مصادقة وملكية وحدودًا واختبارات لا تلتصق بها. ما الدرس الذي يفرضه المشروع؟",
        questionEn:
          "A team built ten skeletal operations in a week, then discovered auth, ownership, limits, and tests would not bolt on. What lesson does the capstone enforce?",
        optionsAr: [
          "مزيد من العمليات قبل الضوابط يوزع المخاطرة",
          "الضوابط اختيارية إن كان العقد جميل الشكل",
          "إعادة كتابة كل شيء بلغة أخرى تحل التماسك",
          "شريحة عمودية مكتملة واحدة أولًا بكل طبقاتها تثبت المعمارية، ثم توسع فوق أساس آمن مختبر بدل ترقيع هيكل واسع مكشوف",
        ],
        optionsEn: [
          "More operations before controls spreads the risk",
          "Controls are optional if the contract looks beautiful",
          "Rewriting everything in another language solves coherence",
          "One complete vertical slice first with all layers proves the architecture, then expand on a secure, tested foundation instead of patching a wide exposed skeleton",
        ],
        answer: 3,
        explanationAr:
          "الضوابط قرارات معمارية في العقد والطبقات لا زينة أخيرة. الشريحة المكتملة تكشف صعوباتها مبكرًا وهي رخيصة الإصلاح.",
        explanationEn:
          "Controls are architectural decisions in contract and layers, not final decoration. A complete slice exposes their difficulties early while cheap to fix.",
      },
    ],
  },
];
