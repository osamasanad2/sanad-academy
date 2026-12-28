import type { LessonInteractive } from "@/data/lesson-interactives";

/**
 * Interactive process simulations for the backend courses:
 * Node.js, Django, REST/OpenAPI, Laravel, SQL, and Git & GitHub.
 * Key: `${courseSlug}/${lessonSlug}`.
 */

const nodeHttpCycle: LessonInteractive = {
  title: {
    ar: "محاكاة دورة طلب HTTP في Node.js (HTTP Request Cycle)",
    en: "Simulate the HTTP request cycle in Node.js",
  },
  intro: {
    ar: "شغّل المحاكاة وتتبّع طلبًا واحدًا من المتصفح حتى الرد: كل محطة تستلم الطلب، تعالجه، وتمريره إلى التالية — هكذا يعمل خادم Node فعليًا.",
    en: "Play the simulation and follow one request from the browser to the response: each station receives it, processes it, and hands it to the next — exactly how a Node server works.",
  },
  layout: "flow",
  nodes: [
    {
      id: "client",
      label: { ar: "المتصفح (Client)", en: "Client" },
      role: {
        ar: "يرسل الطلب وينتظر الرد",
        en: "Sends the request, awaits the reply",
      },
      detail: {
        ar: "يكتب المستخدم العنوان أو ينقر زرًا، فيبني المتصفح طلب HTTP: طريقة (Method) ومسار (Path) وترويسات (Headers)، ثم يفتح اتصالًا بالخادم على المنفذ الذي يستمع عليه.",
        en: "The user types a URL or clicks a button, and the browser builds an HTTP request — method, path, and headers — then connects to the port the server listens on.",
      },
      examples: ["GET /users", "Accept: application/json"],
      hue: 265,
    },
    {
      id: "server",
      label: { ar: "خادم HTTP (HTTP Server)", en: "HTTP Server" },
      role: {
        ar: "يستمع ويستقبل الاتصالات",
        en: "Listens and accepts connections",
      },
      detail: {
        ar: "ينشئ createServer خادمًا يستمع على منفذ. عند وصول كل طلب يستدعي Node دالة المعالجة مع كائنين: req يحمل بيانات الطلب، وres هو قناة كتابة الرد.",
        en: "createServer creates a server listening on a port. For every request Node calls your handler with two objects: req carrying the request data, and res, the channel for writing the response.",
      },
      examples: ["createServer(handler)", "listen(3000)"],
      hue: 225,
    },
    {
      id: "router",
      label: { ar: "الموجّه (Router)", en: "Router" },
      role: { ar: "يطابق المسار والطريقة", en: "Matches path and method" },
      detail: {
        ar: "يفحص الموجّه req.method وreq.url ويختار المعالج المناسب. مسار غير معروف يعني رد 404، وطريقة غير مدعومة على مسار معروف تعني 405.",
        en: "The router inspects req.method and req.url and picks the right handler. An unknown path means 404; an unsupported method on a known path means 405.",
      },
      examples: ["GET /users → listUsers", "POST /users → createUser"],
      hue: 190,
    },
    {
      id: "handler",
      label: { ar: "المعالج (Handler)", en: "Handler" },
      role: { ar: "منطق العمل وجلب البيانات", en: "Business logic and data" },
      detail: {
        ar: "ينفّذ المعالج منطق الدرس: يقرأ الجسم إن وُجد، يتحقق من المدخلات، ويستعلم قاعدة البيانات — وكل ذلك دون حجب خيط التنفيذ الرئيسي بفضل العمليات غير المتزامنة.",
        en: "The handler runs the lesson's logic: reads the body if any, validates input, and queries the database — all without blocking the main thread thanks to async operations.",
      },
      examples: ["await db.query(...)", "JSON.parse(body)"],
      hue: 155,
    },
    {
      id: "response",
      label: { ar: "الرد (Response)", en: "Response" },
      role: { ar: "الحالة والترويسات والجسم", en: "Status, headers, and body" },
      detail: {
        ar: "يكتب المعالج رمز الحالة والترويسات ثم الجسم، ويُنهي بـres.end(). عندها تُغلق دورة الطلب ويعرض المتصفح النتيجة، بينما الخادم جاهز فورًا للطلب التالي.",
        en: "The handler writes the status code and headers, then the body, and finishes with res.end(). The request cycle closes, the browser shows the result, and the server is instantly ready for the next request.",
      },
      examples: ["200 OK", "Content-Type: application/json"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الطلب ينطلق", en: "1 · The request sets off" },
      body: {
        ar: "يطلب المتصفح قائمة المستخدمين: GET /users مع ترويسة تقول إنه يريد JSON.",
        en: "The browser asks for the user list: GET /users with a header saying it wants JSON.",
      },
      nodeIndex: 0,
      payload: "GET /users",
    },
    {
      title: { ar: "2 · الخادم يستقبل", en: "2 · The server receives" },
      body: {
        ar: "يصل الاتصال إلى المنفذ 3000، فيستدعي Node دالة المعالجة ويمرّر req وres.",
        en: "The connection lands on port 3000, and Node invokes your handler passing req and res.",
      },
      nodeIndex: 1,
      payload: "req, res",
    },
    {
      title: {
        ar: "3 · التوجيه إلى المعالج",
        en: "3 · Routing to the handler",
      },
      body: {
        ar: "يطابق الموجّه GET + /users مع معالج listUsers، فيسلّمه الطلب.",
        en: "The router matches GET + /users to the listUsers handler and hands it the request.",
      },
      nodeIndex: 2,
      payload: "listUsers(req, res)",
    },
    {
      title: {
        ar: "4 · جلب البيانات دون حجب",
        en: "4 · Fetching data without blocking",
      },
      body: {
        ar: "يستعلم المعالج قاعدة البيانات بـawait؛ أثناء الانتظار يخدم الخادم طلبات أخرى على الخيط نفسه.",
        en: "The handler queries the database with await; while waiting, the server serves other requests on the same thread.",
      },
      nodeIndex: 3,
      payload: "await db.query()",
    },
    {
      title: { ar: "5 · الرد يعود", en: "5 · The response returns" },
      body: {
        ar: "يُرسل 200 OK مع JSON، ويُنهى الرد بـres.end(). اكتملت الدورة في أجزاء من الثانية.",
        en: "200 OK goes out with JSON, ended by res.end(). The cycle completes in fractions of a second.",
      },
      nodeIndex: 4,
      payload: "200 OK ✓",
    },
  ],
};

const nodeEventLoop: LessonInteractive = {
  title: {
    ar: "محاكاة حلقة الأحداث (Event Loop Simulation)",
    en: "Event loop simulation",
  },
  intro: {
    ar: "تتبّع كيف ينفّذ Node شيفرتك على خيط واحد دون أن يتجمد: المكدس ينفّذ، والعمليات البطيئة تُفوَّض، والنتائج تعود عبر الطوابير بترتيب صارم.",
    en: "Follow how Node runs your code on one thread without freezing: the stack executes, slow work is delegated, and results return through queues in a strict order.",
  },
  layout: "flow",
  nodes: [
    {
      id: "stack",
      label: { ar: "مكدس الاستدعاء (Call Stack)", en: "Call Stack" },
      role: { ar: "ينفّذ الشيفرة المتزامنة", en: "Runs synchronous code" },
      detail: {
        ar: "كل دالة تُستدعى تُدفع على المكدس وتُنفَّذ حتى النهاية قبل أي شيء آخر. شيفرة متزامنة بطيئة هنا تجمّد الخادم كله — لهذا لا نحجب المكدس أبدًا.",
        en: "Every called function is pushed on the stack and runs to completion before anything else. Slow synchronous code here freezes the whole server — which is why we never block the stack.",
      },
      examples: ["console.log()", "for loop"],
      hue: 265,
    },
    {
      id: "libuv",
      label: {
        ar: "libuv وخيوط العمل (Thread Pool)",
        en: "libuv & Thread Pool",
      },
      role: {
        ar: "ينفّذ الإدخال/الإخراج بعيدًا",
        en: "Runs I/O off the main thread",
      },
      detail: {
        ar: "عند طلب قراءة ملف أو استعلام شبكة، يفوّض Node العمل إلى libuv ونظام التشغيل، ويكمل المكدس فورًا. الخيط الرئيسي لا ينتظر القرص أبدًا.",
        en: "When you read a file or query the network, Node delegates the work to libuv and the OS, and the stack moves on immediately. The main thread never waits on disk.",
      },
      examples: ["fs.readFile()", "dns.lookup()"],
      hue: 220,
    },
    {
      id: "micro",
      label: { ar: "طابور المهام الدقيقة (Microtasks)", en: "Microtask Queue" },
      role: { ar: "الوعود أولًا دائمًا", en: "Promises always go first" },
      detail: {
        ar: "ردود الوعود (Promise callbacks) وqueueMicrotask تنتظر هنا. تُفرَّغ بالكامل بعد كل مهمة وقبل أي مؤقّت — لهذا تسبق Promise.resolve دائمًا setTimeout.",
        en: "Promise callbacks and queueMicrotask wait here. The queue drains completely after each task and before any timer — which is why Promise.resolve always beats setTimeout.",
      },
      examples: ["Promise.then()", "await continuation"],
      hue: 180,
    },
    {
      id: "macro",
      label: { ar: "طابور المهام الكبيرة (Macrotasks)", en: "Macrotask Queue" },
      role: {
        ar: "المؤقّتات وردود الإدخال/الإخراج",
        en: "Timers and I/O callbacks",
      },
      detail: {
        ar: "ردود setTimeout واكتمال قراءة الملفات تنتظر هنا، وتُنفَّذ واحدة تلو الأخرى، وبين كل واحدة تُفرَّغ المهام الدقيقة من جديد.",
        en: "setTimeout callbacks and completed file reads wait here and run one at a time, with microtasks draining again between each.",
      },
      examples: ["setTimeout(fn, 0)", "fs callback"],
      hue: 145,
    },
    {
      id: "loop",
      label: { ar: "حلقة الأحداث (Event Loop)", en: "Event Loop" },
      role: {
        ar: "تنسّق كل شيء بمراحل",
        en: "Coordinates everything in phases",
      },
      detail: {
        ar: "تدور الحلقة بمراحل ثابتة: مؤقّتات، ثم ردود معلّقة، ثم استطلاع الإدخال/الإخراج، ثم setImmediate. في كل مرحلة تنقل الردود الجاهزة إلى المكدس متى فرغ.",
        en: "The loop spins through fixed phases: timers, pending callbacks, I/O polling, then setImmediate. In each phase it moves ready callbacks onto the stack whenever it empties.",
      },
      examples: ["timers → poll → check"],
      hue: 105,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · الشيفرة المتزامنة أولًا",
        en: "1 · Synchronous code first",
      },
      body: {
        ar: "يبدأ السكربت: تُنفَّذ الأسطر العادية على المكدس فورًا وتُطبع النتائج بالترتيب.",
        en: "The script starts: plain lines run on the stack immediately and print in order.",
      },
      nodeIndex: 0,
      payload: "log: start",
    },
    {
      title: { ar: "2 · تفويض العمل البطيء", en: "2 · Delegating slow work" },
      body: {
        ar: "يُطلب قراءة ملف ومؤقّت صفر؛ يُفوَّضان إلى libuv ويكمل المكدس دون انتظار.",
        en: "A file read and a zero timer are requested; both are delegated to libuv and the stack continues without waiting.",
      },
      nodeIndex: 1,
      payload: "fs.readFile → libuv",
    },
    {
      title: {
        ar: "3 · الوعد يسبق الجميع",
        en: "3 · The promise jumps the queue",
      },
      body: {
        ar: "يفرغ المكدس، فتُفرَّغ المهام الدقيقة أولًا: يُنفَّذ رد الوعد قبل المؤقّت رغم أن تأخيره صفر.",
        en: "The stack empties, so microtasks drain first: the promise callback runs before the timer even though its delay is zero.",
      },
      nodeIndex: 2,
      payload: "log: promise",
    },
    {
      title: {
        ar: "4 · المؤقّت والملف يعودان",
        en: "4 · Timer and file return",
      },
      body: {
        ar: "في مرحلة المؤقّتات يعمل رد setTimeout، وحين تكتمل قراءة الملف يصل ردها في مرحلة الاستطلاع.",
        en: "In the timers phase the setTimeout callback runs, and when the file read completes its callback arrives in the poll phase.",
      },
      nodeIndex: 3,
      payload: "log: timer → file",
    },
    {
      title: { ar: "5 · الحلقة تستمر", en: "5 · The loop keeps spinning" },
      body: {
        ar: "لا مهام متبقية؟ إن كان خادمًا يبقى يستمع لطلبات جديدة، وإلا ينتهي البرنامج. هكذا يخدم خيط واحد آلاف الاتصالات.",
        en: "Nothing left? A server keeps listening for new requests; otherwise the program exits. That is how one thread serves thousands of connections.",
      },
      nodeIndex: 4,
      payload: "next tick ↺",
    },
  ],
};

