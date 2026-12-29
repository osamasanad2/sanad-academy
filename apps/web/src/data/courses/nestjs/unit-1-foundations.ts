import type { CourseLesson } from "@/data/course-types";

export const nestjsUnit1Lessons: CourseLesson[] = [
  {
    slug: "why-nestjs-first-api",
    titleAr:
      "لماذا NestJS؟ من Express الحر إلى معمارية منظمة (Why NestJS) وأول API يعمل",
    titleEn:
      "Why NestJS? From free-form Express to structured architecture, and your first working API",
    summaryAr:
      "من الصفر: ما NestJS وعلاقته بـNode وExpress وTypeScript، ولماذا تختاره الفرق للأنظمة الكبيرة، وأول خادم يرد على طلب حقيقي بيدك.",
    summaryEn:
      "From zero: what NestJS is, how it relates to Node, Express, and TypeScript, why teams pick it for large systems, and your first server answering a real request.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/",
    prerequisitesAr: [
      "يفيدك: أساسيات TypeScript وNode.js؛ وكل مصطلح جديد يُشرح هنا عند أول ظهوره.",
      "موضع الكورس: تطوير الويب بعد Node.js وقبل المشاريع الخلفية الكبيرة.",
    ],
    prerequisitesEn: [
      "Helpful: TypeScript and Node.js basics; every new term is explained here at first use.",
      "Placement: web development, after Node.js and before large backend projects.",
    ],
    objectivesAr: [
      "شرح ما NestJS وعلاقته بـNode وExpress وTypeScript.",
      "تمييز متى يكفي Express ومتى يتفوق NestJS بمعايير عملية.",
      "تثبيت الأدوات والتحقق منها وإنشاء أول مشروع.",
      "قراءة دورة طلب HTTP داخل NestJS من المسار إلى الرد.",
      "تشغيل الخادم وطلب نقطة نهاية والتحقق من الرد حرفيًا.",
    ],
    objectivesEn: [
      "Explain what NestJS is and how it relates to Node, Express, and TypeScript.",
      "Distinguish when Express suffices and when NestJS wins, with practical criteria.",
      "Install and verify the tools and create your first project.",
      "Read an HTTP request's journey inside NestJS from route to response.",
      "Run the server, call an endpoint, and verify the response literally.",
    ],
    explanationAr: [
      "NestJS إطار عمل (Framework) لبناء تطبيقات خادم بـTypeScript فوق Node.js. Node هو بيئة التشغيل، وExpress مكتبة HTTP خفيفة تترك لك تنظيم المشروع، أما NestJS فيفرض بنية جاهزة: وحدات (Modules) ومتحكمات (Controllers) وخدمات (Services) وحقن تبعيات (Dependency Injection)، مستلهمًا Angular وSpring.",
      "تحت الغطاء يستخدم NestJS محوّل HTTP (Platform Adapter) افتراضيًا Express، ويمكن تبديله بـFastify لأداء أعلى. أي أنك لا تخسر نظام Express البيئي، بل تكسب طبقة تنظيم فوقه: مزخرفات (Decorators) مثل ‎@Controller‎ تعلن النية، والإطار يربط كل شيء وقت الإقلاع.",
      "القيمة تظهر مع نمو الفريق والمشروع: كل مطور يعرف أين يضع الكود، والاختبار أسهل لأن التبعيات تُحقن لا تُبنى يدويًا، والأخطاء البنيوية تظهر عند الإقلاع لا عند أول طلب. الثمن: منحنى تعلم ومفاهيم أكثر من Express العاري.",
      "في هذا الكورس نبني API إنتاجيًا متدرجًا: مهام ثم مستخدمون ومصادقة ثم منتجات وطلبات بقاعدة بيانات، حتى مشروع ختامي منشور ومراقب. كل درس يضيف طبقة واحدة فوق ما قبله.",
    ],
    explanationEn: [
      "NestJS is a framework for building server applications in TypeScript on Node.js. Node is the runtime, Express is a light HTTP library leaving project organization to you, while NestJS imposes ready structure: modules, controllers, services, and dependency injection, inspired by Angular and Spring.",
      "Under the hood NestJS uses an HTTP platform adapter, Express by default, swappable for Fastify for higher throughput. You keep the Express ecosystem and gain an organizing layer above it: decorators such as @Controller declare intent, and the framework wires everything at startup.",
      "The value appears as team and project grow: every developer knows where code goes, testing is easier because dependencies are injected not hand-built, and structural errors surface at startup, not on the first request. The cost: a learning curve and more concepts than bare Express.",
      "In this course we build a production API step by step: tasks, then users and auth, then products and orders with a database, up to a deployed, monitored capstone. Each lesson adds one layer on the previous.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "من الصفر بلا خلفية: الـAPI برنامج خادم يرد على طلبات HTTP. هذا أصغر متحكم NestJS ممكن: مسار واحد يرد بنص.",
            "شرح سطرًا سطرًا: (1) نستورد المزخرفين Controller وGet من مكتبة NestJS الأساسية. (2) ‎@Controller('hello')‎ يجعل كل مسارات هذا الصنف تبدأ بـ‎/hello‎. (3) ‎@Get()‎ يربط الدالة بطلب GET على ‎/hello‎ نفسه. (4) إرجاع نص يجعل NestJS يرسله جسمًا للرد بحالة 200 تلقائيًا.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "From zero: an API is a server program answering HTTP requests. This is the smallest possible NestJS controller: one route replying with text.",
            "Line by line: (1) Import the Controller and Get decorators from NestJS core. (2) @Controller('hello') prefixes every route in this class with /hello. (3) @Get() binds the method to GET /hello itself. (4) Returning a string makes NestJS send it as the body with status 200 automatically.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { Controller, Get } from '@nestjs/common';\n\n@Controller('hello')\nexport class HelloController {\n  @Get()\n  greet(): string {\n    return 'Hello from NestJS';\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "GET /hello  ->  200  Hello from NestJS",
        },
      },
      {
        title: {
          ar: "من الصفر: تجهيز الأدوات وأول نجاح (Setup & First Success)",
          en: "From zero: tooling setup and first success",
        },
        paragraphs: {
          ar: [
            "تحتاج Node.js إصدار LTS حديثًا ومحرر VS Code وطرفية. تحقق بـ‎node --version‎ و‎npm --version‎، ثم ثبّت أداة NestJS CLI عالميًا أو استخدم npx دون تثبيت. أنشئ المشروع وشغّله وافتح ‎http://localhost:3000‎ لترى Hello World قبل أي نظرية إضافية.",
            "المنفذ 3000 افتراضي في قالب البداية. إن كان مشغولًا غيّره في main.ts، وستتعلم الإعدادات بالبيئات في درس لاحق بدل تعديل الشيفرة لكل بيئة.",
          ],
          en: [
            "You need a recent Node.js LTS, VS Code, and a terminal. Verify with node --version and npm --version, then install the NestJS CLI globally or use npx without installing. Create the project, run it, and open http://localhost:3000 to see Hello World before any more theory.",
            "Port 3000 is the starter default. If busy, change it in main.ts; later you will learn environment configuration instead of editing code per environment.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "node --version\nnpm i -g @nestjs/cli\nnest new sanad-api\ncd sanad-api && npm run start:dev\ncurl http://localhost:3000",
          explanation: {
            ar: "إنشاء وتشغيل بوضع التطوير مع إعادة تحميل، ثم طلب حقيقي بـcurl.",
            en: "Create, run in dev watch mode, then a real curl request.",
          },
          expectedOutput: "Hello World!",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ سجل الإقلاع",
            en: "Tip: read the startup log",
          },
          body: {
            ar: "سجل NestJS عند الإقلاع يطبع كل مسار مسجل؛ أول مكان تتحقق منه حين يرد 404.",
            en: "NestJS startup logs print every mapped route; the first place to check when you get a 404.",
          },
        },
      },
      {
        title: {
          ar: "قرار: Express أم NestJS أم Fastify العاري؟ (Choosing the Stack)",
          en: "Decision: Express, NestJS, or bare Fastify?",
        },
        paragraphs: {
          ar: [
            "لا توجد أداة أفضل مطلقًا؛ القرار بحجم الفريق وعمر المشروع وصرامة البنية المطلوبة. الجدول يلخص المعايير التي ستدافع بها عن اختيارك في مقابلة أو مراجعة معمارية.",
          ],
          en: [
            "No tool is absolutely best; the decision turns on team size, project lifetime, and required structural strictness. The table sums up criteria you can defend in an interview or architecture review.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: اختيار إطار الخادم",
            en: "Decision table: choosing the server framework",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج أولي سريع لفرد واحد",
                "Express",
                "حرية كاملة بلا مفاهيم إضافية",
              ],
              cellsEn: [
                "Fast solo prototype",
                "Express",
                "Full freedom, no extra concepts",
              ],
            },
            {
              cellsAr: [
                "فريق ونظام يعيش سنوات",
                "NestJS",
                "بنية موحدة وحقن تبعيات واختبار أسهل",
              ],
              cellsEn: [
                "Team, system living for years",
                "NestJS",
                "Uniform structure, DI, easier testing",
              ],
            },
            {
              cellsAr: [
                "أقصى إنتاجية HTTP خام",
                "NestJS + Fastify",
                "بنية NestJS بسرعة محول Fastify",
              ],
              cellsEn: [
                "Maximum raw HTTP throughput",
                "NestJS + Fastify",
                "NestJS structure with Fastify adapter speed",
              ],
            },
            {
              cellsAr: [
                "خلفية Python أو PHP أصلًا",
                "Django أو Laravel",
                "لا تبدّل اللغة بلا سبب منتج",
              ],
              cellsEn: [
                "Already a Python or PHP backend",
                "Django or Laravel",
                "Do not switch language without a product reason",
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
          ar: "ظن أن NestJS بديل عن Node",
          en: "Thinking NestJS replaces Node",
        },
        body: {
          ar: "NestJS يعمل فوق Node ويستخدم مكتباته؛ ضعف أساس Node يظهر عند أول مشكلة أداء أو تدفقات.",
          en: "NestJS runs on Node and uses its libraries; weak Node foundations surface at the first performance or streams issue.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بدء مشروع ضخم بلا فهم المزخرفات",
          en: "Starting a huge project without decorators",
        },
        body: {
          ar: "المزخرف بيانات وصفية يقرؤها الإطار؛ إن لم تفهمها صار كل خطأ غامضًا. ابدأ صغيرًا كما هنا.",
          en: "A decorator is metadata the framework reads; without understanding it every error is mysterious. Start small, as here.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مقارنة الأداء بلا قياس",
          en: "Comparing performance without measuring",
        },
        body: {
          ar: "فرق Express وFastify لا يهم إن كان عنق الزجاجة استعلام قاعدة بيانات؛ قِس أولًا.",
          en: "Express vs Fastify hardly matters if the bottleneck is a database query; measure first.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: مسار صحة", en: "Exercise: health route" },
        prompt: {
          ar: "أضف مسار GET /hello/health يرد بكائن JSON فيه status وuptime.",
          en: "Add GET /hello/health returning a JSON object with status and uptime.",
        },
        requirements: {
          ar: ["الرد JSON لا نص", "تحقق بـcurl واعرض النتيجة"],
          en: [
            "JSON response, not text",
            "Verify with curl and show the result",
          ],
        },
        hint: {
          ar: "إرجاع كائن في NestJS يتحول JSON تلقائيًا.",
          en: "Returning an object becomes JSON automatically.",
        },
        solution: {
          language: "typescript",
          code: "@Get('health')\nhealth() {\n  return { status: 'ok', uptime: process.uptime() };\n}",
          explanation: {
            ar: "مسار فرعي وكائن يتحول JSON وحالة 200.",
            en: "Sub-route and object serialized to JSON with 200.",
          },
        },
      },
      {
        title: { ar: "تمرين: قرار موثق", en: "Exercise: documented decision" },
        prompt: {
          ar: "اكتب فقرة قرار لاختيار NestJS أو Express لمشروع فريق من خمسة مطورين لثلاث سنوات، بثلاثة معايير.",
          en: "Write a decision paragraph choosing NestJS or Express for a five-developer, three-year project, with three criteria.",
        },
        requirements: {
          ar: ["معايير: فريق وعمر واختبار", "اذكر ثمن الاختيار لا مزاياه فقط"],
          en: [
            "Criteria: team, lifetime, testing",
            "State the cost, not only benefits",
          ],
        },
        hint: {
          ar: "استخدم جدول القرار في الدرس.",
          en: "Use the lesson decision table.",
        },
        solution: {
          language: "typescript",
          code: "// Decision: NestJS. Team of five needs one structure;\n// three-year lifetime rewards DI and testability;\n// cost: decorator/DI learning curve in week one.",
          explanation: {
            ar: "قرار بمعايير وثمن صريح، لا انطباع.",
            en: "A decision with criteria and explicit cost, not a vibe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "NestJS طبقة بنية فوق Node بمحول Express أو Fastify.",
      "المزخرفات تعلن النية والإطار يربط عند الإقلاع.",
      "قيمته تكبر مع الفريق وعمر المشروع.",
      "أول نجاح: خادم يرد Hello World ومسارك الخاص.",
      "سجل الإقلاع خريطة مساراتك الأولى عند 404.",
    ],
    takeawaysEn: [
      "NestJS is a structure layer over Node with Express or Fastify adapter.",
      "Decorators declare intent; the framework wires at startup.",
      "Its value grows with team and project lifetime.",
      "First success: a server answering Hello World and your own route.",
      "The startup log is your first route map on a 404.",
    ],
    glossary: [
      {
        term: "Framework",
        definition: {
          ar: "إطار عمل: بنية وقواعد جاهزة تبني داخلها.",
          en: "Ready structure and rules you build within.",
        },
      },
      {
        term: "Decorator",
        definition: {
          ar: "مزخرف: وسم بيانات وصفية فوق صنف أو دالة.",
          en: "Metadata tag above a class or method.",
        },
      },
      {
        term: "Controller",
        definition: {
          ar: "متحكم: يستقبل طلبات HTTP ويرد.",
          en: "Receives HTTP requests and responds.",
        },
      },
      {
        term: "Platform adapter",
        definition: {
          ar: "محوّل منصة: طبقة HTTP تحت NestJS.",
          en: "HTTP layer under NestJS.",
        },
      },
      {
        term: "Endpoint",
        definition: {
          ar: "نقطة نهاية: مسار وفعل HTTP محدد.",
          en: "A specific route plus HTTP verb.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import { Controller, Get } from '@nestjs/common';\n\n@Controller('hello')\nexport class HelloController {\n  @Get()\n  greet(): string {\n    return 'Hello from NestJS';\n  }\n}",
    quiz: [
      {
        questionAr:
          "فريق سيبني نظامًا لسنوات ويحتاج بنية موحدة واختبارًا سهلًا. الأنسب؟",
        questionEn:
          "A team building a multi-year system needs uniform structure and easy testing. Best fit?",
        optionsAr: [
          "NestJS فوق Node",
          "Express بلا أي تنظيم",
          "ملف خادم واحد عملاق",
          "نسخ بنية مشروع آخر عشوائيًا",
        ],
        optionsEn: [
          "NestJS on Node",
          "Express with no organization",
          "One giant server file",
          "Randomly copying another project's structure",
        ],
        answer: 0,
        explanationAr:
          "البنية الموحدة وحقن التبعيات قيمة NestJS الأساسية للفرق.",
        explanationEn: "Uniform structure and DI are NestJS's core team value.",
      },
      {
        questionAr: "طلب GET /hello رد 404 رغم وجود المتحكم. أول فحص؟",
        questionEn:
          "GET /hello returns 404 despite the controller existing. First check?",
        optionsAr: [
          "إعادة تثبيت Node",
          "سجل الإقلاع: هل المسار مسجل؟",
          "تغيير المنفذ عشوائيًا",
          "حذف node_modules فورًا",
        ],
        optionsEn: [
          "Reinstall Node",
          "Startup log: is the route mapped?",
          "Randomly change the port",
          "Delete node_modules immediately",
        ],
        answer: 1,
        explanationAr:
          "سجل الإقلاع يطبع المسارات المسجلة؛ غياب المسار يعني متحكمًا غير مسجل في وحدة.",
        explanationEn:
          "Startup log prints mapped routes; a missing route means the controller is not registered in a module.",
      },
      {
        questionAr: "علاقة NestJS بـExpress بدقة؟",
        questionEn: "NestJS's exact relation to Express?",
        optionsAr: [
          "بديل كامل عن Node",
          "مكتبة واجهة أمامية",
          "محول HTTP افتراضي تحته، قابل للتبديل بـFastify",
          "قاعدة بيانات",
        ],
        optionsEn: [
          "A full Node replacement",
          "A frontend library",
          "Default HTTP adapter beneath it, swappable for Fastify",
          "A database",
        ],
        answer: 2,
        explanationAr: "NestJS طبقة فوق محول HTTP؛ الافتراضي Express.",
        explanationEn: "NestJS sits above an HTTP adapter; default is Express.",
      },
      {
        questionAr: "متى يكون Express العاري اختيارًا أصح؟",
        questionEn: "When is bare Express the righter choice?",
        optionsAr: [
          "نظام مصرفي لفريق كبير",
          "منصة بلا أي اختبار",
          "دائمًا، بلا استثناء",
          "نموذج أولي فردي سريع قصير العمر",
        ],
        optionsEn: [
          "Banking system for a large team",
          "Platform with no tests at all",
          "Always, without exception",
          "Fast, short-lived solo prototype",
        ],
        answer: 3,
        explanationAr: "الحرية والبساطة تتفوقان حين لا حاجة لبنية فريق.",
        explanationEn:
          "Freedom and simplicity win when team structure is unneeded.",
      },
    ],
  },
  {
    slug: "cli-project-structure-bootstrap",
    titleAr:
      "أداة CLI وبنية المشروع والإقلاع (CLI, Project Structure & Bootstrap): main.ts وAppModule",
    titleEn: "CLI, project structure, and bootstrap: main.ts and AppModule",
    summaryAr:
      "توليد الموارد بـnest generate، قراءة بنية المشروع ملفًا ملفًا، وما يحدث في main.ts من إنشاء التطبيق إلى الاستماع على منفذ.",
    summaryEn:
      "Generate resources with nest generate, read the project structure file by file, and what happens in main.ts from app creation to listening.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/cli/overview",
    prerequisitesAr: ["الدرس السابق: أول خادم ومسار."],
    prerequisitesEn: ["Previous lesson: first server and route."],
    objectivesAr: [
      "استخدام CLI لتوليد وحدة ومتحكم وخدمة ومورد كامل.",
      "شرح دور كل ملف في بنية المشروع الافتراضية.",
      "قراءة main.ts سطرًا سطرًا: إنشاء وإعداد واستماع.",
      "تشغيل أوضاع التطوير والبناء والإنتاج والفرق بينها.",
      "إضافة بادئة عالمية وإصدار API من نقطة الإقلاع.",
    ],
    objectivesEn: [
      "Use the CLI to generate a module, controller, service, and full resource.",
      "Explain each file's role in the default project structure.",
      "Read main.ts line by line: create, configure, listen.",
      "Run dev, build, and production modes and tell them apart.",
      "Add a global prefix and API versioning from bootstrap.",
    ],
    explanationAr: [
      "أداة CLI تولّد شيفرة نمطية متسقة وتسجلها في الوحدات تلقائيًا، فتقل أخطاء النسيان. الأمر nest generate resource tasks ينشئ وحدة ومتحكمًا وخدمة وDTOs واختبارات، ويسألك عن نوع النقل. التوليد بداية لا نهاية: تراجع ما وُلّد وتعدّله.",
      "بنية المشروع: src للشيفرة، main.ts نقطة الإقلاع، app.module.ts جذر الوحدات، وكل ميزة في مجلدها. ملفات الإعداد: tsconfig لصرامة TypeScript، nest-cli.json لسلوك البناء، package.json للسكربتات. test للاختبارات الشاملة e2e.",
      "الإقلاع (Bootstrap) دالة async تنشئ التطبيق من AppModule، تطبق إعدادات عالمية (بادئة، تحقق، CORS)، ثم تستمع على منفذ. كل ما هو عالمي يوضع هنا أو في وحدة إعداد، لا متناثرًا في المتحكمات.",
    ],
    explanationEn: [
      "The CLI generates consistent boilerplate and registers it in modules automatically, reducing forgetfulness errors. nest generate resource tasks creates module, controller, service, DTOs, and tests, asking about transport type. Generation is a start, not an end: review and edit what was generated.",
      "Project structure: src for code, main.ts the bootstrap entry, app.module.ts the module root, each feature in its folder. Config: tsconfig for TypeScript strictness, nest-cli.json for build behavior, package.json for scripts. test holds e2e tests.",
      "Bootstrap is an async function creating the app from AppModule, applying global settings (prefix, validation, CORS), then listening on a port. Everything global lives here or in a config module, not scattered across controllers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أسهل إقلاع ممكن: ثلاثة أسطر تصنع خادمًا كاملًا.",
            "شرح سطرًا سطرًا: (1) NestFactory مصنع يبني التطبيق من وحدة جذرية. (2) AppModule يعلن كل الوحدات والمتحكمات والخدمات. (3) create يبني شجرة التبعيات ويتحقق منها عند الإقلاع. (4) listen يفتح المنفذ 3000 لاستقبال الطلبات.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "The simplest possible bootstrap: three lines make a full server.",
            "Line by line: (1) NestFactory builds the app from a root module. (2) AppModule declares all modules, controllers, services. (3) create builds and validates the dependency tree at startup. (4) listen opens port 3000 for requests.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { NestFactory } from '@nestjs/core';\nimport { AppModule } from './app.module';\n\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "[Nest] Nest application successfully started",
        },
      },
      {
        title: {
          ar: "توليد مورد كامل بـCLI (Generating a Resource)",
          en: "Generating a full resource with the CLI",
        },
        paragraphs: {
          ar: [
            "ولّد مورد tasks بنوع REST وCRUD، ثم اقرأ الملفات المولدة قبل تعديلها: المتحكم فيه المسارات الخمسة، والخدمة فيها دوال فارغة ترجع نصوصًا، والوحدة تجمعهما. فهم المولّد يمنع سحرًا غامضًا لاحقًا.",
          ],
          en: [
            "Generate a tasks resource as REST CRUD, then read the generated files before editing: the controller has five routes, the service has stub methods returning strings, the module joins them. Understanding generated code prevents later mystery magic.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "nest generate resource tasks\n# ? What transport layer do you use? REST API\n# ? Would you like to generate CRUD entry points? Yes",
          explanation: {
            ar: "توليد وتسجيل تلقائي في AppModule.",
            en: "Generation plus automatic registration in AppModule.",
          },
          expectedOutput:
            "CREATE src/tasks/tasks.controller.ts\nCREATE src/tasks/tasks.service.ts\nCREATE src/tasks/tasks.module.ts\nUPDATE src/app.module.ts",
        },
      },
      {
        title: {
          ar: "بادئة عالمية وإصدارات (Global Prefix & Versioning)",
          en: "Global prefix and versioning",
        },
        paragraphs: {
          ar: [
            "واجهات الإنتاج تعيش تحت ‎/api/v1‎ غالبًا لتسمح بإصدار ثانٍ دون كسر العملاء. setGlobalPrefix وenableVersioning في الإقلاع، والمزخرف ‎@Version('1')‎ أو إصدار افتراضي. قرّر مبكرًا؛ تغيير المسارات بعد إطلاق العملاء كسرٌ لعقد.",
          ],
          en: [
            "Production APIs usually live under /api/v1 so a second version can ship without breaking clients. setGlobalPrefix and enableVersioning in bootstrap, with @Version('1') or a default version. Decide early; changing paths after clients launch breaks a contract.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const app = await NestFactory.create(AppModule);\napp.setGlobalPrefix('api');\napp.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });\nawait app.listen(process.env.PORT ?? 3000);",
          explanation: {
            ar: "بادئة وإصدار URI ومنفذ من البيئة.",
            en: "Prefix, URI versioning, port from environment.",
          },
          expectedOutput: "GET /api/v1/tasks  ->  200 []",
        },
        table: {
          title: {
            ar: "جدول قرار: أين يذهب الإعداد العالمي؟",
            en: "Decision table: where does global setup go?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["بادئة وتحقق وCORS", "main.ts", "يُطبق مرة عند الإقلاع"],
              cellsEn: [
                "Prefix, validation, CORS",
                "main.ts",
                "Applied once at bootstrap",
              ],
            },
            {
              cellsAr: [
                "قيم بيئة وسر",
                "وحدة إعداد ConfigModule",
                "قابلة للاختبار والتحقق",
              ],
              cellsEn: [
                "Environment values and secrets",
                "ConfigModule",
                "Testable and validated",
              ],
            },
            {
              cellsAr: [
                "منطق ميزة واحدة",
                "وحدة الميزة",
                "حدود واضحة بين الميزات",
              ],
              cellsEn: [
                "One feature's logic",
                "Feature module",
                "Clear feature boundaries",
              ],
            },
            {
              cellsAr: [
                "مسار واحد خاص",
                "المزخرف على الدالة",
                "الأضيق نطاقًا أولًا",
              ],
              cellsEn: [
                "One special route",
                "Decorator on the method",
                "Narrowest scope first",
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
          ar: "تعديل ملفات مولدة دون قراءتها",
          en: "Editing generated files unread",
        },
        body: {
          ar: "المولّد يضع هيكلًا لا منطقًا؛ دوال الخدمة ترجع نصوصًا وهمية حتى تكتبها.",
          en: "The generator makes skeleton, not logic; service methods return placeholder strings until you write them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان تسجيل وحدة جديدة",
          en: "Forgetting to register a new module",
        },
        body: {
          ar: "وحدة غير مستوردة في AppModule لا مسارات لها؛ CLI يسجل، واليدوي ينسى.",
          en: "A module not imported in AppModule has no routes; the CLI registers, manual work forgets.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "منفذ ثابت في الشيفرة للإنتاج",
          en: "Hardcoded port for production",
        },
        body: {
          ar: "منصات النشر تعطيك PORT في البيئة؛ تجاهله يعني فشل إقلاع صامتًا.",
          en: "Hosting platforms give you PORT in the environment; ignoring it means silent startup failure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توليد مورد users",
          en: "Exercise: generate users resource",
        },
        prompt: {
          ar: "ولّد مورد users واعرض شجرة ملفاته ومساراته من سجل الإقلاع.",
          en: "Generate a users resource and show its file tree and routes from the startup log.",
        },
        requirements: {
          ar: ["REST مع CRUD", "لقطة أو نص المسارات"],
          en: ["REST with CRUD", "Screenshot or text of routes"],
        },
        hint: {
          ar: "nest generate resource users",
          en: "nest generate resource users",
        },
        solution: {
          language: "bash",
          code: "nest generate resource users\nnpm run start:dev\n# Routes: /users GET POST, /users/:id GET PATCH DELETE",
          explanation: {
            ar: "مورد كامل مسجل تلقائيًا.",
            en: "Full resource auto-registered.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بادئة وإصدار",
          en: "Exercise: prefix and version",
        },
        prompt: {
          ar: "فعّل ‎/api/v1‎ وتحقق أن ‎/tasks‎ القديم صار 404 والجديد يعمل.",
          en: "Enable /api/v1 and verify old /tasks is 404 and the new path works.",
        },
        requirements: {
          ar: ["setGlobalPrefix وenableVersioning", "تحقق curl للمسارين"],
          en: ["setGlobalPrefix and enableVersioning", "curl both paths"],
        },
        hint: {
          ar: "defaultVersion يغني عن مزخرف لكل متحكم.",
          en: "defaultVersion avoids decorating every controller.",
        },
        solution: {
          language: "typescript",
          code: "app.setGlobalPrefix('api');\napp.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });",
          explanation: {
            ar: "عقد مسارات مرقّم من اليوم الأول.",
            en: "Versioned path contract from day one.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CLI يولّد ويسجل؛ راجع ما ولّد دائمًا.",
      "main.ts إقلاع وإعداد عالمي فقط.",
      "AppModule جذر شجرة الوحدات.",
      "البادئة والإصدار قرار عقد مبكر.",
      "المنفذ من البيئة لا من الشيفرة.",
    ],
    takeawaysEn: [
      "CLI generates and registers; always review its output.",
      "main.ts is bootstrap and global setup only.",
      "AppModule is the module tree root.",
      "Prefix and versioning are early contract decisions.",
      "Port from environment, not code.",
    ],
    glossary: [
      {
        term: "Bootstrap",
        definition: {
          ar: "إقلاع: إنشاء التطبيق وتشغيله.",
          en: "Creating and starting the application.",
        },
      },
      {
        term: "CLI",
        definition: {
          ar: "أداة سطر أوامر تولّد وتدير المشروع.",
          en: "Command-line tool generating and managing the project.",
        },
      },
      {
        term: "Resource",
        definition: {
          ar: "مورد: كيان له مسارات CRUD.",
          en: "An entity with CRUD routes.",
        },
      },
      {
        term: "Global prefix",
        definition: {
          ar: "بادئة عالمية تسبق كل المسارات.",
          en: "Prefix before all routes.",
        },
      },
      {
        term: "Versioning",
        definition: {
          ar: "ترقيم إصدارات API لحماية العملاء.",
          en: "API versioning to protect clients.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import { NestFactory } from '@nestjs/core';\nimport { AppModule } from './app.module';\n\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  await app.listen(3000);\n}\nbootstrap();",
    quiz: [
      {
        questionAr: "وحدة جديدة لا تظهر مساراتها. السبب الأرجح؟",
        questionEn: "A new module's routes do not appear. Most likely cause?",
        optionsAr: [
          "المنفذ مشغول",
          "غير مستوردة في AppModule",
          "TypeScript صارم",
          "CORS مغلق",
        ],
        optionsEn: [
          "Port busy",
          "Not imported in AppModule",
          "TypeScript is strict",
          "CORS closed",
        ],
        answer: 1,
        explanationAr: "الوحدات غير المستوردة غير موجودة وقت التشغيل.",
        explanationEn: "Unimported modules do not exist at runtime.",
      },
      {
        questionAr: "أين تضع ValidationPipe عالميًا؟",
        questionEn: "Where does a global ValidationPipe go?",
        optionsAr: [
          "في كل متحكم يدويًا",
          "في قاعدة البيانات",
          "في main.ts عند الإقلاع",
          "في ملف الاختبار فقط",
        ],
        optionsEn: [
          "Manually in every controller",
          "In the database",
          "In main.ts at bootstrap",
          "Only in test files",
        ],
        answer: 2,
        explanationAr: "الإعداد العالمي مرة واحدة في الإقلاع.",
        explanationEn: "Global setup once at bootstrap.",
      },
      {
        questionAr: "فائدة nest generate resource؟",
        questionEn: "Benefit of nest generate resource?",
        optionsAr: [
          "منطق عمل جاهز كامل",
          "نشر تلقائي",
          "قاعدة بيانات جاهزة",
          "هيكل متسق مسجل تلقائيًا تراجعه وتعدّله",
        ],
        optionsEn: [
          "Complete ready business logic",
          "Automatic deployment",
          "Ready database",
          "Consistent auto-registered skeleton you review and edit",
        ],
        answer: 3,
        explanationAr: "يولّد هيكلًا لا منطقًا.",
        explanationEn: "It generates skeleton, not logic.",
      },
      {
        questionAr:
          "منصة نشر أعطتك PORT=8080 وخادمك يستمع 3000 ثابتًا. النتيجة؟",
        questionEn:
          "Platform gives PORT=8080, your server listens on fixed 3000. Result?",
        optionsAr: [
          "فحص الصحة يفشل والتطبيق يبدو ميتًا",
          "يعمل طبيعيًا",
          "يتحول تلقائيًا",
          "يبطأ فقط",
        ],
        optionsEn: [
          "Health check fails, app looks dead",
          "Works normally",
          "Auto-switches",
          "Only slows down",
        ],
        answer: 0,
        explanationAr: "المنصة تطرق منفذها المعلن لا منفذك.",
        explanationEn: "The platform knocks on its announced port, not yours.",
      },
    ],
  },
  {
    slug: "modules-feature-boundaries",
    titleAr:
      "الوحدات وحدود الميزات (Modules & Feature Boundaries): imports وexports وShared وGlobal",
    titleEn:
      "Modules and feature boundaries: imports, exports, shared, and global",
    summaryAr:
      "الوحدة حدود ميزة: ما تعلنه وما تستورده وما تصدّره، ومتى تكون مشتركة أو عالمية، وكيف تمنع الاعتماديات الدائرية.",
    summaryEn:
      "A module is a feature boundary: what it declares, imports, and exports, when shared or global, and how to prevent circular dependencies.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/modules",
    prerequisitesAr: ["الدرس السابق: بنية المشروع والإقلاع."],
    prerequisitesEn: ["Previous lesson: structure and bootstrap."],
    objectivesAr: [
      "شرح imports وcontrollers وproviders وexports في @Module.",
      "تصميم حدود ميزة: ما يبقى خاصًا وما يُصدَّر.",
      "استخدام وحدة مشتركة Shared دون تحويلها لمكب عام.",
      "معرفة ثمن @Global ومتى يبرر.",
      "تشخيص اعتماد دائري وإصلاحه بإعادة تصميم لا بحيلة.",
    ],
    objectivesEn: [
      "Explain imports, controllers, providers, exports in @Module.",
      "Design feature boundaries: what stays private, what is exported.",
      "Use a shared module without turning it into a dumping ground.",
      "Know the cost of @Global and when it is justified.",
      "Diagnose a circular dependency and fix it by redesign, not tricks.",
    ],
    explanationAr: [
      "الوحدة (Module) صنف بمزخرف ‎@Module‎ يجمع ميزة: متحكماتها وخدماتها، وما تستورده من وحدات أخرى، وما تصدّره منها للخارج. الافتراضي خاص: خدمة غير مصدّرة لا يراها أحد خارج الوحدة، وهذا إخفاء معلومات مقصود.",
      "التصدير عقد عام للوحدة؛ كل مصدَّر التزام صيانة. الوحدة المشتركة SharedModule تصدّر أدوات عامة (بريد، تخزين) تستوردها الميزات. أما ‎@Global‎ فيجعل الوحدة متاحة بلا استيراد، مريح لكنه يخفي الاعتماديات؛ يبرر للإعداد وقاعدة البيانات فقط غالبًا.",
      "الاعتماد الدائري (Circular Dependency) وحدتان تستورد كل منهما الأخرى، علامة حدود مرسومة خطأ: انقل الجزء المشترك لوحدة ثالثة أو اعكس اتجاه الاعتماد بحدث. forwardRef حيلة أخيرة لا تصميم.",
    ],
    explanationEn: [
      "A module is a class with @Module grouping a feature: its controllers and services, what it imports from other modules, and what it exports outward. Default is private: an unexported service is invisible outside, deliberate information hiding.",
      "Exports are a module's public contract; each export is a maintenance commitment. A SharedModule exports general tools (mail, storage) features import. @Global makes a module available without import—convenient but hides dependencies; justified mostly for config and database.",
      "A circular dependency—two modules importing each other—signals wrongly drawn boundaries: move the shared part to a third module or invert direction with an event. forwardRef is a last resort, not a design.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أصغر وحدة ميزة: متحكم وخدمة داخل حدود واحدة.",
            "شرح سطرًا سطرًا: (1) نستورد مزخرف Module وأجزاء الميزة. (2) controllers تعلن مستقبلي HTTP في الميزة. (3) providers تعلن الخدمات القابلة للحقن. (4) لا exports يعني كل شيء خاص بالوحدة.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "The smallest feature module: controller and service inside one boundary.",
            "Line by line: (1) Import the Module decorator and feature parts. (2) controllers declare the feature's HTTP receivers. (3) providers declare injectable services. (4) No exports means everything is module-private.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { Module } from '@nestjs/common';\nimport { TasksController } from './tasks.controller';\nimport { TasksService } from './tasks.service';\n\n@Module({\n  controllers: [TasksController],\n  providers: [TasksService],\n})\nexport class TasksModule {}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "[Nest] TasksModule dependencies initialized",
        },
      },
      {
        title: {
          ar: "تصدير خدمة لوحدة أخرى (Exporting a Service)",
          en: "Exporting a service to another module",
        },
        paragraphs: {
          ar: [
            "حين تحتاج Orders خدمة Tasks، تصدّر TasksModule خدمتها وتستوردها OrdersModule. لاحظ أن المستورِد يستورد الوحدة لا الخدمة مباشرة؛ العقد على مستوى الوحدة.",
          ],
          en: [
            "When Orders needs TasksService, TasksModule exports it and OrdersModule imports the module. Note the importer imports the module, not the service directly; the contract is module-level.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Module({\n  controllers: [TasksController],\n  providers: [TasksService],\n  exports: [TasksService],\n})\nexport class TasksModule {}\n\n@Module({ imports: [TasksModule], providers: [OrdersService] })\nexport class OrdersModule {}",
          explanation: {
            ar: "تصدير صريح ثم استيراد وحدة.",
            en: "Explicit export, then module import.",
          },
          expectedOutput: "OrdersService can now inject TasksService",
        },
        table: {
          title: {
            ar: "جدول قرار: خاص أم مصدَّر أم عالمي؟",
            en: "Decision table: private, exported, or global?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة ميزة داخلية",
                "خاصة بلا exports",
                "إخفاء يقلل الاقتران",
              ],
              cellsEn: [
                "Internal feature service",
                "Private, no exports",
                "Hiding reduces coupling",
              ],
            },
            {
              cellsAr: [
                "خدمة تحتاجها ميزة أخرى",
                "exports + imports",
                "عقد صريح مرئي",
              ],
              cellsEn: [
                "Service another feature needs",
                "exports + imports",
                "Explicit visible contract",
              ],
            },
            {
              cellsAr: [
                "إعداد وقاعدة بيانات",
                "@Global بحذر",
                "يستخدمها الجميع فعلًا",
              ],
              cellsEn: [
                "Config and database",
                "@Global, carefully",
                "Truly used by everyone",
              ],
            },
            {
              cellsAr: [
                "أدوات بريد وتخزين",
                "SharedModule مصدّرة",
                "مشتركة بلا إخفاء اعتماد",
              ],
              cellsEn: [
                "Mail and storage tools",
                "Exporting SharedModule",
                "Shared without hiding dependencies",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وحدات ديناميكية بإعداد (Dynamic Modules with Options)",
          en: "Dynamic modules with options",
        },
        paragraphs: {
          ar: [
            "وحدة ديناميكية تستلم إعدادًا عند الاستيراد عبر forRoot أو register، مثل وحدة تخزين بمجلد أو دلو مختلف لكل بيئة. النمط نفسه الذي تستخدمه ConfigModule وTypeOrmModule، وتحتاجه حين مكتبتك الداخلية تخدم تطبيقات عدة.",
            "أعد DynamicModule فيه module وproviders وexports، واجعل الإعداد مزود قيمة برمز يقرؤه المصنع. لا متغيرات عالمية للإعداد؛ كل استيراد بإعداده الصريح.",
          ],
          en: [
            "A dynamic module receives options at import via forRoot or register, like a storage module with a different folder or bucket per environment. The same pattern ConfigModule and TypeOrmModule use, needed when your internal library serves several apps.",
            "Return a DynamicModule with module, providers, and exports, making options a token value provider a factory reads. No global variables for options; each import carries explicit config.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "static register(options: StorageOptions): DynamicModule {\n  return {\n    module: StorageModule,\n    providers: [\n      { provide: 'STORAGE_OPTIONS', useValue: options },\n      StorageService,\n    ],\n    exports: [StorageService],\n  };\n}",
          explanation: {
            ar: "إعداد صريح عند الاستيراد بلا حالة عالمية.",
            en: "Explicit options at import, no global state.",
          },
          expectedOutput:
            "StorageModule.register({ bucket: 'avatars' }) -> configured module",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تصدير كل شيء احتياطًا",
          en: "Exporting everything just in case",
        },
        body: {
          ar: "كل مصدَّر عقد لا تستطيع تغييره بحرية؛ صدّر عند حاجة حقيقية فقط.",
          en: "Every export is a contract you cannot freely change; export only on real need.",
        },
      },
      {
        kind: "warning",
        title: { ar: "@Global لكل وحدة", en: "@Global on every module" },
        body: {
          ar: "تختفي خريطة الاعتماديات ويصعب تتبع من يستخدم ماذا عند الحوادث.",
          en: "The dependency map disappears and tracing usage during incidents gets hard.",
        },
      },
      {
        kind: "warning",
        title: { ar: "forwardRef كحل أول", en: "forwardRef as first fix" },
        body: {
          ar: "يخفي حدودًا خاطئة ستعود ألمًا أكبر؛ أعد رسم الحدود أولًا.",
          en: "It hides wrong boundaries that return as bigger pain; redraw boundaries first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وحدة مشتركة للبريد",
          en: "Exercise: shared mail module",
        },
        prompt: {
          ar: "أنشئ SharedModule تصدّر MailService واستوردها في TasksModule واحقنها.",
          en: "Create a SharedModule exporting MailService, import it in TasksModule, and inject it.",
        },
        requirements: {
          ar: ["تصدير صريح", "حقن في خدمة المهام"],
          en: ["Explicit export", "Inject into tasks service"],
        },
        hint: {
          ar: "المستورِد يستورد الوحدة لا الخدمة.",
          en: "Importer imports the module, not the service.",
        },
        solution: {
          language: "typescript",
          code: "@Module({ providers: [MailService], exports: [MailService] })\nexport class SharedModule {}",
          explanation: {
            ar: "مشتركة بعقد صريح لا عالمية.",
            en: "Shared with explicit contract, not global.",
          },
        },
      },
      {
        title: { ar: "تمرين: كسر دائرة", en: "Exercise: break a cycle" },
        prompt: {
          ar: "Users وOrders تستورد كل منهما الأخرى. اقترح إعادة تصميم بلا forwardRef.",
          en: "Users and Orders import each other. Propose a redesign without forwardRef.",
        },
        requirements: {
          ar: ["جزء مشترك أو حدث", "رسم اتجاه اعتماد واحد"],
          en: ["Shared part or event", "Draw one dependency direction"],
        },
        hint: {
          ar: "ما الذي يحتاجه كل طرف فعلًا من الآخر؟",
          en: "What does each side truly need from the other?",
        },
        solution: {
          language: "typescript",
          code: "// Extract UserLookupService into IdentityModule;\n// Orders imports Identity; Users emits UserCreated event.",
          explanation: {
            ar: "حدود جديدة تلغي الدائرة من أصلها.",
            en: "New boundaries remove the cycle at its root.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوحدة حدود ميزة وعقد تصدير.",
      "الافتراضي خاص؛ التصدير عند حاجة.",
      "Shared للمشترك، Global للإعداد غالبًا.",
      "الدائرة علامة حدود خاطئة.",
      "العقد على مستوى الوحدة لا الخدمة.",
    ],
    takeawaysEn: [
      "A module is a feature boundary and export contract.",
      "Default private; export on need.",
      "Shared for common tools, Global mostly for config.",
      "A cycle signals wrong boundaries.",
      "The contract is module-level, not service-level.",
    ],
    glossary: [
      {
        term: "Module",
        definition: {
          ar: "وحدة: حدود ميزة تجمع أجزاءها.",
          en: "Feature boundary grouping its parts.",
        },
      },
      {
        term: "Export",
        definition: {
          ar: "تصدير: إتاحة خدمة خارج الوحدة.",
          en: "Making a service available outside.",
        },
      },
      {
        term: "Shared module",
        definition: {
          ar: "وحدة مشتركة لأدوات عامة.",
          en: "Module for general tools.",
        },
      },
      {
        term: "Global module",
        definition: {
          ar: "وحدة متاحة بلا استيراد.",
          en: "Module available without import.",
        },
      },
      {
        term: "Circular dependency",
        definition: {
          ar: "اعتماد دائري بين وحدتين.",
          en: "Mutual dependency between modules.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import { Module } from '@nestjs/common';\nimport { TasksController } from './tasks.controller';\nimport { TasksService } from './tasks.service';\n\n@Module({\n  controllers: [TasksController],\n  providers: [TasksService],\n})\nexport class TasksModule {}",
    quiz: [
      {
        questionAr: "خدمة داخل وحدة بلا exports، وميزة أخرى تحقنها. النتيجة؟",
        questionEn:
          "A service in a module without exports, injected by another feature. Result?",
        optionsAr: [
          "تعمل بصمت",
          "تعمل ببطء",
          "خطأ إقلاع: مزوّد غير متاح",
          "تُنشأ نسختان",
        ],
        optionsEn: [
          "Works silently",
          "Works slowly",
          "Startup error: provider not available",
          "Two instances created",
        ],
        answer: 2,
        explanationAr: "الخاص يبقى خاصًا حتى يُصدَّر.",
        explanationEn: "Private stays private until exported.",
      },
      {
        questionAr: "متى يبرر @Global؟",
        questionEn: "When is @Global justified?",
        optionsAr: [
          "كل وحدة ميزة",
          "لتوفير سطر استيراد",
          "عند أول خطأ اعتماد",
          "إعداد أو قاعدة بيانات يستخدمها الجميع",
        ],
        optionsEn: [
          "Every feature module",
          "To save an import line",
          "At the first dependency error",
          "Config or database used by everyone",
        ],
        answer: 3,
        explanationAr: "العالمية تخفي الاعتماد؛ تبرر للبنية التحتية فقط.",
        explanationEn:
          "Global hides dependencies; justified for infrastructure only.",
      },
      {
        questionAr: "وحدتان تستورد كل منهما الأخرى. أول إجراء؟",
        questionEn: "Two modules import each other. First move?",
        optionsAr: [
          "إعادة رسم الحدود أو استخراج مشترك",
          "forwardRef فورًا",
          "حذف إحداهما",
          "جعلهما عالميتين",
        ],
        optionsEn: [
          "Redraw boundaries or extract the shared part",
          "forwardRef immediately",
          "Delete one",
          "Make both global",
        ],
        answer: 0,
        explanationAr: "الدائرة تصميم لا عطل أداة.",
        explanationEn: "A cycle is a design issue, not a tool bug.",
      },
      {
        questionAr: "المستورِد يستورد ماذا لاستخدام خدمة مصدّرة؟",
        questionEn: "What does the importer import to use an exported service?",
        optionsAr: [
          "الخدمة مباشرة فقط",
          "الوحدة المصدِّرة نفسها",
          "المتحكم",
          "لا شيء",
        ],
        optionsEn: [
          "Only the service directly",
          "The exporting module itself",
          "The controller",
          "Nothing",
        ],
        answer: 1,
        explanationAr: "العقد وحدوي: استيراد الوحدة يجلب مصدَّراتها.",
        explanationEn:
          "Module contract: importing the module brings its exports.",
      },
    ],
  },
  {
    slug: "controllers-routing-params",
    titleAr:
      "المتحكمات والتوجيه والمعاملات (Controllers & Routing): مسارات وParams وQuery وBody وحالات HTTP",
    titleEn:
      "Controllers and routing: paths, params, query, body, and HTTP status codes",
    summaryAr:
      "المتحكم طبقة HTTP رقيقة: يقرأ الطلب وينادي الخدمة ويشكّل الرد، بمسارات ومعاملات واستعلامات وحالات صحيحة دلاليًا.",
    summaryEn:
      "The controller is a thin HTTP layer: read the request, call the service, shape the response, with semantically correct routes, params, queries, and statuses.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/controllers",
    prerequisitesAr: ["الدرس السابق: الوحدات وحدود الميزات."],
    prerequisitesEn: ["Previous lesson: modules and boundaries."],
    objectivesAr: [
      "بناء مسارات REST بأفعال HTTP صحيحة.",
      "قراءة Params وQuery وBody وHeaders بمزخرفاتها.",
      "إرجاع حالات HTTP دلالية: 201 و204 و404.",
      "إبقاء المتحكم رقيقًا والمنطق في الخدمة.",
      "ترتيب المسارات الثابتة قبل المعاملية لتجنب الالتقاط الخاطئ.",
    ],
    objectivesEn: [
      "Build REST routes with correct HTTP verbs.",
      "Read params, query, body, and headers with their decorators.",
      "Return semantic HTTP statuses: 201, 204, 404.",
      "Keep the controller thin and logic in the service.",
      "Order static routes before parameterized ones to avoid wrong capture.",
    ],
    explanationAr: [
      "المتحكم (Controller) يستقبل HTTP ويترجمه لنداء خدمة. المزخرفات: ‎@Get‎ و‎@Post‎ و‎@Patch‎ و‎@Delete‎ للمسارات، و‎@Param‎ لجزء المسار، و‎@Query‎ لما بعد ؟، و‎@Body‎ لجسم JSON، و‎@Headers‎ للترويسات. لا منطق عمل هنا؛ المتحكم مترجم حدود.",
      "الحالات دلالية: إنشاء ناجح 201، حذف بلا جسم 204، غير موجود 404 باستثناء NotFoundException. NestJS يعطي 201 لـPOST افتراضيًا و200 لغيره، وتغيّر بـ‎@HttpCode‎ عند الحاجة.",
      "ترتيب المسارات مهم: ‎GET /tasks/stats‎ الثابت يجب أن يُعرّف قبل ‎GET /tasks/:id‎ وإلا التقط id كلمة stats. NestJS يطابق بترتيب التعريف داخل المتحكم.",
    ],
    explanationEn: [
      "The controller receives HTTP and translates it to a service call. Decorators: @Get, @Post, @Patch, @Delete for routes; @Param for path parts; @Query for after ?; @Body for JSON body; @Headers for headers. No business logic here; the controller is a boundary translator.",
      "Statuses are semantic: successful creation 201, delete with no body 204, missing 404 via NotFoundException. NestJS defaults POST to 201 and others to 200; override with @HttpCode when needed.",
      "Route order matters: static GET /tasks/stats must be defined before GET /tasks/:id or id captures the word stats. NestJS matches in definition order within the controller.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "متحكم مهام بأربعة مسارات أساسية وردود JSON.",
            "شرح سطرًا سطرًا: (1) المسار الأساسي ‎/tasks‎ لكل الدوال. (2) GET بلا جزء إضافي يرجع القائمة. (3) ‎:id‎ معامل مسار يصل نصًا دائمًا. (4) POST يقرأ الجسم ويرجع المنشأ بحالة 201.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A tasks controller with four basic routes and JSON responses.",
            "Line by line: (1) Base path /tasks for all methods. (2) GET with no extra segment returns the list. (3) :id is a path param arriving always as string. (4) POST reads the body and returns the created item with 201.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { Body, Controller, Get, Param, Post } from '@nestjs/common';\n\n@Controller('tasks')\nexport class TasksController {\n  private tasks = [{ id: 1, title: 'Learn NestJS' }];\n\n  @Get()\n  findAll() { return this.tasks; }\n\n  @Get(':id')\n  findOne(@Param('id') id: string) {\n    return this.tasks.find((t) => t.id === Number(id));\n  }\n\n  @Post()\n  create(@Body() body: { title: string }) {\n    const task = { id: this.tasks.length + 1, title: body.title };\n    this.tasks.push(task);\n    return task;\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'POST /tasks {"title":"Ship API"} -> 201 {"id":2,"title":"Ship API"}',
        },
      },
      {
        title: {
          ar: "استعلامات وترقيم صفحات (Query & Pagination)",
          en: "Query and pagination",
        },
        paragraphs: {
          ar: [
            "الترقيم والترشيح والفرز في Query لا في المسار: ‎?page=2&limit=20&done=true‎. كل قيم Query نصوص؛ التحويل والتحقق مسؤولية Pipes وDTOs في الدرس التالي، فلا تثق برقم قادم من العميل بلا حدود.",
          ],
          en: [
            "Pagination, filtering, and sorting belong in query, not path: ?page=2&limit=20&done=true. All query values are strings; conversion and validation are pipes' and DTOs' job next lesson, so never trust a client number without bounds.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Get()\nfindAll(@Query('page') page = '1', @Query('limit') limit = '20') {\n  const take = Math.min(Number(limit) || 20, 100);\n  const skip = (Math.max(Number(page) || 1, 1) - 1) * take;\n  return this.tasksService.findPage(skip, take);\n}",
          explanation: {
            ar: "حد أعلى للصفحة يحمي الخادم من طلب مليون صف.",
            en: "A page-size cap protects the server from a million-row request.",
          },
          expectedOutput: "GET /tasks?page=2&limit=20 -> 200 [ ...20 items ]",
        },
        table: {
          title: {
            ar: "جدول قرار: أين تعيش المعلومة؟",
            en: "Decision table: where does the information live?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هوية مورد محدد",
                "Param في المسار",
                "جزء من عنوان المورد",
              ],
              cellsEn: [
                "Identity of a specific resource",
                "Path param",
                "Part of the resource address",
              ],
            },
            {
              cellsAr: ["ترشيح وترقيم وفرز", "Query", "خيارات عرض لا هوية"],
              cellsEn: [
                "Filter, paginate, sort",
                "Query",
                "Presentation options, not identity",
              ],
            },
            {
              cellsAr: ["بيانات إنشاء وتعديل", "Body JSON", "حجم وبنية مركبة"],
              cellsEn: [
                "Create and update data",
                "JSON body",
                "Size and nested structure",
              ],
            },
            {
              cellsAr: [
                "رمز مصادقة ونوع محتوى",
                "Headers",
                "بيانات وصفية للطلب",
              ],
              cellsEn: [
                "Auth token and content type",
                "Headers",
                "Request metadata",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مزخرف مخصص للمستخدم الحالي (Custom Current-User Decorator)",
          en: "Custom current-user decorator",
        },
        paragraphs: {
          ar: [
            "بعد حارس مصادقة يرفق المستخدم بالطلب، مزخرف ‎@CurrentUser‎ مخصص يستخرجه بمعامل نظيف بدل قراءة request في كل متحكم. createParamDecorator يبني مزخرف معامل من سياق التنفيذ.",
            "النوع AuthUser معلن فيوقّع المتحكم عقدًا واضحًا، والاختبار يمرر مستخدمًا وهميًا بلا طلب كامل. لا تستخرج أسرارًا أو رمزًا خامًا لمزخرف عام.",
          ],
          en: [
            "After an auth guard attaches the user to the request, a custom @CurrentUser decorator extracts it as a clean parameter instead of reading request in every controller. createParamDecorator builds a parameter decorator from the execution context.",
            "The declared AuthUser type gives the controller a clear contract, and tests pass a fake user without a full request. Never extract secrets or raw tokens into a general decorator.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export const CurrentUser = createParamDecorator(\n  (_data: unknown, ctx: ExecutionContext): AuthUser =>\n    ctx.switchToHttp().getRequest().user,\n);\n\n@Get('me')\nme(@CurrentUser() user: AuthUser) {\n  return { id: user.id, email: user.email };\n}",
          explanation: {
            ar: "استخراج نظيف مكتوب الأنواع من سياق الطلب.",
            en: "Clean typed extraction from request context.",
          },
          expectedOutput:
            'GET /users/me -> 200 {"id":1,"email":"sara@example.com"}',
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "منطق عمل داخل المتحكم",
          en: "Business logic in the controller",
        },
        body: {
          ar: "يصعب اختباره وإعادة استخدامه؛ المتحكم يترجم والخدمة تقرر.",
          en: "Hard to test and reuse; the controller translates, the service decides.",
        },
      },
      {
        kind: "warning",
        title: { ar: "معامل مسار قبل ثابت", en: "Param route before static" },
        body: {
          ar: "‎/tasks/stats‎ يلتقطها ‎:id‎ فيرد خطأ غامضًا؛ الثابت أولًا.",
          en: "/tasks/stats gets captured by :id with a confusing error; static first.",
        },
      },
      {
        kind: "warning",
        title: { ar: "حالة 200 لكل شيء", en: "200 for everything" },
        body: {
          ar: "العملاء والمراقبة يعتمدان على الدلالة؛ إنشاء 201 وحذف 204 وخطأ بحالته.",
          en: "Clients and monitoring rely on semantics; creation 201, delete 204, errors with their status.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: حذف بحالة 204", en: "Exercise: delete with 204" },
        prompt: {
          ar: "أضف DELETE /tasks/:id يرد 204 بلا جسم عند النجاح و404 عند الغياب.",
          en: "Add DELETE /tasks/:id returning 204 with no body on success and 404 when missing.",
        },
        requirements: {
          ar: ["@HttpCode(204)", "NotFoundException عند الغياب"],
          en: ["@HttpCode(204)", "NotFoundException when missing"],
        },
        hint: {
          ar: "الخدمة ترجع boolean والمتحكم يقرر الحالة.",
          en: "Service returns boolean; controller decides status.",
        },
        solution: {
          language: "typescript",
          code: "@Delete(':id')\n@HttpCode(204)\nremove(@Param('id') id: string) {\n  if (!this.tasksService.remove(Number(id))) {\n    throw new NotFoundException('Task not found');\n  }\n}",
          explanation: {
            ar: "دلالة حالة صحيحة بلا جسم.",
            en: "Correct status semantics with no body.",
          },
        },
      },
      {
        title: { ar: "تمرين: مسار إحصاءات", en: "Exercise: stats route" },
        prompt: {
          ar: "أضف GET /tasks/stats قبل ‎:id‎ وتحقق أنه لا يُلتقط كمعرف.",
          en: "Add GET /tasks/stats before :id and verify it is not captured as an id.",
        },
        requirements: {
          ar: ["ترتيب تعريف صحيح", "تحقق curl"],
          en: ["Correct definition order", "curl verification"],
        },
        hint: {
          ar: "الثابت قبل المعاملي دائمًا.",
          en: "Static before parameterized, always.",
        },
        solution: {
          language: "typescript",
          code: "@Get('stats')\nstats() { return this.tasksService.stats(); }\n\n@Get(':id')\nfindOne(@Param('id') id: string) { /* ... */ }",
          explanation: {
            ar: "ترتيب يحمي المسار الثابت.",
            en: "Ordering protects the static route.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المتحكم مترجم HTTP رقيق.",
      "Param هوية وQuery خيارات وBody بيانات.",
      "الحالات دلالية: 201 و204 و404.",
      "الثابت قبل المعاملي في الترتيب.",
      "كل قادم من العميل نص حتى يُتحقق.",
    ],
    takeawaysEn: [
      "The controller is a thin HTTP translator.",
      "Param is identity, query options, body data.",
      "Statuses are semantic: 201, 204, 404.",
      "Static before parameterized in order.",
      "Everything from the client is text until validated.",
    ],
    glossary: [
      {
        term: "Route",
        definition: {
          ar: "مسار: فعل HTTP وعنوان.",
          en: "HTTP verb plus path.",
        },
      },
      {
        term: "Param",
        definition: {
          ar: "معامل مسار داخل العنوان.",
          en: "Path parameter inside the URL.",
        },
      },
      {
        term: "Query",
        definition: {
          ar: "استعلام: خيارات بعد علامة الاستفهام.",
          en: "Options after the question mark.",
        },
      },
      {
        term: "Body",
        definition: {
          ar: "جسم الطلب، غالبًا JSON.",
          en: "Request body, usually JSON.",
        },
      },
      {
        term: "Status code",
        definition: {
          ar: "حالة HTTP تلخص نتيجة الطلب.",
          en: "HTTP status summarizing the result.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import { Body, Controller, Get, Param, Post } from '@nestjs/common';\n\n@Controller('tasks')\nexport class TasksController {\n  private tasks = [{ id: 1, title: 'Learn NestJS' }];\n\n  @Get()\n  findAll() { return this.tasks; }\n\n  @Get(':id')\n  findOne(@Param('id') id: string) {\n    return this.tasks.find((t) => t.id === Number(id));\n  }\n\n  @Post()\n  create(@Body() body: { title: string }) {\n    const task = { id: this.tasks.length + 1, title: body.title };\n    this.tasks.push(task);\n    return task;\n  }\n}",
    quiz: [
      {
        questionAr: "GET /tasks/stats يرد بأن المهمة stats غير موجودة. السبب؟",
        questionEn: "GET /tasks/stats says task stats not found. Cause?",
        optionsAr: [
          "قاعدة البيانات فارغة",
          "CORS",
          "المنفذ خطأ",
          "مسار :id معرّف قبل stats فالتقطها",
        ],
        optionsEn: [
          "Database empty",
          "CORS",
          "Wrong port",
          ":id defined before stats captured it",
        ],
        answer: 3,
        explanationAr: "المطابقة بترتيب التعريف.",
        explanationEn: "Matching follows definition order.",
      },
      {
        questionAr: "ترقيم صفحات وترشيح مكانهما الصحيح؟",
        questionEn: "Correct place for pagination and filtering?",
        optionsAr: ["Query", "Param", "Headers", "اسم المسار نفسه"],
        optionsEn: ["Query", "Param", "Headers", "The path name itself"],
        answer: 0,
        explanationAr: "خيارات عرض في الاستعلام.",
        explanationEn: "Presentation options in query.",
      },
      {
        questionAr: "إنشاء مورد ناجح حالته الدلالية؟",
        questionEn: "Semantic status for successful creation?",
        optionsAr: ["200 دائمًا", "201", "204", "302"],
        optionsEn: ["Always 200", "201", "204", "302"],
        answer: 1,
        explanationAr: "201 Created دلالة الإنشاء.",
        explanationEn: "201 Created means creation.",
      },
      {
        questionAr: "أين يعيش منطق حساب خصم طلب؟",
        questionEn: "Where does order-discount logic live?",
        optionsAr: [
          "في المتحكم",
          "في المزخرف",
          "في الخدمة، والمتحكم يناديها",
          "في العميل فقط",
        ],
        optionsEn: [
          "In the controller",
          "In the decorator",
          "In the service; controller calls it",
          "Only in the client",
        ],
        answer: 2,
        explanationAr: "المتحكم رقيق والخدمة تقرر.",
        explanationEn: "Thin controller, deciding service.",
      },
    ],
  },
  {
    slug: "providers-services-layer",
    titleAr:
      "المزودون والخدمات (Providers & Services): منطق العمل خارج المتحكم وقابلية الاختبار",
    titleEn:
      "Providers and services: business logic outside the controller, and testability",
    summaryAr:
      "الخدمة صاحبة منطق العمل، والمزود أي شيء يحقنه الإطار: خدمة أو مصنع أو قيمة. حدود واضحة بين طبقة HTTP وطبقة القرار.",
    summaryEn:
      "The service owns business logic; a provider is anything the framework injects: service, factory, or value. Clear boundary between HTTP layer and decision layer.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/providers",
    prerequisitesAr: ["الدرس السابق: المتحكمات والتوجيه."],
    prerequisitesEn: ["Previous lesson: controllers and routing."],
    objectivesAr: [
      "تمييز Provider عن Service ومتى كل منهما.",
      "نقل منطق العمل لخدمة وحقنها في المتحكم.",
      "استخدام @Injectable وفهم تسجيل المزود في الوحدة.",
      "رسم حدود خدمة: مسؤولية واحدة وواجهة واضحة.",
      "استبدال خدمة بوهمية في اختبار بفضل الحقن.",
    ],
    objectivesEn: [
      "Distinguish provider from service and when each applies.",
      "Move business logic to a service and inject it into the controller.",
      "Use @Injectable and understand provider registration in a module.",
      "Draw service boundaries: single responsibility, clear interface.",
      "Swap a service with a fake in tests thanks to injection.",
    ],
    explanationAr: [
      "المزوّد (Provider) مفهوم عام: أي قيمة يديرها حاوي حقن التبعيات ويحقنها حيث تُطلب. الخدمة (Service) صنف منطق عمل بمزخرف ‎@Injectable‎. مصانع وقيم وثوابت مزودون أيضًا كما في الدرس التالي.",
      "الخدمة الجيدة مسؤولية واحدة: TasksService يدير المهام لا المستخدمين والبريد معًا. دوالها بلغة العمل (completeTask) لا بلغة HTTP (handlePost)، فتُستدعى من متحكم أو مهمة مجدولة أو اختبار بالتساوي.",
      "لأن المتحكم يستلم الخدمة حقنًا لا يبنيها، يستطيع الاختبار تمرير وهمية (Mock) ترجع بيانات ثابتة. هذه قابلية الاختبار ليست رفاهية؛ هي سبب تصميم الحقن أصلًا.",
    ],
    explanationEn: [
      "A provider is the general concept: any value the DI container manages and injects where requested. A service is a business-logic class with @Injectable. Factories, values, and constants are providers too, as next lesson shows.",
      "A good service has one responsibility: TasksService manages tasks, not users and mail too. Its methods speak business language (completeTask), not HTTP (handlePost), so controller, scheduled job, or test call it equally.",
      "Because the controller receives the service by injection instead of building it, tests can pass a mock returning fixed data. This testability is not luxury; it is why injection exists.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "خدمة مهام صغيرة بحالة في الذاكرة ومنطق إكمال.",
            "شرح سطرًا سطرًا: (1) ‎@Injectable‎ يجعل الصنف قابلًا للحقن. (2) الحالة خاصة داخل الخدمة لا المتحكم. (3) complete بلغة عمل لا HTTP. (4) الغياب استثناء واضح لا undefined صامت.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A small tasks service with in-memory state and completion logic.",
            "Line by line: (1) @Injectable makes the class injectable. (2) State is private inside the service, not the controller. (3) complete speaks business, not HTTP. (4) Missing means a clear exception, not silent undefined.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { Injectable, NotFoundException } from '@nestjs/common';\n\n@Injectable()\nexport class TasksService {\n  private tasks = [{ id: 1, title: 'Learn NestJS', done: false }];\n\n  findAll() { return this.tasks; }\n\n  complete(id: number) {\n    const task = this.tasks.find((t) => t.id === id);\n    if (!task) throw new NotFoundException('Task not found');\n    task.done = true;\n    return task;\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'complete(1) -> {"id":1,"title":"Learn NestJS","done":true}',
        },
      },
      {
        title: {
          ar: "حقن الخدمة في المتحكم (Injecting into the Controller)",
          en: "Injecting the service into the controller",
        },
        paragraphs: {
          ar: [
            "الحقن عبر المنشئ (Constructor Injection): تعلن النوع في المنشئ فيبني الإطار النسخة ويمررها. private readonly اختصار TypeScript يعلن خاصية ويعينها. لا new يدويًا أبدًا داخل المتحكم.",
          ],
          en: [
            "Constructor injection: declare the type in the constructor and the framework builds and passes the instance. private readonly is a TypeScript shorthand declaring and assigning a property. Never manual new inside the controller.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Controller('tasks')\nexport class TasksController {\n  constructor(private readonly tasksService: TasksService) {}\n\n  @Patch(':id/complete')\n  complete(@Param('id', ParseIntPipe) id: number) {\n    return this.tasksService.complete(id);\n  }\n}",
          explanation: {
            ar: "ParseIntPipe يحوّل المعامل رقمًا أو يرفض 400.",
            en: "ParseIntPipe converts the param to number or rejects 400.",
          },
          expectedOutput: 'PATCH /tasks/1/complete -> 200 {"id":1,"done":true}',
        },
        table: {
          title: {
            ar: "جدول قرار: أين تعيش المسؤولية؟",
            en: "Decision table: where does responsibility live?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["قراءة طلب وتشكيل رد", "المتحكم", "ترجمة حدود HTTP"],
              cellsEn: [
                "Reading request, shaping response",
                "Controller",
                "HTTP boundary translation",
              ],
            },
            {
              cellsAr: [
                "قواعد عمل وحسابات",
                "الخدمة",
                "قابلة للاختبار وإعادة الاستخدام",
              ],
              cellsEn: [
                "Business rules and calculations",
                "Service",
                "Testable and reusable",
              ],
            },
            {
              cellsAr: [
                "استعلام قاعدة بيانات",
                "خدمة أو مستودع Repository",
                "عزل تفاصيل التخزين",
              ],
              cellsEn: [
                "Database query",
                "Service or repository",
                "Isolate storage details",
              ],
            },
            {
              cellsAr: [
                "ثابت إعداد مشترك",
                "مزود قيمة Value Provider",
                "يُحقن لا يُستورد عشوائيًا",
              ],
              cellsEn: [
                "Shared config constant",
                "Value provider",
                "Injected, not randomly imported",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نمط مستودع يعزل التخزين (Repository Pattern)",
          en: "Repository pattern isolating storage",
        },
        paragraphs: {
          ar: [
            "حين تكبر استعلامات خدمة، مستودع Repository يعزل تفاصيل Prisma أو TypeORM خلف دوال بلغة عمل: findMine وcompleteOwned. الخدمة تقرر قواعد والمستودع يجلب ويحفظ، فيسهل استبدال تخزين واختبار كل طبقة.",
            "لا مستودع عام لكل جدول بلا منطق؛ مستودع بلا قيمة طبقة زائدة. أنشئه حين استعلامات معقدة أو تخزين قابل تبديل أو خدمة تتضخم.",
          ],
          en: [
            "When a service's queries grow, a repository isolates Prisma or TypeORM details behind business-language methods: findMine and completeOwned. The service decides rules, the repository fetches and stores, easing storage swaps and per-layer testing.",
            "No generic repository per table without logic; a valueless repository is an extra layer. Create one for complex queries, swappable storage, or a bloating service.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Injectable()\nexport class TasksRepository {\n  constructor(private readonly prisma: PrismaService) {}\n\n  findMine(ownerId: number) {\n    return this.prisma.task.findMany({ where: { ownerId } });\n  }\n}",
          explanation: {
            ar: "استعلام بلغة عمل وتخزين معزول خلفه.",
            en: "Business-language query, storage isolated behind it.",
          },
          expectedOutput:
            "service calls repository.findMine(user.id); Prisma details hidden",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "new TasksService داخل المتحكم",
          en: "new TasksService inside controller",
        },
        body: {
          ar: "تكسر الحقن والاختبار وتعدد النسخ والحالة؛ دع الحاوي يبني.",
          en: "Breaks injection, testing, and instance/state sharing; let the container build.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خدمة عملاقة تفعل كل شيء",
          en: "Giant do-everything service",
        },
        body: {
          ar: "مسؤولية واحدة لكل خدمة وإلا صار التغيير مغامرة.",
          en: "One responsibility per service or change becomes adventure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إرجاع undefined عند الغياب",
          en: "Returning undefined when missing",
        },
        body: {
          ar: "العميل يستلم 200 فارغًا مضللًا؛ ارمِ NotFoundException.",
          en: "Client gets a misleading empty 200; throw NotFoundException.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خدمة إحصاءات",
          en: "Exercise: stats service method",
        },
        prompt: {
          ar: "أضف stats() للخدمة ترجع total وdone وpending واعرضها من المتحكم.",
          en: "Add stats() to the service returning total, done, pending, exposed via controller.",
        },
        requirements: {
          ar: ["الحساب في الخدمة", "المتحكم ينادي فقط"],
          en: ["Computation in service", "Controller only calls"],
        },
        hint: {
          ar: "filter وlength يكفيان.",
          en: "filter and length suffice.",
        },
        solution: {
          language: "typescript",
          code: "stats() {\n  const done = this.tasks.filter((t) => t.done).length;\n  return { total: this.tasks.length, done, pending: this.tasks.length - done };\n}",
          explanation: {
            ar: "منطق في الخدمة وعرض في المتحكم.",
            en: "Logic in service, exposure in controller.",
          },
        },
      },
      {
        title: { ar: "تمرين: وهمية اختبار", en: "Exercise: test fake" },
        prompt: {
          ar: "اكتب وهمية TasksService ترجع مهمة ثابتة ومررها لمنشئ المتحكم في اختبار يدوي.",
          en: "Write a fake TasksService returning a fixed task and pass it to the controller constructor in a manual test.",
        },
        requirements: {
          ar: ["بلا إقلاع تطبيق كامل", "تحقق من الرد"],
          en: ["No full app bootstrap", "Assert the response"],
        },
        hint: {
          ar: "المنشئ يقبل أي كائن بنفس الواجهة.",
          en: "Constructor accepts any object with same interface.",
        },
        solution: {
          language: "typescript",
          code: "const fake = { findAll: () => [{ id: 9, title: 'Fake', done: false }] };\nconst controller = new TasksController(fake as TasksService);\nconsole.log(controller.findAll());",
          explanation: {
            ar: "الحقن يجعل الاستبدال تافهًا.",
            en: "Injection makes substitution trivial.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Provider عام وService منطق عمل.",
      "الحقن عبر المنشئ لا new يدوي.",
      "خدمة بمسؤولية واحدة ولغة عمل.",
      "الغياب استثناء لا صمت.",
      "الوهميات ثمرة الحقن في الاختبار.",
    ],
    takeawaysEn: [
      "Provider is general; service is business logic.",
      "Constructor injection, no manual new.",
      "One-responsibility service in business language.",
      "Missing is an exception, not silence.",
      "Mocks are injection's testing fruit.",
    ],
    glossary: [
      {
        term: "Provider",
        definition: {
          ar: "مزود: قيمة يديرها الحاوي ويحقنها.",
          en: "Value the container manages and injects.",
        },
      },
      {
        term: "Service",
        definition: { ar: "خدمة: صنف منطق عمل.", en: "Business-logic class." },
      },
      {
        term: "Injectable",
        definition: {
          ar: "قابل للحقن بمزخرف @Injectable.",
          en: "Injectable via @Injectable.",
        },
      },
      {
        term: "Mock",
        definition: {
          ar: "وهمية اختبار بديلة عن حقيقية.",
          en: "Test fake replacing the real thing.",
        },
      },
      {
        term: "Repository",
        definition: {
          ar: "مستودع: عزل استعلامات التخزين.",
          en: "Isolates storage queries.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import { Injectable, NotFoundException } from '@nestjs/common';\n\n@Injectable()\nexport class TasksService {\n  private tasks = [{ id: 1, title: 'Learn NestJS', done: false }];\n\n  findAll() { return this.tasks; }\n\n  complete(id: number) {\n    const task = this.tasks.find((t) => t.id === id);\n    if (!task) throw new NotFoundException('Task not found');\n    task.done = true;\n    return task;\n  }\n}",
    quiz: [
      {
        questionAr: "لماذا لا new للخدمة داخل المتحكم؟",
        questionEn: "Why no new for the service inside the controller?",
        optionsAr: [
          "يكسر الحقن والاختبار ووحدة النسخة",
          "أبطأ بكثير دائمًا",
          "ممنوع في TypeScript",
          "يستهلك منفذًا",
        ],
        optionsEn: [
          "Breaks injection, testing, single instance",
          "Always much slower",
          "Forbidden in TypeScript",
          "Consumes a port",
        ],
        answer: 0,
        explanationAr: "الحاوي يدير دورة الحياة والاستبدال.",
        explanationEn: "The container manages lifecycle and substitution.",
      },
      {
        questionAr: "دالة خدمة اسمها handlePostRequest علامة على؟",
        questionEn: "A service method named handlePostRequest signals?",
        optionsAr: [
          "تصميم ممتاز",
          "تسرب لغة HTTP لطبقة العمل",
          "أداء أعلى",
          "أمان أكثر",
        ],
        optionsEn: [
          "Excellent design",
          "HTTP language leaking into business layer",
          "Higher performance",
          "More security",
        ],
        answer: 1,
        explanationAr: "الخدمة بلغة العمل لا النقل.",
        explanationEn: "Service speaks business, not transport.",
      },
      {
        questionAr: "مهمة غير موجودة، أفضل رد؟",
        questionEn: "Task not found, best response?",
        optionsAr: [
          "200 فارغ",
          "500 عام",
          "NotFoundException بحالة 404",
          "إنشاء تلقائي",
        ],
        optionsEn: [
          "Empty 200",
          "Generic 500",
          "NotFoundException with 404",
          "Auto-create",
        ],
        answer: 2,
        explanationAr: "دلالة واضحة للعميل والمراقبة.",
        explanationEn: "Clear semantics for client and monitoring.",
      },
      {
        questionAr: "ثابت إعداد يُحقن كمزود قيمة فائدته؟",
        questionEn: "Injecting a config constant as value provider benefits?",
        optionsAr: [
          "سرعة شبكة",
          "حجم أصغر",
          "لا فائدة",
          "استبداله في الاختبار والبيئات بلا تعديل مستهلكيه",
        ],
        optionsEn: [
          "Network speed",
          "Smaller size",
          "No benefit",
          "Swap it in tests/environments without touching consumers",
        ],
        answer: 3,
        explanationAr: "الحقن يفصل القيمة عن مستهلكها.",
        explanationEn: "Injection decouples value from consumer.",
      },
    ],
  },
  {
    slug: "dependency-injection-deep",
    titleAr:
      "حقن التبعيات بعمق (Dependency Injection Deep Dive): رموز ومصانع ونطاقات ودورة حياة",
    titleEn:
      "Dependency injection deep dive: tokens, factories, scopes, and lifecycle",
    summaryAr:
      "كيف يبني الحاوي شجرة التبعيات: مزودون مخصصون برموز ومصانع وقيم، نطاقات نسخ، وخطافات دورة حياة عند الإقلاع والإغلاق.",
    summaryEn:
      "How the container builds the dependency tree: custom providers with tokens, factories, values, instance scopes, and lifecycle hooks at startup and shutdown.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/fundamentals/custom-providers",
    prerequisitesAr: ["الدرس السابق: المزودون والخدمات."],
    prerequisitesEn: ["Previous lesson: providers and services."],
    objectivesAr: [
      "شرح كيف يحل الحاوي التبعيات من الأنواع والرموز.",
      "إنشاء مزود قيمة ومصنع واستخدام رمز حقن.",
      "التمييز بين نطاقات Singleton وRequest وTransient وثمنها.",
      "استخدام خطافات OnModuleInit وOnApplicationShutdown.",
      "حقن واجهة عبر رمز لفصل العقد عن التنفيذ.",
    ],
    objectivesEn: [
      "Explain how the container resolves dependencies from types and tokens.",
      "Create value and factory providers and use an injection token.",
      "Distinguish singleton, request, and transient scopes and their cost.",
      "Use OnModuleInit and OnApplicationShutdown hooks.",
      "Inject an interface via token to separate contract from implementation.",
    ],
    explanationAr: [
      "حاوي الحقن يقرأ بيانات المزخرفات والأنواع المعلنة في المنشئ، يبني كل مزود مرة واحدة افتراضيًا (Singleton)، ويحقن نفس النسخة في كل مستهلك. لهذا حالة الخدمة مشتركة؛ انتبه لبيانات طلب داخل خدمة مفردة.",
      "المزود المخصص يربط رمزًا (Token) بقيمة أو مصنع أو صنف بديل: ‎{ provide: 'API_KEY', useValue: ... }‎ أو useFactory بحقن تبعياته. الرموز تتيح حقن واجهات TypeScript التي تختفي وقت التشغيل، فتفصل العقد عن التنفيذ وتستبدل التنفيذ في الاختبار.",
      "النطاقات: Singleton افتراضي سريع، Request نسخة لكل طلب (لمستأجر أو مستخدم حالي) بثمن أداء وانتشار، Transient نسخة لكل حقن. خطافات دورة الحياة: OnModuleInit بعد بناء الوحدة، وOnApplicationShutdown عند الإغلاق الرشيق لتحرير اتصالات.",
    ],
    explanationEn: [
      "The DI container reads decorator metadata and constructor types, builds each provider once by default (singleton), and injects the same instance into every consumer. Hence service state is shared; beware request data inside a singleton service.",
      "A custom provider binds a token to a value, factory, or alternative class: { provide: 'API_KEY', useValue: ... } or useFactory with its own injected deps. Tokens enable injecting TypeScript interfaces that vanish at runtime, separating contract from implementation and swapping it in tests.",
      "Scopes: singleton default and fast, request-scoped per request (tenant or current user) at performance and bubbling cost, transient per injection. Lifecycle hooks: OnModuleInit after module build, OnApplicationShutdown on graceful close to release connections.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "مزود قيمة برمز يُحقن في خدمة، أبسط تخصيص ممكن.",
            "شرح سطرًا سطرًا: (1) provide هو الرمز الذي نطلب به القيمة. (2) useValue قيمة جاهزة لا صنف يُبنى. (3) ‎@Inject('TASKS_LIMIT')‎ يربط المعامل بالرمز. (4) الحد صار قابلًا للاستبدال في الاختبار.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "A value provider with a token injected into a service, the simplest customization.",
            "Line by line: (1) provide is the token we request the value by. (2) useValue is a ready value, not a class to build. (3) @Inject('TASKS_LIMIT') binds the parameter to the token. (4) The limit is now swappable in tests.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "// tasks.module.ts\n@Module({\n  providers: [\n    TasksService,\n    { provide: 'TASKS_LIMIT', useValue: 100 },\n  ],\n})\nexport class TasksModule {}\n\n// tasks.service.ts\n@Injectable()\nexport class TasksService {\n  constructor(@Inject('TASKS_LIMIT') private readonly limit: number) {}\n\n  canAdd(current: number) { return current < this.limit; }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "canAdd(99) -> true ; canAdd(100) -> false",
        },
      },
      {
        title: {
          ar: "مصنع وواجهة برمز (Factory & Interface Token)",
          en: "Factory and interface token",
        },
        paragraphs: {
          ar: [
            "مصنع useFactory يبني قيمة بمنطق وتبعيات محقونة، مثل عميل تخزين يقرأ الإعداد. وواجهة Mailer برمز MAILER تتيح تنفيذ SMTP في الإنتاج ووهميًا في الاختبار دون لمس المستهلكين.",
          ],
          en: [
            "A useFactory builds a value with logic and injected deps, like a storage client reading config. A Mailer interface with MAILER token allows SMTP in production and a fake in tests without touching consumers.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "export const MAILER = Symbol('MAILER');\nexport interface Mailer { send(to: string, subject: string): Promise<void>; }\n\n@Module({\n  providers: [{\n    provide: MAILER,\n    useFactory: (config: ConfigService): Mailer =>\n      config.get('NODE_ENV') === 'test' ? new FakeMailer() : new SmtpMailer(config),\n    inject: [ConfigService],\n  }],\n  exports: [MAILER],\n})\nexport class MailModule {}",
          explanation: {
            ar: "رمز Symbol يمنع تصادم الأسماء النصية.",
            en: "A Symbol token prevents string-name collisions.",
          },
          expectedOutput: "test env -> FakeMailer ; production -> SmtpMailer",
        },
        table: {
          title: {
            ar: "جدول قرار: نوع المزود والنطاق",
            en: "Decision table: provider kind and scope",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة عمل عادية",
                "صنف Singleton",
                "سريع ومشترك بلا حالة طلب",
              ],
              cellsEn: [
                "Ordinary business service",
                "Singleton class",
                "Fast, shared, no request state",
              ],
            },
            {
              cellsAr: [
                "ثابت أو إعداد",
                "useValue برمز",
                "قيمة جاهزة قابلة للاستبدال",
              ],
              cellsEn: [
                "Constant or config",
                "useValue with token",
                "Ready swappable value",
              ],
            },
            {
              cellsAr: [
                "بناء مشروط بالإعداد",
                "useFactory",
                "منطق بناء في مكان واحد",
              ],
              cellsEn: [
                "Config-conditional construction",
                "useFactory",
                "Construction logic in one place",
              ],
            },
            {
              cellsAr: [
                "بيانات مستأجر لكل طلب",
                "نطاق Request بحذر",
                "عزل صحيح بثمن أداء",
              ],
              cellsEn: [
                "Per-request tenant data",
                "Request scope, carefully",
                "Correct isolation at perf cost",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استبدال مزود في اختبار (Overriding Providers in Tests)",
          en: "Overriding providers in tests",
        },
        paragraphs: {
          ar: [
            "overrideProvider في وحدة اختبار يستبدل مزودًا حقيقيًا بوهمي بنفس الرمز، حتى لو سُجل داخل وحدة مستوردة عميقة. به تختبر متحكمًا بخدمة وهمية أو خدمة ببريد صامت بلا شبكة.",
            "استبدل عند حدود خارجية: قاعدة وبريد ودفع وساعة. استبدال كل شيء يختبر وهمياتك لا شيفرتك؛ توازن عزل وثقة.",
          ],
          en: [
            "overrideProvider in a testing module replaces a real provider with a fake under the same token, even registered deep inside an imported module. Thus you test a controller with a fake service or a service with silent mail and no network.",
            "Override at external boundaries: database, mail, payment, clock. Overriding everything tests your fakes, not your code; balance isolation and confidence.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const moduleRef = await Test.createTestingModule({ imports: [AppModule] })\n  .overrideProvider(MailerService)\n  .useValue({ sendWelcome: jest.fn() })\n  .compile();",
          explanation: {
            ar: "استبدال حد خارجي بنفس رمز المزود.",
            en: "External boundary swapped under the same token.",
          },
          expectedOutput: "app boots in test with silent fake mailer",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حالة طلب داخل Singleton",
          en: "Request state inside a singleton",
        },
        body: {
          ar: "مستخدم حالي مخزن في خدمة مفردة يتسرب بين الطلبات؛ مرّره معاملًا أو نطاق طلب.",
          en: "Current user stored in a singleton leaks across requests; pass as parameter or use request scope.",
        },
      },
      {
        kind: "warning",
        title: { ar: "رموز نصية متصادمة", en: "Colliding string tokens" },
        body: {
          ar: "'CONFIG' في مكتبتين تعني شيئين؛ Symbol أو ثابت مصدَّر واحد.",
          en: "'CONFIG' in two libraries means two things; use Symbol or one exported constant.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "Request scope لكل شيء",
          en: "Request scope for everything",
        },
        body: {
          ar: "ينتشر لأعلى الشجرة ويبطئ الإقلاع والطلب؛ استخدمه لحاجة عزل حقيقية فقط.",
          en: "It bubbles up the tree and slows startup and requests; only for real isolation needs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصنع عميل تخزين",
          en: "Exercise: storage client factory",
        },
        prompt: {
          ar: "أنشئ مزود STORAGE بمصنع يختار محليًا أو سحابيًا بحسب الإعداد.",
          en: "Create a STORAGE provider whose factory picks local or cloud by config.",
        },
        requirements: {
          ar: ["رمز Symbol", "inject للإعداد"],
          en: ["Symbol token", "inject config"],
        },
        hint: {
          ar: "نفس نمط MAILER في الدرس.",
          en: "Same MAILER pattern from the lesson.",
        },
        solution: {
          language: "typescript",
          code: "export const STORAGE = Symbol('STORAGE');\n// { provide: STORAGE, useFactory: (c: ConfigService) =>\n//     c.get('STORAGE_DRIVER') === 's3' ? new S3Storage(c) : new LocalStorage(),\n//   inject: [ConfigService] }",
          explanation: {
            ar: "عقد واحد وتنفيذان بلا لمس المستهلك.",
            en: "One contract, two implementations, consumers untouched.",
          },
        },
      },
      {
        title: { ar: "تمرين: خطاف إغلاق", en: "Exercise: shutdown hook" },
        prompt: {
          ar: "نفّذ OnApplicationShutdown في خدمة اتصال يطبع ويغلق، وفعّل enableShutdownHooks.",
          en: "Implement OnApplicationShutdown in a connection service that logs and closes; enable shutdown hooks.",
        },
        requirements: {
          ar: ["خطاف دورة حياة", "إغلاق رشيق"],
          en: ["Lifecycle hook", "Graceful shutdown"],
        },
        hint: {
          ar: "app.enableShutdownHooks() في الإقلاع.",
          en: "app.enableShutdownHooks() in bootstrap.",
        },
        solution: {
          language: "typescript",
          code: "@Injectable()\nexport class DbService implements OnApplicationShutdown {\n  async onApplicationShutdown(signal?: string) {\n    console.log('Closing DB on', signal);\n    await this.pool.end();\n  }\n}",
          explanation: {
            ar: "تحرير موارد عند SIGTERM لا قتل فجائي.",
            en: "Release resources on SIGTERM, not abrupt kill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الافتراضي Singleton مشترك الحالة.",
      "الرمز يفصل العقد عن التنفيذ.",
      "المصنع لبناء مشروط بالإعداد.",
      "Request scope عزل بثمن.",
      "خطافات الحياة للإقلاع والإغلاق الرشيق.",
    ],
    takeawaysEn: [
      "Default singleton with shared state.",
      "Tokens separate contract from implementation.",
      "Factory for config-conditional construction.",
      "Request scope is isolation at a cost.",
      "Lifecycle hooks for startup and graceful shutdown.",
    ],
    glossary: [
      {
        term: "Token",
        definition: {
          ar: "رمز يعرّف مزودًا عند الحقن.",
          en: "Identifier for a provider at injection.",
        },
      },
      {
        term: "Factory provider",
        definition: {
          ar: "مزود مصنع يبني القيمة بمنطق.",
          en: "Provider building value with logic.",
        },
      },
      {
        term: "Singleton",
        definition: {
          ar: "نسخة واحدة مشتركة لكل المستهلكين.",
          en: "One shared instance for all consumers.",
        },
      },
      {
        term: "Scope",
        definition: {
          ar: "نطاق عمر نسخة المزود.",
          en: "Provider instance lifetime scope.",
        },
      },
      {
        term: "Lifecycle hook",
        definition: {
          ar: "خطاف يُنادى عند إقلاع أو إغلاق.",
          en: "Hook called at startup or shutdown.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// tasks.module.ts\n@Module({\n  providers: [\n    TasksService,\n    { provide: 'TASKS_LIMIT', useValue: 100 },\n  ],\n})\nexport class TasksModule {}\n\n// tasks.service.ts\n@Injectable()\nexport class TasksService {\n  constructor(@Inject('TASKS_LIMIT') private readonly limit: number) {}\n\n  canAdd(current: number) { return current < this.limit; }\n}",
    quiz: [
      {
        questionAr: "بيانات مستخدم حالي تتسرب بين طلبين. السبب الأرجح؟",
        questionEn:
          "Current-user data leaks between two requests. Likely cause?",
        optionsAr: [
          "المنفذ مشترك",
          "حالة طلب مخزنة في خدمة Singleton",
          "JSON بطيء",
          "المزخرف ناقص",
        ],
        optionsEn: [
          "Shared port",
          "Request state stored in a singleton service",
          "Slow JSON",
          "Missing decorator",
        ],
        answer: 1,
        explanationAr: "النسخة الواحدة تخدم كل الطلبات.",
        explanationEn: "One instance serves all requests.",
      },
      {
        questionAr: "حقن واجهة TypeScript يحتاج؟",
        questionEn: "Injecting a TypeScript interface requires?",
        optionsAr: [
          "لا شيء، تعمل مباشرة",
          "قاعدة بيانات",
          "رمز حقن لأن الواجهة تختفي وقت التشغيل",
          "@Global",
        ],
        optionsEn: [
          "Nothing, works directly",
          "A database",
          "An injection token, since interfaces vanish at runtime",
          "@Global",
        ],
        answer: 2,
        explanationAr: "الحاوي يحتاج مفتاحًا وقت تشغيل: الرمز.",
        explanationEn: "Container needs a runtime key: the token.",
      },
      {
        questionAr: "بناء عميل يختلف بحسب البيئة أنسب مزود؟",
        questionEn:
          "Building a client differing by environment, best provider?",
        optionsAr: [
          "useValue ثابت",
          "نسخ الكود لكل بيئة",
          "متغير عالمي",
          "useFactory بحقن الإعداد",
        ],
        optionsEn: [
          "Fixed useValue",
          "Copy code per environment",
          "Global variable",
          "useFactory injecting config",
        ],
        answer: 3,
        explanationAr: "المصنع يجمع منطق البناء المشروط.",
        explanationEn: "Factory centralizes conditional construction.",
      },
      {
        questionAr: "ثمن نطاق Request؟",
        questionEn: "Cost of request scope?",
        optionsAr: [
          "نسخ جديدة وانتشار لأعلى الشجرة وأداء أقل",
          "لا ثمن",
          "أمان أقل دائمًا",
          "منفذ إضافي",
        ],
        optionsEn: [
          "New instances, bubbling up the tree, lower performance",
          "No cost",
          "Always less security",
          "Extra port",
        ],
        answer: 0,
        explanationAr: "العزل الحقيقي له كلفة قياس.",
        explanationEn: "Real isolation has measurable cost.",
      },
    ],
  },
];
