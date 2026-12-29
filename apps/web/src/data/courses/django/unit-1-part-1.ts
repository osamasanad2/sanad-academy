import type { CourseLesson } from "@/data/course-types";

export const djangoUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "django-mvt-architecture-project-setup",
    titleAr: "معمارية Django ونمط `MVT` وإنشاء المشروع الأول",
    titleEn:
      "Django architecture, the MVT pattern, and creating your first project",
    summaryAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): محتوى هذا الكورس مكتوب على Django 5.x وأمثلته مثبّتة عليه عمدًا لتوافق الدروس، وأحدث إصدار رسمي هو Django 6.1.4؛ سلسلة 5.2 LTS ما تزال مدعومة بدعم موسّع حتى أبريل 2028، و6.0 حتى أبريل 2027، و6.1 حتى ديسمبر 2027. لمشروع جديد خارج الكورس استخدم أحدث إصدار رسمي وراجع ملاحظات إصداره. مدخل هندسي إلى Django 5.x: لماذا يوصف بأنه إطار «بطاريات مضمّنة» (`Batteries Included`)، وكيف يوزّع نمط `Model-View-Template` المسؤوليات بين البيانات ومنطق الطلب والعرض، وكيف تسافر دورة الطلب والاستجابة (`Request/Response Cycle`) عبر `Middleware` وموجّه الروابط (`URL Resolver`) والعرض (`View`) والقالب (`Template`)، ثم إنشاء مشروع حقيقي ببيئة افتراضية (`Virtual Environment`) وتثبيت مضبوط الإصدار وتشغيل خادم التطوير والتحقق من سلامة الإعداد بأوامر `manage.py`.",
    summaryEn:
      "Version notice (checked 29 December 2026): this course was written on Django 5.x and its examples are deliberately pinned to it for lesson consistency; the latest official release is Django 6.1.4. The 5.2 LTS series remains under extended support until April 2028, 6.0 until April 2027, and 6.1 until December 2027. For a new project outside the course, use the latest official release and read its release notes. An engineering introduction to Django 5.x: why it is called a batteries-included framework, how the Model-View-Template pattern divides responsibility between data, request logic, and presentation, how the request/response cycle travels through middleware, the موجّه الروابط, the view, and the template, then creating a real project with a virtual environment, a version-pinned install, the development server, and `manage.py` health checks.",
    duration: "120 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/intro/overview/",
    prerequisitesAr: [
      "إتقان أساسيات Python من مسار Python: الدوال والأصناف (`class`) والقواميس والوحدات (`Modules`) والبيئات الافتراضية (`venv`).",
      "فهم عام لبروتوكول `HTTP`: الطلب (`Request`) والاستجابة (`Response`) والمناهج `GET` و`POST` ورموز الحالة مثل `200` و`404`.",
      "القدرة على استخدام الطرفية (`Terminal`) وإنشاء المجلدات وتشغيل أوامر Python من سطر الأوامر.",
    ],
    prerequisitesEn: [
      "Python fundamentals from the Python track: functions, classes, dictionaries, modules, and virtual environments (`venv`).",
      "A general grasp of HTTP: requests, responses, the `GET` and `POST` methods, and status codes such as `200` and `404`.",
      "Comfort with the terminal: creating directories and running Python commands from the command line.",
    ],
    objectivesAr: [
      "شرح فلسفة Django «بطاريات مضمّنة» وتمييز ما يوفره الإطار جاهزًا (المصادقة والإدارة و`ORM` والنماذج) عمّا يبقى مسؤوليتك.",
      "تتبّع دورة طلب كاملة من `Middleware` إلى `URL Resolver` إلى `View` إلى `Template` وعودة الاستجابة.",
      "التمييز الدقيق بين `Project` و`App` ولماذا يُقسّم المشروع الواحد إلى تطبيقات قابلة لإعادة الاستخدام.",
      "إنشاء بيئة افتراضية وتثبيت Django 5.x بإصدار مضبوط وتوليد مشروع بـ`django-admin startproject`.",
      "تشغيل خادم التطوير والتحقق من الإعداد بأوامر `check` و`migrate` وفهم دور `manage.py`.",
    ],
    objectivesEn: [
      "Explain Django's batteries-included philosophy and distinguish what the framework ships (auth, admin, ORM, forms) from what remains your job.",
      "Trace a complete request cycle from middleware to the موجّه الروابط to the view to the template and back as a response.",
      "Distinguish precisely between a project and an app, and why one project is split into reusable apps.",
      "Create a virtual environment, install a pinned Django 5.x, and generate a project with `django-admin startproject`.",
      "Run the development server and verify the setup with `check` and `migrate`, understanding the role of `manage.py`.",
    ],
    explanationAr: [
      "Django إطار ويب مكتوب بـPython وُلد في غرف أخبار صحفية، وما زال يحمل بصمة ذلك الأصل: السرعة في بناء مواقع غنية بالمحتوى والبيانات دون التضحية بالانضباط الهندسي. يوصف بأنه إطار «بطاريات مضمّنة» (`Batteries Included`) لأنه يأتي بمعظم ما يحتاجه تطبيق ويب حقيقي جاهزًا ومُختبَرًا: طبقة تعيين كائني علائقي (`ORM`) للتعامل مع قواعد البيانات، ونظام مصادقة وصلاحيات (`Authentication and Permissions`)، ولوحة إدارة (`Admin`) تُولّد تلقائيًا من نماذجك، ومحرك قوالب (`Template Engine`)، ونظام نماذج وتحقق (`Forms and Validation`)، وحماية مدمجة من هجمات شائعة مثل `CSRF` وحقن `SQL` و`XSS`. المقايضة واضحة: تكسب سرعة واتساقًا وأمانًا افتراضيًا، مقابل الالتزام باتفاقيات الإطار بدل اختراع بنيتك الخاصة من الصفر؛ وهي مقايضة رابحة في أغلب مشاريع الأعمال، ولهذا اختارت أكاديمية سند Django لبناء واجهتها البرمجية (`API`) مع Django Ninja.",
      "يوزّع Django المسؤوليات وفق نمط **`Model-View-Template` (`MVT`)**، وهو قريب من نمط `MVC` الشهير لكن بتسميات مختلفة تربك القادمين من أطر أخرى: فالـ**`Model`** هو طبقة البيانات التي تعرّف الجداول والعلاقات وقواعد سلامة البيانات، والـ**`View`** في Django ليس واجهة العرض بل هو منطق معالجة الطلب الذي يستقبل `HttpRequest` ويعيد `HttpResponse` (أي ما يسميه `MVC` المتحكم `Controller`)، والـ**`Template`** هو ملف العرض الذي يمزج `HTML` بمتغيرات ووسوم منطقية محدودة عمدًا. هذا الفصل ليس تجميليًا: حين يبقى منطق الأعمال في النماذج والخدمات، وتبقى العروض رقيقة تنسّق بين الطلب والبيانات، والقوالب خالية من الاستعلامات والقرارات المعقدة، يصبح الكود قابلًا للاختبار وإعادة الاستخدام، ويستطيع مصمم الواجهة تعديل القالب دون لمس منطق البيانات.",
      "لفهم أي إطار ويب، تتبّع طلبًا واحدًا من البداية إلى النهاية. حين يطلب المتصفح الصفحة `/courses/` يصل الطلب إلى خادم التطوير أو خادم `WSGI`/`ASGI` في الإنتاج، فيبني Django كائن `HttpRequest` ويمرّره عبر سلسلة **الوسائط (`Middleware`)**: مكونات تعترض كل طلب واستجابة لمهام عرضية مثل الجلسات (`Sessions`) وحماية `CSRF` والمصادقة وضغط المحتوى. بعدها يفحص **موجّه الروابط (`URL Resolver`)** أنماط `urlpatterns` بالترتيب حتى يجد النمط المطابق، فيستدعي الـ`View` المرتبط به ممرّرًا أي معاملات ملتقطة من المسار. يستعلم العرض من النماذج عبر `ORM`، ويجهّز سياقًا (`Context`) من البيانات، ثم يرسم القالب إلى نص `HTML` داخل `HttpResponse` تعود عبر الوسائط بالاتجاه المعاكس إلى المتصفح. كل درس في هذه الوحدة يعمّق حلقة واحدة من هذه السلسلة.",
      "أخيرًا، ميّز بين مفهومين يختلطان على كل مبتدئ: **المشروع (`Project`)** هو حاوية الإعدادات العامة للموقع كله (ملف `settings.py` والروابط الجذرية ونقطتا دخول `WSGI`/`ASGI`)، بينما **التطبيق (`App`)** وحدة وظيفية مكتملة بذاتها داخل المشروع (مثل `courses` أو `accounts`) تضم نماذجها وعروضها وقوالبها واختباراتها، ويمكن نظريًا نقلها إلى مشروع آخر. المشروع الواحد يضم تطبيقات كثيرة، والتطبيق الجيد يركّز على مجال واحد. وعمليًا، لا تبدأ أبدًا بتثبيت Django عالميًا على جهازك؛ بل أنشئ بيئة افتراضية لكل مشروع وثبّت إصدارًا مضبوطًا (`Django>=5.1,<6.0` كما في مشروع الأكاديمية) حتى يعمل الكود نفسه على جهازك وخادم الإنتاج وجهاز زميلك دون مفاجآت إصدارات.",
    ],
    explanationEn: [
      "Django is a Python web framework born in newspaper newsrooms, and it still carries that origin's fingerprint: speed at building content- and data-rich sites without sacrificing engineering discipline. It is called **batteries included** because it ships most of what a real web application needs, ready and battle-tested: an object-relational mapper (`ORM`) for databases, authentication and permissions, an admin site generated automatically from your models, a template engine, forms and validation, and built-in protection against common attacks such as CSRF, SQL injection, and XSS. The trade-off is explicit: you gain speed, consistency, and secure defaults in exchange for following the framework's conventions instead of inventing your own structure from scratch. That trade wins in most business projects, which is why Sanad Academy chose Django (with Django Ninja) for its API.",
      "Django divides responsibility using the **Model-View-Template (MVT)** pattern, a close cousin of the famous MVC pattern with different names that confuse newcomers from other frameworks. The **Model** is the data layer defining tables, relationships, and data-integrity rules. The **View** in Django is not the presentation layer; it is the request-handling logic that receives an `HttpRequest` and returns an `HttpResponse`—what MVC calls the controller. The **Template** is the presentation file mixing HTML with variables and deliberately limited logic tags. This separation is not cosmetic: when business logic lives in models and services, views stay thin coordinators between request and data, and templates contain no queries or complex decisions, the code becomes testable and reusable, and a designer can edit templates without touching data logic.",
      "To understand any web framework, trace one request end to end. When the browser requests `/courses/`, the request reaches the development server (or a WSGI/ASGI server in production), Django builds an `HttpRequest` object and passes it through the **middleware** chain: components that intercept every request and response for cross-cutting concerns such as sessions, CSRF protection, authentication, and content compression. Next, the **موجّه الروابط** checks `urlpatterns` in order until it finds a match, then calls the associated view, passing any parameters captured from the path. The view queries models through the ORM, prepares a **context** of data, and renders a template into HTML inside an `HttpResponse`, which travels back through the middleware in reverse to the browser. Every lesson in this unit deepens one link of that chain.",
      "Finally, distinguish two concepts every beginner confuses: a **project** is the container of site-wide configuration (`settings.py`, the root URLconf, and the WSGI/ASGI entry points), while an **app** is a self-contained functional unit inside the project (such as `courses` or `accounts`) holding its own models, views, templates, and tests, theoretically portable to another project. One project contains many apps, and a good app focuses on a single domain. Practically, never install Django globally on your machine; create a virtual environment per project and install a pinned version range (`Django>=5.1,<6.0`, as in the Academy project) so the same code runs identically on your machine, a teammate's machine, and production, with no version surprises.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Django؟",
            "en": "From zero, no background 1: what is Django?"
          },
          "paragraphs": {
            "ar": [
              "إطار Python لبناء مواقع وخلفية كاملة بسرعة وأمان، مع قاعدة بيانات ولوحة إدارة جاهزة.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Django خطوة بخطوة",
            "en": "From zero 2: set up Django tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Python ثم أنشئ بيئة افتراضية python -m venv .venv وفعّلها، ثم pip install django وأنشئ مشروعًا بـ django-admin startproject mysite ثم python manage.py runserver. ثبّت VS Code.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Django",
            "en": "From zero 3: your first practical success in Django"
          },
          "paragraphs": {
            "ar": [
              "افتح الرابط المحلي الذي يطبعه الخادم وسترى صفحة نجاح التثبيت؛ هذا Hello World الخاص بـDjango.",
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
              "الترتيب المنطقي الذي يتبعه هذا الكورس: Python من الصفر ثم HTML ثم صفحات Django وروابطها ثم النماذج وقاعدة البيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "إنشاء المشروع: بيئة افتراضية وتثبيت مضبوط وخادم التطوير",
          en: "Creating the project: virtual environment, pinned install, and the dev server",
        },
        paragraphs: {
          ar: [
            "تبدأ كل بداية صحيحة بعزل التبعيات: أنشئ مجلد المشروع، ثم بيئة افتراضية بـ`python -m venv .venv` وفعّلها، ثم ثبّت Django ضمن نطاق إصدار صريح لا «أحدث إصدار مهما كان». النطاق `Django>=5.1,<6.0` يعني: اقبل أي إصدار من سلسلة 5.x ولا تقفز تلقائيًا إلى 6.0 الذي قد يكسر واجهات برمجية. سجّل التبعيات في `requirements.txt` أو `pyproject.toml` من اليوم الأول؛ فالمشروع الذي لا يستطيع زميلك تشغيله بأمر واحد مشروع ناقص التوثيق مهما كان كوده جميلًا. بعد التثبيت يولّد الأمر `django-admin startproject config .` هيكل المشروع في المجلد الحالي (لاحظ النقطة الأخيرة التي تمنع إنشاء مجلد متداخل زائد)، ويسمّي حزمة الإعدادات `config` وهو اسم شائع يجعل نية المجلد واضحة.",
            "ثم تأتي خطوتان ينساهما كثيرون: تشغيل `python manage.py migrate` لإنشاء جداول التطبيقات المدمجة (المستخدمون والجلسات والصلاحيات) في قاعدة `SQLite` الافتراضية، وتشغيل `python manage.py check` للتحقق من سلامة الإعدادات قبل أول تشغيل. بعدها يطلق `python manage.py runserver` خادم تطوير يعيد تحميل الكود تلقائيًا عند كل تعديل ويعرض صفحات أخطاء تفصيلية؛ وهو خادم تطوير فقط، لا يصلح للإنتاج أبدًا لأنه غير مُصمّم للأداء ولا للأمان ولا لتحمّل الأحمال. افتح `http://127.0.0.1:8000/` لترى صفحة الترحيب التي تؤكد أن السلسلة كلها تعمل.",
          ],
          en: [
            "Every sound start isolates dependencies: create the project folder, create a virtual environment with `python -m venv .venv`, activate it, then install Django within an explicit version range rather than 'whatever is latest'. The range `Django>=5.1,<6.0` means: accept any 5.x release, but never jump automatically to 6.0, which may break APIs. Record dependencies in `requirements.txt` or `pyproject.toml` from day one; a project a teammate cannot run with one command is under-documented no matter how beautiful its code is. After installing, `django-admin startproject config .` generates the project skeleton in the current directory (note the trailing dot, which prevents a redundant nested folder) and names the configuration package `config`, a common name that makes the folder's purpose obvious.",
            "Then come two steps many forget: `python manage.py migrate` to create the built-in apps' tables (users, sessions, permissions) in the default SQLite database, and `python manage.py check` to verify the configuration before first run. After that, `python manage.py runserver` launches a development server that auto-reloads code on every change and shows detailed error pages; it is a development server only and must never serve production, since it is built neither for performance, security, nor load. Open `http://127.0.0.1:8000/` to see the welcome page confirming the whole chain works.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# 1) أنشئ مجلد المشروع وادخله
mkdir sanad-django && cd sanad-django

# 2) بيئة معزولة (Python 3.12+)
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# 3) تثبيت مضبوط الإصدار: أي Django 5.x، ولا قفزة تلقائية إلى 6.0 أبدًا
python -m pip install --upgrade pip
python -m pip install "Django>=5.1,<6.0"
python -m pip freeze > requirements.txt

# 4) ولّد هيكل المشروع في المجلد الحالي
django-admin startproject config .

# 5) أنشئ الجداول المدمجة، تحقق من الإعدادات، شغّل خادم التطوير
python manage.py migrate
python manage.py check
python manage.py runserver        # http://127.0.0.1:8000/`,
          explanation: {
            ar: "تسلسل الإنشاء الكامل من العزل إلى التشغيل؛ لاحظ أن `pip freeze` يوثّق الإصدارات الدقيقة المثبتة فعلًا، وأن النقطة في `startproject config .` تمنع مجلدًا متداخلًا زائدًا.",
            en: "The complete creation sequence from isolation to running; note that `pip freeze` records the exact installed versions, and the dot in `startproject config .` prevents a redundant nested folder.",
          },
          expectedOutput: `Operations to perform:
  Apply all migrations: admin, auth, contenttypes, sessions
Running migrations:
  Applying contenttypes.0001_initial... OK
  Applying auth.0001_initial... OK
  Applying admin.0001_initial... OK
  Applying sessions.0001_initial... OK
System check identified no issues (0 silenced).
Watching for file changes with StatReloader
Starting development server at http://127.0.0.1:8000/`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خادم التطوير ليس خادم إنتاج",
            en: "Warning: the development server is not a production server",
          },
          body: {
            ar: "أمر `runserver` مريح محليًا لكنه غير آمن وغير فعّال تحت الحمل الحقيقي، ولم يُختبر أمنيًا كخادم عام. في الإنتاج يُشغَّل Django خلف خادم `WSGI` مثل `Gunicorn` أو `ASGI` مثل `Uvicorn` مع خادم عكسي (`Reverse Proxy`)، وهو موضوع وحدة النشر لاحقًا.",
            en: "`runserver` is convenient locally but unsafe and inefficient under real load, and it has not been security-audited as a public server. In production Django runs behind a WSGI server such as Gunicorn or an ASGI server such as Uvicorn with a reverse proxy—a topic for the deployment unit later.",
          },
        },
      },
      {
        title: {
          ar: "تشريح الهيكل المولّد ودور `manage.py`",
          en: "Anatomy of the generated skeleton and the role of `manage.py`",
        },
        paragraphs: {
          ar: [
            "يولّد `startproject` هيكلًا صغيرًا مقصودًا: ملف `manage.py` في الجذر هو واجهة سطر الأوامر لكل مهام المشروع (التشغيل والهجرات وإنشاء التطبيقات والمستخدمين)، ويعمل لأنه يضبط متغير البيئة `DJANGO_SETTINGS_MODULE` ليشير إلى `config.settings` قبل تنفيذ أي أمر. داخل حزمة `config` تجد `settings.py` (كل إعدادات المشروع)، و`urls.py` (الروابط الجذرية التي توزّع الطلبات على التطبيقات)، و`wsgi.py` و`asgi.py` (نقطتا الدخول لخوادم الإنتاج المتزامنة وغير المتزامنة). فهم هذا الهيكل من اليوم الأول يمنع الخطأ الشائع: وضع منطق التطبيق داخل حزمة الإعدادات بدل إنشاء تطبيق مستقل لكل مجال وظيفي.",
            "إنشاء أول تطبيق يتم بـ`python manage.py startapp courses` فيولّد مجلدًا فيه `models.py` و`views.py` و`admin.py` و`apps.py` ومجلد `migrations`. لكن التطبيق لا يعمل بمجرد وجود مجلده؛ يجب تسجيله في قائمة `INSTALLED_APPS` داخل `settings.py` حتى يعرف Django بوجوده فيحمّل نماذجه وقوالبه وأوامره. هذه الخطوة المنسية هي سبب نصف أخطاء «الجدول غير موجود» و«القالب غير موجود» عند المبتدئين. ولاحظ أن التطبيقات المدمجة (`admin` و`auth` و`sessions` وغيرها) مسجلة أصلًا في القائمة نفسها؛ فتطبيقاتك وتطبيقات الإطار تُعامل بالآلية ذاتها تمامًا.",
          ],
          en: [
            "`startproject` generates a deliberately small skeleton: `manage.py` at the root is the command-line interface for every project task (running, migrations, creating apps and users), and it works because it sets the `DJANGO_SETTINGS_MODULE` environment variable to `config.settings` before executing any command. Inside the `config` package you find `settings.py` (all project configuration), `urls.py` (the root URLconf distributing requests to apps), and `wsgi.py`/`asgi.py` (entry points for synchronous and asynchronous production servers). Understanding this skeleton from day one prevents the common mistake of putting application logic inside the configuration package instead of creating a separate app per functional domain.",
            "Your first app is created with `python manage.py startapp courses`, generating a folder with `models.py`, `views.py`, `admin.py`, `apps.py`, and a `migrations` package. But an app does not work merely because its folder exists; it must be registered in `INSTALLED_APPS` inside `settings.py` so Django loads its models, templates, and commands. Forgetting this step causes half of all beginner 'table does not exist' and 'template does not exist' errors. Note that the built-in apps (`admin`, `auth`, `sessions`, and friends) are registered in that same list; your apps and the framework's apps are treated by exactly the same mechanism.",
          ],
        },
        code: {
          language: "python",
          snippet: `# هيكل المشروع بعد: django-admin startproject config .
# sanad-django/
#   manage.py            <- نقطة دخول سطر الأوامر لكل مهام المشروع
#   requirements.txt     <- التبعيات مضبوطة الإصدار
#   config/
#     __init__.py
#     settings.py        <- كل إعدادات المشروع
#     urls.py            <- موجّه الروابط الجذري
#     wsgi.py            <- نقطة دخول الإنتاج المتزامنة
#     asgi.py            <- نقطة دخول الإنتاج غير المتزامنة
#   courses/             <- يُنشأ بـ: python manage.py startapp courses
#     models.py  views.py  admin.py  apps.py  migrations/

# config/settings.py (مقتطف) - register your app or Django ignores it
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "courses",  # <-- تطبيقك: دون هذا السطر لا وجود له
]

# ما يفعله manage.py قبل تشغيل أي أمر:
#   os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")`,
          explanation: {
            ar: "الهيكل المولّد كاملًا مع خطوة التسجيل الحاسمة في `INSTALLED_APPS`؛ تطبيقاتك وتطبيقات Django المدمجة تمر بالآلية نفسها.",
            en: "The full generated skeleton with the critical registration step in `INSTALLED_APPS`; your apps and Django's built-in apps go through the same mechanism.",
          },
          expectedOutput: `$ python manage.py startapp courses
$ python manage.py check
System check identified no issues (0 silenced).`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ التطبيقات بأسماء مجالات لا بأسماء تقنية",
            en: "Tip: name apps after domains, not technologies",
          },
          body: {
            ar: "اسم مثل `courses` أو `billing` يصف مجالًا وظيفيًا يبقى مفهومًا بعد سنوات، بينما `utils` أو `core` يتحول سريعًا إلى مكبّ لكل شيء. اسأل: «ما المسؤولية الواحدة لهذا التطبيق؟» فإن لم تستطع الإجابة بجملة واحدة فهو كبير أكثر من اللازم أو مقسّم خطأ.",
            en: "A name like `courses` or `billing` describes a functional domain that stays understandable for years, while `utils` or `core` quickly becomes a dumping ground for everything. Ask: 'What is this app's one responsibility?' If you cannot answer in one sentence, it is too big or split wrongly.",
          },
        },
      },
      {
        title: {
          ar: "دورة الطلب والاستجابة خطوة بخطوة",
          en: "The request/response cycle step by step",
        },
        paragraphs: {
          ar: [
            "حين يصل طلب `GET /courses/` يبني Django كائن `HttpRequest` يحمل المنهج والمسار والترويسات والكوكيز وبيانات المستخدم بعد المصادقة، ثم يمرّره عبر `Middleware` بالترتيب المعرّف في الإعدادات: `SecurityMiddleware` ثم `SessionMiddleware` ثم `CommonMiddleware` ثم `CsrfViewMiddleware` ثم `AuthenticationMiddleware` وغيرها. كل وسيط يستطيع تعديل الطلب أو إيقافه مبكرًا باستجابة جاهزة (كرفض طلب `POST` بلا رمز `CSRF`). بعد الوسائط يطابق `URL Resolver` المسار مع `urlpatterns` من الأعلى إلى الأسفل ويتوقف عند أول تطابق، فيستدعي العرض المرتبط. العرض يستعلم ويقرر ويرسم، ثم تعود الاستجابة عبر الوسائط بالترتيب المعاكس لتُضاف إليها ترويسات أمان أو تُضغط أو تُسجّل.",
            "فهم هذه الدورة هو أداة التشخيص الأولى عند أي عطل: صفحة `404` تعني أن الموجّه لم يجد نمطًا مطابقًا (أو أن العرض رفع `Http404`)، وخطأ `403` على نموذج يعني غالبًا أن وسيط `CSRF` رفض الطلب، وصفحة خطأ خادم `500` مع تتبّع (`Traceback`) في وضع التطوير تشير إلى استثناء داخل العرض أو النموذج أو القالب. وبدل التخمين العشوائي، اسأل دائمًا: في أي مرحلة من السلسلة توقّف الطلب؟ الجدول التالي يلخّص المراحل ومسؤولية كل منها وخطأها النموذجي، واحفظه مرجعًا طوال الوحدة.",
          ],
          en: [
            "When a `GET /courses/` request arrives, Django builds an `HttpRequest` carrying the method, path, headers, cookies, and (after authentication) the user, then passes it through middleware in the order defined in settings: `SecurityMiddleware`, `SessionMiddleware`, `CommonMiddleware`, `CsrfViewMiddleware`, `AuthenticationMiddleware`, and more. Each middleware may modify the request or short-circuit it with a ready response (such as rejecting a POST without a CSRF token). After middleware, the موجّه الروابط matches the path against `urlpatterns` top to bottom and stops at the first match, calling the associated view. The view queries, decides, and renders; then the response travels back through middleware in reverse order to gain security headers, compression, or logging.",
            "Understanding this cycle is your first diagnostic tool for any failure: a 404 means the resolver found no matching pattern (or the view raised `Http404`), a 403 on a form usually means the CSRF middleware rejected the request, and a 500 with a traceback in development points to an exception inside the view, model, or template. Instead of random guessing, always ask: at which stage of the chain did the request stop? The table below summarizes each stage, its responsibility, and its typical failure—keep it as a reference throughout the unit.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - أنحف عرض ممكن: طلب يدخل واستجابة تخرج
from django.http import HttpRequest, HttpResponse


def course_list(request: HttpRequest) -> HttpResponse:
    # دروس لاحقة تستبدل هذا النص بقالب واستعلام ORM.
    return HttpResponse("<h1>Sanad Academy courses</h1>")


# config/urls.py - موجّه الروابط الجذري: أول نمط مطابق يفوز
from django.contrib import admin
from django.urls import path

from courses.views import course_list

urlpatterns = [
    path("admin/", admin.site.urls),
    path("courses/", course_list, name="course-list"),
]

# رحلة الطلب لـ GET /courses/ :
#   browser -> middleware chain -> موجّه الروابط -> course_list()
#           -> HttpResponse -> البرمجيات الوسيطة (عكسيًا) -> المتصفح`,
          explanation: {
            ar: "أبسط عرض ممكن وربطه في الروابط الجذرية؛ كل درس لاحق يستبدل جزءًا من هذه الصورة البسيطة بطبقة حقيقية (قالب، نموذج، نموذج إدخال).",
            en: "The simplest possible view wired into the root URLconf; each later lesson replaces part of this simple picture with a real layer (template, model, form).",
          },
          expectedOutput: `$ curl -i http://127.0.0.1:8000/courses/
HTTP/1.1 200 OK
Content-Type: text/html; charset=utf-8

<h1>Sanad Academy courses</h1>`,
        },
        table: {
          title: {
            ar: "مراحل دورة الطلب والاستجابة ومسؤولية كل مرحلة",
            en: "Request/response cycle stages and each stage's responsibility",
          },
          headers: {
            ar: ["المرحلة", "المسؤولية", "الخطأ النموذجي عند الفشل"],
            en: ["Stage", "Responsibility", "Typical failure symptom"],
          },
          rows: [
            {
              cellsAr: [
                "`Middleware` (دخولًا)",
                "الجلسات والمصادقة وحماية `CSRF` وترويسات الأمان",
                "`403 Forbidden` على نماذج `POST`",
              ],
              cellsEn: [
                "Middleware (inbound)",
                "Sessions, authentication, CSRF protection, security headers",
                "403 Forbidden on POST forms",
              ],
            },
            {
              cellsAr: [
                "`URL Resolver`",
                "مطابقة المسار مع `urlpatterns` بالترتيب واختيار العرض",
                "`404 Not Found` رغم وجود العرض",
              ],
              cellsEn: [
                "موجّه الروابط",
                "Match the path against `urlpatterns` in order and pick the view",
                "404 Not Found despite the view existing",
              ],
            },
            {
              cellsAr: [
                "`View`",
                "منطق الطلب: الاستعلام والقرار وتجهيز السياق",
                "`500` مع تتبّع استثناء في وضع التطوير",
              ],
              cellsEn: [
                "View",
                "Request logic: query, decide, prepare the context",
                "500 with an exception traceback in development",
              ],
            },
            {
              cellsAr: [
                "`Template`",
                "رسم `HTML` من السياق دون منطق أعمال",
                "`TemplateDoesNotExist` أو متغير فارغ صامت",
              ],
              cellsEn: [
                "Template",
                "Render HTML from the context with no business logic",
                "TemplateDoesNotExist or a silently empty variable",
              ],
            },
            {
              cellsAr: [
                "`Middleware` (خروجًا)",
                "ترويسات الاستجابة والضغط والتسجيل",
                "غياب ترويسة أمان متوقعة",
              ],
              cellsEn: [
                "Middleware (outbound)",
                "Response headers, compression, logging",
                "A missing expected security header",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء `MVT` مقابل `MVC`",
            en: "Note: MVT names versus MVC names",
          },
          body: {
            ar: "إذا جئت من إطار `MVC` فترجم ذهنيًا: عرض Django هو المتحكم، وقالب Django هو العرض، والنموذج هو النموذج في الحالين. الخلط بين التسميتين سبب شائع لوضع منطق الأعمال في القوالب خطأً.",
            en: "If you come from an MVC framework, translate mentally: Django's view is the controller, Django's template is the view, and the model is the model in both. Confusing the names is a common cause of business logic mistakenly landing in templates.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تثبيت Django عالميًا أو دون ضبط إصدار",
          en: "Installing Django globally or without a version pin",
        },
        body: {
          ar: "التثبيت العالمي يخلط تبعيات مشاريع مختلفة على الجهاز نفسه، والتثبيت بلا نطاق إصدار يعني أن إعادة التثبيت بعد أشهر قد تجلب إصدارًا رئيسيًا كاسرًا. اعزل كل مشروع في `.venv` وثبّت بنطاق صريح مثل `Django>=5.1,<6.0` وسجّله في ملف تبعيات.",
          en: "Global installs mix different projects' dependencies on one machine, and an unpinned install means reinstalling months later may pull a breaking major release. Isolate each project in `.venv`, install with an explicit range such as `Django>=5.1,<6.0`, and record it in a dependency file.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إنشاء التطبيق ونسيان تسجيله في `INSTALLED_APPS`",
          en: "Creating an app but forgetting to register it in `INSTALLED_APPS`",
        },
        body: {
          ar: "مجلد التطبيق وحده لا يعني شيئًا لـDjango؛ دون التسجيل لن تُحمّل نماذجه ولا قوالبه ولا أوامره، وستطارد أخطاء «غير موجود» مضللة. اجعل التسجيل الخطوة التالية مباشرة لأمر `startapp` دائمًا.",
          en: "An app folder alone means nothing to Django; without registration its models, templates, and commands are never loaded, and you will chase misleading 'does not exist' errors. Always make registration the immediate next step after `startapp`.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "ترك `DEBUG=True` أو تشغيل `runserver` في الإنتاج",
          en: "Leaving `DEBUG=True` or running `runserver` in production",
        },
        body: {
          ar: "وضع التصحيح يعرض صفحات أخطاء تكشف الإعدادات والشيفرة والمتغيرات لأي زائر، وخادم التطوير غير مُصمّم أمنيًا للإنترنت العام. الإنتاج يعني `DEBUG=False` وخادم `WSGI`/`ASGI` حقيقيًا وإعدادات أمان صريحة، كما في وحدة النشر.",
          en: "Debug mode shows error pages exposing settings, code, and variables to any visitor, and the development server is not security-designed for the public internet. Production means `DEBUG=False`, a real WSGI/ASGI server, and explicit security settings, as covered in the deployment unit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "إنشاء مشروع الأكاديمية وتطبيقه الأول",
          en: "Create the Academy project and its first app",
        },
        prompt: {
          ar: "أنشئ مشروع Django جديدًا باسم حزمة إعدادات `config` داخل مجلد فارغ، مع بيئة افتراضية وتثبيت مضبوط، ثم أنشئ تطبيق `courses` وسجّله، وشغّل الفحوص والهجرات وخادم التطوير حتى ترى صفحة الترحيب.",
          en: "Create a new Django project with a `config` settings package in an empty folder, with a virtual environment and pinned install, then create and register a `courses` app, and run checks, migrations, and the dev server until you see the welcome page.",
        },
        requirements: {
          ar: [
            "بيئة افتراضية مفعّلة وتثبيت `Django>=5.1,<6.0` موثّق في `requirements.txt`.",
            "تطبيق `courses` مسجل في `INSTALLED_APPS` وفحص `check` نظيف.",
            "هجرات مطبّقة وخادم تطوير يستجيب على المنفذ `8000`.",
          ],
          en: [
            "An activated virtual environment and a `Django>=5.1,<6.0` install recorded in `requirements.txt`.",
            "A `courses` app registered in `INSTALLED_APPS` with a clean `check`.",
            "Migrations applied and the dev server responding on port 8000.",
          ],
        },
        hint: {
          ar: "النقطة الأخيرة في `startproject config .` تمنع المجلد المتداخل؛ وإن ظهر خطأ «لا توجد وحدة باسم courses» فالتسجيل أو مكان التشغيل هو المشكلة.",
          en: "The trailing dot in `startproject config .` prevents the nested folder; if you see 'No module named courses', registration or your working directory is the problem.",
        },
        solution: {
          language: "bash",
          code: `mkdir sanad-django && cd sanad-django
python3 -m venv .venv && source .venv/bin/activate
python -m pip install "Django>=5.1,<6.0"
python -m pip freeze > requirements.txt
django-admin startproject config .
python manage.py startapp courses
# حرّر config/settings.py: أضف "courses" إلى INSTALLED_APPS
python manage.py migrate
python manage.py check
python manage.py runserver`,
          explanation: {
            ar: "التسلسل الكامل؛ الخطوة اليدوية الوحيدة هي إضافة `courses` إلى `INSTALLED_APPS` بين إنشاء التطبيق والهجرات.",
            en: "The complete sequence; the only manual step is adding `courses` to `INSTALLED_APPS` between creating the app and migrating.",
          },
        },
      },
      {
        title: {
          ar: "أول عرض وربطه بمسار مسمّى",
          en: "Your first view wired to a named route",
        },
        prompt: {
          ar: "اكتب عرضًا يعيد صفحة ترحيب نصية بسيطة، واربطه بالمسار الجذري `` ومسار `courses/` معًا باسمين مختلفين، ثم تحقق بـ`curl` من رمز الحالة والمحتوى، وجرّب مسارًا غير موجود لتلاحظ سلوك `404`.",
          en: "Write a view returning a simple welcome page, wire it to both the root path and `courses/` under two different names, then verify status code and content with `curl`, and try a nonexistent path to observe 404 behavior.",
        },
        requirements: {
          ar: [
            "عرض يستقبل `HttpRequest` ويعيد `HttpResponse`.",
            "مساران مسمّيان في `config/urls.py` دون كسر مسار `admin/`.",
            "تحقق فعلي بـ`curl -i` من `200` ومن `404` لمسار مجهول.",
          ],
          en: [
            "A view receiving `HttpRequest` and returning `HttpResponse`.",
            "Two named routes in `config/urls.py` without breaking the `admin/` route.",
            "Real `curl -i` verification of a 200 and of a 404 for an unknown path.",
          ],
        },
        hint: {
          ar: 'المسار الجذري يُكتب `path("", ...)` بسلسلة فارغة؛ والموجّه يتوقف عند أول نمط مطابق فانتبه للترتيب.',
          en: 'The root path is written `path("", ...)` with an empty string; the resolver stops at the first matching pattern, so mind the order.',
        },
        solution: {
          language: "python",
          code: `# courses/views.py
from django.http import HttpRequest, HttpResponse


def home(request: HttpRequest) -> HttpResponse:
    return HttpResponse("<h1>Welcome to Sanad Academy</h1>")


# config/urls.py
from django.contrib import admin
from django.urls import path

from courses.views import home

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", home, name="home"),
    path("courses/", home, name="course-list"),
]

# Verify:
#   curl -i http://127.0.0.1:8000/          -> 200 OK
#   curl -i http://127.0.0.1:8000/courses/  -> 200 OK
#   curl -i http://127.0.0.1:8000/nope/     -> 404 Not Found`,
          explanation: {
            ar: "عرض واحد يخدم مسارين مسمّيين؛ التسمية منذ الآن تجعل توليد الروابط لاحقًا بـ`reverse` ممكنًا دون كتابة المسارات يدويًا.",
            en: "One view serving two named routes; naming them now makes later URL generation with `reverse` possible without hard-coding paths.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Django إطار «بطاريات مضمّنة»: مصادقة وإدارة و`ORM` وقوالب ونماذج وحماية مدمجة مقابل الالتزام باتفاقياته.",
      "نمط `MVT`: النموذج للبيانات، والعرض لمنطق الطلب (متحكم `MVC`)، والقالب للعرض فقط دون منطق أعمال.",
      "دورة الطلب: `Middleware` ثم `URL Resolver` ثم `View` ثم `Template` ثم عودة الاستجابة عبر الوسائط معكوسة.",
      "المشروع حاوية إعدادات، والتطبيق وحدة وظيفية مسجلة في `INSTALLED_APPS` وإلا فهي غير موجودة عمليًا.",
      "ابدأ دائمًا ببيئة افتراضية وتثبيت مضبوط النطاق وملف تبعيات، ولا تستخدم `runserver` في الإنتاج أبدًا.",
    ],
    takeawaysEn: [
      "Django is batteries included: auth, admin, ORM, templates, forms, and built-in protection in exchange for following its conventions.",
      "The MVT pattern: model for data, view for request logic (MVC's controller), template for presentation only with no business logic.",
      "The request cycle: middleware, then موجّه الروابط, then view, then template, then the response back through middleware in reverse.",
      "A project is a configuration container; an app is a functional unit registered in `INSTALLED_APPS`, otherwise it effectively does not exist.",
      "Always start with a virtual environment, a range-pinned install, and a dependency file, and never use `runserver` in production.",
    ],
    glossary: [
      {
        term: "Batteries Included",
        definition: {
          ar: "وصف إطار يوفر معظم احتياجات تطبيق الويب جاهزة ومُختبَرة: مصادقة وإدارة و`ORM` وقوالب ونماذج وحماية.",
          en: "A framework shipping most web-app needs ready and tested: auth, admin, ORM, templates, forms, and protection.",
        },
      },
      {
        term: "MVT",
        definition: {
          ar: "نمط Django المعماري: `Model` للبيانات و`View` لمنطق الطلب و`Template` للعرض.",
          en: "Django's architectural pattern: Model for data, View for request logic, Template for presentation.",
        },
      },
      {
        term: "Middleware",
        definition: {
          ar: "مكونات تعترض كل طلب واستجابة لمهام عرضية كالجلسات والمصادقة وحماية `CSRF`.",
          en: "Components intercepting every request and response for cross-cutting concerns like sessions, auth, and CSRF protection.",
        },
      },
      {
        term: "URL Resolver",
        definition: {
          ar: "آلية مطابقة مسار الطلب مع أنماط `urlpatterns` بالترتيب لاختيار العرض المناسب.",
          en: "The mechanism matching a request path against `urlpatterns` in order to choose the right view.",
        },
      },
      {
        term: "App",
        definition: {
          ar: "وحدة وظيفية مكتملة داخل المشروع تضم نماذجها وعروضها وقوالبها، وتُسجّل في `INSTALLED_APPS`.",
          en: "A self-contained functional unit inside a project with its own models, views, and templates, registered in `INSTALLED_APPS`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-mvt-demo.py - تتبّع طلبًا واحدًا عبر طبقات Django
# (محاكاة مفاهيمية: لا حاجة لتثبيت Django لتشغيل هذا الملف)
from dataclasses import dataclass, field


@dataclass
class Request:
    method: str
    path: str
    user: str = "anonymous"
    headers: dict = field(default_factory=dict)


@dataclass
class Response:
    status: int
    body: str
    headers: dict = field(default_factory=dict)


def security_middleware(request: Request) -> Response | None:
    if request.path.startswith("/admin") and request.user == "anonymous":
        return Response(403, "Login required")
    return None  # تابع النزول في السلسلة


def course_list_view(request: Request) -> Response:
    courses = ["Django", "Node.js", "Python"]  # لاحقًا: استعلام ORM
    items = "".join(f"<li>{name}</li>" for name in courses)
    return Response(200, f"<h1>Courses</h1><ul>{items}</ul>")


ROUTES = {"/courses/": course_list_view}


def handle(request: Request) -> Response:
    blocked = security_middleware(request)          # البرمجيات الوسيطة (دخول)
    if blocked:
        return blocked
    view = ROUTES.get(request.path)                 # موجّه الروابط
    response = view(request) if view else Response(404, "Not Found")
    response.headers["X-Content-Type-Options"] = "nosniff"  # البرمجيات الوسيطة (خروج)
    return response


for req in [Request("GET", "/courses/"), Request("GET", "/nope/"),
            Request("GET", "/admin/", user="anonymous")]:
    res = handle(req)
    print(req.method, req.path, "->", res.status, res.body[:40])

# Output:
# GET /courses/ -> 200 <h1>Courses</h1><ul><li>Django</li>...
# GET /nope/ -> 404 Not Found
# GET /admin/ -> 403 Login required`,
    quiz: [
      {
        questionAr:
          "فريق يبني منصة دورات ويحتاج مصادقة ولوحة إدارة و`ORM` ونماذج تحقق بسرعة، لكنه يخشى «قيود» إطار كبير. ما التقييم الهندسي الأصح لاختيار Django؟",
        questionEn:
          "A team building a course platform needs auth, an admin panel, an ORM, and validation forms quickly, but fears the 'constraints' of a big framework. What is the soundest engineering assessment of choosing Django?",
        optionsAr: [
          "Django غير مناسب لأنه لا يوفر مصادقة ولا إدارة ويجب بناؤهما يدويًا",
          "Django مناسب لأن «بطارياته المضمّنة» تغطي هذه الاحتياجات بمكونات مُختبَرة وآمنة افتراضيًا، مقابل الالتزام باتفاقياته بدل بناء كل طبقة من الصفر",
          "الأفضل كتابة إطار خاص بالفريق لتجنب أي اتفاقيات خارجية",
          "Django مناسب فقط للمواقع الثابتة ولا يصلح للتطبيقات ذات البيانات",
        ],
        optionsEn: [
          "Django does not fit because it provides no auth or admin and both must be hand-built",
          "Django fits because its batteries included cover these needs with tested, secure-by-default components, in exchange for following its conventions instead of building every layer from scratch",
          "Writing a team-specific framework is best to avoid any external conventions",
          "Django suits only static sites and cannot handle data-driven applications",
        ],
        answer: 1,
        explanationAr:
          "قيمة Django هنا هي المكونات الجاهزة المُختبَرة أمنيًا؛ الادعاء بغياب المصادقة والإدارة عكس الواقع، وبناء إطار خاص يضاعف المخاطر والكلفة، وDjango مصمم أصلًا لمواقع غنية بالبيانات لا للثابتة فقط.",
        explanationEn:
          "Django's value here is its ready, security-tested components; claiming auth and admin are absent reverses reality, building a private framework multiplies risk and cost, and Django was designed for data-rich sites, not only static ones.",
      },
      {
        questionAr:
          "مطوّر قادم من إطار `MVC` وضع استعلامات قاعدة البيانات وقرارات صلاحيات معقدة داخل ملفات القوالب لأن «العرض مسؤول عن العرض». ما الخطأ وما الصواب في Django؟",
        questionEn:
          "A developer from an MVC framework put database queries and complex permission decisions inside template files because 'the view is responsible for presentation'. What is wrong, and what is correct in Django?",
        optionsAr: [
          "في `MVT` العرض (`View`) هو منطق الطلب والقرارات والقالب للعرض فقط؛ الاستعلامات والصلاحيات مكانها العرض والنماذج لا القالب",
          "لا خطأ؛ قوالب Django مصممة لاحتواء منطق الأعمال كاملًا",
          "الخطأ في التسمية فقط، لكن الممارسة صحيحة في أي إطار",
          "يجب نقل الاستعلامات إلى `Middleware` لأنه أول ما يستقبل الطلب",
        ],
        optionsEn: [
          "In MVT the view holds request logic and decisions while the template is presentation only; queries and permissions belong in views and models, not templates",
          "No mistake; Django templates are designed to hold all business logic",
          "Only the naming is off, but the practice is correct in any framework",
          "Queries should move into middleware because it receives the request first",
        ],
        answer: 0,
        explanationAr:
          "قوالب Django محدودة المنطق عمدًا لمنع هذا الخلط؛ الوسائط للمهام العرضية العامة لا لمنطق صفحة بعينها، والقول بأن الممارسة صحيحة يتجاهل قابلية الاختبار وفصل المسؤوليات.",
        explanationEn:
          "Django templates are deliberately logic-limited to prevent exactly this mixing; middleware is for general cross-cutting concerns, not page-specific logic, and calling the practice correct ignores testability and separation of concerns.",
      },
      {
        questionAr:
          "أنشأت تطبيق `courses` بأمر `startapp` وكتبت نموذجًا، لكن `makemigrations` يقول «لا تغييرات» والقالب لا يُوجد. ما السبب الأرجح؟",
        questionEn:
          "You created the `courses` app with `startapp` and wrote a model, but `makemigrations` says 'No changes detected' and the template is not found. What is the most likely cause?",
        optionsAr: [
          "قاعدة `SQLite` لا تدعم تطبيقات جديدة بعد أول هجرة",
          "يجب إعادة تثبيت Django بعد كل تطبيق جديد",
          "أمر `startapp` يحتاج صلاحيات مدير النظام ليعمل فعليًا",
          "لم يُسجَّل التطبيق في `INSTALLED_APPS` فلا يحمّل Django نماذجه ولا قوالبه",
        ],
        optionsEn: [
          "SQLite does not support new apps after the first migration",
          "Django must be reinstalled after every new app",
          "`startapp` needs administrator privileges to actually work",
          "The app was not registered in `INSTALLED_APPS`, so Django loads neither its models nor its templates",
        ],
        answer: 3,
        explanationAr:
          "التسجيل في `INSTALLED_APPS` هو ما يجعل التطبيق موجودًا بالنسبة للإطار؛ `SQLite` تدعم جداول جديدة عاديًا، وإعادة التثبيت وصلاحيات النظام لا علاقة لهما بالمشكلة.",
        explanationEn:
          "Registration in `INSTALLED_APPS` is what makes an app exist for the framework; SQLite happily supports new tables, and reinstalling or system privileges are unrelated to the problem.",
      },
      {
        questionAr:
          "طلب `POST` من نموذج تسجيل يعيد `403 Forbidden` بينما طلبات `GET` تعمل. في أي مرحلة من دورة الطلب توقّف الطلب غالبًا ولماذا؟",
        questionEn:
          "A POST from a registration form returns 403 Forbidden while GET requests work. At which stage of the request cycle did it most likely stop, and why?",
        optionsAr: [
          "في `URL Resolver` لأن المسار غير موجود",
          "في القالب لأن متغيرًا مفقودًا يسبب `403`",
          "في `CsrfViewMiddleware` لأن النموذج بلا رمز `{% csrf_token %}` فرفض الوسيط الطلب قبل وصوله إلى العرض",
          "في خادم التطوير لأنه لا يدعم منهج `POST`",
        ],
        optionsEn: [
          "In the موجّه الروابط because the path does not exist",
          "In the template because a missing variable causes a 403",
          "In `CsrfViewMiddleware` because the form lacks a `{% csrf_token %}`, so middleware rejected the request before it reached the view",
          "In the development server because it does not support the POST method",
        ],
        answer: 2,
        explanationAr:
          "حماية `CSRF` تعمل في الوسائط وترفض `POST` بلا رمز صالح بـ`403`؛ المسار المفقود يعطي `404`، والمتغير المفقود في القالب يظهر فارغًا صامتًا، وخادم التطوير يدعم `POST` عاديًا.",
        explanationEn:
          "CSRF protection runs in middleware and rejects token-less POSTs with 403; a missing path yields 404, a missing template variable renders silently empty, and the dev server supports POST normally.",
      },
    ],
  },
  {
    slug: "django-settings-environments-apps",
    titleAr: "الإعدادات والبيئات وبنية التطبيقات في Django",
    titleEn: "Settings, environments, and app structure in Django",
    summaryAr:
      "إتقان ملف `settings.py` بوصفه عقد تشغيل المشروع: `SECRET_KEY` و`DEBUG` و`ALLOWED_HOSTS`، قراءة الأسرار والقيم من متغيرات البيئة (`Environment Variables`) دون تسريبها إلى Git، فصل إعدادات التطوير والإنتاج، قوائم `INSTALLED_APPS` و`MIDDLEWARE` وترتيبها المؤثر، إعداد قواعد البيانات من `SQLite` إلى `PostgreSQL`، والمنطقة الزمنية واللغة، مع بنية تطبيق نظيفة تتسع دون أن تتحول إلى كتلة واحدة.",
    summaryEn:
      "Mastering `settings.py` as the project's operating contract: `SECRET_KEY`, `DEBUG`, and `ALLOWED_HOSTS`, reading secrets and values from environment variables without leaking them to Git, separating development and production settings, the order-sensitive `INSTALLED_APPS` and `MIDDLEWARE` lists, database configuration from SQLite to PostgreSQL, timezone and language, and a clean app structure that scales without becoming a monolith blob.",
    duration: "120 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/settings/",
    prerequisitesAr: [
      "إنشاء مشروع وتطبيق وتسجيله في `INSTALLED_APPS` كما في الدرس السابق.",
      "فهم متغيرات البيئة في نظام التشغيل وكيف تقرأها Python بـ`os.environ`.",
      "معرفة أساسية بـGit وما يعنيه تتبّع ملف أو تجاهله عبر `.gitignore`.",
    ],
    prerequisitesEn: [
      "Creating a project and an app and registering it in `INSTALLED_APPS`, as in the previous lesson.",
      "Understanding operating-system environment variables and reading them in Python with `os.environ`.",
      "Basic Git knowledge: what tracking or ignoring a file via `.gitignore` means.",
    ],
    objectivesAr: [
      "شرح دور `SECRET_KEY` و`DEBUG` و`ALLOWED_HOSTS` وأثر كل منها أمنيًا وتشغيليًا.",
      "قراءة الأسرار والإعدادات الحساسة من متغيرات البيئة مع قيم تطوير آمنة وفشل صريح في الإنتاج.",
      "ترتيب `INSTALLED_APPS` و`MIDDLEWARE` بوعي وفهم أثر الترتيب في القوالب والأوامر والطلبات.",
      "إعداد قاعدة البيانات للتبديل بين `SQLite` محليًا و`PostgreSQL` إنتاجيًا دون تغيير الكود.",
      "تنظيم بنية تطبيق قابلة للتوسع: فصل النماذج والعروض والخدمات والاختبارات بمسؤوليات واضحة.",
    ],
    objectivesEn: [
      "Explain the roles of `SECRET_KEY`, `DEBUG`, and `ALLOWED_HOSTS` and each one's security and operational impact.",
      "Read secrets and sensitive settings from environment variables with safe development defaults and explicit failure in production.",
      "Order `INSTALLED_APPS` and `MIDDLEWARE` deliberately and understand ordering effects on templates, commands, and requests.",
      "Configure the database to switch between SQLite locally and PostgreSQL in production without code changes.",
      "Organize a scalable app structure: models, views, services, and tests with clear responsibilities.",
    ],
    explanationAr: [
      "ملف `settings.py` ليس ملف إعدادات عابرًا؛ إنه عقد تشغيل المشروع كله: منه يعرف Django تطبيقاته ووسائطه وقاعدة بياناته وقوالبه ولغته ومنطقته الزمنية ومفاتيحه السرية. ثلاث قيم تستحق انتباهًا خاصًا منذ اليوم الأول. **`SECRET_KEY`** مفتاح التوقيع التشفيري الذي تعتمد عليه الجلسات ورموز إعادة تعيين كلمات المرور وتوقيع الكوكيز؛ تسريبه يعني أن مهاجمًا يستطيع تزوير بيانات موقّعة، فيجب أن يكون طويلًا وعشوائيًا ومختلفًا بين البيئات وخارج Git تمامًا. **`DEBUG`** يفعّل صفحات أخطاء تكشف الإعدادات والشيفرة، وهو كنز أثناء التطوير وكارثة في الإنتاج. **`ALLOWED_HOSTS`** قائمة أسماء النطاقات المسموح أن يخدمها الموقع، وتحمي من هجمات ترويسة `Host` المزيفة؛ وحين يكون `DEBUG=False` وتبقى القائمة فارغة سيرفض Django كل الطلبات، وهو فشل آمن مقصود يدفعك لضبطها صراحة.",
      'القاعدة الذهبية للأسرار: **الشيفرة في Git، والأسرار في البيئة**. اقرأ القيم الحساسة من متغيرات البيئة بـ`os.environ`، ووفّر قيمًا افتراضية آمنة للتطوير المحلي فقط حيث يكون ذلك مقبولًا، واجعل غياب السر في الإنتاج يفشل بصوت عالٍ عند الإقلاع بدل أن يعمل الموقع بمفتاح معروف. عمليًا يعني ذلك ملف `.env` محليًا (لا يُرفع إلى Git أبدًا ويُذكر في `.gitignore`) وملف `.env.example` موثّقًا بأسماء المتغيرات دون قيم حقيقية، ومتغيرات حقيقية في منصة النشر. وانتبه لفخ شائع: القيم القادمة من البيئة نصوص دائمًا، فحوّل `DEBUG` من النص `"False"` إلى قيمة منطقية بوعي؛ لأن النص غير الفارغ `"False"` يُقيَّم في Python على أنه صحيح (`True`)، وهو خطأ أمني كلاسيكي شغّل مواقع إنتاج بوضع التصحيح.',
      "قائمتا `INSTALLED_APPS` و`MIDDLEWARE` ليستا مجرد تعداد؛ **الترتيب فيهما سلوك**. في `INSTALLED_APPS`، عند تعارض أسماء القوالب أو الأوامر الإدارية بين تطبيقين، يفوز التطبيق الأسبق في القائمة، ولهذا توضع تطبيقاتك عادة بعد تطبيقات Django المدمجة أو قبلها بحسب قصد التجاوز (`Override`). وفي `MIDDLEWARE` يعمل الترتيب كطبقات بصل: الطلب يعبر من الأعلى إلى الأسفل والاستجابة تعود بالعكس، وبعض الوسائط تعتمد على أخرى؛ فـ`AuthenticationMiddleware` يحتاج الجلسة من `SessionMiddleware` قبله، و`CsrfViewMiddleware` يجب أن يسبق أي وسيط قد يعالج `POST`. تغيير الترتيب عشوائيًا قد يكسر المصادقة أو الحماية بصمت، فعامل القائمتين كشيفرة لا كبيانات.",
      "أخيرًا، بنية التطبيق: يولّد `startapp` ملفات قياسية (`models.py` و`views.py` و`admin.py` و`tests.py`) تكفي للبداية، لكن حين يكبر التطبيق قسّم بحسب المسؤولية لا بحسب الحجم وحده: نماذج للبيانات وقواعدها، عروض رقيقة للتنسيق، طبقة خدمات (`services.py`) لمنطق الأعمال القابل للاختبار وإعادة الاستخدام، واختبارات بجانب ما تختبره. وبالنسبة لقاعدة البيانات، `SQLite` ممتازة للتطوير والتعلم لأنها ملف واحد بلا خادم، لكن الإنتاج الجاد يستخدم `PostgreSQL` كما في مشروع الأكاديمية؛ والسر في سهولة التبديل أن كودك يتعامل مع `ORM` لا مع لهجة SQL بعينها، فتغيّر الإعدادات فقط. ومع `USE_TZ=True` يخزّن Django الأوقات واعية بالمنطقة الزمنية (`Timezone-Aware`) في قاعدة البيانات ويعرضها بمنطقة المستخدم، متجنبًا فوضى الأوقات الساذجة.",
    ],
    explanationEn: [
      "`settings.py` is not a casual config file; it is the operating contract of the whole project: from it Django learns its apps, middleware, database, templates, language, timezone, and secret keys. Three values deserve special attention from day one. **`SECRET_KEY`** is the cryptographic signing key behind sessions, password-reset tokens, and signed cookies; leaking it lets an attacker forge signed data, so it must be long, random, different per environment, and entirely outside Git. **`DEBUG`** enables error pages exposing settings and code—a treasure during development and a disaster in production. **`ALLOWED_HOSTS`** lists the domain names the site may serve and protects against forged Host-header attacks; when `DEBUG=False` and القائمة stays empty, Django rejects every request, an intentional fail-safe that forces you to configure it explicitly.",
      'The golden rule for secrets: **code in Git, secrets in the environment**. Read sensitive values from environment variables with `os.environ`, provide safe defaults for local development only where acceptable, and make a missing production secret fail loudly at startup instead of running with a known key. In practice that means a local `.env` file (never committed, listed in `.gitignore`), a documented `.env.example` with variable names but no real values, and real variables on the deployment platform. Watch a classic trap: environment values are always strings, so convert `DEBUG` from the text `"False"` to a boolean deliberately; the non-empty string `"False"` evaluates as `True` in Python, a classic security bug that has run production sites in debug mode.',
      "The `INSTALLED_APPS` and `MIDDLEWARE` lists are not mere enumerations; **their order is behavior**. In `INSTALLED_APPS`, when two apps provide templates or management commands with the same name, the earlier app wins, which is why your apps are placed after or before Django's built-ins depending on override intent. In `MIDDLEWARE` the order works like onion layers: requests pass top to bottom and responses return in reverse, and some middleware depend on others—`AuthenticationMiddleware` needs the session from `SessionMiddleware` before it, and `CsrfViewMiddleware` must precede anything that might process POSTs. Reordering carelessly can silently break authentication or protection, so treat both lists as code, not data.",
      "Finally, app structure: `startapp` generates standard files (`models.py`, `views.py`, `admin.py`, `tests.py`) that suffice at first, but as an app grows, split by responsibility rather than size alone: models for data and its rules, thin views for coordination, a services layer (`services.py`) for testable, reusable business logic, and tests beside what they test. For the database, SQLite is excellent for development and learning because it is a single file with no server, but serious production uses PostgreSQL, as in the Academy project; the secret to easy switching is that your code talks to the ORM, not to a specific SQL dialect, so only settings change. With `USE_TZ=True`, Django stores timezone-aware datetimes in the database and displays them in the user's timezone, avoiding naive-datetime chaos.",
    ],
    sections: [
      {
        title: {
          ar: "الأسرار والبيئات: من `SECRET_KEY` إلى `.env.example`",
          en: "Secrets and environments: from `SECRET_KEY` to `.env.example`",
        },
        paragraphs: {
          ar: [
            "النمط الاحترافي أن يقرأ `settings.py` كل ما يختلف بين البيئات من متغيرات البيئة: المفتاح السري ووضع التصحيح والنطاقات المسموحة وبيانات قاعدة البيانات. اكتب دالة مساعدة صغيرة تقرأ المتغير وتحوّل نوعه وترفع خطأ واضحًا عند غياب قيمة إلزامية، بدل تكرار `os.environ.get` بلا تحقق في كل سطر. وللتطوير المحلي، حمّل ملف `.env` إن وجد (بمكتبة مثل `python-dotenv` أو بقراءة بسيطة) مع إبقائه خارج Git، ووثّق أسماء المتغيرات في `.env.example` حتى يعرف أي مطوّر جديد ما المطلوب دون رؤية أي سر حقيقي.",
            'لاحظ معالجة `DEBUG` في المثال: نقارن النص بعد تحويله لحروف صغيرة بمجموعة قيم صحيحة صريحة، فلا يتحول النص `"False"` إلى تفعيل تصحيح. ولاحظ أيضًا أن `ALLOWED_HOSTS` تُقرأ كنص مفصول بفواصل ثم تُقسّم إلى قائمة، وأن غياب `SECRET_KEY` يوقف الإقلاع فورًا برسالة مفهومة بدل تشغيل موقع بمفتاح افتراضي معروف للجميع. هذا هو مبدأ «الفشل المبكر الصريح» (`Fail Fast`): خطأ واضح عند الإقلاع أرخص بكثير من ثغرة صامتة في الإنتاج.',
          ],
          en: [
            "The professional pattern is for `settings.py` to read everything that differs between environments from environment variables: the secret key, debug mode, allowed hosts, and database credentials. Write a small helper that reads a variable, converts its type, and raises a clear error when a required value is missing, instead of repeating unchecked `os.environ.get` on every line. For local development, load a `.env` file if present (via a library such as `python-dotenv` or a simple reader) while keeping it out of Git, and document variable names in `.env.example` so any new developer knows what is required without seeing any real secret.",
            'Note the `DEBUG` handling in the example: we lowercase the text and compare against an explicit set of true values, so the string `"False"` never enables debug. Note also that `ALLOWED_HOSTS` is read as comma-separated text and split into a list, and that a missing `SECRET_KEY` stops startup immediately with a comprehensible message instead of running a site with a publicly known default key. This is the fail-fast principle: a clear startup error is far cheaper than a silent production vulnerability.',
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - الأسرار وقيم كل بيئة من متغيرات البيئة
import os
from pathlib import Path

from django.core.exceptions import ImproperlyConfigured

BASE_DIR = Path(__file__).resolve().parent.parent


def env(name: str, default: str | None = None) -> str:
    value = os.environ.get(name, default)
    if value is None:
        raise ImproperlyConfigured(f"Missing required environment variable: {name}")
    return value


def env_bool(name: str, default: bool = False) -> bool:
    raw = os.environ.get(name)
    if raw is None:
        return default
    return raw.strip().lower() in {"1", "true", "yes", "on"}


# لا ترفع مفتاحًا حقيقيًا أبدًا. ولّد واحدًا لكل بيئة، مثلًا:
#   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
SECRET_KEY = env("DJANGO_SECRET_KEY")
DEBUG = env_bool("DJANGO_DEBUG", default=False)
ALLOWED_HOSTS = [h.strip() for h in env("DJANGO_ALLOWED_HOSTS", "127.0.0.1,localhost").split(",") if h.strip()]

# .env.example (يُرفع إلى Git، بلا قيم حقيقية):
#   DJANGO_SECRET_KEY=change-me-generate-a-long-random-value
#   DJANGO_DEBUG=true
#   DJANGO_ALLOWED_HOSTS=127.0.0.1,localhost
# .gitignore يجب أن يحتوي: .env`,
          explanation: {
            ar: 'قراءة مضبوطة الأنواع من البيئة مع فشل صريح عند غياب السر، وتحويل منطقي آمن لا يقع في فخ النص `"False"`.',
            en: 'Type-safe environment reading with explicit failure on a missing secret, and safe boolean conversion that avoids the `"False"` string trap.',
          },
          expectedOutput: `$ DJANGO_SECRET_KEY=dev-only-key DJANGO_DEBUG=true python manage.py check
System check identified no issues (0 silenced).

$ python manage.py check
django.core.exceptions.ImproperlyConfigured: Missing required environment variable: DJANGO_SECRET_KEY`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سرّ تسرّب إلى Git يبقى مسرّبًا حتى بعد حذفه",
            en: "Security: a secret leaked to Git stays leaked even after deletion",
          },
          body: {
            ar: "حذف المفتاح من أحدث نسخة لا يمحوه من تاريخ Git؛ أي شخص نسخ المستودع يملكه. عند التسريب: بدّل المفتاح فورًا (`Rotate`) في كل البيئات، ثم نظّف التاريخ إن لزم. الوقاية بـ`.gitignore` و`.env.example` أرخص بكثير من العلاج.",
            en: "Deleting the key from the latest commit does not erase it from Git history; anyone who cloned the repository owns it. On a leak: rotate the key immediately in every environment, then clean history if needed. Prevention via `.gitignore` and `.env.example` is far cheaper than the cure.",
          },
        },
      },
      {
        title: {
          ar: "ترتيب التطبيقات والوسائط سلوك لا زخرفة",
          en: "App and middleware ordering is behavior, not decoration",
        },
        paragraphs: {
          ar: [
            "في `INSTALLED_APPS` يفوز الأسبق عند تعارض أسماء القوالب والأوامر والملفات الثابتة؛ فإذا أردت تجاوز قالب من لوحة الإدارة وضعت تطبيقك قبل `django.contrib.admin`، وإذا أردت السلوك الافتراضي تركته بعده. الترتيب الافتراضي الذي يولّده Django مدروس: الإدارة والمصادقة وأنواع المحتوى والجلسات والرسائل والملفات الثابتة، ثم تطبيقاتك. لا تعبث به دون سبب مفهوم، ووثّق سبب أي تجاوز مقصود بتعليق قصير حتى لا «يصلحه» زميل لاحقًا فيكسر التجاوز.",
            "وفي `MIDDLEWARE` تذكّر نموذج البصلة: `SecurityMiddleware` أولًا ليضبط ترويسات الأمان ويعيد التوجيه إلى `HTTPS` عند التهيئة، ثم الجلسات، ثم `CommonMiddleware`، ثم حماية `CSRF`، ثم المصادقة التي تحتاج الجلسة جاهزة، ثم الرسائل، ثم `XFrameOptionsMiddleware` ضد التضمين الخبيث. أي وسيط تضيفه لاحقًا (لغة، ضغط، تسجيل) له موضع صحيح نسبة إلى هذه الطبقات؛ اسأل دائمًا: هل يحتاج الجلسة؟ هل يجب أن يرى الطلب قبل رفض `CSRF` أم بعده؟ هل يعدّل الاستجابة فيجب أن يكون خارجيًا؟",
          ],
          en: [
            "In `INSTALLED_APPS` the earlier app wins when template, command, or static-file names collide; to override an admin template you place your app before `django.contrib.admin`, and to keep default behavior you leave it after. Django's generated default order is deliberate: admin, auth, contenttypes, sessions, messages, staticfiles, then your apps. Do not shuffle it without an understood reason, and document any intentional override with a short comment so a teammate does not later 'fix' it and break the override.",
            "In `MIDDLEWARE`, remember the onion model: `SecurityMiddleware` first for security headers and HTTPS redirects when configured, then sessions, then `CommonMiddleware`, then CSRF protection, then authentication which needs the session ready, then messages, then `XFrameOptionsMiddleware` against malicious framing. Any middleware you add later (language, compression, logging) has a correct position relative to these layers; always ask: does it need the session? Must it see the request before or after CSRF rejection? Does it modify the response, so it must sit outermost?",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - الترتيب سلوك في القائمتين
INSTALLED_APPS = [
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "courses",   # تطبيقاتك بعد المدمجة (السلوك الافتراضي)
    "accounts",
]

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",      # outermost
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",  # يحتاج الجلسة
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]
# الطلب: من الأعلى إلى الأسفل. الاستجابة: من الأسفل إلى الأعلى (نموذج البصلة).
# نقل AuthenticationMiddleware فوق SessionMiddleware يكسر
# request.user، لأن الجلسة التي يقرأها غير موجودة بعد.`,
          explanation: {
            ar: "الترتيب الافتراضي المدروس مع تعليقات تشرح الاعتماديات؛ أي تغيير يجب أن يكون مقصودًا وموثّقًا.",
            en: "The deliberate default order with comments explaining dependencies; any change must be intentional and documented.",
          },
          expectedOutput: `$ python manage.py check
System check identified no issues (0 silenced).`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: إعادة ترتيب الوسائط قد تكسر الحماية بصمت",
            en: "Warning: reordering middleware can silently break protection",
          },
          body: {
            ar: "نقل `CsrfViewMiddleware` إلى أسفل القائمة أو حذفه «لإصلاح» خطأ `403` يزيل حماية حقيقية من كل نماذج الموقع. أصلح سبب الرفض (رمز مفقود في القالب) لا الحارس الذي رفض.",
            en: "Moving `CsrfViewMiddleware` to the bottom or deleting it to 'fix' a 403 removes real protection from every form on the site. Fix the cause of rejection (a missing token in the template), not the guard that rejected it.",
          },
        },
      },
      {
        title: {
          ar: "قاعدة البيانات واللغة والزمن وبنية التطبيق",
          en: "Database, language, time, and app structure",
        },
        paragraphs: {
          ar: [
            "إعداد `DATABASES` قاموس يصف المحرك (`ENGINE`) والاسم وبيانات الاتصال؛ محليًا يكفي `SQLite` بملف داخل المشروع، وفي الإنتاج `PostgreSQL` بخادم ومستخدم وكلمة مرور من البيئة. لأن كودك يخاطب `ORM`، يبقى التبديل تغيير إعدادات وتبعية (`psycopg`) فقط، بشرط ألا تتسرب افتراضات لهجة بعينها إلى استعلاماتك اليدوية. وانتبه: بعض سلوكيات `SQLite` متساهلة (أنواع مرنة، قيود أضعف) فقد ينجح محليًا ما يفشل على `PostgreSQL`؛ لذلك شغّل اختبارات التكامل على المحرك نفسه المستخدم إنتاجيًا قبل الإطلاق، كما تفعل أكاديمية سند بفصل إعداداتها بحسب البيئة.",
            "أما `LANGUAGE_CODE` و`TIME_ZONE` و`USE_TZ` و`USE_I18N` فتحدد لغة الواجهة الافتراضية ومنطقة العرض الزمنية وتفعيل الترجمة. مع `USE_TZ=True` تُخزّن الأوقات في قاعدة البيانات بتوقيت `UTC` واعية بالمنطقة، ويحوّلها Django عند العرض إلى `TIME_ZONE` أو منطقة المستخدم؛ فلا تخلط أبدًا أوقاتًا ساذجة (`datetime.now()`) بأوقات واعية، واستخدم `django.utils.timezone.now()` دائمًا. وداخل التطبيق، حافظ على مسؤوليات واضحة: `models.py` للبيانات، `views.py` رقيقة، `services.py` لمنطق الأعمال، `urls.py` لمسارات التطبيق، و`tests/` للاختبارات؛ الجدول التالي يساعدك على قرار أين يذهب كل كود جديد.",
          ],
          en: [
            "The `DATABASES` setting is a dictionary describing the engine, name, and connection credentials; locally SQLite as a file inside the project suffices, while production uses PostgreSQL with host, user, and password from the environment. Because your code talks to the ORM, switching is only a settings and dependency (`psycopg`) change, provided no dialect-specific assumptions leak into hand-written queries. Beware: SQLite is lenient in places (flexible types, weaker constraints), so something may pass locally and fail on PostgreSQL; run integration tests on the same engine used in production before launch, as Sanad Academy does by splitting settings per environment.",
            "`LANGUAGE_CODE`, `TIME_ZONE`, `USE_TZ`, and `USE_I18N` set the default interface language, display timezone, and translation support. With `USE_TZ=True`, datetimes are stored timezone-aware in UTC and converted on display to `TIME_ZONE` or the user's zone; never mix naive datetimes (`datetime.now()`) with aware ones—always use `django.utils.timezone.now()`. Inside the app, keep responsibilities clear: `models.py` for data, thin `views.py`, `services.py` for business logic, `urls.py` for the app's routes, and `tests/` for tests; the table below helps you decide where each new piece of code belongs.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - قاعدة البيانات تتبدل بحسب البيئة، لا الشيفرة
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

if os.environ.get("POSTGRES_DB"):
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.postgresql",
            "NAME": os.environ["POSTGRES_DB"],
            "USER": os.environ.get("POSTGRES_USER", "sanad"),
            "PASSWORD": os.environ.get("POSTGRES_PASSWORD", ""),
            "HOST": os.environ.get("POSTGRES_HOST", "127.0.0.1"),
            "PORT": os.environ.get("POSTGRES_PORT", "5432"),
        }
    }
else:
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.sqlite3",
            "NAME": BASE_DIR / "db.sqlite3",
        }
    }

LANGUAGE_CODE = "ar"
TIME_ZONE = "Africa/Cairo"
USE_I18N = True
USE_TZ = True  # خزّن UTC واعيًا بالمنطقة، واعرض بحسب TIME_ZONE

# تخطيط تطبيق قابل للتوسع:
#   courses/
#     models.py    البيانات وقواعد السلامة
#     services.py  منطق العمل (قابل للاختبار وإعادة الاستخدام)
#     views.py     تنسيق نحيف للطلب والاستجابة
#     urls.py      مسارات هذا التطبيق
#     admin.py     تسجيل الإدارة
#     tests/       اختبارات بجوار الشيفرة التي تتحقق منها`,
          explanation: {
            ar: "تبديل قاعدة البيانات بمتغير بيئة واحد دون لمس كود التطبيق، مع إعدادات لغة وزمن واعية وبنية تطبيق واضحة المسؤوليات.",
            en: "Switching the database with one environment variable without touching app code, plus aware language/time settings and a clear-responsibility app layout.",
          },
          expectedOutput: `$ python manage.py check
System check identified no issues (0 silenced).
$ POSTGRES_DB=sanad_academy python manage.py check
System check identified no issues (0 silenced).`,
        },
        table: {
          title: {
            ar: "أين يذهب الكود الجديد داخل التطبيق؟",
            en: "Where does new code belong inside the app?",
          },
          headers: {
            ar: ["نوع الكود", "المكان الصحيح", "لماذا"],
            en: ["Kind of code", "Right place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تعريف جدول وعلاقاته وقيوده",
                "`models.py`",
                "البيانات وقواعد سلامتها في مكان واحد تولّد منه الهجرات والإدارة",
              ],
              cellsEn: [
                "Table definition, relations, constraints",
                "`models.py`",
                "Data and its integrity rules in one place generating migrations and admin",
              ],
            },
            {
              cellsAr: [
                "قاعدة أعمال (خصم، أهلية، تسجيل)",
                "`services.py` أو منهج على النموذج",
                "قابلة للاختبار وإعادة الاستخدام من عروض ومهام وواجهات برمجية",
              ],
              cellsEn: [
                "A business rule (discount, eligibility, enrollment)",
                "`services.py` or a model method",
                "Testable and reusable from views, tasks, and APIs",
              ],
            },
            {
              cellsAr: [
                "قراءة الطلب وإعادة الاستجابة",
                "`views.py` رقيقة",
                "تنسيق فقط؛ لا قواعد أعمال مدفونة في معالج طلب",
              ],
              cellsEn: [
                "Reading the request and returning the response",
                "Thin `views.py`",
                "Coordination only; no business rules buried in a request handler",
              ],
            },
            {
              cellsAr: [
                "سر أو قيمة تختلف بين البيئات",
                "متغير بيئة يقرأه `settings.py`",
                "الشيفرة في Git والأسرار في البيئة",
              ],
              cellsEn: [
                "A secret or per-environment value",
                "Environment variable read by `settings.py`",
                "Code in Git, secrets in the environment",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عامل `settings.py` كشيفرة تُراجَع لا كملف يُعبث به",
            en: "Tip: treat `settings.py` as reviewed code, not a scratch file",
          },
          body: {
            ar: "كل تغيير إعدادات يمر بمراجعة واختبار كأي شيفرة، لأن خطأ سطر واحد فيه (ترتيب وسيط، قيمة منطقية نصية) قد يفتح ثغرة أو يوقف الموقع كله. ووثّق سبب القيم غير البديهية بتعليق قصير.",
            en: "Every settings change goes through review and testing like any code, because a one-line mistake there (middleware order, a string boolean) can open a vulnerability or stop the whole site. Document the reason for non-obvious values with a short comment.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "كتابة `SECRET_KEY` الحقيقي داخل `settings.py` ورفعه إلى Git",
          en: "Writing the real `SECRET_KEY` into `settings.py` and committing it",
        },
        body: {
          ar: "المفتاح المسرّب يتيح تزوير جلسات وبيانات موقّعة، وحذفه لاحقًا لا يمحوه من التاريخ. اقرأه من البيئة، وأبقِ `.env` خارج Git، وبدّل المفتاح فورًا عند أي تسريب.",
          en: "A leaked key enables forging sessions and signed data, and deleting it later does not erase history. Read it from the environment, keep `.env` out of Git, and rotate immediately on any leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: 'تحويل `DEBUG` من البيئة دون معالجة النص `"False"`',
          en: 'Converting `DEBUG` from the environment without handling the `"False"` string',
        },
        body: {
          ar: 'النص غير الفارغ صحيح دائمًا في Python، فعبارة `bool(os.environ.get("DEBUG"))` تفعّل التصحيح حتى عند كتابة `False`. قارن النص بمجموعة قيم صريحة كما في الدرس.',
          en: 'A non-empty string is always true in Python, so `bool(os.environ.get("DEBUG"))` enables debug even when set to `False`. Compare the text against an explicit value set as in the lesson.',
        },
      },
      {
        kind: "note",
        title: {
          ar: "الاعتماد على تساهل `SQLite` ثم الفشل على `PostgreSQL`",
          en: "Relying on SQLite leniency, then failing on PostgreSQL",
        },
        body: {
          ar: "أنواع `SQLite` المرنة وقيودها الأضعف قد تخفي أخطاء بيانات تظهر إنتاجيًا فقط. اختبر على محرك الإنتاج نفسه قبل الإطلاق، ولا تكتب استعلامات يدوية بلهجة محرك واحد دون وعي.",
          en: "SQLite's flexible types and weaker constraints can hide data errors that surface only in production. Test on the production engine itself before launch, and do not hand-write single-dialect queries unknowingly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نقل الأسرار إلى البيئة بأمان",
          en: "Move secrets to the environment safely",
        },
        prompt: {
          ar: "عدّل مشروعك ليقرأ `SECRET_KEY` و`DEBUG` و`ALLOWED_HOSTS` من متغيرات البيئة بدوال مساعدة مضبوطة الأنواع، وأنشئ `.env.example` موثّقًا و`.gitignore` يمنع رفع `.env`، ثم تحقق أن غياب المفتاح يوقف الإقلاع برسالة واضحة وأن `DJANGO_DEBUG=false` يبقي التصحيح معطّلًا فعلًا.",
          en: "Modify your project to read `SECRET_KEY`, `DEBUG`, and `ALLOWED_HOSTS` from environment variables with type-safe helpers, create a documented `.env.example` and a `.gitignore` blocking `.env`, then verify that a missing key stops startup with a clear message and that `DJANGO_DEBUG=false` really keeps debug off.",
        },
        requirements: {
          ar: [
            "دالتا `env` و`env_bool` بفشل صريح وتحويل منطقي آمن.",
            "`.env.example` بلا قيم حقيقية و`.env` مذكور في `.gitignore`.",
            "تحقق عملي بحالتي غياب المفتاح وقيمة `false` النصية.",
          ],
          en: [
            "`env` and `env_bool` helpers with explicit failure and safe boolean conversion.",
            "`.env.example` with no real values and `.env` listed in `.gitignore`.",
            "Practical verification of both the missing-key and textual `false` cases.",
          ],
        },
        hint: {
          ar: "اطبع قيمة `settings.DEBUG` من `python manage.py shell` أو أمر `diffsettings` للتأكد بدل التخمين.",
          en: "Print `settings.DEBUG` via `python manage.py shell` or the `diffsettings` command to verify instead of guessing.",
        },
        solution: {
          language: "python",
          code: `# config/settings.py (مقتطف)
import os

from django.core.exceptions import ImproperlyConfigured


def env(name: str, default: str | None = None) -> str:
    value = os.environ.get(name, default)
    if value is None:
        raise ImproperlyConfigured(f"Missing required environment variable: {name}")
    return value


def env_bool(name: str, default: bool = False) -> bool:
    raw = os.environ.get(name)
    return default if raw is None else raw.strip().lower() in {"1", "true", "yes", "on"}


SECRET_KEY = env("DJANGO_SECRET_KEY")
DEBUG = env_bool("DJANGO_DEBUG", default=False)
ALLOWED_HOSTS = [h.strip() for h in env("DJANGO_ALLOWED_HOSTS", "localhost").split(",") if h.strip()]

# .env.example:  DJANGO_SECRET_KEY=generate-a-long-random-value
#                DJANGO_DEBUG=true
#                DJANGO_ALLOWED_HOSTS=127.0.0.1,localhost
# .gitignore:    .env`,
          explanation: {
            ar: "النمط الكامل: أسرار في البيئة، توثيق بلا قيم، فشل مبكر صريح، وتحويل منطقي لا يخدعه النص.",
            en: "The complete pattern: secrets in the environment, documentation without values, explicit early failure, and boolean conversion the text cannot fool.",
          },
        },
      },
      {
        title: {
          ar: "تبديل قاعدة البيانات بمتغير بيئة",
          en: "Switch the database with an environment variable",
        },
        prompt: {
          ar: "اجعل إعداد `DATABASES` يختار `PostgreSQL` عند وجود `POSTGRES_DB` و`SQLite` otherwise، دون تغيير أي كود تطبيق، وتحقق بـ`check` في الحالتين، واشرح في تعليق لماذا يجب اختبار التكامل على محرك الإنتاج.",
          en: "Make `DATABASES` choose PostgreSQL when `POSTGRES_DB` is present and SQLite otherwise, without changing any app code, verify with `check` in both cases, and explain in a comment why integration tests must run on the production engine.",
        },
        requirements: {
          ar: [
            "اختيار المحرك بمتغير بيئة واحد وبيانات اتصال من البيئة.",
            "فحص `check` ناجح في وضعي `SQLite` و`PostgreSQL` (إعداديًا على الأقل).",
            "تعليق يشرح خطر تساهل `SQLite` على اكتشاف الأخطاء.",
          ],
          en: [
            "Engine selection by one environment variable with credentials from the environment.",
            "A passing `check` in both SQLite and PostgreSQL modes (at least configurationally).",
            "A comment explaining SQLite leniency's risk to error discovery.",
          ],
        },
        hint: {
          ar: "استخدم `os.environ.get` للاختيار و`os.environ[...]` للقيم الإلزامية عند اختيار `PostgreSQL` حتى يفشل الإقلاع بوضوح عند نقصها.",
          en: "Use `os.environ.get` for selection and `os.environ[...]` for values required under PostgreSQL so startup fails clearly when they are missing.",
        },
        solution: {
          language: "python",
          code: `# config/settings.py (مقتطف)
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

# SQLite متساهلة (أنواع مرنة وقيود أضعف) وقد تخفي
# أخطاء بيانات ترفضها PostgreSQL، لذا يجب أن تعمل اختبارات التكامل
# على PostgreSQL قبل الإطلاق وإن كان التطوير المحلي يستخدم SQLite.
if os.environ.get("POSTGRES_DB"):
    DATABASES = {"default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ["POSTGRES_DB"],
        "USER": os.environ.get("POSTGRES_USER", "sanad"),
        "PASSWORD": os.environ.get("POSTGRES_PASSWORD", ""),
        "HOST": os.environ.get("POSTGRES_HOST", "127.0.0.1"),
        "PORT": os.environ.get("POSTGRES_PORT", "5432"),
    }}
else:
    DATABASES = {"default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }}`,
          explanation: {
            ar: "الكود لا يتغير لأن `ORM` يخفي اللهجة؛ يتغير الإعداد والتبعية فقط، مع وعي بحدود تساهل `SQLite`.",
            en: "Code does not change because the ORM hides the dialect; only settings and the dependency change, with awareness of SQLite leniency limits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`settings.py` عقد تشغيل المشروع: عامله كشيفرة تُراجَع وتُختبر لا كملف عبث.",
      "الشيفرة في Git والأسرار في البيئة، مع `.env.example` موثّق وفشل صريح عند غياب سر إلزامي.",
      'قيم البيئة نصوص دائمًا؛ حوّل المنطقيات بمقارنة صريحة حتى لا يفعّل النص `"False"` وضع التصحيح.',
      "ترتيب `INSTALLED_APPS` و`MIDDLEWARE` سلوك مؤثر في التجاوز والحماية والمصادقة، فلا تعبث به دون سبب موثّق.",
      "`SQLite` للتطوير و`PostgreSQL` للإنتاج بتبديل إعدادات فقط، مع اختبار تكامل على محرك الإنتاج و`USE_TZ=True` دائمًا.",
    ],
    takeawaysEn: [
      "`settings.py` is the project's operating contract: treat it as reviewed, tested code, not a scratch file.",
      "Code in Git, secrets in the environment, with a documented `.env.example` and explicit failure on a missing required secret.",
      'Environment values are always strings; convert booleans by explicit comparison so the text `"False"` never enables debug.',
      "`INSTALLED_APPS` and `MIDDLEWARE` order is behavior affecting overrides, protection, and authentication—never shuffle it without a documented reason.",
      "SQLite for development and PostgreSQL for production by settings switch only, with integration tests on the production engine and `USE_TZ=True` always.",
    ],
    glossary: [
      {
        term: "SECRET_KEY",
        definition: {
          ar: "مفتاح توقيع تشفيري تعتمد عليه الجلسات والرموز والكوكيز الموقّعة؛ يجب أن يبقى سرًا خارج Git.",
          en: "The cryptographic signing key behind sessions, tokens, and signed cookies; it must stay secret outside Git.",
        },
      },
      {
        term: "Environment Variable",
        definition: {
          ar: "قيمة يمررها نظام التشغيل أو منصة النشر إلى العملية، تُستخدم للأسرار وما يختلف بين البيئات.",
          en: "A value passed by the OS or deployment platform to the process, used for secrets and per-environment differences.",
        },
      },
      {
        term: "ALLOWED_HOSTS",
        definition: {
          ar: "قائمة النطاقات المسموح أن يخدمها الموقع، حماية من ترويسات `Host` المزيفة.",
          en: "The list of domains the site may serve, protecting against forged Host headers.",
        },
      },
      {
        term: "Fail Fast",
        definition: {
          ar: "مبدأ إيقاف الإقلاع فورًا برسالة واضحة عند إعداد ناقص بدل العمل بحالة خطرة صامتة.",
          en: "Stopping startup immediately with a clear message on incomplete configuration instead of running in a silently dangerous state.",
        },
      },
      {
        term: "Timezone-Aware Datetime",
        definition: {
          ar: "وقت يحمل منطقته الزمنية صراحة، يُخزّن بـ`UTC` ويُعرض بمنطقة المستخدم مع `USE_TZ`.",
          en: "A datetime carrying its timezone explicitly, stored in UTC and displayed in the user's zone with `USE_TZ`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-settings-demo.py - إعدادات تقودها البيئة، بمحاكاة آمنة
# (Python نقية: تعرض فخاخ التحويل دون تثبيت Django)
import os


def env_bool(name: str, default: bool = False) -> bool:
    raw = os.environ.get(name)
    if raw is None:
        return default
    return raw.strip().lower() in {"1", "true", "yes", "on"}


# الفخ الكلاسيكي: bool("False") قيمته True في Python.
print("bool('False') =", bool("False"))          # True  <- خطير

for value in ["true", "false", "1", "0", "yes", "off"]:
    os.environ["DJANGO_DEBUG"] = value
    print(f"DJANGO_DEBUG={value!r:8} -> DEBUG={env_bool('DJANGO_DEBUG')}")

del os.environ["DJANGO_DEBUG"]
print("unset -> DEBUG =", env_bool("DJANGO_DEBUG", default=False))

hosts_raw = "sanad.example, www.sanad.example ,"
hosts = [h.strip() for h in hosts_raw.split(",") if h.strip()]
print("ALLOWED_HOSTS =", hosts)

# Output:
# bool('False') = True
# DJANGO_DEBUG='true'  -> DEBUG=True
# DJANGO_DEBUG='false' -> DEBUG=False
# DJANGO_DEBUG='1'     -> DEBUG=True
# DJANGO_DEBUG='0'     -> DEBUG=False
# DJANGO_DEBUG='yes'   -> DEBUG=True
# DJANGO_DEBUG='off'   -> DEBUG=False
# غير معيّن -> DEBUG = False
# ALLOWED_HOSTS = ['sanad.example', 'www.sanad.example']`,
    quiz: [
      {
        questionAr:
          "نشر فريق موقعه وكل الطلبات تعيد `400 Bad Request` رغم أن الكود يعمل محليًا، و`DEBUG=False` في الإنتاج و`ALLOWED_HOSTS` فارغة. ما التشخيص والإصلاح؟",
        questionEn:
          "A team deployed its site and every request returns 400 Bad Request although the code works locally, with `DEBUG=False` in production and `ALLOWED_HOSTS` empty. What is the diagnosis and fix?",
        optionsAr: [
          "الخادم لا يدعم `DEBUG=False` فيجب إعادة تفعيل التصحيح",
          "قاعدة البيانات فارغة فيجب تشغيل `migrate` فقط",
          "المتصفح يرفض الموقع بسبب غياب `SECRET_KEY`",
          "Django يرفض كل النطاقات حين يكون التصحيح معطّلًا والقائمة فارغة حمايةً من ترويسات `Host` المزيفة؛ الإصلاح إضافة نطاق الموقع الحقيقي إلى `ALLOWED_HOSTS`",
        ],
        optionsEn: [
          "The server does not support `DEBUG=False`, so debug must be re-enabled",
          "The database is empty, so only `migrate` is needed",
          "The browser rejects the site because `SECRET_KEY` is missing",
          "Django rejects all hosts when debug is off and القائمة is empty, protecting against forged Host headers; the fix is adding the real site domain to `ALLOWED_HOSTS`",
        ],
        answer: 3,
        explanationAr:
          "هذا فشل آمن مقصود في Django؛ إعادة التصحيح تفتح تسريب معلومات، والهجرات والمفتاح السري لا يفسران رفض كل النطاقات بهذا النمط.",
        explanationEn:
          "This is Django's intentional fail-safe; re-enabling debug leaks information, and migrations or the secret key do not explain this all-hosts rejection pattern.",
      },
      {
        questionAr:
          'ضبط مطوّر `DJANGO_DEBUG=false` في بيئة الإنتاج لكن صفحات الأخطاء التفصيلية ما زالت تظهر. الكود: `DEBUG = bool(os.environ.get("DJANGO_DEBUG"))`. ما السبب؟',
        questionEn:
          'A developer set `DJANGO_DEBUG=false` in production but detailed error pages still appear. The code is `DEBUG = bool(os.environ.get("DJANGO_DEBUG"))`. What is the cause?',
        optionsAr: [
          "منصة النشر تتجاهل متغيرات البيئة دائمًا",
          "Django يفرض `DEBUG=True` في أول نشر",
          'النص غير الفارغ `"false"` يُقيَّم صحيحًا في Python، فيفعّل `bool()` التصحيح؛ يلزم تحويل صريح بمقارنة القيم المقبولة',
          "المتصفح يعرض نسخة مخزنة من صفحات الأخطاء",
        ],
        optionsEn: [
          "The deployment platform always ignores environment variables",
          "Django forces `DEBUG=True` on first deployment",
          'The non-empty string `"false"` is truthy in Python, so `bool()` enables debug; explicit conversion against accepted values is required',
          "The browser shows a cached copy of the error pages",
        ],
        answer: 2,
        explanationAr:
          "قيم البيئة نصوص، وصدق النص يعتمد على فراغه لا معناه؛ بقية الخيارات لا تفسر استمرار التصحيح مع هذا الكود تحديدًا.",
        explanationEn:
          "Environment values are strings, and string truthiness depends on emptiness, not meaning; the other options do not explain debug persisting with this exact code.",
      },
      {
        questionAr:
          "اكتشفت أن `SECRET_KEY` الإنتاجي رُفع إلى مستودع عام قبل شهر وحذفه زميل من أحدث نسخة. ما الإجراء الصحيح؟",
        questionEn:
          "You discover the production `SECRET_KEY` was committed to a public repository a month ago and a teammate deleted it from the latest commit. What is the correct action?",
        optionsAr: [
          "لا إجراء؛ الحذف من أحدث نسخة يكفي",
          "اعتبار المفتاح مسرّبًا نهائيًا: توليد مفتاح جديد وتبديله في كل البيئات فورًا، ونقل الأسرار إلى متغيرات البيئة، وتنظيف التاريخ عند الحاجة",
          "تغيير اسم المتغير في `settings.py` حتى لا يُعرف",
          "إغلاق المستودع وجعله خاصًا فقط",
        ],
        optionsEn: [
          "No action; deletion from the latest commit suffices",
          "Treat the key as permanently leaked: generate a new key and rotate it in every environment immediately, move secrets to environment variables, and clean history if needed",
          "Rename the variable in `settings.py` so it is unrecognizable",
          "Only make the repository private",
        ],
        answer: 1,
        explanationAr:
          "التاريخ والنسخ المنسوخة يحتفظان بالمفتاح، فالحذف أو الإخفاء أو الخصخصة لا تلغي التسريب؛ التبديل الفوري وحده يبطل قيمة المسرّب.",
        explanationEn:
          "History and existing clones retain the key, so deletion, renaming, or privatizing do not undo the leak; only immediate rotation invalidates the leaked value.",
      },
      {
        questionAr:
          "بعد «تنظيف» ترتيب `MIDDLEWARE` أبجديًا صار `request.user` دائمًا مجهولًا رغم تسجيل الدخول. ما التفسير الأرجح؟",
        questionEn:
          "After 'tidying' `MIDDLEWARE` alphabetically, `request.user` is always anonymous despite login. What is the most likely explanation?",
        optionsAr: [
          "انتقل `AuthenticationMiddleware` قبل `SessionMiddleware` فلا يجد جلسة يقرأ منها المستخدم؛ ترتيب الوسائط اعتماديات لا زخرفة",
          "الترتيب الأبجدي يلغي الجلسات تلقائيًا في Django",
          "كلمات المرور انتهت صلاحيتها بسبب إعادة الترتيب",
          "المتصفح حذف الكوكيز عند تغيير الإعدادات",
        ],
        optionsEn: [
          "`AuthenticationMiddleware` moved before `SessionMiddleware`, so it finds no session to read the user from; middleware order encodes dependencies, not decoration",
          "Alphabetical order automatically disables sessions in Django",
          "Passwords expired because of the reordering",
          "The browser deleted cookies when settings changed",
        ],
        answer: 0,
        explanationAr:
          "وسيط المصادقة يعتمد على الجلسة التي يجهّزها وسيط الجلسات قبله في سلسلة الدخول؛ بقية الخيارات لا تربط السبب بالنتيجة بهذا النمط.",
        explanationEn:
          "Authentication middleware depends on the session prepared by session middleware earlier in the inbound chain; the other options do not connect cause and effect in this pattern.",
      },
    ],
  },
  {
    slug: "django-url-routing-views",
    titleAr: "توجيه الروابط والعروض في Django",
    titleEn: "URL routing and views in Django",
    summaryAr:
      "بناء طبقة التوجيه والعروض باحتراف: أنماط `path` ومحوّلات المسار (`Path Converters`) مثل `int` و`slug` و`uuid`، تسمية المسارات (`Named URLs`) وتوليدها بـ`reverse` و`{% url %}` بدل كتابة الروابط يدويًا، تقسيم الروابط على التطبيقات بـ`include` ومساحات الأسماء (`Namespaces`)، العروض الدالية (`Function-Based Views`) مقابل الصفية (`Class-Based Views`)، قراءة `request.GET` و`request.POST` بأمان، والاستجابات بأنواعها (`HttpResponse` و`JsonResponse` وإعادة التوجيه و`404`).",
    summaryEn:
      "Building the routing and view layer professionally: `path` patterns and path converters such as `int`, `slug`, and `uuid`, named URLs generated with `reverse` and `{% url %}` instead of hard-coded links, splitting URLs across apps with `include` and namespaces, function-based versus class-based views, safely reading `request.GET` and `request.POST`, and response types (`HttpResponse`, `JsonResponse`, redirects, and 404s).",
    duration: "115 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/http/urls/",
    prerequisitesAr: [
      "دورة الطلب والاستجابة ودور `URL Resolver` والعرض من الدرس الأول.",
      "دوال Python ومعاملاتها وإعادة القيم، والقواميس وطريقة `get` بقيم افتراضية.",
      "مناهج `HTTP` الأساسية `GET` و`POST` ورموز الحالة `200` و`302` و`404`.",
    ],
    prerequisitesEn: [
      "The request/response cycle and the roles of the موجّه الروابط and view from lesson one.",
      "Python functions, parameters, and return values, plus dictionaries and `get` with defaults.",
      "Basic HTTP methods `GET` and `POST` and status codes 200, 302, and 404.",
    ],
    objectivesAr: [
      "كتابة أنماط `path` بمحوّلات مسار دقيقة ترفض القيم غير الصالحة قبل وصولها إلى العرض.",
      "تسمية كل مسار وتوليد الروابط بـ`reverse` ووسم `{% url %}` حتى لا تنكسر الروابط عند تغيير المسارات.",
      "تقسيم الروابط على التطبيقات بـ`include` ومساحات أسماء تمنع تعارض الأسماء بين التطبيقات.",
      "كتابة عروض دالية رقيقة تقرأ `GET` و`POST` بأمان وتعيد الاستجابة المناسبة لكل حالة.",
      "الاختيار الواعي بين العروض الدالية والصفية العامة (`Generic Views`) بحسب تكرار النمط ووضوحه.",
    ],
    objectivesEn: [
      "Write `path` patterns with precise path converters that reject invalid values before they reach the view.",
      "Name every route and generate links with `reverse` and the `{% url %}` tag so links never break when paths change.",
      "Split URLs across apps with `include` and namespaces that prevent name collisions between apps.",
      "Write thin function-based views that read `GET` and `POST` safely and return the right response for each case.",
      "Choose deliberately between function-based views and generic class-based views based on pattern repetition and clarity.",
    ],
    explanationAr: [
      "الرابط في Django ليس سلسلة نصية عابرة بل **عقد عام** يشاركه المستخدمون ومحركات البحث والإشارات المرجعية؛ لذلك يصمّم المطوّر المحترف مسارات مقروءة ومستقرة مثل `/courses/django-basics/lessons/3/` بدل `/page?id=4821&x=2`. آلية التوجيه بسيطة في ظاهرها: قائمة `urlpatterns` من أنماط `path()` تُفحص بالترتيب ويتوقف الفحص عند أول تطابق، فيُستدعى العرض المرتبط ممرَّرة إليه القيم الملتقطة من المسار كمعاملات مسمّاة. البساطة خادعة؛ فالترتيب يعني أن نمطًا عامًا مبكرًا قد يبتلع مسارات خاصة لاحقة، وأن غياب الشرطة المائلة الأخيرة أو زيادتها قد يحوّل طلبًا صحيحًا إلى `404` ما لم يتدخل `CommonMiddleware` بإعادة توجيه `APPEND_SLASH`.",
      "قوة `path()` الحقيقية في **محوّلات المسار (`Path Converters`)**: فبدل التقاط أي نص ثم التحقق منه يدويًا داخل العرض، تعلن النوع في النمط نفسه مثل `<int:lesson_id>` أو `<slug:course_slug>` أو `<uuid:token>`، فيرفض الموجّه القيم غير المطابقة أصلًا (فلا يصل `abc` إلى عرض يتوقع رقمًا) ويحوّل القيمة إلى نوع Python الصحيح قبل تمريرها. هذا نقل للتحقق من «داخل كل عرض» إلى «عند حدود النظام»، وهو مبدأ هندسي عام: ارفض المدخلات الفاسدة عند الباب. والمحوّلات المدمجة تشمل `str` (أي نص بلا شرطة مائلة) و`int` و`slug` (حروف وأرقام وشرطات) و`uuid` و`path` (يلتقط الباقي كله بما فيه الشرطات، ويستخدم بحذر في آخر النمط فقط).",
      'القاعدة التي تفصل الكود الهش عن المتين: **لا تكتب رابطًا يدويًا أبدًا**. سمِّ كل نمط بـ`name="course-detail"` ثم ولّد الرابط بـ`reverse("course-detail", kwargs={...})` في Python وبوسم `{% url \'course-detail\' course.slug %}` في القوالب؛ فإذا غيّرت المسار غدًا من `/courses/` إلى `/learn/` تحدّثت كل الروابط تلقائيًا، وإذا أخطأت في الاسم صرخ Django بخطأ `NoReverseMatch` واضح بدل رابط مكسور صامت يكتشفه المستخدم. وحين يكبر المشروع، قسّم الروابط: لكل تطبيق ملف `urls.py` خاص يضمّنه المشروع بـ`include()` مع **مساحة اسم (`Namespace`)** مثل `courses:` فتصبح الأسماء `courses:detail` و`accounts:detail` متمايزة رغم تشابهها، تمامًا كما تمنع الحزم تعارض أسماء الوحدات.',
      "أما العرض نفسه فعقد بسيط: دالة تستقبل `HttpRequest` وتعيد `HttpResponse`، ورقيقتها فضيلة. يقرأ العرض معاملات الاستعلام من `request.GET` (قاموس متعدد القيم يأتي من سلسلة `?q=django&page=2`) وبيانات النماذج من `request.POST`، ويتحقق من المنهج عند الحاجة، ويستعلم أو يفوّض لطبقة خدمات، ثم يختار الاستجابة: `render` لقالب، أو `JsonResponse` لبيانات، أو `redirect` بعد نجاح `POST` وفق نمط `Post/Redirect/Get` الذي يمنع إعادة إرسال النموذج عند التحديث، أو رفع `Http404` عند غياب المورد. والعروض الصفية العامة (`ListView` و`DetailView`) تختصر الأنماط المتكررة لكنها تخفي تدفق التحكم خلف وراثة وخطافات؛ ابدأ بالدالية حتى يصبح النمط مكررًا ومملًا فعلًا، عندها تكسب الصفية قيمتها دون أن تتحول إلى لغز.",
    ],
    explanationEn: [
      "A URL in Django is not a casual string but a **public contract** shared with users, search engines, and bookmarks; so the professional developer designs readable, stable paths such as `/courses/django-basics/lessons/3/` instead of `/page?id=4821&x=2`. The routing mechanism looks simple: a `urlpatterns` list of `path()` patterns checked in order, stopping at the first match, calling the associated view with values captured from the path as named arguments. The simplicity deceives: ordering means an early general pattern can swallow later specific routes, and a missing or extra trailing slash can turn a valid request into a 404 unless `CommonMiddleware` intervenes with the `APPEND_SLASH` redirect.",
      "The real power of `path()` lies in **path converters**: instead of capturing any text and validating it manually inside the view, you declare the type in the pattern itself, such as `<int:lesson_id>`, `<slug:course_slug>`, or `<uuid:token>`, so the resolver rejects non-matching values outright (`abc` never reaches a view expecting a number) and converts the value to the correct Python type before passing it. This moves validation from 'inside every view' to 'at the system boundary'—a general engineering principle: reject bad input at the door. Built-in converters include `str` (any text without a slash), `int`, `slug` (letters, digits, hyphens), `uuid`, and `path` (captures the rest including slashes, used carefully only at the end of a pattern).",
      'The rule separating fragile code from robust code: **never hard-code a URL**. Name every pattern with `name="course-detail"`, then generate links with `reverse("course-detail", kwargs={...})` in Python and the `{% url \'course-detail\' course.slug %}` tag in templates; if you change the path tomorrow from `/courses/` to `/learn/`, every link updates automatically, and if you mistype a name Django raises a clear `NoReverseMatch` instead of a silently broken link discovered by users. As the project grows, split URLs: each app gets its own `urls.py`, included by the project with `include()` under a **namespace** such as `courses:`, making names like `courses:detail` and `accounts:detail` distinct despite their similarity—exactly as packages prevent module-name collisions.',
      "The view itself is a simple contract: a function receiving `HttpRequest` and returning `HttpResponse`, and thinness is its virtue. The view reads query parameters from `request.GET` (a multi-value dict from a string like `?q=django&page=2`) and form data from `request.POST`, checks the method when needed, queries or delegates to a services layer, then chooses the response: `render` for a template, `JsonResponse` for data, `redirect` after a successful POST following the Post/Redirect/Get pattern that prevents form resubmission on refresh, or raising `Http404` when the resource is absent. Generic class-based views (`ListView`, `DetailView`) shorten repeated patterns but hide control flow behind inheritance and hooks; start function-based until the pattern is truly repeated and boring, at which point class-based views earn their keep without becoming a puzzle.",
    ],
    sections: [
      {
        title: {
          ar: "أنماط `path` والمحوّلات وتسمية المسارات",
          en: "`path` patterns, converters, and named routes",
        },
        paragraphs: {
          ar: [
            "اكتب النمط كما يقرأه الإنسان: مقاطع ثابتة ومعاملات ملتقطة بأنواعها. المحوّل `slug` مثالي لمعرّفات مقروءة في الروابط العامة لأنه يقبل الحروف والأرقام والشرطتين السفلية والعادية فقط، فيرفض المسافات والرموز الغريبة عند الباب. والمحوّل `int` يضمن أن معامل الدرس رقم صحيح غير سالب قبل أن يراه العرض، فلا تحتاج تحويلًا ولا معالجة `ValueError` داخل كل عرض. ولاحظ أن القيم الملتقطة تصل العرض بأنواعها المحوّلة: `int` يصل عددًا صحيحًا لا نصًا، و`uuid` يصل كائن `UUID`.",
            "سمِّ كل نمط اسمًا وصفيًا ثابتًا لا يتغير بتغيّر المسار، واعتبر الاسم واجهة برمجية داخلية تعتمد عليها القوالب والعروض والاختبارات. الأسماء القصيرة الواضحة داخل مساحة اسم التطبيق (`list` و`detail`) أفضل من أسماء طويلة مكررة (`course-list` و`course-detail`) حين توجد مساحة اسم؛ وبدون مساحة اسم اجعل الاسم فريدًا على مستوى المشروع كله. وتذكّر أن الترتيب حاكم: ضع الأنماط الخاصة قبل العامة، فلو سبق `<slug:slug>/` نمط `new/` لابتلع كلمة `new` كقيمة `slug` ولن يصل طلب الإنشاء إلى عرضه أبدًا.",
          ],
          en: [
            "Write the pattern as a human reads it: fixed segments and typed captured parameters. The `slug` converter is ideal for readable identifiers in public URLs because it accepts only letters, digits, underscores, and hyphens, rejecting spaces and odd symbols at the door. The `int` converter guarantees a lesson parameter is a non-negative integer before the view sees it, so no conversion or `ValueError` handling is needed inside every view. Note that captured values arrive already converted: `int` arrives as an integer, not text, and `uuid` as a `UUID` object.",
            "Name every pattern with a stable descriptive name that does not change when the path changes, and treat the name as an internal API that templates, views, and tests depend on. Short clear names inside an app namespace (`list`, `detail`) beat long repeated ones (`course-list`, `course-detail`) when a namespace exists; without a namespace, make the name unique project-wide. Remember that order rules: put specific patterns before general ones—if `<slug:slug>/` precedes `new/`, it swallows the word `new` as a slug value and the creation request never reaches its view.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/urls.py - أنماط منمّطة، المحدد قبل العام، وكلها مسماة
from django.urls import path

from . import views

app_name = "courses"  # namespace: reverse("courses:detail", ...)

urlpatterns = [
    path("", views.course_list, name="list"),
    path("new/", views.course_create, name="create"),       # المحدد أولًا
    path("<slug:course_slug>/", views.course_detail, name="detail"),
    path("<slug:course_slug>/lessons/<int:lesson_id>/",
         views.lesson_detail, name="lesson-detail"),
    path("invite/<uuid:token>/", views.accept_invite, name="invite"),
]

# أمثلة المطابقة:
#   /courses/                              -> course_list
#   /courses/new/ -> course_create (ليس detail!)
#   /courses/django-basics/                -> course_detail("django-basics")
#   /courses/django-basics/lessons/3/      -> lesson_detail(..., 3 as int)
#   /courses/django-basics/lessons/abc/ -> 404 (محول int يرفض)
#   /courses/Not A Slug!/ -> 404 (محول slug يرفض)`,
          explanation: {
            ar: "محوّلات دقيقة ترفض الفاسد عند الباب، وترتيب يضع الخاص قبل العام، وأسماء قصيرة داخل مساحة اسم التطبيق.",
            en: "Precise converters rejecting bad input at the door, specific-before-general ordering, and short names inside the app namespace.",
          },
          expectedOutput: `GET /courses/django-basics/lessons/3/   -> 200 (lesson_id arrives as int 3)
GET /courses/django-basics/lessons/abc/ -> 404 Not Found
GET /courses/new/                       -> 200 (create view, not detail)`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: النمط العام المبكر يبتلع الخاص اللاحق بصمت",
            en: "Warning: an early general pattern silently swallows later specific ones",
          },
          body: {
            ar: "الموجّه يتوقف عند أول تطابق ولا يحذّرك من أنماط لا تُبلغ أبدًا. إذا أعاد مسار خاص نتيجة غريبة (صفحة تفاصيل بدل نموذج إنشاء) فافحص الترتيب أولًا قبل اتهام العرض.",
            en: "The resolver stops at the first match and never warns about unreachable patterns. If a specific route returns something odd (a detail page instead of a creation form), check ordering before blaming the view.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم الروابط بـ`include` وتوليدها بـ`reverse`",
          en: "Splitting URLs with `include` and generating them with `reverse`",
        },
        paragraphs: {
          ar: [
            "روابط المشروع الجذرية موزّع حركة لا قائمة بكل صفحات الموقع: كل سطر فيها يفوّض بادئة مسار إلى ملف روابط تطبيق، مع مساحة اسم تمنع تعارض الأسماء. بهذا يستطيع تطبيق `courses` أن يعرّف `detail` وتطبيق `accounts` أن يعرّف `detail` أيضًا دون تصادم، لأن الاسم الكامل يصبح `courses:detail` و`accounts:detail`. والتطبيق بهذا يصبح قابلًا للنقل: غيّر بادئته في المشروع من `courses/` إلى `learn/` فتتحدث كل روابطه المولّدة تلقائيًا دون لمس سطر داخل التطبيق.",
            "في جهة التوليد، `reverse` في Python و`{% url %}` في القوالب وجهان لآلية واحدة: ابحث عن النمط بالاسم واملأ معاملاته. مرّر المعاملات بـ`kwargs` بأسمائها ليتضح القصد ويصمد الكود أمام إعادة ترتيب المعاملات، واعتبر خطأ `NoReverseMatch` صديقًا: إنه يصرخ عند التطوير والاختبار بدل أن يترك رابطًا مكسورًا يصل إلى المستخدم. أما كتابة `/courses/django-basics/` يدويًا في قالب أو عرض فهي دين تقني صامت ينفجر عند أول تغيير مسار.",
          ],
          en: [
            "The project's root URLconf is a traffic dispatcher, not a list of every page on the site: each line delegates a path prefix to an app's URL module under a namespace preventing name collisions. Thus `courses` can define `detail` and `accounts` can also define `detail` without clashing, because full names become `courses:detail` and `accounts:detail`. The app becomes portable: change its prefix in the project from `courses/` to `learn/` and all its generated links update automatically without touching a line inside the app.",
            "On the generation side, `reverse` in Python and `{% url %}` in templates are two faces of one mechanism: look up the pattern by name and fill its parameters. Pass parameters via `kwargs` by name so intent is clear and code survives parameter reordering, and treat `NoReverseMatch` as a friend: it screams during development and testing instead of leaving a broken link to reach users. Hand-writing `/courses/django-basics/` in a template or view is silent technical debt that explodes at the first path change.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/urls.py - الموزّع الجذري: بادئة لكل تطبيق مع فضاءات أسماء
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("courses/", include("courses.urls")),    # namespace: courses
    path("accounts/", include("accounts.urls")),  # namespace: accounts
]

# توليد الروابط في أي مكان بـPython - لا تكتب المسارات حرفيًا أبدًا:
from django.urls import reverse

list_url = reverse("courses:list")
detail_url = reverse("courses:detail", kwargs={"course_slug": "django-basics"})
lesson_url = reverse(
    "courses:lesson-detail",
    kwargs={"course_slug": "django-basics", "lesson_id": 3},
)
print(list_url)    # /courses/
print(detail_url)  # /courses/django-basics/
print(lesson_url)  # /courses/django-basics/lessons/3/

# في القوالب الآلية نفسها بثوب مختلف:
#   <a href="{% url 'courses:detail' course.slug %}">{{ course.title }}</a>`,
          explanation: {
            ar: "موزّع جذري رقيق ومساحات أسماء وتوليد روابط بالاسم؛ تغيير البادئة أو المسار يحدّث كل شيء تلقائيًا.",
            en: "A thin root dispatcher, namespaces, and name-based URL generation; changing a prefix or path updates everything automatically.",
          },
          expectedOutput: `/courses/
/courses/django-basics/
/courses/django-basics/lessons/3/`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عامل أسماء المسارات كواجهة برمجية داخلية",
            en: "Tip: treat route names as an internal API",
          },
          body: {
            ar: "القوالب والعروض والاختبارات ورسائل البريد تعتمد على أسماء المسارات؛ إعادة تسمية اسم دون بحث شامل تكسر روابط في أماكن لا تتوقعها. غيّر المسار بحرية، وغيّر الاسم بحذر وببحث في المشروع كله.",
            en: "Templates, views, tests, and emails depend on route names; renaming one without a project-wide search breaks links in places you do not expect. Change paths freely; change names carefully with a full search.",
          },
        },
      },
      {
        title: {
          ar: "العروض الدالية وقراءة الطلب واختيار الاستجابة",
          en: "Function-based views, reading the request, and choosing the response",
        },
        paragraphs: {
          ar: [
            "العرض الدالي الجيد قصير ويقرأ كقصة: اقرأ المدخلات وتحقق منها، اجلب البيانات أو فوّض لخدمة، ثم أعد الاستجابة المناسبة. معاملات الاستعلام في `request.GET` نصوص دائمًا حتى لو بدت أرقامًا، فحوّل `page` إلى عدد صحيح مع قيمة افتراضية آمنة عند الفشل بدل أن ينفجر العرض بـ`ValueError` أمام المستخدم. وبيانات `request.POST` قاموس متعدد القيم أيضًا؛ اقرأه بـ`get` مع افتراضي، ولا تفترض وجود مفتاح. وتذكّر أن `request.GET` و`request.POST` للقراءة فقط (`Immutable`) في صورتهما الأصلية؛ انسخهما إن احتجت تعديلًا.",
            "اختيار الاستجابة قرار تصميمي: `render(request, template, context)` لصفحة HTML، و`JsonResponse` لبيانات تستهلكها واجهة برمجية أو سكربت، و`redirect` بعد `POST` ناجح حتى لا يعيد التحديث إرسال النموذج (نمط `Post/Redirect/Get`)، ورفع `Http404` أو استخدام `get_object_or_404` عند غياب المورد بدل استثناء خام يتحول إلى `500`. ولتقييد المنهج استخدم مزخرفات مثل `@require_GET` أو `@require_POST` فترد الطلبات الخاطئة بـ`405 Method Not Allowed` بوضوح. الجدول التالي يلخّص قرار العرض الدالي مقابل الصفي العام.",
          ],
          en: [
            "A good function-based view is short and reads like a story: read and validate inputs, fetch data or delegate to a service, then return the right response. Query parameters in `request.GET` are always strings even when they look numeric, so convert `page` to an integer with a safe default on failure instead of exploding with `ValueError` in front of the user. `request.POST` data is also a multi-value dict; read it with `get` and a default, never assuming a key exists. Remember that `request.GET` and `request.POST` are immutable in their original form; copy them if you need to modify.",
            "Choosing the response is a design decision: `render(request, template, context)` for an HTML page, `JsonResponse` for data consumed by an API client or script, `redirect` after a successful POST so refresh does not resubmit the form (the Post/Redirect/Get pattern), and raising `Http404` or using `get_object_or_404` for a missing resource instead of a raw exception becoming a 500. To restrict methods use decorators such as `@require_GET` or `@require_POST`, rejecting wrong methods clearly with 405 Method Not Allowed. The table below summarizes the function-based versus generic class-based decision.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - عروض نحيفة: اقرأ، فوّض، استجب
from django.http import Http404, HttpRequest, JsonResponse
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.decorators.http import require_GET, require_POST

COURSES = {
    "django-basics": {"title": "Django Basics", "lessons": 21},
    "nodejs-backend": {"title": "Node.js Backend", "lessons": 21},
}


@require_GET
def course_list(request: HttpRequest):
    query = request.GET.get("q", "").strip().lower()
    try:
        page = max(1, int(request.GET.get("page", "1")))
    except ValueError:
        page = 1  # المدخل السيئ يحصل على افتراضي آمن، لا خطأ 500
    results = [c for slug, c in COURSES.items() if query in slug]
    return render(request, "courses/list.html",
                  {"courses": results, "query": query, "page": page})


@require_GET
def course_detail(request: HttpRequest, course_slug: str):
    course = COURSES.get(course_slug)
    if course is None:
        raise Http404("Course not found")  # 404 نظيف، لا انهيار
    return render(request, "courses/detail.html", {"course": course})


@require_POST
def enroll(request: HttpRequest, course_slug: str):
    if course_slug not in COURSES:
        raise Http404("Course not found")
    # ... استدعاء خدمة التسجيل هنا (دروس لاحقة) ...
    # Post/Redirect/Get: التحديث لن يعيد إرسال هذا POST.
    return redirect(reverse("courses:detail", kwargs={"course_slug": course_slug}))


@require_GET
def course_stats(request: HttpRequest, course_slug: str) -> JsonResponse:
    course = COURSES.get(course_slug)
    if course is None:
        return JsonResponse({"error": "not found"}, status=404)
    return JsonResponse({"slug": course_slug, "lessons": course["lessons"]})`,
          explanation: {
            ar: "عروض رقيقة تقرأ المدخلات بأمان وتختار الاستجابة المناسبة: قالب أو JSON أو إعادة توجيه بعد `POST` أو `404` نظيف.",
            en: "Thin views reading inputs safely and choosing the right response: template, JSON, redirect after POST, or a clean 404.",
          },
          expectedOutput: `GET /courses/?q=django&page=abc -> 200 (page safely defaults to 1)
GET /courses/unknown/           -> 404 Not Found
POST /courses/django-basics/enroll/ -> 302 redirect to the detail page
GET /courses/django-basics/stats/   -> {"slug": "django-basics", "lessons": 21}`,
        },
        table: {
          title: {
            ar: "عرض دالي أم عرض صفي عام؟",
            en: "Function-based or generic class-based view?",
          },
          headers: {
            ar: [
              "المعيار",
              "العرض الدالي (`FBV`)",
              "العرض الصفي العام (`CBV`)",
            ],
            en: [
              "Criterion",
              "Function-based view (FBV)",
              "Generic class-based view (CBV)",
            ],
          },
          rows: [
            {
              cellsAr: [
                "وضوح تدفق التحكم",
                "صريح خطوة بخطوة، سهل التتبع للمبتدئ",
                "مخفي خلف وراثة وخطافات (`get_queryset` وغيرها)",
              ],
              cellsEn: [
                "Control-flow clarity",
                "Explicit step by step, easy to trace for beginners",
                "Hidden behind inheritance and hooks (`get_queryset`, etc.)",
              ],
            },
            {
              cellsAr: [
                "الأنماط المتكررة (قائمة/تفاصيل)",
                "تكرار يدوي عند كثرة الصفحات المتشابهة",
                "`ListView` و`DetailView` تختصران التكرار بتهيئة قصيرة",
              ],
              cellsEn: [
                "Repeated patterns (list/detail)",
                "Manual repetition across many similar pages",
                "`ListView` and `DetailView` shorten repetition with brief configuration",
              ],
            },
            {
              cellsAr: [
                "المنطق المخصص المعقد",
                "طبيعي ومباشر داخل الدالة",
                "قد يتحول إلى تجاوزات متشابكة يصعب فهمها",
              ],
              cellsEn: [
                "Complex custom logic",
                "Natural and direct inside the function",
                "Can become tangled overrides that are hard to follow",
              ],
            },
            {
              cellsAr: [
                "التوصية",
                "ابدأ به حتى يتكرر النمط ويملّ",
                "اعتمده حين يصبح النمط قياسيًا متكررًا فعلًا",
              ],
              cellsEn: [
                "Recommendation",
                "Start here until the pattern repeats and bores",
                "Adopt it when the pattern is truly standard and repeated",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `redirect` بعد `POST` ليست تجميلًا",
            en: "Note: redirecting after POST is not cosmetic",
          },
          body: {
            ar: "دون إعادة التوجيه، تحديث الصفحة يعيد إرسال النموذج فيتكرر التسجيل أو الشراء. نمط `Post/Redirect/Get` يجعل التحديث آمنًا ويمنح المستخدم رابطًا قابلًا للمشاركة لصفحة النتيجة.",
            en: "Without a redirect, refreshing the page resubmits the form, duplicating enrollment or purchase. The Post/Redirect/Get pattern makes refresh safe and gives the user a shareable result-page URL.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كتابة الروابط يدويًا في القوالب والعروض",
          en: "Hard-coding URLs in templates and views",
        },
        body: {
          ar: "كل رابط مكتوب يدويًا ينكسر صامتًا عند تغيير المسار. سمِّ المسارات وولّدها بـ`reverse` و`{% url %}` دائمًا حتى يصرخ الخطأ عند التطوير لا عند المستخدم.",
          en: "Every hard-coded link breaks silently when a path changes. Name routes and generate them with `reverse` and `{% url %}` always, so errors scream in development, not for users.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "افتراض أن معاملات `request.GET` أرقام أو موجودة دائمًا",
          en: "Assuming `request.GET` parameters are numbers or always present",
        },
        body: {
          ar: "قيم الاستعلام نصوص وقد تغيب أو تفسد عمدًا؛ التحويل دون حماية يحوّل رابطًا مشوهًا إلى `500`. اقرأ بـ`get` مع افتراضي وحوّل داخل `try` بقيمة آمنة.",
          en: "Query values are strings and may be missing or deliberately malformed; unguarded conversion turns a mangled link into a 500. Read with `get` and a default, and convert inside `try` with a safe fallback.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنفيذ إجراء مغيّر للحالة عبر `GET`",
          en: "Performing a state-changing action via GET",
        },
        body: {
          ar: "طلبات `GET` يجب أن تكون آمنة وقابلة للتكرار؛ حذف أو تسجيل عبر رابط `GET` يعرّضك لتنفيذ عرضي من زواحف أو إعادة تحميل أو روابط خبيثة. الإجراءات المغيّرة عبر `POST` مع حماية `CSRF` و`@require_POST`.",
          en: "GET requests must be safe and repeatable; deleting or enrolling via a GET link invites accidental execution by crawlers, reloads, or malicious links. State changes belong in POST with CSRF protection and `@require_POST`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "روابط تطبيق دورات كاملة بأسماء ومساحة اسم",
          en: "Complete course-app URLs with names and a namespace",
        },
        prompt: {
          ar: "اكتب ملف `courses/urls.py` بمساحة اسم `courses` يضم قائمة وإنشاءً وتفاصيل بـ`slug` ودرسًا بـ`int`، وضمّنه في روابط المشروع، ثم ولّد الروابط الأربعة بـ`reverse` واطبعها للتحقق.",
          en: "Write a `courses/urls.py` with the `courses` namespace containing list, create, slug-based detail, and int-based lesson routes, include it in the project URLs, then generate all four URLs with `reverse` and print them to verify.",
        },
        requirements: {
          ar: [
            "الخاص (`new/`) قبل العام (`<slug:...>/`) وكل نمط مسمّى.",
            "تضمين بـ`include` في `config/urls.py` دون كسر `admin/`.",
            "طباعة الروابط المولّدة بـ`reverse` مع `kwargs`.",
          ],
          en: [
            "Specific (`new/`) before general (`<slug:...>/`) and every pattern named.",
            "Inclusion via `include` in `config/urls.py` without breaking `admin/`.",
            "Printed URLs generated with `reverse` and `kwargs`.",
          ],
        },
        hint: {
          ar: '`app_name = "courses"` داخل ملف روابط التطبيق هو ما يفعّل مساحة الاسم عند التضمين.',
          en: '`app_name = "courses"` inside the app\'s URL module is what activates the namespace when included.',
        },
        solution: {
          language: "python",
          code: `# courses/urls.py
from django.urls import path

from . import views

app_name = "courses"

urlpatterns = [
    path("", views.course_list, name="list"),
    path("new/", views.course_create, name="create"),
    path("<slug:course_slug>/", views.course_detail, name="detail"),
    path("<slug:course_slug>/lessons/<int:lesson_id>/",
         views.lesson_detail, name="lesson-detail"),
]

# config/urls.py
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("courses/", include("courses.urls")),
]

# التحقق (python manage.py shell):
from django.urls import reverse

print(reverse("courses:list"))                                        # /courses/
print(reverse("courses:create"))                                      # /courses/new/
print(reverse("courses:detail", kwargs={"course_slug": "django"}))    # /courses/django/
print(reverse("courses:lesson-detail",
              kwargs={"course_slug": "django", "lesson_id": 3}))      # /courses/django/lessons/3/`,
          explanation: {
            ar: "بنية روابط قابلة للنقل: تغيير بادئة التطبيق في المشروع يحدّث كل الروابط المولّدة دون لمس التطبيق.",
            en: "Portable URL structure: changing the app prefix in the project updates every generated link without touching the app.",
          },
        },
      },
      {
        title: {
          ar: "عرض بحث آمن وإجراء تسجيل بـ`POST`",
          en: "A safe search view and a POST enrollment action",
        },
        prompt: {
          ar: "اكتب عرض قائمة يقرأ `q` و`page` من الاستعلام بأمان (افتراضيات عند الغياب أو الفساد) ويعيد قالبًا، وعرض تسجيل يقبل `POST` فقط ويعيد توجيهًا إلى صفحة التفاصيل بالاسم، مع `404` نظيف لدورة مجهولة في الحالين.",
          en: "Write a list view reading `q` and `page` from the query safely (defaults when missing or malformed) returning a template, and an enrollment view accepting POST only and redirecting to the detail page by name, with a clean 404 for an unknown course in both.",
        },
        requirements: {
          ar: [
            "تحويل `page` محمي بقيمة افتراضية آمنة وحد أدنى `1`.",
            "`@require_POST` على التسجيل وإعادة توجيه بـ`reverse` (نمط `Post/Redirect/Get`).",
            "`Http404` لدورة غير موجودة بدل استثناء خام.",
          ],
          en: [
            "Protected `page` conversion with a safe default and minimum of 1.",
            "`@require_POST` on enrollment and a `reverse` redirect (Post/Redirect/Get).",
            "`Http404` for a missing course instead of a raw exception.",
          ],
        },
        hint: {
          ar: '`request.GET.get("page", "1")` يعيد نصًا دائمًا؛ التحويل والحماية مسؤوليتك داخل العرض.',
          en: '`request.GET.get("page", "1")` always returns text; conversion and guarding are your job inside the view.',
        },
        solution: {
          language: "python",
          code: `# courses/views.py
from django.http import Http404, HttpRequest
from django.shortcuts import redirect, render
from django.urls import reverse
from django.views.decorators.http import require_GET, require_POST

COURSES = {"django-basics": {"title": "Django Basics"}}


@require_GET
def course_list(request: HttpRequest):
    query = request.GET.get("q", "").strip().lower()
    try:
        page = max(1, int(request.GET.get("page", "1")))
    except ValueError:
        page = 1
    results = [c for slug, c in COURSES.items() if query in slug]
    return render(request, "courses/list.html",
                  {"courses": results, "query": query, "page": page})


@require_POST
def enroll(request: HttpRequest, course_slug: str):
    if course_slug not in COURSES:
        raise Http404("Course not found")
    # استدعاء خدمة التسجيل مكانه هنا في دروس لاحقة.
    return redirect(reverse("courses:detail",
                            kwargs={"course_slug": course_slug}))`,
          explanation: {
            ar: "مدخلات مقروءة بأمان، إجراء مغيّر عبر `POST` فقط، وإعادة توجيه بالاسم تجعل التحديث آمنًا والرابط صامدًا أمام تغيير المسار.",
            en: "Safely read inputs, a state change via POST only, and a name-based redirect making refresh safe and the link resilient to path changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرابط عقد عام: مسارات مقروءة مستقرة، وأنماط تُفحص بالترتيب فيتوقف الموجّه عند أول تطابق.",
      "محوّلات المسار (`int` و`slug` و`uuid`) ترفض الفاسد عند الباب وتسلّم العرض قيمًا بأنواع Python الصحيحة.",
      "لا روابط يدوية أبدًا: سمِّ المسارات وولّدها بـ`reverse` و`{% url %}`، وقسّمها بـ`include` ومساحات أسماء.",
      "العرض الرقيق يقرأ `GET`/`POST` بأمان مع افتراضيات، ويختار الاستجابة: قالب أو `JSON` أو إعادة توجيه أو `404` نظيف.",
      "ابدأ بالعروض الدالية الصريحة، واعتمد الصفية العامة حين يتكرر النمط القياسي فعلًا.",
    ],
    takeawaysEn: [
      "A URL is a public contract: readable stable paths, patterns checked in order with the resolver stopping at the first match.",
      "Path converters (`int`, `slug`, `uuid`) reject bad input at the door and hand the view correctly typed Python values.",
      "Never hard-code links: name routes and generate them with `reverse` and `{% url %}`, split with `include` and namespaces.",
      "A thin view reads `GET`/`POST` safely with defaults and chooses the response: template, JSON, redirect, or a clean 404.",
      "Start with explicit function-based views and adopt generic class-based views when the standard pattern truly repeats.",
    ],
    glossary: [
      {
        term: "Path Converter",
        definition: {
          ar: "نوع معلن في نمط المسار (`<int:id>`) يتحقق من القيمة ويحوّلها قبل وصولها إلى العرض.",
          en: "A type declared in the path pattern (`<int:id>`) that validates and converts the value before it reaches the view.",
        },
      },
      {
        term: "Named URL",
        definition: {
          ar: "اسم ثابت لنمط مسار يتيح توليد الرابط بـ`reverse` دون كتابته يدويًا.",
          en: "A stable name for a path pattern enabling link generation with `reverse` instead of hard-coding.",
        },
      },
      {
        term: "Namespace",
        definition: {
          ar: "بادئة أسماء لكل تطبيق (`courses:detail`) تمنع تعارض أسماء المسارات بين التطبيقات.",
          en: "A per-app name prefix (`courses:detail`) preventing route-name collisions between apps.",
        },
      },
      {
        term: "Post/Redirect/Get",
        definition: {
          ar: "نمط إعادة التوجيه بعد `POST` ناجح حتى لا يعيد تحديث الصفحة إرسال النموذج.",
          en: "Redirecting after a successful POST so page refresh does not resubmit the form.",
        },
      },
      {
        term: "QueryDict",
        definition: {
          ar: "قاموس متعدد القيم يحمل معاملات الاستعلام أو بيانات النموذج في `request.GET` و`request.POST`.",
          en: "A multi-value dict carrying query parameters or form data in `request.GET` and `request.POST`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-routing-demo.py - a miniature موجّه الروابط
# (Python نقية: منطق أول مطابقة والمحوّلات نفسه الذي يستخدمه Django)
import re

CONVERTERS = {
    "int": (r"[0-9]+", int),
    "slug": (r"[-a-zA-Z0-9_]+", str),
    "str": (r"[^/]+", str),
}


def compile_pattern(pattern: str) -> re.Pattern:
    regex = ""
    for part in pattern.strip("/").split("/") if pattern.strip("/") else []:
        match = re.fullmatch(r"<(\w+):(\w+)>", part)
        if match:
            kind, name = match.groups()
            regex += f"/(?P<{name}>{CONVERTERS[kind][0]})"
        else:
            regex += f"/{re.escape(part)}"
    return re.compile(f"^{regex}/$")


ROUTES = [
    ("courses/", "list", {}),
    ("courses/new/", "create", {}),
    ("courses/<slug:course_slug>/", "detail", {"course_slug": str}),
    ("courses/<slug:course_slug>/lessons/<int:lesson_id>/",
     "lesson-detail", {"course_slug": str, "lesson_id": int}),
]
COMPILED = [(compile_pattern(p), name, types) for p, name, types in ROUTES]


def resolve(path: str):
    for regex, name, types in COMPILED:      # أول مطابقة تفوز
        match = regex.match(path)
        if match:
            kwargs = {k: types[k](v) for k, v in match.groupdict().items()}
            return name, kwargs
    return None, {}


for path in ["/courses/", "/courses/new/", "/courses/django-basics/",
             "/courses/django-basics/lessons/3/",
             "/courses/django-basics/lessons/abc/"]:
    name, kwargs = resolve(path)
    print(path, "->", name or "404", kwargs)

# Output:
# /courses/ -> list {}
# /courses/new/ -> create {}
# /courses/django-basics/ -> detail {'course_slug': 'django-basics'}
# /courses/django-basics/lessons/3/ -> lesson-detail {'course_slug': 'django-basics', 'lesson_id': 3}
# /courses/django-basics/lessons/abc/ -> 404 {}`,
    quiz: [
      {
        questionAr:
          "مسار `courses/new/` يعرض صفحة تفاصيل دورة اسمها `new` بدل نموذج الإنشاء، والنمطان موجودان. ما السبب والإصلاح؟",
        questionEn:
          "The path `courses/new/` shows a course detail page for a course named `new` instead of the creation form, and both patterns exist. What is the cause and fix?",
        optionsAr: [
          "قاعدة البيانات فيها دورة اسمها `new` فعلًا فيجب حذفها",
          "المحوّل `slug` لا يقبل كلمة `new` فيجب تغييرها",
          "يجب إعادة تشغيل الخادم بعد كل نمط جديد",
          "نمط `<slug:course_slug>/` يسبق `new/` فيبتلعها كقيمة؛ الإصلاح وضع النمط الخاص قبل العام لأن الموجّه يتوقف عند أول تطابق",
        ],
        optionsEn: [
          "The database really contains a course named `new`, so delete it",
          "The `slug` converter rejects the word `new`, so rename it",
          "The server must be restarted after every new pattern",
          "The `<slug:course_slug>/` pattern precedes `new/` and swallows it as a value; the fix is placing the specific pattern before the general one because the resolver stops at the first match",
        ],
        answer: 3,
        explanationAr:
          "الترتيب حاكم والموجّه لا يحذّر من أنماط محجوبة؛ `slug` يقبل `new` عاديًا، ووجود دورة بهذا الاسم ليس شرطًا لحدوث الابتلاع، وخادم التطوير يعيد التحميل تلقائيًا.",
        explanationEn:
          "Order rules and the resolver never warns about shadowed patterns; `slug` accepts `new` normally, a course with that name is not required for the swallowing, and the dev server auto-reloads.",
      },
      {
        questionAr:
          "غيّر الفريق بادئة الدورات من `/courses/` إلى `/learn/` فانكسرت روابط في عشرات القوالب رغم أن العروض تعمل. ما الممارسة التي كانت ستمنع ذلك؟",
        questionEn:
          "The team changed the courses prefix from `/courses/` to `/learn/` and links broke in dozens of templates although views work. What practice would have prevented this?",
        optionsAr: [
          "إبقاء البادئتين معًا إلى الأبد",
          "كتابة الروابط كاملة مع النطاق في كل قالب",
          "تسمية المسارات وتوليد الروابط بـ`{% url %}` و`reverse` بدل كتابتها يدويًا، فتتحدث كلها بتغيير النمط وحده",
          "استخدام محوّل `path` لكل الروابط",
        ],
        optionsEn: [
          "Keeping both prefixes forever",
          "Writing full URLs with the domain in every template",
          "Naming routes and generating links with `{% url %}` and `reverse` instead of hard-coding them, so they all update from the pattern change alone",
          "Using the `path` converter for every link",
        ],
        answer: 2,
        explanationAr:
          "التوليد بالاسم يفصل الرابط عن المسار الفعلي؛ بقية الخيارات إما تجميد للماضي أو تثبيت أعمق للمسار اليدوي أو لا علاقة لها بالمشكلة.",
        explanationEn:
          "Name-based generation decouples links from the actual path; the other options freeze the past, hard-code even deeper, or are unrelated to the problem.",
      },
      {
        questionAr:
          'رابط `/courses/?page=abc` يعيد `500` لأن العرض يفعل `int(request.GET["page"])` مباشرة. ما الإصلاح الاحترافي؟',
        questionEn:
          'The link `/courses/?page=abc` returns 500 because the view does `int(request.GET["page"])` directly. What is the professional fix?',
        optionsAr: [
          "منع المستخدمين من تعديل الروابط يدويًا",
          "قراءة القيمة بـ`get` مع افتراضي وتحويلها داخل `try` بقيمة آمنة عند الفشل، لأن معاملات الاستعلام نصوص غير موثوقة دائمًا",
          "تحويل الصفحة إلى `POST` حتى لا تظهر المعاملات",
          "إضافة محوّل `int` إلى سلسلة الاستعلام",
        ],
        optionsEn: [
          "Prevent users from editing URLs manually",
          "Read the value with `get` and a default and convert inside `try` with a safe fallback, because query parameters are always untrusted strings",
          "Convert the page to POST so parameters disappear",
          "Add an `int` converter to the query string",
        ],
        answer: 1,
        explanationAr:
          "المدخلات عند الحدود غير موثوقة وتُعالج دفاعيًا؛ لا يمكن منع تعديل الروابط، و`POST` للقراءة يخالف دلالات HTTP، والمحوّلات تعمل على المسار لا على سلسلة الاستعلام.",
        explanationEn:
          "Boundary inputs are untrusted and handled defensively; URL editing cannot be prevented, POST for reading violates HTTP semantics, and converters apply to the path, not the query string.",
      },
      {
        questionAr:
          "بعد تسجيل ناجح عبر نموذج، تحديث الصفحة يكرر التسجيل. العرض يعيد قالب نجاح مباشرة بعد `POST`. ما النمط الصحيح؟",
        questionEn:
          "After a successful form enrollment, refreshing the page repeats the enrollment. The view returns a success template directly after POST. What is the correct pattern?",
        optionsAr: [
          "إعادة التوجيه بعد `POST` الناجح إلى صفحة نتيجة بـ`GET` (نمط `Post/Redirect/Get`) فيصبح التحديث آمنًا",
          "تعطيل زر التحديث في المتصفح بجافاسكربت",
          "جعل النموذج يرسل بـ`GET` بدل `POST`",
          "إخفاء النموذج بعد أول إرسال فقط",
        ],
        optionsEn: [
          "Redirect after the successful POST to a result page via GET (Post/Redirect/Get) so refresh becomes safe",
          "Disable the browser refresh button with JavaScript",
          "Make the form submit via GET instead of POST",
          "Only hide the form after the first submission",
        ],
        answer: 0,
        explanationAr:
          "إعادة التوجيه تحوّل آخر طلب إلى `GET` آمن قابل للتكرار؛ الإرسال بـ`GET` يجعل إجراءً مغيّرًا في رابط قابل للتنفيذ العرضي، وإخفاء النموذج أو تعطيل التحديث حيل واجهة لا تحل المشكلة.",
        explanationEn:
          "The redirect turns the last request into a safe repeatable GET; submitting via GET puts a state change in an accidentally executable link, and hiding the form or disabling refresh are UI tricks that do not solve it.",
      },
    ],
  },
  {
    slug: "django-templates-static-files",
    titleAr: "القوالب والملفات الثابتة في Django",
    titleEn: "Templates and static files in Django",
    summaryAr:
      "بناء طبقة العرض بمحرك قوالب Django (`Django Template Language`): المتغيرات والوسوم والمرشحات (`Variables, Tags, Filters`)، وراثة القوالب (`Template Inheritance`) بقالب أساسي وكتل (`Blocks`)، التضمين الجزئي (`Include`)، الهروب التلقائي (`Autoescaping`) والحماية من `XSS` وحدود مرشح `safe`، معالجات السياق (`Context Processors`)، والملفات الثابتة (`Static Files`) من `{% static %}` في التطوير إلى `collectstatic` و`STATIC_ROOT` في الإنتاج، مع دعم `RTL` والعربية منذ البداية.",
    summaryEn:
      "Building the presentation layer with the Django Template Language: variables, tags, and filters, template inheritance with a base template and blocks, partial includes, autoescaping and XSS protection with the limits of the `safe` filter, context processors, and static files from `{% static %}` in development to `collectstatic` and `STATIC_ROOT` in production, with RTL and Arabic support from the start.",
    duration: "115 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/templates/",
    prerequisitesAr: [
      "كتابة عروض تعيد `render` بسياق (`Context`) كما في الدرس السابق.",
      "أساسيات `HTML` و`CSS` وبنية صفحة ويب وروابط الملفات الثابتة.",
      "فهم هجوم `XSS` بوصفه حقن شيفرة في صفحة يراها مستخدم آخر.",
    ],
    prerequisitesEn: [
      "Writing views returning `render` with a context, as in the previous lesson.",
      "HTML and CSS basics, web-page structure, and static-file links.",
      "Understanding XSS as injecting script into a page another user views.",
    ],
    objectivesAr: [
      "كتابة قوالب بالمتغيرات والوسوم والمرشحات دون تسريب منطق أعمال إلى طبقة العرض.",
      "بناء قالب أساسي بوراثة وكتل وتضمين جزئي يمنع تكرار هيكل الصفحات.",
      "شرح الهروب التلقائي ومتى يكون `|safe` خطيرًا ومتى يكون مقبولًا بوعي.",
      "استخدام معالجات السياق للبيانات المشتركة بدل تمريرها يدويًا في كل عرض.",
      "إدارة الملفات الثابتة بـ`{% static %}` وفهم `collectstatic` و`STATIC_ROOT` وفرق التطوير عن الإنتاج.",
    ],
    objectivesEn: [
      "Write templates with variables, tags, and filters without leaking business logic into the presentation layer.",
      "Build a base template with inheritance, blocks, and partial includes that prevent page-structure repetition.",
      "Explain autoescaping and when `|safe` is dangerous versus consciously acceptable.",
      "Use context processors for shared data instead of passing it manually in every view.",
      "Manage static files with `{% static %}` and understand `collectstatic`, `STATIC_ROOT`, and the development/production difference.",
    ],
    explanationAr: [
      'محرك قوالب Django (`Django Template Language` أو `DTL`) مصمم بقرار واعٍ: **منطق محدود عمدًا**. تستطيع عرض المتغيرات بـ`{{ course.title }}`، والتكرار بـ`{% for %}`، والشرط بـ`{% if %}`، وتنسيق القيم بمرشحات (`Filters`) مثل `{{ price|floatformat:2 }}` و`{{ published_at|date:"Y-m-d" }}`، لكنك لا تستطيع استدعاء دوال بمعاملات ولا كتابة استعلامات ولا تنفيذ شيفرة Python اعتباطية. هذا القيد ميزة لا نقص: إنه يجبر منطق الأعمال على البقاء في العروض والنماذج والخدمات حيث يُختبر، ويجعل القالب آمنًا بيد مصمم لا يعرف Python، ويمنع تحول القوالب إلى طبقة منطق ثانية خفية. وملاحظة صامتة مهمة: المتغير المفقود في القالب يُرسم فارغًا دون خطأ افتراضيًا، فيختفي خطأ إملائي في اسم متغير بصمت؛ لذلك طابق أسماء السياق مع القالب بعناية واختبر الصفحات فعليًا.',
      'أقوى أدوات القوالب هي **الوراثة (`Template Inheritance`)**: قالب أساسي واحد (`base.html`) يعرّف هيكل الصفحة المشترك (الترويسة والتنقل والتذييل وروابط `CSS`) ويترك كتلًا (`{% block content %}`) تملؤها القوالب الأبناء عبر `{% extends "base.html" %}`. تغيير التنقل يحدث في ملف واحد فينعكس على الموقع كله، وكل صفحة جديدة ترث الاتساق والوصولية (`Accessibility`) واتجاه `RTL` تلقائيًا. ويكملها **التضمين (`{% include %}`)** لأجزاء متكررة كالبطاقات وشريط التنقل، بتمرير سياق صريح عند الحاجة. القاعدة العملية: هيكل مشترك يعني وراثة، ومكوّن متكرر داخل صفحات مختلفة يعني تضمينًا، وتكرار نسخ ولصق يعني دينًا ستدفعه عند أول تعديل شامل.',
      "أمنيًا، يهرب Django تلقائيًا (`Autoescaping`) من محارف `HTML` الخطرة في المتغيرات، فيتحول إدخال مستخدم مثل `<script>alert(1)</script>` إلى نص معروض غير منفّذ، وهذا خط دفاعك الأول ضد `XSS`. المرشح `|safe` يعطّل هذا الهروب ويعلن «هذا المحتوى موثوق»، وهو مشروع فقط لمحتوى أنتجته أنت أو نظّفته بمكتبة تنقية موثوقة، وكارثي على أي إدخال مستخدم خام. وبالمثل، لا تبنِ `HTML` بدمج نصوص في العرض ثم تمريرها بـ`safe`؛ دع القالب يرسم والهروب يحمي. وتذكّر أن الهروب يحمي سياق `HTML`؛ أما إدخال قيم داخل جافاسكربت أو روابط أو سمات فيحتاج مرشحات مخصصة مثل `escapejs` و`urlencode` بحسب السياق.",
      "أما الملفات الثابتة (`Static Files`) وهي `CSS` وجافاسكربت والصور والخطوط، فيديرها تطبيق `staticfiles`: في التطوير يخدمها خادم التطوير مباشرة من مجلدات `static/` داخل التطبيقات ومن `STATICFILES_DIRS`، وتشير إليها في القوالب بوسم `{% load static %}` ثم `{% static 'courses/app.css' %}` لا بمسارات مكتوبة يدويًا. وفي الإنتاج يجمع الأمر `collectstatic` كل الملفات إلى `STATIC_ROOT` ليخدمها الخادم العكسي أو شبكة توصيل محتوى (`CDN`) بكفاءة وبصمات إصدار (`ManifestStaticFilesStorage`) تكسر التخزين المؤقت عند التغيير. الخلط الشائع بين `STATICFILES_DIRS` (مصادر) و`STATIC_ROOT` (وجهة التجميع) و`MEDIA_ROOT` (ملفات يرفعها المستخدمون) يسبب نصف مشاكل «التنسيق اختفى في الإنتاج»؛ افصلها ذهنيًا من اليوم الأول.",
    ],
    explanationEn: [
      'The Django Template Language (DTL) is designed with a deliberate decision: **intentionally limited logic**. You can display variables with `{{ course.title }}`, loop with `{% for %}`, branch with `{% if %}`, and format values with filters such as `{{ price|floatformat:2 }}` and `{{ published_at|date:"Y-m-d" }}`, but you cannot call functions with arguments, write queries, or execute arbitrary Python. This constraint is a feature, not a lack: it forces business logic to stay in views, models, and services where it is tested, makes templates safe in the hands of a designer who does not know Python, and prevents templates from becoming a hidden second logic layer. One important silent behavior: a missing template variable renders empty without error by default, so a typo in a variable name vanishes silently; match context names to the template carefully and actually test pages.',
      'The template system\'s strongest tool is **inheritance**: one base template (`base.html`) defines the shared page structure (header, navigation, footer, CSS links) and leaves blocks (`{% block content %}`) that child templates fill via `{% extends "base.html" %}`. A navigation change happens in one file and reflects across the whole site, and every new page inherits consistency, accessibility, and RTL direction automatically. **Includes** (`{% include %}`) complement it for repeated fragments such as cards and navbars, passing explicit context when needed. The practical rule: shared structure means inheritance, a repeated component across different pages means include, and copy-paste repetition means debt you will pay at the first site-wide change.',
      "For security, Django autoescapes dangerous HTML characters in variables, so user input such as `<script>alert(1)</script>` becomes displayed, non-executed text—your first line of defense against XSS. The `|safe` filter disables this escaping and declares 'this content is trusted'; it is legitimate only for content you produced or sanitized with a trusted sanitizer, and catastrophic on any raw user input. Likewise, do not build HTML by string concatenation in the view and pass it with `safe`; let the template render and escaping protect. Remember that escaping protects the HTML context; embedding values inside JavaScript, URLs, or attributes needs context-specific filters such as `escapejs` and `urlencode`.",
      "Static files—CSS, JavaScript, images, and fonts—are managed by the `staticfiles` app: in development the dev server serves them directly from `static/` folders inside apps and from `STATICFILES_DIRS`, and templates reference them with `{% load static %}` then `{% static 'courses/app.css' %}`, never hard-coded paths. In production, `collectstatic` gathers everything into `STATIC_ROOT` for the reverse proxy or a CDN to serve efficiently, with version fingerprints (`ManifestStaticFilesStorage`) busting caches on change. The common confusion between `STATICFILES_DIRS` (sources), `STATIC_ROOT` (collection destination), and `MEDIA_ROOT` (user uploads) causes half of all 'styling vanished in production' problems; separate them mentally from day one.",
    ],
    sections: [
      {
        title: {
          ar: "المتغيرات والوسوم والمرشحات دون منطق أعمال",
          en: "Variables, tags, and filters without business logic",
        },
        paragraphs: {
          ar: [
            "يصل القالب إلى خصائص الكائنات وقيم القواميس وعناصر القوائم بنقطة واحدة موحدة (`course.title` و`course.lessons.0`)، ويستدعي المناهج بلا معاملات تلقائيًا، لكنه لا يقبل معاملات أبدًا؛ فإذا احتجت حسابًا بمعاملات فاحسبه في العرض أو النموذج ومرّر النتيجة. المرشحات تنسّق العرض لا القرار: `default` لقيمة بديلة عند الفراغ، و`length` للعد، و`date` و`floatformat` للتنسيق، و`truncatewords` للاختصار. ووسما `for` و`if` للعرض الشرطي والتكرار، مع `{% empty %}` لحالة القائمة الفارغة حتى لا تظهر صفحة بيضاء مربكة.",
            "حافظ على القالب «غبيًا» بمعنى محترف: لا استعلامات، لا قرارات صلاحيات معقدة، لا حسابات مالية. إذا وجدت نفسك تبني منطقًا متداخلًا في القالب فهذه إشارة أن المنطق مكانه العرض أو الخدمة وأن القالب يجب أن يستقبل بيانات جاهزة للعرض. واستخدم وسم `{% url %}` لكل رابط و`{% csrf_token %}` داخل كل نموذج `POST`، فهما جزء من عقد القالب الآمن لا إضافات اختيارية.",
          ],
          en: [
            "The template accesses object attributes, dict values, and list items with one unified dot syntax (`course.title`, `course.lessons.0`) and calls zero-argument methods automatically, but never accepts arguments; if you need a computation with parameters, compute it in the view or model and pass the result. Filters format presentation, not decisions: `default` for a fallback when empty, `length` for counting, `date` and `floatformat` for formatting, `truncatewords` for shortening. The `for` and `if` tags handle repetition and conditional display, with `{% empty %}` for the empty-list case so no confusing blank page appears.",
            "Keep the template 'dumb' in the professional sense: no queries, no complex permission decisions, no financial calculations. If you find yourself building nested logic in a template, that signals the logic belongs in the view or service and the template should receive display-ready data. Use the `{% url %}` tag for every link and `{% csrf_token %}` inside every POST form; both are part of the safe-template contract, not optional extras.",
          ],
        },
        code: {
          language: "html",
          snippet: `{# courses/templates/courses/list.html #}
{% extends "base.html" %}

{% block title %}الدورات | Courses{% endblock %}

{% block content %}
  <h1>دورات أكاديمية سند</h1>
  <p>{{ courses|length }} دورة متاحة{% if query %} لبحث «{{ query }}»{% endif %}</p>

  <ul class="course-grid">
    {% for course in courses %}
      <li class="course-card">
        <a href="{% url 'courses:detail' course.slug %}">
          {{ course.title|default:"دورة بلا عنوان" }}
        </a>
        <span>{{ course.lessons_count }} درسًا</span>
        <span>نُشرت في {{ course.published_at|date:"Y-m-d" }}</span>
        <p>{{ course.summary|truncatewords:18 }}</p>
      </li>
    {% empty %}
      <li>لا توجد دورات مطابقة بعد. جرّب بحثًا آخر.</li>
    {% endfor %}
  </ul>
{% endblock %}`,
          explanation: {
            ar: "قالب عرض خالص: متغيرات ومرشحات تنسيق وتكرار مع حالة فارغة وروابط مولّدة بالاسم، بلا أي منطق أعمال.",
            en: "A pure presentation template: variables, formatting filters, looping with an empty case, and name-generated links, with zero business logic.",
          },
          expectedOutput: `<h1>دورات أكاديمية سند</h1>
<p>2 دورة متاحة</p>
<ul class="course-grid">
  <li class="course-card">
    <a href="/courses/django-basics/">Django Basics</a>
    <span>21 درسًا</span>
    ...
  </li>
</ul>`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المتغير المفقود يختفي بصمت",
            en: "Warning: a missing variable vanishes silently",
          },
          body: {
            ar: "خطأ إملائي مثل `{{ course.titel }}` يرسم فراغًا دون أي خطأ، فيبدو العطل «بيانات ناقصة» بينما هو اسم متغير. طابق أسماء السياق والقالب حرفيًا، واختبر الصفحة بمحتوى حقيقي لا بفراغات.",
            en: "A typo such as `{{ course.titel }}` renders empty with no error, making the fault look like 'missing data' when it is a variable name. Match context and template names exactly, and test the page with real content, not blanks.",
          },
        },
      },
      {
        title: {
          ar: "الوراثة والتضمين ومعالجات السياق",
          en: "Inheritance, includes, and context processors",
        },
        paragraphs: {
          ar: [
            'القالب الأساسي يعرّف الهيكل مرة واحدة: `<!DOCTYPE html>` ووسم `lang` و`dir` بحسب اللغة، وروابط الملفات الثابتة، والتنقل، وكتلًا للمحتوى والعنوان وربما نصوصًا برمجية إضافية. القالب الابن يبدأ بـ`{% extends %}` في أول سطر ثم يملأ الكتل فقط؛ أي محتوى خارج الكتل في الابن يُتجاهل. وباستخدام `{{ block.super }}` يستطيع الابن إضافة إلى محتوى كتلة الأب بدل استبداله، وهو مفيد لعنوان صفحة يضيف إلى عنوان الموقع. أما التضمين فيستخرج مكوّنًا متكررًا (بطاقة دورة، شريط تنقل) إلى ملف جزئي يُدرج بـ`{% include "courses/_card.html" with course=course only %}`، وكلمة `only` تعزل سياق الجزئي بما مررته صراحة فتمنع اعتمادًا خفيًا على متغيرات الصفحة.',
            'معالجات السياق (`Context Processors`) دوال تضيف بيانات مشتركة إلى سياق كل قالب يُرسم بـ`render`: المستخدم الحالي (`request.user` عبر معالج المصادقة)، والرسائل، وإعدادات مثل اسم الموقع أو روابط التنقل. تسجّلها في `TEMPLATES[0]["OPTIONS"]["context_processors"]` في الإعدادات. استخدمها للبيانات العالمية حقًا فقط؛ فكل معالج يعمل مع كل طلب، واستعلام قاعدة بيانات ثقيل داخل معالج سياق يبطئ الموقع كله. البيانات الخاصة بصفحة يمررها عرضها صراحة، والعالمية الخفيفة فقط للمعالجات.',
          ],
          en: [
            "The base template defines structure once: the doctype, `lang` and `dir` attributes per language, static-file links, navigation, and blocks for content, title, and maybe extra scripts. A child template starts with `{% extends %}` on the first line, then fills blocks only; any child content outside blocks is ignored. With `{{ block.super }}` a child can add to a parent block's content instead of replacing it, useful for a page title extending the site title. Includes extract a repeated component (course card, navbar) into a partial inserted with `{% include \"courses/_card.html\" with course=course only %}`; the `only` keyword isolates the partial's context to what you passed explicitly, preventing hidden dependence on page variables.",
            'Context processors are functions adding shared data to every template rendered with `render`: the current user (`request.user` via the auth processor), messages, and settings such as the site name or navigation links. You register them in `TEMPLATES[0]["OPTIONS"]["context_processors"]` in settings. Use them only for truly global data; every processor runs on every request, and a heavy database query inside a context processor slows the whole site. Page-specific data is passed explicitly by its view; only light global data belongs in processors.',
          ],
        },
        code: {
          language: "html",
          snippet: `{# templates/base.html - البنية مرة واحدة وكتل للأبناء #}
{% load static %}
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{% block title %}أكاديمية سند{% endblock %}</title>
  <link rel="stylesheet" href="{% static 'css/app.css' %}">
</head>
<body>
  <header>
    <nav>
      <a href="{% url 'courses:list' %}">الدورات</a>
      {% if user.is_authenticated %}
        <span>مرحبًا {{ user.username }}</span>
      {% else %}
        <a href="{% url 'accounts:login' %}">تسجيل الدخول</a>
      {% endif %}
    </nav>
  </header>
  <main>{% block content %}{% endblock %}</main>
  <footer>Sanad Academy</footer>
  {% block scripts %}{% endblock %}
</body>
</html>

{# courses/templates/courses/_card.html - جزء قابل لإعادة الاستخدام #}
<article class="course-card">
  <a href="{% url 'courses:detail' course.slug %}">{{ course.title }}</a>
  <p>{{ course.summary|truncatewords:14 }}</p>
</article>

{# الاستخدام داخل قالب قائمة:
   {% include "courses/_card.html" with course=course only %} #}`,
          explanation: {
            ar: "هيكل واحد بوراثة وكتل واتجاه `RTL` وروابط مولّدة، ومكوّن بطاقة قابل لإعادة الاستخدام بسياق معزول صريح.",
            en: "One structure with inheritance, blocks, RTL direction, and generated links, plus a reusable card component with explicitly isolated context.",
          },
          expectedOutput: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
...
  <main><h1>دورات أكاديمية سند</h1> ... </main>
...
</html>`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بـ`RTL` و`lang` من القالب الأساسي",
            en: "Tip: start with RTL and `lang` in the base template",
          },
          body: {
            ar: 'ضبط `lang="ar" dir="rtl"` في القالب الأساسي يجعل كل صفحة عربية صحيحة الاتجاه وقارئات الشاشة تفهم لغتها، بدل إصلاح كل صفحة لاحقًا. وفي موقع ثنائي اللغة اشتق القيمتين من لغة الطلب الحالية.',
            en: 'Setting `lang="ar" dir="rtl"` in the base template makes every Arabic page correctly directed and understandable to screen readers, instead of fixing each page later. In a bilingual site, derive both values from the current request language.',
          },
        },
      },
      {
        title: {
          ar: "الهروب التلقائي والملفات الثابتة حتى الإنتاج",
          en: "Autoescaping and static files through to production",
        },
        paragraphs: {
          ar: [
            "الهروب التلقائي يعمل افتراضيًا في قوالب Django: كل متغير يُهرب من `<` و`>` و`&` وعلامات الاقتباس قبل الإدراج، فيعرض إدخال المستخدم كنص لا كشيفرة. لا تعطّله إلا بوعي كامل: مرشح `|safe` على محتوى أنتجته أو نقّيته، وكتلة `{% autoescape off %}` نادرًا جدًا ولمحتوى موثوق بالكامل. وانتبه للسياقات الأخرى: قيمة داخل جافاسكربت تحتاج `escapejs`، وداخل رابط تحتاج `urlencode`، وداخل سمة تحتاج اقتباسًا صحيحًا؛ الهروب الافتراضي مصمم لسياق نص `HTML` لا لكل سياق.",
            "الملفات الثابتة في التطوير تُخدم تلقائيًا ما دام `DEBUG=True` وتطبيق `staticfiles` مسجلًا، وتشير إليها بـ`{% static %}` الذي يبني الرابط من `STATIC_URL`. في الإنتاج تنقلب الصورة: Django نفسه لا يخدم الملفات الثابتة بكفاءة، فتجمعها بـ`python manage.py collectstatic` إلى `STATIC_ROOT` ويخدمها الخادم العكسي أو `CDN`، ويفضّل تخزين بصمات (`ManifestStaticFilesStorage`) يضيف تجزئة محتوى إلى اسم الملف فيكسر التخزين المؤقت عند التغيير ويسمح بتخزين طويل الأمد بأمان. الجدول التالي يفصل الإعدادات الثلاثة المُربكة.",
          ],
          en: [
            "Autoescaping is on by default in Django templates: every variable is escaped for `<`, `>`, `&`, and quotes before insertion, so user input displays as text, not code. Disable it only with full awareness: the `|safe` filter on content you produced or sanitized, and `{% autoescape off %}` blocks very rarely for fully trusted content. Mind other contexts: a value inside JavaScript needs `escapejs`, inside a URL needs `urlencode`, and inside an attribute needs correct quoting; default escaping is designed for the HTML text context, not every context.",
            "Static files in development are served automatically while `DEBUG=True` and the `staticfiles` app is registered, referenced with `{% static %}` building the URL from `STATIC_URL`. In production the picture flips: Django itself does not serve static files efficiently, so you gather them with `python manage.py collectstatic` into `STATIC_ROOT` for the reverse proxy or CDN to serve, preferably with fingerprint storage (`ManifestStaticFilesStorage`) adding a content hash to filenames, busting caches on change and allowing safe long-term caching. The table below separates the three confusing settings.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - الملفات الثابتة: المصادر مقابل الوجهة مقابل الرفوعات
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

STATIC_URL = "static/"  # بادئة الرابط التي تولّدها القوالب عبر {% static %}

# المصادر في التطوير: مجلدات static/ في التطبيقات تُوجد تلقائيًا؛
# أضف مجلدات مصادر على مستوى المشروع هنا إن وجدت.
STATICFILES_DIRS = [BASE_DIR / "static"]

# وجهة collectstatic في الإنتاج (يخدمها الوكيل/CDN).
# لا توجّه هذا إلى مجلد مصدر أبدًا، ولا ترفع محتوياته أبدًا.
STATIC_ROOT = BASE_DIR / "staticfiles"

# رفوعات المستخدم عالم مختلف تمامًا:
MEDIA_URL = "media/"
MEDIA_ROOT = BASE_DIR / "media"

# بصمة الإنتاج (كسر التخزين المؤقت) - Django 5.x:
STORAGES = {
    "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
    "staticfiles": {
        "BACKEND": "django.contrib.staticfiles.storage.ManifestStaticFilesStorage",
    },
}

# تسلسل النشر:
#   python manage.py collectstatic --noinput
#   # الوكيل العكسي يخدم /static/ من STATIC_ROOT، وDjango يخدم الصفحات`,
          explanation: {
            ar: "فصل واضح بين مصادر الملفات الثابتة ووجهة تجميعها وملفات المستخدمين، مع بصمات إنتاج تكسر التخزين المؤقت بأمان.",
            en: "Clear separation between static sources, their collection destination, and user uploads, with production fingerprints busting caches safely.",
          },
          expectedOutput: `$ python manage.py collectstatic --noinput
128 static files copied to '/srv/sanad/staticfiles', 0 unmodified.
# {% static 'css/app.css' %} الآن يصيّر /static/css/app.8f3c1a2b.css`,
        },
        table: {
          title: {
            ar: "فصل إعدادات الملفات الثابتة والوسائط",
            en: "Separating static and media settings",
          },
          headers: {
            ar: ["الإعداد", "المعنى", "الخطأ الشائع"],
            en: ["Setting", "Meaning", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "`STATICFILES_DIRS`",
                "مجلدات مصدر إضافية يبحث فيها Django عن ملفات ثابتة",
                "وضع وجهة التجميع فيها أو نسيان مجلد المشروع",
              ],
              cellsEn: [
                "`STATICFILES_DIRS`",
                "Extra source folders Django searches for static files",
                "Putting the collection destination there or forgetting the project folder",
              ],
            },
            {
              cellsAr: [
                "`STATIC_ROOT`",
                "وجهة `collectstatic` في الإنتاج يخدمها الخادم العكسي",
                "توجيهها إلى مجلد مصدر أو رفع محتوياتها إلى Git",
              ],
              cellsEn: [
                "`STATIC_ROOT`",
                "The `collectstatic` destination in production, served by the reverse proxy",
                "Pointing it at a source folder or committing its contents to Git",
              ],
            },
            {
              cellsAr: [
                "`MEDIA_ROOT` / `MEDIA_URL`",
                "ملفات يرفعها المستخدمون (صور، مرفقات) لا ملفات المشروع",
                "خلطها بالملفات الثابتة فتضيع عند كل نشر",
              ],
              cellsEn: [
                "`MEDIA_ROOT` / `MEDIA_URL`",
                "User-uploaded files (images, attachments), not project files",
                "Mixing them with static files so they vanish on every deploy",
              ],
            },
            {
              cellsAr: [
                "`{% static %}`",
                "وسم يبني رابط الملف الثابت من `STATIC_URL` والبصمة",
                "كتابة `/static/css/app.css` يدويًا في القوالب",
              ],
              cellsEn: [
                "`{% static %}`",
                "Tag building the static URL from `STATIC_URL` and fingerprint",
                "Hand-writing `/static/css/app.css` in templates",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: `|safe` على إدخال مستخدم يعني `XSS` جاهزًا",
            en: "Security: `|safe` on user input means ready-made XSS",
          },
          body: {
            ar: "تعليق مستخدم يعرض بـ`{{ comment.body|safe }}` ينفّذ أي سكربت حقنه صاحبه في متصفحات الزوار. اعرض إدخال المستخدم مهربًا دائمًا، ولا تستخدم `safe` إلا بعد تنقية موثوقة لمحتوى غني مقصود.",
            en: "A user comment rendered with `{{ comment.body|safe }}` executes any script its author injected in visitors' browsers. Always render user input escaped, and use `safe` only after trusted sanitization of intentionally rich content.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "استخدام `|safe` أو `autoescape off` على محتوى مستخدم",
          en: "Using `|safe` or `autoescape off` on user content",
        },
        body: {
          ar: "الهروب التلقائي خط دفاعك الأول ضد `XSS`؛ تعطيله على إدخال خام يسلّم متصفحات الزوار للمهاجم. محتوى غني مقصود يحتاج تنقية بمكتبة موثوقة أولًا ثم `safe` بوعي.",
          en: "Autoescaping is your first XSS defense; disabling it on raw input hands visitors' browsers to the attacker. Intentionally rich content needs trusted sanitization first, then conscious `safe`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسخ هيكل الصفحة في كل قالب بدل الوراثة",
          en: "Copying page structure into every template instead of inheritance",
        },
        body: {
          ar: "تكرار الترويسة والتنقل في عشرين قالبًا يعني عشرين تعديلًا عند أول تغيير واتساقًا مستحيلًا. قالب أساسي واحد وكتل وتضمينات للمكونات المتكررة.",
          en: "Repeating header and navigation in twenty templates means twenty edits at the first change and impossible consistency. One base template, blocks, and includes for repeated components.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "خلط `STATIC_ROOT` بالمصادر أو توقع خدمة Django للثابت في الإنتاج",
          en: "Confusing `STATIC_ROOT` with sources or expecting Django to serve static in production",
        },
        body: {
          ar: "في الإنتاج لا يخدم Django الملفات الثابتة بكفاءة؛ دون `collectstatic` وخادم عكسي يختفي التنسيق. افصل المصادر عن الوجهة عن ملفات المستخدمين من اليوم الأول.",
          en: "In production Django does not serve static files efficiently; without `collectstatic` and a reverse proxy, styling vanishes. Separate sources, destination, and user files from day one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قالب أساسي وصفحة قائمة ترثه",
          en: "A base template and a list page inheriting it",
        },
        prompt: {
          ar: "أنشئ `base.html` بهيكل عربي `RTL` وتنقل وكتلتي عنوان ومحتوى ورابط ملف ثابت عبر `{% static %}`، ثم صفحة قائمة دورات ترثه وتعرض الدورات بحلقة مع حالة فارغة وروابط مولّدة بالاسم وبطاقة جزئية مضمّنة بسياق معزول.",
          en: "Create `base.html` with Arabic RTL structure, navigation, title and content blocks, and a static-file link via `{% static %}`, then a course list page inheriting it, looping courses with an empty case, name-generated links, and an included card partial with isolated context.",
        },
        requirements: {
          ar: [
            "وراثة بـ`extends` وكتل لا محتوى خارجها في الابن.",
            "حلقة مع `{% empty %}` وروابط `{% url %}` ومرشح تنسيق واحد على الأقل.",
            "تضمين جزئي بـ`with ... only` وملف ثابت بـ`{% static %}`.",
          ],
          en: [
            "Inheritance with `extends` and blocks, no child content outside blocks.",
            "A loop with `{% empty %}`, `{% url %}` links, and at least one formatting filter.",
            "A partial include with `with ... only` and a static file via `{% static %}`.",
          ],
        },
        hint: {
          ar: "`{% load static %}` يجب أن يسبق أول استخدام لوسم `static` في القالب نفسه.",
          en: "`{% load static %}` must precede the first use of the `static` tag in the same template.",
        },
        solution: {
          language: "html",
          code: `{# templates/base.html #}
{% load static %}
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <title>{% block title %}أكاديمية سند{% endblock %}</title>
  <link rel="stylesheet" href="{% static 'css/app.css' %}">
</head>
<body>
  <nav><a href="{% url 'courses:list' %}">الدورات</a></nav>
  <main>{% block content %}{% endblock %}</main>
</body>
</html>

{# courses/templates/courses/_card.html #}
<article>
  <a href="{% url 'courses:detail' course.slug %}">{{ course.title }}</a>
  <p>{{ course.summary|truncatewords:14 }}</p>
</article>

{# courses/templates/courses/list.html #}
{% extends "base.html" %}
{% block title %}الدورات | أكاديمية سند{% endblock %}
{% block content %}
  <h1>الدورات ({{ courses|length }})</h1>
  {% for course in courses %}
    {% include "courses/_card.html" with course=course only %}
  {% empty %}
    <p>لا توجد دورات بعد.</p>
  {% endfor %}
{% endblock %}`,
          explanation: {
            ar: "هيكل واحد يرثه الجميع، ومكوّن بطاقة معزول السياق، وروابط وملفات ثابتة مولّدة لا مكتوبة يدويًا.",
            en: "One structure everyone inherits, an isolated-context card component, and generated links and static files instead of hard-coded ones.",
          },
        },
      },
      {
        title: {
          ar: "عرض تعليقات آمن من `XSS`",
          en: "Rendering comments safely against XSS",
        },
        prompt: {
          ar: "اكتب قالبًا يعرض تعليقات المستخدمين (الاسم والنص والتاريخ) بحيث يظهر أي `HTML` محقون كنص غير منفّذ، واشرح في تعليق قالب لماذا لا تستخدم `|safe` هنا، ومتى قد تستخدمه مشروعًا بعد تنقية.",
          en: "Write a template rendering user comments (name, body, date) so any injected HTML appears as non-executed text, and explain in a template comment why you do not use `|safe` here and when you might legitimately use it after sanitization.",
        },
        requirements: {
          ar: [
            "عرض مهرب افتراضيًا دون `|safe` على أي إدخال مستخدم.",
            "تنسيق تاريخ بمرشح وحالة قائمة فارغة.",
            "تعليق يشرح شرط استخدام `safe` المشروع (تنقية موثوقة أولًا).",
          ],
          en: [
            "Default escaped rendering with no `|safe` on any user input.",
            "Date formatting with a filter and an empty-list case.",
            "A comment explaining the legitimate `safe` condition (trusted sanitization first).",
          ],
        },
        hint: {
          ar: "لا تحتاج أي مرشح خاص للحماية؛ الهروب التلقائي يعمل ما لم تعطّله أنت.",
          en: "You need no special filter for protection; autoescaping works unless you disable it yourself.",
        },
        solution: {
          language: "html",
          code: `{# comments.html - مدخل المستخدم يُعرض مهرّبًا دائمًا هنا.
   |safe would execute injected scripts in visitors' browsers (XSS).
   It is legitimate only for content we produced or passed through a
   trusted HTML sanitizer first - never for raw user input. #}
<section class="comments">
  <h2>التعليقات ({{ comments|length }})</h2>
  {% for comment in comments %}
    <article class="comment">
      <header>
        <strong>{{ comment.author_name }}</strong>
        <time>{{ comment.created_at|date:"Y-m-d H:i" }}</time>
      </header>
      {# التهريب التلقائي يحوّل <script>...</script> إلى نص مرئي. #}
      <p>{{ comment.body|linebreaksbr }}</p>
    </article>
  {% empty %}
    <p>لا تعليقات بعد. كن أول من يعلّق.</p>
  {% endfor %}
</section>`,
          explanation: {
            ar: "الحماية افتراضية لا تحتاج تفعيلًا؛ الخطر يبدأ فقط حين يعطّلها المطوّر بـ`safe` دون تنقية.",
            en: "Protection is default and needs no enabling; danger begins only when the developer disables it with `safe` without sanitization.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قوالب Django محدودة المنطق عمدًا: عرض وتنسيق فقط، ومنطق الأعمال في العروض والنماذج والخدمات.",
      "الوراثة بقالب أساسي وكتل تمنع تكرار الهيكل، والتضمين يعزل المكونات المتكررة بسياق صريح.",
      "الهروب التلقائي يحمي من `XSS` افتراضيًا؛ `|safe` فقط لمحتوى موثوق أو منقّى، أبدًا لإدخال خام.",
      "معالجات السياق للبيانات العالمية الخفيفة فقط، وبيانات الصفحة يمررها عرضها صراحة.",
      "الملفات الثابتة بـ`{% static %}`، ومصادرها غير وجهة `collectstatic` غير ملفات المستخدمين.",
    ],
    takeawaysEn: [
      "Django templates are deliberately logic-limited: presentation and formatting only, business logic in views, models, and services.",
      "Inheritance with a base template and blocks prevents structure repetition; includes isolate repeated components with explicit context.",
      "Autoescaping protects against XSS by default; `|safe` only for trusted or sanitized content, never raw input.",
      "Context processors are for light global data only; page data is passed explicitly by its view.",
      "Static files via `{% static %}`, with sources distinct from the `collectstatic` destination and from user files.",
    ],
    glossary: [
      {
        term: "Template Inheritance",
        definition: {
          ar: "بناء قالب أساسي بهيكل مشترك وكتل تملؤها القوالب الأبناء عبر `extends`.",
          en: "Building a base template with shared structure and blocks that child templates fill via `extends`.",
        },
      },
      {
        term: "Block",
        definition: {
          ar: "منطقة مسمّاة في القالب الأساسي يستبدلها الابن أو يضيف إليها بـ`block.super`.",
          en: "A named region in the base template that a child replaces or extends with `block.super`.",
        },
      },
      {
        term: "Autoescaping",
        definition: {
          ar: "هروب تلقائي من محارف `HTML` الخطرة في المتغيرات لحماية الصفحة من حقن الشيفرة.",
          en: "Automatic escaping of dangerous HTML characters in variables to protect the page from script injection.",
        },
      },
      {
        term: "Context Processor",
        definition: {
          ar: "دالة تضيف بيانات مشتركة إلى سياق كل قالب، للبيانات العالمية الخفيفة فقط.",
          en: "A function adding shared data to every template's context, for light global data only.",
        },
      },
      {
        term: "collectstatic",
        definition: {
          ar: "أمر يجمع الملفات الثابتة من كل المصادر إلى `STATIC_ROOT` لخدمتها إنتاجيًا بكفاءة.",
          en: "The command gathering static files from all sources into `STATIC_ROOT` for efficient production serving.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-template-demo.py - الوراثة والتهريب التلقائي، بمحاكاة
# (Python نقية: تحاكي وراثة كتل DTL وتهريب HTML)
import html


def render_base(title: str, content: str) -> str:
    return (f'<html lang="ar" dir="rtl"><head><title>{html.escape(title)}'
            f'</title></head><body><nav>Sanad Academy</nav>'
            f'<main>{content}</main></body></html>')


def render_course_card(course: dict) -> str:
    # التهريب التلقائي: عنوان/ملخص يتحكم فيه المستخدم لا يحقن HTML أبدًا.
    title = html.escape(course["title"])
    summary = html.escape(course["summary"])
    return f'<article><h2>{title}</h2><p>{summary}</p></article>'


courses = [
    {"title": "Django Basics", "summary": "MVT, URLs, templates, ORM"},
    {"title": "<script>alert('xss')</script>", "summary": "attack attempt"},
]

cards = "".join(render_course_card(c) for c in courses)
page = render_base("الدورات", f"<h1>الدورات</h1>{cards}")
print(page)

assert "<script>alert" not in page          # الوسم المحقون عُطّل
assert "&lt;script&gt;" in page             # يظهر كنص غير مؤذٍ
print("autoescaping verified: injected markup rendered as text")

# Output:
# <html lang="ar" dir="rtl">...<h2>&lt;script&gt;alert('xss')&lt;/script&gt;</h2>...
# هروب تلقائي موثّق: ترميز محقون صُيّر نصًا`,
    quiz: [
      {
        questionAr:
          "تعليق مستخدم يحتوي `<script>` ظهر منفّذًا في متصفحات الزوار بعد أن كتب مطوّر `{{ comment.body|safe }}` «لتحسين التنسيق». ما التشخيص والإصلاح؟",
        questionEn:
          "A user comment containing `<script>` executed in visitors' browsers after a developer wrote `{{ comment.body|safe }}` 'to improve formatting'. What is the diagnosis and fix?",
        optionsAr: [
          "مرشح `safe` عطّل الهروب التلقائي فحوّل إدخالًا خامًا إلى `HTML` منفّذ (`XSS`)؛ الإصلاح إزالة `safe` وترك الهروب الافتراضي، أو تنقية موثوقة قبل أي محتوى غني مقصود",
          "المتصفحات الحديثة تنفّذ أي نص داخل تعليق تلقائيًا",
          "المشكلة في قاعدة البيانات التي خزّنت السكربت",
          "يجب حذف التعليقات من الموقع نهائيًا",
        ],
        optionsEn: [
          "The `safe` filter disabled autoescaping, turning raw input into executed HTML (XSS); the fix is removing `safe` and keeping default escaping, or trusted sanitization before any intentionally rich content",
          "Modern browsers automatically execute any text inside a comment",
          "The problem is the database storing the script",
          "Comments must be removed from the site entirely",
        ],
        answer: 0,
        explanationAr:
          "التخزين ليس الجريمة بل العرض غير المهروب؛ الهروب الافتراضي كان سيعرض السكربت نصًا، وحذف ميزة التعليقات هروب من إصلاح سطر واحد.",
        explanationEn:
          "Storage is not the crime; unescaped rendering is. Default escaping would have shown the script as text, and deleting the comments feature evades a one-line fix.",
      },
      {
        questionAr:
          "تغيير رابط التنقل الرئيسي تطلب تعديل 23 قالبًا ونسي الفريق ثلاثة. ما البنية التي تمنع تكرار ذلك؟",
        questionEn:
          "Changing the main navigation link required editing 23 templates and the team missed three. What structure prevents this from recurring?",
        optionsAr: [
          "بحث واستبدال أسرع في المحرر",
          "نسخ القوالب إلى مجلد واحد مشترك",
          "توليد القوالب بجافاسكربت في المتصفح",
          "قالب أساسي واحد بالتنقل والهيكل وكتل يملؤها الأبناء عبر الوراثة، فيحدث التغيير في ملف واحد وينعكس على الجميع",
        ],
        optionsEn: [
          "Faster find-and-replace in the editor",
          "Copying templates into one shared folder",
          "Generating templates with JavaScript in the browser",
          "One base template holding navigation and structure with blocks children fill via inheritance, so the change happens in one file and reflects everywhere",
        ],
        answer: 3,
        explanationAr:
          "الوراثة تزيل التكرار بنيويًا؛ البحث والاستبدال يعالج العرض لا السبب، وبقية الخيارات لا توحّد الهيكل.",
        explanationEn:
          "Inheritance removes repetition structurally; find-and-replace treats the symptom, and the other options do not unify structure.",
      },
      {
        questionAr:
          "في الإنتاج اختفى تنسيق الموقع كاملًا رغم عمله محليًا، و`DEBUG=False` ولا خادم عكسي يخدم `/static/`. ما السبب والإصلاح؟",
        questionEn:
          "In production the site's styling vanished entirely although it worked locally, with `DEBUG=False` and no reverse proxy serving `/static/`. What is the cause and fix?",
        optionsAr: [
          "ملفات `CSS` لا تعمل مع `DEBUG=False` أصلًا",
          "يجب إعادة تفعيل `DEBUG` في الإنتاج ليعمل التنسيق",
          "في التطوير يخدم Django الملفات الثابتة تلقائيًا، أما الإنتاج فيتطلب `collectstatic` إلى `STATIC_ROOT` وخادمًا عكسيًا أو `CDN` يخدمها؛ دون ذلك تعيد روابط `{% static %}` خطأ `404`",
          "المتصفح يحظر `CSS` من نطاقات جديدة",
        ],
        optionsEn: [
          "CSS files do not work with `DEBUG=False` at all",
          "`DEBUG` must be re-enabled in production for styling to work",
          "In development Django serves static files automatically, while production requires `collectstatic` into `STATIC_ROOT` and a reverse proxy or CDN serving them; without that, `{% static %}` URLs return 404",
          "The browser blocks CSS from new domains",
        ],
        answer: 2,
        explanationAr:
          "خدمة الثابت التلقائية ميزة تطوير فقط؛ إعادة التصحيح إنتاجيًا ثغرة لا إصلاح، وبقية الخيارات لا تفسر النمط.",
        explanationEn:
          "Automatic static serving is a development-only convenience; re-enabling debug in production is a vulnerability, not a fix, and the other options do not explain the pattern.",
      },
      {
        questionAr:
          "صفحة تعرض عنوان دورة فارغًا رغم وجوده في قاعدة البيانات، والقالب فيه `{{ course.titel }}` والعرض يمرر `course` صحيحًا. لماذا لم يظهر خطأ؟",
        questionEn:
          "A page shows an empty course title although it exists in the database; the template has `{{ course.titel }}` and the view passes `course` correctly. Why did no error appear?",
        optionsAr: [
          "قاعدة البيانات تعيد عنوانًا فارغًا أحيانًا",
          "متغيرات القالب المفقودة أو الخاطئة الإملاء تُرسم فارغة بصمت افتراضيًا في Django؛ الإصلاح تصحيح الاسم ومطابقة السياق واختبار الصفحة بمحتوى حقيقي",
          "المتصفح يخفي العناوين الطويلة",
          "الهروب التلقائي حذف العنوان لأنه عربي",
        ],
        optionsEn: [
          "The database sometimes returns an empty title",
          "Missing or misspelled template variables render silently empty by default in Django; the fix is correcting the name, matching the context, and testing the page with real content",
          "The browser hides long titles",
          "Autoescaping deleted the title because it is Arabic",
        ],
        answer: 1,
        explanationAr:
          "الصمت الافتراضي للمتغيرات المفقودة سلوك موثّق في محرك القوالب؛ بقية الخيارات لا علاقة لها بخطأ إملائي في اسم خاصية.",
        explanationEn:
          "Silent rendering of missing variables is documented template-engine behavior; the other options are unrelated to a misspelled attribute name.",
      },
    ],
  },
];