const djangoMvtCycle: LessonInteractive = {
  title: {
    ar: "محاكاة دورة طلب Django بنمط MVT (MVT Request Cycle)",
    en: "Simulate Django's MVT request cycle",
  },
  intro: {
    ar: "تتبّع طلب صفحة واحدة عبر طبقات Django: العنوان يختار العرض، والعرض يستعلم النموذج، والقالب يرسم النتيجة — كل طبقة لها وظيفة واحدة واضحة.",
    en: "Follow one page request through Django's layers: the URL picks the view, the view queries the model, and the template renders the result — each layer has one clear job.",
  },
  layout: "flow",
  nodes: [
    {
      id: "browser",
      label: { ar: "المتصفح (Browser)", en: "Browser" },
      role: { ar: "يطلب صفحة بالعنوان", en: "Requests a page by URL" },
      detail: {
        ar: "يرسل المتصفح GET /articles/ مع ملفات تعريف الارتباط. يستقبل خادم التطوير أو Gunicorn الطلب ويحوّله إلى كائن HttpRequest يمر عبر الوسائط (Middleware) أولًا.",
        en: "The browser sends GET /articles/ with cookies. The dev server or Gunicorn receives it and turns it into an HttpRequest that first passes through middleware.",
      },
      examples: ["GET /articles/"],
      hue: 265,
    },
    {
      id: "urlconf",
      label: { ar: "موجّه العناوين (URLconf)", en: "URLconf" },
      role: { ar: "يطابق العنوان مع عرض", en: "Matches the URL to a view" },
      detail: {
        ar: "يجرّب Django أنماط urlpatterns بالترتيب حتى يطابق أحدها المسار، فيستخرج المعاملات مثل <int:pk> ويستدعي العرض المرتبط. لا تطابق يعني 404.",
        en: "Django tries urlpatterns patterns in order until one matches, extracts converters like <int:pk>, and calls the linked view. No match means 404.",
      },
      examples: ["path('articles/', views.list)"],
      hue: 225,
    },
    {
      id: "view",
      label: { ar: "العرض (View)", en: "View" },
      role: { ar: "منطق الصفحة وقرارها", en: "The page's logic and decisions" },
      detail: {
        ar: "يستلم العرض الطلب ويقرر: هل المستخدم مسجل؟ ما البيانات المطلوبة؟ ثم يجمع سياقًا (Context) ويسلّمه للقالب، أو يعيد ردًا مباشرًا كـJSON أو إعادة توجيه.",
        en: "The view receives the request and decides: is the user logged in? What data is needed? It then builds a context for the template, or returns a direct response like JSON or a redirect.",
      },
      examples: ["def list(request): ..."],
      hue: 190,
    },
    {
      id: "model",
      label: { ar: "النموذج وORM (Model & ORM)", en: "Model & ORM" },
      role: { ar: "البيانات من قاعدة البيانات", en: "Data from the database" },
      detail: {
        ar: "يستعلم العرض النماذج عبر ORM: Article.objects.filter(published=True). يترجم ORM ذلك إلى SQL آمن بمعاملات، ويعيد كائنات Python جاهزة للعرض.",
        en: "The view queries models through the ORM: Article.objects.filter(published=True). The ORM translates that into safe, parameterised SQL and returns ready Python objects.",
      },
      examples: ["Article.objects.filter(...)"],
      hue: 155,
    },
    {
      id: "template",
      label: { ar: "القالب (Template)", en: "Template" },
      role: { ar: "يرسم HTML من السياق", en: "Renders HTML from the context" },
      detail: {
        ar: "يمزج محرك القوالب HTML مع بيانات السياق: حلقات على المقالات، شروط، ووراثة قوالب. يُهرَّب المحتوى تلقائيًا حمايةً من XSS، ثم يعود HTML كاملًا للمتصفح.",
        en: "The template engine merges HTML with context data: loops over articles, conditions, and template inheritance. Content is auto-escaped against XSS, then full HTML returns to the browser.",
      },
      examples: ["{% for a in articles %}"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الطلب يصل", en: "1 · The request arrives" },
      body: {
        ar: "يطلب المتصفح /articles/، فيمر الطلب عبر الوسائط: الجلسة والمصادقة وCSRF.",
        en: "The browser requests /articles/, and the request passes middleware: session, authentication, and CSRF.",
      },
      nodeIndex: 0,
      payload: "GET /articles/",
    },
    {
      title: { ar: "2 · مطابقة العنوان", en: "2 · URL matching" },
      body: {
        ar: "يطابق URLconf المسار مع views.article_list ويستدعيه مع كائن الطلب.",
        en: "URLconf matches the path to views.article_list and calls it with the request object.",
      },
      nodeIndex: 1,
      payload: "→ article_list(request)",
    },
    {
      title: { ar: "3 · العرض يقرر", en: "3 · The view decides" },
      body: {
        ar: "يتحقق العرض من المستخدم ويطلب المقالات المنشورة فقط، مرتبة بالأحدث.",
        en: "The view checks the user and asks for published articles only, newest first.",
      },
      nodeIndex: 2,
      payload: "published=True",
    },
    {
      title: {
        ar: "4 · ORM يترجم إلى SQL",
        en: "4 · The ORM translates to SQL",
      },
      body: {
        ar: "يولّد ORM استعلام SELECT بمعاملات آمنة، وتعيد قاعدة البيانات الصفوف ككائنات Article.",
        en: "The ORM generates a parameterised SELECT, and the database returns rows as Article objects.",
      },
      nodeIndex: 3,
      payload: "SELECT … WHERE published",
    },
    {
      title: {
        ar: "5 · القالب يرسم ويرد",
        en: "5 · The template renders and replies",
      },
      body: {
        ar: "يُبنى HTML من القالب والسياق ويعود 200 OK إلى المتصفح. اكتملت دورة MVT.",
        en: "HTML is built from template plus context and returns as 200 OK. The MVT cycle is complete.",
      },
      nodeIndex: 4,
      payload: "200 OK · HTML ✓",
    },
  ],
};

const djangoOrmQuery: LessonInteractive = {
  title: {
    ar: "محاكاة استعلام ORM كسول (Lazy ORM Query Simulation)",
    en: "Lazy ORM query simulation",
  },
  intro: {
    ar: "اكتشف سر QuerySet: بناء الاستعلام لا يلمس قاعدة البيانات، والتنفيذ يحدث لحظة الحاجة فقط — تتبّع الرحلة من شيفرة Python حتى الصفوف العائدة.",
    en: "Discover the QuerySet secret: building a query never touches the database; execution happens only when needed — trace the journey from Python code to returned rows.",
  },
  layout: "flow",
  nodes: [
    {
      id: "queryset",
      label: { ar: "مجموعة الاستعلام (QuerySet)", en: "QuerySet" },
      role: { ar: "وصفة استعلام كسولة", en: "A lazy query recipe" },
      detail: {
        ar: "كل filter أو exclude أو order_by يعيد QuerySet جديدًا يصف الاستعلام دون تنفيذه. يمكنك التسلسل والتمرير بين الدوال بحرية — قاعدة البيانات لم تُلمس بعد.",
        en: "Every filter, exclude, or order_by returns a new QuerySet describing the query without running it. You can chain and pass it between functions freely — the database is untouched so far.",
      },
      examples: [".filter(published=True)", ".order_by('-date')"],
      hue: 265,
    },
    {
      id: "compiler",
      label: { ar: "مترجم الاستعلام (Query Compiler)", en: "Query Compiler" },
      role: { ar: "يحوّل الوصفة إلى SQL", en: "Turns the recipe into SQL" },
      detail: {
        ar: "عند التقييم يجمع المترجم الشروط والعلاقات والترتيب والحد، ويولّد SQL واحدًا بمعاملات مرتبطة (Bound Parameters) تحمي من حقن SQL تلقائيًا.",
        en: "On evaluation the compiler gathers conditions, relations, ordering, and limits, then generates one SQL statement with bound parameters that prevent SQL injection automatically.",
      },
      examples: ["WHERE published = %s"],
      hue: 220,
    },
    {
      id: "sql",
      label: { ar: "جملة SQL (SQL Statement)", en: "SQL Statement" },
      role: {
        ar: "ما يصل قاعدة البيانات فعلًا",
        en: "What actually reaches the DB",
      },
      detail: {
        ar: "ترى الجملة النهائية بأدوات مثل connection.queries أو شريط التصحيح. فهمها يكشف الاستعلامات الزائدة مثل مشكلة N+1 قبل أن تؤذي الأداء.",
        en: "You can see the final statement via connection.queries or the debug toolbar. Reading it reveals wasteful queries like the N+1 problem before they hurt performance.",
      },
      examples: ["SELECT id, title FROM article"],
      hue: 185,
    },
    {
      id: "database",
      label: { ar: "قاعدة البيانات (Database)", en: "Database" },
      role: { ar: "تنفّذ وتعيد الصفوف", en: "Executes and returns rows" },
      detail: {
        ar: "تنفّذ قاعدة البيانات الاستعلام مستخدمة الفهارس إن وُجدت، وتعيد الصفوف المطابقة فقط. استعلام واحد مضبوط يغني عن عشرات الاستعلامات الصغيرة.",
        en: "The database executes the query using indexes when available and returns only matching rows. One well-shaped query replaces dozens of small ones.",
      },
      examples: ["Index scan", "12 rows"],
      hue: 150,
    },
    {
      id: "instances",
      label: { ar: "كائنات النموذج (Model Instances)", en: "Model Instances" },
      role: { ar: "صفوف تتحول إلى كائنات", en: "Rows become objects" },
      detail: {
        ar: "يحوّل ORM كل صف إلى كائن Article بخصائص وطرق، ويخزّن النتيجة مؤقتًا داخل QuerySet فلا يتكرر الاستعلام عند إعادة التكرار عليه.",
        en: "The ORM turns each row into an Article object with attributes and methods, and caches the result inside the QuerySet so re-iterating does not re-query.",
      },
      examples: ["article.title", "article.author"],
      hue: 110,
    },
  ],
  steps: [
    {
      title: { ar: "1 · بناء الوصفة", en: "1 · Building the recipe" },
      body: {
        ar: "تسلسل filter ثم order_by: يُبنى QuerySet جديد في كل خطوة، وصفر استعلامات حتى الآن.",
        en: "You chain filter then order_by: a new QuerySet is built each time, with zero queries so far.",
      },
      nodeIndex: 0,
      payload: "0 queries",
    },
    {
      title: { ar: "2 · لحظة التقييم", en: "2 · The moment of evaluation" },
      body: {
        ar: "تبدأ حلقة for في القالب، فيدرك QuerySet أن الوقت حان ويطلب من المترجم توليد SQL.",
        en: "The template's for loop starts, so the QuerySet knows it is time and asks the compiler to generate SQL.",
      },
      nodeIndex: 1,
      payload: "evaluate!",
    },
    {
      title: { ar: "3 · SQL آمن بمعاملات", en: "3 · Safe parameterised SQL" },
      body: {
        ar: "تُولَّد جملة SELECT واحدة والقيم تمر كمعاملات منفصلة، فلا مجال لحقن SQL.",
        en: "One SELECT is generated and values travel as separate parameters, leaving no room for SQL injection.",
      },
      nodeIndex: 2,
      payload: "SELECT … WHERE %s",
    },
    {
      title: {
        ar: "4 · التنفيذ في القاعدة",
        en: "4 · Execution in the database",
      },
      body: {
        ar: "تنفّذ القاعدة الاستعلام وتعيد 12 صفًا مطابقًا فقط، لا الجدول كله.",
        en: "The database runs the query and returns just 12 matching rows, not the whole table.",
      },
      nodeIndex: 3,
      payload: "12 rows",
    },
    {
      title: {
        ar: "5 · كائنات جاهزة ومخزّنة",
        en: "5 · Objects ready and cached",
      },
      body: {
        ar: "تصبح الصفوف كائنات Article، وتُخزَّن النتيجة فلا يُعاد الاستعلام عند التكرار ثانية.",
        en: "Rows become Article objects, and the result is cached so iterating again does not re-query.",
      },
      nodeIndex: 4,
      payload: "12 Articles ✓",
    },
  ],
};

const restMethodJourney: LessonInteractive = {
  title: {
    ar: "محاكاة رحلة طريقة HTTP ورمز الحالة (Method & Status Journey)",
    en: "HTTP method and status-code journey",
  },
  intro: {
    ar: "تتبّع طلب إنشاء مورد من العميل حتى رمز الحالة العائد، واكتشف لماذا تحمل كل طريقة معنى متفقًا عليه: الأمان (Safety) وثبات الأثر عند التكرار (Idempotency).",
    en: "Follow a create-resource request from client to the returning status code, and see why each method carries agreed meaning: safety and idempotency.",
  },
  layout: "flow",
  nodes: [
    {
      id: "client",
      label: { ar: "العميل (Client)", en: "Client" },
      role: { ar: "يختار الطريقة والعنوان", en: "Chooses method and URL" },
      detail: {
        ar: "يعبّر العميل عن نيته بالطريقة لا بالعنوان: POST /orders تعني أنشئ طلبًا جديدًا داخل مجموعة الطلبات، بينما GET /orders/42 تعني اقرأ الطلب 42 دون تغيير أي شيء.",
        en: "The client expresses intent with the method, not the URL: POST /orders means create a new order in the collection, while GET /orders/42 means read order 42 without changing anything.",
      },
      examples: ["POST /orders", "GET /orders/42"],
      hue: 265,
    },
    {
      id: "resource",
      label: { ar: "المورد (Resource)", en: "Resource" },
      role: {
        ar: "اسم لا فعل في العنوان",
        en: "A noun, not a verb, in the URL",
      },
      detail: {
        ar: "العنوان يسمّي الشيء: /orders مجموعة و/orders/42 عنصر منها. الأفعال في الطريقة، فلا نكتب /createOrder أبدًا — هذا ما يجعل الواجهة قابلة للتنبؤ.",
        en: "The URL names the thing: /orders is a collection and /orders/42 is one item. Verbs live in the method, so we never write /createOrder — that predictability is the point.",
      },
      examples: ["/orders", "/orders/42/items"],
      hue: 225,
    },
    {
      id: "semantics",
      label: { ar: "دلالة الطريقة (Method Semantics)", en: "Method Semantics" },
      role: { ar: "آمنة؟ ثابتة الأثر؟", en: "Safe? Idempotent?" },
      detail: {
        ar: "GET آمنة لا تغيّر شيئًا. PUT وDELETE ثابتتا الأثر: تكرارهما يعطي النتيجة نفسها. POST ليست كذلك: تكرارها قد ينشئ طلبين — لهذا تحتاج مفاتيح عدم التكرار عند الدفع.",
        en: "GET is safe and changes nothing. PUT and DELETE are idempotent: repeating them yields the same result. POST is not: repeating it may create two orders — hence idempotency keys for payments.",
      },
      examples: ["GET safe", "PUT idempotent", "POST neither"],
      hue: 190,
    },
    {
      id: "server",
      label: { ar: "الخادم والحالة (Server State)", en: "Server State" },
      role: { ar: "يتحقق ثم يغيّر الحالة", en: "Validates, then changes state" },
      detail: {
        ar: "يتحقق الخادم من المصادقة والصلاحية وصحة الجسم، ثم ينشئ المورد ويخصّص له معرّفًا. إن فشل التحقق لا تتغير الحالة ويعود خطأ واضح بدل نجاح زائف.",
        en: "The server checks authentication, permission, and body validity, then creates the resource and assigns it an ID. If validation fails, state is unchanged and a clear error returns instead of fake success.",
      },
      examples: ["validate → insert → id=42"],
      hue: 155,
    },
    {
      id: "status",
      label: { ar: "رمز الحالة (Status Code)", en: "Status Code" },
      role: { ar: "النتيجة في رقم واحد", en: "The outcome in one number" },
      detail: {
        ar: "201 Created مع ترويسة Location تشير للمورد الجديد. 400 لخطأ العميل في البيانات، 401 لغياب المصادقة، 404 لمورد غير موجود، و5xx لخطأ الخادم — العميل يقرر من الرقم وحده.",
        en: "201 Created with a Location header pointing at the new resource. 400 for bad client data, 401 for missing authentication, 404 for a missing resource, 5xx for server faults — the client decides from the number alone.",
      },
      examples: ["201 Created", "Location: /orders/42"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: { ar: "1 · النية: إنشاء طلب", en: "1 · Intent: create an order" },
      body: {
        ar: "يرسل العميل POST /orders مع جسم JSON يصف الطلب الجديد.",
        en: "The client sends POST /orders with a JSON body describing the new order.",
      },
      nodeIndex: 0,
      payload: "POST /orders",
    },
    {
      title: {
        ar: "2 · المورد هو المجموعة",
        en: "2 · The resource is the collection",
      },
      body: {
        ar: "العنوان يشير لمجموعة الطلبات، والطريقة تقول أضف عنصرًا جديدًا إليها.",
        en: "The URL points at the orders collection, and the method says add a new item to it.",
      },
      nodeIndex: 1,
      payload: "/orders + POST",
    },
    {
      title: { ar: "3 · الحذر من التكرار", en: "3 · Beware of retries" },
      body: {
        ar: "POST ليست ثابتة الأثر: إعادة الإرسال بعد انقطاع قد تنشئ طلبًا ثانيًا، فيضيف العميل مفتاح عدم تكرار.",
        en: "POST is not idempotent: resending after a drop could create a second order, so the client adds an idempotency key.",
      },
      nodeIndex: 2,
      payload: "Idempotency-Key: …",
    },
    {
      title: { ar: "4 · التحقق والإنشاء", en: "4 · Validate and create" },
      body: {
        ar: "يتحقق الخادم من البيانات والصلاحية، ثم يحفظ الطلب ويمنحه المعرّف 42.",
        en: "The server validates data and permission, saves the order, and assigns it ID 42.",
      },
      nodeIndex: 3,
      payload: "id = 42",
    },
    {
      title: {
        ar: "5 · 201 مع العنوان الجديد",
        en: "5 · 201 with the new address",
      },
      body: {
        ar: "يعود 201 Created وترويسة Location: /orders/42، فيعرف العميل أين يعيش المورد الجديد فورًا.",
        en: "201 Created returns with Location: /orders/42, so the client immediately knows where the new resource lives.",
      },
      nodeIndex: 4,
      payload: "201 Created ✓",
    },
  ],
};

const openApiContract: LessonInteractive = {
  title: {
    ar: "محاكاة عقد OpenAPI حيًا (Live OpenAPI Contract)",
    en: "A live OpenAPI contract simulation",
  },
  intro: {
    ar: "شاهد وثيقة OpenAPI وهي تعمل لا تُقرأ فقط: طلب واحد يمر بالتحقق من المخطط، فيُقبل إن طابق العقد ويُرفض برسالة دقيقة إن خالفه.",
    en: "Watch an OpenAPI document work, not just be read: one request passes schema validation, accepted if it matches the contract and rejected with a precise message if it breaks it.",
  },
  layout: "flow",
  nodes: [
    {
      id: "spec",
      label: { ar: "وثيقة العقد (OpenAPI Document)", en: "OpenAPI Document" },
      role: { ar: "مصدر الحقيقة الواحد", en: "The single source of truth" },
      detail: {
        ar: "تصف الوثيقة المسارات والعمليات والمخططات والأمثلة بصيغة YAML أو JSON. منها تُولَّد الوثائق التفاعلية وحزم العميل (SDK) وخادم المحاكاة — فلا تنحرف عن بعضها.",
        en: "The document describes paths, operations, schemas, and examples in YAML or JSON. Interactive docs, client SDKs, and mock servers are generated from it — so they never drift apart.",
      },
      examples: ["openapi: 3.1.0", "paths: /orders"],
      hue: 265,
    },
    {
      id: "schema",
      label: { ar: "المخطط (Schema)", en: "Schema" },
      role: { ar: "شكل البيانات وقواعدها", en: "Data shape and its rules" },
      detail: {
        ar: "يعرّف المخطط الحقول وأنواعها وما هو إلزامي وحدود القيم: quantity عدد صحيح لا يقل عن 1، وemail بصيغة بريد. هذه القواعد قابلة للتنفيذ آليًا لا مجرد توثيق.",
        en: "The schema defines fields, types, what is required, and value limits: quantity is an integer of at least 1, email must look like an email. These rules are machine-enforceable, not just documentation.",
      },
      examples: ["required: [item, quantity]", "minimum: 1"],
      hue: 225,
    },
    {
      id: "validator",
      label: { ar: "المدقّق (Validator)", en: "Validator" },
      role: { ar: "حارس العقد عند الباب", en: "The contract's gatekeeper" },
      detail: {
        ar: "قبل أن يصل الطلب إلى منطق العمل، يقارنه المدقّق بالمخطط: حقل ناقص أو نوع خاطئ يعني رفضًا فوريًا 422 مع مسار الحقل المخالف، دون لمس قاعدة البيانات.",
        en: "Before the request reaches business logic, the validator compares it with the schema: a missing field or wrong type means an immediate 422 naming the offending field, without touching the database.",
      },
      examples: ["422 Unprocessable", "$.quantity < 1"],
      hue: 190,
    },
    {
      id: "server",
      label: { ar: "الخادم (Server)", en: "Server" },
      role: {
        ar: "ينفّذ ما وعد به العقد",
        en: "Delivers what the contract promises",
      },
      detail: {
        ar: "يستلم الخادم طلبًا مضمون الشكل فيركّز على منطق العمل، ويعيد ردًا يطابق مخطط الرد المعلن. اختبارات العقد تتحقق آليًا أن التنفيذ لم يخن الوثيقة.",
        en: "The server receives a guaranteed-shaped request and focuses on business logic, returning a response matching the declared response schema. Contract tests verify automatically that implementation never betrays the document.",
      },
      examples: ["201 + Order schema"],
      hue: 155,
    },
    {
      id: "client",
      label: { ar: "العميل المولّد (Generated Client)", en: "Generated Client" },
      role: { ar: "أنواع آمنة من العقد", en: "Type safety from the contract" },
      detail: {
        ar: "يُولَّد عميل TypeScript من الوثيقة بأنواع دقيقة، فيكتشف المحرر الخطأ في اسم حقل قبل التشغيل. تغيير العقد يكسّر البناء فورًا بدل أن يكسّر الإنتاج لاحقًا.",
        en: "A TypeScript client is generated from the document with precise types, so the editor catches a wrong field name before runtime. Changing the contract breaks the build now instead of production later.",
      },
      examples: ["client.createOrder({...})"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · العقد يُكتب أولًا",
        en: "1 · The contract is written first",
      },
      body: {
        ar: "يُعرَّف POST /orders ومخططاه للطلب والرد في الوثيقة قبل كتابة أي شيفرة خادم.",
        en: "POST /orders and its request/response schemas are defined in the document before any server code exists.",
      },
      nodeIndex: 0,
      payload: "openapi.yaml",
    },
    {
      title: { ar: "2 · القواعد تُعلن", en: "2 · The rules are declared" },
      body: {
        ar: "quantity إلزامية ولا تقل عن 1، وitem نص غير فارغ. قواعد يقرأها البشر والآلات معًا.",
        en: "quantity is required and at least 1; item is a non-empty string. Rules read by humans and machines alike.",
      },
      nodeIndex: 1,
      payload: "minimum: 1",
    },
    {
      title: {
        ar: "3 · طلب مخالف يُرفض",
        en: "3 · A violating request is rejected",
      },
      body: {
        ar: "يصل طلب quantity فيه صفر، فيرفضه المدقّق بـ422 ويشير إلى الحقل بدقة قبل أي معالجة.",
        en: "A request arrives with quantity zero; the validator rejects it with 422 pointing at the exact field before any processing.",
      },
      nodeIndex: 2,
      payload: "422 $.quantity",
    },
    {
      title: { ar: "4 · طلب سليم يُنفَّذ", en: "4 · A valid request executes" },
      body: {
        ar: "يصحّح العميل القيمة، فيمر الطلب ويُنشئ الخادم الطلب ويعيد 201 مطابقًا لمخطط الرد.",
        en: "The client fixes the value, the request passes, and the server creates the order returning 201 matching the response schema.",
      },
      nodeIndex: 3,
      payload: "201 Created",
    },
    {
      title: {
        ar: "5 · العميل يتكلم بأنواع آمنة",
        en: "5 · The client speaks in safe types",
      },
      body: {
        ar: "في المرة التالية يكتب المطوّر الاستدعاء بأنواع مولّدة، فيُكتشف أي انحراف عن العقد وقت البناء.",
        en: "Next time the developer writes the call with generated types, and any drift from the contract is caught at build time.",
      },
      nodeIndex: 4,
      payload: "types ✓",
    },
  ],
};

const laravelLifecycle: LessonInteractive = {
  title: {
    ar: "محاكاة دورة حياة طلب Laravel (Request Lifecycle)",
    en: "Laravel request lifecycle simulation",
  },
  intro: {
    ar: "تتبّع طلبًا من لحظة دخوله public/index.php حتى خروج الرد: النواة والوسائط والمسارات والمتحكم وEloquent — كل محطة تضيف طبقة حماية أو منطقًا.",
    en: "Follow a request from the moment it enters public/index.php until the response leaves: kernel, middleware, routing, controller, and Eloquent — each station adds protection or logic.",
  },
  layout: "flow",
  nodes: [
    {
      id: "front",
      label: { ar: "نقطة الدخول (Front Controller)", en: "Front Controller" },
      role: { ar: "باب واحد لكل الطلبات", en: "One door for every request" },
      detail: {
        ar: "كل الطلبات تدخل من public/index.php وحده: يُحمَّل المحمّل التلقائي ويُبنى التطبيق من bootstrap. بقية الشيفرة خارج مجلد الويب العام فلا تصلها المتصفحات مباشرة.",
        en: "Every request enters through public/index.php alone: the autoloader loads and the application boots from bootstrap. The rest of the code sits outside the public web folder, unreachable directly by browsers.",
      },
      examples: ["public/index.php"],
      hue: 265,
    },
    {
      id: "kernel",
      label: {
        ar: "النواة والوسائط (Kernel & Middleware)",
        en: "Kernel & Middleware",
      },
      role: { ar: "طبقات فحص متعاقبة", en: "Successive checking layers" },
      detail: {
        ar: "تمرّر النواة الطلب عبر سلسلة وسائط: الجلسة، CSRF، المصادقة، تحديد المعدل. أي وسيط يستطيع إيقاف الطلب مبكرًا برد مثل 419 أو إعادة توجيه لتسجيل الدخول.",
        en: "The kernel passes the request through a middleware chain: session, CSRF, authentication, rate limiting. Any middleware can stop it early with a 419 or a redirect to login.",
      },
      examples: ["auth", "throttle:60,1"],
      hue: 225,
    },
    {
      id: "router",
      label: { ar: "الموجّه (Router)", en: "Router" },
      role: {
        ar: "يطابق المسار مع متحكم",
        en: "Matches the route to a controller",
      },
      detail: {
        ar: "يبحث الموجّه في routes/web.php أو api.php عن نمط يطابق الطريقة والمسار، ويحلّ ربط النماذج (Route Model Binding) فيحوّل {post} إلى كائن Post جاهز أو 404.",
        en: "The router searches routes/web.php or api.php for a pattern matching method and path, and route model binding turns {post} into a ready Post object — or a 404.",
      },
      examples: ["Route::get('/posts/{post}')"],
      hue: 190,
    },
    {
      id: "controller",
      label: { ar: "المتحكم (Controller)", en: "Controller" },
      role: { ar: "ينسّق ولا يزدحم", en: "Coordinates, stays slim" },
      detail: {
        ar: "يستلم المتحكم طلبًا متحققًا منه عبر Form Request، يستدعي الخدمات أو النماذج، ويختار الرد: عرض Blade أو JSON عبر API Resource أو إعادة توجيه مع رسالة نجاح.",
        en: "The controller receives a validated request via a Form Request, calls services or models, and chooses the response: a Blade view, JSON via an API Resource, or a redirect with a success message.",
      },
      examples: ["PostController@show"],
      hue: 155,
    },
    {
      id: "eloquent",
      label: { ar: "Eloquent والعرض (Eloquent & View)", en: "Eloquent & View" },
      role: { ar: "بيانات ثم رسم", en: "Data, then rendering" },
      detail: {
        ar: "يجلب Eloquent البيانات بعلاقاتها، ثم يرسم Blade القالب مع التهرب التلقائي من XSS. يعود الرد عبر الوسائط عكسيًا مضيفًا ترويسات وكعكات قبل وصوله المتصفح.",
        en: "Eloquent fetches data with its relations, then Blade renders the template with automatic XSS escaping. The response travels back through middleware, gaining headers and cookies before reaching the browser.",
      },
      examples: ["Post::with('author')", "view('posts.show')"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · الدخول من الباب الواحد",
        en: "1 · Entering through the one door",
      },
      body: {
        ar: "يصل GET /posts/5 إلى public/index.php فيُبنى التطبيق ويُجهَّز الطلب.",
        en: "GET /posts/5 lands on public/index.php; the application boots and the request is prepared.",
      },
      nodeIndex: 0,
      payload: "GET /posts/5",
    },
    {
      title: { ar: "2 · عبور الوسائط", en: "2 · Crossing the middleware" },
      body: {
        ar: "تُفحص الجلسة والمصادقة والمعدل؛ كل شيء سليم فيكمل الطلب طريقه.",
        en: "Session, authentication, and rate limits are checked; all clear, so the request continues.",
      },
      nodeIndex: 1,
      payload: "auth ✓ throttle ✓",
    },
    {
      title: { ar: "3 · المطابقة والربط", en: "3 · Matching and binding" },
      body: {
        ar: "يطابق الموجّه المسار ويحوّل 5 إلى كائن Post فعلي قبل وصوله المتحكم.",
        en: "The router matches the route and turns 5 into an actual Post object before the controller sees it.",
      },
      nodeIndex: 2,
      payload: "{post} → Post#5",
    },
    {
      title: { ar: "4 · المتحكم ينسّق", en: "4 · The controller coordinates" },
      body: {
        ar: "يطلب المتحكم المنشور مع كاتبه وتعليقاته ويمرّرها إلى العرض.",
        en: "The controller asks for the post with its author and comments and passes them to the view.",
      },
      nodeIndex: 3,
      payload: "show(Post $post)",
    },
    {
      title: { ar: "5 · الرسم والرد", en: "5 · Rendering and replying" },
      body: {
        ar: "يرسم Blade الصفحة، ويعود الرد عبر الوسائط إلى المتصفح 200 OK.",
        en: "Blade renders the page, and the response returns through middleware to the browser as 200 OK.",
      },
      nodeIndex: 4,
      payload: "200 OK ✓",
    },
  ],
};

const laravelEagerLoading: LessonInteractive = {
  title: {
    ar: "محاكاة مشكلة N+1 وحلها بالتحميل المسبق (N+1 & Eager Loading)",
    en: "The N+1 problem and eager loading simulation",
  },
  intro: {
    ar: "شاهد كيف تتحول صفحة تعرض 100 منشور إلى 101 استعلام، ثم كيف يختصرها with() إلى استعلامين فقط — أهم درس أداء في Eloquent.",
    en: "Watch a page listing 100 posts turn into 101 queries, then see with() shrink it to just two — Eloquent's most important performance lesson.",
  },
  layout: "flow",
  nodes: [
    {
      id: "controller",
      label: { ar: "المتحكم (Controller)", en: "Controller" },
      role: { ar: "يطلب المنشورات", en: "Asks for the posts" },
      detail: {
        ar: "يبدأ كل شيء بسطر بريء: Post::all() يعيد 100 منشور باستعلام واحد. المشكلة لا تظهر هنا، بل عندما يلمس العرض علاقة كل منشور على حدة.",
        en: "It starts with an innocent line: Post::all() returns 100 posts in one query. The problem appears later, when the view touches each post's relation one by one.",
      },
      examples: ["Post::all()"],
      hue: 265,
    },
    {
      id: "lazy",
      label: { ar: "التحميل الكسول (Lazy Loading)", en: "Lazy Loading" },
      role: { ar: "استعلام عند كل لمسة", en: "A query at every touch" },
      detail: {
        ar: "عند قراءة $post->author لأول مرة ينفّذ Eloquent استعلامًا جديدًا لجلب ذلك الكاتب. مع 100 منشور يعني ذلك 100 استعلام إضافي — هذه هي N+1.",
        en: "Reading $post->author for the first time runs a fresh query for that author. Across 100 posts that means 100 extra queries — that is N+1.",
      },
      examples: ["$post->author", "100 × SELECT"],
      hue: 10,
    },
    {
      id: "database",
      label: { ar: "قاعدة البيانات (Database)", en: "Database" },
      role: { ar: "تغرق في استعلامات صغيرة", en: "Drowns in tiny queries" },
      detail: {
        ar: "كل استعلام رحلة شبكية كاملة ذهابًا وإيابًا. 101 رحلة تعني زمنًا يتراكم وصفحة بطيئة، رغم أن البيانات نفسها صغيرة ويمكن جلبها دفعة واحدة.",
        en: "Each query is a full network round trip. 101 trips mean accumulating latency and a slow page, even though the data itself is small and could arrive in one batch.",
      },
      examples: ["101 queries", "~800ms"],
      hue: 35,
    },
    {
      id: "eager",
      label: { ar: "التحميل المسبق (Eager Loading)", en: "Eager Loading" },
      role: { ar: "with() يجمع العلاقات", en: "with() batches relations" },
      detail: {
        ar: "بـPost::with('author') يجلب Eloquent المنشورات، يجمع معرّفات كتّابها، ثم يجلب كل الكتّاب باستعلام WHERE IN واحد ويربطهم بمنشوراتهم في الذاكرة.",
        en: "With Post::with('author'), Eloquent fetches the posts, collects their author IDs, then loads all authors in one WHERE IN query and stitches them to their posts in memory.",
      },
      examples: ["Post::with('author')->get()"],
      hue: 160,
    },
    {
      id: "view",
      label: { ar: "العرض (View)", en: "View" },
      role: { ar: "يرسم دون استعلامات", en: "Renders with zero queries" },
      detail: {
        ar: "الآن كل $post->author موجود مسبقًا في الذاكرة، فيرسم العرض الصفحة كاملة دون أي استعلام إضافي. استعلامان بدل 101، والصفحة تطير.",
        en: "Now every $post->author is already in memory, so the view renders the whole page with no extra queries. Two queries instead of 101, and the page flies.",
      },
      examples: ["2 queries", "~40ms ✓"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: { ar: "1 · استعلام واحد بريء", en: "1 · One innocent query" },
      body: {
        ar: "يجلب المتحكم 100 منشور بـPost::all() — استعلام واحد حتى الآن.",
        en: "The controller fetches 100 posts with Post::all() — one query so far.",
      },
      nodeIndex: 0,
      payload: "1 query · 100 posts",
    },
    {
      title: {
        ar: "2 · العرض يلمس العلاقة",
        en: "2 · The view touches the relation",
      },
      body: {
        ar: "لكل منشور يقرأ العرض اسم الكاتب، فينطلق استعلام جديد عند كل لمسة أولى.",
        en: "For each post the view reads the author name, firing a new query at every first touch.",
      },
      nodeIndex: 1,
      payload: "$post->author ×100",
    },
    {
      title: { ar: "3 · الغرق في الاستعلامات", en: "3 · Drowning in queries" },
      body: {
        ar: "101 استعلام ورحلة شبكية، والصفحة تتأخر رغم بساطة بياناتها. ظهرت N+1.",
        en: "101 queries and round trips, and the page crawls despite simple data. N+1 has struck.",
      },
      nodeIndex: 2,
      payload: "101 queries 🐌",
    },
    {
      title: { ar: "4 · الحل: with()", en: "4 · The fix: with()" },
      body: {
        ar: "يعيد المطوّر كتابة السطر بـPost::with('author') فيُجلب الكتّاب كلهم باستعلام WHERE IN واحد.",
        en: "The developer rewrites the line as Post::with('author'), loading all authors in one WHERE IN query.",
      },
      nodeIndex: 3,
      payload: "WHERE id IN (…)",
    },
    {
      title: {
        ar: "5 · استعلامان والصفحة تطير",
        en: "5 · Two queries and the page flies",
      },
      body: {
        ar: "يرسم العرض 100 منشور بكتّابهم دون استعلام إضافي واحد. من 101 إلى 2.",
        en: "The view renders 100 posts with authors and not one extra query. From 101 down to 2.",
      },
      nodeIndex: 4,
      payload: "2 queries ✓",
    },
  ],
};

const sqlJoin: LessonInteractive = {
  title: {
    ar: "محاكاة الربط بين الجداول (JOIN Simulation)",
    en: "Table JOIN simulation",
  },
  intro: {
    ar: "شاهد جدولين يندمجان صفًا بصف: INNER JOIN يبقي المطابقات فقط، وLEFT JOIN يبقي كل مستخدم حتى من لم يطلب شيئًا — ولاحظ صف NULL في النتيجة.",
    en: "Watch two tables merge row by row: INNER JOIN keeps only matches, while LEFT JOIN keeps every user even one who never ordered — notice the NULL row in the result.",
  },
  layout: "join",
  nodes: [
    {
      id: "users",
      label: { ar: "المستخدمون (users)", en: "users" },
      role: { ar: "الجدول الأيسر", en: "The left table" },
      detail: {
        ar: "جدول المستخدمين: لكل مستخدم معرّف id فريد واسم. سارة (3) لم تطلب شيئًا بعد — هي مفتاح فهم الفرق بين نوعي الربط.",
        en: "The users table: each user has a unique id and a name. Sara (3) has not ordered anything yet — she is the key to understanding the difference between the two joins.",
      },
      examples: ["users.id"],
      rows: ["id | name", "1  | Omar", "2  | Lina", "3  | Sara"],
      hue: 265,
    },
    {
      id: "orders",
      label: { ar: "الطلبات (orders)", en: "orders" },
      role: { ar: "الجدول الأيمن", en: "The right table" },
      detail: {
        ar: "جدول الطلبات: كل طلب يحمل user_id يشير إلى صاحبه. عمر طلب مرتين، لينا مرة، ولا طلب يحمل user_id يساوي 3.",
        en: "The orders table: each order carries a user_id pointing at its owner. Omar ordered twice, Lina once, and no order has user_id equal to 3.",
      },
      examples: ["orders.user_id"],
      rows: [
        "id | user_id | total",
        "10 | 1       | 50",
        "11 | 1       | 80",
        "12 | 2       | 30",
      ],
      hue: 200,
    },
    {
      id: "inner",
      label: { ar: "نتيجة INNER JOIN", en: "INNER JOIN result" },
      role: { ar: "المطابقات فقط", en: "Matches only" },
      detail: {
        ar: "يبقي INNER JOIN الصفوف التي وجدت شريكًا في الجدولين فقط: عمر يظهر مرتين لأنه طلب مرتين، وسارة تختفي تمامًا لأن لا طلب لها.",
        en: "INNER JOIN keeps only rows that found a partner in both tables: Omar appears twice because he ordered twice, and Sara vanishes entirely because she has no order.",
      },
      examples: ["INNER JOIN … ON"],
      rows: ["name | total", "Omar | 50", "Omar | 80", "Lina | 30"],
      hue: 160,
    },
    {
      id: "left",
      label: { ar: "نتيجة LEFT JOIN", en: "LEFT JOIN result" },
      role: { ar: "كل الأيسر + المطابقات", en: "All of the left + matches" },
      detail: {
        ar: "يبقي LEFT JOIN كل صفوف الجدول الأيسر: سارة تظهر مع NULL في أعمدة الطلب لأن لا شريك لها. هكذا تجد من لم يطلب أبدًا بإضافة WHERE orders.id IS NULL.",
        en: "LEFT JOIN keeps every row of the left table: Sara appears with NULL in the order columns because she has no partner. Adding WHERE orders.id IS NULL finds everyone who never ordered.",
      },
      examples: ["LEFT JOIN … ON", "WHERE o.id IS NULL"],
      rows: [
        "name | total",
        "Omar | 50",
        "Omar | 80",
        "Lina | 30",
        "Sara | NULL",
      ],
      hue: 115,
    },
  ],
  steps: [
    {
      title: { ar: "1 · الجدول الأيسر", en: "1 · The left table" },
      body: {
        ar: "ثلاثة مستخدمين، وسارة بلا أي طلب. تذكّرها جيدًا.",
        en: "Three users, and Sara has no orders at all. Remember her.",
      },
      nodeIndex: 0,
      payload: "users (3 rows)",
    },
    {
      title: {
        ar: "2 · الجدول الأيمن وشرط الربط",
        en: "2 · The right table and the join condition",
      },
      body: {
        ar: "يربط الشرط ON users.id = orders.user_id كل طلب بصاحبه.",
        en: "The condition ON users.id = orders.user_id links each order to its owner.",
      },
      nodeIndex: 1,
      payload: "ON users.id = orders.user_id",
    },
    {
      title: { ar: "3 · INNER: المطابقات فقط", en: "3 · INNER: matches only" },
      body: {
        ar: "ثلاثة صفوف ناتجة، وعمر مكرر بعدد طلباته، وسارة غائبة لأن لا شريك لها.",
        en: "Three result rows, Omar repeated per order, and Sara absent because she has no partner.",
      },
      nodeIndex: 2,
      payload: "INNER JOIN → 3 rows",
    },
    {
      title: {
        ar: "4 · LEFT: لا أحد يختفي",
        en: "4 · LEFT: nobody disappears",
      },
      body: {
        ar: "أربعة صفوف: سارة حاضرة مع NULL. هذا الفرق وحده يغيّر معنى تقارير كاملة.",
        en: "Four rows: Sara is present with NULL. This one difference changes the meaning of entire reports.",
      },
      nodeIndex: 3,
      payload: "LEFT JOIN → 4 rows ✓",
    },
  ],
};

const sqlExecutionOrder: LessonInteractive = {
  title: {
    ar: "محاكاة ترتيب تنفيذ الاستعلام (Query Execution Order)",
    en: "Query execution order simulation",
  },
  intro: {
    ar: "تكتب SELECT أولًا لكنها تُنفَّذ شبه أخيرة! تتبّع استعلام تقرير مبيعات وهو يمر بمراحل التنفيذ الحقيقية، وستفهم أين تضع كل شرط ولماذا.",
    en: "You write SELECT first but it runs almost last! Follow a sales-report query through the real execution stages and you will know where each condition belongs and why.",
  },
  layout: "flow",
  nodes: [
    {
      id: "from",
      label: { ar: "FROM وJOIN: المصدر", en: "FROM & JOIN: the source" },
      role: { ar: "تجميع الجداول أولًا", en: "Tables are assembled first" },
      detail: {
        ar: "يبدأ التنفيذ من FROM: تُجمع الجداول وتُربط بـJOIN فينتج جدول عمل واحد كبير. كل المراحل التالية تعمل على هذا الجدول المؤقت.",
        en: "Execution starts at FROM: tables are gathered and joined into one large working table. Every later stage operates on this temporary result.",
      },
      examples: ["FROM orders JOIN users"],
      hue: 265,
    },
    {
      id: "where",
      label: { ar: "WHERE: تصفية الصفوف", en: "WHERE: filter rows" },
      role: { ar: "قبل أي تجميع", en: "Before any grouping" },
      detail: {
        ar: "تُصفّى الصفوف واحدًا واحدًا: طلبات هذا العام فقط. لا يمكن استخدام دوال التجميع هنا لأن المجموعات لم تُبنَ بعد — هذا خطأ المبتدئين الأشهر.",
        en: "Rows are filtered one by one: this year's orders only. Aggregate functions cannot be used here because groups do not exist yet — the most famous beginner mistake.",
      },
      examples: ["WHERE year = 2026"],
      hue: 225,
    },
    {
      id: "group",
      label: { ar: "GROUP BY: التجميع", en: "GROUP BY: grouping" },
      role: { ar: "صفوف تذوب في مجموعات", en: "Rows melt into groups" },
      detail: {
        ar: "تُجمَّع الصفوف الباقية حسب العميل، فيصبح لكل عميل مجموعة واحدة تُحسب عليها الدوال التجميعية مثل SUM وCOUNT.",
        en: "Remaining rows are grouped by customer, so each customer becomes one group over which aggregates like SUM and COUNT are computed.",
      },
      examples: ["GROUP BY customer", "SUM(total)"],
      hue: 190,
    },
    {
      id: "having",
      label: { ar: "HAVING: تصفية المجموعات", en: "HAVING: filter groups" },
      role: { ar: "شرط على النتيجة المجمعة", en: "A condition on aggregates" },
      detail: {
        ar: "الآن فقط يمكن اشتراط مجموع أكبر من 1000، لأن المجاميع حُسبت. القاعدة: WHERE للصفوف قبل التجميع، وHAVING للمجموعات بعده.",
        en: "Only now can you require a total above 1000, because sums exist. The rule: WHERE filters rows before grouping, HAVING filters groups after.",
      },
      examples: ["HAVING SUM(total) > 1000"],
      hue: 155,
    },
    {
      id: "select",
      label: { ar: "SELECT: اختيار الأعمدة", en: "SELECT: pick columns" },
      role: { ar: "تُحسب الأسماء المستعارة هنا", en: "Aliases are born here" },
      detail: {
        ar: "تُختار الأعمدة المعروضة وتُولد الأسماء المستعارة مثل AS revenue. لهذا لا تستطيع WHERE استخدام revenue — لم تكن موجودة حين عملت.",
        en: "Displayed columns are chosen and aliases like AS revenue are born. That is why WHERE cannot use revenue — it did not exist when WHERE ran.",
      },
      examples: ["SELECT customer, SUM(total) AS revenue"],
      hue: 130,
    },
    {
      id: "order",
      label: {
        ar: "ORDER BY وLIMIT: اللمسة الأخيرة",
        en: "ORDER BY & LIMIT: finishing",
      },
      role: { ar: "ترتيب ثم اقتطاع", en: "Sort, then cut" },
      detail: {
        ar: "يُرتَّب الناتج النهائي — وهنا يجوز استخدام الاسم المستعار revenue — ثم يقتطع LIMIT أعلى عشرة. الترتيب مكلف، فلا تطلبه إلا عند الحاجة.",
        en: "The final result is sorted — here the alias revenue is allowed — then LIMIT cuts the top ten. Sorting costs, so only ask for it when needed.",
      },
      examples: ["ORDER BY revenue DESC", "LIMIT 10"],
      hue: 105,
    },
  ],
  steps: [
    {
      title: { ar: "1 · تجميع المصدر", en: "1 · Assembling the source" },
      body: {
        ar: "يُربط orders مع users فينتج 50,000 صف عمل جاهز للمراحل التالية.",
        en: "orders joins users, producing 50,000 working rows for the stages ahead.",
      },
      nodeIndex: 0,
      payload: "50,000 rows",
    },
    {
      title: { ar: "2 · WHERE تصفّي الصفوف", en: "2 · WHERE filters rows" },
      body: {
        ar: "تبقى طلبات 2026 فقط: 8,000 صف. لا مجاميع هنا بعد.",
        en: "Only 2026 orders survive: 8,000 rows. No aggregates exist yet.",
      },
      nodeIndex: 1,
      payload: "8,000 rows",
    },
    {
      title: { ar: "3 · التجميع حسب العميل", en: "3 · Grouping by customer" },
      body: {
        ar: "تذوب الصفوف في 320 مجموعة عميل، ويُحسب مجموع كل مجموعة.",
        en: "Rows melt into 320 customer groups, and each group's total is computed.",
      },
      nodeIndex: 2,
      payload: "320 groups",
    },
    {
      title: {
        ar: "4 · HAVING تصفّي المجموعات",
        en: "4 · HAVING filters groups",
      },
      body: {
        ar: "يبقى 45 عميلًا تجاوز مجموعهم 1000 فقط.",
        en: "Only 45 customers whose total passed 1000 remain.",
      },
      nodeIndex: 3,
      payload: "45 groups",
    },
    {
      title: { ar: "5 · SELECT تختار وتسمّي", en: "5 · SELECT picks and names" },
      body: {
        ar: "تُعرض الأعمدة المطلوبة ويولد الاسم المستعار revenue أخيرًا.",
        en: "The wanted columns are projected and the alias revenue is finally born.",
      },
      nodeIndex: 4,
      payload: "AS revenue",
    },
    {
      title: { ar: "6 · الترتيب والاقتطاع", en: "6 · Sort and cut" },
      body: {
        ar: "يُرتَّب حسب revenue تنازليًا ويُقتطع أعلى 10 عملاء. تقرير جاهز.",
        en: "Sorted by revenue descending and cut to the top 10 customers. Report ready.",
      },
      nodeIndex: 5,
      payload: "TOP 10 ✓",
    },
  ],
};

const gitBranchMerge: LessonInteractive = {
  title: {
    ar: "محاكاة الفروع والدمج (Branch & Merge Simulation)",
    en: "Branch and merge simulation",
  },
  intro: {
    ar: "شاهد فرع ميزة يولد من main، يتقدم بالتزاماته الخاصة بينما main يتحرك أيضًا، ثم يعود مندمجًا بالتزام دمج يجمع التاريخين — قلب العمل الجماعي في Git.",
    en: "Watch a feature branch sprout from main, advance with its own commits while main also moves, then merge back with a merge commit uniting both histories — the heart of teamwork in Git.",
  },
  layout: "branch",
  nodes: [
    {
      id: "a1",
      lane: 0,
      label: { ar: "البداية (Initial)", en: "Initial" },
      role: { ar: "أول التزام على main", en: "First commit on main" },
      detail: {
        ar: "يبدأ المشروع بالتزام على فرع main. الفرع في Git ليس نسخة من الملفات، بل مؤشر خفيف يتحرك مع كل التزام جديد — لهذا إنشاء الفروع فوري ورخيص.",
        en: "The project starts with a commit on main. A branch in Git is not a copy of files but a lightweight pointer that moves with each new commit — which is why branching is instant and cheap.",
      },
      examples: ["a1b2c3", "main"],
      hue: 265,
    },
    {
      id: "b2",
      lane: 0,
      label: { ar: "الأساس (Base)", en: "Base" },
      role: { ar: "نقطة تفرّع الميزة", en: "Where the feature forks" },
      detail: {
        ar: "من هنا ننشئ فرع feature بأمر git switch -c feature. مؤشرا main وfeature يشيران الآن إلى الالتزام نفسه، ثم يبدأ كل منهما طريقه.",
        en: "From here we create the feature branch with git switch -c feature. Both main and feature now point at the same commit, then each goes its own way.",
      },
      examples: ["git switch -c feature"],
      hue: 235,
    },
    {
      id: "c3",
      lane: 1,
      label: { ar: "ميزة 1 (Feature 1)", en: "Feature 1" },
      role: { ar: "عمل معزول بأمان", en: "Safely isolated work" },
      detail: {
        ar: "تلتزم على فرع feature دون أن يتأثر main إطلاقًا. يمكنك التجربة وكسر الأشياء بحرية؛ النسخة المستقرة على main لا تعلم شيئًا.",
        en: "You commit on feature without main being affected at all. Experiment and break things freely; the stable version on main knows nothing.",
      },
      examples: ["git commit -m 'add form'"],
      hue: 175,
    },
    {
      id: "d4",
      lane: 1,
      label: { ar: "ميزة 2 (Feature 2)", en: "Feature 2" },
      role: { ar: "الميزة تكتمل", en: "The feature completes" },
      detail: {
        ar: "التزام ثانٍ يكمل الميزة. في هذه الأثناء تقدّم main بالتزام إصلاح من زميل — التاريخان تباعدا، والدمج سيجمعهما.",
        en: "A second commit completes the feature. Meanwhile main advanced with a teammate's fix — the histories have diverged, and the merge will reunite them.",
      },
      examples: ["git commit -m 'validate form'"],
      hue: 150,
    },
    {
      id: "e5",
      lane: 0,
      label: { ar: "الدمج (Merge)", en: "Merge" },
      role: { ar: "التزام بأبوين", en: "A commit with two parents" },
      detail: {
        ar: "بـgit merge feature يُنشأ التزام دمج له أبوان: رأس main ورأس feature. إن لمس الطرفان الأسطر نفسها ظهر تعارض (Conflict) تحلّه يدويًا مرة واحدة ثم تلتزم.",
        en: "git merge feature creates a merge commit with two parents: the heads of main and feature. If both sides touched the same lines, a conflict appears that you resolve once by hand, then commit.",
      },
      examples: ["git merge feature", "two parents"],
      hue: 110,
    },
  ],
  steps: [
    {
      title: { ar: "1 · المشروع على main", en: "1 · The project on main" },
      body: {
        ar: "التزامان على main والنسخة مستقرة. حان وقت ميزة جديدة دون مخاطرة.",
        en: "Two commits on main and the version is stable. Time for a new feature without risk.",
      },
      nodeIndex: 1,
      payload: "main ●",
    },
    {
      title: { ar: "2 · فرع جديد يولد", en: "2 · A new branch is born" },
      body: {
        ar: "ينشئ git switch -c feature مؤشرًا جديدًا عند الالتزام نفسه، ونبدأ العمل عليه.",
        en: "git switch -c feature creates a new pointer at the same commit, and we start working on it.",
      },
      nodeIndex: 2,
      payload: "feature ↗",
    },
    {
      title: { ar: "3 · الميزة تتقدم", en: "3 · The feature advances" },
      body: {
        ar: "التزامان على feature بينما أضاف زميل إصلاحًا على main. التاريخان تباعدا بأمان.",
        en: "Two commits on feature while a teammate added a fix on main. The histories diverged safely.",
      },
      nodeIndex: 3,
      payload: "feature ●●",
    },
    {
      title: {
        ar: "4 · الدمج يجمع التاريخين",
        en: "4 · The merge reunites histories",
      },
      body: {
        ar: "نعود إلى main وندمج feature: التزام دمج بأبوين يحفظ قصة العمل كاملة.",
        en: "Back on main we merge feature: a two-parent merge commit preserves the whole story of the work.",
      },
      nodeIndex: 4,
      payload: "merge ✓",
    },
  ],
};

const gitStagingAreas: LessonInteractive = {
  title: {
    ar: "محاكاة مناطق Git الثلاث (Three Areas Simulation)",
    en: "Git's three areas simulation",
  },
  intro: {
    ar: "تتبّع تعديلًا واحدًا وهو يعبر مناطق Git: مجلد العمل، منطقة التجهيز، ثم المستودع — واكتشف لماذا يمنحك التجهيز التزامات نظيفة تحكي قصة واحدة.",
    en: "Follow one change as it crosses Git's areas: working directory, staging area, then repository — and see why staging gives you clean commits that tell one story.",
  },
  layout: "flow",
  nodes: [
    {
      id: "working",
      label: { ar: "مجلد العمل (Working Directory)", en: "Working Directory" },
      role: { ar: "ملفاتك كما تراها الآن", en: "Your files as they are now" },
      detail: {
        ar: "هنا تعدّل الملفات بحرية. يرى Git الفرق عن آخر التزام ويعرضه بـgit status وgit diff، لكن لا شيء حُفظ في التاريخ بعد.",
        en: "Here you edit files freely. Git sees the difference from the last commit and shows it with git status and git diff, but nothing is saved into history yet.",
      },
      examples: ["git status", "git diff"],
      hue: 265,
    },
    {
      id: "staging",
      label: { ar: "منطقة التجهيز (Staging Area)", en: "Staging Area" },
      role: { ar: "مسودة الالتزام القادم", en: "Draft of the next commit" },
      detail: {
        ar: "بـgit add تختار بدقة ما يدخل الالتزام القادم: ملفًا كاملًا أو حتى أجزاء منه بـgit add -p. هكذا تفصل إصلاحًا عن ميزة رغم أنهما في الملف نفسه.",
        en: "With git add you choose exactly what enters the next commit: a whole file or even parts of it with git add -p. That is how you separate a fix from a feature living in the same file.",
      },
      examples: ["git add app.py", "git add -p"],
      hue: 210,
    },
    {
      id: "repository",
      label: { ar: "المستودع المحلي (Repository)", en: "Local Repository" },
      role: {
        ar: "لقطة دائمة في التاريخ",
        en: "A permanent snapshot in history",
      },
      detail: {
        ar: "بـgit commit تُحفظ اللقطة المجهّزة كالتزام له بصمة (Hash) ورسالة وأب هو الالتزام السابق. من هنا يمكنك الرجوع لأي نقطة في التاريخ بثقة.",
        en: "git commit saves the staged snapshot as a commit with a hash, a message, and the previous commit as its parent. From here you can return to any point in history with confidence.",
      },
      examples: ["git commit -m 'fix login'"],
      hue: 165,
    },
    {
      id: "remote",
      label: { ar: "المستودع البعيد (Remote)", en: "Remote" },
      role: { ar: "المشاركة على GitHub", en: "Sharing on GitHub" },
      detail: {
        ar: "بـgit push تُرفع الالتزامات إلى GitHub فيراها الفريق وتُفتح طلبات السحب (Pull Requests). التزامك المحلي آمن حتى قبل الرفع — Git موزّع بالكامل.",
        en: "git push uploads commits to GitHub where the team sees them and pull requests open. Your local commits are safe even before pushing — Git is fully distributed.",
      },
      examples: ["git push origin main"],
      hue: 115,
    },
  ],
  steps: [
    {
      title: {
        ar: "1 · تعديل في مجلد العمل",
        en: "1 · Editing in the working directory",
      },
      body: {
        ar: "تصلح خطأ تسجيل الدخول وتضيف تجربة نصف منتهية في ملف آخر. git status يعرض الاثنين.",
        en: "You fix a login bug and add a half-finished experiment in another file. git status shows both.",
      },
      nodeIndex: 0,
      payload: "modified: 2 files",
    },
    {
      title: { ar: "2 · تجهيز الإصلاح فقط", en: "2 · Staging only the fix" },
      body: {
        ar: "بـgit add تختار ملف الإصلاح وحده، فتبقى التجربة خارج الالتزام القادم.",
        en: "git add selects only the fix file, keeping the experiment out of the next commit.",
      },
      nodeIndex: 1,
      payload: "git add login.py",
    },
    {
      title: {
        ar: "3 · التزام نظيف بقصة واحدة",
        en: "3 · A clean one-story commit",
      },
      body: {
        ar: "يُحفظ الالتزام برسالة واضحة وبصمة فريدة، والتجربة ما تزال حرة في مجلد العمل.",
        en: "The commit is saved with a clear message and unique hash, while the experiment stays free in the working directory.",
      },
      nodeIndex: 2,
      payload: "commit 9f3a2c ✓",
    },
    {
      title: { ar: "4 · الرفع والمشاركة", en: "4 · Pushing and sharing" },
      body: {
        ar: "بـgit push يصل الالتزام إلى GitHub، فيراجعه الفريق أو يُدمج مباشرة.",
        en: "git push sends the commit to GitHub for the team to review or merge directly.",
      },
      nodeIndex: 3,
      payload: "push → GitHub ✓",
    },
  ],
};

export const backendInteractives: Record<string, LessonInteractive> = {
  "nodejs/nodejs-http-server-routing": nodeHttpCycle,
  "nodejs/nodejs-architecture-event-loop": nodeEventLoop,
  "django/django-url-routing-views": djangoMvtCycle,
  "django/django-orm-queries-admin": djangoOrmQuery,
  "rest-openapi/rest-methods-status-codes": restMethodJourney,
  "rest-openapi/openapi-31-structure-documents": openApiContract,
  "laravel/laravel-routing-controllers": laravelLifecycle,
  "laravel/laravel-eloquent-relations-eager-loading": laravelEagerLoading,
  "sql/joins-inner-left": sqlJoin,
  "sql/group-by-aggregates-having": sqlExecutionOrder,
  "git-github/git-branching-merging": gitBranchMerge,
  "git-github/git-staging-commits": gitStagingAreas,
};
