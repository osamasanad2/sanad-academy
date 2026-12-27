import type { CourseLesson } from "@/data/course-types";

export const csharpUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "csharp-aspnet-core-minimal-apis",
    titleAr:
      "بناء واجهات `ASP.NET Core` الحديثة: `Minimal APIs` وحقن التبعيات وحيوات الخدمات وخط أنابيب الوسائط والتحقق و`OpenAPI`",
    titleEn:
      "Building modern ASP.NET Core APIs: minimal APIs, dependency injection and service lifetimes, the middleware pipeline, validation, and OpenAPI",
    summaryAr:
      "ننتقل في الوحدة الثالثة من لغة `C#` نفسها إلى بناء أنظمة إنتاجية بها، ونبدأ بالواجهة التي سيراها العالم: خدمة `HTTP` مبنية بـ`ASP.NET Core` على `.NET 8/9`. أسلوب `Minimal APIs` يختصر الإعداد إلى أسطر قليلة — `WebApplication.CreateBuilder` ثم `MapGet` و`MapPost` — لكن الاختصار في الصياغة لا يعني اختصارًا في الفهم: خلف كل نقطة نهاية (`Endpoint`) تقف حاوية حقن تبعيات (`Dependency Injection`) تبني خدماتك بحيوات مدروسة (`Transient` و`Scoped` و`Singleton`)، وخط أنابيب وسائط (`Middleware Pipeline`) يمرّر كل طلب عبر طبقات مرتبة من التسجيل والمصادقة ومعالجة الأخطاء، وربط نماذج (`Model Binding`) يحوّل `JSON` والمسار والاستعلام إلى أنواع `C#` قوية، وتحقق من المدخلات يرفض البيانات الفاسدة قبل أن تلمس منطقك، ووثيقة `OpenAPI` تولّد عقدًا مقروءًا آليًا لواجهتك. من يتقن هذه القطع الخمس يبني واجهات سريعة وآمنة وقابلة للاختبار، ومن ينسخ القوالب دون فهمها سيطارد أخطاء حياة الخدمات وترتيب الوسائط في الإنتاج.",
    summaryEn:
      "In unit three we move from the C# language itself to building production systems with it, starting with the surface the world sees: an HTTP service built with ASP.NET Core on .NET 8/9. The minimal APIs style compresses setup into a few lines—WebApplication.CreateBuilder, then MapGet and MapPost—but brevity of syntax is not brevity of understanding: behind every endpoint stands a dependency injection container that builds your services with deliberate lifetimes (transient, scoped, singleton), a middleware pipeline that passes each request through ordered layers of logging, authentication, and error handling, model binding that turns JSON, route, and query values into strong C# types, input validation that rejects corrupt data before it touches your logic, and an OpenAPI document that generates a machine-readable contract for your API. Master these five pieces and you build fast, safe, testable APIs; copy templates without understanding them and you will chase service-lifetime and middleware-ordering bugs in production.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis",
    prerequisitesAr: [
      "إتقان وحدتي `C#` السابقتين: الأنواع والسجلات (`record`) والتعبيرات اللامبدية و`async`/`await` ومعالجة الاستثناءات، لأن نقاط النهاية دوال غير متزامنة تستقبل خدمات محقونة.",
      "فهم أساسيات `HTTP`: الأفعال (`GET` و`POST` و`PUT` و`DELETE`) ورموز الحالة وترويسات `JSON`، فالواجهة عقد شبكي قبل أن تكون شيفرة.",
      "تثبيت `.NET SDK 8` أو `9` والقدرة على إنشاء مشروع بـ`dotnet new web` وتشغيله وطلب نقاط نهايته بأداة مثل `curl`.",
    ],
    prerequisitesEn: [
      "Mastery of the two previous C# units: types, records, lambda expressions, async/await, and exception handling, because endpoints are asynchronous functions receiving injected services.",
      "HTTP fundamentals: verbs (GET, POST, PUT, DELETE), status codes, and JSON headers; an API is a network contract before it is code.",
      ".NET SDK 8 or 9 installed, and the ability to create a project with dotnet new web, run it, and call its endpoints with a tool such as curl.",
    ],
    objectivesAr: [
      "بناء واجهة `Minimal API` كاملة: إعداد `WebApplication`، وتجميع المسارات بـ`MapGroup`، وإرجاع نتائج مكتوبة الأنواع بـ`TypedResults` مع رموز حالة صحيحة دلاليًا.",
      "تسجيل الخدمات في حاوية `DI` واختيار حياة كل خدمة (`Transient`/`Scoped`/`Singleton`) بوعي، وتشخيص خطأ الخدمة الأسيرة (`Captive Dependency`).",
      "شرح خط أنابيب الوسائط (`Middleware`) وترتيبه الحرج، وكتابة وسيط مخصص للتسجيل أو معالجة الأخطاء بصيغة `ProblemDetails`.",
      "ربط المدخلات والتحقق منها: معاملات المسار والاستعلام وجسم `JSON`، ورفض الطلبات الفاسدة بـ`400` قبل تنفيذ المنطق.",
      "توليد وثيقة `OpenAPI` من الشيفرة نفسها وتوثيق نقاط النهاية بالملخصات والاستجابات لتكون الواجهة عقدًا قابلًا للاستهلاك الآلي.",
    ],
    objectivesEn: [
      "Build a complete minimal API: configure WebApplication, group routes with MapGroup, and return typed results with TypedResults and semantically correct status codes.",
      "Register services in the DI container and choose each service lifetime (transient/scoped/singleton) deliberately, and diagnose the captive dependency bug.",
      "Explain the middleware pipeline and its critical ordering, and write custom middleware for logging or error handling in ProblemDetails form.",
      "Bind and validate inputs: route and query parameters and JSON bodies, rejecting invalid requests with 400 before logic runs.",
      "Generate an OpenAPI document from the code itself and document endpoints with summaries and responses so the API is a machine-consumable contract.",
    ],
    explanationAr: [
      "وُلدت `Minimal APIs` من ملاحظة بسيطة: أغلب خدمات `HTTP` الحديثة نقاط نهاية صغيرة تقرأ مدخلات وتستدعي منطقًا وترجع نتيجة، فلماذا تحتاج طبقات من المتحكمات والسمات والملفات؟ في `.NET 8/9` تبدأ بـ`WebApplication.CreateBuilder(args)` فيُهيَّأ التسجيل والإعدادات وحاوية الخدمات، ثم تسجّل خدماتك في `builder.Services`، ثم `builder.Build()` يبني التطبيق، ثم تعرّف المسارات بـ`MapGet` و`MapPost` وغيرهما، وأخيرًا `app.Run()`. نقطة النهاية دالة عادية — غالبًا لامبدا غير متزامنة — تستقبل معاملات مربوطة تلقائيًا: قيم المسار مثل `{id:int}`، ومعاملات الاستعلام، وجسم `JSON` محوَّلًا إلى `record`، وخدمات محقونة من الحاوية. الإرجاع بـ`TypedResults.Ok(...)` أو `TypedResults.NotFound()` يجعل نوع الاستجابة صريحًا في التوقيع، فيستطيع مولّد `OpenAPI` قراءته، وتستطيع الاختبارات التحقق منه، ويمنعك المترجم من إرجاع شكل لم تعلنه. الاختصار هنا في الاحتفال لا في القدرة: كل ما تفعله المتحكمات متاح، لكن بلا طبقات وسيطة تخفي ما يحدث.",
      "قلب `ASP.NET Core` النابض هو **حقن التبعيات**: بدل أن تنشئ كل طبقة تبعياتها بـ`new` فترتبط بها ارتباطًا صلبًا يستحيل اختباره، تعلن حاجتك في المُنشئ أو معاملات الدالة وتترك الحاوية تبني الشجرة كاملة. القرار الحرج هو **حياة الخدمة**: `Transient` نسخة جديدة عند كل طلب حقن، مناسبة للخدمات الخفيفة عديمة الحالة؛ و`Scoped` نسخة واحدة لكل طلب `HTTP`، وهي حياة `DbContext` الطبيعية لأن وحدة العمل الواحدة يجب أن تتشارك سياقًا واحدًا؛ و`Singleton` نسخة واحدة لعمر التطبيق كله، مناسبة للإعدادات والذاكرات المؤقتة الآمنة خيطيًا. أخطر خطأ هنا **الخدمة الأسيرة**: خدمة `Singleton` تعتمد على خدمة `Scoped` فتأسر نسخة الطلب الأول وتعيد استخدامها لكل الطلبات اللاحقة، فتتسرب بيانات مستخدم إلى آخر أو ينفجر `DbContext` مستهلَك. الحاوية في بيئة التطوير تتحقق من هذا وتفشل بصوت عالٍ عند البناء، وهذا الفشل المبكر نعمة: عامله كخطأ تصميم لا كإزعاج تُسكته.",
      "كل طلب `HTTP` يعبر **خط أنابيب وسائط** مرتبًا: سلسلة مكونات يستقبل كل منها الطلب، يفعل شيئًا قبل تمريره للتالي عبر `next(context)`، ثم يفعل شيئًا آخر أثناء عودة الاستجابة. الترتيب ليس تجميلًا بل دلالة: معالج الاستثناءات يجب أن يكون مبكرًا ليلتقط أخطاء كل ما بعده، وإعادة توجيه `HTTPS` قبل أي منطق، والمصادقة (`UseAuthentication`) قبل التفويض (`UseAuthorization`) لأنك لا تستطيع الحكم على صلاحيات هوية لم تُعرَف بعد، ونقاط النهاية في الآخر لأنها نهاية الخط. وسيط مخصص يكتب ببساطة: دالة تستقبل `HttpContext` و`RequestDelegate` التالي، تسجّل زمن البدء، تستدعي التالي، ثم تسجّل المدة ورمز الحالة. هذا النموذج — بصلة طبقاتها تلف حول المنطق — هو ما يجعل التسجيل والضغط والتخزين المؤقت ومعالجة الأخطاء اهتمامات عابرة (`Cross-Cutting`) تُركَّب مرة واحدة بدل نسخها في كل نقطة نهاية.",
      "الواجهة الاحترافية ترفض الفساد عند الباب وتوثّق عقدها بنفسها. **التحقق من المدخلات** يعني أن جسم الطلب لا يُصدَّق لمجرد أنه `JSON` سليم الصياغة: الحقول المطلوبة موجودة، والأطوال ضمن حدود، والقيم ضمن مجالات معقولة، وكل مخالفة ترجع `400` بتفاصيل حقول واضحة بصيغة `ProblemDetails` القياسية بدل استثناء `500` غامض. في `.NET 8` تستطيع استخدام سمات `DataAnnotations` مع مرشحات نقاط نهاية (`Endpoint Filters`) أو مكتبة تحقق، والمبدأ واحد: لا يصل المنطقَ إلا مدخلٌ سليم. وبالتوازي، **وثيقة `OpenAPI`** تُولَّد من توقيعات نقاط النهاية وملخصاتها (`WithSummary` و`WithTags` وإعلان الاستجابات)، فتصبح الواجهة عقدًا تقرأه أدوات توليد العملاء وواجهات التجربة مثل `Scalar` أو `Swagger UI`. حين يتغير العقد تتغير الوثيقة معه تلقائيًا لأن مصدرهما واحد: الشيفرة نفسها، فلا وثيقة كاذبة تنسى تحديثها.",
    ],
    explanationEn: [
      "Minimal APIs were born from a simple observation: most modern HTTP services are small endpoints that read input, call logic, and return a result, so why require layers of controllers, attributes, and files? In .NET 8/9 you start with WebApplication.CreateBuilder(args), which prepares logging, configuration, and the service container; register your services in builder.Services; builder.Build() creates the app; you define routes with MapGet, MapPost, and friends; finally app.Run(). An endpoint is an ordinary function—usually an async lambda—receiving automatically bound parameters: route values such as {id:int}, query parameters, a JSON body converted into a record, and services injected from the container. Returning TypedResults.Ok(...) or TypedResults.NotFound() makes the response type explicit in the signature, so the OpenAPI generator can read it, tests can verify it, and the compiler stops you returning a shape you never declared. The brevity is in ceremony, not capability: everything controllers do is available, without intermediate layers hiding what happens.",
      "The beating heart of ASP.NET Core is **dependency injection**: instead of each layer creating its dependencies with new and coupling itself rigidly beyond testability, you declare your need in a constructor or function parameters and let the container build the whole tree. The critical decision is **service lifetime**: transient means a new instance at every injection, fit for lightweight stateless services; scoped means one instance per HTTP request, the natural lifetime of a DbContext because one unit of work must share one context; singleton means one instance for the application's whole life, fit for configuration and thread-safe caches. The most dangerous bug here is the **captive dependency**: a singleton depending on a scoped service captures the first request's instance and reuses it for every later request, leaking one user's data to another or exploding on a disposed DbContext. In development the container validates this and fails loudly at startup, and that early failure is a blessing: treat it as a design error, not an annoyance to silence.",
      "Every HTTP request crosses an ordered **middleware pipeline**: a chain of components each receiving the request, doing something before passing it on via next(context), then doing something else as the response unwinds. Order is not decoration but semantics: the exception handler must be early to catch errors from everything after it, HTTPS redirection before any logic, authentication (UseAuthentication) before authorization (UseAuthorization) because you cannot judge permissions of an identity not yet established, and endpoints last because they are the end of the line. Custom middleware is written simply: a function receiving HttpContext and the next RequestDelegate, recording start time, invoking next, then logging duration and status code. This onion model—layers wrapping the logic—is what makes logging, compression, caching, and error handling cross-cutting concerns composed once instead of copied into every endpoint.",
      "A professional API rejects corruption at the door and documents its own contract. **Input validation** means a request body is not trusted merely for being well-formed JSON: required fields exist, lengths are within limits, values within sane ranges, and every violation returns 400 with clear field details in the standard ProblemDetails format instead of a vague 500 exception. In .NET 8 you can use DataAnnotations attributes with endpoint filters or a validation library; the principle is one: only valid input reaches the logic. In parallel, the **OpenAPI document** is generated from endpoint signatures and their summaries (WithSummary, WithTags, declared responses), making the API a contract read by client generators and exploration UIs such as Scalar or Swagger UI. When the contract changes, the document changes automatically because their source is one: the code itself, so there is no lying documentation you forget to update.",
    ],
    sections: [
      {
        title: {
          ar: "أول واجهة كاملة: مسارات مجمعة ونتائج مكتوبة الأنواع وخدمة محقونة",
          en: "A first complete API: grouped routes, typed results, and an injected service",
        },
        paragraphs: {
          ar: [
            "لاحظ بنية البرنامج الكاملة في ملف واحد: تسجيل خدمة `Scoped` في الحاوية، وتجميع مسارات الدورات تحت بادئة واحدة بـ`MapGroup` تحمل وسم `OpenAPI` موحدًا، ونقاط نهاية تستقبل الخدمة معاملًا محقونًا دون أي `new`. قيود المسار مثل `{id:int}` ترفض القيم غير العددية قبل دخول دالتك أصلًا، فلا تحتاج تحققًا يدويًا من نوع المعامل. والإرجاع المعلن `Results<Ok<CourseDto>, NotFound>` في التوقيع عقد صريح: المترجم يمنع إرجاع ثالث غير معلن، ومولّد الوثيقة يقرأ الاستجابتين المحتملتين، والقارئ يعرف سلوك النقطة دون فتح جسمها.",
            "فرّق دائمًا بين `DTO` يخرج للعالم وكيان داخلي يبقى في طبقتك: الـ`record` المعرّف هنا شكل العقد الخارجي، وتغييره تغيير عقد يكسر العملاء، بينما كيانات قاعدة البيانات تتطور بحرية خلفه. كذلك رموز الحالة دلالة لا زخرفة: `200` لنجاح قراءة، و`201` مع عنوان المورد الجديد عند الإنشاء عبر `TypedResults.Created`، و`404` لغياب المورد، و`400` لمدخل فاسد، و`409` لتعارض حالة. عميل الواجهة يبرمج ضد هذه الدلالات، فمن يرجع `200` مع رسالة خطأ في الجسم يكسر كل عميل قياسي ويخفي الأخطاء عن المراقبة.",
          ],
          en: [
            "Notice the complete program structure in one file: a scoped service registered in the container, course routes grouped under one prefix with MapGroup carrying a unified OpenAPI tag, and endpoints receiving the service as an injected parameter with no new anywhere. Route constraints such as {id:int} reject non-numeric values before your function is even entered, so no manual parameter-type checking is needed. And the declared return Results<Ok<CourseDto>, NotFound> in the signature is an explicit contract: the compiler forbids a third undeclared return, the document generator reads both possible responses, and a reader knows the endpoint's behavior without opening its body.",
            "Always distinguish a DTO that faces the world from an internal entity that stays in your layer: the record defined here is the external contract shape, changing it is a contract change breaking clients, while database entities evolve freely behind it. Status codes likewise are semantics, not decoration: 200 for a successful read, 201 with the new resource's location on creation via TypedResults.Created, 404 for a missing resource, 400 for invalid input, 409 for a state conflict. API clients program against these semantics, so returning 200 with an error message in the body breaks every standard client and hides errors from monitoring.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using Microsoft.AspNetCore.Http.HttpResults;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<CourseService>();
builder.Services.AddOpenApi();              // .NET 9 built-in OpenAPI
var app = builder.Build();
app.MapOpenApi();

var courses = app.MapGroup("/api/courses").WithTags("Courses");

courses.MapGet("/{id:int}", async Task<Results<Ok<CourseDto>, NotFound>> (
    int id, CourseService service, CancellationToken ct) =>
{
    var course = await service.FindAsync(id, ct);
    return course is null
        ? TypedResults.NotFound()
        : TypedResults.Ok(course);
}).WithSummary("Get one course by id");

courses.MapPost("/", async Task<Created<CourseDto>> (
    CreateCourseRequest request, CourseService service, CancellationToken ct) =>
{
    var created = await service.CreateAsync(request, ct);
    return TypedResults.Created($"/api/courses/{created.Id}", created);
}).WithSummary("Create a course");

app.Run();

public record CourseDto(int Id, string Title, int Lessons);
public record CreateCourseRequest(string Title, int Lessons);

public sealed class CourseService
{
    private static readonly List<CourseDto> Store = [new(1, "C# Basics", 21)];
    public Task<CourseDto?> FindAsync(int id, CancellationToken ct) =>
        Task.FromResult(Store.FirstOrDefault(c => c.Id == id));
    public Task<CourseDto> CreateAsync(CreateCourseRequest r, CancellationToken ct)
    {
        var dto = new CourseDto(Store.Count + 1, r.Title, r.Lessons);
        Store.Add(dto);
        return Task.FromResult(dto);
    }
}`,
          explanation: {
            ar: "برنامج كامل: حاوية خدمات، مسارات مجمعة، ربط تلقائي للمسار والجسم، حقن خدمة و`CancellationToken`، ونتائج مكتوبة الأنواع تولّد وثيقة `OpenAPI` دقيقة.",
            en: "A complete program: service container, grouped routes, automatic route and body binding, injected service and CancellationToken, and typed results generating an accurate OpenAPI document.",
          },
          expectedOutput:
            'GET /api/courses/1 returns 200 {"id":1,"title":"C# Basics","lessons":21}; GET /api/courses/99 returns 404; POST creates and returns 201 with Location header.',
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `CancellationToken` ليس اختياريًا في الإنتاج",
            en: "Note: CancellationToken is not optional in production",
          },
          body: {
            ar: "حين يقطع العميل الاتصال يجب أن يتوقف عملك فورًا لا أن يكمل استعلامات لا ينتظرها أحد. استقبل الرمز في كل نقطة نهاية ومرّره لطبقاتك وقاعدة بياناتك حتى النهاية.",
            en: "When a client disconnects, your work must stop immediately rather than finishing queries nobody awaits. Receive the token in every endpoint and pass it through your layers and database calls to the end.",
          },
        },
      },
      {
        title: {
          ar: "حيوات الخدمات وترتيب الوسائط: القراران اللذان يصنعان أخطاء الإنتاج الصامتة",
          en: "Service lifetimes and middleware order: the two decisions behind silent production bugs",
        },
        paragraphs: {
          ar: [
            "اختر حياة كل خدمة بسؤالين: هل تحمل حالة؟ وهل حالتها آمنة للمشاركة بين الخيوط والطلبات؟ خدمة حسابية عديمة الحالة تصلح `Transient` أو `Singleton`، وخدمة تحمل سياق طلب أو وحدة عمل (`DbContext`) يجب أن تكون `Scoped` حصرًا، وذاكرة مؤقتة مشتركة `Singleton` بشرط أمان الخيوط. القاعدة الذهبية للاعتماديات: لا تعتمد خدمة طويلة العمر على أقصر منها عمرًا أبدًا؛ `Singleton` يعتمد `Transient` عديم الحالة مقبول عمليًا لكنه يحوّله فعليًا إلى `Singleton`، و`Singleton` يعتمد `Scoped` كارثة أسر مؤكدة. فعّل التحقق من النطاقات في التطوير (`ValidateScopes`) واعتبر فشله عند الإقلاع إنذار تصميم مبكرًا لا عائقًا يُعطَّل.",
            "وترتيب الوسائط قرار دلالي مماثل: معالج الاستثناءات أولًا ليلف كل ما بعده، ثم إعادة توجيه `HTTPS` و`HSTS`، ثم التسجيل، ثم `CORS`، ثم المصادقة فالتفويض، ثم نقاط النهاية أخيرًا. اعكس المصادقة والتفويض فيرفض كل طلب محمي لأن الهوية لم تُبنَ بعد؛ وضع معالج الأخطاء متأخرًا فتتسرب استثناءات الوسائط السابقة بلا `ProblemDetails`. الجدول التالي مرجع قرارك اليومي للحيوات، واحفظ قاعدة الاعتماد: العمر الأطول لا يأسر الأقصر.",
          ],
          en: [
            "Choose each service's lifetime with two questions: does it carry state, and is that state safe to share across threads and requests? A stateless computational service fits transient or singleton, a service carrying request context or a unit of work (DbContext) must be scoped exclusively, and a shared cache is a singleton conditional on thread safety. The golden dependency rule: a longer-lived service must never depend on a shorter-lived one; a singleton depending on a stateless transient is practically acceptable but effectively turns it into a singleton, while a singleton depending on a scoped service is a guaranteed captivity disaster. Enable scope validation in development (ValidateScopes) and treat its startup failure as an early design alarm, not an obstacle to disable.",
            "Middleware order is a similarly semantic decision: exception handling first to wrap everything after it, then HTTPS redirection and HSTS, then logging, then CORS, then authentication followed by authorization, then endpoints last. Reverse authentication and authorization and every protected request is rejected because the identity was never built; place error handling late and exceptions from earlier middleware leak without ProblemDetails. The table below is your daily lifetime decision reference; memorize the dependency rule: the longer life must never capture the shorter.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `var builder = WebApplication.CreateBuilder(args);

// Lifetimes chosen deliberately:
builder.Services.AddSingleton<IClock, SystemClock>();        // stateless, app-wide
builder.Services.AddScoped<CourseService>();                  // per-request unit of work
builder.Services.AddTransient<EmailFormatter>();              // cheap, stateless, fresh each time
// builder.Services.AddDbContext<AppDbContext>(...)           // scoped by default: correct

var app = builder.Build();

// Middleware order is semantics, not style:
app.UseExceptionHandler("/error");   // 1. wraps everything below
app.UseHttpsRedirection();           // 2. secure transport first
app.Use(async (context, next) =>     // 3. timing/logging middleware
{
    var start = System.Diagnostics.Stopwatch.GetTimestamp();
    await next(context);
    var ms = System.Diagnostics.Stopwatch.GetElapsedTime(start).TotalMilliseconds;
    Console.WriteLine($"{context.Request.Method} {context.Request.Path} " +
                      $"-> {context.Response.StatusCode} in {ms:F1} ms");
});
app.UseAuthentication();             // 4. who are you?
app.UseAuthorization();              // 5. what may you do? (after authentication!)
app.MapGet("/health", () => TypedResults.Ok(new { status = "ok" }));
app.Run();`,
          explanation: {
            ar: "حيوات مختارة بقاعدة الحالة والمشاركة، ووسائط مرتبة من معالج الأخطاء الخارجي إلى التفويض بعد المصادقة، مع وسيط توقيت مخصص يلف التالي.",
            en: "Lifetimes chosen by the state-and-sharing rule, middleware ordered from the outer exception handler to authorization after authentication, with a custom timing middleware wrapping next.",
          },
          expectedOutput:
            "Each request logs one line such as: GET /health -> 200 in 3.2 ms; unauthenticated calls to protected routes return 401, authenticated but unauthorized return 403.",
        },
        table: {
          title: {
            ar: "جدول قرار: حياة الخدمة في حاوية `DI`",
            en: "Decision table: service lifetime in the DI container",
          },
          headers: {
            ar: ["الخدمة", "الحياة الصحيحة", "لماذا", "خطأ شائع وعاقبته"],
            en: [
              "Service",
              "Correct lifetime",
              "Why",
              "Common mistake and its consequence",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`DbContext` وخدمات وحدة العمل",
                "`Scoped`",
                "سياق واحد لكل طلب يشارك تتبع التغييرات والمعاملة",
                "`Singleton` فيتشارك كل الطلبات سياقًا واحدًا غير آمن خيطيًا وتنهار الطلبات المتزامنة",
              ],
              cellsEn: [
                "DbContext and unit-of-work services",
                "Scoped",
                "One context per request shares change tracking and the transaction",
                "Singleton, so all requests share one non-thread-safe context and concurrent requests collapse",
              ],
            },
            {
              cellsAr: [
                "إعدادات وذاكرة مؤقتة آمنة خيطيًا",
                "`Singleton`",
                "حالة مشتركة مقصودة وإنشاء مكلف يحدث مرة واحدة",
                "`Transient` فيهدر الإنشاء ويفرّغ الذاكرة المؤقتة من فائدتها",
              ],
              cellsEn: [
                "Configuration and thread-safe cache",
                "Singleton",
                "Intentionally shared state and expensive creation happen once",
                "Transient, wasting creation and emptying the cache of its benefit",
              ],
            },
            {
              cellsAr: [
                "منسّق أو حاسبة خفيفة عديمة الحالة",
                "`Transient` أو `Singleton`",
                "لا حالة تُشارك ولا كلفة إنشاء تستحق التخزين",
                "حمل حالة قابلة للتعديل فيها فيتسرب بين الطلبات إن كانت `Singleton`",
              ],
              cellsEn: [
                "Lightweight stateless formatter or calculator",
                "Transient or singleton",
                "No state to share and no creation cost worth caching",
                "Storing mutable state in it, leaking between requests if singleton",
              ],
            },
            {
              cellsAr: [
                "خدمة تعتمد على `DbContext`",
                "`Scoped` حصرًا",
                "لا يجوز أن يعيش المعتمِد أطول من اعتمادياته",
                "`Singleton` يأسر أول `DbContext` فيخدم كل الطلبات بسياق مستهلَك وبيانات مستخدم آخر",
              ],
              cellsEn: [
                "A service depending on DbContext",
                "Scoped exclusively",
                "A dependent must not outlive its dependencies",
                "Singleton captures the first DbContext, serving all requests with a disposed context and another user's data",
              ],
            },
            {
              cellsAr: [
                "عميل `HTTP` خارجي (`HttpClient`)",
                "عبر `IHttpClientFactory`",
                "المصنع يدير تجميع الاتصالات وعمر المعالجات بأمان",
                "`new HttpClient` لكل طلب فيستنزف المنافذ (`Socket Exhaustion`) تحت الحمل",
              ],
              cellsEn: [
                "Outbound HTTP client (HttpClient)",
                "Via IHttpClientFactory",
                "The factory safely manages connection pooling and handler lifetime",
                "new HttpClient per request, exhausting sockets under load",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الخدمة الأسيرة تتسرب بصمت",
            en: "Warning: a captive dependency leaks silently",
          },
          body: {
            ar: "أخطر ما في أسر خدمة `Scoped` داخل `Singleton` أنه قد «يعمل» في الاختبار اليدوي بمستخدم واحد، ثم يخلط بيانات المستخدمين تحت تزامن حقيقي. لا تعطّل تحقق النطاقات أبدًا لإسكات خطأ إقلاع؛ أصلح الحيوات.",
            en: "The worst part of capturing a scoped service inside a singleton is that it may 'work' in manual single-user testing, then mix users' data under real concurrency. Never disable scope validation to silence a startup error; fix the lifetimes.",
          },
        },
      },
      {
        title: {
          ar: "التحقق عند الباب و`ProblemDetails`: رفض نظيف بدل انهيار غامض",
          en: "Validation at the door and ProblemDetails: a clean rejection instead of a vague crash",
        },
        paragraphs: {
          ar: [
            "كل بايت يأتي من الشبكة متهم حتى يثبت العكس: عنوان فارغ، وعدد دروس سالب، وسلسلة من مليون حرف، وحقل إضافي لم تعلنه. التحقق الاحترافي طبقات: قيود مسار ترفض الأنواع الخاطئة، وسمات تحقق على `DTO` تعلن القواعد بجانب الحقول، ومرشح نقطة نهاية (`Endpoint Filter`) ينفذ التحقق قبل دخول المنطق ويرجع `ValidationProblem` بتفاصيل كل حقل مخالِف. بهذا لا يرى منطقك إلا مدخلًا سليمًا، ولا يرى العميل إلا رفضًا `400` مفهومًا قابلًا للعرض على المستخدم حقلًا حقلًا، بدل `500` يقول «حدث خطأ» ويخفي السبب عن الجميع.",
            "وصيغة `ProblemDetails` (المعيار `RFC 9457`) توحّد شكل كل الأخطاء: `type` و`title` و`status` و`detail` وامتداد `errors` للحقول. وحّدها عبر `AddProblemDetails` ومعالج الاستثناءات فتخرج أخطاء التحقق والغياب والانهيار الداخلي كلها بشكل واحد يبرمج ضده العميل مرة واحدة. واحذر تسريب الداخليات: رسالة الاستثناء الخام وتتبع المكدّس معلومة للمهاجم وخجل للمستخدم؛ سجّل التفاصيل داخليًا برقم تتبع (`traceId`) وأرجع للعميل وصفًا آمنًا يحمل الرقم نفسه ليربط الدعم بين شكوى المستخدم وسجلاتك.",
          ],
          en: [
            "Every byte from the network is suspect until proven otherwise: an empty title, a negative lesson count, a million-character string, an extra field you never declared. Professional validation is layered: route constraints reject wrong types, validation attributes on the DTO declare rules beside the fields, and an endpoint filter runs validation before logic is entered, returning a ValidationProblem with details for every offending field. Your logic then sees only valid input, and the client sees only an understandable 400 rejection displayable field by field, instead of a 500 saying 'something went wrong' and hiding the cause from everyone.",
            "The ProblemDetails format (RFC 9457) unifies every error's shape: type, title, status, detail, and an errors extension for fields. Unify it through AddProblemDetails and the exception handler so validation, not-found, and internal failures all emerge in one shape the client programs against once. And beware leaking internals: raw exception messages and stack traces are intelligence for an attacker and embarrassment for the user; log details internally with a traceId and return a safe description carrying the same id so support can connect a user's complaint to your logs.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.ComponentModel.DataAnnotations;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddProblemDetails();
var app = builder.Build();
app.UseExceptionHandler();

app.MapPost("/api/courses", (CreateCourseRequest request) =>
    TypedResults.Created("/api/courses/2",
        new CourseDto(2, request.Title, request.Lessons)))
   .AddEndpointFilter(async (context, next) =>
   {
       var request = context.GetArgument<CreateCourseRequest>(0);
       var results = new List<ValidationResult>();
       var valid = Validator.TryValidateObject(
           request, new ValidationContext(request), results, true);
       if (!valid)
       {
           var errors = results
               .GroupBy(r => r.MemberNames.FirstOrDefault() ?? "")
               .ToDictionary(g => g.Key, g => g.Select(r => r.ErrorMessage!).ToArray());
           return TypedResults.ValidationProblem(errors);
       }
       return await next(context);
   });

app.Run();

public record CreateCourseRequest(
    [Required, StringLength(120, MinimumLength = 3)] string Title,
    [Range(1, 500)] int Lessons);
public record CourseDto(int Id, string Title, int Lessons);`,
          explanation: {
            ar: "قواعد التحقق معلنة على الـ`DTO` نفسه، ومرشح نقطة النهاية ينفذها قبل المنطق ويرجع أخطاء حقول بصيغة `ProblemDetails` القياسية.",
            en: "Validation rules declared on the DTO itself, and an endpoint filter enforcing them before the logic, returning field errors in standard ProblemDetails form.",
          },
          expectedOutput:
            'POST {"title":"","lessons":-3} returns 400 with errors for Title and Lessons; a valid body returns 201.',
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمني: التحقق على الخادم دائمًا، ولو تحققت الواجهة",
            en: "Security: always validate on the server, even if the UI validates",
          },
          body: {
            ar: "تحقق المتصفح تجربة استخدام، لا حماية؛ المهاجم يرسل الطلب مباشرة متجاوزًا واجهتك كلها. كل قاعدة لا يفرضها الخادم غير موجودة أمنيًا.",
            en: "Browser validation is user experience, not protection; an attacker sends requests directly, bypassing your UI entirely. Any rule the server does not enforce does not exist security-wise.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: خدمة `Singleton` تعتمد على `Scoped` فتأسرها",
          en: "Pitfall: a singleton depending on a scoped service captures it",
        },
        body: {
          ar: "النتيجة سياق أول طلب يخدم الجميع: بيانات تتسرب بين المستخدمين وأخطاء «سياق مستهلَك» عشوائية. القاعدة: عمر المعتمِد لا يتجاوز عمر اعتمادياته، وتحقق النطاقات في التطوير صديقك لا عدوك.",
          en: "The result is the first request's context serving everyone: data leaking between users and random 'disposed context' errors. The rule: a dependent's lifetime never exceeds its dependencies', and development scope validation is your friend, not your enemy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: ترتيب وسائط مقلوب يرفض كل شيء أو يفتح كل شيء",
          en: "Pitfall: inverted middleware order rejecting everything or opening everything",
        },
        body: {
          ar: "`UseAuthorization` قبل `UseAuthentication` يعني حكمًا على هوية غير موجودة فتُرفض الطلبات المشروعة، ومعالج أخطاء متأخر يعني استثناءات بلا صيغة موحدة. الترتيب: أخطاء، `HTTPS`، تسجيل، `CORS`، مصادقة، تفويض، نقاط نهاية.",
          en: "UseAuthorization before UseAuthentication means judging a nonexistent identity so legitimate requests are rejected, and a late error handler means exceptions without a unified format. The order: errors, HTTPS, logging, CORS, authentication, authorization, endpoints.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: إرجاع كيانات قاعدة البيانات وتسريب الاستثناءات الخام",
          en: "Security pitfall: returning database entities and leaking raw exceptions",
        },
        body: {
          ar: "الكيان يحمل حقولًا داخلية قد تخرج للعالم مع كل خاصية تضيفها، ورسالة الاستثناء الخام تكشف بنيتك الداخلية. أرجع `DTO` معلنًا صراحة، وسجّل التفاصيل داخليًا، وأعد `ProblemDetails` آمنًا برقم تتبع.",
          en: "An entity carries internal fields that leak to the world with every property you add, and raw exception messages reveal your internals. Return an explicitly declared DTO, log details internally, and send safe ProblemDetails with a trace id.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: واجهة مهام كاملة بالحيوات والتحقق الصحيحين",
          en: "Exercise 1: a complete tasks API with correct lifetimes and validation",
        },
        prompt: {
          ar: "ابنِ واجهة `Minimal API` لإدارة مهام: خدمة `Scoped` تخزن المهام، وساعة `Singleton`، ونقاط `GET` و`POST` و`DELETE` بنتائج مكتوبة الأنواع، وتحقق من عنوان المهمة وأولويتها يرجع `400` بتفاصيل حقول، وملخصات `OpenAPI` لكل نقطة.",
          en: "Build a minimal API for managing tasks: a scoped service storing tasks, a singleton clock, GET/POST/DELETE endpoints with typed results, validation of task title and priority returning 400 with field details, and OpenAPI summaries for every endpoint.",
        },
        requirements: {
          ar: [
            "حيوات معلنة بوعي: مخزن المهام `Scoped` والساعة `Singleton`، مع تعليق يبرر كل اختيار.",
            "إنشاء يرجع `201` مع `Location`، وحذف غائب يرجع `404`، ومدخل فاسد يرجع `400` بأخطاء حقول.",
            "`CancellationToken` يمر إلى الخدمة، ولا كيان داخلي يخرج؛ `DTO` فقط.",
          ],
          en: [
            "Lifetimes declared deliberately: task store scoped, clock singleton, with a comment justifying each choice.",
            "Creation returns 201 with Location, deleting a missing task returns 404, invalid input returns 400 with field errors.",
            "CancellationToken flows into the service, and no internal entity escapes; DTOs only.",
          ],
        },
        hint: {
          ar: "ابدأ بهيكل الدرس نفسه وبدّل الدورات بمهام؛ مرشح التحقق واحد يعاد استخدامه على نقاط الكتابة.",
          en: "Start from this lesson's skeleton and swap courses for tasks; one validation filter reused on write endpoints.",
        },
        solution: {
          language: "csharp",
          code: `using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http.HttpResults;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IClock, SystemClock>(); // stateless: app-wide
builder.Services.AddScoped<TaskService>();             // per-request unit of work
builder.Services.AddProblemDetails();
var app = builder.Build();
app.UseExceptionHandler();

var tasks = app.MapGroup("/api/tasks").WithTags("Tasks");
tasks.MapGet("/", (TaskService s) => TypedResults.Ok(s.All()))
     .WithSummary("List tasks");
tasks.MapPost("/", (CreateTaskRequest r, TaskService s, IClock clock) =>
    {
        var created = s.Add(r, clock.UtcNow);
        return TypedResults.Created($"/api/tasks/{created.Id}", created);
    })
    .AddEndpointFilter(ValidationFilter<CreateTaskRequest>)
    .WithSummary("Create a task");
tasks.MapDelete("/{id:int}", Results<NoContent, NotFound> (int id, TaskService s) =>
    s.Remove(id) ? TypedResults.NoContent() : TypedResults.NotFound())
    .WithSummary("Delete a task");
app.Run();

static async ValueTask<object?> ValidationFilter<T>(
    EndpointFilterInvocationContext context, EndpointFilterDelegate next)
{
    var request = context.GetArgument<T>(0);
    var results = new List<ValidationResult>();
    if (!Validator.TryValidateObject(request!, new ValidationContext(request!), results, true))
    {
        var errors = results.GroupBy(r => r.MemberNames.FirstOrDefault() ?? "")
            .ToDictionary(g => g.Key, g => g.Select(r => r.ErrorMessage!).ToArray());
        return TypedResults.ValidationProblem(errors);
    }
    return await next(context);
}

public record TaskDto(int Id, string Title, int Priority, DateTimeOffset CreatedAt);
public record CreateTaskRequest(
    [Required, StringLength(200, MinimumLength = 3)] string Title,
    [Range(1, 5)] int Priority);
public interface IClock { DateTimeOffset UtcNow { get; } }
public sealed class SystemClock : IClock { public DateTimeOffset UtcNow => DateTimeOffset.UtcNow; }
public sealed class TaskService
{
    private static readonly List<TaskDto> Store = [];
    public IReadOnlyList<TaskDto> All() => Store;
    public TaskDto Add(CreateTaskRequest r, DateTimeOffset now)
    {
        var dto = new TaskDto(Store.Count + 1, r.Title, r.Priority, now);
        Store.Add(dto);
        return dto;
    }
    public bool Remove(int id) => Store.RemoveAll(t => t.Id == id) > 0;
}`,
          explanation: {
            ar: "الحيوات مبررة بالحالة والمشاركة، والتحقق مرشح قابل لإعادة الاستخدام، والنتائج المكتوبة تجعل كل استجابة محتملة عقدًا معلنًا في التوقيع والوثيقة.",
            en: "Lifetimes justified by state and sharing, validation as a reusable filter, and typed results making every possible response a contract declared in signature and document.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شخّص ثلاث أعطال إنتاج صامتة",
          en: "Exercise 2: diagnose three silent production failures",
        },
        prompt: {
          ar: "ثلاثة أعطال: مستخدم يرى بيانات مستخدم آخر أحيانًا، وكل الطلبات المحمية ترجع `403` رغم رموز صحيحة، ومدخلات فاسدة تصل لقاعدة البيانات. حدّد سبب كل عطل من مفاهيم الدرس وإصلاحه، ثم اكتب الإعداد الصحيح كاملًا.",
          en: "Three failures: a user sometimes sees another user's data, all protected requests return 403 despite valid tokens, and invalid input reaches the database. Identify each cause from this lesson's concepts and its fix, then write the complete correct setup.",
        },
        requirements: {
          ar: [
            "ربط تسرب البيانات بخدمة أسيرة: `Singleton` يعتمد على `Scoped`، وإصلاحه بتقصير عمر المعتمِد.",
            "ربط `403` الشامل بعكس ترتيب المصادقة والتفويض، وإصلاحه بالترتيب الصحيح.",
            "ربط وصول الفساد بغياب تحقق خادمي، وإصلاحه بمرشح تحقق قبل المنطق.",
          ],
          en: [
            "Connect data leakage to a captive dependency: singleton depending on scoped, fixed by shortening the dependent's lifetime.",
            "Connect universal 403 to reversed authentication/authorization order, fixed by correct ordering.",
            "Connect corruption reaching storage to missing server validation, fixed by a validation filter before the logic.",
          ],
        },
        hint: {
          ar: "الأعطال الثلاثة من ثلاثة مفاهيم الدرس: حياة، ترتيب، تحقق. لا عطل منها في منطق العمل نفسه.",
          en: "The three failures come from the lesson's three concepts: lifetime, order, validation. None is in the business logic itself.",
        },
        solution: {
          language: "csharp",
          code: `// Diagnosis:
// 1) Data leak  -> captive dependency: a Singleton captured a Scoped
//    service (first request's context served everyone).
// 2) Universal 403 -> UseAuthorization ran before UseAuthentication,
//    judging an identity that was never built.
// 3) Corrupt input stored -> no server-side validation filter.
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<ReportService>();   // FIX 1: dependent is scoped,
                                               // never longer-lived than deps
builder.Services.AddProblemDetails();
var app = builder.Build();

app.UseExceptionHandler();
app.UseHttpsRedirection();
app.UseAuthentication();                       // FIX 2: who are you, first
app.UseAuthorization();                        //        then what may you do
app.MapPost("/api/reports", (CreateReportRequest r, ReportService s) =>
        TypedResults.Created("/api/reports/1", s.Create(r)))
   .AddEndpointFilter(async (context, next) => // FIX 3: validate at the door
   {
       var request = context.GetArgument<CreateReportRequest>(0);
       return string.IsNullOrWhiteSpace(request.Title)
           ? TypedResults.ValidationProblem(
               new Dictionary<string, string[]> { ["Title"] = ["Title is required."] })
           : await next(context);
   })
   .RequireAuthorization();
app.Run();

public record CreateReportRequest(string Title);
public sealed class ReportService
{
    public object Create(CreateReportRequest r) => new { title = r.Title };
}`,
          explanation: {
            ar: "كل إصلاح في طبقته الصحيحة: حياة الخدمة، ترتيب الوسائط، مرشح التحقق؛ منطق العمل نفسه لم يتغير لأنه لم يكن موضع العطل أصلًا.",
            en: "Each fix sits in its correct layer: service lifetime, middleware order, validation filter; the business logic itself is unchanged because it was never the fault site.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Minimal APIs` اختصار احتفال لا قدرة: مسارات مجمعة ونتائج مكتوبة الأنواع وعقد صريح في كل توقيع.",
      "حياة الخدمة قرار حالة ومشاركة: `Scoped` لوحدة العمل، و`Singleton` للمشترك الآمن خيطيًا، والأطول عمرًا لا يأسر الأقصر أبدًا.",
      "ترتيب الوسائط دلالة: أخطاء ثم `HTTPS` ثم تسجيل ثم مصادقة فتفويض ثم نقاط نهاية؛ عكس أي زوج يغيّر السلوك.",
      "التحقق على الخادم عند الباب، والرفض `400` بتفاصيل حقول بصيغة `ProblemDetails`، ولا استثناءات خام تتسرب للعميل.",
      "وثيقة `OpenAPI` تولّد من الشيفرة نفسها فلا تكذب أبدًا، والـ`DTO` المعلن هو العقد بينما الكيانات الداخلية تتطور بحرية خلفه.",
    ],
    takeawaysEn: [
      "Minimal APIs abbreviate ceremony, not capability: grouped routes, typed results, and an explicit contract in every signature.",
      "Service lifetime is a state-and-sharing decision: scoped for unit of work, singleton for thread-safe shared state, and the longer life never captures the shorter.",
      "Middleware order is semantics: errors, HTTPS, logging, authentication then authorization, then endpoints; reversing any pair changes behavior.",
      "Validate on the server at the door, reject with 400 and field details in ProblemDetails form, and never leak raw exceptions to clients.",
      "The OpenAPI document is generated from the code itself so it never lies, and the declared DTO is the contract while internal entities evolve freely behind it.",
    ],
    glossary: [
      {
        term: "Minimal APIs",
        definition: {
          ar: "أسلوب `ASP.NET Core` لتعريف نقاط نهاية `HTTP` بدوال ومسارات مباشرة دون طبقة متحكمات، مع ربط تلقائي وحقن تبعيات ونتائج مكتوبة الأنواع.",
          en: "The ASP.NET Core style for defining HTTP endpoints with direct functions and routes, without a controller layer, with automatic binding, dependency injection, and typed results.",
        },
      },
      {
        term: "Dependency Injection (DI)",
        definition: {
          ar: "نمط تعلن فيه الطبقة حاجتها في المُنشئ أو المعاملات وتترك حاوية الإطار تبني شجرة التبعيات، فينفصل الاستخدام عن الإنشاء ويصبح الاختبار ممكنًا.",
          en: "A pattern where a layer declares its needs in constructor or parameters and the framework container builds the dependency tree, separating use from creation and enabling testing.",
        },
      },
      {
        term: "Service Lifetime",
        definition: {
          ar: "مدة حياة نسخة الخدمة في الحاوية: `Transient` لكل حقن، و`Scoped` لكل طلب، و`Singleton` لعمر التطبيق؛ واختيارها الخاطئ يسبب أسرًا وتسربًا.",
          en: "How long a service instance lives in the container: transient per injection, scoped per request, singleton for the application; wrong choices cause captivity and leaks.",
        },
      },
      {
        term: "Middleware Pipeline",
        definition: {
          ar: "سلسلة مكونات مرتبة يعبرها كل طلب ذهابًا وعودة، تحمل الاهتمامات العابرة كالتسجيل والمصادقة ومعالجة الأخطاء، وترتيبها جزء من دلالتها.",
          en: "An ordered chain of components every request crosses in both directions, carrying cross-cutting concerns such as logging, authentication, and error handling; its order is part of its meaning.",
        },
      },
      {
        term: "ProblemDetails",
        definition: {
          ar: "صيغة قياسية (`RFC 9457`) لتمثيل أخطاء `HTTP` بحقول موحدة وأخطاء حقول مفصلة، تبرمج ضدها العملاء مرة واحدة بدل أشكال متفرقة.",
          en: "A standard format (RFC 9457) for representing HTTP errors with unified fields and detailed field errors, which clients program against once instead of scattered shapes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-aspnet-core-minimal-apis-demo.js
// Simulates DI lifetimes, middleware order, and validation at the door.

// --- DI container with lifetimes ---
let nextId = 0;
const container = {
  singletons: new Map(),
  register(name, lifetime, factory) { this[name] = { lifetime, factory }; },
  resolve(name, requestScope) {
    const reg = this[name];
    if (reg.lifetime === "singleton") {
      if (!this.singletons.has(name)) this.singletons.set(name, reg.factory());
      return this.singletons.get(name);
    }
    if (reg.lifetime === "scoped") {
      if (!requestScope.has(name)) requestScope.set(name, reg.factory());
      return requestScope.get(name);
    }
    return reg.factory(); // transient: fresh every time
  },
};
container.register("clock", "singleton", () => ({ id: ++nextId, kind: "clock" }));
container.register("dbContext", "scoped", () => ({ id: ++nextId, kind: "dbContext" }));
container.register("formatter", "transient", () => ({ id: ++nextId, kind: "formatter" }));

for (const user of ["alice", "bob"]) {
  const scope = new Map(); // one scope per HTTP request
  const ctx1 = container.resolve("dbContext", scope);
  const ctx2 = container.resolve("dbContext", scope);
  console.log(user, "scoped same within request:", ctx1.id === ctx2.id,
    "| singleton clock id:", container.resolve("clock", scope).id,
    "| transient ids:", container.resolve("formatter", scope).id,
    container.resolve("formatter", scope).id);
}
console.log("captive dependency warning: a singleton holding a scoped",
  "dbContext would serve alice's context to bob.");

// --- Middleware pipeline: onion order ---
function pipeline(layers, handler) {
  return layers.reduceRight((next, layer) => () => layer(next), handler);
}
const run = pipeline([
  (next) => { console.log("1 exception-handler: enter"); next(); console.log("1 exception-handler: exit"); },
  (next) => { console.log("2 authentication: identity built"); next(); },
  (next) => { console.log("3 authorization: permission checked"); next(); },
], () => console.log("4 endpoint: logic runs"));
run();

// --- Validation at the door ---
function createCourse(body) {
  const errors = {};
  if (!body.title || body.title.length < 3) errors.Title = ["Title is required (min 3)."];
  if (!(body.lessons >= 1 && body.lessons <= 500)) errors.Lessons = ["Lessons must be 1-500."];
  if (Object.keys(errors).length > 0)
    return { status: 400, problem: { title: "Validation failed", status: 400, errors } };
  return { status: 201, location: "/api/courses/2", body };
}
console.log(JSON.stringify(createCourse({ title: "", lessons: -3 })));
console.log(JSON.stringify(createCourse({ title: "C# APIs", lessons: 21 })));`,
    quiz: [
      {
        questionAr:
          "خدمة تقارير مسجلة `Singleton` تعتمد في مُنشئها على `DbContext` المسجل `Scoped`، وتعمل في اختبارك اليدوي بمستخدم واحد. ماذا يحدث تحت طلبات متزامنة حقيقية؟",
        questionEn:
          "A reports service registered as singleton depends in its constructor on a scoped DbContext, and works in your manual single-user test. What happens under real concurrent requests?",
        optionsAr: [
          "خدمة أسيرة: سياق أول طلب يخدم الجميع، فتتسرب البيانات بين المستخدمين وتنهار الطلبات المتزامنة على سياق غير آمن خيطيًا",
          "لا شيء؛ الحاوية تنشئ `DbContext` جديدًا لكل طلب تلقائيًا رغم الأسر",
          "تتحول الخدمة تلقائيًا إلى `Scoped` عند أول طلب متزامن",
          "ينهار التطبيق عند الإقلاع دائمًا في كل البيئات فلا يصل للإنتاج",
        ],
        optionsEn: [
          "A captive dependency: the first request's context serves everyone, leaking data between users and collapsing concurrent requests on a non-thread-safe context",
          "Nothing; the container creates a fresh DbContext per request automatically despite the capture",
          "The service automatically becomes scoped at the first concurrent request",
          "The app always crashes at startup in every environment, so it never reaches production",
        ],
        answer: 0,
        explanationAr:
          "الأطول عمرًا أسر الأقصر: نسخة الطلب الأول بقيت حية في الـ`Singleton` وخدمت كل الطلبات اللاحقة، وهو تسرب صامت لا يظهر بمستخدم واحد.",
        explanationEn:
          "The longer life captured the shorter: the first request's instance stayed alive inside the singleton and served every later request, a silent leak invisible with one user.",
      },
      {
        questionAr:
          "كل الطلبات المحمية ترجع `403` رغم رموز مصادقة صحيحة، وبعد مراجعة الشيفرة وجدت `UseAuthorization` قبل `UseAuthentication`. لماذا هذا هو السبب؟",
        questionEn:
          "All protected requests return 403 despite valid authentication tokens, and reviewing the code you find UseAuthorization before UseAuthentication. Why is this the cause?",
        optionsAr: [
          "لأن التفويض يستهلك الرمز فلا يصل للمصادقة",
          "لأن التفويض يحكم على هوية لم تُبنَ بعد، فيرى مستخدمًا مجهولًا بلا صلاحيات ويرفض كل شيء",
          "لأن ترتيب الوسائط يؤثر في الأداء فقط لا في القرارات",
          "لأن `403` تعني أن الرمز منتهٍ دائمًا مهما كان الترتيب",
        ],
        optionsEn: [
          "Because authorization consumes the token so it never reaches authentication",
          "Because authorization judges an identity not yet built, sees an anonymous user with no permissions, and rejects everything",
          "Because middleware order affects only performance, not decisions",
          "Because 403 always means the token is expired regardless of order",
        ],
        answer: 1,
        explanationAr:
          "المصادقة تجيب «من أنت؟» وتبني الهوية، والتفويض يجيب «ماذا يحق لك؟» اعتمادًا عليها؛ عكس الترتيب حكم بلا هوية.",
        explanationEn:
          "Authentication answers 'who are you?' and builds the identity; authorization answers 'what may you do?' based on it; reversed order is judgment without identity.",
      },
      {
        questionAr:
          'عميل يرسل `POST` بجسم `{"title":"","lessons":-3}` إلى واجهتك. ما الاستجابة الاحترافية الصحيحة ولماذا؟',
        questionEn:
          'A client sends POST with body {"title":"","lessons":-3} to your API. What is the correct professional response and why?',
        optionsAr: [
          "`200` مع رسالة خطأ في الجسم ليعرضها العميل",
          "`500` لأن القيم غير المتوقعة استثناء داخلي",
          "`400` بصيغة `ProblemDetails` تحمل أخطاء كل حقل، لأن المدخل فاسد ولم يصل المنطق أصلًا",
          "قبول الطلب وتصحيح القيم صامتًا إلى قيم افتراضية",
        ],
        optionsEn: [
          "200 with an error message in the body for the client to display",
          "500 because unexpected values are an internal exception",
          "400 in ProblemDetails form carrying each field's errors, because the input is invalid and never reached the logic",
          "Accept the request and silently correct values to defaults",
        ],
        answer: 2,
        explanationAr:
          "المدخل الفاسد خطأ عميل لا خادم: `400` بتفاصيل حقول قابلة للعرض، والتحقق عند الباب يمنع وصول الفساد للمنطق وقاعدة البيانات.",
        explanationEn:
          "Invalid input is a client error, not a server one: 400 with displayable field details, and validation at the door keeps corruption from logic and database.",
      },
      {
        questionAr:
          "لماذا يُفضَّل `TypedResults` مع إعلان `Results<Ok<CourseDto>, NotFound>` على إرجاع `IResult` عام من نقطة النهاية؟",
        questionEn:
          "Why prefer TypedResults with a declared Results<Ok<CourseDto>, NotFound> over returning a generic IResult from an endpoint?",
        optionsAr: [
          "لأنه أسرع في التنفيذ بفارق كبير دائمًا",
          "لأنه يلغي الحاجة إلى التحقق من المدخلات",
          "لأنه يحوّل الواجهة إلى `GraphQL` تلقائيًا",
          "لأن الاستجابات المحتملة تصبح عقدًا صريحًا يتحقق منه المترجم ويقرأه مولّد `OpenAPI` والقارئ دون فتح الجسم",
        ],
        optionsEn: [
          "Because it is always dramatically faster at runtime",
          "Because it removes the need for input validation",
          "Because it converts the API to GraphQL automatically",
          "Because possible responses become an explicit contract checked by the compiler and read by the OpenAPI generator and the reader without opening the body",
        ],
        answer: 3,
        explanationAr:
          "القيمة عقدية لا أدائية: توقيع يعلن كل مخرج محتمل، فيمنع المترجم مخرجًا غير معلن وتخرج الوثيقة دقيقة من الشيفرة نفسها.",
        explanationEn:
          "The value is contractual, not performance: a signature declaring every possible outcome, so the compiler forbids undeclared returns and documentation emerges accurately from the code itself.",
      },
    ],
  },
  {
    slug: "csharp-ef-core-data-access",
    titleAr:
      "الوصول إلى البيانات بـ`EF Core`: `DbContext` والعلاقات والترحيلات وتتبع التغييرات و`AsNoTracking` ومشكلة `N+1`",
    titleEn:
      "Data access with EF Core: DbContext, relationships, migrations, change tracking, AsNoTracking, and the N+1 problem",
    summaryAr:
      "الواجهة بلا بيانات مسرح فارغ، و`Entity Framework Core` هو الجسر القياسي بين كائنات `C#` وقواعد البيانات العلائقية في منظومة `.NET`. في هذا الدرس نبني طبقة بيانات إنتاجية كاملة: نعرّف الكيانات وعلاقاتها ونضبطها بـ`Fluent API` بدل الاعتماد على الاصطلاحات الصامتة، وننشئ `DbContext` بحياة `Scoped` صحيحة كوحدة عمل واحدة لكل طلب، ونولّد الترحيلات (`Migrations`) ونطبّقها بانضباط لا يكسر بيانات الإنتاج، ونكتب استعلامات `LINQ` تترجم إلى `SQL` فعال مع إسقاط (`Projection`) إلى `DTO` بدل سحب كيانات كاملة، ونفهم تتبع التغييرات (`Change Tracking`) ومتى نعطّله بـ`AsNoTracking` لقراءات أسرع وأخف، ونصطاد مشكلة `N+1` الشهيرة التي تحوّل صفحة واحدة إلى مئات الاستعلامات. القاعدة الحاكمة طوال الدرس: `EF Core` يخفي `SQL` عن عينيك لا عن قاعدة بياناتك، فمن لا يراقب ما يُولَّد يدفع ثمنه أداءً في الإنتاج.",
    summaryEn:
      "An API without data is an empty stage, and Entity Framework Core is the standard bridge between C# objects and relational databases in the .NET ecosystem. In this lesson we build a complete production data layer: define entities and their relationships configured with the Fluent API instead of relying on silent conventions, create a DbContext with correct scoped lifetime as one unit of work per request, generate migrations and apply them with discipline that never breaks production data, write LINQ queries that translate into efficient SQL with projection to DTOs instead of pulling whole entities, understand change tracking and when to disable it with AsNoTracking for faster lighter reads, and hunt the famous N+1 problem that turns one page into hundreds of queries. The governing rule throughout: EF Core hides SQL from your eyes, not from your database, and whoever does not watch what is generated pays for it in production performance.",
    duration: "80 دقيقة",
    source: "https://learn.microsoft.com/en-us/ef/core/",
    prerequisitesAr: [
      "درس `ASP.NET Core` السابق: تسجيل الخدمات وحيواتها، لأن `DbContext` خدمة `Scoped` تُحقن في نقاط النهاية والخدمات.",
      "أساسيات قواعد البيانات العلائقية: الجداول والمفاتيح الأساسية والخارجية والفهارس والمعاملات (`Transactions`)، فـ`EF Core` يترجم إليها لا يلغيها.",
      "`LINQ` من الوحدات السابقة: `Where` و`Select` و`OrderBy` والتجميع، لأن استعلامات `EF Core` تعبيرات `LINQ` تُترجم إلى `SQL`.",
    ],
    prerequisitesEn: [
      "The previous ASP.NET Core lesson: service registration and lifetimes, because DbContext is a scoped service injected into endpoints and services.",
      "Relational database fundamentals: tables, primary and foreign keys, indexes, and transactions; EF Core translates to them, it does not abolish them.",
      "LINQ from previous units: Where, Select, OrderBy, and aggregation, because EF Core queries are LINQ expressions translated into SQL.",
    ],
    objectivesAr: [
      "تعريف كيانات وعلاقات (واحد-لكثير وكثير-لكثير) وضبطها بـ`Fluent API` في `OnModelCreating`: مفاتيح وقيود وفهارس وسلوك حذف صريح.",
      "إنشاء `DbContext` وتسجيله `Scoped` واستخدامه وحدة عمل: إضافة وتعديل وحذف ثم `SaveChangesAsync` واحد ذري لكل عملية.",
      "توليد الترحيلات ومراجعة `SQL` الناتج قبل التطبيق، وفهم خطر الترحيلات المدمرة على بيانات الإنتاج.",
      "كتابة استعلامات فعالة: إسقاط إلى `DTO`، وترقيم صفحات على الخادم، و`AsNoTracking` للقراءات، وتجنب سحب أعمدة وصفوف لا تحتاجها.",
      "تشخيص مشكلة `N+1` من سجلات `SQL` وعلاجها بـ`Include` أو الإسقاط، وقياس الفرق بعدد الاستعلامات لا بالإحساس.",
    ],
    objectivesEn: [
      "Define entities and relationships (one-to-many, many-to-many) configured with the Fluent API in OnModelCreating: keys, constraints, indexes, and explicit delete behavior.",
      "Create a DbContext registered as scoped and use it as a unit of work: add, modify, delete, then one atomic SaveChangesAsync per operation.",
      "Generate migrations and review the resulting SQL before applying, understanding the danger of destructive migrations on production data.",
      "Write efficient queries: projection to DTOs, server-side paging, AsNoTracking for reads, and avoiding pulling columns and rows you do not need.",
      "Diagnose the N+1 problem from SQL logs and cure it with Include or projection, measuring the difference in query count, not by feeling.",
    ],
    explanationAr: [
      "**`DbContext` هو وحدة العمل ومدير الجلسة معًا**: يمثل جلسة واحدة مع قاعدة البيانات، يحمل مجموعات الكيانات (`DbSet<T>`)، ويتتبع كل كيان قرأته أو أضفته، وعند `SaveChangesAsync` يحسب الفروق ويولّد أوامر `INSERT` و`UPDATE` و`DELETE` وينفذها في معاملة واحدة ذرية: تنجح كلها أو تتراجع كلها. لهذا حياة `Scoped` هي الصحيحة الوحيدة في واجهة ويب: سياق واحد لكل طلب يشارك تتبعه ومعاملته، ويُستهلك بنهاية الطلب. سياق يعيش طويلًا (`Singleton` أو محفوظ في حقل ثابت) يتراكم فيه التتبع فيبطأ ويقدّم بيانات قديمة وينهار تحت التزامن لأنه غير آمن خيطيًا إطلاقًا. وكل عملية منطقية واحدة — إنشاء طلب ببنوده مثلًا — يجب أن تنتهي بحفظ واحد، لا حفظ بعد كل سطر يترك قاعدة البيانات في حالة نصف مكتملة عند أول فشل.",
      "النموذج يُبنى من الكيانات وعلاقاتها، والضبط الصريح بـ**`Fluent API`** في `OnModelCreating` يتفوق على الاصطلاحات والسمات لأنه يجمع قرارات المخطط في مكان واحد قابل للمراجعة: طول السلسلة الأقصى، والدقة العشرية للمال، والفهرس الفريد على البريد، وسلوك الحذف عند حذف الأب (`Cascade` أو `Restrict` أو `SetNull`) — قرار خطير إن تُرك لاصطلاح صامت قد يمسح تاريخًا كاملًا بحذف واحد. العلاقات تُعرَّف بخصائص تنقل (`Navigation Properties`) ومفاتيح خارجية صريحة، والكثير-لكثير إما ضمني أو بكيان رابط صريح حين تحمل العلاقة بيانات إضافية كتاريخ التسجيل. القاعدة: كل قيد يهم عملك اكتبه صريحًا في النموذج، فالمخطط الناتج عقد بياناتك الحقيقي، والاصطلاحات تخمينات قد تصيب وقد تخطئ بصمت.",
      "**الترحيلات** هي تاريخ مخططك المُصدَّر: كل تغيير في النموذج يولّد ترحيلًا بملفي `Up` و`Down` وشيفرة لقطة (`Snapshot`)، يُراجع في طلب السحب كأي شيفرة، ويُطبَّق على البيئات بترتيب حتمي. الانضباط الإنتاجي ثلاثي: اقرأ `SQL` المولّد قبل التطبيق خاصة عند إعادة تسمية عمود قد تُترجم حذفًا وإضافة يفقدان البيانات، ولا تعدّل ترحيلًا طُبّق على بيئة مشتركة بل أضف ترحيلًا تصحيحيًا جديدًا، وخطط للتغييرات الكاسرة على مراحل (إضافة عمود جديد، تعبئته، تحويل القراءة إليه، حذف القديم لاحقًا) حتى لا يتوقف النشر المتدحرج. في التطوير المحلي `dotnet ef migrations add` و`database update` يكفيان، وفي الإنتاج تُطبَّق الترحيلات خطوة نشر مدروسة بنسخة احتياطية، لا سحرًا عند إقلاع التطبيق بلا رقابة.",
      "أداء `EF Core` يُصنع في الاستعلامات لا في الإعدادات: **الإسقاط** بـ`Select` إلى `DTO` يسحب الأعمدة المطلوبة فقط ويتجنب تتبع كيانات كاملة، و**`AsNoTracking`** يعطّل تتبع التغييرات في قراءات العرض فيخفف الذاكرة والزمن لأنك لن تحفظ هذه الكيانات أصلًا، و**الترقيم على الخادم** بـ`Skip` و`Take` مع ترتيب حتمي يمنع سحب جدول كامل لعرض عشرين صفًا. والعدو الأشهر **مشكلة `N+1`**: استعلام يجلب مئة دورة ثم استعلام إضافي لكل دورة لجلب دروسها لأن خاصية التنقل لم تُحمَّل، فينهار الأداء خطيًا مع البيانات وتبدو الصفحة سليمة في تطوير بثلاثة صفوف. علاجها تحميل صريح بـ`Include` أو إسقاط يجمع ما تحتاجه في استعلام واحد، وتشخيصها بمراقبة سجلات `SQL` في التطوير وعدّ الاستعلامات لكل طلب. وتذكّر أن `LINQ` الذي لا يترجم إلى `SQL` قد يُقيَّم على العميل بصمت فيسحب الجدول كله لذاكرتك؛ راقب التحذيرات ولا تضع دوال `C#` خاصة داخل `Where` تتوقع ترجمتها.",
    ],
    explanationEn: [
      "**DbContext is both unit of work and session manager**: it represents one session with the database, holds entity sets (DbSet<T>), tracks every entity you read or added, and at SaveChangesAsync computes the differences, generates INSERT, UPDATE, and DELETE commands, and executes them in one atomic transaction: all succeed or all roll back. That is why scoped is the only correct lifetime in a web API: one context per request sharing its tracking and transaction, disposed at request end. A long-lived context (singleton or held in a static field) accumulates tracking, slows down, serves stale data, and collapses under concurrency because it is not thread-safe at all. And one logical operation—creating an order with its lines, say—must end with one save, not a save after every line leaving the database half-finished at the first failure.",
      "The model is built from entities and their relationships, and explicit configuration with the **Fluent API** in OnModelCreating beats conventions and attributes because it gathers schema decisions in one reviewable place: maximum string length, decimal precision for money, a unique index on email, and delete behavior when a parent is deleted (Cascade, Restrict, or SetNull)—a dangerous decision if left to a silent convention that may wipe a whole history with one delete. Relationships are declared with navigation properties and explicit foreign keys, and many-to-many is either implicit or an explicit join entity when the relationship carries extra data such as enrollment date. The rule: write every constraint your business cares about explicitly in the model, because the resulting schema is your real data contract, and conventions are guesses that may hit or silently miss.",
      "**Migrations** are your schema's versioned history: each model change generates a migration with Up and Down methods and a snapshot, reviewed in the pull request like any code, applied to environments in deterministic order. Production discipline is threefold: read the generated SQL before applying, especially when renaming a column that may translate into drop-and-add losing data; never edit a migration already applied to a shared environment, add a new corrective one instead; and plan breaking changes in stages (add new column, backfill it, switch reads to it, drop the old later) so rolling deployment never stops. Locally, dotnet ef migrations add and database update suffice; in production, migrations apply as a deliberate deployment step with a backup, not as unsupervised magic at application startup.",
      "EF Core performance is made in queries, not settings: **projection** with Select into a DTO pulls only needed columns and avoids tracking whole entities, **AsNoTracking** disables change tracking for display reads, lightening memory and time because you will never save those entities, and **server-side paging** with Skip and Take under deterministic ordering prevents pulling a whole table to show twenty rows. The most famous enemy is the **N+1 problem**: one query fetching a hundred courses, then an extra query per course for its lessons because the navigation was not loaded, so performance collapses linearly with data while the page looks fine in development with three rows. The cure is explicit loading with Include or a projection gathering what you need in one query, and diagnosis is watching SQL logs in development and counting queries per request. Remember too that LINQ which cannot translate to SQL may silently evaluate on the client, pulling the whole table into your memory; watch the warnings and never place custom C# functions inside a Where expecting translation.",
    ],
    sections: [
      {
        title: {
          ar: "النموذج الصريح: كيانات وعلاقات وضبط `Fluent API` لا يترك شيئًا للصدفة",
          en: "The explicit model: entities, relationships, and Fluent API configuration leaving nothing to chance",
        },
        paragraphs: {
          ar: [
            "لاحظ أن كل قرار مخطط مكتوب: البريد فريد ومفهرس، والعنوان محدود الطول، وسعر الدورة بدقة عشرية للمال لا `double` يفقد الكسور، وحذف دورة ممنوع إن كانت لها تسجيلات (`Restrict`) حتى لا يختفي تاريخ الطلاب بحذف عابر. كيان التسجيل رابط صريح يحمل تاريخه ودرجته، لأن العلاقة نفسها بيانات عمل لا مجرد ربط. هذه الصراحة تجعل مراجعة النموذج مراجعة لقواعد العمل نفسها، وتجعل الترحيل المولّد متوقعًا قبل رؤيته.",
            "وسجّل السياق `Scoped` عبر `AddDbContext` — وهي الحياة الافتراضية الصحيحة — مع سلسلة اتصال من الإعدادات لا من الشيفرة. فعّل تسجيل `SQL` في التطوير فقط لترى ما يُولَّد، وعطّله أو خفّفه في الإنتاج حتى لا تغرق السجلات وتتسرب قيم حساسة. من يبني النموذج بهذه الصراحة يستطيع قراءة مخططه من شيفرته بعد سنة، ومن يعتمد الاصطلاحات سيفتح قاعدة البيانات ليتذكر ما قرره ضمنيًا.",
          ],
          en: [
            "Notice every schema decision is written: email unique and indexed, title length-limited, course price with decimal precision for money rather than a double losing fractions, and deleting a course forbidden while enrollments exist (Restrict) so student history never vanishes in a casual delete. The enrollment entity is an explicit join carrying its date and grade, because the relationship itself is business data, not mere linkage. This explicitness makes reviewing the model a review of the business rules themselves, and makes the generated migration predictable before you see it.",
            "Register the context as scoped via AddDbContext—the correct default lifetime—with a connection string from configuration, not code. Enable SQL logging in development only to see what is generated, and disable or reduce it in production so logs do not drown and sensitive values do not leak. Whoever builds the model this explicitly can read their schema from code a year later; whoever relies on conventions will open the database to remember what they implicitly decided.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using Microsoft.EntityFrameworkCore;

public sealed class Course
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public decimal Price { get; set; }
    public List<Lesson> Lessons { get; } = [];
    public List<Enrollment> Enrollments { get; } = [];
}

public sealed class Lesson
{
    public int Id { get; set; }
    public int CourseId { get; set; }
    public Course Course { get; set; } = null!;
    public string Title { get; set; } = "";
    public int Order { get; set; }
}

public sealed class Enrollment
{
    public int StudentId { get; set; }
    public int CourseId { get; set; }
    public Course Course { get; set; } = null!;
    public DateTimeOffset EnrolledAt { get; set; }
    public decimal? Grade { get; set; }
}

public sealed class AppDbContext(DbContextOptions<AppDbContext> options)
    : DbContext(options)
{
    public DbSet<Course> Courses => Set<Course>();
    public DbSet<Lesson> Lessons => Set<Lesson>();
    public DbSet<Enrollment> Enrollments => Set<Enrollment>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<Course>(c =>
        {
            c.Property(x => x.Title).HasMaxLength(160).IsRequired();
            c.Property(x => x.Price).HasPrecision(10, 2);
            c.HasMany(x => x.Lessons).WithOne(x => x.Course)
             .HasForeignKey(x => x.CourseId)
             .OnDelete(DeleteBehavior.Cascade);      // lessons die with course
            c.HasMany(x => x.Enrollments).WithOne(x => x.Course)
             .HasForeignKey(x => x.CourseId)
             .OnDelete(DeleteBehavior.Restrict);     // history must not vanish
        });
        model.Entity<Enrollment>(e =>
        {
            e.HasKey(x => new { x.StudentId, x.CourseId });
            e.HasIndex(x => x.CourseId);
        });
        model.Entity<Lesson>()
             .HasIndex(x => new { x.CourseId, x.Order }).IsUnique();
    }
}

// Registration (Program.cs): scoped by default, connection from config.
// builder.Services.AddDbContext<AppDbContext>(o =>
//     o.UseSqlServer(builder.Configuration.GetConnectionString("Default")));`,
          explanation: {
            ar: "كل قيد عمل مكتوب صراحة: أطوال ودقة مال وسلوك حذف مختلف للدروس والتسجيلات ومفاتيح وفهارس، فالمخطط عقد مقروء من الشيفرة.",
            en: "Every business constraint written explicitly: lengths, money precision, different delete behavior for lessons and enrollments, keys and indexes; the schema is a contract readable from code.",
          },
          expectedOutput:
            "Migration creates Courses, Lessons, Enrollments tables with unique (CourseId, Order) index and Restrict delete on enrollments; deleting a course with enrollments is rejected by the database.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سلوك الحذف الافتراضي قد يمسح تاريخك",
            en: "Warning: default delete behavior may erase your history",
          },
          body: {
            ar: "الاصطلاحات تجعل حذف الأب متسلسلًا غالبًا؛ حذف دورة واحدة قد يمحو تسجيلات ودرجات سنوات. قرّر `Cascade` أو `Restrict` لكل علاقة بوعي واكتبه صريحًا.",
            en: "Conventions often make parent deletion cascade; deleting one course may wipe years of enrollments and grades. Decide Cascade or Restrict for every relationship deliberately and write it explicitly.",
          },
        },
      },
      {
        title: {
          ar: "استعلامات تحترم قاعدة البيانات: إسقاط وترقيم و`AsNoTracking` واصطياد `N+1`",
          en: "Queries that respect the database: projection, paging, AsNoTracking, and hunting N+1",
        },
        paragraphs: {
          ar: [
            "قارن الاستعلامين في المثال: الأول يسحب كيانات دورات كاملة متتبعة ثم يلمس دروس كل منها فيولّد استعلامًا إضافيًا لكل دورة — `N+1` كلاسيكية تبدو بريئة في الشيفرة وتنهار مع نمو البيانات. الثاني إسقاط واحد بـ`Select` يجلب العنوان وعدد الدروس فقط، بلا تتبع، مع ترقيم على الخادم وترتيب حتمي، فيخرج `SQL` واحدًا بأعمدة قليلة. الفرق ليس أسلوبيًا: مئة دورة تعني مئة استعلام زائد واحد مقابل استعلام واحد، وذاكرة كيانات كاملة مقابل صفوف `DTO` خفيفة.",
            "متى تستخدم ماذا؟ قراءة عرض لا ستُحفظ: `AsNoTracking` مع إسقاط دائمًا. تعديل ستُحفظ نتيجته: كيان متتبع يُقرأ ثم يُعدَّل ثم `SaveChangesAsync` مرة واحدة. علاقات تحتاجها كاملة: `Include` صريح مع انتباه لانفجار الصفوف عند تضمين مجموعتين كبيرتين معًا (حينها `AsSplitQuery`). وعدّ الاستعلامات لكل طلب في التطوير عادة لا ترف: فعّل تسجيل `SQL` وراقب أي نقطة نهاية يتجاوز عدد استعلاماتها ما توقعته، فالأداء يُقاس ولا يُخمَّن.",
          ],
          en: [
            "Compare the two queries in the example: the first pulls whole tracked course entities then touches each one's lessons, generating an extra query per course—a classic N+1 looking innocent in code and collapsing as data grows. The second is a single projection with Select fetching only title and lesson count, untracked, with server-side paging and deterministic ordering, emitting one SQL statement with few columns. The difference is not stylistic: a hundred courses mean a hundred queries plus one versus a single query, and whole-entity memory versus light DTO rows.",
            "When do you use what? A display read never to be saved: AsNoTracking with projection, always. A modification whose result will be saved: a tracked entity read, modified, then one SaveChangesAsync. Relationships needed in full: explicit Include, watching for row explosion when including two large collections together (then AsSplitQuery). Counting queries per request in development is a habit, not a luxury: enable SQL logging and watch any endpoint whose query count exceeds your expectation, because performance is measured, not guessed.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// BAD: N+1 — one query for courses, then one per course for lessons,
// plus full tracked entities pulled into memory.
var bad = await db.Courses.ToListAsync(ct);
foreach (var course in bad)
{
    var lessonCount = await db.Lessons.CountAsync(l => l.CourseId == course.Id, ct);
    Console.WriteLine($"{course.Title}: {lessonCount}");
}

// GOOD: one projected, untracked, paged query — SQL does the work.
public record CourseListItem(int Id, string Title, int LessonCount);

var page = await db.Courses
    .AsNoTracking()
    .Where(c => c.Price >= 0)
    .OrderBy(c => c.Title).ThenBy(c => c.Id)   // deterministic paging order
    .Skip((pageNumber - 1) * pageSize)
    .Take(pageSize)
    .Select(c => new CourseListItem(c.Id, c.Title, c.Lessons.Count))
    .ToListAsync(ct);

// GOOD write path: tracked entity, one atomic save per operation.
var courseToRename = await db.Courses.FirstAsync(c => c.Id == id, ct);
courseToRename.Title = "C# and .NET, production edition";
await db.SaveChangesAsync(ct);   // change tracking computes the UPDATE`,
          explanation: {
            ar: "الأول `N+1` بكيانات متتبعة كاملة، والثاني إسقاط خفيف غير متتبع مرقّم على الخادم باستعلام واحد، والكتابة كيان متتبع بحفظ ذري واحد.",
            en: "The first is N+1 with full tracked entities; the second a light untracked projection paged on the server in one query; the write a tracked entity with one atomic save.",
          },
          expectedOutput:
            "Bad path with 100 courses logs 101 SQL queries; good path logs exactly 1 SELECT with COUNT subquery, LIMIT/OFFSET paging, and only Id, Title columns.",
        },
        table: {
          title: {
            ar: "جدول قرار: شكل الاستعلام حسب الغرض",
            en: "Decision table: query shape by purpose",
          },
          headers: {
            ar: ["الغرض", "الشكل الصحيح", "لماذا", "خطأ شائع وعاقبته"],
            en: [
              "Purpose",
              "Correct shape",
              "Why",
              "Common mistake and its consequence",
            ],
          },
          rows: [
            {
              cellsAr: [
                "قائمة عرض للواجهة",
                "`AsNoTracking` + إسقاط `Select` إلى `DTO` + ترقيم",
                "أعمدة قليلة، بلا تتبع، صفوف محدودة على الخادم",
                "سحب كيانات كاملة متتبعة فيبطأ الطلب ويتضخم الرد",
              ],
              cellsEn: [
                "Display list for the UI",
                "AsNoTracking + Select projection to DTO + paging",
                "Few columns, no tracking, rows limited on the server",
                "Pulling whole tracked entities, slowing the request and bloating the response",
              ],
            },
            {
              cellsAr: [
                "تعديل سيُحفظ",
                "كيان متتبع ثم `SaveChangesAsync` واحد",
                "تتبع التغييرات يحسب `UPDATE` دقيقًا ومعاملة ذرية",
                "`AsNoTracking` ثم تعديل لا يُحفظ أبدًا بصمت",
              ],
              cellsEn: [
                "Modification to be saved",
                "Tracked entity then one SaveChangesAsync",
                "Change tracking computes a precise UPDATE in an atomic transaction",
                "AsNoTracking then modifying, which silently never saves",
              ],
            },
            {
              cellsAr: [
                "علاقة تحتاجها كاملة مع الأب",
                "`Include` صريح، و`AsSplitQuery` لمجموعتين كبيرتين",
                "تحميل مقصود بعدد استعلامات متوقع لا مفاجئ",
                "لمس خاصية تنقل غير محملة داخل حلقة فيولّد `N+1`",
              ],
              cellsEn: [
                "Relationship needed in full with parent",
                "Explicit Include, AsSplitQuery for two large collections",
                "Intentional loading with predictable query count",
                "Touching an unloaded navigation inside a loop, generating N+1",
              ],
            },
            {
              cellsAr: [
                "عدّ أو وجود فقط",
                "`CountAsync` أو `AnyAsync` على الخادم",
                "`SQL` يعدّ دون نقل صفوف لذاكرتك",
                "`ToListAsync` ثم `Count` في الذاكرة بعد سحب الجدول كله",
              ],
              cellsEn: [
                "Count or existence only",
                "CountAsync or AnyAsync on the server",
                "SQL counts without transferring rows to your memory",
                "ToListAsync then Count in memory after pulling the whole table",
              ],
            },
            {
              cellsAr: [
                "تحديث جماعي بلا قراءة",
                "`ExecuteUpdateAsync` أو `ExecuteDeleteAsync`",
                "أمر `SQL` واحد دون تحميل كيانات وتتبعها",
                "حلقة قراءة وتعديل وحفظ لكل صف فتنهار تحت الحجم",
              ],
              cellsEn: [
                "Bulk update without reading",
                "ExecuteUpdateAsync or ExecuteDeleteAsync",
                "One SQL command without loading and tracking entities",
                "A read-modify-save loop per row collapsing under volume",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عدّ الاستعلامات كما تعدّ الأخطاء",
            en: "Tip: count queries the way you count errors",
          },
          body: {
            ar: "فعّل تسجيل `SQL` في التطوير واجعل لكل نقطة نهاية ميزانية استعلامات متوقعة؛ أي تجاوز مفاجئ تحقيق فوري قبل أن يصل للإنتاج حيث البيانات أكبر ألف مرة.",
            en: "Enable SQL logging in development and give every endpoint an expected query budget; any surprise excess is an immediate investigation before production, where data is a thousand times larger.",
          },
        },
      },
      {
        title: {
          ar: "الترحيلات بانضباط إنتاجي: راجع `SQL` ولا تكسر البيانات أبدًا",
          en: "Migrations with production discipline: review the SQL and never break data",
        },
        paragraphs: {
          ar: [
            "سير العمل اليومي بسيط: عدّل النموذج، ولّد ترحيلًا باسم يصف القصد، واقرأ ملف الترحيل و`SQL` المولّد قراءة مراجع لا قراءة عابر، ثم طبّق محليًا واختبر. الخطر يكمن في عمليات تبدو بريئة: إعادة تسمية خاصية قد يفهمها المولّد حذف عمود وإضافة آخر فيفقد البيانات، وتضييق طول سلسلة قد يفشل على بيانات قائمة أطول، وإضافة عمود مطلوب بلا قيمة افتراضية تفشل على جدول ممتلئ. كلها تُكتشف بقراءة `SQL` قبل التطبيق لا بعده، وتُصلح بتحرير الترحيل قبل تطبيقه على أي بيئة مشتركة أو بكتابة `SQL` يدوي داخل الترحيل لنقل البيانات.",
            "وفي الإنتاج: الترحيل خطوة نشر لها نسخة احتياطية وخطة تراجع، والتغييرات الكاسرة على مراحل متوافقة مع النسخة السابقة من التطبيق لأن النشر المتدحرج يشغّل نسختين معًا لحظات. أضف العمود الجديد قابلًا للخلو، انشر شيفرة تكتب في الاثنين، عبّئ القديم، حوّل القراءة، ثم احذف القديم في ترحيل لاحق. من يطبّق ترحيلات مدمرة تلقائيًا عند إقلاع التطبيق بلا مراجعة يحوّل كل نشر إلى مقامرة ببيانات عملائه.",
          ],
          en: [
            "The daily workflow is simple: change the model, generate a migration named for its intent, read the migration file and generated SQL as a reviewer not a passerby, then apply locally and test. Danger hides in innocent-looking operations: renaming a property may be understood by the generator as dropping one column and adding another, losing data; narrowing a string length may fail on existing longer data; adding a required column without a default fails on a populated table. All are discovered by reading SQL before applying, not after, and fixed by editing the migration before it touches any shared environment or writing manual SQL inside it to move data.",
            "In production, a migration is a deployment step with a backup and a rollback plan, and breaking changes proceed in stages compatible with the previous application version because rolling deployment runs two versions together briefly. Add the new column nullable, deploy code writing to both, backfill the old, switch reads, then drop the old in a later migration. Whoever applies destructive migrations automatically at application startup without review turns every deployment into a gamble with customer data.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Daily workflow (terminal):
//   dotnet ef migrations add AddCoursePrice --project src/Api
//   dotnet ef migrations script            // review the SQL before applying
//   dotnet ef database update              // local development only

// A reviewed migration: rename done safely, data preserved explicitly.
public partial class RenameCourseNameToTitle : Migration
{
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        // Generated as DropColumn + AddColumn would LOSE every title.
        // Reviewing the SQL caught it; the safe operation is a rename:
        migrationBuilder.RenameColumn(
            name: "Name", table: "Courses", newName: "Title");

        migrationBuilder.AddColumn<decimal>(
            name: "Price", table: "Courses",
            type: "decimal(10,2)", nullable: false, defaultValue: 0m);
    }

    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(name: "Price", table: "Courses");
        migrationBuilder.RenameColumn(
            name: "Title", table: "Courses", newName: "Name");
    }
}`,
          explanation: {
            ar: "مراجعة `SQL` المولّد كشفت حذفًا وإضافة يفقدان البيانات، فاستُبدلا بإعادة تسمية آمنة، والعمود الجديد له قيمة افتراضية تنجح على جدول ممتلئ.",
            en: "Reviewing generated SQL exposed a data-losing drop-and-add, replaced with a safe rename, and the new column carries a default that succeeds on a populated table.",
          },
          expectedOutput:
            "Migration applies on a populated Courses table preserving all titles, adding Price with 0.00 default; Down reverses it cleanly.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمني: سلسلة الاتصال سرّ، والاستعلامات المُعامَلة حماية",
            en: "Security: the connection string is a secret, and parameterized queries are protection",
          },
          body: {
            ar: "سلسلة الاتصال في متغيرات البيئة أو مخزن أسرار لا في الشيفرة، واستعلامات `LINQ` تُعامَل تلقائيًا فتحميك من حقن `SQL`؛ أي `FromSqlRaw` بسلسلة مبنية بدمج مدخل مستخدم ثغرة حقن صريحة.",
            en: "The connection string lives in environment variables or a secret store, never code, and LINQ queries are parameterized automatically protecting you from SQL injection; any FromSqlRaw built by concatenating user input is an explicit injection hole.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: `DbContext` طويل العمر أو مشترك بين الخيوط",
          en: "Pitfall: a long-lived or thread-shared DbContext",
        },
        body: {
          ar: "السياق غير آمن خيطيًا ويتراكم تتبعه ويقدّم بيانات قديمة؛ `Singleton` أو حقل ثابت كارثة مؤجلة. حياة `Scoped` لكل طلب، وعمليات متوازية تحتاج سياقات منفصلة عبر `IDbContextFactory`.",
          en: "The context is not thread-safe, its tracking accumulates, and it serves stale data; singleton or a static field is a deferred disaster. Scoped per request, and parallel operations need separate contexts via IDbContextFactory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `N+1` الصامتة التي لا تظهر إلا مع بيانات حقيقية",
          en: "Pitfall: the silent N+1 that appears only with real data",
        },
        body: {
          ar: "بثلاثة صفوف تطوير كل شيء سريع، وبعشرة آلاف صف إنتاج تنهار الصفحة. راقب سجلات `SQL` وعدّ الاستعلامات لكل طلب، وعالج بـ`Include` أو إسقاط يجمع الحاجة في استعلام واحد.",
          en: "With three development rows everything is fast; with ten thousand production rows the page collapses. Watch SQL logs, count queries per request, and cure with Include or a projection gathering the need in one query.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: حقن `SQL` عبر `FromSqlRaw` بدمج السلاسل",
          en: "Security pitfall: SQL injection through string-concatenated FromSqlRaw",
        },
        body: {
          ar: "`LINQ` يحميك بالمعاملة التلقائية، لكن بناء `SQL` خام بدمج مدخل مستخدم يفتح باب الحقن كاملًا. استخدم `FromSql` المُعامَل أو معاملات صريحة دائمًا، ولا تثق بأي مدخل مهما بدا نظيفًا.",
          en: "LINQ protects you with automatic parameterization, but building raw SQL by concatenating user input opens the injection door fully. Always use parameterized FromSql or explicit parameters, and trust no input however clean it looks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: طبقة بيانات مكتبة كاملة بنموذج صريح واستعلامات خفيفة",
          en: "Exercise 1: a complete library data layer with explicit model and light queries",
        },
        prompt: {
          ar: "ابنِ نموذج مكتبة: مؤلفون وكتب وإعارات بكيان رابط يحمل تاريخ الإعارة والإرجاع، وضبط `Fluent API` كامل، واستعلام قائمة كتب مع اسم المؤلف وعدد الإعارات بإسقاط واحد غير متتبع مرقّم، وعملية إعارة ذرية بحفظ واحد.",
          en: "Build a library model: authors, books, and loans with a join entity carrying loan and return dates, full Fluent API configuration, a book-list query with author name and loan count as one untracked paged projection, and an atomic loan operation with one save.",
        },
        requirements: {
          ar: [
            "سلوك حذف مدروس: حذف مؤلف له كتب ممنوع، وحذف كتاب له إعارات ممنوع، مكتوب صريحًا.",
            "قائمة الكتب استعلام `SQL` واحد مثبت بسجل التسجيل، بلا `N+1` وبلا كيانات متتبعة.",
            "إعارة جديدة تتحقق من توفر الكتاب وتُحفظ مع تحديث حالته بحفظ واحد ذري.",
          ],
          en: [
            "Deliberate delete behavior: deleting an author with books forbidden, deleting a book with loans forbidden, written explicitly.",
            "The book list is one SQL query proven by the log, with no N+1 and no tracked entities.",
            "A new loan checks book availability and saves together with its status update in one atomic save.",
          ],
        },
        hint: {
          ar: "انسخ بنية نموذج الدرس وبدّل الدورات بكتب والتسجيلات بإعارات؛ الإسقاط يجمع العدّ داخل `Select` نفسه.",
          en: "Copy this lesson's model structure swapping courses for books and enrollments for loans; the projection gathers the count inside Select itself.",
        },
        solution: {
          language: "csharp",
          code: `using Microsoft.EntityFrameworkCore;

public sealed class Author
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Book> Books { get; } = [];
}

public sealed class Book
{
    public int Id { get; set; }
    public int AuthorId { get; set; }
    public Author Author { get; set; } = null!;
    public string Title { get; set; } = "";
    public bool IsAvailable { get; set; } = true;
    public List<Loan> Loans { get; } = [];
}

public sealed class Loan
{
    public int Id { get; set; }
    public int BookId { get; set; }
    public Book Book { get; set; } = null!;
    public string MemberName { get; set; } = "";
    public DateTimeOffset LoanedAt { get; set; }
    public DateTimeOffset? ReturnedAt { get; set; }
}

public sealed class LibraryDbContext(DbContextOptions<LibraryDbContext> options)
    : DbContext(options)
{
    public DbSet<Author> Authors => Set<Author>();
    public DbSet<Book> Books => Set<Book>();
    public DbSet<Loan> Loans => Set<Loan>();

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<Author>().Property(a => a.Name).HasMaxLength(120).IsRequired();
        model.Entity<Book>(b =>
        {
            b.Property(x => x.Title).HasMaxLength(200).IsRequired();
            b.HasOne(x => x.Author).WithMany(a => a.Books)
             .HasForeignKey(x => x.AuthorId)
             .OnDelete(DeleteBehavior.Restrict);   // author with books stays
            b.HasMany(x => x.Loans).WithOne(x => x.Book)
             .HasForeignKey(x => x.BookId)
             .OnDelete(DeleteBehavior.Restrict);   // loan history stays
        });
    }
}

public record BookListItem(int Id, string Title, string Author, int LoanCount);

public sealed class LibraryService(LibraryDbContext db)
{
    public Task<List<BookListItem>> ListAsync(int page, int size, CancellationToken ct) =>
        db.Books.AsNoTracking()
          .OrderBy(b => b.Title).ThenBy(b => b.Id)
          .Skip((page - 1) * size).Take(size)
          .Select(b => new BookListItem(b.Id, b.Title, b.Author.Name, b.Loans.Count))
          .ToListAsync(ct);   // exactly one SQL query

    public async Task<bool> LoanAsync(int bookId, string member, CancellationToken ct)
    {
        var book = await db.Books.FirstOrDefaultAsync(b => b.Id == bookId, ct);
        if (book is null || !book.IsAvailable) return false;
        book.IsAvailable = false;
        db.Loans.Add(new Loan
        {
            BookId = bookId, MemberName = member, LoanedAt = DateTimeOffset.UtcNow,
        });
        await db.SaveChangesAsync(ct);   // status + loan: one atomic save
        return true;
    }
}`,
          explanation: {
            ar: "نموذج صريح بسلوك حذف يحمي التاريخ، وقائمة بإسقاط واحد غير متتبع، وإعارة ذرية تجمع تحديث الحالة وإنشاء السجل في حفظ واحد.",
            en: "An explicit model with delete behavior protecting history, a list via one untracked projection, and an atomic loan combining status update and record creation in one save.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اصطد `N+1` وأثبت العلاج بعدّ الاستعلامات",
          en: "Exercise 2: hunt an N+1 and prove the cure by counting queries",
        },
        prompt: {
          ar: "صفحة تعرض الدورات وعدد دروس كل منها وتستغرق ثواني مع نمو البيانات. اكتب النسخة المريضة، وعدّ استعلاماتها من سجل `SQL`، ثم أصلحها بإسقاط واحد وأثبت أن العدد صار واحدًا مهما كبرت البيانات.",
          en: "A page shows courses with each one's lesson count and takes seconds as data grows. Write the sick version, count its queries from the SQL log, then fix it with one projection and prove the count became one however large the data.",
        },
        requirements: {
          ar: [
            "النسخة المريضة تلمس خاصية تنقل أو تعدّ داخل حلقة بعد جلب القائمة.",
            "عدّ موثق: `N+1` استعلامًا قبل العلاج مقابل استعلام واحد بعده.",
            "العلاج إسقاط `Select` مع `AsNoTracking` وترقيم، لا `Include` يسحب دروسًا كاملة لعدّها.",
          ],
          en: [
            "The sick version touches a navigation or counts inside a loop after fetching the list.",
            "Documented count: N+1 queries before the cure versus one query after.",
            "The cure is a Select projection with AsNoTracking and paging, not an Include pulling whole lessons just to count them.",
          ],
        },
        hint: {
          ar: "عدد الدروس داخل `Select` يترجم إلى `COUNT` فرعي في `SQL` نفسه؛ لا تحتاج جلب درس واحد لعدّ الدروس.",
          en: "The lesson count inside Select translates to a COUNT subquery in the SQL itself; you never need to fetch a single lesson to count lessons.",
        },
        solution: {
          language: "csharp",
          code: `// SICK: 1 query for courses + 1 COUNT per course = N+1 queries.
// With 500 courses the log shows 501 SQL statements for one page.
var courses = await db.Courses.ToListAsync(ct);
foreach (var course in courses)
{
    var count = await db.Lessons.CountAsync(l => l.CourseId == course.Id, ct);
    Console.WriteLine($"{course.Title}: {count} lessons");
}

// CURED: one projected, untracked, paged query.
// The log shows exactly 1 SELECT with a COUNT subquery,
// whether the table holds 5 courses or 500,000.
public record CourseSummary(int Id, string Title, int LessonCount);

var summaries = await db.Courses
    .AsNoTracking()
    .OrderBy(c => c.Title).ThenBy(c => c.Id)
    .Skip(0).Take(50)
    .Select(c => new CourseSummary(c.Id, c.Title, c.Lessons.Count))
    .ToListAsync(ct);

foreach (var s in summaries)
    Console.WriteLine($"{s.Title}: {s.LessonCount} lessons");`,
          explanation: {
            ar: "العلاج نقل العدّ إلى `SQL` نفسه داخل إسقاط واحد، فثبت عدد الاستعلامات عند واحد مهما نمت البيانات، وهو الإثبات بالقياس لا بالإحساس.",
            en: "The cure moved counting into SQL itself inside one projection, fixing the query count at one however data grows—proof by measurement, not feeling.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`DbContext` وحدة عمل `Scoped` لكل طلب: تتبع وحفظ ذري واحد لكل عملية، ولا حياة طويلة ولا مشاركة خيوط أبدًا.",
      "النموذج الصريح بـ`Fluent API` عقد بياناتك: قيود وفهارس وسلوك حذف مكتوبة، لا اصطلاحات صامتة قد تمسح تاريخك.",
      "الترحيلات تاريخ مُصدَّر يُراجع `SQL` فيه قبل التطبيق، والتغييرات الكاسرة على مراحل متوافقة، ولا مقامرة ببيانات الإنتاج.",
      "القراءات إسقاط خفيف غير متتبع مرقّم على الخادم، والكتابة كيان متتبع بحفظ واحد؛ الشكل يتبع الغرض دائمًا.",
      "`N+1` تُصطاد بعدّ الاستعلامات في السجلات وتُعالج بـ`Include` أو إسقاط؛ الأداء يُقاس ولا يُخمَّن.",
    ],
    takeawaysEn: [
      "DbContext is a scoped unit of work per request: tracking and one atomic save per operation, never long-lived or thread-shared.",
      "The explicit Fluent API model is your data contract: constraints, indexes, and delete behavior written down, not silent conventions that may erase history.",
      "Migrations are versioned history whose SQL is reviewed before applying, breaking changes proceed in compatible stages, and production data is never gambled.",
      "Reads are light untracked projections paged on the server; writes are tracked entities with one save; shape always follows purpose.",
      "N+1 is hunted by counting queries in logs and cured with Include or projection; performance is measured, not guessed.",
    ],
    glossary: [
      {
        term: "DbContext",
        definition: {
          ar: "جلسة `EF Core` مع قاعدة البيانات ووحدة عملها: يحمل مجموعات الكيانات، ويتتبع التغييرات، ويحفظها ذريًا عند `SaveChangesAsync`، وحياته `Scoped` لكل طلب.",
          en: "EF Core's session with the database and its unit of work: holds entity sets, tracks changes, and saves them atomically at SaveChangesAsync, with scoped lifetime per request.",
        },
      },
      {
        term: "Change Tracking",
        definition: {
          ar: "مراقبة `DbContext` للكيانات المقروءة لكشف تعديلاتها وتوليد أوامر التحديث عند الحفظ؛ يُعطَّل بـ`AsNoTracking` في قراءات العرض الخفيفة.",
          en: "DbContext watching read entities to detect modifications and generate update commands at save time; disabled with AsNoTracking for light display reads.",
        },
      },
      {
        term: "Migration",
        definition: {
          ar: "خطوة مُصدَّرة في تاريخ مخطط قاعدة البيانات تحمل تغيير النموذج صعودًا وهبوطًا، تُراجع وتُطبَّق بترتيب حتمي على البيئات.",
          en: "A versioned step in the database schema's history carrying a model change up and down, reviewed and applied to environments in deterministic order.",
        },
      },
      {
        term: "Projection",
        definition: {
          ar: "إسقاط الاستعلام بـ`Select` إلى شكل `DTO` خفيف يسحب الأعمدة المطلوبة فقط ويحسب التجميعات في `SQL` بدل نقل كيانات كاملة للذاكرة.",
          en: "Projecting a query with Select into a light DTO shape pulling only needed columns and computing aggregates in SQL instead of transferring whole entities to memory.",
        },
      },
      {
        term: "N+1 Problem",
        definition: {
          ar: "استعلام أول يجلب قائمة ثم استعلام إضافي لكل عنصر فيها لبيانات مرتبطة، فينهار الأداء خطيًا مع نمو البيانات ويُعالج بـ`Include` أو الإسقاط.",
          en: "One query fetching a list then an extra query per item for related data, collapsing performance linearly as data grows, cured with Include or projection.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-ef-core-data-access-demo.js
// Simulates change tracking, AsNoTracking, and the N+1 problem.

const database = {
  courses: [
    { id: 1, title: "C# Basics" },
    { id: 2, title: "ASP.NET Core" },
    { id: 3, title: "EF Core" },
  ],
  lessons: [
    { id: 1, courseId: 1 }, { id: 2, courseId: 1 },
    { id: 3, courseId: 2 }, { id: 4, courseId: 2 }, { id: 5, courseId: 2 },
    { id: 6, courseId: 3 },
  ],
};
let queryCount = 0;
function sql(label, fn) { queryCount++; console.log("SQL>", label); return fn(); }

// SICK: N+1 — one query for courses, one COUNT per course.
queryCount = 0;
const courses = sql("SELECT * FROM Courses", () => database.courses.slice());
for (const course of courses) {
  const count = sql("SELECT COUNT(*) FROM Lessons WHERE CourseId = " + course.id,
    () => database.lessons.filter((l) => l.courseId === course.id).length);
  console.log(course.title + ": " + count + " lessons");
}
console.log("sick path queries:", queryCount, "(= N + 1)");

// CURED: one projection — SQL computes counts, DTOs only.
queryCount = 0;
const summaries = sql(
  "SELECT Id, Title, (SELECT COUNT(*) FROM Lessons WHERE CourseId = Courses.Id) FROM Courses",
  () => database.courses.map((c) => ({
    id: c.id, title: c.title,
    lessonCount: database.lessons.filter((l) => l.courseId === c.id).length,
  })));
for (const s of summaries) console.log(s.title + ": " + s.lessonCount + " lessons");
console.log("cured path queries:", queryCount);

// Change tracking vs AsNoTracking.
const tracked = { id: 1, title: "C# Basics" };
const snapshot = { ...tracked };
tracked.title = "C# Basics, 2nd edition";
console.log("tracked change detected:",
  tracked.title !== snapshot.title, "-> UPDATE generated at SaveChanges");

const untracked = { id: 2, title: "ASP.NET Core" }; // AsNoTracking read
untracked.title = "mutated in memory only";
console.log("untracked mutation saved?", false,
  "(no snapshot, no UPDATE — perfect for display reads)");`,
    quiz: [
      {
        questionAr:
          "صفحة دورات سريعة في التطوير بثلاث دورات، وبطيئة جدًا في الإنتاج بخمسة آلاف دورة، وسجل `SQL` يظهر آلاف الاستعلامات لطلب واحد. ما التشخيص والعلاج؟",
        questionEn:
          "A courses page is fast in development with three courses and very slow in production with five thousand, and the SQL log shows thousands of queries for one request. Diagnosis and cure?",
        optionsAr: [
          "قاعدة البيانات ضعيفة؛ الحل ترقية الخادم فقط",
          "مشكلة `N+1`: استعلام للقائمة واستعلام لكل دورة لبياناتها المرتبطة؛ العلاج إسقاط واحد أو `Include` صريح مع ترقيم",
          "ذاكرة التطبيق ممتلئة؛ الحل إعادة تشغيل دورية",
          "الشبكة بطيئة؛ الحل ضغط الاستجابة فقط",
        ],
        optionsEn: [
          "The database is weak; upgrading the server is the only fix",
          "The N+1 problem: one query for the list and one per course for related data; cure with a single projection or explicit Include plus paging",
          "Application memory is full; periodic restart is the fix",
          "The network is slow; response compression is the only fix",
        ],
        answer: 1,
        explanationAr:
          "عدد الاستعلامات ينمو مع البيانات خطيًا وهو بصمة `N+1`؛ الإسقاط يجمع الحاجة في `SQL` واحد ثابت العدد مهما نمت البيانات.",
        explanationEn:
          "Query count growing linearly with data is the N+1 fingerprint; a projection gathers the need into one SQL statement of fixed count however data grows.",
      },
      {
        questionAr:
          "طوّر زميل استعلام قائمة عرض بـ`AsNoTracking` ثم عدّل الكيانات المقروءة واستدعى `SaveChangesAsync` متوقعًا الحفظ، فلم يتغير شيء. لماذا؟",
        questionEn:
          "A colleague built a display-list query with AsNoTracking, then modified the read entities and called SaveChangesAsync expecting persistence, but nothing changed. Why?",
        optionsAr: [
          "لأن `SaveChangesAsync` تحتاج معاملة يدوية دائمًا",
          "لأن قاعدة البيانات للقراءة فقط في هذا السياق",
          "لأن `AsNoTracking` يعني بلا تتبع تغييرات، فلا يعرف السياق أن شيئًا تعدّل أصلًا؛ التعديل يحتاج كيانًا متتبعًا",
          "لأن التعديلات تحتاج إعادة قراءة بعد الحفظ لتظهر",
        ],
        optionsEn: [
          "Because SaveChangesAsync always needs a manual transaction",
          "Because the database is read-only in this context",
          "Because AsNoTracking means no change tracking, so the context never knows anything was modified; modification needs a tracked entity",
          "Because modifications need a re-read after saving to appear",
        ],
        answer: 2,
        explanationAr:
          "بلا تتبع لا لقطة أصلية ولا كشف فروق، فالحفظ لا يرى عملًا؛ الشكل يتبع الغرض: عرض خفيف بلا تتبع، وكتابة بكيان متتبع.",
        explanationEn:
          "Without tracking there is no original snapshot and no diff detection, so save sees no work; shape follows purpose: light untracked display, tracked entity for writing.",
      },
      {
        questionAr:
          "أعدت تسمية خاصية `Name` إلى `Title` وولّدت ترحيلًا. ما الخطوة الإلزامية قبل تطبيقه على إنتاج فيه بيانات؟",
        questionEn:
          "You renamed a property Name to Title and generated a migration. What is the mandatory step before applying it to production holding data?",
        optionsAr: [
          "تطبيقه فورًا؛ المولّد لا يخطئ أبدًا",
          "حذف الترحيل وإعادة إنشاء قاعدة البيانات",
          "تعطيل النسخ الاحتياطي لتسريع التطبيق",
          "قراءة `SQL` المولّد؛ فقد يكون حذف عمود وإضافة آخر يفقدان كل العناوين، ويُستبدل بإعادة تسمية آمنة",
        ],
        optionsEn: [
          "Apply immediately; the generator never errs",
          "Delete the migration and recreate the database",
          "Disable backups to speed up applying",
          "Read the generated SQL; it may be a drop-and-add losing every title, to be replaced with a safe rename",
        ],
        answer: 3,
        explanationAr:
          "المولّد يخمّن القصد وقد يخطئ بصمت مدمر؛ مراجعة `SQL` قبل التطبيق هي ما يحمي بيانات الإنتاج من ترحيل بريء المظهر.",
        explanationEn:
          "The generator guesses intent and may err with destructive silence; reviewing SQL before applying is what protects production data from an innocent-looking migration.",
      },
      {
        questionAr:
          "لماذا حياة `DbContext` الصحيحة في واجهة ويب هي `Scoped` حصرًا؟",
        questionEn:
          "Why is scoped the only correct DbContext lifetime in a web API?",
        optionsAr: [
          "لأنه وحدة عمل لكل طلب: تتبع ومعاملة مشتركة داخل الطلب واستهلاك بنهايته، وهو غير آمن خيطيًا فلا يصلح `Singleton`",
          "لأنه أسرع حياة ممكنة دائمًا في كل السيناريوهات",
          "لأن `Transient` ممنوع تقنيًا في حاوية `DI`",
          "لأن قاعدة البيانات ترفض أكثر من سياق واحد في التطبيق",
        ],
        optionsEn: [
          "Because it is a per-request unit of work: shared tracking and transaction inside the request, disposed at its end, and not thread-safe so unfit as singleton",
          "Because it is always the fastest possible lifetime in every scenario",
          "Because transient is technically forbidden in the DI container",
          "Because the database refuses more than one context in the application",
        ],
        answer: 0,
        explanationAr:
          "سياق واحد لكل طلب يوازن وحدة العمل والأمان: تتبع متراكم وبيانات قديمة وانهيار تزامن هي ثمن أي حياة أطول.",
        explanationEn:
          "One context per request balances unit of work and safety: accumulated tracking, stale data, and concurrency collapse are the price of any longer lifetime.",
      },
    ],
  },
  {
    slug: "csharp-auth-security",
    titleAr:
      "المصادقة والتفويض والأمن في `ASP.NET Core`: `JWT` و`Identity` وحماية الأسرار و`OWASP` و`CORS` و`HTTPS`",
    titleEn:
      "Authentication, authorization, and security in ASP.NET Core: JWT, Identity, secrets protection, OWASP, CORS, and HTTPS",
    summaryAr:
      "واجهة بلا حماية دعوة مفتوحة، وفي هذا الدرس نبني طبقة الأمن كاملة كما تُبنى في الإنتاج لا كما تُنسخ من أمثلة سريعة. نميّز بدقة بين المصادقة (`Authentication`: من أنت؟) والتفويض (`Authorization`: ماذا يحق لك؟)، ونصدر رموز `JWT` موقعة قصيرة العمر مع رموز تحديث دوّارة، ونتعرف على `ASP.NET Core Identity` لإدارة المستخدمين وكلمات المرور المُجزّأة بأمان دون اختراع تشفير خاص، ونحمي الأسرار خارج الشيفرة والمستودع، ونمر على ثغرات `OWASP` الأهم لواجهات `API` وكيف يغلقها الإطار بضبط صحيح: حقن `SQL` و`XSS` و`CSRF` وكسر التفويض على مستوى الكائن (`BOLA`)، ونضبط `CORS` بقائمة سماح صريحة و`HTTPS` مع `HSTS` إلزاميًا. القاعدة الحاكمة: الأمن نظام طبقات لا خاصية واحدة، وأي طبقة تثق بمدخل العميل أو تخفي سرًا في الشيفرة تنهار مهما قويت بقية الطبقات.",
    summaryEn:
      "An unprotected API is an open invitation, and in this lesson we build the complete security layer as it is built in production, not as copied from quick examples. We distinguish precisely between authentication (who are you?) and authorization (what may you do?), issue signed short-lived JWTs with rotating refresh tokens, meet ASP.NET Core Identity for managing users and safely hashed passwords without inventing custom cryptography, protect secrets outside code and repository, walk the OWASP vulnerabilities most relevant to APIs and how correct framework configuration closes them: SQL injection, XSS, CSRF, and broken object-level authorization (BOLA), and configure CORS with an explicit allow-list and HTTPS with mandatory HSTS. The governing rule: security is a system of layers, not one feature, and any layer trusting client input or hiding a secret in code collapses however strong the rest are.",
    duration: "80 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/aspnet/core/security/authentication/",
    prerequisitesAr: [
      "درسا الوحدة السابقان: خط أنابيب الوسائط وترتيبه، و`EF Core` و`DbContext`، لأن المصادقة وسيط مرتب و`Identity` يخزن مستخدميه عبر `EF Core`.",
      "فهم `HTTP` الترويسات: `Authorization: Bearer` وملفات تعريف الارتباط (`Cookies`) وسماتها، فهي حاملات الهوية بين العميل والخادم.",
      "أساسيات التشفير المفاهيمية: التجزئة (`Hashing`) والتوقيع الرقمي والفرق بينهما وبين التشفير القابل للعكس، دون حاجة لتنفيذ أي منها يدويًا.",
    ],
    prerequisitesEn: [
      "The unit's previous two lessons: the middleware pipeline and its ordering, and EF Core with DbContext, because authentication is ordered middleware and Identity stores its users via EF Core.",
      "HTTP header understanding: Authorization: Bearer and cookies with their attributes, as they carry identity between client and server.",
      "Conceptual cryptography basics: hashing, digital signatures, and how they differ from reversible encryption, with no need to implement any of them by hand.",
    ],
    objectivesAr: [
      "التمييز العملي بين المصادقة والتفويض وضبط وسيطيهما بالترتيب الصحيح مع سياسات (`Policies`) ومطالبات (`Claims`) بدل فحوص متناثرة.",
      "إصدار `JWT` موقعة قصيرة العمر والتحقق منها: المُصدِر والجمهور والانتهاء والتوقيع، مع رموز تحديث دوّارة قابلة للإلغاء.",
      "استخدام `ASP.NET Core Identity` لمحة عملية: تسجيل مستخدمين وتجزئة كلمات مرور وقفل حسابات، دون تخزين كلمة مرور صريحة أبدًا.",
      "حماية الأسرار: متغيرات بيئة ومخزن أسرار ومدير أسرار التطوير، ولا سر في الشيفرة أو المستودع أو السجلات إطلاقًا.",
      "إغلاق ثغرات `OWASP` الأساسية في واجهتك وضبط `CORS` بقائمة سماح وفرض `HTTPS` و`HSTS` وترويسات أمنية.",
    ],
    objectivesEn: [
      "Distinguish authentication from authorization in practice and configure their middleware in correct order with policies and claims instead of scattered checks.",
      "Issue and validate signed short-lived JWTs: issuer, audience, expiry, and signature, with rotating revocable refresh tokens.",
      "Use ASP.NET Core Identity in practical outline: user registration, password hashing, and account lockout, never storing a plaintext password.",
      "Protect secrets: environment variables, a secret store, and the development secret manager, with no secret in code, repository, or logs ever.",
      "Close the core OWASP vulnerabilities in your API and configure CORS with an allow-list, enforcing HTTPS, HSTS, and security headers.",
    ],
    explanationAr: [
      "**المصادقة والتفويض سؤالان مختلفان** وخلطهما مصدر ثغرات لا تنتهي: المصادقة تثبت الهوية (من أنت؟) ببيانات اعتماد أو رمز، والتفويض يقرر الصلاحية (ماذا يحق لك؟) بناء على الهوية المثبتة. في `ASP.NET Core` وسيط المصادقة يبني `ClaimsPrincipal` من الرمز أو ملف تعريف الارتباط، ووسيط التفويض يقيّم سياسات معلنة: دور مطلوب، أو مطالبة (`Claim`) بقيمة، أو سياسة مركبة تسمى باسم وتُعاد استخدامها. النتيجة العملية رمزان لا يختلطان: `401` لمن لم يثبت هويته، و`403` لمن أثبتها ولا يملك الصلاحية. وأخطر ثغرة تفويض في الواجهات ليست غياب تسجيل الدخول بل **كسر التفويض على مستوى الكائن** (`BOLA`): مستخدم مصادَق يطلب `/api/orders/123` فيحصل على طلب غيره لأنك تحققت من هويته ولم تتحقق من ملكيته للكائن؛ كل وصول لكائن يجب أن يفلتر بالمالك أو يتحقق منه صراحة، في الاستعلام نفسه لا بعده.",
      "**`JWT`** رمز موقّع يحمل مطالبات (الفاعل `sub` والانتهاء `exp` والمُصدِر `iss` والجمهور `aud` والأدوار) ويُتحقق من توقيعه بمفتاح الخادم دون قاعدة بيانات، فيصلح لواجهات عديمة الحالة تتوسع أفقيًا. قواعد الإنتاج صارمة: عمر قصير (دقائق لا أيام) لأن الرمز المسروق يعمل حتى انتهائه ولا يُلغى بسهولة، وتوقيع قوي بمفتاح سرّي طويل من مخزن أسرار لا من الشيفرة، وتحقق كامل من المُصدِر والجمهور والانتهاء مع سماح انحراف ساعة ضئيل، ولا بيانات حساسة في الحمولة لأنها مقروءة لأي حامل (مشفّرة الترميز لا التشفير). ولجلسات طويلة: رمز تحديث (`Refresh Token`) عشوائي طويل يُخزن مُجزّأً في قاعدة البيانات، يدور عند كل استخدام فيُلغى القديم، ويُكشف إعادة استخدامه كسرقة فتُلغى العائلة كلها. و**`ASP.NET Core Identity`** يدير الجانب الآخر: مستخدمين وأدوارًا وتجزئة كلمات مرور بخوارزمية حديثة مملّحة، وقفلًا بعد محاولات فاشلة، وتأكيد بريد وإعادة تعيين آمنة؛ استخدمه أو مزود هوية خارجيًا، ولا تخترع تخزين كلمات مرور بنفسك أبدًا.",
      "**الأسرار** — مفاتيح توقيع وسلاسل اتصال ومفاتيح واجهات خارجية — مكانها متغيرات البيئة في الإنتاج ومخزن أسرار مدار، ومدير أسرار المستخدم (`User Secrets`) في التطوير المحلي خارج مجلد المشروع، ولا مكان لها في الشيفرة أو `appsettings.json` المُسلَّم أو المستودع أو السجلات. سر دخل مستودعًا مرة يبقى في تاريخه حتى بعد حذفه، فيجب تدويره فورًا لا مجرد حذفه. وحماية البيانات أثناء النقل **`HTTPS` إلزامي** مع إعادة توجيه و`HSTS` يمنع الرجوع لاتصال غير مشفر، وملفات تعريف ارتباط الجلسة بسمات `HttpOnly` و`Secure` و`SameSite` حتى لا يقرأها `JavaScript` ولا تسافر إلا مشفرة. و**`CORS`** ليس حماية خادم بل إذن متصفح: قائمة سماح صريحة بأصول واجهاتك فقط، ولا `AllowAnyOrigin` مع بيانات اعتماد أبدًا، لأنك بذلك تسمح لأي موقع بطلب واجهتك بهوية مستخدميك.",
      "قائمة **`OWASP`** لواجهات `API` خريطة هجومك الدفاعية: حقن `SQL` يُغلق بالاستعلامات المُعامَلة في `EF Core` وعدم دمج مدخلات في `SQL` خام، و`XSS` يُغلق بترميز المخرجات وعدم حقن `HTML` خام من مدخل مستخدم، و`CSRF` يُغلق برموز مضادة مع ملفات تعريف الارتباط أو بالاعتماد على ترويسة `Authorization` في الواجهات، وكسر التفويض يُغلق بفلترة الملكية في كل استعلام، والإفراط في كشف البيانات يُغلق بـ`DTO` معلن لا كيانات كاملة، وغياب تحديد المعدل (`Rate Limiting`) يُغلق بوسيط تحديد يحمي نقاط تسجيل الدخول من التخمين العنيف. أضف ترويسات أمنية وتسجيل أحداث أمنية دون أسرار، وتحديث تبعياتك باستمرار لأن ثغرة مكتبة قديمة ثغرتك أنت. الأمن طبقات: كل طبقة تفترض اختراق سابقتها وتحدّ من ضرره.",
    ],
    explanationEn: [
      "**Authentication and authorization are different questions**, and confusing them is an endless source of vulnerabilities: authentication proves identity (who are you?) with credentials or a token, authorization decides permission (what may you do?) based on the proven identity. In ASP.NET Core the authentication middleware builds a ClaimsPrincipal from the token or cookie, and the authorization middleware evaluates declared policies: a required role, a claim with a value, or a named composite policy reused everywhere. The practical result is two codes never to confuse: 401 for whoever has not proven identity, 403 for whoever proved it but lacks permission. And the most dangerous authorization flaw in APIs is not missing login but **broken object-level authorization** (BOLA): an authenticated user requests /api/orders/123 and receives someone else's order because you verified identity but not ownership of the object; every object access must filter by owner or explicitly verify it, inside the query itself, not after.",
      "**JWT** is a signed token carrying claims (subject sub, expiry exp, issuer iss, audience aud, roles) whose signature is verified with the server's key without a database, suiting stateless APIs that scale horizontally. Production rules are strict: short lifetime (minutes, not days) because a stolen token works until expiry and is not easily revoked, strong signing with a long secret key from a secret store not code, full validation of issuer, audience, and expiry with tiny clock-skew allowance, and no sensitive data in the payload because any holder can read it (encoded, not encrypted). For long sessions: a long random refresh token stored hashed in the database, rotating at every use so the old one dies, with reuse detected as theft revoking the whole family. And **ASP.NET Core Identity** manages the other side: users, roles, password hashing with a modern salted algorithm, lockout after failed attempts, email confirmation, and safe reset; use it or an external identity provider, and never invent password storage yourself.",
      "**Secrets**—signing keys, connection strings, external API keys—belong in environment variables in production and a managed secret store, and in the user secret manager locally outside the project folder, never in code, committed appsettings.json, the repository, or logs. A secret that entered a repository once remains in its history even after deletion, so it must be rotated immediately, not merely removed. Data in transit is protected by **mandatory HTTPS** with redirection and HSTS preventing fallback to unencrypted connections, and session cookies carry HttpOnly, Secure, and SameSite attributes so JavaScript cannot read them and they travel only encrypted. And **CORS** is not server protection but a browser permission: an explicit allow-list of your front-end origins only, never AllowAnyOrigin with credentials, because that lets any website call your API with your users' identity.",
      "The **OWASP** API list is your defensive attack map: SQL injection is closed by EF Core's parameterized queries and never concatenating input into raw SQL, XSS by encoding output and never injecting raw HTML from user input, CSRF by anti-forgery tokens with cookies or by relying on the Authorization header in APIs, broken authorization by ownership filtering in every query, excessive data exposure by declared DTOs not whole entities, and missing rate limiting by a limiter middleware protecting login endpoints from brute-force guessing. Add security headers, security event logging without secrets, and continuous dependency updates because an old library's vulnerability is yours. Security is layers: each assumes the previous was breached and limits its damage.",
    ],
    sections: [
      {
        title: {
          ar: "إصدار `JWT` والتحقق منه وسياسات التفويض وفلترة الملكية ضد `BOLA`",
          en: "Issuing and validating JWT, authorization policies, and ownership filtering against BOLA",
        },
        paragraphs: {
          ar: [
            "لاحظ اكتمال السلسلة: مفتاح التوقيع من الإعدادات السرية لا الشيفرة، والتحقق يشمل المُصدِر والجمهور والانتهاء والتوقيع معًا فلا يكفي واحد منها، وعمر الرمز خمس عشرة دقيقة يقابله رمز تحديث دوّار في تصميم كامل. السياسة المسماة `AdminOnly` تجمع شرط الدور في مكان واحد تعيد استخدامه كل نقطة إدارية، فلا تتشتت قواعد الصلاحية في فحوص يدوية متناقضة. ونقطة طلباتي تستخرج هوية المستخدم من مطالبة `sub` وتفلتر الاستعلام بالمالك نفسه، فطلب غيرك لا يظهر أصلًا ولا يحتاج رفضًا لاحقًا يكشف وجوده.",
            "فرّق في ردودك بين `401` و`403` بدقة لأن العميل يتصرف على أساسهما: الأول يعني سجّل دخولك أو جدّد رمزك، والثاني يعني هويتك معروفة ولا صلاحية لك فلا تحاول مجددًا. ولا تضع في حمولة الرمز ما لا تريد قراءته علنًا: لا كلمات مرور ولا بيانات شخصية حساسة، فالترميز `Base64` ليس تشفيرًا. والمطالبات القليلة الضرورية فقط، لأن كل مطالبة زائدة حجم يسافر مع كل طلب وبيانات قد تتقادم قبل انتهاء الرمز.",
          ],
          en: [
            "Notice the complete chain: the signing key comes from secret configuration not code, validation covers issuer, audience, expiry, and signature together so none alone suffices, and the token's fifteen-minute life is matched by a rotating refresh token in a full design. The named AdminOnly policy gathers the role condition in one place reused by every administrative endpoint, so permission rules never scatter into contradictory manual checks. And the my-orders endpoint extracts user identity from the sub claim and filters the query by owner itself, so someone else's order never appears and needs no later rejection revealing its existence.",
            "Distinguish 401 from 403 precisely in responses because clients act on them: the first means log in or refresh your token, the second means your identity is known and you lack permission, so do not retry. And never place in the token payload what you would not read aloud: no passwords, no sensitive personal data, because Base64 encoding is not encryption. Keep claims to the necessary few, since every extra claim is size traveling with every request and data that may go stale before the token expires.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// Signing key from secret configuration (env var / secret store), never code.
var signingKey = new SymmetricSecurityKey(
    Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]
        ?? throw new InvalidOperationException("Jwt:Key secret is missing.")));

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidateAudience = true,
            ValidAudience = builder.Configuration["Jwt:Audience"],
            ValidateLifetime = true,
            ClockSkew = TimeSpan.FromSeconds(30),
            ValidateIssuerSigningKey = true,
            IssuerSigningKey = signingKey,
        };
    });
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("AdminOnly", policy => policy.RequireRole("admin"));

var app = builder.Build();
app.UseAuthentication();   // who are you?  (builds the identity)
app.UseAuthorization();    // what may you do? (evaluates policies)

app.MapPost("/api/auth/token", (LoginRequest login) =>
{
    // Verify credentials against Identity's hashed passwords here;
    // never compare or store plaintext passwords.
    var claims = new[]
    {
        new Claim(JwtRegisteredClaimNames.Sub, "user-42"),
        new Claim(ClaimTypes.Role, "student"),
    };
    var token = new JwtSecurityToken(
        issuer: builder.Configuration["Jwt:Issuer"],
        audience: builder.Configuration["Jwt:Audience"],
        claims: claims,
        expires: DateTime.UtcNow.AddMinutes(15),   // short-lived by design
        signingCredentials: new SigningCredentials(
            signingKey, SecurityAlgorithms.HmacSha256));
    return TypedResults.Ok(new
    {
        accessToken = new JwtSecurityTokenHandler().WriteToken(token),
        expiresInSeconds = 900,
    });
});

app.MapGet("/api/my-orders", (ClaimsPrincipal user, AppDbContext db) =>
{
    var userId = user.FindFirstValue(JwtRegisteredClaimNames.Sub);
    // Ownership filtered INSIDE the query: BOLA closed by construction.
    return db.Orders.Where(o => o.OwnerId == userId)
                    .Select(o => new OrderDto(o.Id, o.Total))
                    .ToList();
}).RequireAuthorization();

app.MapDelete("/api/admin/courses/{id:int}", (int id) => TypedResults.NoContent())
   .RequireAuthorization("AdminOnly");

app.Run();
public record LoginRequest(string Email, string Password);
public record OrderDto(int Id, decimal Total);`,
          explanation: {
            ar: "تحقق كامل من الرمز بمفتاح سرّي خارج الشيفرة، وعمر قصير، وسياسة تفويض مسماة، وفلترة ملكية داخل الاستعلام تغلق `BOLA` بنيويًا.",
            en: "Full token validation with a secret key outside code, short lifetime, a named authorization policy, and ownership filtering inside the query closing BOLA structurally.",
          },
          expectedOutput:
            "No token returns 401; a student token on the admin route returns 403; my-orders returns only the caller's orders even if other ids are guessed.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمني: حمولة `JWT` مقروءة لأي حامل",
            en: "Security: a JWT payload is readable by any holder",
          },
          body: {
            ar: "التوقيع يمنع التعديل لا القراءة؛ أي شخص يفك ترميز الحمولة ويرى مطالباتها. ضع فيها معرفات وأدوارًا فقط، ولا سر ولا بيانات حساسة أبدًا.",
            en: "The signature prevents modification, not reading; anyone can decode the payload and see its claims. Put only identifiers and roles in it, never secrets or sensitive data.",
          },
        },
      },
      {
        title: {
          ar: "الأسرار و`CORS` و`HTTPS`: ضبط الطبقات التي تنهار بصمت",
          en: "Secrets, CORS, and HTTPS: configuring the layers that collapse silently",
        },
        paragraphs: {
          ar: [
            "أخطر أخطاء الأمن صامتة: مفتاح توقيع في `appsettings.json` المُسلَّم يقرأه كل من يصل للمستودع، و`CORS` مفتوح لأي أصل مع بيانات اعتماد يسمح لأي موقع بانتحال مستخدميك، و`HTTPS` اختياري يترك الرموز تسافر مكشوفة على شبكة عامة. الضبط الصحيح في المثال يجعل كل طبقة صريحة: أسرار من البيئة مع فشل إقلاع صاخب عند غيابها بدل قيمة افتراضية خطرة، وقائمة أصول سماح بأسماء واجهاتك فقط، وإعادة توجيه `HTTPS` و`HSTS` قبل أي منطق، وترويسات أمنية تمنع التأطير وتخمين الأنواع.",
            "وتذكّر أن `CORS` لا يحمي خادمك من طلبات غير المتصفح: مهاجم بـ`curl` يتجاهله تمامًا، فحمايتك الحقيقية مصادقة وتفويض وتحقق مدخلات على الخادم دائمًا. دور `CORS` منع مواقع أخرى من استخدام متصفح مستخدمك واجهةً لهجومها، وهو دور مهم لكنه ليس جدارًا. كذلك تحديد المعدل على نقاط تسجيل الدخول والتسجيل طبقة لا اختيارية: بدونه تخمين كلمات المرور مسألة وقت وحساب فقط.",
          ],
          en: [
            "The most dangerous security mistakes are silent: a signing key in committed appsettings.json read by everyone reaching the repository, CORS open to any origin with credentials letting any website impersonate your users, and optional HTTPS leaving tokens traveling exposed on public networks. The correct configuration in the example makes every layer explicit: secrets from the environment with loud startup failure when missing instead of a dangerous default, an origin allow-list naming only your front ends, HTTPS redirection and HSTS before any logic, and security headers preventing framing and content-type sniffing.",
            "Remember CORS does not protect your server from non-browser requests: an attacker with curl ignores it entirely, so your real protection is always server-side authentication, authorization, and input validation. CORS's role is preventing other websites from using your user's browser as an attack interface, an important role but not a wall. Rate limiting on login and registration endpoints is likewise a non-optional layer: without it, password guessing is only a matter of time and compute.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `var builder = WebApplication.CreateBuilder(args);

// Secrets from environment / secret store; fail loudly if absent.
// Local development: dotnet user-secrets set "Jwt:Key" "..."
// Production: environment variable Jwt__Key or a managed secret store.
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException(
        "Missing Jwt:Key secret. Refusing to start with a default key.");

// CORS: explicit allow-list of YOUR front-end origins only.
builder.Services.AddCors(options =>
    options.AddPolicy("WebApp", policy => policy
        .WithOrigins("https://app.sanad.example", "https://www.sanad.example")
        .AllowAnyHeader()
        .AllowAnyMethod()
        .AllowCredentials()));   // safe ONLY with named origins, never "*"

builder.Services.AddHsts(options =>
{
    options.MaxAge = TimeSpan.FromDays(365);
    options.IncludeSubDomains = true;
});
builder.Services.AddRateLimiter(options =>
    options.AddFixedWindowLimiter("auth", limiter =>
    {
        limiter.PermitLimit = 10;                 // brute-force brake
        limiter.Window = TimeSpan.FromMinutes(1);
    }));

var app = builder.Build();
app.UseHsts();
app.UseHttpsRedirection();                        // tokens never travel clear
app.Use(async (context, next) =>                  // security headers
{
    context.Response.Headers["X-Content-Type-Options"] = "nosniff";
    context.Response.Headers["X-Frame-Options"] = "DENY";
    context.Response.Headers["Referrer-Policy"] = "no-referrer";
    await next(context);
});
app.UseCors("WebApp");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();
app.MapPost("/api/auth/login", () => TypedResults.Ok())
   .RequireRateLimiting("auth");
app.Run();`,
          explanation: {
            ar: "أسرار تفشل بصخب عند غيابها، و`CORS` بأصول مسماة فقط مع بيانات الاعتماد، و`HTTPS` و`HSTS` وترويسات أمنية وتحديد معدل على الدخول.",
            en: "Secrets failing loudly when absent, CORS with named origins only alongside credentials, HTTPS and HSTS, security headers, and rate limiting on login.",
          },
          expectedOutput:
            "Starting without Jwt:Key fails immediately; a browser call from an unlisted origin is blocked by CORS; the 11th login attempt within a minute returns 429.",
        },
        table: {
          title: {
            ar: "جدول قرار: ثغرة `OWASP` وإغلاقها في واجهتك",
            en: "Decision table: OWASP vulnerability and its closure in your API",
          },
          headers: {
            ar: ["الثغرة", "الإغلاق الصحيح", "أين يطبق", "خطأ شائع يفتحها"],
            en: [
              "Vulnerability",
              "Correct closure",
              "Where it applies",
              "Common mistake opening it",
            ],
          },
          rows: [
            {
              cellsAr: [
                "كسر التفويض على الكائن (`BOLA`)",
                "فلترة الملكية داخل كل استعلام كائن",
                "نقاط النهاية وطبقة البيانات",
                "التحقق من تسجيل الدخول فقط ثم جلب الكائن بمعرفه مباشرة",
              ],
              cellsEn: [
                "Broken object-level authorization (BOLA)",
                "Ownership filtering inside every object query",
                "Endpoints and data layer",
                "Checking login only, then fetching the object directly by id",
              ],
            },
            {
              cellsAr: [
                "حقن `SQL`",
                "استعلامات `LINQ` مُعامَلة تلقائيًا",
                "طبقة البيانات كلها",
                "`FromSqlRaw` بدمج مدخل مستخدم في سلسلة `SQL`",
              ],
              cellsEn: [
                "SQL injection",
                "Automatically parameterized LINQ queries",
                "The whole data layer",
                "FromSqlRaw concatenating user input into a SQL string",
              ],
            },
            {
              cellsAr: [
                "كسر المصادقة والتخمين العنيف",
                "تجزئة كلمات مرور حديثة وقفل حساب وتحديد معدل",
                "`Identity` ونقاط الدخول",
                "كلمات مرور صريحة أو تجزئة سريعة بلا ملح ودخول بلا حدود محاولات",
              ],
              cellsEn: [
                "Broken authentication and brute force",
                "Modern password hashing, account lockout, rate limiting",
                "Identity and login endpoints",
                "Plaintext passwords or fast unsalted hashing and unlimited login attempts",
              ],
            },
            {
              cellsAr: [
                "إفراط كشف البيانات",
                "`DTO` معلن بأقل الحقول اللازمة فقط",
                "كل استجابة واجهة",
                "إرجاع كيان قاعدة البيانات كاملًا بحقوله الداخلية",
              ],
              cellsEn: [
                "Excessive data exposure",
                "Declared DTO with only the minimum necessary fields",
                "Every API response",
                "Returning the whole database entity with its internal fields",
              ],
            },
            {
              cellsAr: [
                "إعداد أمني خاطئ (`CORS`/`HTTPS`)",
                "أصول مسماة فقط و`HTTPS` مع `HSTS` وترويسات أمنية",
                "إعداد التطبيق وخط الوسائط",
                "`AllowAnyOrigin` مع بيانات اعتماد واتصال غير مشفر مسموح",
              ],
              cellsEn: [
                "Security misconfiguration (CORS/HTTPS)",
                "Named origins only, HTTPS with HSTS, security headers",
                "Application configuration and middleware pipeline",
                "AllowAnyOrigin with credentials and unencrypted connections allowed",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سر دخل المستودع يجب تدويره لا حذفه فقط",
            en: "Warning: a secret that entered the repository must be rotated, not just deleted",
          },
          body: {
            ar: "حذف السطر لا يمحو التاريخ؛ كل نسخة مستنسخة تحمل السر. دوّر المفتاح فورًا، ثم نظّف، ثم ضع الأسرار حيث تنتمي: بيئة ومخزن أسرار خارج الشيفرة.",
            en: "Deleting the line does not erase history; every clone carries the secret. Rotate the key immediately, then clean up, then put secrets where they belong: environment and secret store outside code.",
          },
        },
      },
      {
        title: {
          ar: "`Identity` ورموز التحديث الدوّارة: جلسات طويلة دون رموز خالدة",
          en: "Identity and rotating refresh tokens: long sessions without immortal tokens",
        },
        paragraphs: {
          ar: [
            "التوازن الصعب: مستخدم يريد بقاء مسجلًا أسابيع، وأمن يريد رمز وصول يموت في دقائق. الحل طبقتان: رمز وصول `JWT` قصير لا يُخزن خادميًا، ورمز تحديث عشوائي طويل يُخزن مُجزّأً في قاعدة البيانات مرتبطًا بالمستخدم وجهازه وانتهائه. عند التحديث يُلغى الرمز القديم ويُصدر جديد (دوران)، فإن قُدّم رمز ملغى سابقًا فتلك علامة سرقة تُبطل عائلة الرموز كلها وتجبر تسجيل دخول جديدًا. وبهذا سرقة رمز وصول تمنح دقائق، وسرقة رمز تحديث تُكتشف عند أول استخدام مزدوج، وإلغاء جلسة جهاز بعينه ممكن بحذف رمزه المخزن.",
            "و`ASP.NET Core Identity` يختصر جانب المستخدمين: جداول مستخدمين وأدوار عبر `EF Core`، وتجزئة كلمات مرور بخوارزمية مملّحة حديثة مع ترقية تلقائية، وقفل مؤقت بعد محاولات فاشلة، ورموز تأكيد بريد وإعادة تعيين منتهية الصلاحية. لمحتك العملية: سجّله بـ`AddIdentity` مع مخزن `EF Core`، واستخدم `UserManager` و`SignInManager` بدل لمس جداوله مباشرة، واضبط سياسة كلمات مرور وقفل معقولة. ما لا تفعله أبدًا: تخزين كلمة مرور صريحة أو تجزئة سريعة من اختراعك، فكسرها عند تسرب القاعدة مسألة ساعات.",
          ],
          en: [
            "The hard balance: a user wants to stay signed in for weeks, security wants an access token dying in minutes. The solution is two layers: a short JWT access token not stored server-side, and a long random refresh token stored hashed in the database bound to user, device, and expiry. At refresh, the old token is revoked and a new one issued (rotation); if a previously revoked token is presented, that is a theft signal invalidating the whole token family and forcing fresh login. Thus a stolen access token grants minutes, a stolen refresh token is detected at the first double use, and revoking one device's session is possible by deleting its stored token.",
            "ASP.NET Core Identity shortens the user side: user and role tables via EF Core, password hashing with a modern salted algorithm with automatic upgrade, temporary lockout after failed attempts, and expiring email-confirmation and reset tokens. Your practical outline: register it with AddIdentity and the EF Core store, use UserManager and SignInManager instead of touching its tables directly, and set sane password and lockout policies. What you never do: store plaintext passwords or a fast hash of your own invention, because cracking them after a database leak is a matter of hours.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.Security.Cryptography;
using Microsoft.AspNetCore.Identity;

// Identity registration outline (Program.cs):
// builder.Services.AddIdentity<AppUser, IdentityRole>(options =>
// {
//     options.Password.RequiredLength = 10;
//     options.Lockout.MaxFailedAccessAttempts = 5;
//     options.Lockout.DefaultLockoutTimeSpan = TimeSpan.FromMinutes(15);
//     options.User.RequireUniqueEmail = true;
// }).AddEntityFrameworkStores<AppDbContext>()
//   .AddDefaultTokenProviders();

public sealed class RefreshTokenService(AppDbContext db)
{
    // Issue: random token to the client, only its HASH stored server-side.
    public async Task<string> IssueAsync(string userId, CancellationToken ct)
    {
        var raw = Convert.ToBase64String(RandomNumberGenerator.GetBytes(64));
        db.RefreshTokens.Add(new RefreshToken
        {
            UserId = userId,
            TokenHash = Hash(raw),
            ExpiresAt = DateTimeOffset.UtcNow.AddDays(14),
        });
        await db.SaveChangesAsync(ct);
        return raw;
    }

    // Rotate: old token dies, new one issued. Reuse of a dead token
    // means theft: revoke the user's whole token family.
    public async Task<string?> RotateAsync(string presented, CancellationToken ct)
    {
        var hash = Hash(presented);
        var stored = await db.RefreshTokens
            .FirstOrDefaultAsync(t => t.TokenHash == hash, ct);
        if (stored is null) return null;
        if (stored.RevokedAt is not null)
        {
            await db.RefreshTokens
                .Where(t => t.UserId == stored.UserId && t.RevokedAt == null)
                .ExecuteUpdateAsync(s => s.SetProperty(
                    t => t.RevokedAt, DateTimeOffset.UtcNow), ct);
            return null;   // theft detected: force fresh login everywhere
        }
        if (stored.ExpiresAt < DateTimeOffset.UtcNow) return null;
        stored.RevokedAt = DateTimeOffset.UtcNow;
        await db.SaveChangesAsync(ct);
        return await IssueAsync(stored.UserId, ct);
    }

    private static string Hash(string raw) =>
        Convert.ToHexString(SHA256.HashData(System.Text.Encoding.UTF8.GetBytes(raw)));
}

public sealed class RefreshToken
{
    public int Id { get; set; }
    public string UserId { get; set; } = "";
    public string TokenHash { get; set; } = "";
    public DateTimeOffset ExpiresAt { get; set; }
    public DateTimeOffset? RevokedAt { get; set; }
}`,
          explanation: {
            ar: "رمز تحديث عشوائي يُخزن مُجزّأً ويدور عند كل استخدام، وإعادة استخدام رمز ملغى تكشف السرقة فتُلغي عائلة الرموز كلها.",
            en: "A random refresh token stored hashed and rotating at every use; reuse of a revoked token exposes theft and revokes the whole token family.",
          },
          expectedOutput:
            "Refresh returns a new token and the old one stops working; presenting the old token again revokes all the user's sessions and forces fresh login.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا تخترع تشفيرًا ولا تخزين كلمات مرور",
            en: "Note: never invent cryptography or password storage",
          },
          body: {
            ar: "`Identity` ومزودو الهوية المعروفون اختبروا التجزئة والقفل والرموز على نطاق واسع؛ شيفرتك الخاصة في هذا المجال ثغرة تنتظر من يجدها.",
            en: "Identity and known identity providers have tested hashing, lockout, and tokens at scale; your own code in this domain is a vulnerability waiting to be found.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "فخ أمني: مصادقة بلا تفويض على الكائن (`BOLA`)",
          en: "Security pitfall: authentication without object authorization (BOLA)",
        },
        body: {
          ar: "تسجيل الدخول لا يعني ملكية كل كائن؛ جلب طلب بمعرفه دون فلترة مالك يسلّم بيانات الغير لأي مستخدم مصادَق يخمّن معرفات متسلسلة. فلتر الملكية داخل الاستعلام دائمًا.",
          en: "Being logged in does not mean owning every object; fetching an order by id without owner filtering hands others' data to any authenticated user guessing sequential ids. Always filter ownership inside the query.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: رمز `JWT` طويل العمر ومفتاحه في الشيفرة",
          en: "Security pitfall: a long-lived JWT with its key in code",
        },
        body: {
          ar: "رمز يعيش ثلاثين يومًا ومفتاح توقيعه في المستودع يعني أن تسربًا واحدًا يمنح انتحال أي مستخدم لشهر. عمر دقائق، ومفتاح من مخزن أسرار، ورمز تحديث دوّار قابل للإلغاء.",
          en: "A token living thirty days with its signing key in the repository means one leak grants impersonating any user for a month. Minutes of lifetime, a key from a secret store, and a rotating revocable refresh token.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `CORS` مفتوح ظنًا أنه يحل مشاكل الاتصال",
          en: "Pitfall: open CORS thinking it solves connection problems",
        },
        body: {
          ar: "`AllowAnyOrigin` مع بيانات اعتماد يحوّل متصفح كل مستخدم إلى وكيل لأي موقع مهاجم. سمِّ أصول واجهاتك صراحة، وتذكّر أن `CORS` إذن متصفح لا حماية خادم.",
          en: "AllowAnyOrigin with credentials turns every user's browser into a proxy for any attacking website. Name your front-end origins explicitly, and remember CORS is a browser permission, not server protection.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حماية واجهة مهام بمصادقة وتفويض وملكية",
          en: "Exercise 1: protect a tasks API with authentication, authorization, and ownership",
        },
        prompt: {
          ar: "خذ واجهة المهام من الدرس الأول واحمِها: إصدار `JWT` قصير العمر بعد تحقق بيانات اعتماد، ونقاط مهام تتطلب مصادقة وتفلتر بالمالك، ونقطة إدارية بسياسة دور، و`CORS` بأصل مسمى واحد، وتحديد معدل على الدخول.",
          en: "Take the tasks API from lesson one and protect it: short-lived JWT issuance after credential verification, task endpoints requiring authentication and filtering by owner, an admin endpoint with a role policy, CORS with one named origin, and rate limiting on login.",
        },
        requirements: {
          ar: [
            "لا نقطة مهام تعمل دون رمز (`401`)، ولا مستخدم يرى مهام غيره مهما خمّن المعرفات.",
            "نقطة إدارية ترجع `403` لغير الإداري رغم رمز صحيح، بسياسة مسماة.",
            "مفتاح التوقيع من الإعدادات السرية مع فشل إقلاع عند غيابه، وعمر رمز لا يتجاوز 15 دقيقة.",
          ],
          en: [
            "No task endpoint works without a token (401), and no user sees another's tasks however they guess ids.",
            "An admin endpoint returns 403 to non-admins despite a valid token, via a named policy.",
            "The signing key comes from secret configuration with startup failure when absent, and token lifetime does not exceed 15 minutes.",
          ],
        },
        hint: {
          ar: "اجمع قطع الدرس الثلاث: إصدار الرمز، وسيطا المصادقة والتفويض بالترتيب، وفلترة مالك داخل الاستعلام.",
          en: "Assemble the lesson's three pieces: token issuance, authentication and authorization middleware in order, and owner filtering inside the query.",
        },
        solution: {
          language: "csharp",
          code: `using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);
var signingKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(
    builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Missing Jwt:Key secret.")));

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true, ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidateAudience = true, ValidAudience = builder.Configuration["Jwt:Audience"],
        ValidateLifetime = true, ClockSkew = TimeSpan.FromSeconds(30),
        ValidateIssuerSigningKey = true, IssuerSigningKey = signingKey,
    });
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("AdminOnly", p => p.RequireRole("admin"));
builder.Services.AddCors(o => o.AddPolicy("WebApp", p => p
    .WithOrigins("https://app.sanad.example")
    .AllowAnyHeader().AllowAnyMethod().AllowCredentials()));
builder.Services.AddRateLimiter(o => o.AddFixedWindowLimiter("auth", l =>
{
    l.PermitLimit = 10;
    l.Window = TimeSpan.FromMinutes(1);
}));

var app = builder.Build();
app.UseHttpsRedirection();
app.UseCors("WebApp");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapPost("/api/auth/login", (LoginRequest login) =>
{
    // Verify against Identity hashed passwords in a real system.
    var claims = new[]
    {
        new Claim(JwtRegisteredClaimNames.Sub, "user-42"),
        new Claim(ClaimTypes.Role, "student"),
    };
    var token = new JwtSecurityToken(
        builder.Configuration["Jwt:Issuer"],
        builder.Configuration["Jwt:Audience"],
        claims,
        expires: DateTime.UtcNow.AddMinutes(15),
        signingCredentials: new SigningCredentials(
            signingKey, SecurityAlgorithms.HmacSha256));
    return TypedResults.Ok(new
    {
        accessToken = new JwtSecurityTokenHandler().WriteToken(token),
    });
}).RequireRateLimiting("auth");

app.MapGet("/api/my-tasks", (ClaimsPrincipal user, AppDbContext db) =>
{
    var userId = user.FindFirstValue(JwtRegisteredClaimNames.Sub);
    return db.Tasks.Where(t => t.OwnerId == userId)   // BOLA closed in query
                   .Select(t => new TaskDto(t.Id, t.Title))
                   .ToList();
}).RequireAuthorization();

app.MapGet("/api/admin/stats", () => TypedResults.Ok(new { users = 128 }))
   .RequireAuthorization("AdminOnly");
app.Run();

public record LoginRequest(string Email, string Password);
public record TaskDto(int Id, string Title);`,
          explanation: {
            ar: "كل طبقة في مكانها: رمز قصير بمفتاح سرّي، وسيطان مرتبان، ملكية مفلترة في الاستعلام، سياسة دور، `CORS` مسمى، وتحديد معدل على الدخول.",
            en: "Every layer in place: short token with secret key, ordered middleware, ownership filtered in the query, role policy, named CORS, and rate limiting on login.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تدقيق أمني لواجهة مريضة وإصلاحها بندًا بندًا",
          en: "Exercise 2: security-audit a sick API and fix it item by item",
        },
        prompt: {
          ar: "واجهة فيها: مفتاح توقيع في الشيفرة، ورمز يعيش 30 يومًا، و`AllowAnyOrigin` مع بيانات اعتماد، وجلب كائن بمعرفه دون مالك، وكلمة مرور مقارنة نصيًا. عدّد كل ثغرة وخطورتها وإصلاحها، واكتب الضبط المصحح.",
          en: "An API has: a signing key in code, a 30-day token, AllowAnyOrigin with credentials, object fetch by id without owner, and plaintext password comparison. List each vulnerability, its severity, and its fix, and write the corrected configuration.",
        },
        requirements: {
          ar: [
            "تصنيف كل بند ضمن مفهومه: أسرار، عمر رمز، `CORS`، `BOLA`، تخزين كلمات مرور.",
            "إصلاح فوري للمفتاح المسرب بالتدوير لا الحذف، مع تبرير تاريخ المستودع.",
            "ضبط مصحح مكتوب: سر من البيئة، عمر دقائق، أصول مسماة، فلترة مالك، تجزئة `Identity`.",
          ],
          en: [
            "Classify each item under its concept: secrets, token lifetime, CORS, BOLA, password storage.",
            "Immediate fix for the leaked key by rotation, not deletion, justified by repository history.",
            "Corrected configuration written: secret from environment, minutes of lifetime, named origins, owner filtering, Identity hashing.",
          ],
        },
        hint: {
          ar: "كل بند يقابل قسمًا من الدرس؛ رتّب الإصلاحات بخطورة الاستغلال لا بترتيب اكتشافها.",
          en: "Each item maps to a lesson section; order fixes by exploit severity, not discovery order.",
        },
        solution: {
          language: "csharp",
          code: `// AUDIT FINDINGS (severity order):
// 1. CRITICAL BOLA: object fetched by id without owner filter ->
//    any authenticated user reads everyone's data. Fix: filter in query.
// 2. CRITICAL plaintext passwords -> one DB leak cracks every account.
//    Fix: ASP.NET Core Identity salted hashing + lockout.
// 3. HIGH signing key in code/repo -> anyone with the repo forges tokens.
//    Fix: ROTATE the key now (history keeps the old one), load from
//    environment / secret store, fail startup when missing.
// 4. HIGH 30-day access token -> stolen token impersonates for a month.
//    Fix: 15-minute access token + rotating hashed refresh token.
// 5. MEDIUM AllowAnyOrigin + credentials -> any site rides user browsers.
//    Fix: named origin allow-list only.

var builder = WebApplication.CreateBuilder(args);
var signingKey = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(
    System.Text.Encoding.UTF8.GetBytes(
        builder.Configuration["Jwt:Key"]   // rotated secret, from environment
        ?? throw new InvalidOperationException("Missing Jwt:Key secret.")));

builder.Services.AddCors(o => o.AddPolicy("WebApp", p => p
    .WithOrigins("https://app.sanad.example")   // named origins only
    .AllowAnyHeader().AllowAnyMethod().AllowCredentials()));
builder.Services.AddHsts(o => o.MaxAge = TimeSpan.FromDays(365));

var app = builder.Build();
app.UseHsts();
app.UseHttpsRedirection();
app.UseCors("WebApp");
app.UseAuthentication();
app.UseAuthorization();

// BOLA fixed: ownership inside the query, guessed ids reveal nothing.
app.MapGet("/api/orders/{id:int}",
    (int id, System.Security.Claims.ClaimsPrincipal user, AppDbContext db) =>
{
    var userId = user.FindFirstValue(
        System.IdentityModel.Tokens.Jwt.JwtRegisteredClaimNames.Sub);
    var order = db.Orders
        .Where(o => o.Id == id && o.OwnerId == userId)
        .Select(o => new { o.Id, o.Total })
        .FirstOrDefault();
    return order is null ? Results.NotFound() : Results.Ok(order);
}).RequireAuthorization();
app.Run();`,
          explanation: {
            ar: "كل ثغرة أُصلحت في طبقتها: ملكية في الاستعلام، تجزئة `Identity`، تدوير مفتاح وسر من البيئة، عمر رمز دقائق، وأصول `CORS` مسماة.",
            en: "Each vulnerability fixed in its layer: ownership in the query, Identity hashing, key rotation with secret from environment, minutes-long tokens, and named CORS origins.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصادقة من أنت والتفويض ماذا يحق لك: `401` لهوية غير مثبتة و`403` لصلاحية ناقصة، ووسيطاهما بالترتيب دائمًا.",
      "`BOLA` أخطر ثغرات الواجهات: فلتر الملكية داخل كل استعلام كائن، فتسجيل الدخول لا يعني ملكية كل شيء.",
      "`JWT` قصير العمر بمفتاح سرّي خارج الشيفرة وتحقق كامل، ورمز تحديث دوّار مُجزّأ قابل للإلغاء للجلسات الطويلة.",
      "الأسرار في البيئة ومخزن الأسرار، والمسرّب يُدوَّر لا يُحذف، وكلمات المرور تجزئة `Identity` لا اختراع خاص.",
      "`CORS` أصول مسماة فقط، و`HTTPS` مع `HSTS` إلزامي، وتحديد معدل على الدخول؛ الأمن طبقات كل منها تحد ضرر اختراق سابقتها.",
    ],
    takeawaysEn: [
      "Authentication is who you are, authorization what you may do: 401 for unproven identity, 403 for missing permission, middleware always in order.",
      "BOLA is the most dangerous API flaw: filter ownership inside every object query, because being logged in does not mean owning everything.",
      "Short-lived JWT with a secret key outside code and full validation, plus a rotating hashed revocable refresh token for long sessions.",
      "Secrets live in environment and secret store, leaked ones are rotated not deleted, and passwords use Identity hashing, never home-grown schemes.",
      "CORS with named origins only, mandatory HTTPS with HSTS, and rate limiting on login; security is layers, each limiting the damage of a breached predecessor.",
    ],
    glossary: [
      {
        term: "Authentication vs Authorization",
        definition: {
          ar: "المصادقة إثبات الهوية وبناء المطالبات، والتفويض قرار الصلاحية بناء عليها؛ خلطهما أو عكس وسيطيهما يرفض المشروع أو يفتح المحظور.",
          en: "Authentication proves identity and builds claims; authorization decides permission based on it; confusing them or reversing their middleware rejects the legitimate or opens the forbidden.",
        },
      },
      {
        term: "JWT",
        definition: {
          ar: "رمز موقّع يحمل مطالبات كالفاعل والانتهاء والمُصدِر، يُتحقق من توقيعه دون قاعدة بيانات، وحمولته مقروءة لأي حامل فلا أسرار فيها.",
          en: "A signed token carrying claims such as subject, expiry, and issuer, verified by signature without a database; its payload is readable by any holder, so no secrets belong in it.",
        },
      },
      {
        term: "BOLA",
        definition: {
          ar: "كسر التفويض على مستوى الكائن: مستخدم مصادَق يصل لكائن غيره بتخمين معرفه لأن الملكية لم تُفلتر في الاستعلام، وهي أخطر ثغرات الواجهات شيوعًا.",
          en: "Broken object-level authorization: an authenticated user reaches another's object by guessing its id because ownership was not filtered in the query; the most common dangerous API flaw.",
        },
      },
      {
        term: "Refresh Token Rotation",
        definition: {
          ar: "إلغاء رمز التحديث عند كل استخدام وإصدار جديد مخزن مُجزّأً، فتكشف إعادة استخدام القديم سرقة وتُلغي عائلة الرموز كلها.",
          en: "Revoking the refresh token at every use and issuing a new hashed-stored one, so reuse of the old exposes theft and revokes the whole token family.",
        },
      },
      {
        term: "CORS",
        definition: {
          ar: "إذن متصفح يحدد أي أصول ويب تستطيع طلب واجهتك من متصفح المستخدم؛ قائمة أصول مسماة فقط، وليس حماية خادم من طلبات مباشرة.",
          en: "A browser permission defining which web origins may call your API from a user's browser; named-origin allow-list only, and not server protection against direct requests.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-auth-security-demo.js
// Simulates JWT issue/validate, 401 vs 403, BOLA filtering, CORS.

const crypto = require("crypto");
const SECRET = "demo-secret-from-environment-not-code";
const b64 = (obj) => Buffer.from(JSON.stringify(obj)).toString("base64url");

function issueToken(sub, role, minutes) {
  const header = b64({ alg: "HS256", typ: "JWT" });
  const payload = b64({
    sub, role, iss: "sanad", aud: "sanad-api",
    exp: Math.floor(Date.now() / 1000) + minutes * 60,
  });
  const signature = crypto.createHmac("sha256", SECRET)
    .update(header + "." + payload).digest("base64url");
  return header + "." + payload + "." + signature;
}

function validate(token) {
  const [header, payload, signature] = token.split(".");
  const expected = crypto.createHmac("sha256", SECRET)
    .update(header + "." + payload).digest("base64url");
  if (signature !== expected) return { ok: false, reason: "bad signature" };
  const claims = JSON.parse(Buffer.from(payload, "base64url").toString());
  if (claims.exp < Date.now() / 1000) return { ok: false, reason: "expired" };
  if (claims.iss !== "sanad" || claims.aud !== "sanad-api")
    return { ok: false, reason: "wrong issuer/audience" };
  return { ok: true, claims };
}

const student = issueToken("user-42", "student", 15);
console.log("payload is readable by any holder:",
  Buffer.from(student.split(".")[1], "base64url").toString());
console.log("valid token:", validate(student).ok);
console.log("tampered token:", validate(student.slice(0, -2) + "xx").reason);
console.log("expired token:", validate(issueToken("user-42", "student", -1)).reason);

// 401 vs 403 and BOLA ownership filtering.
const orders = [
  { id: 1, ownerId: "user-42", total: 120 },
  { id: 2, ownerId: "user-99", total: 300 },
];
function getOrder(token, id) {
  if (!token) return { status: 401, why: "identity not proven" };
  const v = validate(token);
  if (!v.ok) return { status: 401, why: v.reason };
  const order = orders.find((o) => o.id === id && o.ownerId === v.claims.sub);
  return order ? { status: 200, order } : { status: 404, why: "not yours / absent" };
}
console.log("no token:", getOrder(null, 1).status);
console.log("own order:", JSON.stringify(getOrder(student, 1)));
console.log("guessed other's order:", getOrder(student, 2).status, "(BOLA closed)");
function adminOnly(token) {
  const v = validate(token);
  return v.claims.role === "admin"
    ? { status: 200 } : { status: 403, why: "known identity, no permission" };
}
console.log("student on admin route:", JSON.stringify(adminOnly(student)));

// CORS allow-list.
const allowedOrigins = ["https://app.sanad.example"];
for (const origin of ["https://app.sanad.example", "https://evil.example"])
  console.log("CORS", origin, "->", allowedOrigins.includes(origin) ? "allowed" : "blocked");`,
    quiz: [
      {
        questionAr:
          "مستخدم مصادَق غيّر معرف الطلب في الرابط من `/api/orders/10` إلى `/api/orders/11` فحصل على طلب مستخدم آخر كاملًا. ما الثغرة وإصلاحها البنيوي؟",
        questionEn:
          "An authenticated user changed the order id in the URL from /api/orders/10 to /api/orders/11 and received another user's complete order. What is the vulnerability and its structural fix?",
        optionsAr: [
          "حقن `SQL`؛ علاجه استعلامات مُعامَلة",
          "`XSS`؛ علاجه ترميز المخرجات",
          "`BOLA` كسر تفويض على الكائن؛ علاجه فلترة الملكية داخل الاستعلام نفسه فلا يظهر كائن الغير أصلًا",
          "`CSRF`؛ علاجه رمز مضاد للتزوير",
        ],
        optionsEn: [
          "SQL injection; cured by parameterized queries",
          "XSS; cured by output encoding",
          "BOLA, broken object-level authorization; cured by filtering ownership inside the query itself so others' objects never appear",
          "CSRF; cured by an anti-forgery token",
        ],
        answer: 2,
        explanationAr:
          "الهوية مثبتة لكن ملكية الكائن لم تُفحص؛ الفلترة بالمالك داخل الاستعلام تغلق الثغرة بنيويًا ولا تكشف حتى وجود كائن الغير.",
        explanationEn:
          "Identity was proven but object ownership never checked; filtering by owner inside the query closes the flaw structurally and does not even reveal others' objects exist.",
      },
      {
        questionAr:
          "وجدت مفتاح توقيع `JWT` مكتوبًا في الشيفرة ومُسلَّمًا للمستودع منذ شهر. ما الإجراء الصحيح الكامل؟",
        questionEn:
          "You found a JWT signing key written in code and committed to the repository a month ago. What is the complete correct action?",
        optionsAr: [
          "حذف السطر وتسليم التعديل، فيختفي السر",
          "نقله إلى `appsettings.json` بدل الشيفرة",
          "تركه ما دام المستودع خاصًا حاليًا",
          "تدوير المفتاح فورًا لأن التاريخ والنسخ المستنسخة تحمل القديم، ثم تحميل الجديد من بيئة أو مخزن أسرار مع فشل إقلاع عند غيابه",
        ],
        optionsEn: [
          "Delete the line and commit, so the secret disappears",
          "Move it to appsettings.json instead of code",
          "Leave it while the repository is currently private",
          "Rotate the key immediately because history and clones carry the old one, then load the new from environment or secret store with startup failure when absent",
        ],
        answer: 3,
        explanationAr:
          "السر المُسلَّم مسرّب بحكم التاريخ والاستنساخ؛ الحذف تجميل، والتدوير وحده يبطل القديم، والمكان الصحيح خارج الشيفرة والمستودع.",
        explanationEn:
          "A committed secret is leaked by history and cloning; deletion is cosmetic, rotation alone invalidates the old, and the right place is outside code and repository.",
      },
      {
        questionAr:
          "طلب بلا رمز إلى نقطة محمية، وطلب آخر برمز طالب صحيح إلى نقطة إدارية. ما رمزا الاستجابة الصحيحان ولماذا يفرق العميل بينهما؟",
        questionEn:
          "A request with no token to a protected endpoint, and another with a valid student token to an admin endpoint. What are the correct status codes and why does the client distinguish them?",
        optionsAr: [
          "`401` للأول فيسجّل العميل دخوله أو يجدّد رمزه، و`403` للثاني فلا يحاول مجددًا لأن هويته معروفة وصلاحيته ناقصة",
          "`403` للأول و`401` للثاني، والعميل يعيد المحاولة في الحالتين",
          "`404` لكليهما إخفاءً لوجود النقاط",
          "`500` لكليهما لأن الأمن فشل داخلي",
        ],
        optionsEn: [
          "401 for the first so the client logs in or refreshes its token, 403 for the second so it does not retry because identity is known and permission lacking",
          "403 for the first and 401 for the second, and the client retries in both cases",
          "404 for both, hiding the endpoints' existence",
          "500 for both because security is an internal failure",
        ],
        answer: 0,
        explanationAr:
          "الرمز دلالة تصرف: `401` مشكلة هوية قابلة للحل بالدخول، و`403` مشكلة صلاحية لا يحلها تكرار المحاولة بالهوية نفسها.",
        explanationEn:
          "The code is behavioral semantics: 401 is an identity problem solvable by logging in, 403 a permission problem no retry with the same identity solves.",
      },
      {
        questionAr:
          "لماذا رمز وصول يعيش 15 دقيقة مع رمز تحديث دوّار أفضل أمنيًا من رمز وصول واحد يعيش 30 يومًا؟",
        questionEn:
          "Why is a 15-minute access token with a rotating refresh token more secure than one 30-day access token?",
        optionsAr: [
          "لأنه أسرع في التحقق دائمًا",
          "لأن سرقة رمز الوصول تمنح دقائق فقط، ورمز التحديث مخزن مُجزّأً قابل للإلغاء ودورانه يكشف السرقة عند إعادة استخدام القديم",
          "لأن الرموز القصيرة لا تحتاج توقيعًا",
          "لأن المستخدم يسجل دخوله كل 15 دقيقة فينتبه",
        ],
        optionsEn: [
          "Because it always validates faster",
          "Because a stolen access token grants only minutes, while the refresh token is stored hashed, revocable, and its rotation exposes theft on old-token reuse",
          "Because short tokens need no signature",
          "Because the user logs in every 15 minutes and stays alert",
        ],
        answer: 1,
        explanationAr:
          "تقصير عمر ما لا يُلغى وتخزين ما يُلغى مُجزّأً مع دوران كاشف للسرقة: توازن جلسة طويلة للمستخدم وضرر محدود عند التسرب.",
        explanationEn:
          "Shortening the life of what cannot be revoked and storing what can be revoked hashed with theft-detecting rotation: long sessions for the user, limited damage on leak.",
      },
    ],
  },
  {
    slug: "csharp-testing-xunit",
    titleAr:
      "الاختبار الاحترافي في `.NET`: `xUnit` ونمط `AAA` والمحاكاة واختبارات التكامل بـ`WebApplicationFactory` وتغطية ذات معنى",
    titleEn:
      "Professional testing in .NET: xUnit, the AAA pattern, mocks, integration tests with WebApplicationFactory, and meaningful coverage",
    summaryAr:
      "شيفرة بلا اختبارات وعدٌ بلا دليل، وفي هذا الدرس نبني شبكة الأمان التي تسمح بتطوير واجهة وبيانات وأمن الوحدة كلها بثقة. نكتب اختبارات وحدة بـ`xUnit` على نمط `AAA` الصارم — رتّب، نفّذ، أكّد — بأسماء تصف السلوك لا الدالة، ونعزل التبعيات بمحاكاة (`Mocks`) دون إفراط يحوّل الاختبار إلى مرآة للتنفيذ، ونصعد إلى اختبارات تكامل تشغّل التطبيق الحقيقي كاملًا عبر `WebApplicationFactory` فتختبر الوسائط والمصادقة والربط والتحقق كما يراها العميل فعلًا، مع قاعدة بيانات اختبار معزولة لا تلوث بيانات التطوير. ونختم بفلسفة تغطية ذات معنى: النسبة المئوية مؤشر لا هدف، والاختبار الجيد يفشل لسبب واحد واضح وينجح بثبات دون تذبذب، وهرم الاختبارات يوزع الجهد حيث العائد أعلى. من يتقن هذا الدرس يغيّر شيفرته بلا خوف، ومن يهمله يجمّد مشروعه خوفًا من كسر ما لا يراه.",
    summaryEn:
      "Code without tests is a promise without proof, and in this lesson we build the safety net that lets the whole unit's API, data, and security evolve with confidence. We write unit tests with xUnit in the strict AAA pattern—arrange, act, assert—with names describing behavior, not functions, isolate dependencies with mocks without excess that turns a test into a mirror of the implementation, and climb to integration tests running the real complete application through WebApplicationFactory, testing middleware, authentication, binding, and validation exactly as the client sees them, with an isolated test database never polluting development data. We close with a philosophy of meaningful coverage: the percentage is an indicator, not a goal, a good test fails for one clear reason and passes deterministically without flakiness, and the test pyramid distributes effort where return is highest. Master this lesson and you change code without fear; neglect it and your project freezes for fear of breaking what you cannot see.",
    duration: "75 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-with-dotnet-test",
    prerequisitesAr: [
      "دروس الوحدة السابقة: واجهة `Minimal APIs` وحقن التبعيات، و`EF Core`، والمصادقة، لأن اختبارات التكامل تشغّل هذا البناء كاملًا وتتحقق منه.",
      "تصميم قابل للاختبار: تبعيات معلنة بواجهات (`Interfaces`) وحقن عبر المُنشئ، فالمحاكاة تستبدل واجهات لا أصنافًا صلبة.",
      "تشغيل `dotnet test` وقراءة مخرجاته، وإنشاء مشروع اختبار بـ`dotnet new xunit` وربطه بمشروع التطبيق.",
    ],
    prerequisitesEn: [
      "The unit's previous lessons: minimal APIs and dependency injection, EF Core, and authentication, because integration tests run this whole construction and verify it.",
      "Testable design: dependencies declared as interfaces and injected via constructor, since mocks replace interfaces, not rigid classes.",
      "Running dotnet test and reading its output, and creating a test project with dotnet new xunit referencing the application project.",
    ],
    objectivesAr: [
      "كتابة اختبارات وحدة `xUnit` بنمط `AAA` وأسماء سلوكية و`Theory` ببيانات متعددة لحالات الحدود والمدخلات الفاسدة.",
      "عزل التبعيات بمحاكاة مدروسة: بدائل يدوية أو مكتبة محاكاة، والتحقق من السلوك لا من تفاصيل التنفيذ الداخلية.",
      "بناء اختبارات تكامل بـ`WebApplicationFactory` تشغّل خط الوسائط كاملًا وتختبر رموز الحالة والعقود والمصادقة كما يراها العميل.",
      "عزل بيانات الاختبار: قاعدة بيانات اختبار مستقلة أو حاويات، وبذور حتمية، وتنظيف يجعل كل اختبار مستقلًا قابلًا للتوازي.",
      "قياس التغطية وتفسيرها بمعنى: تغطية السلوك الحرج والحدود، وكشف الاختبارات المتذبذبة والهشة وإصلاح أسبابها.",
    ],
    objectivesEn: [
      "Write xUnit unit tests in the AAA pattern with behavioral names and Theory data sets for boundary and invalid-input cases.",
      "Isolate dependencies with deliberate mocks: hand-written fakes or a mocking library, verifying behavior not internal implementation details.",
      "Build integration tests with WebApplicationFactory running the full middleware pipeline, testing status codes, contracts, and authentication as the client sees them.",
      "Isolate test data: an independent test database or containers, deterministic seeding, and cleanup making every test independent and parallelizable.",
      "Measure and interpret coverage meaningfully: covering critical behavior and boundaries, and detecting flaky brittle tests and fixing their causes.",
    ],
    explanationAr: [
      "اختبار الوحدة الجيد **وثيقة سلوك تنفيذية**: اسمه يصف شرطًا ونتيجة متوقعة، وجسمه ثلاث مراحل لا تختلط على نمط `AAA`: رتّب (`Arrange`) المدخلات والبدائل، نفّذ (`Act`) فعلًا واحدًا هو موضوع الاختبار، أكّد (`Assert`) نتيجة واحدة منطقيًا. في `xUnit` سمة `Fact` لاختبار مفرد و`Theory` مع `InlineData` لتشغيل المنطق نفسه على حالات حدود متعددة: صفر وسالب وحد أقصى ومدخل فارغ، لأن الأخطاء تسكن الحدود لا المنتصف المريح. وكل اختبار مستقل تمامًا: لا ترتيب مفترض، ولا حالة مشتركة تتسرب بين الاختبارات، ولا اعتماد على وقت أو شبكة أو عشوائية غير مضبوطة، لأن `xUnit` يشغّل الاختبارات متوازية افتراضيًا والاختبار المتذبذب (`Flaky`) الذي ينجح ويفشل بلا تغيير يقتل ثقة الفريق بالشبكة كلها أسرع من غيابها.",
      "**المحاكاة** تعزل وحدة الاختبار عن تبعياتها البطيئة أو الخارجية: قاعدة بيانات وبريد وواجهة دفع وساعة نظام. البديل اليدوي (`Fake`) تنفيذ بسيط بواجهة التبعية تتحكم في ردوده، ومكتبة المحاكاة تولّد بديلًا تضبط سلوكه وتتحقق من استدعاءاته. القاعدة الذهبية: حاكِ عند حدود نظامك لا داخل منطقك، وتحقّق من **السلوك المرئي** (النتيجة والآثار المعلنة) لا من خطوات التنفيذ الداخلية، فاختبار يتحقق من كل استدعاء داخلي ينكسر مع كل إعادة هيكلة سليمة ويتحول من شبكة أمان إلى قيد. والإفراط في المحاكاة علامة تصميم: وحدة تحتاج عشرة بدائل لتُختبر وحدة تفعل أكثر مما يجب أو مرتبطة أكثر مما يجب، والعلاج تقسيم المسؤوليات لا مزيد من البدائل. وحقن التبعيات بواجهات من دروس الوحدة هو ما يجعل هذا العزل ممكنًا أصلًا؛ شيفرة تنشئ تبعياتها بـ`new` داخلها شيفرة اخترت ألا تختبرها.",
      "اختبارات الوحدة لا ترى خط الوسائط ولا الربط ولا المصادقة، وهنا تصعد **اختبارات التكامل** بـ`WebApplicationFactory`: تشغّل تطبيقك الحقيقي كاملًا في ذاكرة عملية الاختبار، وترسل طلبات `HTTP` حقيقية عبر عميل اختبار، فتتحقق من رموز الحالة وشكل `JSON` ورفض المدخلات الفاسدة و`401` و`403` وفلترة الملكية كما يراها عميل فعلي. تستبدل في إعداد المصنع ما يجب عزله فقط: قاعدة بيانات اختبار مستقلة (حاوية `SQL` حقيقية أو `SQLite` في الذاكرة بحذر من اختلاف اللهجات)، وخدمات خارجية ببدائل، ومصادقة اختبار بمطالبات مضبوطة. وبذور بيانات حتمية لكل اختبار أو مجموعة، وتنظيف يمنع تلوثًا متبادلًا، لأن اختبار تكامل يعتمد على بيانات تركها سابقه قنبلة ترتيب موقوتة. هذه الاختبارات أبطأ من الوحدة فتكون أقل عددًا وأعلى قيمة: تغطي العقود والمسارات الحرجة، لا كل فرع منطقي.",
      "**التغطية** نسبة أسطر أو فروع لمستها الاختبارات، وهي مؤشر تشخيص لا هدف يُطارد: مئة بالمئة بتأكيدات فارغة لا تثبت شيئًا، وسبعون بالمئة تغطي المنطق الحرج والحدود وأخطاء التحقق شبكة حقيقية. هرم الاختبارات يوزع الجهد: وحدات كثيرة سريعة للمنطق، وتكامل أقل للعقود والوسائط، ونهاية-لنهاية قليلة جدًا للرحلات الحرجة، لأن كل مستوى أعلى أبطأ وأهش وأغلى صيانة. وقيمة الاختبار الحقيقية تُقاس بقدرته على الفشل عند كسر السلوك: غيّر شرطًا في منطقك وانظر هل يصرخ اختبار؛ إن مرّ الكسر صامتًا فتغطيتك شكلية مهما علت نسبتها. واختبارات التراجع (`Regression`) عند كل إصلاح عطل تحوّل كل خطأ إنتاجي إلى درس دائم لا يتكرر، وهي أثمن اختبارات مشروعك على المدى الطويل.",
    ],
    explanationEn: [
      "A good unit test is an **executable behavior document**: its name describes a condition and expected outcome, and its body has three unmixed stages in the AAA pattern: arrange inputs and doubles, act with the single action under test, assert one logical outcome. In xUnit, the Fact attribute marks a single test and Theory with InlineData runs the same logic over multiple boundary cases: zero, negative, maximum, empty input, because bugs live at boundaries, not the comfortable middle. Every test is fully independent: no assumed order, no shared state leaking between tests, no dependence on uncontrolled time, network, or randomness, because xUnit runs tests in parallel by default and a flaky test passing and failing without change kills team trust in the whole net faster than its absence.",
      "**Mocks** isolate the unit under test from its slow or external dependencies: database, email, payment API, system clock. A hand-written fake is a simple implementation of the dependency interface whose responses you control; a mocking library generates a double whose behavior you set and whose calls you verify. The golden rule: mock at your system's boundaries, not inside your logic, and verify **visible behavior** (results and declared effects), not internal implementation steps, because a test verifying every internal call breaks with every sound refactoring and turns from safety net into shackle. Excessive mocking is a design signal: a unit needing ten doubles to test does too much or couples too much, and the cure is splitting responsibilities, not more doubles. Dependency injection through interfaces from this unit's lessons is what makes this isolation possible at all; code creating its dependencies with new inside itself is code you chose not to test.",
      "Unit tests cannot see the middleware pipeline, binding, or authentication, and here **integration tests** with WebApplicationFactory climb in: they run your real complete application in the test process's memory and send real HTTP requests through a test client, verifying status codes, JSON shape, invalid-input rejection, 401 and 403, and ownership filtering exactly as a real client sees them. In the factory setup you replace only what must be isolated: an independent test database (a real SQL container, or in-memory SQLite with caution about dialect differences), external services with doubles, and test authentication with controlled claims. Deterministic seed data per test or group, and cleanup preventing mutual pollution, because an integration test depending on data its predecessor left is a timed ordering bomb. These tests are slower than unit tests, so fewer and higher-value: they cover contracts and critical paths, not every logical branch.",
      "**Coverage** is the percentage of lines or branches tests touched, a diagnostic indicator, not a target to chase: one hundred percent with empty assertions proves nothing, while seventy percent covering critical logic, boundaries, and validation errors is a real net. The test pyramid distributes effort: many fast unit tests for logic, fewer integration tests for contracts and middleware, very few end-to-end tests for critical journeys, because each higher level is slower, more brittle, and costlier to maintain. A test's real value is measured by its ability to fail when behavior breaks: change a condition in your logic and see whether a test screams; if the break passes silently, your coverage is cosmetic however high its percentage. And regression tests at every bug fix turn each production error into a permanent lesson never repeated; they are your project's most valuable tests in the long run.",
    ],
    sections: [
      {
        title: {
          ar: "اختبارات وحدة بنمط `AAA` و`Theory` للحدود وبديل يدوي نظيف",
          en: "Unit tests in AAA pattern, Theory for boundaries, and a clean hand-written fake",
        },
        paragraphs: {
          ar: [
            "لاحظ أن كل اختبار يقرأ كجملة سلوكية: خصم يطبق عند بلوغ الحد، ومدخل سالب يُرفض، وبريد يُرسل مرة واحدة عند نجاح التسجيل. البديل اليدوي لبوابة البريد يسجل ما أُرسل بدل إرساله فعلًا، فالاختبار سريع وحتمي ولا يلمس شبكة. و`Theory` يشغّل حساب الخصم على قيم حدود متعددة بسطور بيانات لا بنسخ اختبارات، فتغطية الحدود رخيصة ومقروءة. التأكيد على النتيجة والآثار المعلنة فقط، لا على خطوات داخلية قد تتغير بإعادة هيكلة سليمة.",
            "واسم الاختبار عقد توثيقي: حين يفشل في خط التكامل يجب أن يفهم القارئ من اسمه وحده أي سلوك انكسر دون فتح جسمه. تجنب اختبارًا يؤكد خمسة أشياء لا علاقة بينها، ففشله لا يقول أيها انكسر؛ واختبارًا بلا تأكيد حقيقي يمر دائمًا فهو زينة خطرة ترفع التغطية وتخفي غياب الحماية. كل اختبار سبب فشل واحد واضح، وكل فشل رسالة تقود للإصلاح مباشرة.",
          ],
          en: [
            "Notice each test reads as a behavioral sentence: a discount applies at reaching the threshold, negative input is rejected, an email is sent once on successful registration. The hand-written fake for the email gateway records what was sent instead of really sending, so the test is fast, deterministic, and touches no network. And Theory runs discount calculation over multiple boundary values with data rows, not copied tests, making boundary coverage cheap and readable. Assertions cover results and declared effects only, not internal steps that may change in a sound refactoring.",
            "A test name is a documentation contract: when it fails in the integration pipeline, the reader must understand from its name alone which behavior broke, without opening its body. Avoid a test asserting five unrelated things, whose failure does not say which broke; and a test with no real assertion always passing, which is dangerous decoration raising coverage while hiding absent protection. Every test one clear failure reason, every failure a message leading straight to the fix.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using Xunit;

public sealed class DiscountCalculator
{
    public decimal Apply(decimal total, int lessons)
    {
        if (total < 0) throw new ArgumentOutOfRangeException(nameof(total));
        var rate = lessons >= 10 ? 0.20m : lessons >= 5 ? 0.10m : 0m;
        return total * (1 - rate);
    }
}

public interface IEmailGateway
{
    Task SendWelcomeAsync(string email, CancellationToken ct);
}

public sealed class FakeEmailGateway : IEmailGateway
{
    public List<string> SentTo { get; } = [];
    public Task SendWelcomeAsync(string email, CancellationToken ct)
    {
        SentTo.Add(email);   // record instead of sending: fast, deterministic
        return Task.CompletedTask;
    }
}

public sealed class DiscountCalculatorTests
{
    private readonly DiscountCalculator _calculator = new();

    [Theory]   // boundary cases as data rows, not copied tests
    [InlineData(100, 0, 100)]     // no discount below threshold
    [InlineData(100, 4, 100)]     // just below first threshold
    [InlineData(100, 5, 90)]      // first threshold exactly
    [InlineData(100, 9, 90)]      // just below second threshold
    [InlineData(100, 10, 80)]     // second threshold exactly
    public void Apply_AtThresholdBoundaries_ReturnsExpectedTotal(
        decimal total, int lessons, decimal expected)
    {
        // Arrange is the data row itself.
        // Act
        var result = _calculator.Apply(total, lessons);
        // Assert
        Assert.Equal(expected, result);
    }

    [Fact]
    public void Apply_NegativeTotal_Throws()
    {
        // Act + Assert
        Assert.Throws<ArgumentOutOfRangeException>(
            () => _calculator.Apply(-1, 3));
    }

    [Fact]
    public async Task Register_ValidStudent_SendsExactlyOneWelcomeEmail()
    {
        // Arrange
        var email = new FakeEmailGateway();
        var service = new RegistrationService(email);
        // Act
        await service.RegisterAsync("student@sanad.example", default);
        // Assert: visible behavior, not internal steps
        Assert.Equal(["student@sanad.example"], email.SentTo);
    }
}`,
          explanation: {
            ar: "أسماء سلوكية ومراحل `AAA` واضحة وحدود مغطاة ببيانات `Theory` وبديل يدوي يسجل الأثر بدل تنفيذه، فاختبارات سريعة حتمية مقروءة.",
            en: "Behavioral names, clear AAA stages, boundaries covered by Theory data, and a hand-written fake recording the effect instead of performing it: fast deterministic readable tests.",
          },
          expectedOutput:
            "dotnet test reports 7 passed: five boundary rows, the negative-total throw, and exactly one welcome email recorded.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاختبار المتذبذب أخطر من غياب الاختبار",
            en: "Note: a flaky test is more dangerous than no test",
          },
          body: {
            ar: "اختبار ينجح ويفشل بلا تغيير يعلّم الفريق تجاهل الأحمر، فيمر الكسر الحقيقي وسط الضجيج. عزل الوقت والعشوائية والحالة المشتركة يجعل كل فشل إشارة صادقة.",
            en: "A test passing and failing without change teaches the team to ignore red, so real breaks pass amid the noise. Isolating time, randomness, and shared state makes every failure an honest signal.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات تكامل بـ`WebApplicationFactory`: التطبيق الحقيقي كما يراه العميل",
          en: "Integration tests with WebApplicationFactory: the real application as the client sees it",
        },
        paragraphs: {
          ar: [
            "هنا لا محاكاة لخط الوسائط ولا اختصار للربط: المصنع يشغّل `Program` الحقيقي كاملًا، والعميل يرسل طلبات `HTTP` عبر المسارات الفعلية، فتُختبر المصادقة والتحقق ورموز الحالة وشكل العقد معًا كما يواجهها عميل حقيقي. الاستبدال في إعداد المصنع جراحي: قاعدة بيانات اختبار معزولة وخدمات خارجية ببدائل، بينما منطقك ووسائطك حقيقيان تمامًا. لهذا تكشف هذه الاختبارات أعطال الترتيب والعقود التي لا تراها اختبارات الوحدة مهما كثرت.",
            "وعزل البيانات شرط بقاء: كل مجموعة اختبارات بقاعدة نظيفة وبذور حتمية معروفة، ولا اعتماد على ترتيب تشغيل ولا بيانات متبقية. قاعدة حقيقية في حاوية اختبار أقرب للإنتاج من بديل ذاكرة يختلف لهجته عن `SQL` الفعلي، خاصة في الاستعلامات المعقدة والقيود. وعدد هذه الاختبارات أقل من الوحدات بوعي: عقود ومسارات حرجة وأخطاء تحقق ومصادقة، لا إعادة اختبار كل فرع منطقي غطته الوحدات بسرعة.",
          ],
          en: [
            "Here there is no mocking the pipeline and no shortcutting binding: the factory runs the real complete Program, and the client sends HTTP requests through actual routes, so authentication, validation, status codes, and contract shape are tested together as a real client faces them. Replacement in factory setup is surgical: an isolated test database and external services as doubles, while your logic and middleware are entirely real. That is why these tests expose ordering and contract faults unit tests never see however numerous.",
            "Data isolation is a survival condition: each test group with a clean database and known deterministic seeds, no dependence on run order or leftover data. A real database in a test container is closer to production than an in-memory substitute whose dialect differs from actual SQL, especially in complex queries and constraints. And these tests are deliberately fewer than unit tests: contracts, critical paths, validation and authentication errors, not retesting every logical branch unit tests already covered quickly.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

public sealed class CoursesApiTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public CoursesApiTests(WebApplicationFactory<Program> factory)
    {
        // Surgical replacement: isolated test database and external
        // doubles only; real middleware, binding, and logic run as-is.
        _client = factory.WithWebHostBuilder(builder =>
        {
            builder.ConfigureServices(services =>
            {
                // Remove production DbContext registration and add a
                // test-container database with deterministic seed data.
                // services.ReplaceDbContextForTests();
            });
        }).CreateClient();
    }

    [Fact]
    public async Task GetCourse_ExistingId_Returns200WithContractShape()
    {
        var response = await _client.GetAsync("/api/courses/1");
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var course = await response.Content.ReadFromJsonAsync<CourseDto>();
        Assert.NotNull(course);
        Assert.Equal(1, course.Id);
        Assert.False(string.IsNullOrWhiteSpace(course.Title));
    }

    [Fact]
    public async Task GetCourse_MissingId_Returns404()
    {
        var response = await _client.GetAsync("/api/courses/999999");
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task CreateCourse_InvalidBody_Returns400WithFieldErrors()
    {
        var response = await _client.PostAsJsonAsync(
            "/api/courses", new { title = "", lessons = -3 });
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        var body = await response.Content.ReadAsStringAsync();
        Assert.Contains("Title", body);    // ProblemDetails field errors
        Assert.Contains("Lessons", body);
    }

    [Fact]
    public async Task MyOrders_WithoutToken_Returns401()
    {
        var response = await _client.GetAsync("/api/my-orders");
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
}

public record CourseDto(int Id, string Title, int Lessons);`,
          explanation: {
            ar: "التطبيق الحقيقي كاملًا عبر طلبات `HTTP` فعلية: عقد ناجح وغياب `404` وتحقق `400` بأخطاء حقول ومصادقة `401` كما يراها العميل.",
            en: "The real complete application through actual HTTP requests: successful contract, 404 absence, 400 validation with field errors, and 401 authentication as the client sees them.",
          },
          expectedOutput:
            "All four integration tests pass against the real pipeline; breaking middleware order or validation turns the matching test red immediately.",
        },
        table: {
          title: {
            ar: "جدول قرار: مستوى الاختبار حسب ما تريد إثباته",
            en: "Decision table: test level by what you want to prove",
          },
          headers: {
            ar: [
              "ما تريد إثباته",
              "المستوى الصحيح",
              "لماذا",
              "خطأ شائع وعاقبته",
            ],
            en: [
              "What you want to prove",
              "Correct level",
              "Why",
              "Common mistake and its consequence",
            ],
          },
          rows: [
            {
              cellsAr: [
                "منطق حساب وحدود وقواعد عمل",
                "اختبار وحدة `xUnit` سريع",
                "حالات كثيرة بكلفة شبه صفر وتشخيص فوري",
                "اختبار تكامل لكل حالة حد فيبطأ الخط ويُهمل",
              ],
              cellsEn: [
                "Calculation logic, boundaries, business rules",
                "Fast xUnit unit test",
                "Many cases at near-zero cost with instant diagnosis",
                "An integration test per boundary case, slowing and then abandoning the pipeline",
              ],
            },
            {
              cellsAr: [
                "عقد `HTTP` ووسائط ومصادقة وتحقق",
                "تكامل بـ`WebApplicationFactory`",
                "التطبيق الحقيقي كما يراه العميل تمامًا",
                "محاكاة كل شيء فوحدة خضراء وواجهة مكسورة في الإنتاج",
              ],
              cellsEn: [
                "HTTP contract, middleware, authentication, validation",
                "Integration via WebApplicationFactory",
                "The real application exactly as the client sees it",
                "Mocking everything, so green units and a broken production API",
              ],
            },
            {
              cellsAr: [
                "رحلة مستخدم حرجة كاملة",
                "نهاية-لنهاية قليلة جدًا",
                "ثقة قصوى بكلفة وهشاشة قصوى فتُنتقى بعناية",
                "هرم مقلوب: نهاية-لنهاية كثيرة بطيئة متذبذبة تُعطَّل تباعًا",
              ],
              cellsEn: [
                "A complete critical user journey",
                "Very few end-to-end tests",
                "Maximum confidence at maximum cost and brittleness, so chosen carefully",
                "An inverted pyramid: many slow flaky end-to-end tests disabled one by one",
              ],
            },
            {
              cellsAr: [
                "عطل إنتاجي أُصلح",
                "اختبار تراجع عند مستوى العطل",
                "يحوّل الخطأ إلى درس دائم لا يتكرر صامتًا",
                "إصلاح بلا اختبار فيعود العطل نفسه بعد أشهر",
              ],
              cellsEn: [
                "A fixed production bug",
                "Regression test at the bug's level",
                "Turns the error into a permanent lesson never silently repeated",
                "Fixing without a test, so the same bug returns months later",
              ],
            },
            {
              cellsAr: [
                "استعلام `EF Core` معقد وقيود مخطط",
                "تكامل بقاعدة حقيقية في حاوية",
                "لهجة `SQL` والقيود الفعلية لا بديل ذاكرة مختلف",
                "بديل ذاكرة ينجح و`SQL` الإنتاج يفشل بترجمة مختلفة",
              ],
              cellsEn: [
                "Complex EF Core query and schema constraints",
                "Integration with a real database in a container",
                "Actual SQL dialect and constraints, not a differing in-memory substitute",
                "An in-memory substitute passing while production SQL fails on different translation",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: محاكاة كل شيء تعطي خضرة كاذبة",
            en: "Warning: mocking everything gives false green",
          },
          body: {
            ar: "اختبارات تحاكي قاعدة البيانات والوسائط والشبكة كلها تثبت أن بدائلك تعمل، لا أن نظامك يعمل. حاكِ عند الحدود الخارجية فقط، واترك قلب نظامك حقيقيًا في التكامل.",
            en: "Tests mocking the database, middleware, and network all prove your doubles work, not your system. Mock only at external boundaries, and keep your system's core real in integration.",
          },
        },
      },
      {
        title: {
          ar: "تغطية ذات معنى وهرم متوازن: قياس يحمي لا رقم يُطارد",
          en: "Meaningful coverage and a balanced pyramid: measurement that protects, not a number chased",
        },
        paragraphs: {
          ar: [
            "شغّل التغطية بأدوات `coverlet` المدمجة في `dotnet test` واقرأ التقرير سؤالًا لا حكمًا: أي منطق حرج لم تلمسه الاختبارات؟ أي فرع خطأ وتحقق بلا حالة؟ أين الحدود غير المغطاة؟ نسبة مرتفعة على شيفرة توليدية تافهة ونسبة منخفضة على منطق الدفع تعني شبكة مقلوبة الأولويات. واختبر جودة اختباراتك بكسر متعمد: اعكس شرطًا أو احذف تحققًا، فإن بقي كل شيء أخضر فالاختبارات شكلية مهما علت النسبة، وأصلح التأكيدات قبل مطاردة أرقام جديدة.",
            "والتوازن الهرمي قرار اقتصادي: كل اختبار له كلفة تشغيل وصيانة، فادفعها حيث العائد أعلى. منطق متفرع كثير الحالات يستحق وحدات كثيفة، وعقد واجهة يستحق تكاملًا مركزًا، ورحلة شراء كاملة تستحق نهاية-لنهاية واحدة ثابتة. وراجع الاختبارات البطيئة والمتذبذبة دوريًا كما تراجع شيفرة الإنتاج، فشبكة مهملة تتآكل حتى يتجاهلها الفريق، وشبكة موثوقة سريعة تصبح شرط دمج لا يقبل النقاش.",
          ],
          en: [
            "Run coverage with the coverlet tools built into dotnet test and read the report as a question, not a verdict: which critical logic did tests never touch? Which error and validation branch has no case? Where are uncovered boundaries? A high percentage on trivial generated code and a low one on payment logic means a net with inverted priorities. And test your tests' quality by deliberate breakage: invert a condition or delete a validation; if everything stays green, the tests are cosmetic however high the percentage, and assertions must be fixed before chasing new numbers.",
            "Pyramid balance is an economic decision: every test costs runtime and maintenance, so spend it where return is highest. Branchy logic with many cases deserves dense unit tests, an API contract deserves focused integration, and a complete purchase journey deserves one stable end-to-end test. Review slow and flaky tests periodically as you review production code, because a neglected net erodes until the team ignores it, while a trusted fast net becomes a non-negotiable merge condition.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Coverage commands (terminal):
//   dotnet test --collect:"XPlat Code Coverage"
//   reportgenerator -reports:**/coverage.cobertura.xml -targetdir:coverage-report
//
// Reading the report as questions, not a score:
//   - Which critical logic has zero coverage?
//   - Which validation / error branch has no test case?
//   - Which boundary (0, max, empty, expired) is untested?
//
// Mutation sanity check: deliberately break behavior and watch red.
public sealed class PricingService
{
    public decimal FinalPrice(decimal total, bool isStudent)
    {
        if (total < 0) throw new ArgumentOutOfRangeException(nameof(total));
        // Break this on purpose (0.90 -> 1.10): a meaningful test MUST fail.
        return isStudent ? total * 0.90m : total;
    }
}

public sealed class PricingServiceTests
{
    [Fact]
    public void FinalPrice_Student_GetsTenPercentDiscount()
    {
        var service = new PricingService();
        Assert.Equal(90m, service.FinalPrice(100m, isStudent: true));
    }

    [Fact]
    public void FinalPrice_NonStudent_PaysFullPrice()
    {
        var service = new PricingService();
        Assert.Equal(100m, service.FinalPrice(100m, isStudent: false));
    }

    [Fact]
    public void FinalPrice_NegativeTotal_Throws()
    {
        var service = new PricingService();
        Assert.Throws<ArgumentOutOfRangeException>(
            () => service.FinalPrice(-5m, isStudent: false));
    }
}`,
          explanation: {
            ar: "تغطية تُقرأ أسئلة عن المنطق الحرج والفروع والحدود، وجودة الاختبار تُثبت بكسر متعمد يجب أن يحوّل الاختبار أحمر فورًا.",
            en: "Coverage read as questions about critical logic, branches, and boundaries, and test quality proven by deliberate breakage that must turn a test red immediately.",
          },
          expectedOutput:
            "Coverage report shows PricingService branches covered; changing 0.90 to 1.10 fails the student-discount test, proving the net actually protects.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل عطل إنتاجي يولد اختبار تراجع",
            en: "Tip: every production bug births a regression test",
          },
          body: {
            ar: "قبل إصلاح العطل اكتب اختبارًا يفشل بسببه، ثم أصلح حتى ينجح؛ بهذا لا يعود العطل نفسه أبدًا، وتتراكم شبكتك من دروس حقيقية لا تخمينات.",
            en: "Before fixing a bug, write a test failing because of it, then fix until it passes; the same bug then never returns, and your net accumulates from real lessons, not guesses.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: اختبارات هشة تتحقق من تفاصيل التنفيذ الداخلية",
          en: "Pitfall: brittle tests verifying internal implementation details",
        },
        body: {
          ar: "تأكيد كل استدعاء داخلي وترتيبه يجعل إعادة هيكلة سليمة تكسر عشرات الاختبارات، فيتعلم الفريق حذفها. أكّد السلوك المرئي والنتائج، واترك الداخل حرًا يتطور.",
          en: "Asserting every internal call and its order makes a sound refactoring break dozens of tests, teaching the team to delete them. Assert visible behavior and results, and leave internals free to evolve.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: حالة مشتركة وترتيب مفترض بين الاختبارات",
          en: "Pitfall: shared state and assumed order between tests",
        },
        body: {
          ar: "اختبار يعتمد على بيانات تركه سابقه ينجح منفردًا ويفشل متوازيًا أو بترتيب مختلف، فيصبح متذبذبًا يقتل الثقة. كل اختبار يبني عالمه ويعزل بياناته استقلالًا كاملًا.",
          en: "A test depending on data its predecessor left passes alone and fails in parallel or different order, becoming flaky and killing trust. Every test builds its world and isolates its data completely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مطاردة نسبة تغطية بتأكيدات فارغة",
          en: "Pitfall: chasing a coverage percentage with empty assertions",
        },
        body: {
          ar: "استدعاء الشيفرة دون تأكيد نتيجتها يرفع النسبة ولا يحمي شيئًا، وكسر السلوك يمر أخضر. قِس التغطية على المنطق الحرج، واثبت الجودة بكسر متعمد يجب أن يفشل.",
          en: "Calling code without asserting its result raises the percentage and protects nothing, and behavior breakage passes green. Measure coverage on critical logic, and prove quality with deliberate breakage that must fail.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبارات وحدة وتكامل لواجهة دورات محمية",
          en: "Exercise 1: unit and integration tests for a protected courses API",
        },
        prompt: {
          ar: "اكتب مجموعة اختبارات لواجهة الدورات: وحدات لحساب سعر بحدود ومدخلات فاسدة، وتكامل بـ`WebApplicationFactory` يثبت `200` للعقد و`404` للغياب و`400` للتحقق و`401` بلا رمز و`403` لغير الإداري.",
          en: "Write a test suite for the courses API: unit tests for price calculation with boundaries and invalid inputs, and integration via WebApplicationFactory proving 200 for the contract, 404 for absence, 400 for validation, 401 without a token, and 403 for non-admins.",
        },
        requirements: {
          ar: [
            "أسماء سلوكية ومراحل `AAA` واضحة، وحدود سعر مغطاة بـ`Theory` لا بنسخ مكررة.",
            "تكامل يشغّل الوسائط الحقيقية ويميز `401` عن `403` برمزين منفصلين.",
            "بيانات اختبار معزولة حتمية لا تعتمد على ترتيب ولا حالة سابقة.",
          ],
          en: [
            "Behavioral names and clear AAA stages, with price boundaries covered by Theory, not duplicated copies.",
            "Integration running real middleware and distinguishing 401 from 403 in separate tests.",
            "Isolated deterministic test data depending on no order or prior state.",
          ],
        },
        hint: {
          ar: "اجمع هيكلَي الدرس: وحدات الحساب أولًا لسرعتها، ثم تكامل العقد والمصادقة حيث لا ترى الوحدات.",
          en: "Combine the lesson's two skeletons: calculation units first for speed, then contract and authentication integration where units cannot see.",
        },
        solution: {
          language: "csharp",
          code: `using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

public sealed class PriceCalculatorTests
{
    [Theory]
    [InlineData(100, false, 100)]
    [InlineData(100, true, 90)]
    [InlineData(0, true, 0)]
    public void FinalPrice_StudentFlag_AppliesDiscountOnlyForStudents(
        decimal total, bool isStudent, decimal expected)
    {
        var calculator = new PricingService();
        Assert.Equal(expected, calculator.FinalPrice(total, isStudent));
    }

    [Fact]
    public void FinalPrice_NegativeTotal_Throws()
    {
        var calculator = new PricingService();
        Assert.Throws<ArgumentOutOfRangeException>(
            () => calculator.FinalPrice(-1, false));
    }
}

public sealed class CoursesSecurityTests
    : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;
    public CoursesSecurityTests(WebApplicationFactory<Program> factory) =>
        _client = factory.CreateClient();

    [Fact]
    public async Task CreateCourse_InvalidBody_Returns400()
    {
        var response = await _client.PostAsJsonAsync(
            "/api/courses", new { title = "", lessons = -1 });
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task AdminStats_WithoutToken_Returns401()
    {
        var response = await _client.GetAsync("/api/admin/stats");
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    [Fact]
    public async Task AdminStats_StudentToken_Returns403()
    {
        // Test authentication supplies a student-role token/claims.
        _client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", TestTokens.Student());
        var response = await _client.GetAsync("/api/admin/stats");
        Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }
}`,
          explanation: {
            ar: "وحدات سريعة للمنطق والحدود، وتكامل حقيقي للعقد والمصادقة يميز `401` عن `403`، وكل اختبار مستقل ببياناته وسببه الواحد.",
            en: "Fast units for logic and boundaries, real integration for contract and authentication distinguishing 401 from 403, and every test independent in data and single reason.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أصلح مجموعة اختبارات متذبذبة وهشة",
          en: "Exercise 2: repair a flaky, brittle test suite",
        },
        prompt: {
          ar: "مجموعة اختبارات تفشل عشوائيًا في خط التكامل وتنكسر مع كل إعادة هيكلة: حالة ثابتة مشتركة، واعتماد على وقت النظام، وتأكيد استدعاءات داخلية. شخّص كل سبب وأصلحه بعزل واستبدال ساعة وحقن تبعيات وتأكيد سلوك.",
          en: "A test suite fails randomly in the pipeline and breaks with every refactoring: shared static state, dependence on system time, and assertions on internal calls. Diagnose each cause and fix it with isolation, a substituted clock, dependency injection, and behavior assertions.",
        },
        requirements: {
          ar: [
            "إزالة الحالة الثابتة المشتركة بحيث يبني كل اختبار عالمه مستقلًا وقابلًا للتوازي.",
            "استبدال ساعة النظام بواجهة ساعة محقونة بوقت مضبوط حتمي في الاختبار.",
            "تحويل تأكيدات الاستدعاءات الداخلية إلى تأكيد نتيجة وسلوك مرئي فقط.",
          ],
          en: [
            "Remove shared static state so each test builds its world independently and parallelizably.",
            "Replace the system clock with an injected clock interface set to deterministic time in tests.",
            "Convert internal-call assertions into assertions on result and visible behavior only.",
          ],
        },
        hint: {
          ar: "كل تذبذب له مصدر لا حتمية: حالة أو وقت أو ترتيب أو شبكة؛ اعزل المصدر لا تعيد تشغيل الاختبار أملًا.",
          en: "Every flake has a nondeterminism source: state, time, order, or network; isolate the source, do not rerun hoping.",
        },
        solution: {
          language: "csharp",
          code: `using Xunit;

// BEFORE (flaky + brittle):
// - static List shared across tests: parallel runs pollute each other.
// - DateTime.UtcNow inside logic: midnight boundaries fail randomly.
// - Asserting internal call order: sound refactoring breaks tests.
//
// AFTER: injected clock, per-test state, behavior assertions.
public interface IClock { DateTimeOffset UtcNow { get; } }

public sealed class FakeClock(DateTimeOffset now) : IClock
{
    public DateTimeOffset UtcNow { get; } = now;
}

public sealed class EnrollmentService(IClock clock)
{
    private readonly List<string> _enrolled = [];   // instance, not static
    public bool Enroll(string student, DateTimeOffset deadline)
    {
        if (clock.UtcNow > deadline) return false;
        _enrolled.Add(student);
        return true;
    }
    public IReadOnlyList<string> Enrolled => _enrolled;
}

public sealed class EnrollmentServiceTests
{
    private static readonly DateTimeOffset Deadline =
        new(2026, 1, 31, 23, 59, 0, TimeSpan.Zero);

    [Fact]
    public void Enroll_BeforeDeadline_SucceedsAndRecordsStudent()
    {
        // Arrange: deterministic clock, fresh service per test.
        var service = new EnrollmentService(
            new FakeClock(Deadline.AddHours(-1)));
        // Act
        var ok = service.Enroll("student@sanad.example", Deadline);
        // Assert visible behavior only.
        Assert.True(ok);
        Assert.Equal(["student@sanad.example"], service.Enrolled);
    }

    [Fact]
    public void Enroll_AfterDeadline_IsRejected()
    {
        var service = new EnrollmentService(
            new FakeClock(Deadline.AddSeconds(1)));
        var ok = service.Enroll("late@sanad.example", Deadline);
        Assert.False(ok);
        Assert.Empty(service.Enrolled);
    }
}`,
          explanation: {
            ar: "عزل الحالة لكل اختبار وساعة محقونة حتمية وتأكيد سلوك مرئي أزالت مصادر التذبذب والهشاشة معًا، فصار كل فشل إشارة صادقة.",
            en: "Per-test state isolation, a deterministic injected clock, and visible-behavior assertions removed flakiness and brittleness sources together, making every failure an honest signal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار الوحدة وثيقة سلوك بنمط `AAA` واسم يصف شرطًا ونتيجة، وحدود مغطاة بـ`Theory` لأن الأخطاء تسكن الأطراف.",
      "المحاكاة عند حدود النظام فقط وتأكيد السلوك المرئي، فالإفراط فيها مرآة تنفيذ تنكسر مع كل إعادة هيكلة سليمة.",
      "اختبارات التكامل بـ`WebApplicationFactory` تشغّل التطبيق الحقيقي فتثبت العقود والوسائط والمصادقة كما يراها العميل.",
      "عزل البيانات والوقت والحالة يجعل الاختبارات حتمية متوازية، والمتذبذب منها يقتل الثقة أسرع من غيابها.",
      "التغطية مؤشر يُقرأ أسئلة عن المنطق الحرج لا رقم يُطارد، وهرم متوازن واختبار تراجع لكل عطل شبكة تحمي فعلًا.",
    ],
    takeawaysEn: [
      "A unit test is a behavior document in AAA pattern with a name describing condition and outcome, boundaries covered by Theory because bugs live at edges.",
      "Mock only at system boundaries and assert visible behavior; excess mocking mirrors implementation and breaks with every sound refactoring.",
      "Integration tests with WebApplicationFactory run the real application, proving contracts, middleware, and authentication as the client sees them.",
      "Isolating data, time, and state makes tests deterministic and parallel; flaky ones kill trust faster than absence.",
      "Coverage is an indicator read as questions about critical logic, not a number chased; a balanced pyramid and a regression test per bug form a net that truly protects.",
    ],
    glossary: [
      {
        term: "AAA Pattern",
        definition: {
          ar: "بنية اختبار ثلاثية المراحل: رتّب المدخلات والبدائل، نفّذ الفعل موضوع الاختبار، أكّد النتيجة؛ فصلها يجعل سبب الفشل واضحًا فورًا.",
          en: "A three-stage test structure: arrange inputs and doubles, act with the action under test, assert the outcome; separating them makes failure causes immediately clear.",
        },
      },
      {
        term: "Mock / Fake",
        definition: {
          ar: "بديل اختبار لتبعية خارجية: المحاكاة تولّد بديلًا مضبوط السلوك والاستدعاءات، والبديل اليدوي تنفيذ بسيط يسجل الآثار بدل تنفيذها فعلًا.",
          en: "A test double for an external dependency: a mock generates a double with controlled behavior and calls, a fake is a simple implementation recording effects instead of performing them.",
        },
      },
      {
        term: "WebApplicationFactory",
        definition: {
          ar: "أداة اختبار تكامل تشغّل تطبيق `ASP.NET Core` الحقيقي كاملًا في عملية الاختبار وترسل طلبات `HTTP` فعلية عبر وسيطه ومساراته.",
          en: "An integration testing tool running the real complete ASP.NET Core application in the test process and sending actual HTTP requests through its middleware and routes.",
        },
      },
      {
        term: "Flaky Test",
        definition: {
          ar: "اختبار ينجح ويفشل بلا تغيير في الشيفرة بسبب حالة مشتركة أو وقت أو ترتيب أو شبكة، ويقتل ثقة الفريق بإشارات الاختبار كلها.",
          en: "A test passing and failing without code change due to shared state, time, order, or network, killing team trust in all test signals.",
        },
      },
      {
        term: "Code Coverage",
        definition: {
          ar: "نسبة الأسطر أو الفروع التي لمستها الاختبارات، مؤشر تشخيص لاكتشاف منطق حرج غير مختبر لا هدف نسبة يُطارد بتأكيدات فارغة.",
          en: "The percentage of lines or branches tests touched, a diagnostic indicator for discovering untested critical logic, not a percentage target chased with empty assertions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-testing-xunit-demo.js
// Simulates AAA unit tests, Theory boundaries, fakes, and integration checks.

let passed = 0, failed = 0;
function test(name, fn) {
  try { fn(); passed++; console.log("PASS", name); }
  catch (e) { failed++; console.log("FAIL", name, "-", e.message); }
}
function assertEqual(expected, actual, label) {
  if (JSON.stringify(expected) !== JSON.stringify(actual))
    throw new Error(label + ": expected " + JSON.stringify(expected) +
      ", got " + JSON.stringify(actual));
}

// Unit under test.
function applyDiscount(total, lessons) {
  if (total < 0) throw new Error("total must not be negative");
  const rate = lessons >= 10 ? 0.20 : lessons >= 5 ? 0.10 : 0;
  return total * (1 - rate);
}

// Theory: boundary rows as data.
for (const [total, lessons, expected] of
     [[100, 0, 100], [100, 4, 100], [100, 5, 90], [100, 9, 90], [100, 10, 80]])
  test("discount boundary lessons=" + lessons, () =>
    assertEqual(expected, applyDiscount(total, lessons), "discount"));

test("negative total throws", () => {
  let threw = false;
  try { applyDiscount(-1, 3); } catch { threw = true; }
  assertEqual(true, threw, "throws");
});

// Fake dependency: record instead of sending.
const fakeEmail = { sentTo: [], send(email) { this.sentTo.push(email); } };
test("register sends exactly one welcome email", () => {
  fakeEmail.send("student@sanad.example");   // Act via fake boundary
  assertEqual(["student@sanad.example"], fakeEmail.sentTo, "sent");
});

// Integration-style contract checks against a simulated pipeline.
function handleRequest(method, path, token) {
  if (path === "/api/my-orders" && !token) return { status: 401 };
  if (path === "/api/admin/stats")
    return token && token.role === "admin" ? { status: 200 } : { status: 403 };
  if (path === "/api/courses/1") return { status: 200, body: { id: 1, title: "C#" } };
  if (path === "/api/courses/999999") return { status: 404 };
  return { status: 404 };
}
test("integration: contract 200", () =>
  assertEqual(200, handleRequest("GET", "/api/courses/1").status, "status"));
test("integration: missing 404", () =>
  assertEqual(404, handleRequest("GET", "/api/courses/999999").status, "status"));
test("integration: no token 401", () =>
  assertEqual(401, handleRequest("GET", "/api/my-orders", null).status, "status"));
test("integration: student on admin 403", () =>
  assertEqual(403, handleRequest("GET", "/api/admin/stats", { role: "student" }).status, "status"));

console.log("summary:", passed, "passed,", failed, "failed");
console.log("coverage is a question about critical logic, not a score to chase.");`,
    quiz: [
      {
        questionAr:
          "اختبارات وحدة خضراء بالكامل، لكن الإنتاج يرجع `403` لكل الطلبات المحمية بسبب عكس ترتيب وسيطي المصادقة والتفويض. لماذا لم تكشف الوحدات العطل وما الاختبار الناقص؟",
        questionEn:
          "Unit tests are fully green, yet production returns 403 for all protected requests due to reversed authentication/authorization middleware order. Why did units miss it and what test is missing?",
        optionsAr: [
          "لأن الوحدات بطيئة؛ الناقص اختبارات أداء",
          "لأن التغطية منخفضة؛ الناقص رفع النسبة فقط",
          "لأن العطل في ترتيب خط الوسائط لا في منطق وحدة؛ الناقص اختبار تكامل بـ`WebApplicationFactory` يشغّل التطبيق الحقيقي ويثبت `200` برمز صحيح",
          "لأن المحاكاة ناقصة؛ الناقص محاكاة الوسائط كلها",
        ],
        optionsEn: [
          "Because units are slow; performance tests are missing",
          "Because coverage is low; only raising the percentage is missing",
          "Because the fault is in pipeline ordering, not unit logic; missing is an integration test with WebApplicationFactory running the real app and proving 200 with a valid token",
          "Because mocking is incomplete; mocking all middleware is missing",
        ],
        answer: 3,
        explanationAr:
          "كل مستوى يرى ما لا يراه غيره: ترتيب الوسائط سلوك نظام كامل لا وحدة معزولة، والتكامل الحقيقي وحده يثبته كما يواجهه العميل.",
        explanationEn:
          "Each level sees what others cannot: middleware ordering is whole-system behavior, not an isolated unit, and only real integration proves it as the client faces it.",
      },
      {
        questionAr:
          "اختبار ينجح منفردًا ويفشل عشوائيًا حين تعمل المجموعة متوازية، ويعتمد على قائمة ثابتة يضيف إليها كل اختبار. ما التشخيص والإصلاح؟",
        questionEn:
          "A test passes alone and fails randomly when the suite runs in parallel, relying on a static list every test appends to. Diagnosis and fix?",
        optionsAr: [
          "اختبار متذبذب بحالة مشتركة؛ الإصلاح عزل الحالة لكل اختبار بحيث يبني عالمه مستقلًا قابلًا للتوازي",
          "قاعدة بيانات بطيئة؛ الإصلاح زيادة المهلة",
          "تغطية ناقصة؛ الإصلاح مزيد من الاختبارات على القائمة نفسها",
          "محاكاة زائدة؛ الإصلاح حذف البدائل كلها",
        ],
        optionsEn: [
          "A flaky test with shared state; fix by isolating state per test so each builds its world independently and parallelizably",
          "A slow database; fix by increasing the timeout",
          "Missing coverage; fix with more tests on the same list",
          "Excessive mocking; fix by deleting all doubles",
        ],
        answer: 0,
        explanationAr:
          "اللاحتمية من حالة تتسرب بين اختبارات متوازية؛ عزل العالم لكل اختبار يجعل النتيجة حتمية والفشل إشارة صادقة.",
        explanationEn:
          "Nondeterminism comes from state leaking between parallel tests; isolating each test's world makes outcomes deterministic and failures honest signals.",
      },
      {
        questionAr:
          "فريق يطارد تغطية 100% باختبارات تستدعي الشيفرة دون تأكيد نتائجها، وكسر متعمد في منطق الخصم مرّ أخضر. ما الحكم والإصلاح؟",
        questionEn:
          "A team chases 100% coverage with tests calling code without asserting results, and a deliberate break in discount logic passed green. Verdict and fix?",
        optionsAr: [
          "التغطية ممتازة والكسر غير مهم ما دامت النسبة كاملة",
          "تغطية شكلية لا تحمي؛ الإصلاح تأكيدات سلوك حقيقية على المنطق الحرج والحدود، وقراءة التغطية أسئلة لا هدف نسبة",
          "المشكلة في أداة التغطية؛ استبدلها بأخرى أسرع",
          "الحل اختبارات نهاية-لنهاية لكل سطر بدل الوحدات",
        ],
        optionsEn: [
          "Coverage is excellent and the break is unimportant while the percentage is complete",
          "Cosmetic coverage protecting nothing; fix with real behavior assertions on critical logic and boundaries, reading coverage as questions, not a percentage target",
          "The problem is the coverage tool; replace it with a faster one",
          "The solution is end-to-end tests for every line instead of units",
        ],
        answer: 1,
        explanationAr:
          "لمس السطر دون تأكيد نتيجته لا يثبت سلوكًا؛ قيمة الاختبار قدرته على الفشل عند الكسر، والنسبة مؤشر تشخيص لا غاية.",
        explanationEn:
          "Touching a line without asserting its result proves no behavior; a test's value is failing when behavior breaks, and the percentage is a diagnostic indicator, not an end.",
      },
      {
        questionAr:
          "وحدة تحتاج اثني عشر بديل محاكاة لتُختبر، واختباراتها تنكسر مع كل إعادة هيكلة داخلية سليمة. ما القراءة الصحيحة؟",
        questionEn:
          "A unit needs twelve mock doubles to test, and its tests break with every sound internal refactoring. What is the correct reading?",
        optionsAr: [
          "المحاكاة ممتازة ويجب زيادتها لتغطية الباقي",
          "الاختبارات ضعيفة ويجب حذفها كلها",
          "علامة تصميم: الوحدة تفعل أو ترتبط أكثر مما يجب والاختبارات تؤكد تفاصيل تنفيذ؛ العلاج تقسيم مسؤوليات وتأكيد سلوك مرئي عند الحدود",
          "المشكلة في مكتبة المحاكاة؛ بدّلها بأخرى",
        ],
        optionsEn: [
          "Mocking is excellent and should increase to cover the rest",
          "The tests are weak and should all be deleted",
          "A design signal: the unit does or couples too much and tests assert implementation details; cure by splitting responsibilities and asserting visible behavior at boundaries",
          "The problem is the mocking library; switch to another",
        ],
        answer: 2,
        explanationAr:
          "كثرة البدائل وهشاشة إعادة الهيكلة بصمتا اقتران زائد واختبار مرآة تنفيذ؛ التصميم الأصغر مسؤولية والحدود الواضحة يجعلان الاختبار طبيعيًا.",
        explanationEn:
          "Many doubles and refactoring brittleness are fingerprints of excess coupling and mirror-of-implementation testing; smaller responsibilities and clear boundaries make testing natural.",
      },
    ],
  },
];
