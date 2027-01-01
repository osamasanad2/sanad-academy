import type { CourseLesson } from "@/data/course-types";

export const laravelUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "laravel-mental-model-setup",
    titleAr:
      "النموذج الذهني لـ`Laravel 11/12`: إطار ويب كامل وبنية نحيفة و`Artisan`",
    titleEn:
      "The Laravel 11/12 mental model: a full-stack framework, slim structure, and Artisan",
    summaryAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): محتوى هذا الكورس مكتوب على Laravel 11/12، والإصدار الحالي هو Laravel 13 (صدر 17 مارس 2026، يتطلب PHP 8.3 فأعلى، وإصلاحات أمنية حتى 17 مارس 2028). المثبّت الرسمي ينشئ Laravel 13 الآن؛ البنية النحيفة والمفاهيم هنا تنطبق عليه، مع مراجعة دليل الترقية الرسمي للفروق. مدخل كورس `Laravel` في مجال تطوير الويب والتطبيقات، ومتطلبه السابق `PHP 8.3+` الحديثة. `Laravel` إطار ويب كامل (`Full-Stack`) يجمع التوجيه والقوالب و`ORM` والمصادقة والطوابير والاختبار في منظومة واحدة متماسكة، بفلسفة «بطاريات مضمنة» وتجربة مطوّر ممتازة. منذ `Laravel 11` صارت بنية التطبيق نحيفة: ملف `bootstrap/app.php` واحد يهيّئ التوجيه والوسطاء والاستثناءات، وملفات إعداد أقل افتراضيًا. نبني هنا الخريطة: دورة حياة الطلب، بنية المجلدات، أدوات `Herd`/`Sail`/`Artisan`، ومقارنة صادقة مع `Symfony` و`Django`.",
    summaryEn:
      "Version notice (checked 29 December 2026): this course was written on Laravel 11/12; the current release is Laravel 13 (released 17 March 2026, requires PHP 8.3+, security fixes until 17 March 2028). The official installer now creates Laravel 13; the slim structure and concepts here apply to it, and the official upgrade guide covers the differences. The entry to the Laravel course in the web and application development domain, with modern PHP 8.3+ as its prerequisite. Laravel is a full-stack web framework gathering routing, templating, an ORM, authentication, queues, and testing into one coherent ecosystem, with a batteries-included philosophy and excellent developer experience. Since Laravel 11 the application structure is slim: one bootstrap/app.php configures routing, middleware, and exceptions, with fewer config files by default. Here we build the map: the request lifecycle, folder structure, Herd/Sail/Artisan tooling, and an honest comparison with Symfony and Django.",
    duration: "90 دقيقة",
    source: "https://laravel.com/docs/11.x",
    prerequisitesAr: [
      "متطلب سابق صريح: كورس `PHP` — أنواع صارمة وكائنات و`Composer` و`PDO` وفكرة `MVC`.",
      "أساسيات `HTML` وطلب واستجابة `HTTP` وطرفية مريحة.",
      "مجال الويب والتطبيقات، بمتطلب `PHP` السابق؛ لا خبرة `Laravel` مفترضة.",
    ],
    prerequisitesEn: [
      "Explicit prerequisite: the PHP course—strict types, OOP, Composer, PDO, and the MVC idea.",
      "HTML basics, the HTTP request/response idea, and terminal comfort.",
      "The web domain, building on the PHP prerequisite; no Laravel experience assumed.",
    ],
    objectivesAr: [
      "شرح ما يقدمه `Laravel` كإطار كامل ومتى تختاره مقابل `Symfony` أو `Django` أو `PHP` خام.",
      "تتبّع دورة حياة طلب `Laravel` من `public/index.php` إلى الاستجابة.",
      "قراءة بنية تطبيق `Laravel 11/12` النحيفة ودور `bootstrap/app.php`.",
      "إنشاء مشروع بـ`laravel new` أو `Composer` وتشغيله بـ`php artisan serve` أو `Herd`/`Sail`.",
      "استخدام `Artisan` لاكتشاف الأوامر وتوليد الكود وفحص المسارات والإعدادات.",
    ],
    objectivesEn: [
      "Explain what Laravel offers as a full-stack framework and when to choose it over Symfony, Django, or raw PHP.",
      "Trace a Laravel request lifecycle from public/index.php to the response.",
      "Read the slim Laravel 11/12 application structure and the role of bootstrap/app.php.",
      "Create a project with laravel new or Composer and run it with php artisan serve, Herd, or Sail.",
      "Use Artisan to discover commands, generate code, and inspect routes and configuration.",
    ],
    explanationAr: [
      "وُلد `Laravel` عام 2011 على يد `Taylor Otwell` ردًا على ثقل أطر `PHP` آنذاك، ونجح لأنه عامل تجربة المطوّر كمنتج: توجيه معبّر، و`Eloquent ORM` بسجل نشط (`Active Record`) يقرأ كإنجليزية، وقوالب `Blade`، ومصادقة وطوابير وبريد واختبار مدمجة، وتوثيق يُضرب به المثل. اليوم هو إطار `PHP` الأوسع انتشارًا وتوظيفًا، بنظام بيئي رسمي ضخم: `Sanctum` و`Livewire` و`Inertia` و`Octane` و`Forge` و`Vapor`. من أتقن `PHP` الحديثة في الكورس السابق يجد هنا المنظومة التي تحوّل اللغة إلى منتجات ويب بسرعة إنتاجية.",
      "دورة حياة الطلب مألوفة من كورس `PHP`: خادم الويب يسلّم إلى `public/index.php` نقطة الدخول الوحيدة، فيُبنى التطبيق وحاوية الخدمات (`Service Container`)، يمر الطلب بسلسلة وسطاء (`Middleware`)، يطابق الموجّه (`Router`) مسارًا، يُستدعى متحكم، يتعامل مع نماذج `Eloquent` وقاعدة البيانات، ثم تُبنى استجابة — قالب `Blade` أو `JSON` — وتعود عبر الوسطاء. كل طلب يبدأ نظيفًا في نموذج `PHP-FPM` كما تعلمت؛ `Laravel` يضيف التنظيم لا يغيّر النموذج، إلا مع `Octane` في الوحدة الثالثة.",
      "بنية `Laravel 11/12` نحيفة عمدًا: `app/` لشيفرتك (متحكمات ونماذج ومزوّدون)، و`routes/` لتعريف المسارات، و`resources/views` لقوالب `Blade`، و`database/` للهجرات والمصانع والبذور، و`config/` للإعدادات المنشورة عند الحاجة فقط، و`bootstrap/app.php` ملف واحد يربط التوجيه والوسطاء ومعالجة الاستثناءات بدل نواة `HTTP` ضخمة قديمًا. ملف `.env` يحمل إعدادات البيئة والأسرار خارج `Git`، و`artisan` واجهة سطر الأوامر التي تولّد وتفحص وتشغّل كل شيء.",
      "المقارنة الصادقة: أمام `Symfony` يتفوق `Laravel` في سرعة التسليم والمنظومة الجاهزة وسوق العمل، ويتفوق `Symfony` في الصرامة المعمارية وقابلية التركيب للمؤسسات الضخمة. أمام `Django` يتفوق `Laravel` في انتشار `PHP` والاستضافة، ويتفوق `Django` في اتساق `Python` خارج الويب. وأمام `PHP` خام، الإطار يشتري لك أمانًا واتفاقيات واختبارًا بثمن تعلّم اتفاقياته. اختر `Laravel` حين تبني منتج ويب أو `API` بسرعة بفريق يسهل توظيفه — وهو حال أغلب منتجات الويب الخلفية اليوم.",
    ],
    explanationEn: [
      "Laravel was born in 2011 by Taylor Otwell in reaction to the heaviness of PHP frameworks then, and succeeded by treating developer experience as a product: expressive routing, the Eloquent ORM with an Active Record style reading like English, Blade templates, built-in authentication, queues, mail, and testing, and exemplary documentation. Today it is the most widely used and hired PHP framework, with a huge official ecosystem: Sanctum, Livewire, Inertia, Octane, Forge, and Vapor. Whoever mastered modern PHP in the previous course finds here the ecosystem turning the language into web products at production speed.",
      "The request lifecycle is familiar from the PHP course: the web server hands off to public/index.php, the single entry point; the application and service container boot; the request passes a middleware pipeline; the router matches a route; a controller runs, talks to Eloquent models and the database; then a response—Blade view or JSON—is built and returns through the middleware. Each request starts clean under PHP-FPM as you learned; Laravel adds organization, not a new model, except with Octane in unit three.",
      "The Laravel 11/12 structure is deliberately slim: app/ for your code (controllers, models, providers), routes/ for route definitions, resources/views for Blade templates, database/ for migrations, factories, and seeders, config/ for configuration published only when needed, and bootstrap/app.php, one file wiring routing, middleware, and exception handling instead of the old bulky HTTP kernel. The .env file holds environment settings and secrets outside Git, and artisan is the CLI that generates, inspects, and runs everything.",
      "The honest comparison: against Symfony, Laravel leads in delivery speed, ready ecosystem, and job market, while Symfony leads in architectural rigor and composability for huge enterprises. Against Django, Laravel leads in PHP reach and hosting, Django in Python's consistency beyond the web. Against raw PHP, the framework buys safety, conventions, and testing at the price of learning its conventions. Choose Laravel when building a web product or API fast with an easily hired team—which describes most backend web products today.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Laravel؟",
            "en": "From zero, no background 1: what is Laravel?"
          },
          "paragraphs": {
            "ar": [
              "إطار PHP لبناء مواقع وخلفية أنيقة، مع أدوات جاهزة لقاعدة البيانات والمصادقة والواجهات.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Laravel خطوة بخطوة",
            "en": "From zero 2: set up Laravel tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت PHP وComposer ثم أنشئ مشروعًا بـ composer create-project laravel/laravel my-app ثم php artisan serve. ثبّت VS Code.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Laravel",
            "en": "From zero 3: your first practical success in Laravel"
          },
          "paragraphs": {
            "ar": [
              "افتح الرابط المحلي وسترى صفحة ترحيب Laravel؛ عدّل نصها في resources/views/welcome.blade.php.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: PHP من الصفر ثم HTML ثم روابط Laravel وصفحاته ثم قاعدة البيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "إنشاء مشروع وتشغيله في دقائق",
          en: "Creating and running a project in minutes",
        },
        paragraphs: {
          ar: [
            "أسرع طريق: مثبّت `Laravel` الرسمي `laravel new` يسألك عن حزمة البدء (`Starter Kit`) وقاعدة البيانات والاختبار، أو `composer create-project laravel/laravel`. بيئة التطوير: `Herd` على ماك/ويندوز يدير `PHP` و`Nginx` محليًا بلا إعداد، و`Sail` حاويات `Docker` رسمية، أو `php artisan serve` المدمج لأبسط بداية.",
            "لاحظ أن `Laravel 11+` يستخدم `SQLite` افتراضيًا لقاعدة البيانات المحلية، فيعمل المشروع فورًا دون خادم قاعدة بيانات؛ الإنتاج غالبًا `MySQL`/`PostgreSQL`. ملف `.env` يُولّد بمفتاح تطبيق (`APP_KEY`) يشفّر الجلسات والكوكيز — لا تشاركه أبدًا.",
          ],
          en: [
            "The fastest path: the official Laravel installer, laravel new, asks about starter kit, database, and testing, or composer create-project laravel/laravel. Development environment: Herd on Mac/Windows manages PHP and Nginx locally with zero setup, Sail is the official Docker containers, or the built-in php artisan serve for the simplest start.",
            "Note Laravel 11+ uses SQLite by default for the local database, so the project runs immediately without a database server; production is usually MySQL/PostgreSQL. The .env file is generated with an application key (APP_KEY) encrypting sessions and cookies—never share it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "composer global require laravel/installer\nlaravel new sanad-blog\ncd sanad-blog\nphp artisan serve\n# open http://127.0.0.1:8000\nphp artisan about\nphp artisan route:list",
          explanation: {
            ar: "قرار: بيئة تطوير `Laravel`",
            en: "Decision: a Laravel development environment",
          },
          expectedOutput:
            "Laravel development server started: http://127.0.0.1:8000\nroute:list shows GET / and framework routes",
        },
        table: {
          title: {
            ar: "جدول قرار: أي بيئة تطوير تختار؟",
            en: "Decision table: which development environment?",
          },
          headers: {
            ar: ["الحالة", "الحكم"],
            en: ["Situation", "Verdict"],
          },
          rows: [
            {
              cellsAr: [
                "أول مشروع على جهازك الشخصي وتريد أسرع بداية",
                "`php artisan serve` مع `SQLite` الافتراضية؛ بلا أي تثبيت إضافي",
              ],
              cellsEn: [
                "First project on your own machine, fastest start",
                "php artisan serve with the default SQLite; nothing extra to install",
              ],
            },
            {
              cellsAr: [
                "تطوّر عدة مشاريع `PHP` بإصدارات مختلفة على ماك/ويندوز",
                "`Herd` يدير الإصدارات والمواقع المحلية تلقائيًا",
              ],
              cellsEn: [
                "Several PHP projects on different versions, Mac/Windows",
                "Herd manages versions and local sites automatically",
              ],
            },
            {
              cellsAr: [
                "فريق يحتاج بيئة مطابقة للإنتاج (`MySQL` و`Redis` وطوابير)",
                "`Sail` بحاويات `Docker` الرسمية؛ البيئة نفسها عند الجميع",
              ],
              cellsEn: [
                "A team needing a production-like stack (MySQL, Redis, queues)",
                "Sail with the official Docker containers; the same environment for everyone",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إصدار `PHP` جزء من العقد",
            en: "Note: the PHP version is part of the contract",
          },
          body: {
            ar: "`Laravel 11` و`Laravel 12` يحتاجان `PHP 8.2+`، و`Laravel 13` الحالي يحتاج `PHP 8.3+`؛ هذا الكورس على `PHP 8.3+` فينطبق على `Laravel 13` الذي ينشئه المثبّت الآن، والفروق للمبتدئ صغيرة. تحقق بـ`php -v` قبل أي تثبيت.",
            en: "Laravel 11 and 12 need PHP 8.2+, and current Laravel 13 needs PHP 8.3+; this course targets PHP 8.3+, so it applies to the Laravel 13 the installer now creates, and the differences for a learner are small. Verify with php -v before installing.",
          },
        },
      },
      {
        title: {
          ar: "قراءة `bootstrap/app.php` النحيف",
          en: "Reading the slim bootstrap/app.php",
        },
        paragraphs: {
          ar: [
            "هذا الملف هو قلب تهيئة `Laravel 11+`: يربط ملفات المسارات، ويعرّف الوسطاء أو يعدّلها، ويسجّل معالجة الاستثناءات، ويعيد تطبيقًا مهيّأ. ما كان موزعًا على نواة وملفات إعداد صار سطورًا معدودة تقرأها في دقيقة.",
            "ملفات `config/` لا تظهر كلها افتراضيًا؛ تنشر ما تحتاجه بأمر `php artisan config:publish`. القاعدة: لا تعدّل ما لم تحتج، وكل إعداد بيئي في `.env` لا في الشيفرة.",
          ],
          en: [
            "This file is the heart of Laravel 11+ configuration: it wires route files, defines or adjusts middleware, registers exception handling, and returns a configured application. What was spread across a kernel and config files is now a few lines you read in a minute.",
            "Config files do not all appear by default; publish what you need with php artisan config:publish. The rule: do not touch what you do not need, and every environment setting lives in .env, not code.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// bootstrap/app.php — إعدادات Laravel 11/12 رشيقة\nuse Illuminate\\Foundation\\Application;\nuse Illuminate\\Foundation\\Configuration\\Exceptions;\nuse Illuminate\\Foundation\\Configuration\\Middleware;\n\nreturn Application::configure(basePath: dirname(__DIR__))\n    ->withRouting(\n        web: __DIR__.'/../routes/web.php',\n        api: __DIR__.'/../routes/api.php',\n        commands: __DIR__.'/../routes/console.php',\n        health: '/up',\n    )\n    ->withMiddleware(function (Middleware $middleware) {\n        // $middleware->append(...); // وسيط عام\n    })\n    ->withExceptions(function (Exceptions $exceptions) {\n        // تقارير/تصيير استثناء مخصص\n    })->create();",
          explanation: {
            ar: "مثال عملي: قراءة `bootstrap/app.php` النحيف",
            en: "Practical example: Reading the slim bootstrap/app.php",
          },
          expectedOutput: "Application boots; /up health route responds 200",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `php artisan` بلا وسيطات خريطتك",
            en: "Tip: bare php artisan is your map",
          },
          body: {
            ar: "تشغيل `php artisan` وحده يسرد كل الأوامر مجمعة؛ و`php artisan help make:model` يشرح أي أمر وخياراته. عادة المحترف: اسأل `Artisan` قبل البحث.",
            en: "Running php artisan alone lists every command grouped; php artisan help make:model explains any command and its options. The professional habit: ask Artisan before searching.",
          },
        },
      },
      {
        title: {
          ar: "كلاس نموذج بلمحة `Eloquent`",
          en: "A model class in an Eloquent glance",
        },
        paragraphs: {
          ar: [
            "انظر شكل شيفرة `Laravel` اليومية: نموذج `Eloquent` يعلن الحقول القابلة للإسناد الجماعي وعلاقاته وتحويلات أنواعه، والباقي — استعلامات وحفظ وطوابع زمنية — من الإطار. لا `SQL` ملصق ولا تعيين يدوي؛ هذا ما تشتريه الاتفاقيات.",
            "لكن السحر له ثمن فهم: كل سطر اتفاقية يخفي سلوكًا يجب أن تعرفه عند التصحيح. هذا الكورس يشرح ما خلف كل اتفاقية، لا يحفّظك أوامرها فقط.",
          ],
          en: [
            "See the shape of daily Laravel code: an Eloquent model declares mass-assignable fields, relations, and casts, and the rest—queries, saving, timestamps—comes from the framework. No glued SQL, no manual mapping; this is what conventions buy.",
            "But magic has an understanding price: each convention line hides behavior you must know when debugging. This course explains what is behind each convention, not just memorizes its commands.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Models;\n\nuse Illuminate\\Database\\Eloquent\\Model;\nuse Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;\n\nfinal class Post extends Model\n{\n    protected $fillable = ['title', 'body', 'published_at'];\n\n    protected function casts(): array\n    {\n        return ['published_at' => 'datetime'];\n    }\n\n    public function author(): BelongsTo\n    {\n        return $this->belongsTo(User::class);\n    }\n}",
          explanation: {
            ar: "مثال عملي: كلاس نموذج بلمحة `Eloquent`",
            en: "Practical example: A model class in an Eloquent glance",
          },
          expectedOutput:
            "Post::with('author')->latest()->paginate(10) // query builder + eager loading",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحرّر `vendor/` أبدًا",
            en: "Warning: never edit vendor/",
          },
          body: {
            ar: "شيفرة الإطار في `vendor/` تُستبدل مع كل `composer install`؛ أي تعديل هناك يختفي ويكسر التحديثات. خصّص عبر الإعدادات والمزوّدين والوراثة المعلنة فقط.",
            en: "Framework code in vendor/ is replaced on every composer install; any edit there vanishes and breaks updates. Customize only through configuration, providers, and declared extension.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة `Laravel` كـ`PHP` خام",
          en: "Mistake: treating Laravel as raw PHP",
        },
        body: {
          ar: "استعلامات `SQL` ملصقة وملفات `include` متناثرة داخل الإطار تهدر أمانه واتفاقياته؛ استخدم `Eloquent` والتحقق والوسطاء كما صُممت.",
          en: "Glued SQL queries and scattered includes inside the framework waste its safety and conventions; use Eloquent, validation, and middleware as designed.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حفظ `.env` أو `APP_KEY` في `Git`",
          en: "Mistake: committing .env or APP_KEY to Git",
        },
        body: {
          ar: "المفتاح يشفّر الجلسات والبيانات؛ تسريبه يفتح التطبيق. `.env.example` فقط في المستودع، والأسرار في بيئة النشر.",
          en: "The key encrypts sessions and data; leaking it opens the app. Only .env.example belongs in the repo; secrets live in the deployment environment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل ملفات إعداد لا تحتاجها",
          en: "Mistake: editing config you do not need",
        },
        body: {
          ar: "نشر كل `config/` وتعديله يخلق عبء تحديث؛ انشر وعدّل فقط ما يفرضه منتجك فعلًا.",
          en: "Publishing and editing all of config/ creates upgrade burden; publish and change only what your product truly requires.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مشروع أول وفحصه",
          en: "Exercise: a first project, inspected",
        },
        prompt: {
          ar: "أنشئ مشروع `Laravel` جديدًا، شغّله، وافحصه بأوامر `Artisan`: الإصدار والمسارات والبيئة.",
          en: "Create a new Laravel project, run it, and inspect it with Artisan: version, routes, environment.",
        },
        requirements: {
          ar: [
            "مشروع يعمل محليًا ويرد على `/` و`/up`.",
            "تقرير قصير: إصدارا `PHP` و`Laravel` وقاعدة البيانات الافتراضية.",
          ],
          en: [
            "A project running locally answering / and /up.",
            "A short report: PHP and Laravel versions and the default database.",
          ],
        },
        hint: {
          ar: "`php artisan about` يجمع أغلب الفحص في شاشة واحدة.",
          en: "php artisan about gathers most inspection in one screen.",
        },
        solution: {
          language: "bash",
          code: "laravel new sanad-blog\ncd sanad-blog\nphp -v\nphp artisan about\nphp artisan route:list\nphp artisan serve",
          explanation: {
            ar: "فحص منهجي قبل أي شيفرة: إصدارات ومسارات وبيئة.",
            en: "Systematic inspection before any code: versions, routes, environment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خريطة مجلدات بتعليق",
          en: "Exercise: an annotated folder map",
        },
        prompt: {
          ar: "اكتب في `README` مشروعك سطرًا واحدًا عن دور كل مجلد رئيسي: `app` و`routes` و`resources` و`database` و`config` و`bootstrap` و`public`.",
          en: "In your project README, write one line on each main folder's role: app, routes, resources, database, config, bootstrap, public.",
        },
        requirements: {
          ar: [
            "سبعة أسطر دقيقة بلا نسخ حرفي من التوثيق.",
            "ذكر ما لا يُحفظ في `Git`: `.env` و`vendor/`.",
          ],
          en: [
            "Seven accurate lines, not copied verbatim from docs.",
            "Note what never goes in Git: .env and vendor/.",
          ],
        },
        hint: {
          ar: "اسأل نفسك عند كل مجلد: من يكتب هنا، أنا أم الإطار؟",
          en: "Ask per folder: who writes here, me or the framework?",
        },
        solution: {
          language: "markdown",
          code: "- app/        my code: controllers, models, providers\n- routes/     URL -> handler definitions\n- resources/  Blade views, CSS/JS sources\n- database/   migrations, factories, seeders\n- config/     published configuration only\n- bootstrap/  app.php wiring: routing, middleware, exceptions\n- public/     web root, index.php entry point\nNever in Git: .env, vendor/",
          explanation: {
            ar: "خريطة ذهنية تمنع وضع الشيفرة في غير مكانها.",
            en: "A mental map preventing code in the wrong place.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Laravel` إطار كامل ببطاريات مضمنة ومنظومة رسمية ضخمة وسوق عمل واسع.",
      "الطلب يمر: دخول وحيد، وسطاء، موجّه، متحكم، نموذج، استجابة — ضمن نموذج `PHP` القصير.",
      "بنية `11/12` نحيفة و`bootstrap/app.php` قلب التهيئة.",
      "`Artisan` يولّد ويفحص ويشغّل؛ اسأله قبل البحث.",
      "الأسرار في `.env` خارج `Git`، و`vendor/` لا يُلمس أبدًا.",
    ],
    takeawaysEn: [
      "Laravel is a full-stack, batteries-included framework with a huge official ecosystem and job market.",
      "A request flows: single entry, middleware, router, controller, model, response—inside PHP's short model.",
      "The 11/12 structure is slim and bootstrap/app.php is the configuration heart.",
      "Artisan generates, inspects, and runs; ask it before searching.",
      "Secrets live in .env outside Git, and vendor/ is never touched.",
    ],
    glossary: [
      {
        term: "Full-Stack Framework",
        definition: {
          ar: "إطار يغطي التوجيه والقوالب والبيانات والمصادقة والطوابير والاختبار معًا.",
          en: "A framework covering routing, templates, data, auth, queues, and testing together.",
        },
      },
      {
        term: "Artisan",
        definition: {
          ar: "واجهة سطر أوامر `Laravel` للتوليد والفحص والتشغيل.",
          en: "Laravel's CLI for generating, inspecting, and running.",
        },
      },
      {
        term: "Service Container",
        definition: {
          ar: "حاوية حقن تبعيات تبني الكائنات وتربط الواجهات بتنفيذاتها.",
          en: "The dependency-injection container building objects and binding interfaces to implementations.",
        },
      },
      {
        term: "Middleware",
        definition: {
          ar: "طبقات تعالج الطلب قبل المتحكم والاستجابة بعده.",
          en: "Layers processing the request before the controller and the response after.",
        },
      },
      {
        term: "Starter Kit",
        definition: {
          ar: "حزمة بدء رسمية بمصادقة وواجهة جاهزة فوق `Laravel`.",
          en: "An official starter package with auth and UI ready on Laravel.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي لخط طلب Laravel:\n// وسيط يغلّف معالجًا كطبقات بصل.\n$handler = fn(array $req): string => '200 OK: ' . $req['path'];\n\n$pipeline = array_reduce(\n    array_reverse(['auth', 'throttle', 'log']),\n    fn(callable $next, string $mw): callable =>\n        function (array $req) use ($next, $mw): string {\n            echo \"-> {$mw}\\n\";\n            $res = $next($req);\n            echo \"<- {$mw}\\n\";\n            return $res;\n        },\n    $handler,\n);\n\necho $pipeline(['path' => '/posts']), PHP_EOL;",
    quiz: [
      {
        questionAr:
          "فريق أتقن `PHP` الحديثة ويبني منتج ويب بحسابات ومدفوعات ويريد تسليمًا سريعًا وتوظيفًا سهلًا. الحكم المهني على `Laravel`؟",
        questionEn:
          "A team fluent in modern PHP builds a web product with accounts and payments, wanting fast delivery and easy hiring. The professional verdict on Laravel?",
        optionsAr: [
          "خيار ممتاز: بطاريات مضمنة ومنظومة ناضجة وسوق واسع",
          "مرفوض لأنه يخفي `PHP` بسحر",
          "مناسب فقط للمدونات الصغيرة",
          "يحتاج خادمًا ضخمًا دائمًا",
        ],
        optionsEn: [
          "An excellent choice: batteries included, mature ecosystem, wide market",
          "Rejected because it hides PHP with magic",
          "Suitable only for small blogs",
          "Always needs a huge server",
        ],
        answer: 0,
        explanationAr: "هذا مجال قوة `Laravel` الإنتاجي بالضبط.",
        explanationEn: "This is exactly Laravel's production strength.",
      },
      {
        questionAr:
          "أين تُهيّأ المسارات والوسطاء ومعالجة الاستثناءات في تطبيق `Laravel 11` جديد؟",
        questionEn:
          "Where are routing, middleware, and exception handling configured in a fresh Laravel 11 app?",
        optionsAr: [
          "في `app/Http/Kernel.php` الضخم",
          "في `bootstrap/app.php` الواحد النحيف",
          "في كل متحكم على حدة",
          "في `vendor/` مباشرة",
        ],
        optionsEn: [
          "In the bulky app/Http/Kernel.php",
          "In the single slim bootstrap/app.php",
          "In each controller separately",
          "Directly in vendor/",
        ],
        answer: 1,
        explanationAr: "البنية النحيفة جمعتها في ملف واحد.",
        explanationEn: "The slim structure gathered them into one file.",
      },
      {
        questionAr:
          "مطوّر عدّل ملفًا داخل `vendor/` لإصلاح سلوك، ثم اختفى إصلاحه بعد `composer install`. الدرس؟",
        questionEn:
          "A developer edited a file inside vendor/ to fix behavior, then the fix vanished after composer install. The lesson?",
        optionsAr: [
          "احفظ `vendor/` في `Git` دائمًا",
          "عطّل `Composer` في الإنتاج",
          "لا تحرّر `vendor/`؛ خصّص بالإعدادات والمزوّدين",
          "انسخ الإطار كاملًا إلى `app/`",
        ],
        optionsEn: [
          "Always commit vendor/ to Git",
          "Disable Composer in production",
          "Never edit vendor/; customize via config and providers",
          "Copy the whole framework into app/",
        ],
        answer: 2,
        explanationAr: "`vendor/` ملك `Composer` ويُستبدل مع كل تثبيت.",
        explanationEn:
          "vendor/ belongs to Composer and is replaced each install.",
      },
      {
        questionAr:
          "طلب `Laravel` على `PHP-FPM` خزّن حالة في خاصية ساكنة وتوقع بقاءها للطلب التالي فاختفت. لماذا؟",
        questionEn:
          "A Laravel request on PHP-FPM stored state in a static property expecting it next request; it vanished. Why?",
        optionsAr: [
          "لأن `Laravel` يمسح الكلاسات",
          "لأن الخاصية تحتاج نوعًا معلنًا",
          "لأن الجلسات معطلة افتراضيًا",
          "نموذج `PHP` القصير: كل طلب يبدأ نظيفًا وتموت حالته",
        ],
        optionsEn: [
          "Because Laravel deletes classes",
          "Because the property needs a declared type",
          "Because sessions are disabled by default",
          "PHP's short model: each request starts clean and its state dies",
        ],
        answer: 3,
        explanationAr:
          "الإطار ينظّم النموذج لا يلغيه؛ الحالة الباقية في قاعدة أو كاش أو جلسة.",
        explanationEn:
          "The framework organizes the model, not abolishes it; persistent state lives in DB, cache, or session.",
      },
    ],
  },
  {
    slug: "laravel-routing-controllers",
    titleAr: "التوجيه والمتحكمات: مسارات معبّرة وربط نماذج ومتحكمات موارد",
    titleEn:
      "Routing and controllers: expressive routes, model binding, and resource controllers",
    summaryAr:
      "التوجيه في `Laravel` لغة معبّرة: أفعال `HTTP` ووسائط مسار وقيود وأسماء ومجموعات وسطاء وبادئات، وربط نماذج (`Route Model Binding`) يحوّل معرّفًا في الرابط إلى نموذج `Eloquent` أو `404` تلقائيًا. المتحكمات تستقبل طلبًا مكتوب النوع وتعيد استجابة، ومتحكمات الموارد (`Resource Controllers`) تولّد أفعال `CRUD` السبعة باتفاقية واحدة. نبني هنا خريطة `URL` احترافية: مسارات ويب و`API`، ومسارات موقّعة ومحدودة المعدل، ومتحكمات رشيقة لا منطق أعمال فيها.",
    summaryEn:
      "Routing in Laravel is an expressive language: HTTP verbs, route parameters and constraints, names, middleware groups and prefixes, and route model binding turning a URL identifier into an Eloquent model or an automatic 404. Controllers receive a typed request and return a response, and resource controllers generate the seven CRUD actions by one convention. Here we build a professional URL map: web and API routes, signed and rate-limited routes, and slim controllers with no business logic inside.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/routing",
    prerequisitesAr: [
      "الدرس السابق: دورة حياة الطلب وبنية التطبيق.",
      "أفعال `HTTP` وحالات الاستجابة من كورس `PHP`/`REST`.",
      "فكرة `MVC`: المتحكم منسّق لا مالك منطق.",
    ],
    prerequisitesEn: [
      "Previous lesson: request lifecycle and app structure.",
      "HTTP verbs and status codes from the PHP/REST courses.",
      "The MVC idea: a controller coordinates, it does not own logic.",
    ],
    objectivesAr: [
      "تعريف مسارات بأفعال ووسائط وقيود وأسماء ومجموعات.",
      "استخدام ربط النماذج الضمني والصريح ومعالجة `404`.",
      "بناء متحكمات موارد وأفعال مفردة رشيقة بحقن تبعيات.",
      "توليد روابط بالاسم ومسارات موقّعة ومحدودة المعدل.",
      "فحص المسارات بـ`route:list` وتشخيص تعارضات الترتيب.",
    ],
    objectivesEn: [
      "Define routes with verbs, parameters, constraints, names, and groups.",
      "Use implicit and explicit route model binding and handle 404s.",
      "Build resource and single-action slim controllers with dependency injection.",
      "Generate URLs by name and signed, rate-limited routes.",
      "Inspect routes with route:list and diagnose ordering conflicts.",
    ],
    explanationAr: [
      "ملفا المسارات يفصلان عالمين: `routes/web.php` بوسطاء جلسة و`CSRF` وكوكيز لصفحات المتصفح، و`routes/api.php` بلا حالة لواجهات `JSON` (في `Laravel 11+` يُفعّل بأمر `install:api` الذي يضيف `Sanctum` أيضًا). كل مسار يربط فعلًا ونمط `URL` بمعالج: إغلاق للتجربة السريعة، ومتحكم لكل ما هو حقيقي. الأسماء (`->name('posts.show')`) تفصل توليد الروابط عن نص المسار، فتغيير `URL` لا يكسر القوالب.",
      "ربط النماذج (`Route Model Binding`) من أجمل اتفاقيات الإطار: وسيط `{post}` مع نوع `Post` في توقيع المتحكم يجعل `Laravel` يجلب النموذج بمفتاحه أو يعيد `404` قبل دخول شيفرتك. تستطيع الربط بحقل آخر (`{post:slug}`) للنشر بروابط مقروءة، وتخصيص الحلّ في النموذج. الثمن فهم ضمني: استعلام يحدث قبل متحكمك، وصلاحيات الملكية ما زالت مسؤوليتك — الربط يجلب، لا يخوّل.",
      "متحكم الموارد يولّد سبعة أفعال قياسية — `index/create/store/show/edit/update/destroy` — بسطر `Route::resource` واحد، فيتفق الفريق كله على شكل `CRUD` دون نقاش. المتحكم الرشيق يستقبل طلبًا، يتحقق أو يفوّض لطلب نموذج (`Form Request`)، ينادي خدمة أو نموذجًا، ويعيد استجابة أو إعادة توجيه؛ منطق الأعمال يعيش في خدمات ونماذج قابلة للاختبار، لا في المتحكم. متحكم الفعل الواحد (`__invoke`) يناسب العمليات غير القياسية كالنشر والأرشفة.",
      "المجموعات تنظم الخريطة: بادئة `URL` واسم ووسطاء لمجموعة كاملة (`admin` خلف مصادقة وصلاحية)، وقيود وسائط (`whereNumber`) تمنع مطابقة خاطئة، ومسارات موقّعة (`signed`) لروابط مؤقتة آمنة كتأكيد بريد أو تنزيل، ومحدد معدل (`throttle`) يحمي نقاط حساسة. ترتيب التعريف مهم: المسار الثابت قبل الوسيط العام، و`route:list` أداة التشخيص الأولى عند أي `404` أو تعارض.",
    ],
    explanationEn: [
      "Two route files separate two worlds: routes/web.php with session, CSRF, and cookie middleware for browser pages, and routes/api.php stateless for JSON APIs (in Laravel 11+ enabled by install:api, which also adds Sanctum). Each route binds a verb and URL pattern to a handler: a closure for quick experiments, a controller for anything real. Names (->name('posts.show')) decouple URL generation from the path text, so changing a URL does not break templates.",
      "Route model binding is among the framework's finest conventions: a {post} parameter typed Post in the controller signature makes Laravel fetch the model by key or return 404 before your code runs. You can bind by another field ({post:slug}) for readable URLs, and customize resolution in the model. The price is implicit understanding: a query happens before your controller, and ownership authorization remains your duty—binding fetches, it does not authorize.",
      "A resource controller generates seven standard actions—index/create/store/show/edit/update/destroy—with one Route::resource line, so the whole team agrees on CRUD shape without debate. A slim controller receives a request, validates or delegates to a form request, calls a service or model, and returns a response or redirect; business logic lives in testable services and models, not the controller. Single-action (__invoke) controllers suit non-standard operations like publishing and archiving.",
      "Groups organize the map: URL prefix, name prefix, and middleware for a whole set (admin behind auth and a permission), parameter constraints (whereNumber) preventing wrong matches, signed routes for safe temporary links like email confirmation or downloads, and throttle rate limiting protecting sensitive endpoints. Definition order matters: static routes before general parameters, and route:list is the first diagnostic tool at any 404 or conflict.",
    ],
    sections: [
      {
        title: {
          ar: "مسارات معبّرة بأسماء وقيود ومجموعات",
          en: "Expressive routes with names, constraints, and groups",
        },
        paragraphs: {
          ar: [
            "اقرأ الخريطة: مورد مقالات كامل، ومجموعة إدارة محمية، ومسار ثابت قبل وسيط. كل رابط في القوالب يُولّد بالاسم (`route('posts.show', $post)`) لا بكتابة المسار يدويًا.",
            "قيد `whereNumber` يجعل `/posts/abc` لا يطابق مسار المعرّف فيسقط لـ`404` نظيف بدل استعلام فاشل.",
          ],
          en: [
            "Read the map: a full posts resource, a protected admin group, a static route before a parameter. Every link in templates is generated by name (route('posts.show', $post)), never hand-written paths.",
            "A whereNumber constraint makes /posts/abc not match the id route, falling to a clean 404 instead of a failed query.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// routes/web.php\nuse App\\Http\\Controllers\\Admin\\DashboardController;\nuse App\\Http\\Controllers\\PostController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::get('/', fn () => view('home'))->name('home');\nRoute::get('/posts/archive', [PostController::class, 'archive'])\n    ->name('posts.archive'); // ساكن قبل {post}\nRoute::resource('posts', PostController::class);\n\nRoute::middleware(['auth', 'can:admin'])\n    ->prefix('admin')->name('admin.')\n    ->group(function () {\n        Route::get('/dashboard', DashboardController::class)\n            ->name('dashboard');\n    });",
          explanation: {
            ar: "مثال عملي: مسارات معبّرة بأسماء وقيود ومجموعات",
            en: "Practical example: Expressive routes with names, constraints, and groups",
          },
          expectedOutput:
            "php artisan route:list --name=posts  -> 8 routes (resource + archive)",
        },
        table: {
          title: {
            ar: "قرار: إغلاق أم متحكم أم مورد؟",
            en: "Decision: closure, controller, or resource?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تجربة سريعة أو صفحة ثابتة",
                "إغلاق في المسار",
                "سطر واحد بلا بنية",
              ],
              cellsEn: [
                "Quick experiment or static page",
                "Route closure",
                "One line, no structure",
              ],
            },
            {
              cellsAr: [
                "عملية حقيقية واحدة كالنشر",
                "متحكم فعل واحد `__invoke`",
                "مسؤولية واحدة واضحة",
              ],
              cellsEn: [
                "One real operation like publishing",
                "Single-action __invoke controller",
                "One clear responsibility",
              ],
            },
            {
              cellsAr: [
                "`CRUD` قياسي لكيان",
                "متحكم مورد",
                "سبعة أفعال باتفاقية الفريق",
              ],
              cellsEn: [
                "Standard CRUD for an entity",
                "Resource controller",
                "Seven actions by team convention",
              ],
            },
            {
              cellsAr: [
                "منطق أعمال معقد",
                "متحكم رشيق + خدمة",
                "المنطق حيث يُختبر ويُعاد استخدامه",
              ],
              cellsEn: [
                "Complex business logic",
                "Slim controller + service",
                "Logic where it is tested and reused",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الأسماء عقد، المسارات تفصيل",
            en: "Tip: names are the contract, paths are detail",
          },
          body: {
            ar: "غيّر `URL` متى شئت ما دمت تولّد الروابط بالاسم؛ كتابة المسارات يدويًا في القوالب تحوّل كل تغيير إلى بحث واستبدال مؤلم.",
            en: "Change URLs freely as long as links are generated by name; hand-writing paths in templates turns every change into painful search-and-replace.",
          },
        },
      },
      {
        title: {
          ar: "متحكم مورد رشيق بربط نماذج",
          en: "A slim resource controller with model binding",
        },
        paragraphs: {
          ar: [
            "لاحظ ما غاب: لا جلب يدوي ولا فحص وجود ولا منطق أعمال طويل. الربط يجلب أو `404`، وطلب النموذج يتحقق، والمتحكم ينسّق ويعيد.",
            "حقن التبعيات في المنشئ أو الفعل يجعل المتحكم قابلًا للاختبار والاستبدال؛ حاوية الخدمات تبني ما تطلبه بالتوقيع.",
          ],
          en: [
            "Notice what is absent: no manual fetching, no existence checks, no long business logic. Binding fetches or 404s, the form request validates, the controller coordinates and returns.",
            "Dependency injection in constructor or action makes the controller testable and replaceable; the container builds what your signature asks.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Http\\Controllers;\n\nuse App\\Http\\Requests\\StorePostRequest;\nuse App\\Models\\Post;\nuse Illuminate\\Http\\RedirectResponse;\nuse Illuminate\\View\\View;\n\nfinal class PostController extends Controller\n{\n    public function index(): View\n    {\n        return view('posts.index', [\n            'posts' => Post::with('author')->latest()->paginate(10),\n        ]);\n    }\n\n    public function store(StorePostRequest $request): RedirectResponse\n    {\n        $post = $request->user()->posts()->create($request->validated());\n\n        return redirect()->route('posts.show', $post)\n            ->with('status', 'Post published.');\n    }\n\n    public function show(Post $post): View // ربط: اجلب أو 404\n    {\n        return view('posts.show', ['post' => $post->load('author')]);\n    }\n}",
          explanation: {
            ar: "مثال عملي: متحكم مورد رشيق بربط نماذج",
            en: "Practical example: A slim resource controller with model binding",
          },
          expectedOutput: "POST /posts -> 302 to /posts/{id} with flash status",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الربط يجلب ولا يخوّل",
            en: "Note: binding fetches, it does not authorize",
          },
          body: {
            ar: "وجود النموذج لا يعني حق المستخدم فيه؛ فحص الملكية والصلاحية (`Policy`) درس الوحدة الثانية، ونسيانه ثغرة `IDOR` كلاسيكية.",
            en: "A model existing does not mean the user may touch it; ownership and permission checks (policies) are unit two's lesson, and forgetting them is the classic IDOR hole.",
          },
        },
      },
      {
        title: {
          ar: "مسارات موقّعة ومحدودة المعدل",
          en: "Signed and rate-limited routes",
        },
        paragraphs: {
          ar: [
            "الرابط الموقّع يحمل توقيعًا بمفتاح التطبيق ومهلة انتهاء؛ تعديله يكسر التوقيع فيُرفض. مثالي لتأكيد البريد وتنزيل ملف مؤقت وإلغاء اشتراك.",
            "محدد المعدل `throttle` يحمي تسجيل الدخول ونقاط `API` من الإغراق؛ تعرّفه في مزوّد أو مباشرة على المسار.",
          ],
          en: [
            "A signed URL carries a signature from the app key and an expiry; tampering breaks the signature and is rejected. Ideal for email confirmation, temporary downloads, and unsubscribe links.",
            "The throttle rate limiter protects login and API endpoints from flooding; define it in a provider or directly on the route.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\nuse Illuminate\\Support\\Facades\\Route;\nuse Illuminate\\Support\\Facades\\URL;\n\n// ولّد رابط تنزيل موقّع مؤقت (30 دقيقة)\n$url = URL::temporarySignedRoute(\n    'files.download', now()->addMinutes(30), ['file' => $file->id]\n);\n\nRoute::get('/files/{file}/download', DownloadController::class)\n    ->middleware(['signed', 'throttle:10,1'])\n    ->name('files.download');",
          explanation: {
            ar: "مثال عملي: مسارات موقّعة ومحدودة المعدل",
            en: "Practical example: Signed and rate-limited routes",
          },
          expectedOutput: "Tampered or expired link -> 403 Invalid signature",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا روابط تنزيل مكشوفة المعرّفات",
            en: "Security: no naked-id download links",
          },
          body: {
            ar: "رابط `/files/42` بلا توقيع ولا صلاحية يدعو لتخمين المعرّفات؛ وقّع أو خوّل أو كليهما.",
            en: "A /files/42 link without signature or authorization invites id guessing; sign, authorize, or both.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق أعمال داخل المتحكم",
          en: "Mistake: business logic inside the controller",
        },
        body: {
          ar: "متحكم بمئات الأسطر لا يُختبر ولا يُعاد استخدامه؛ انقل المنطق لخدمات ونماذج واترك التنسيق للمتحكم.",
          en: "A controller with hundreds of lines is untestable and unreusable; move logic to services and models, leave coordination to the controller.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسار وسيط يبتلع الثابت",
          en: "Mistake: a parameter route swallowing a static one",
        },
        body: {
          ar: "`/posts/{post}` قبل `/posts/archive` يجعل الأرشيف معرّفًا؛ عرّف الثابت أولًا أو قيّد الوسيط.",
          en: "/posts/{post} before /posts/archive makes 'archive' an id; define static first or constrain the parameter.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: ظن الربط تخويلًا",
          en: "Mistake: mistaking binding for authorization",
        },
        body: {
          ar: "جلب النموذج تلقائيًا لا يفحص ملكيته؛ بلا `Policy` أي مستخدم يعدّل مقالات غيره بتغيير المعرّف.",
          en: "Auto-fetching a model does not check ownership; without a policy any user edits others' posts by changing the id.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة موارد مدونة",
          en: "Exercise: a blog resource map",
        },
        prompt: {
          ar: "عرّف موارد مقالات وتعليقات متداخلة سطحيًا، ومجموعة إدارة محمية، وافحص بـ`route:list`.",
          en: "Define posts and shallow-nested comments resources, a protected admin group, and inspect with route:list.",
        },
        requirements: {
          ar: [
            "أسماء مسارات متسقة تولّد روابطها بالاسم.",
            "تعليقات `shallow` لتجنب روابط متداخلة طويلة بلا حاجة.",
          ],
          en: [
            "Consistent route names, links generated by name.",
            "Shallow comments avoiding needlessly long nested URLs.",
          ],
        },
        hint: {
          ar: "`Route::resource('posts.comments', ...)->shallow()` يختصر التداخل.",
          en: "Route::resource('posts.comments', ...)->shallow() trims nesting.",
        },
        solution: {
          language: "php",
          code: "<?php\nuse App\\Http\\Controllers\\CommentController;\nuse App\\Http\\Controllers\\PostController;\nuse Illuminate\\Support\\Facades\\Route;\n\nRoute::resource('posts', PostController::class);\nRoute::resource('posts.comments', CommentController::class)->shallow();\n\nRoute::middleware('auth')->prefix('admin')->name('admin.')->group(function () {\n    Route::resource('posts', AdminPostController::class)\n        ->only(['index', 'destroy']);\n});",
          explanation: {
            ar: "خريطة `CRUD` كاملة باتفاقيات قياسية.",
            en: "A complete CRUD map by standard conventions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ربط بـ`slug` مقروء",
          en: "Exercise: binding by readable slug",
        },
        prompt: {
          ar: "اجعل روابط المقالات بـ`slug` بدل المعرّف، مع توليد الروابط بالاسم كما هي.",
          en: "Make post URLs use slug instead of id, keeping name-based link generation unchanged.",
        },
        requirements: {
          ar: [
            "`{post:slug}` في المسار أو `getRouteKeyName` في النموذج.",
            "`slug` فريد مفهرس في قاعدة البيانات.",
          ],
          en: [
            "{post:slug} in the route or getRouteKeyName in the model.",
            "A unique indexed slug in the database.",
          ],
        },
        hint: {
          ar: "الربط بحقل مخصص سطر واحد؛ الفهرسة الفريدة تحمي الأداء والسلامة.",
          en: "Custom-field binding is one line; the unique index protects performance and integrity.",
        },
        solution: {
          language: "php",
          code: "<?php\n// routes/web.php\nRoute::get('/posts/{post:slug}', [PostController::class, 'show'])\n    ->name('posts.show');\n\n// في قوالب، بلا تغيير:\nroute('posts.show', $post); // /posts/my-first-post",
          explanation: {
            ar: "روابط مقروءة و`SEO` أفضل دون كسر توليد الروابط.",
            en: "Readable, SEO-friendly URLs without breaking link generation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المسارات لغة: أفعال ووسائط وقيود وأسماء ومجموعات وسطاء.",
      "ربط النماذج يجلب أو `404` قبل شيفرتك، ولا يخوّل أبدًا.",
      "متحكم الموارد سبعة أفعال باتفاقية، والمتحكم رشيق منسّق.",
      "الروابط تُولّد بالاسم، والموقّعة للروابط المؤقتة الحساسة.",
      "`route:list` أول أداة تشخيص لأي تعارض أو `404`.",
    ],
    takeawaysEn: [
      "Routes are a language: verbs, parameters, constraints, names, middleware groups.",
      "Model binding fetches or 404s before your code, and never authorizes.",
      "Resource controllers give seven actions by convention; controllers stay slim coordinators.",
      "Links are generated by name; signed routes serve sensitive temporary links.",
      "route:list is the first diagnostic for any conflict or 404.",
    ],
    glossary: [
      {
        term: "Route Model Binding",
        definition: {
          ar: "تحويل وسيط `URL` تلقائيًا إلى نموذج `Eloquent` أو `404`.",
          en: "Automatically turning a URL parameter into an Eloquent model or 404.",
        },
      },
      {
        term: "Resource Controller",
        definition: {
          ar: "متحكم بأفعال `CRUD` السبعة القياسية.",
          en: "A controller with the seven standard CRUD actions.",
        },
      },
      {
        term: "Named Route",
        definition: {
          ar: "اسم ثابت للمسار يُولّد به الرابط بدل كتابة المسار.",
          en: "A stable route name used to generate URLs instead of writing paths.",
        },
      },
      {
        term: "Signed Route",
        definition: {
          ar: "رابط موقّع بمفتاح التطبيق ومهلة، يرفض التعديل.",
          en: "A URL signed with the app key and expiry, rejecting tampering.",
        },
      },
      {
        term: "Throttle",
        definition: {
          ar: "محدد معدل طلبات يحمي النقاط الحساسة من الإغراق.",
          en: "A request rate limiter protecting sensitive endpoints from flooding.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي لتوجيه Laravel + ربط نموذج.\n$posts = [1 => 'Hello Laravel', 2 => 'Eloquent Basics'];\n$routes = [\n    ['GET', '/posts', fn(): string => '200 ' . implode(', ', $posts)],\n    ['GET', '/posts/{id}', function (string $id) use ($posts): string {\n        return isset($posts[(int) $id])\n            ? '200 ' . $posts[(int) $id]\n            : '404 Not Found'; // فشل ربط\n    }],\n];\n\nfunction dispatch(array $routes, string $method, string $path): string\n{\n    foreach ($routes as [$verb, $pattern, $handler]) {\n        $regex = '#^' . preg_replace('/\\{[^}]+\\}/', '([^/]+)', $pattern) . '$#';\n        if ($verb === $method && preg_match($regex, $path, $m)) {\n            return $handler(...array_slice($m, 1));\n        }\n    }\n    return '404 Not Found';\n}\n\necho dispatch($routes, 'GET', '/posts'), PHP_EOL;\necho dispatch($routes, 'GET', '/posts/2'), PHP_EOL;\necho dispatch($routes, 'GET', '/posts/99'), PHP_EOL;",
    quiz: [
      {
        questionAr:
          "رابط مقال `/posts/999` لا يوجد نموذجه، والمتحكم يستقبل `Post $post`. ماذا يحدث؟",
        questionEn:
          "A /posts/999 link has no model, and the controller receives Post $post. What happens?",
        optionsAr: [
          "يدخل المتحكم بنموذج فارغ",
          "`404` تلقائي قبل دخول المتحكم بفضل الربط",
          "خطأ `500` دائمًا",
          "يعيد توجيهًا للرئيسية",
        ],
        optionsEn: [
          "Controller runs with an empty model",
          "Automatic 404 before the controller, via binding",
          "Always a 500 error",
          "Redirects home",
        ],
        answer: 1,
        explanationAr: "الربط يجلب أو يفشل بـ`404` مبكرًا.",
        explanationEn: "Binding fetches or fails early with 404.",
      },
      {
        questionAr:
          "متحكم نما إلى 400 سطر منطق أسعار وبريد وحسابات. الإصلاح المهني؟",
        questionEn:
          "A controller grew to 400 lines of pricing, mail, and accounting logic. The professional fix?",
        optionsAr: [
          "تقسيمه لمتحكمات أكثر بنفس المنطق",
          "نقل المنطق لقالب `Blade`",
          "نقل المنطق لخدمات ونماذج قابلة للاختبار وترك التنسيق للمتحكم",
          "إخفاؤه في وسطاء",
        ],
        optionsEn: [
          "Split into more controllers with same logic",
          "Move logic into the Blade template",
          "Move logic to testable services/models, leave coordination to the controller",
          "Hide it in middleware",
        ],
        answer: 2,
        explanationAr:
          "المتحكم منسّق رشيق؛ المنطق يعيش حيث يُختبر ويُعاد استخدامه.",
        explanationEn:
          "Controllers coordinate slimly; logic lives where it is tested and reused.",
      },
      {
        questionAr:
          "غيّرت مسار المقالات من `/posts` إلى `/articles` وانكسرت روابط في عشرين قالبًا. السبب والعلاج؟",
        questionEn:
          "You changed /posts to /articles and links broke in twenty templates. Cause and cure?",
        optionsAr: [
          "`Laravel` لا يدعم تغيير المسارات",
          "يجب إعادة تثبيت الإطار",
          "امسح الكاش فقط",
          "الروابط كُتبت يدويًا؛ ولّدها باسم المسار `route()`",
        ],
        optionsEn: [
          "Laravel does not support changing paths",
          "Reinstall the framework",
          "Just clear the cache",
          "Links were hand-written; generate by route name with route()",
        ],
        answer: 3,
        explanationAr: "الاسم عقد ثابت والمسار تفصيل قابل للتغيير.",
        explanationEn:
          "The name is the stable contract; the path is changeable detail.",
      },
      {
        questionAr:
          "رابط تنزيل ملف خاص `/files/42` بلا توقيع ولا صلاحية. الخطر والعلاج؟",
        questionEn:
          "A private file link /files/42 with no signature or authorization. Risk and remedy?",
        optionsAr: [
          "تخمين معرّفات وتنزيل ملفات الغير؛ وقّع الرابط أو خوّل بالصلاحية",
          "لا خطر، المعرّفات سرية",
          "بطء فقط؛ أضف كاشًا",
          "غيّر الرقم لاسم عشوائي فقط",
        ],
        optionsEn: [
          "Id guessing downloads others' files; sign the URL or authorize by policy",
          "No risk, ids are secret",
          "Only slowness; add cache",
          "Just rename to a random name",
        ],
        answer: 0,
        explanationAr: "التوقيع أو التخويل — لا تعتمد على سرية المعرّف.",
        explanationEn: "Signature or authorization—never rely on id secrecy.",
      },
    ],
  },
  {
    slug: "laravel-blade-components-vite",
    titleAr:
      "قوالب `Blade` والمكونات و`Vite`: عرض آمن مهرب وتصميم قابل لإعادة الاستخدام",
    titleEn:
      "Blade templates, components, and Vite: safe escaped rendering and reusable design",
    summaryAr:
      "`Blade` محرك قوالب `Laravel`: يترجم إلى `PHP` نقي ويُخزّن مترجمًا، يهرب المخرجات افتراضيًا ضد `XSS`، ويدعم الوراثة والمكونات والفتحات (`Slots`) والتوجيهات الشرطية والحلقية. مع مكونات `Blade` الحديثة تبني واجهة من قطع قابلة لإعادة الاستخدام بخصائص مكتوبة، و`Vite` يبني `CSS`/`JS` مع إعادة تحميل ساخنة في التطوير وبصمات ملفات في الإنتاج. نبني هنا طبقة عرض احترافية: تخطيط رئيسي، مكونات، نماذج بأخطاء وقيم قديمة، وحدود صارمة بين العرض والمنطق.",
    summaryEn:
      "Blade is Laravel's template engine: it compiles to plain PHP and caches compiled, escapes output by default against XSS, and supports inheritance, components, slots, and conditional and loop directives. With modern Blade components you build a UI from reusable pieces with typed props, and Vite builds CSS/JS with hot reload in development and fingerprinted files in production. Here we build a professional presentation layer: a main layout, components, forms with errors and old input, and strict boundaries between view and logic.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/blade",
    prerequisitesAr: [
      "الدرس السابق: مسارات ومتحكمات تعيد `view()`.",
      "`HTML` و`CSS` أساسيان وفكرة `XSS` من كورس `PHP`.",
      "لا إطار واجهة مفترض؛ `Blade` وحده يكفي هنا.",
    ],
    prerequisitesEn: [
      "Previous lesson: routes and controllers returning view().",
      "Basic HTML/CSS and the XSS idea from the PHP course.",
      "No frontend framework assumed; Blade alone suffices here.",
    ],
    objectivesAr: [
      "بناء تخطيط رئيسي بوراثة `Blade` وأقسام ومكدسات.",
      "استخدام توجيهات الشرط والحلقة والمصادقة بأمان.",
      "إنشاء مكونات `Blade` بخصائص وفتحات وسمات.",
      "عرض أخطاء تحقق وقيم قديمة ورسائل حالة في النماذج.",
      "ربط أصول `Vite` وفهم بناء الإنتاج وبصمات الملفات.",
    ],
    objectivesEn: [
      "Build a main layout with Blade inheritance, sections, and stacks.",
      "Use conditional, loop, and auth directives safely.",
      "Create Blade components with props, slots, and attributes.",
      "Render validation errors, old input, and status flashes in forms.",
      "Wire Vite assets and understand production builds and fingerprinting.",
    ],
    explanationAr: [
      "`Blade` لا يفرض لغة قالب غريبة؛ ملفات `.blade.php` تترجم إلى `PHP` عادي يُخزّن في `storage/framework/views` ويُعاد ترجمته عند التغيير فقط، فلا كلفة أداء تقريبًا مقابل راحة التوجيهات. القاعدة الأمنية الذهبية: `{{ $value }}` يهرب `HTML` تلقائيًا فيحمي من `XSS`، و`{!! $value !!}` يطبع خامًا ولا يُستخدم إلا لمحتوى موثوق مطهّر. أغلب ثغرات العرض في تطبيقات `Laravel` تبدأ من `!!` كسول.",
      "الوراثة تنظم الصفحات: تخطيط رئيسي (`layouts/app`) يعرّف هيكل `HTML` و`@yield('content')`، وكل صفحة `@extends` وتملأ `@section`. المكدسات (`@stack`/`@push`) تجمع سكربتات وأنماطًا خاصة بصفحة في مكانها الصحيح. لكن الاتجاه الحديث مكونات: `<x-layout>` و`<x-card>` بفتحات مسماة، فيصبح التخطيط مكونًا كغيره قابلًا للتركيب والاختبار البصري.",
      "المكونات نوعان: كلاسية (`app/View/Components`) بمنطق وخصائص مكتوبة في المنشئ، ومجهولة (`resources/views/components`) قالب فقط بخصائص `@props`. الفتحات تمرر محتوى، وحقيبة السمات (`$attributes`) تمرر كلاسات `HTML` إضافية ودمجها. مكون حقل نموذج واحد يوحّد التسمية والخطأ والقيمة القديمة في كل التطبيق — هذا هو الفرق بين واجهة متناسقة وفوضى نسخ.",
      "`Vite` أداة بناء الواجهة الرسمية: في التطوير خادم إعادة تحميل ساخنة (`npm run dev`) يحدّث المتصفح فورًا، وفي الإنتاج `npm run build` ينتج ملفات مضغوطة ببصمة تجزئة (`hash`) لكسر الكاش بأمان، وتوجيه `@vite` في التخطيط يربط الصحيح تلقائيًا. مع `Tailwind CSS` (حزم البدء الحديثة) تبني تصميمًا بأدوات مساعدة دون مغادرة القالب. القالب يعرض فقط؛ استعلامات ومنطق أعمال في القالب دين تقني.",
    ],
    explanationEn: [
      "Blade imposes no alien template language; .blade.php files compile to plain PHP cached in storage/framework/views and recompiled only on change, so almost no performance cost for directive convenience. The golden security rule: {{ $value }} escapes HTML automatically, protecting against XSS, while {!! $value !!} prints raw and is only for trusted, sanitized content. Most view vulnerabilities in Laravel apps start with a lazy !!.",
      "Inheritance organizes pages: a main layout (layouts/app) defines the HTML skeleton and @yield('content'), each page @extends and fills @section. Stacks (@stack/@push) collect page-specific scripts and styles in their right place. But the modern direction is components: <x-layout> and <x-card> with named slots, making the layout a component like any other, composable and visually testable.",
      "Components come in two kinds: class-based (app/View/Components) with logic and typed constructor props, and anonymous (resources/views/components) template-only with @props. Slots pass content, and the attribute bag ($attributes) passes and merges extra HTML classes. One form-field component unifies label, error, and old value across the app—the difference between a coherent UI and copy-paste chaos.",
      "Vite is the official frontend build tool: in development a hot-reload server (npm run dev) updates the browser instantly; in production npm run build emits minified files with hash fingerprints for safe cache-busting, and the @vite directive in the layout wires the right ones automatically. With Tailwind CSS (modern starter kits) you design with utilities without leaving the template. Templates only present; queries and business logic in a template are technical debt.",
    ],
    sections: [
      {
        title: {
          ar: "تخطيط بمكون وصفحة مقالات",
          en: "A component layout and a posts page",
        },
        paragraphs: {
          ar: [
            "التخطيط مكون بفتحة افتراضية وعنوان خاصية؛ الصفحة تمرر محتواها فقط. توجيهات `@auth` و`@guest` تعرض حسب حالة الدخول دون منطق في المتحكم.",
            "لاحظ `@vite` في الرأس وروابط مولّدة بالاسم وتهريب كل مخرج مستخدم.",
          ],
          en: [
            "The layout is a component with a default slot and a title prop; the page passes only its content. @auth and @guest directives render by login state without controller logic.",
            "Note @vite in the head, name-generated links, and every user output escaped.",
          ],
        },
        code: {
          language: "blade",
          snippet:
            "{{-- resources/views/components/layout.blade.php --}}\n@props(['title' => 'Sanad Academy'])\n<!DOCTYPE html>\n<html lang=\"{{ str_replace('_', '-', app()->getLocale()) }}\">\n<head>\n    <meta charset=\"utf-8\">\n    <title>{{ $title }}</title>\n    @vite(['resources/css/app.css', 'resources/js/app.js'])\n</head>\n<body>\n    <nav>\n        <a href=\"{{ route('posts.index') }}\">Posts</a>\n        @auth <span>{{ auth()->user()->name }}</span> @endauth\n        @guest <a href=\"{{ route('login') }}\">Login</a> @endguest\n    </nav>\n    <main>{{ $slot }}</main>\n</body>\n</html>\n\n{{-- resources/views/posts/index.blade.php --}}\n<x-layout title=\"Posts\">\n    @forelse ($posts as $post)\n        <article>\n            <h2><a href=\"{{ route('posts.show', $post) }}\">{{ $post->title }}</a></h2>\n            <p>{{ $post->excerpt }}</p>\n        </article>\n    @empty\n        <p>No posts yet.</p>\n    @endforelse\n    {{ $posts->links() }}\n</x-layout>",
          explanation: {
            ar: "مثال عملي: تخطيط بمكون وصفحة مقالات",
            en: "Practical example: A component layout and a posts page",
          },
          expectedOutput:
            "Rendered HTML with escaped titles and pagination links",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش هذا الكود في طبقة العرض؟",
            en: "Decision: where does this code live in the presentation layer?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هيكل صفحة متكرر",
                "مكون تخطيط `x-layout`",
                "تركيب وفتحات بلا وراثة هشة",
              ],
              cellsEn: [
                "Repeated page skeleton",
                "x-layout component",
                "Composition and slots, no fragile inheritance",
              ],
            },
            {
              cellsAr: [
                "حقل نموذج بخطأ وقيمة قديمة",
                "مكون حقل مجهول",
                "توحيد التسمية والخطأ في مكان واحد",
              ],
              cellsEn: [
                "Form field with error and old value",
                "Anonymous field component",
                "Label and error unified in one place",
              ],
            },
            {
              cellsAr: [
                "بيانات تحتاج استعلامًا",
                "المتحكم أو مكون كلاسي",
                "القالب يعرض، لا يستعلم",
              ],
              cellsEn: [
                "Data needing a query",
                "Controller or class component",
                "Templates present, never query",
              ],
            },
            {
              cellsAr: [
                "محتوى `HTML` من مستخدم",
                "مهرب `{{ }}` أو مطهّر موثوق",
                "الخام `{!! !!}` ثغرة `XSS`",
              ],
              cellsEn: [
                "User HTML content",
                "Escaped {{ }} or trusted sanitizer",
                "Raw {!! !!} is an XSS hole",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: التهريب افتراضي، الخام استثناء مبرر",
            en: "Security: escaping is default, raw is a justified exception",
          },
          body: {
            ar: "كل `{!! !!}` في مراجعة كود يحتاج تبريرًا مكتوبًا ومصدر محتوى موثوقًا مطهّرًا؛ غير ذلك ارفضه.",
            en: "Every {!! !!} in code review needs written justification and a trusted sanitized source; otherwise reject it.",
          },
        },
      },
      {
        title: {
          ar: "مكون حقل نموذج موحّد",
          en: "A unified form-field component",
        },
        paragraphs: {
          ar: [
            "مكون مجهول بخصائص: اسم وتسمية ونوع. يعيد القيمة القديمة (`old()`) بعد فشل تحقق، ويعرض خطأ الحقل، ويدمج سمات إضافية. نموذج كامل يصبح أسطرًا معدودة متناسقة.",
            "رمز `CSRF` (`@csrf`) إلزامي في كل نموذج `POST`؛ بدونه يرفض `Laravel` الطلب بـ`419`. و`@method('PUT')` يحاكي أفعالًا لا يدعمها نموذج `HTML`.",
          ],
          en: [
            "An anonymous component with props: name, label, type. It restores old input (old()) after failed validation, shows the field error, and merges extra attributes. A whole form becomes a few coherent lines.",
            "The CSRF token (@csrf) is mandatory in every POST form; without it Laravel rejects with 419. @method('PUT') spoofs verbs HTML forms cannot send.",
          ],
        },
        code: {
          language: "blade",
          snippet:
            '{{-- resources/views/components/text-field.blade.php --}}\n@props([\'name\', \'label\', \'type\' => \'text\'])\n<div>\n    <label for="{{ $name }}">{{ $label }}</label>\n    <input id="{{ $name }}" name="{{ $name }}" type="{{ $type }}"\n           value="{{ old($name) }}"\n           {{ $attributes->merge([\'class\' => \'input\']) }}>\n    @error($name) <p class="error">{{ $message }}</p> @enderror\n</div>\n\n{{-- usage --}}\n<form method="POST" action="{{ route(\'posts.store\') }}">\n    @csrf\n    <x-text-field name="title" label="Title" required />\n    <x-text-field name="slug" label="Slug" />\n    <button type="submit">Publish</button>\n</form>',
          explanation: {
            ar: "مثال عملي: مكون حقل نموذج موحّد",
            en: "Practical example: A unified form-field component",
          },
          expectedOutput:
            "Failed validation redisplays form with old values and errors",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رسالة الحالة نمط موحّد",
            en: "Tip: flash status is a unified pattern",
          },
          body: {
            ar: "اعرض `session('status')` في التخطيط مرة واحدة، فتصل كل إعادة توجيه برسالتها دون تكرار في الصفحات.",
            en: "Render session('status') once in the layout, so every redirect shows its message without per-page repetition.",
          },
        },
      },
      {
        title: {
          ar: "`Vite` في التطوير والإنتاج",
          en: "Vite in development and production",
        },
        paragraphs: {
          ar: [
            "في التطوير يعمل خادم `Vite` بجانب `Laravel` ويحقن تحديثات ساخنة؛ في الإنتاج تُبنى الأصول مرة وتُقدّم ثابتة ببصمة. لا ترفع `node_modules` ولا ملفات بناء يدويًا؛ خط النشر يبني.",
            "نقطة دخول واحدة `resources/js/app.js` تستورد `CSS` ومكتباتك؛ `Alpine.js` خيار خفيف لتفاعلات صغيرة داخل `Blade` قبل القفز لإطار كامل.",
          ],
          en: [
            "In development the Vite server runs beside Laravel injecting hot updates; in production assets build once and serve static with fingerprints. Never upload node_modules or hand-built files; the deploy pipeline builds.",
            "One entry resources/js/app.js imports CSS and your libraries; Alpine.js is a light option for small interactions inside Blade before jumping to a full framework.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npm install\nnpm run dev    # إعادة تحميل ساخنة أثناء تطوير\nnpm run build  # أصول إنتاج بأسماء ملفات مجزّأة\n\n# vite.config.js يسجل إضافة Laravel:\n# laravel({ input: ['resources/css/app.css', 'resources/js/app.js'], refresh: true })",
          explanation: {
            ar: "مثال عملي: `Vite` في التطوير والإنتاج",
            en: "Practical example: Vite in development and production",
          },
          expectedOutput:
            "build -> public/build/assets/app-[hash].css/js + manifest.json",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا منطق أعمال في القالب",
            en: "Warning: no business logic in templates",
          },
          body: {
            ar: "استعلام أو حساب سعر داخل `Blade` يخفي منطقًا عن الاختبار وإعادة الاستخدام؛ جهّز البيانات في المتحكم واعرض فقط.",
            en: "A query or price calculation inside Blade hides logic from testing and reuse; prepare data in the controller and only render.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: طباعة مدخلات مستخدم خامًا",
          en: "Mistake: printing user input raw",
        },
        body: {
          ar: "`{!! $comment->body !!}` يفتح `XSS` مخزّنًا يصيب كل زائر؛ اهرب دائمًا أو طهّر بمكتبة موثوقة.",
          en: "{!! $comment->body !!} opens stored XSS hitting every visitor; always escape or sanitize with a trusted library.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان `@csrf` أو القيمة القديمة",
          en: "Mistake: forgetting @csrf or old input",
        },
        body: {
          ar: "نموذج بلا رمز يُرفض بـ`419`، وبلا `old()` يفقد المستخدم إدخاله عند أول خطأ تحقق.",
          en: "A form without the token is rejected 419, and without old() users lose input at the first validation error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ هيكل الصفحة في كل قالب",
          en: "Mistake: copying the page skeleton into every template",
        },
        body: {
          ar: "تغيير التنقل يصبح عشرين تعديلًا؛ تخطيط مكون واحد وفتحات تحلها.",
          en: "Changing navigation becomes twenty edits; one layout component with slots solves it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مكون بطاقة مقال",
          en: "Exercise: a post-card component",
        },
        prompt: {
          ar: "ابنِ مكونًا مجهولًا يعرض عنوان مقال ومقتطفه ومؤلفه وتاريخه، واستخدمه في القائمة والبحث.",
          en: "Build an anonymous component rendering a post's title, excerpt, author, and date; use it in list and search.",
        },
        requirements: {
          ar: [
            "خاصية `post` مكتوبة عبر `@props`.",
            "كل المخرجات مهربة وروابط بالاسم.",
          ],
          en: ["A post prop via @props.", "All output escaped, links by name."],
        },
        hint: {
          ar: "مرّر النموذج كاملًا خاصية واحدة بدل خمس خصائص مفككة.",
          en: "Pass the whole model as one prop instead of five loose props.",
        },
        solution: {
          language: "blade",
          code: "{{-- resources/views/components/post-card.blade.php --}}\n@props(['post'])\n<article {{ $attributes->merge(['class' => 'card']) }}>\n    <h3><a href=\"{{ route('posts.show', $post) }}\">{{ $post->title }}</a></h3>\n    <p>{{ $post->excerpt }}</p>\n    <footer>{{ $post->author->name }} · {{ $post->created_at->diffForHumans() }}</footer>\n</article>\n\n{{-- usage: <x-post-card :post=\"$post\" /> --}}",
          explanation: {
            ar: "بطاقة واحدة متناسقة في كل مكان تظهر فيه المقالات.",
            en: "One coherent card everywhere posts appear.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تخطيط بوراثة ومكدس",
          en: "Exercise: inheritance layout with a stack",
        },
        prompt: {
          ar: "حوّل تخطيطًا لمكون إلى وراثة `@extends` مع مكدس سكربتات، وقارن التجربتين في فقرة.",
          en: "Convert a component layout to @extends inheritance with a scripts stack, and compare both in a paragraph.",
        },
        requirements: {
          ar: [
            "`@yield` للمحتوى و`@stack('scripts')` قبل إغلاق الجسم.",
            "مقارنة صادقة: تركيب مقابل وراثة.",
          ],
          en: [
            "@yield for content and @stack('scripts') before body close.",
            "An honest comparison: composition vs inheritance.",
          ],
        },
        hint: {
          ar: "المكونات تركيب، الوراثة تسلسل؛ جرّب كليهما لتختار بوعي.",
          en: "Components compose, inheritance hierarchies; try both to choose consciously.",
        },
        solution: {
          language: "blade",
          code: "{{-- layouts/app.blade.php --}}\n<body>\n    <main>@yield('content')</main>\n    @stack('scripts')\n</body>\n\n{{-- posts/show.blade.php --}}\n@extends('layouts.app')\n@section('content') <h1>{{ $post->title }}</h1> @endsection\n@push('scripts') <script>console.log('post page')</script> @endpush",
          explanation: {
            ar: "فهم عملي للنمطين ومتى تفضل أيًا منهما.",
            en: "Practical grasp of both patterns and when to prefer each.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`Blade` يترجم لـ`PHP` مخزّن، ويهرب المخرجات افتراضيًا ضد `XSS`.",
      "المكونات بخصائص وفتحات تبني واجهة متناسقة قابلة لإعادة الاستخدام.",
      "`@csrf` و`old()` و`@error` ثلاثية النماذج الآمنة المريحة.",
      "`Vite` إعادة تحميل ساخنة تطويرًا وبصمات ملفات إنتاجًا.",
      "القالب يعرض فقط؛ البيانات والمنطق في المتحكم والخدمات.",
    ],
    takeawaysEn: [
      "Blade compiles to cached PHP and escapes output by default against XSS.",
      "Components with props and slots build a coherent reusable UI.",
      "@csrf, old(), and @error are the safe, friendly form trio.",
      "Vite gives hot reload in development and fingerprinted files in production.",
      "Templates only present; data and logic live in controllers and services.",
    ],
    glossary: [
      {
        term: "Blade",
        definition: {
          ar: "محرك قوالب `Laravel` المترجم إلى `PHP` مخزّن.",
          en: "Laravel's template engine compiling to cached PHP.",
        },
      },
      {
        term: "Component",
        definition: {
          ar: "قطعة واجهة قابلة لإعادة الاستخدام بخصائص وفتحات.",
          en: "A reusable UI piece with props and slots.",
        },
      },
      {
        term: "Slot",
        definition: {
          ar: "فتحة محتوى يمررها مستخدم المكون إلى داخله.",
          en: "A content opening the component user passes inside.",
        },
      },
      {
        term: "Escaping",
        definition: {
          ar: "تهريب `HTML` في المخرجات لمنع حقن وسوم وسكربتات.",
          en: "Escaping HTML in output to prevent tag/script injection.",
        },
      },
      {
        term: "Vite",
        definition: {
          ar: "أداة بناء أصول الواجهة بإعادة تحميل ساخنة وبصمات إنتاج.",
          en: "The frontend asset builder with hot reload and production fingerprints.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي لهروب Blade: {{ }} مقابل {!! !!}\nfunction e(string $value): string\n{\n    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');\n}\n\n$comment = '<script>alert(\"xss\")</script> Nice post!';\necho 'Escaped: ', e($comment), PHP_EOL;\necho 'Raw    : ', $comment, PHP_EOL; // أبدًا بمدخل مستخدم\n\n$posts = [['title' => 'Hello <b>Laravel</b>'], ['title' => 'Blade & Vite']];\nforeach ($posts as $post) {\n    echo '<h2>', e($post['title']), '</h2>', PHP_EOL;\n}",
    quiz: [
      {
        questionAr:
          "تعليق مستخدم يُعرض بـ`{!! $comment->body !!}` وظهر تنبيه سكربت للزوار. التشخيص والعلاج؟",
        questionEn:
          "A user comment renders with {!! $comment->body !!} and visitors see a script alert. Diagnosis and cure?",
        optionsAr: [
          "مشكلة كاش؛ امسحه",
          "خطأ `Vite`؛ أعد البناء",
          "`XSS` مخزّن؛ اعرض مهربًا `{{ }}` أو طهّر بمكتبة موثوقة",
          "المتصفح قديم؛ حدّثه",
        ],
        optionsEn: [
          "A cache issue; clear it",
          "A Vite error; rebuild",
          "Stored XSS; render escaped {{ }} or sanitize with a trusted library",
          "Old browser; update it",
        ],
        answer: 2,
        explanationAr: "الخام مع مدخلات مستخدم ثغرة كلاسيكية.",
        explanationEn: "Raw output with user input is the classic hole.",
      },
      {
        questionAr: "نموذج `POST` يعيد `419 Page Expired` دائمًا. السبب الأرجح؟",
        questionEn:
          "A POST form always returns 419 Page Expired. The likeliest cause?",
        optionsAr: [
          "المسار غير معرّف",
          "قاعدة البيانات ممتلئة",
          "`Blade` غير مترجم",
          "غياب `@csrf` أو انتهاء جلسة الرمز",
        ],
        optionsEn: [
          "Route undefined",
          "Database full",
          "Blade not compiled",
          "Missing @csrf or an expired session token",
        ],
        answer: 3,
        explanationAr: "`419` بصمة فشل تحقق `CSRF` في `Laravel`.",
        explanationEn:
          "419 is Laravel's CSRF verification failure fingerprint.",
      },
      {
        questionAr:
          "هيكل صفحة وتنقل مكرران في عشرين قالبًا وتغيير بسيط صار مشروعًا. الحل البنيوي؟",
        questionEn:
          "Page skeleton and navigation duplicated in twenty templates; a small change became a project. The structural fix?",
        optionsAr: [
          "تخطيط مكون واحد بفتحات تستخدمه كل الصفحات",
          "بحث واستبدال أسرع",
          "نسخ القوالب لمجلد جديد",
          "إيقاف التنقل",
        ],
        optionsEn: [
          "One layout component with slots used by all pages",
          "Faster search-and-replace",
          "Copy templates to a new folder",
          "Remove navigation",
        ],
        answer: 0,
        explanationAr: "التركيب بالمكونات يلغي التكرار البنيوي.",
        explanationEn: "Component composition removes structural duplication.",
      },
      {
        questionAr:
          "في الإنتاج تغيّر `CSS` لكن المتصفحات تعرض القديم. كيف يحل `Vite` هذا؟",
        questionEn:
          "In production CSS changed but browsers show the old. How does Vite solve this?",
        optionsAr: [
          "بإيقاف كاش المتصفح نهائيًا",
          "بملفات ببصمة تجزئة يتغير اسمها مع المحتوى",
          "بإعادة تشغيل الخادم",
          "بتضمين `CSS` داخل `HTML` دائمًا",
        ],
        optionsEn: [
          "By disabling browser cache forever",
          "With hash-fingerprinted filenames changing with content",
          "By restarting the server",
          "By always inlining CSS in HTML",
        ],
        answer: 1,
        explanationAr: "البصمة تجعل الرابط جديدًا عند تغير المحتوى فيُجلب فورًا.",
        explanationEn:
          "The fingerprint makes a new URL when content changes, fetched immediately.",
      },
    ],
  },
  {
    slug: "laravel-migrations-eloquent-basics",
    titleAr: "الهجرات و`Eloquent` الأساسي: مخطط كشيفرة ونماذج واستعلامات معبّرة",
    titleEn:
      "Migrations and Eloquent basics: schema as code, models, and expressive queries",
    summaryAr:
      "الهجرات (`Migrations`) مخطط قاعدة بيانات كشيفرة مرقّمة قابلة للتراجع والمشاركة عبر `Git`، و`Eloquent` طبقة سجل نشط تجعل كل جدول نموذجًا وكل صف كائنًا باستعلامات معبّرة متسلسلة. مع المصانع (`Factories`) والبذور (`Seeders`) تبني بيانات اختبار وتطوير واقعية. نبني هنا طبقة بيانات مدونة: هجرات بمفاتيح وفهارس وقيود، نموذج بحقول قابلة للإسناد وتحويلات ونطاقات استعلام، وعمليات `CRUD` وترقيم صفحات وحذف ناعم.",
    summaryEn:
      "Migrations are database schema as versioned, reversible code shared through Git, and Eloquent is an Active Record layer making each table a model and each row an object with expressive chained queries. With factories and seeders you build realistic test and development data. Here we build a blog data layer: migrations with keys, indexes, and constraints, a model with fillable fields, casts, and query scopes, plus CRUD, pagination, and soft deletes.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/eloquent",
    prerequisitesAr: [
      "`SQL` أساسي: جداول ومفاتيح وفهارس من كورس `PHP`/`PDO`.",
      "متحكمات ومسارات الدرسين السابقين.",
      "فكرة السجل النشط مقابل مستودع البيانات.",
    ],
    prerequisitesEn: [
      "Basic SQL: tables, keys, indexes from the PHP/PDO course.",
      "Controllers and routes from the previous lessons.",
      "The Active Record idea versus a data repository.",
    ],
    objectivesAr: [
      "كتابة هجرات بمفاتيح أجنبية وفهارس وقيود وتراجع آمن.",
      "تعريف نموذج `Eloquent`: إسناد جماعي وتحويلات وطوابع وحذف ناعم.",
      "استعلامات متسلسلة: تصفية وترتيب وترقيم وتجميع.",
      "نطاقات استعلام محلية وعالمية بوعي بمخاطرها.",
      "مصانع وبذور لبيانات تطوير واختبار واقعية.",
    ],
    objectivesEn: [
      "Write migrations with foreign keys, indexes, constraints, and safe rollback.",
      "Define an Eloquent model: mass assignment, casts, timestamps, soft deletes.",
      "Chained queries: filtering, ordering, pagination, aggregation.",
      "Local and global query scopes, aware of their risks.",
      "Factories and seeders for realistic development and test data.",
    ],
    explanationAr: [
      "الهجرة ملف `PHP` بترتيب زمني يصف تغيير مخطط: إنشاء جدول أو عمود أو فهرس، ودالة تراجع تعكسه. تُحفظ في `Git` فيتطابق مخطط كل مطوّر وبيئة نشر بتشغيل `php artisan migrate`، وجدول `migrations` يتتبع المنفّذ. القاعدة الذهبية: هجرة نُشرت لا تُعدّل؛ التصحيح هجرة جديدة، لأن بيئات أخرى نفّذت القديمة فعلًا. المفاتيح الأجنبية بقيود حذف (`cascadeOnDelete`/`restrictOnDelete`) تحمي السلامة المرجعية على مستوى قاعدة البيانات لا الشيفرة فقط.",
      "`Eloquent` سجل نشط: النموذج يمثل جدولًا وصفًا معًا، فيقرأ الاستعلام كجملة: `Post::where('published', true)->latest()->paginate(10)`. الاتفاقيات تختصر: اسم الجدول جمع اسم النموذج، والمفتاح `id`، وطابعا `created_at`/`updated_at` تلقائيان. الحقول القابلة للإسناد الجماعي (`$fillable`) قائمة بيضاء تحمي من إسناد حقول حساسة ك`is_admin` من طلب ملغوم — درس أمان لا تفصيل شكلي.",
      "التحويلات (`Casts`) تترجم بين قاعدة البيانات و`PHP`: تاريخ يصبح `Carbon`، و`JSON` يصبح مصفوفة، وحالة تصبح تعداد `Enum` مكتوبًا. نطاقات الاستعلام (`Scopes`) تغلّف شروطًا متكررة (`published()`) في مكان واحد؛ المحلية صريحة عند الاستدعاء، والعالمية تطبق دائمًا وتناسب الحذف الناعم والعزل متعدد المستأجرين لكنها تخفي سلوكًا يجب توثيقه. الحذف الناعم (`SoftDeletes`) يعلّم الصف محذوفًا بدل إزالته، قابلًا للاستعادة والتدقيق.",
      "المصانع (`Factories`) تولّد نماذج ببيانات وهمية واقعية بحالات (`states`) كمنشور/مسودة، والبذور (`Seeders`) تزرع بيانات بداية أو تجريبية. معًا يجعلان التطوير والاختبار والعرض فوريًا بلا إدخال يدوي، واختبارات الوحدة الثالثة تعتمد عليهما. الفهارس قرار أداء واعٍ: عمود يُصفّى أو يُرتّب أو يُربط كثيرًا يستحق فهرسًا، وكل فهرس يكلف كتابة ومساحة — قِس قبل أن تفهرس كل شيء.",
    ],
    explanationEn: [
      "A migration is a timestamped PHP file describing a schema change—create a table, column, or index—with a rollback reversing it. Committed to Git, every developer and deployment schema matches by running php artisan migrate, tracked in the migrations table. The golden rule: a deployed migration is never edited; the fix is a new migration, because other environments already ran the old one. Foreign keys with delete constraints (cascadeOnDelete/restrictOnDelete) protect referential integrity at the database level, not just in code.",
      "Eloquent is Active Record: the model represents table and row together, so queries read as sentences: Post::where('published', true)->latest()->paginate(10). Conventions abbreviate: table name is the model's plural, key is id, created_at/updated_at timestamps are automatic. Mass-assignable fields ($fillable) are a whitelist protecting against assigning sensitive fields like is_admin from a crafted request—a security lesson, not a formality.",
      "Casts translate between database and PHP: a date becomes Carbon, JSON becomes an array, a status becomes a typed Enum. Query scopes wrap repeated conditions (published()) in one place; local scopes are explicit at call sites, global scopes always apply and suit soft deletes and multi-tenancy but hide behavior that must be documented. Soft deletes mark a row deleted instead of removing it, restorable and auditable.",
      "Factories generate models with realistic fake data and states like published/draft, and seeders plant starter or demo data. Together they make development, testing, and demos instant without manual entry, and unit three's tests depend on them. Indexes are a conscious performance decision: a column filtered, ordered, or joined often deserves one, and each index costs writes and space—measure before indexing everything.",
    ],
    sections: [
      {
        title: {
          ar: "هجرة مقالات بمفاتيح وفهارس",
          en: "A posts migration with keys and indexes",
        },
        paragraphs: {
          ar: [
            "اقرأ المخطط كعقد: مؤلف مفتاح أجنبي مقيد الحذف، و`slug` فريد مفهرس، وحالة تعداد نصي، وحذف ناعم وطوابع. كل قرار هنا يحمي سلامة أو أداء لاحقًا.",
            "`foreignId()->constrained()` يختصر مفتاحًا أجنبيًا باتفاقية الاسم؛ عدّل سلوك الحذف صراحة حسب معنى العلاقة.",
          ],
          en: [
            "Read the schema as a contract: author foreign key with restricted delete, unique indexed slug, string status, soft deletes and timestamps. Each decision protects later integrity or performance.",
            "foreignId()->constrained() abbreviates a foreign key by naming convention; set delete behavior explicitly by the relation's meaning.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// database/migrations/xxxx_create_posts_table.php\nuse Illuminate\\Database\\Migrations\\Migration;\nuse Illuminate\\Database\\Schema\\Blueprint;\nuse Illuminate\\Support\\Facades\\Schema;\n\nreturn new class extends Migration\n{\n    public function up(): void\n    {\n        Schema::create('posts', function (Blueprint $table) {\n            $table->id();\n            $table->foreignId('author_id')->constrained('users')\n                ->restrictOnDelete();\n            $table->string('title');\n            $table->string('slug')->unique();\n            $table->text('body');\n            $table->string('status')->default('draft')->index();\n            $table->timestamp('published_at')->nullable();\n            $table->softDeletes();\n            $table->timestamps();\n        });\n    }\n\n    public function down(): void\n    {\n        Schema::dropIfExists('posts');\n    }\n};",
          explanation: {
            ar: "مثال عملي: هجرة مقالات بمفاتيح وفهارس",
            en: "Practical example: A posts migration with keys and indexes",
          },
          expectedOutput:
            "php artisan migrate -> posts table created with FK + indexes",
        },
        table: {
          title: {
            ar: "قرار: قيد قاعدة بيانات أم تحقق شيفرة؟",
            en: "Decision: database constraint or code validation?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بريد فريد لكل مستخدم",
                "قيد `unique` + تحقق",
                "القاعدة تحمي حتى مع سباق طلبات",
              ],
              cellsEn: [
                "Unique email per user",
                "unique constraint + validation",
                "The DB protects even under request races",
              ],
            },
            {
              cellsAr: [
                "عنوان مقال مطلوب",
                "تحقق طلب + `not null`",
                "تجربة مستخدم ورسالة واضحة، والقاعدة شبكة أمان",
              ],
              cellsEn: [
                "Required post title",
                "Request validation + not null",
                "User experience and clear message; DB as safety net",
              ],
            },
            {
              cellsAr: [
                "حذف مؤلف له مقالات",
                "`restrictOnDelete` أو حذف ناعم",
                "منع يتامى أو فقدان محتوى صامت",
              ],
              cellsEn: [
                "Deleting an author with posts",
                "restrictOnDelete or soft delete",
                "Prevent orphans or silent content loss",
              ],
            },
            {
              cellsAr: [
                "حالة مقال من قائمة ثابتة",
                "تعداد `Enum` + تحويل",
                "أنواع آمنة في الشيفرة وقيم مقيدة",
              ],
              cellsEn: [
                "Post status from a fixed list",
                "Enum + cast",
                "Type-safe in code, constrained values",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: هجرة منشورة لا تُعدّل",
            en: "Warning: a deployed migration is never edited",
          },
          body: {
            ar: "تعديل هجرة نفّذتها بيئة أخرى يفرّع المخططات صامتًا؛ أضف هجرة تصحيح جديدة دائمًا.",
            en: "Editing a migration another environment ran silently forks schemas; always add a corrective migration.",
          },
        },
      },
      {
        title: {
          ar: "نموذج بتحويلات ونطاق وحذف ناعم",
          en: "A model with casts, a scope, and soft deletes",
        },
        paragraphs: {
          ar: [
            "النموذج يعلن عقده: حقول قابلة للإسناد، وتحويل حالة لتعداد وتاريخ لـ`Carbon`، ونطاق منشور يعيد استخدامه كل استعلام قائمة.",
            "سمة `SoftDeletes` تجعل `delete()` تعليمًا لا إزالة، والاستعلامات تستبعد المحذوف تلقائيًا حتى `withTrashed()`.",
          ],
          en: [
            "The model declares its contract: fillable fields, status cast to an enum and date to Carbon, and a published scope every listing query reuses.",
            "The SoftDeletes trait makes delete() a mark, not removal, and queries exclude trashed automatically until withTrashed().",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\ndeclare(strict_types=1);\n\nnamespace App\\Models;\n\nuse App\\Enums\\PostStatus;\nuse Illuminate\\Database\\Eloquent\\Builder;\nuse Illuminate\\Database\\Eloquent\\Model;\nuse Illuminate\\Database\\Eloquent\\SoftDeletes;\n\nfinal class Post extends Model\n{\n    use SoftDeletes;\n\n    protected $fillable = ['title', 'slug', 'body', 'status', 'published_at'];\n\n    protected function casts(): array\n    {\n        return [\n            'status' => PostStatus::class,\n            'published_at' => 'datetime',\n        ];\n    }\n\n    public function scopePublished(Builder $query): Builder\n    {\n        return $query->where('status', PostStatus::Published)\n            ->whereNotNull('published_at');\n    }\n}\n\n// Usage:\n$posts = Post::published()->latest('published_at')->paginate(10);",
          explanation: {
            ar: "مثال عملي: نموذج بتحويلات ونطاق وحذف ناعم",
            en: "Practical example: A model with casts, a scope, and soft deletes",
          },
          expectedOutput:
            "Paginated published posts; $post->status is a PostStatus enum",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: `$fillable` قائمة بيضاء لا شكلية",
            en: "Security: $fillable is a whitelist, not formality",
          },
          body: {
            ar: "إسناد جماعي بلا قائمة بيضاء يسمح لطلب ملغوم بتعيين `is_admin`؛ لا تستخدم `$guarded = []` في نماذج حساسة.",
            en: "Mass assignment without a whitelist lets a crafted request set is_admin; never use $guarded = [] on sensitive models.",
          },
        },
      },
      {
        title: {
          ar: "مصنع وبذرة لبيانات واقعية",
          en: "A factory and seeder for realistic data",
        },
        paragraphs: {
          ar: [
            "المصنع يعرّف شكل نموذج وهمي وحالاته؛ البذرة تزرع مؤلفًا ومقالات منشورة ومسودات لعرض وتطوير فوريين.",
            "في الاختبارات يبني المصنع بيانات كل حالة بسطر، فيبقى الاختبار مقروءًا ومركّزًا على سلوكه.",
          ],
          en: [
            "The factory defines a fake model's shape and states; the seeder plants an author with published posts and drafts for instant demo and development.",
            "In tests the factory builds each case's data in one line, keeping the test readable and focused on behavior.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// database/factories/PostFactory.php\nnamespace Database\\Factories;\n\nuse App\\Enums\\PostStatus;\nuse Illuminate\\Database\\Eloquent\\Factories\\Factory;\nuse Illuminate\\Support\\Str;\n\nfinal class PostFactory extends Factory\n{\n    public function definition(): array\n    {\n        $title = fake()->sentence();\n        return [\n            'title' => $title,\n            'slug' => Str::slug($title).'-'.fake()->unique()->numberBetween(1, 99999),\n            'body' => fake()->paragraphs(3, true),\n            'status' => PostStatus::Draft,\n        ];\n    }\n\n    public function published(): static\n    {\n        return $this->state(fn () => [\n            'status' => PostStatus::Published,\n            'published_at' => now(),\n        ]);\n    }\n}\n\n// DatabaseSeeder: User::factory()->has(Post::factory()->published()->count(10), 'posts')->create();",
          explanation: {
            ar: "مثال عملي: مصنع وبذرة لبيانات واقعية",
            en: "Practical example: A factory and seeder for realistic data",
          },
          expectedOutput:
            "php artisan db:seed -> author with 10 published posts",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `migrate:fresh --seed` صديق التطوير",
            en: "Tip: migrate:fresh --seed is a development friend",
          },
          body: {
            ar: "يعيد بناء قاعدة التطوير من الصفر ببيانات بذرة في ثوانٍ؛ لا تشغّله على إنتاج أبدًا فهو يمسح كل شيء.",
            en: "Rebuilds the dev database from scratch with seed data in seconds; never run it on production—it wipes everything.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: إسناد جماعي مفتوح",
          en: "Mistake: open mass assignment",
        },
        body: {
          ar: "`$guarded = []` مع `create($request->all())` يدعو لتعيين حقول حساسة؛ قائمة بيضاء وبيانات متحقق منها فقط.",
          en: "$guarded = [] with create($request->all()) invites setting sensitive fields; whitelist and validated data only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل هجرة منشورة",
          en: "Mistake: editing a deployed migration",
        },
        body: {
          ar: "بيئات نفّذتها لن ترى تعديلك فيتفرع المخطط؛ هجرة جديدة للتصحيح دائمًا.",
          en: "Environments that ran it never see your edit, forking the schema; always a new corrective migration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعلامات بلا ترقيم على قوائم كبيرة",
          en: "Mistake: unpaginated queries on large lists",
        },
        body: {
          ar: "`Post::all()` على مئة ألف صف ينهك الذاكرة والصفحة؛ رقّم أو جزّئ (`chunk`) حسب الحاجة.",
          en: "Post::all() on a hundred thousand rows exhausts memory and page; paginate or chunk as needed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هجرة تعليقات",
          en: "Exercise: a comments migration",
        },
        prompt: {
          ar: "أنشئ جدول تعليقات بمفتاحي مقال ومؤلف وسلوك حذف مبرر لكل منهما وفهرس مناسب.",
          en: "Create a comments table with post and author keys, justified delete behavior for each, and a suitable index.",
        },
        requirements: {
          ar: [
            "حذف مقال يحذف تعليقاته، حذف مؤلف يُقيّد أو يُنعّم.",
            "فهرس على مفتاح المقال لاستعلامات القائمة.",
          ],
          en: [
            "Deleting a post cascades its comments; deleting an author restricts or soft-deletes.",
            "An index on the post key for listing queries.",
          ],
        },
        hint: {
          ar: "اسأل عن كل علاقة: ماذا يجب أن يحدث للأبناء عند حذف الأب؟",
          en: "Ask per relation: what should happen to children when the parent dies?",
        },
        solution: {
          language: "php",
          code: "<?php\nSchema::create('comments', function (Blueprint $table) {\n    $table->id();\n    $table->foreignId('post_id')->constrained()->cascadeOnDelete();\n    $table->foreignId('author_id')->constrained('users')->restrictOnDelete();\n    $table->text('body');\n    $table->timestamps();\n    $table->index(['post_id', 'created_at']);\n});",
          explanation: {
            ar: "سلامة مرجعية تحرسها قاعدة البيانات نفسها.",
            en: "Referential integrity guarded by the database itself.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نطاق بحث وترقيم",
          en: "Exercise: a search scope with pagination",
        },
        prompt: {
          ar: "أضف نطاق `search` يصفّي العنوان والجسم عند وجود مصطلح، واستخدمه مرقّمًا مع الحفاظ على سلسلة الاستعلام.",
          en: "Add a search scope filtering title and body when a term exists; use it paginated preserving the query string.",
        },
        requirements: {
          ar: [
            "نطاق لا يغيّر الاستعلام عند مصطلح فارغ.",
            "`withQueryString()` على روابط الترقيم.",
          ],
          en: [
            "A scope leaving the query unchanged for an empty term.",
            "withQueryString() on pagination links.",
          ],
        },
        hint: {
          ar: "`when()` داخل النطاق يبني شرطًا اختياريًا نظيفًا.",
          en: "when() inside the scope builds a clean optional condition.",
        },
        solution: {
          language: "php",
          code: "<?php\npublic function scopeSearch(Builder $query, ?string $term): Builder\n{\n    return $query->when($term, fn (Builder $q) => $q->where(\n        fn (Builder $w) => $w->where('title', 'like', \"%{$term}%\")\n            ->orWhere('body', 'like', \"%{$term}%\")\n    ));\n}\n\n// $posts = Post::published()->search($request->query('q'))\n//     ->latest()->paginate(10)->withQueryString();",
          explanation: {
            ar: "بحث اختياري نظيف بلا فروع في المتحكم.",
            en: "Clean optional search with no controller branches.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الهجرات مخطط كشيفرة مرقّمة؛ المنشورة لا تُعدّل أبدًا.",
      "`Eloquent` سجل نشط باتفاقيات تختصر الاستعلام والحفظ.",
      "`$fillable` قائمة بيضاء أمنية ضد الإسناد الجماعي الملغوم.",
      "التحويلات والنطاقات والحذف الناعم تجعل النموذج عقدًا واضحًا.",
      "المصانع والبذور بيانات واقعية فورية للتطوير والاختبار.",
    ],
    takeawaysEn: [
      "Migrations are schema as versioned code; deployed ones are never edited.",
      "Eloquent is Active Record with conventions abbreviating query and save.",
      "$fillable is a security whitelist against crafted mass assignment.",
      "Casts, scopes, and soft deletes make the model a clear contract.",
      "Factories and seeders give instant realistic data for dev and tests.",
    ],
    glossary: [
      {
        term: "Migration",
        definition: {
          ar: "ملف يصف تغيير مخطط قابلًا للتنفيذ والتراجع بترتيب زمني.",
          en: "A file describing an executable, reversible schema change in time order.",
        },
      },
      {
        term: "Active Record",
        definition: {
          ar: "نمط يمثل فيه النموذج جدولًا وصفًا ويحمل استعلاماته وحفظه.",
          en: "A pattern where the model represents table and row, carrying queries and saving.",
        },
      },
      {
        term: "Cast",
        definition: {
          ar: "تحويل تلقائي بين قيمة قاعدة البيانات ونوع `PHP`.",
          en: "Automatic conversion between a database value and a PHP type.",
        },
      },
      {
        term: "Query Scope",
        definition: {
          ar: "شرط استعلام متكرر مغلف باسم قابل لإعادة الاستخدام.",
          en: "A repeated query condition wrapped in a reusable name.",
        },
      },
      {
        term: "Factory",
        definition: {
          ar: "مولّد نماذج ببيانات وهمية واقعية وحالات.",
          en: "A generator of models with realistic fake data and states.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي لاستعلام متسلسل بأسلوب Eloquent.\nfinal class Query\n{\n    public function __construct(private array $rows) {}\n\n    public function where(string $key, mixed $value): static\n    {\n        return new static(array_values(array_filter(\n            $this->rows, fn(array $r): bool => $r[$key] === $value\n        )));\n    }\n\n    public function latest(string $key): static\n    {\n        $rows = $this->rows;\n        usort($rows, fn(array $a, array $b): int => $b[$key] <=> $a[$key]);\n        return new static($rows);\n    }\n\n    public function titles(): array\n    {\n        return array_column($this->rows, 'title');\n    }\n}\n\n$posts = new Query([\n    ['title' => 'Draft One', 'status' => 'draft', 'at' => 3],\n    ['title' => 'Hello Laravel', 'status' => 'published', 'at' => 2],\n    ['title' => 'Eloquent Basics', 'status' => 'published', 'at' => 5],\n]);\n\necho implode(', ', $posts->where('status', 'published')->latest('at')->titles()), PHP_EOL;",
    quiz: [
      {
        questionAr:
          "طلب ملغوم أرسل `is_admin=1` مع التسجيل فصار المستخدم مديرًا. الثغرة والعلاج؟",
        questionEn:
          "A crafted request sent is_admin=1 at registration and the user became admin. The hole and cure?",
        optionsAr: [
          "كاش قديم؛ امسحه",
          "هجرة ناقصة؛ أعدها",
          "`Blade` مهرب؛ عطّله",
          "إسناد جماعي مفتوح؛ `$fillable` قائمة بيضاء وبيانات متحقق منها فقط",
        ],
        optionsEn: [
          "Stale cache; clear it",
          "Missing migration; rerun it",
          "Blade escaping; disable it",
          "Open mass assignment; $fillable whitelist and validated data only",
        ],
        answer: 3,
        explanationAr: "القائمة البيضاء تحدد ما يُسند جماعيًا أبدًا.",
        explanationEn: "The whitelist defines what may ever be mass-assigned.",
      },
      {
        questionAr:
          "عدّلت هجرة منشورة لإضافة عمود، فعمل محليًا وانكسر الإنتاج. لماذا؟",
        questionEn:
          "You edited a deployed migration to add a column; locally it worked, production broke. Why?",
        optionsAr: [
          "بيئة نفّذت الهجرة لا تعيد تنفيذها؛ التصحيح هجرة جديدة",
          "الإنتاج أبطأ",
          "العمود يحتاج فهرسًا",
          "`Git` لم يدفع الملف",
        ],
        optionsEn: [
          "An environment that ran it never reruns it; fixes are new migrations",
          "Production is slower",
          "The column needs an index",
          "Git did not push the file",
        ],
        answer: 0,
        explanationAr: "الهجرات سجل تاريخي؛ التاريخ لا يُعاد كتابته.",
        explanationEn: "Migrations are history; history is not rewritten.",
      },
      {
        questionAr:
          "صفحة قائمة تنهار ذاكرة مع نمو المقالات لعشرات الآلاف. الإصلاح الأول؟",
        questionEn:
          "A listing page runs out of memory as posts grow to tens of thousands. The first fix?",
        optionsAr: [
          "زيادة ذاكرة `PHP` فقط",
          "ترقيم صفحات `paginate` بدل `all()`",
          "حذف مقالات قديمة",
          "تعطيل الطوابع الزمنية",
        ],
        optionsEn: [
          "Only raise PHP memory",
          "Paginate instead of all()",
          "Delete old posts",
          "Disable timestamps",
        ],
        answer: 1,
        explanationAr: "لا تجلب ما لا تعرضه؛ الترقيم عقد القوائم.",
        explanationEn:
          "Never fetch what you do not display; pagination is the listing contract.",
      },
      {
        questionAr:
          "حذفت مؤلفًا فبقيت مقالاته بلا مؤلف وكسرت الصفحات. الوقاية البنيوية؟",
        questionEn:
          "You deleted an author and their posts remained authorless, breaking pages. The structural prevention?",
        optionsAr: [
          "فحص يدوي قبل كل حذف",
          "إخفاء المؤلف في القالب",
          "مفتاح أجنبي بقيد حذف مقيد أو حذف ناعم",
          "نسخ اسم المؤلف في المقال",
        ],
        optionsEn: [
          "Manual check before each delete",
          "Hide the author in the template",
          "Foreign key with restrict delete or soft deletes",
          "Copy the author name into the post",
        ],
        answer: 2,
        explanationAr: "السلامة المرجعية تُفرض في قاعدة البيانات لا بالانتباه.",
        explanationEn:
          "Referential integrity is enforced in the database, not by vigilance.",
      },
    ],
  },
];
