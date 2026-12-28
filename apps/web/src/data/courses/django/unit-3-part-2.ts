import type { CourseLesson } from "@/data/course-types";

export const djangoUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "django-production-deployment-gunicorn",
    titleAr:
      "النشر الإنتاجي: `Gunicorn` والملفات الثابتة و`HTTPS` و`PostgreSQL`",
    titleEn:
      "Production deployment: Gunicorn, static files, HTTPS, and PostgreSQL",
    summaryAr:
      "نقل مشروع Django من جهاز التطوير إلى إنتاج آمن قابل للتشغيل: خادم `Gunicorn` بعمال مضبوطين خلف وكيل عكسي، جمع الملفات الثابتة (`collectstatic`) وخدمتها بـ`WhiteNoise` أو تخزين كائنات، إعدادات إنتاج من البيئة مع `DEBUG=False` وفحص `check --deploy`، فرض `HTTPS` وترويسات `HSTS` وكوكيز آمنة، `PostgreSQL` باتصالات مستمرة وهجرات في مرحلة إصدار منفصلة، وقائمة تحقق نشر تمنع الكوارث الصامتة الشائعة.",
    summaryEn:
      "Taking a Django project from a development machine to safe, operable production: Gunicorn with tuned workers behind a reverse proxy, collecting static files and serving them via WhiteNoise or object storage, production settings from the environment with `DEBUG=False` and the `check --deploy` audit, enforcing HTTPS with HSTS headers and secure cookies, PostgreSQL with persistent connections and migrations in a separate release phase, and a deployment checklist preventing common silent disasters.",
    duration: "120 دقيقة",
    source:
      "https://docs.djangoproject.com/en/5.2/howto/deployment/wsgi/gunicorn/",
    prerequisitesAr: [
      "وحدتا Django ودروس الواجهة والاختبار والمهام: إعدادات من البيئة وواجهة محمية واختبارات و`CI`.",
      "فهم `HTTPS` والشهادات والوكيل العكسي (`Reverse Proxy`) بوصفه بابًا عامًا أمام خادم التطبيق.",
      "تشغيل عمليات وخدمات على خادم أو منصة حاويات، وقراءة سجلّاتها عند الفشل.",
    ],
    prerequisitesEn: [
      "Both Django units and the API, testing, and tasks lessons: environment settings, a protected API, tests, and CI.",
      "HTTPS, certificates, and the reverse proxy as the public door in front of the application server.",
      "Running processes and services on a server or container platform, and reading their logs on failure.",
    ],
    objectivesAr: [
      "تشغيل Django إنتاجيًا بـ`Gunicorn` بعمال وخيوط ومهلات مضبوطة خلف وكيل عكسي ينهي `TLS`.",
      "جمع الملفات الثابتة وخدمتها بـ`WhiteNoise` مضغوطة ومبصومة الاسم أو بتخزين كائنات وشبكة توصيل.",
      "ضبط إعدادات الإنتاج من البيئة واجتياز `manage.py check --deploy` دون تحذيرات أمنية متبقية.",
      "فرض `HTTPS` مع `HSTS` وكوكيز آمنة وأصول `CSRF` موثوقة صريحة دون كسر الواجهة المنفصلة.",
      "تشغيل `PostgreSQL` إنتاجيًا باتصالات مستمرة وهجرات مرحلة إصدار ونسخ احتياطي مختبر الاستعادة.",
    ],
    objectivesEn: [
      "Run Django in production with Gunicorn—tuned workers, threads, and timeouts—behind a TLS-terminating reverse proxy.",
      "Collect static files and serve them via WhiteNoise, compressed and fingerprinted, or object storage with a CDN.",
      "Configure production settings from the environment and pass `manage.py check --deploy` with no remaining security warnings.",
      "Enforce HTTPS with HSTS, secure cookies, and explicit trusted CSRF origins without breaking the separate frontend.",
      "Run production PostgreSQL with persistent connections, release-phase migrations, and backups with tested restores.",
    ],
    explanationAr: [
      "خادم التطوير `runserver` أداة راحة محلية لا خادم إنتاج: غير مُصمّم للأداء ولا الأمان ولا تحمّل الحمل، وتشغيله عامًا خطأ يعرّض مشروعك كله. الإنتاج يعني خادم تطبيق حقيقيًا — **`Gunicorn`** للواجهة المتزامنة `WSGI` أو `Uvicorn` لـ`ASGI` — يشغّل عمالًا (`Workers`) متعددين يخدمون الطلبات بالتوازي، وخلفه **وكيل عكسي (`Reverse Proxy`)** مثل `Nginx` أو موازن حمل منصة سحابية ينهي تشفير `TLS` ويخدم الملفات الثابتة أو يمررها ويحدّ أحجام الطلبات. عدد العمال نقطة بداية شائعة ضعف أنوية المعالج زائد واحد، لكنه قياس لا عقيدة: راقب الذاكرة وزمن الاستجابة تحت حمل واقعي واضبط، وتذكّر أن كل عامل عملية كاملة بذاكرتها واتصالات قاعدة بياناتها.",
      "الملفات الثابتة (`Static Files`) — `CSS` و`JavaScript` وصور واجهة الإدارة — لا يخدمها Django إنتاجيًا بنفسه؛ بل يجمعها أمر `collectstatic` من كل التطبيقات إلى مجلد واحد `STATIC_ROOT`، ثم يخدمها الوكيل العكسي أو **WhiteNoise** وسيطًا داخل التطبيق يضغطها ويبصم أسماءها بتجزئة محتوى (`Fingerprinting`) فيستطيع المتصفح تخزينها مؤقتًا بأمان طويلًا لأن أي تغيير يغيّر الاسم. نسيان `collectstatic` في النشر يعني إدارة بلا تنسيق وواجهة مكسورة رغم نجاح الشيفرة، وهو من أكثر أعطال النشر الأول شيوعًا. وحين يكبر المشروع أو تتعدد النسخ، تنتقل الملفات الثابتة والوسائط المرفوعة إلى تخزين كائنات (`Object Storage`) وشبكة توصيل محتوى (`CDN`) فلا تعتمد على قرص خادم واحد يضيع بإعادة إنشائه.",
      "إعدادات الإنتاج عقد أمني يفحصه Django نفسه: `DEBUG=False` حتمًا، و`SECRET_KEY` طويل من البيئة مختلف عن التطوير، و`ALLOWED_HOSTS` بنطاقاتك الصريحة، وكوكيز جلسة و`CSRF` آمنة (`Secure`) لا تسافر إلا عبر `HTTPS`، وإعادة توجيه `SSL`، وترويسة **`HSTS`** التي تأمر المتصفح بعدم استخدام `HTTP` لنطاقك أبدًا لفترة معلنة. أمر `python manage.py check --deploy` يدقق هذه القائمة ويحذّر من كل نقص؛ اجعله بوابة في خط النشر لا اقتراحًا، وابدأ `HSTS` بفترة قصيرة ثم أطلها بعد التأكد أن `HTTPS` يعمل في كل مكان، لأن ترويسة طويلة على نطاق مكسور الشهادة تقفل زوارك خارجًا بلا مخرج سريع. ولا تنسَ `CSRF_TRUSTED_ORIGINS` بأصول واجهتك المنفصلة الصريحة حتى لا تنكسر كتاباتها بعد فرض `HTTPS`.",
      "أخيرًا، قاعدة البيانات والهجرات والنسخ الاحتياطي هي ما يفرّق نشرًا تجريبيًا عن خدمة يعتمد عليها مستخدمون. `PostgreSQL` إنتاجيًا باتصالات مستمرة (`CONN_MAX_AGE`) تخفف كلفة فتح اتصال لكل طلب، وبيانات اعتماد من البيئة، ونسخ احتياطي آلي **مختبر الاستعادة** فعلًا لا افتراضًا؛ فنسخة لم تُستعد يومًا أمنية لا خطة. الهجرات تعمل في مرحلة إصدار (`Release Phase`) منفصلة قبل تبديل الحركة للنسخة الجديدة، لا داخل كل عامل عند إقلاعه فتتسابق النسخ على تغيير المخطط. وخط نشر ناضج يرتب الخطوات: بناء واختبار في `CI`، جمع ملفات ثابتة، هجرات، تبديل حركة، فحص صحة، وتراجع (`Rollback`) معروف الخطوات قبل أن تحتاجه تحت ضغط عطل حقيقي.",
    ],
    explanationEn: [
      "The `runserver` development server is a local convenience tool, not a production server: built neither for performance, security, nor load, and exposing it publicly endangers your whole project. Production means a real application server—**Gunicorn** for synchronous WSGI or Uvicorn for ASGI—running multiple workers serving requests in parallel, behind a **reverse proxy** such as Nginx or a cloud load balancer terminating TLS, serving or passing static files, and limiting request sizes. A common starting worker count is twice the CPU cores plus one, but it is a measurement, not dogma: watch memory and response time under realistic load and tune, remembering each worker is a full process with its own memory and database connections.",
      "Static files—CSS, JavaScript, admin images—are not served by Django itself in production; `collectstatic` gathers them from every app into one `STATIC_ROOT` directory, then the reverse proxy or **WhiteNoise** middleware serves them compressed with content-hash fingerprinted names, so browsers can cache them long and safely because any change changes the name. Forgetting `collectstatic` in deployment means an unstyled admin and broken frontend despite working code, among the most common first-deploy failures. As the project grows or replicas multiply, static files and uploaded media move to object storage and a CDN, no longer depending on one server's disk that vanishes when it is recreated.",
      "Production settings are a security contract Django itself audits: `DEBUG=False` without exception, a long `SECRET_KEY` from the environment different from development, `ALLOWED_HOSTS` with your explicit domains, session and CSRF cookies marked Secure traveling only over HTTPS, SSL redirect, and the **HSTS** header ordering browsers never to use HTTP for your domain for a declared period. `python manage.py check --deploy` audits this list and warns on every gap; make it a deployment-pipeline gate, not a suggestion, and start HSTS with a short period, lengthening it after confirming HTTPS works everywhere, because a long header on a broken-certificate domain locks your visitors out with no quick exit. And do not forget `CSRF_TRUSTED_ORIGINS` with your separate frontend's explicit origins so its writes do not break after enforcing HTTPS.",
      "Finally, database, migrations, and backups separate a demo deploy from a service users depend on. Production PostgreSQL with persistent connections (`CONN_MAX_AGE`) reducing per-request connection cost, credentials from the environment, and automated backups with **actually tested restores**, not assumed ones; a backup never restored is a wish, not a plan. Migrations run in a separate release phase before traffic switches to the new version, not inside every worker at startup racing to change the schema. A mature pipeline orders the steps: build and test in CI, collect static files, migrate, switch traffic, health-check, and a rollback whose steps are known before you need them under real incident pressure.",
    ],
    sections: [
      {
        title: {
          ar: "`Gunicorn` خلف وكيل عكسي: عمال ومهلات وإيقاف رشيق",
          en: "Gunicorn behind a reverse proxy: workers, timeouts, graceful shutdown",
        },
        paragraphs: {
          ar: [
            "شغّل `Gunicorn` على نقطة دخول `config.wsgi:application` بعمال متعددين وخيوط لكل عامل بحسب طبيعة حملك: طلبات منتظرة لقاعدة البيانات وخدمات خارجية تستفيد من الخيوط، وحساب معالج ثقيل يستفيد من العمال. اضبط مهلة عامل (`--timeout`) أطول من أبطأ طلب مشروع وأقصر من تعليق لا نهائي، ومهلة إيقاف رشيق (`--graceful-timeout`) تسمح بإنهاء الطلبات الجارية عند إعادة النشر بدل قطعها. واربط الخادم بواجهة محلية أو مقبس خلف الوكيل العكسي فقط، فلا يصل إليه الإنترنت مباشرة متجاوزًا `TLS` وحدود الوكيل.",
            "الوكيل العكسي ينهي `TLS` بشهادة صالحة متجددة آليًا، ويمرر ترويسات `X-Forwarded-Proto` و`X-Forwarded-For` فيعرف Django أن الطلب الأصلي آمن ومن أين جاء، مع ضبط `SECURE_PROXY_SSL_HEADER` و`USE_X_FORWARDED_HOST` بحذر فقط حين تثق بالوكيل فعلًا؛ فترويسات مزيفة من عميل مباشر تستطيع خداع منطق الأمان إن قبلتها من أي مصدر. وحدّد حجم جسم الطلب عند الوكيل حمايةً من رفعات عملاقة تستنزف العمال، واترك الرفعات الكبيرة المشروعة لتخزين كائنات بروابط موقعة.",
          ],
          en: [
            "Run Gunicorn on the `config.wsgi:application` entry point with multiple workers and threads per worker according to your load: requests waiting on database and external services benefit from threads, heavy CPU computation from workers. Set a worker timeout longer than your slowest legitimate request and shorter than infinite hanging, and a graceful timeout letting in-flight requests finish during redeploy instead of being cut. Bind the server to a local interface or socket behind the reverse proxy only, so the internet never reaches it directly, bypassing TLS and proxy limits.",
            "The reverse proxy terminates TLS with a valid, automatically renewed certificate and passes `X-Forwarded-Proto` and `X-Forwarded-For` headers so Django knows the original request was secure and where it came from, configuring `SECURE_PROXY_SSL_HEADER` and `USE_X_FORWARDED_HOST` carefully only when you truly trust the proxy; forged headers from a direct client can deceive security logic if accepted from any source. Limit request body size at the proxy against giant uploads exhausting workers, leaving legitimate large uploads to object storage via signed URLs.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Production process: Gunicorn (WSGI) behind a TLS reverse proxy.
# Workers: start at 2 x CPU + 1, then tune by memory/latency metrics.
gunicorn config.wsgi:application \
  --bind 127.0.0.1:8000 \
  --workers 5 \
  --threads 2 \
  --timeout 60 \
  --graceful-timeout 30 \
  --access-logfile - \
  --error-logfile -

# Async variant (ASGI views from the previous lesson):
#   uvicorn config.asgi:application --host 127.0.0.1 --port 8000 --workers 2

# Reverse proxy (Nginx sketch): TLS termination + forwarding headers
# server {
#   listen 443 ssl;
#   server_name academy.example;
#   client_max_body_size 10m;
#   location /static/ { alias /srv/academy/staticfiles/; }
#   location / {
#     proxy_pass http://127.0.0.1:8000;
#     proxy_set_header X-Forwarded-Proto $scheme;
#     proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
#     proxy_set_header Host $host;
#   }
# }`,
          explanation: {
            ar: "عمال وخيوط ومهلات وإيقاف رشيق خلف وكيل ينهي `TLS` ويمرر ترويسات الأصل ويحدّ حجم الجسم، والخادم مربوط محليًا لا مكشوفًا للإنترنت.",
            en: "Workers, threads, timeouts, and graceful shutdown behind a proxy terminating TLS, passing origin headers, and limiting body size, with the server bound locally, never internet-exposed.",
          },
          expectedOutput: `$ gunicorn config.wsgi:application --bind 127.0.0.1:8000 --workers 5
[INFO] Starting gunicorn 22.0.0
[INFO] Listening at: http://127.0.0.1:8000
[INFO] Booting worker with pid: 1201
[INFO] Booting worker with pid: 1202
$ curl -s https://academy.example/api/v1/health
{"status": "ok", "version": "1.0.0"}`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عمال أكثر ليس دائمًا أسرع",
            en: "Warning: more workers is not always faster",
          },
          body: {
            ar: "كل عامل عملية بذاكرة كاملة واتصالات قاعدة بيانات خاصة؛ مضاعفة العمال بلا قياس تستنزف الذاكرة وتغرق `PostgreSQL` باتصالات متنافسة فتبطئ كل شيء. ابدأ بصيغة معقولة، قِس تحت حمل واقعي، واضبط بالأرقام لا بالحدس.",
            en: "Each worker is a full process with complete memory and its own database connections; multiplying workers without measurement exhausts memory and floods PostgreSQL with competing connections, slowing everything. Start with a reasonable formula, measure under realistic load, and tune by numbers, not intuition.",
          },
        },
      },
      {
        title: {
          ar: "الملفات الثابتة بـ`collectstatic` و`WhiteNoise` مضغوطة ومبصومة",
          en: "Static files via `collectstatic` and WhiteNoise, compressed and fingerprinted",
        },
        paragraphs: {
          ar: [
            "عرّف `STATIC_URL` و`STATIC_ROOT`، وضع وسيط `WhiteNoise` مباشرة بعد `SecurityMiddleware`، واختر مخزن ملفات ثابتة مضغوطًا مبصومًا فيحصل كل ملف على اسم بتجزئة محتواه وترويسات تخزين مؤقت طويلة آمنة. ثم اجعل `collectstatic --noinput` خطوة إلزامية في بناء النشر قبل تبديل الحركة؛ فغيابها أشهر سبب لإدارة عارية التنسيق في أول نشر. واختبر بعد النشر أن ملفًا ثابتًا معروفًا يعيد `200` بترويسات تخزين صحيحة، لا أن الصفحة الرئيسية تعمل فقط.",
            "حين تتعدد النسخ أو يكبر حجم الوسائط، انقل الملفات الثابتة والمرفوعة إلى تخزين كائنات متوافق مع `S3` عبر مخزن مخصص وشبكة توصيل، فتصبح النسخ عديمة الحالة (`Stateless`) قابلة للاستبدال وإعادة الإنشاء دون فقدان ملفات مستخدمين. والقاعدة التي لا تتغير: قرص خادم التطبيق ليس تخزينًا دائمًا؛ أي ملف يهم بقاؤه يعيش في قاعدة بيانات أو تخزين كائنات مدعوم بنسخ احتياطي.",
          ],
          en: [
            "Define `STATIC_URL` and `STATIC_ROOT`, place WhiteNoise middleware immediately after `SecurityMiddleware`, and choose a compressed, fingerprinted staticfiles storage so each file gets a content-hash name and safe long cache headers. Then make `collectstatic --noinput` a mandatory deployment-build step before switching traffic; its absence is the most famous cause of an unstyled admin on first deploy. After deploying, verify a known static file returns 200 with correct cache headers, not merely that the homepage works.",
            "When replicas multiply or media grows, move static and uploaded files to S3-compatible object storage via a custom storage backend and CDN, making replicas stateless and replaceable without losing user files. The unchanging rule: the application server's disk is not durable storage; any file whose survival matters lives in a database or backed-up object storage.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - static files: collected, compressed, fingerprinted
STATIC_URL = "/static/"
STATIC_ROOT = BASE_DIR / "staticfiles"

MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",  # right after Security
    # ... session, csrf, auth, messages ...
]

STORAGES = {
    "default": {
        "BACKEND": "django.core.files.storage.FileSystemStorage",
    },
    "staticfiles": {
        # Compressed + content-hash names => long, safe browser caching
        "BACKEND": "whitenoise.storage.CompressedManifestStaticFilesStorage",
    },
}

# Deployment build step (mandatory, before switching traffic):
#   python manage.py collectstatic --noinput
# Verify after deploy:
#   curl -I https://academy.example/static/admin/css/base.css
#   -> HTTP/2 200, cache-control: max-age=315360000, immutable`,
          explanation: {
            ar: "وسيط `WhiteNoise` في موضعه الصحيح ومخزن مضغوط مبصوم وخطوة جمع إلزامية في النشر وتحقق فعلي من ملف ثابت بعد الإطلاق.",
            en: "WhiteNoise middleware in its correct position, compressed fingerprinted storage, a mandatory collect step in deployment, and real verification of a static file after launch.",
          },
          expectedOutput: `$ python manage.py collectstatic --noinput
128 static files copied to '/srv/academy/staticfiles', 384 post-processed.
$ curl -sI https://academy.example/static/admin/css/base.css | head -3
HTTP/2 200
content-type: text/css
cache-control: max-age=315360000, public, immutable`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بصمة الاسم تلغي معركة التخزين المؤقت",
            en: "Tip: fingerprinted names end the cache battle",
          },
          body: {
            ar: "حين يحمل اسم الملف تجزئة محتواه، أي تعديل ينتج اسمًا جديدًا فيجلبه المتصفح فورًا، والقديم يبقى مخزنًا بأمان دون أن يُستخدم. لا حاجة لمعاملات إصدار يدوية ولا لتوجيه المستخدمين لمسح ذاكرة المتصفح بعد كل نشر.",
            en: "When a filename carries its content hash, any change produces a new name the browser fetches immediately, while the old one stays safely cached unused. No manual version parameters, no telling users to clear browser cache after every deploy.",
          },
        },
      },
      {
        title: {
          ar: "إعدادات إنتاج آمنة و`PostgreSQL` وهجرات مرحلة الإصدار",
          en: "Secure production settings, PostgreSQL, and release-phase migrations",
        },
        paragraphs: {
          ar: [
            "اجمع إعدادات الإنتاج في مكان واحد تقرأ من البيئة وتفشل صراحة عند نقصها: تصحيح مغلق، مفتاح سري، نطاقات مسموحة، إعادة توجيه `SSL`، كوكيز آمنة، `HSTS` متدرج، وأصول `CSRF` موثوقة صريحة لواجهتك. ثم شغّل `check --deploy` وعالج كل تحذير أو وثّق سبب تجاهله؛ فالقائمة مكتوبة بدم حوادث حقيقية لا بذوق نظري. وانتبه أن فرض `HTTPS` دون ضبط ترويسة الوكيل يجعل Django يظن الطلب غير آمن فيعيد التوجيه في حلقة لا نهائية، وهو عطل نشر كلاسيكي تشخيصه في الترويسات لا في الشيفرة.",
            "قاعدة `PostgreSQL` ببيانات اعتماد من البيئة واتصالات مستمرة مضبوطة العمر، وهجرات تعمل مرة واحدة في مرحلة إصدار قبل تبديل الحركة لا عند إقلاع كل عامل، ونسخ احتياطي آلي تستعيد منه تجريبيًا بانتظام إلى بيئة منفصلة وتتحقق من سلامة البيانات. والجدول التالي قائمة تحقق النشر مرتبة بترتيب التنفيذ؛ حوّلها إلى خطوات خط نشر آلي قدر الإمكان، فالقوائم اليدوية تُنسى تحت ضغط أول عطل.",
          ],
          en: [
            "Gather production settings in one place reading from the environment and failing explicitly when missing: debug off, secret key, allowed hosts, SSL redirect, secure cookies, graduated HSTS, and explicit trusted CSRF origins for your frontend. Then run `check --deploy` and fix every warning or document why it is ignored; the list is written in the blood of real incidents, not theoretical taste. Note that enforcing HTTPS without configuring the proxy header makes Django think requests are insecure and redirect in an infinite loop—a classic deployment failure diagnosed in headers, not code.",
            "PostgreSQL with credentials from the environment and tuned persistent-connection lifetime, migrations running once in a release phase before traffic switches rather than at every worker's startup, and automated backups you regularly restore experimentally into a separate environment verifying data integrity. The table below is the deployment checklist in execution order; turn it into automated pipeline steps wherever possible, because manual lists get forgotten under first-incident pressure.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - production contract, all values from environment
import os
from django.core.exceptions import ImproperlyConfigured


def env(name: str) -> str:
    value = os.environ.get(name)
    if not value:
        raise ImproperlyConfigured(f"Missing environment variable: {name}")
    return value


DEBUG = False
SECRET_KEY = env("DJANGO_SECRET_KEY")          # long, unique to production
ALLOWED_HOSTS = env("DJANGO_ALLOWED_HOSTS").split(",")

# HTTPS enforcement (TLS terminated at the trusted reverse proxy)
SECURE_SSL_REDIRECT = True
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 3600          # start short, raise to 31536000 later
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
CSRF_TRUSTED_ORIGINS = env("DJANGO_CSRF_TRUSTED_ORIGINS").split(",")

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": env("POSTGRES_DB"),
        "USER": env("POSTGRES_USER"),
        "PASSWORD": env("POSTGRES_PASSWORD"),
        "HOST": env("POSTGRES_HOST"),
        "PORT": "5432",
        "CONN_MAX_AGE": 60,          # persistent connections, tuned
        "CONN_HEALTH_CHECKS": True,
    }
}

# Release phase (once, before traffic switch - not per worker):
#   python manage.py migrate --noinput
#   python manage.py check --deploy`,
          explanation: {
            ar: "عقد إنتاج كامل من البيئة بفشل صريح عند النقص، وفرض `HTTPS` و`HSTS` متدرج وكوكيز آمنة، و`PostgreSQL` باتصالات مستمرة وفحص صحة.",
            en: "A complete production contract from the environment failing explicitly when missing, HTTPS enforcement with graduated HSTS and secure cookies, and PostgreSQL with persistent, health-checked connections.",
          },
          expectedOutput: `$ python manage.py check --deploy
System check identified no issues (0 silenced).
$ python manage.py migrate --noinput
Running migrations:
  Applying courses.0007_course_level... OK
$ curl -sI http://academy.example/ | head -2
HTTP/1.1 301 Moved Permanently
Location: https://academy.example/`,
        },
        table: {
          title: {
            ar: "قائمة تحقق النشر بترتيب التنفيذ",
            en: "Deployment checklist in execution order",
          },
          headers: {
            ar: ["الخطوة", "التحقق", "العطل عند نسيانها"],
            en: ["Step", "Verification", "Failure when forgotten"],
          },
          rows: [
            {
              cellsAr: [
                "اختبارات وفحوص في `CI`",
                "خط أخضر شرط دمج",
                "كسر يصل للإنتاج يكتشفه المستخدمون",
              ],
              cellsEn: [
                "Tests and checks in CI",
                "Green pipeline as merge condition",
                "A break reaches production, discovered by users",
              ],
            },
            {
              cellsAr: [
                "`collectstatic` في البناء",
                "ملف ثابت معروف يعيد `200`",
                "إدارة وواجهة بلا تنسيق رغم سلامة الشيفرة",
              ],
              cellsEn: [
                "`collectstatic` in the build",
                "A known static file returns 200",
                "Unstyled admin and frontend despite healthy code",
              ],
            },
            {
              cellsAr: [
                "هجرات مرحلة إصدار مرة واحدة",
                "`migrate` ناجح قبل تبديل الحركة",
                "نسخ تتسابق على المخطط أو شيفرة جديدة على مخطط قديم",
              ],
              cellsEn: [
                "Release-phase migrations, once",
                "`migrate` succeeds before traffic switch",
                "Replicas racing the schema, or new code on an old schema",
              ],
            },
            {
              cellsAr: [
                "`check --deploy` بلا تحذيرات",
                "مخرجات نظيفة أو تجاهل موثق",
                "`DEBUG` مكشوف أو كوكيز غير آمنة في الإنتاج",
              ],
              cellsEn: [
                "`check --deploy` with no warnings",
                "Clean output or documented ignores",
                "Exposed DEBUG or insecure cookies in production",
              ],
            },
            {
              cellsAr: [
                "فحص صحة بعد التبديل وتراجع معروف",
                "`/health` أخضر وخطوات تراجع مكتوبة",
                "عطل ممتد بلا مخرج سريع تحت الضغط",
              ],
              cellsEn: [
                "Post-switch health check, known rollback",
                "Green `/health` and written rollback steps",
                "Extended outage with no quick exit under pressure",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ابدأ `HSTS` قصيرًا ثم أطله",
            en: "Security: start HSTS short, then lengthen it",
          },
          body: {
            ar: "ترويسة `HSTS` الطويلة تأمر المتصفحات برفض `HTTP` لنطاقك طوال مدتها بلا استثناء؛ إن انكسرت الشهادة أو الإعداد بعدها قُفل زوارك خارجًا حتى تنتهي المدة. ابدأ بساعة، تأكد أن كل شيء يعمل عبر `HTTPS`، ثم ارفع تدريجيًا إلى سنة.",
            en: "A long HSTS header orders browsers to refuse HTTP for your domain for its whole duration without exception; if certificate or configuration then breaks, visitors are locked out until it expires. Start with an hour, confirm everything works over HTTPS, then raise gradually to a year.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "نشر بـ`DEBUG=True` أو مفتاح تطوير سري",
          en: "Deploying with `DEBUG=True` or a development secret key",
        },
        body: {
          ar: "صفحات أخطاء التصحيح تكشف الإعدادات والشيفرة والمتغيرات لأي زائر، ومفتاح معروف أو مشترك مع التطوير يتيح تزوير جلسات ورموز. إعدادات إنتاج من البيئة بمفتاح فريد وفحص `check --deploy` بوابة نشر يمنعان الكارثة الصامتة.",
          en: "Debug error pages expose settings, code, and variables to any visitor, and a known or development-shared key enables forging sessions and tokens. Environment-based production settings with a unique key and `check --deploy` as a deployment gate prevent the silent disaster.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "هجرات عند إقلاع كل عامل أو نسخة",
          en: "Migrations at every worker or replica startup",
        },
        body: {
          ar: "حين تهاجر كل نسخة عند إقلاعها تتسابق على تغيير المخطط وتفشل بعضها أو تفسد ترتيبًا، ويصبح زمن الإقلاع غير متوقع. الهجرات مرحلة إصدار واحدة قبل تبديل الحركة، والعمال يقلعون على مخطط جاهز فقط.",
          en: "When every replica migrates at startup they race to change the schema, some failing or corrupting order, and startup time becomes unpredictable. Migrations are one release phase before traffic switches; workers boot onto a ready schema only.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسخ احتياطي لم تُختبر استعادته قط",
          en: "Backups whose restore was never tested",
        },
        body: {
          ar: "ملفات نسخ تتراكم لا تعني قابلية استعادة؛ صيغة تالفة أو بيانات اعتماد مفقودة أو خطوات مجهولة تظهر وقت الكارثة فقط. استعد دوريًا إلى بيئة منفصلة وتحقق من البيانات، ووثّق الخطوات والزمن المستغرق.",
          en: "Accumulating backup files do not mean restorability; corrupt format, missing credentials, or unknown steps surface only at disaster time. Restore periodically into a separate environment, verify the data, and document steps and duration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نشر إنتاجي كامل بقائمة تحقق قابلة للتحقق",
          en: "A complete production deploy with a verifiable checklist",
        },
        prompt: {
          ar: "جهّز نشر مشروعك: `Gunicorn` خلف وكيل عكسي أو منصة مكافئة، ملفات ثابتة مجمعة ومخدومة مضغوطة مبصومة، إعدادات إنتاج من البيئة تجتاز `check --deploy`، و`HTTPS` مفروضًا مع كوكيز آمنة، ثم وثّق تحققًا فعليًا لكل بند بطلبات حقيقية.",
          en: "Prepare your project's deployment: Gunicorn behind a reverse proxy or equivalent platform, static files collected and served compressed and fingerprinted, environment-based production settings passing `check --deploy`, and enforced HTTPS with secure cookies, documenting real verification of each item with actual requests.",
        },
        requirements: {
          ar: [
            "فحص صحة أخضر عبر `HTTPS` وإعادة توجيه من `HTTP`.",
            "ملف ثابت معروف يعيد `200` بترويسات تخزين طويلة.",
            "`check --deploy` نظيف أو كل تجاهل موثق السبب.",
          ],
          en: [
            "Green health check over HTTPS and redirect from HTTP.",
            "A known static file returns 200 with long cache headers.",
            "`check --deploy` clean, or every ignore documented with a reason.",
          ],
        },
        hint: {
          ar: "ابدأ بـ`check --deploy` قبل أول نشر فعلي؛ قائمته تختصر عليك اكتشاف الإعدادات الناقصة واحدًا واحدًا تحت ضغط الإطلاق.",
          en: "Start with `check --deploy` before the first real deploy; its list spares you discovering missing settings one by one under launch pressure.",
        },
        solution: {
          language: "bash",
          code: `# Build + release + verify: one documented sequence
python manage.py check --deploy
python manage.py collectstatic --noinput
python manage.py migrate --noinput

gunicorn config.wsgi:application \
  --bind 127.0.0.1:8000 --workers 5 --threads 2 \
  --timeout 60 --graceful-timeout 30 \
  --access-logfile - --error-logfile -

# Verification (real requests, recorded in the deploy log):
curl -sI http://academy.example/ | head -2
# HTTP/1.1 301 Moved Permanently / Location: https://academy.example/
curl -s https://academy.example/api/v1/health
# {"status": "ok", "version": "1.0.0"}
curl -sI https://academy.example/static/admin/css/base.css | head -3
# HTTP/2 200 / content-type: text/css / cache-control: ... immutable`,
          explanation: {
            ar: "تسلسل بناء وإصدار وتشغيل واحد موثق، وتحقق بطلبات حقيقية من التوجيه والصحة والملفات الثابتة لا بافتراض نجاح النشر.",
            en: "One documented build, release, and run sequence, verified with real requests for redirect, health, and static files—not assumed deployment success.",
          },
        },
      },
      {
        title: {
          ar: "استعادة نسخة احتياطية تجريبية موثقة الزمن",
          en: "A timed experimental backup restore",
        },
        prompt: {
          ar: "خذ نسخة احتياطية من قاعدة `PostgreSQL` إنتاجية الشكل واستعدها إلى قاعدة منفصلة، وتحقق من عدد صفوف جداول حرجة وسلامة علاقاتها، ووثّق الخطوات والزمن الكلي وما اكتشفته من نقص في الإجراء.",
          en: "Back up a production-shaped PostgreSQL database and restore it into a separate database, verifying row counts of critical tables and relationship integrity, documenting steps, total time, and any procedure gaps discovered.",
        },
        requirements: {
          ar: [
            "استعادة إلى قاعدة منفصلة لا فوق الأصلية أبدًا.",
            "تحقق عددي من جداول حرجة بعد الاستعادة.",
            "توثيق زمن وخطوات قابلة للتكرار وقت كارثة حقيقية.",
          ],
          en: [
            "Restore into a separate database, never over the original.",
            "Numeric verification of critical tables after restore.",
            "Documented time and steps repeatable during a real disaster.",
          ],
        },
        hint: {
          ar: "استخدم `pg_dump` بصيغة مخصصة و`pg_restore` لقاعدة جديدة، وقارن عدّادات قبل وبعد بدل الاكتفاء بنجاح الأمر.",
          en: "Use `pg_dump` in custom format and `pg_restore` into a new database, comparing counts before and after instead of trusting command success alone.",
        },
        solution: {
          language: "bash",
          code: `# Backup (custom format: compressed, selective restore possible)
time pg_dump -h "$POSTGRES_HOST" -U "$POSTGRES_USER" \
  -Fc -f academy-backup.dump "$POSTGRES_DB"

# Restore into a SEPARATE database - never over production
createdb -h "$POSTGRES_HOST" -U "$POSTGRES_USER" academy_restore_test
time pg_restore -h "$POSTGRES_HOST" -U "$POSTGRES_USER" \
  -d academy_restore_test academy-backup.dump

# Verify numerically, not by exit code alone
psql -h "$POSTGRES_HOST" -U "$POSTGRES_USER" -d academy_restore_test \
  -c "SELECT 'users', count(*) FROM auth_user
      UNION ALL SELECT 'progress', count(*) FROM progress_courseprogress;"

# Document: total minutes, gaps found (credentials? extensions?
# ordering?), and the exact repeatable command sequence.`,
          explanation: {
            ar: "نسخ بصيغة مخصصة واستعادة لقاعدة منفصلة وتحقق عددي وتوثيق زمن وفجوات؛ فالاستعادة المختبرة وحدها خطة، وغيرها أمنية.",
            en: "Custom-format backup, restore into a separate database, numeric verification, and documented time and gaps; only a tested restore is a plan, the rest is a wish.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإنتاج خادم تطبيق حقيقي (`Gunicorn`/`Uvicorn`) خلف وكيل عكسي ينهي `TLS`، و`runserver` للتطوير فقط أبدًا للإنتاج.",
      "ملفات ثابتة تُجمع بـ`collectstatic` وتُخدم مضغوطة مبصومة بـ`WhiteNoise` أو تخزين كائنات و`CDN` عند النمو.",
      "إعدادات إنتاج من البيئة بفشل صريح و`check --deploy` بوابة نشر، و`HSTS` متدرج من قصير إلى طويل.",
      "`PostgreSQL` باتصالات مستمرة وهجرات مرحلة إصدار واحدة ونسخ احتياطي مختبر الاستعادة دوريًا.",
      "قائمة تحقق نشر مرتبة ومؤتمتة قدر الإمكان، وفحص صحة وتراجع معروفان قبل الحاجة إليهما تحت ضغط.",
    ],
    takeawaysEn: [
      "Production is a real application server (Gunicorn/Uvicorn) behind a TLS-terminating reverse proxy; `runserver` is development-only, never production.",
      "Static files are collected with `collectstatic` and served compressed and fingerprinted via WhiteNoise, or object storage and CDN at scale.",
      "Production settings come from the environment with explicit failure and `check --deploy` as a deployment gate; HSTS graduates from short to long.",
      "PostgreSQL with persistent connections, one release-phase migration run, and backups with periodically tested restores.",
      "An ordered, as-automated-as-possible deployment checklist, with health check and rollback known before they are needed under pressure.",
    ],
    glossary: [
      {
        term: "Gunicorn",
        definition: {
          ar: "خادم تطبيق `WSGI` يشغّل Django إنتاجيًا بعمال وخيوط ومهلات مضبوطة خلف وكيل عكسي.",
          en: "A WSGI application server running Django in production with tuned workers, threads, and timeouts behind a reverse proxy.",
        },
      },
      {
        term: "Reverse Proxy",
        definition: {
          ar: "باب عام أمام خادم التطبيق ينهي `TLS` ويمرر الطلبات بترويسات أصل ويحدّ الأحجام ويخدم الثابت.",
          en: "The public door in front of the application server, terminating TLS, passing requests with origin headers, limiting sizes, and serving static files.",
        },
      },
      {
        term: "collectstatic",
        definition: {
          ar: "أمر يجمع ملفات التطبيقات الثابتة إلى `STATIC_ROOT` واحد لتخدمها بنية الإنتاج مضغوطة مبصومة.",
          en: "The command gathering apps' static files into one `STATIC_ROOT` for production infrastructure to serve compressed and fingerprinted.",
        },
      },
      {
        term: "HSTS",
        definition: {
          ar: "ترويسة تأمر المتصفح برفض `HTTP` لنطاقك طوال مدة معلنة، تبدأ قصيرة وتطول بعد التأكد من `HTTPS`.",
          en: "A header ordering browsers to refuse HTTP for your domain for a declared duration, starting short and lengthening after HTTPS is confirmed.",
        },
      },
      {
        term: "Release Phase",
        definition: {
          ar: "خطوة نشر منفصلة تعمل مرة واحدة قبل تبديل الحركة: هجرات وجمع ثابت وفحوص، لا عند إقلاع كل عامل.",
          en: "A separate deployment step running once before traffic switches: migrations, static collection, and checks—not at every worker startup.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-production-deploy-demo.py - deploy checklist simulation
# (pure-Python simulation labelled as such: no server needed)
from dataclasses import dataclass


@dataclass
class DeployState:
    debug: bool
    secret_from_env: bool
    allowed_hosts: list[str]
    static_collected: bool
    migrations_applied: bool
    https_enforced: bool
    health_ok: bool


def check_deploy(state: DeployState) -> list[str]:
    warnings = []
    if state.debug:
        warnings.append("DEBUG=True exposes settings and code")
    if not state.secret_from_env:
        warnings.append("SECRET_KEY not from environment")
    if not state.allowed_hosts:
        warnings.append("ALLOWED_HOSTS is empty")
    if not state.static_collected:
        warnings.append("collectstatic not run: unstyled admin")
    if not state.migrations_applied:
        warnings.append("migrations not applied in release phase")
    if not state.https_enforced:
        warnings.append("HTTPS not enforced: cookies travel in clear")
    if not state.health_ok:
        warnings.append("health check failing after traffic switch")
    return warnings


broken = DeployState(debug=True, secret_from_env=False, allowed_hosts=[],
                     static_collected=False, migrations_applied=False,
                     https_enforced=False, health_ok=False)
ready = DeployState(debug=False, secret_from_env=True,
                    allowed_hosts=["academy.example"],
                    static_collected=True, migrations_applied=True,
                    https_enforced=True, health_ok=True)

print("broken deploy warnings:")
for warning in check_deploy(broken):
    print(" -", warning)
print("ready deploy warnings:", check_deploy(ready) or "none - ship it")

# Output: seven warnings for the broken deploy, then
# ready deploy warnings: none - ship it`,
    quiz: [
      {
        questionAr:
          "نشر جديد يعمل لكن لوحة الإدارة بلا أي تنسيق والواجهة مكسورة الصور، بينما الشيفرة سليمة والاختبارات خضراء. ما الخطوة المنسية الأرجح؟",
        questionEn:
          "A new deploy works but the admin has no styling and frontend images are broken, while code is healthy and tests green. What step was most likely forgotten?",
        optionsAr: [
          "زيادة عمال `Gunicorn` لخدمة ملفات أكثر",
          "تفعيل `DEBUG` ليعرض Django الملفات الثابتة بنفسه إنتاجيًا",
          "تشغيل `collectstatic` في بناء النشر فلم تُجمع الملفات الثابتة إلى `STATIC_ROOT` لتخدمها بنية الإنتاج",
          "حذف ذاكرة المتصفح عند كل المستخدمين",
        ],
        optionsEn: [
          "Increasing Gunicorn workers to serve more files",
          "Enabling DEBUG so Django serves static files itself in production",
          "Running `collectstatic` in the deployment build, so static files were never gathered into `STATIC_ROOT` for production infrastructure to serve",
          "Clearing every user's browser cache",
        ],
        answer: 2,
        explanationAr:
          "Django إنتاجيًا لا يخدم الثابت بنفسه؛ العمال لا يجمعون ملفات، وتفعيل التصحيح كارثة أمنية لا حل، وذاكرة المتصفح لا تخلق ملفات غير موجودة على الخادم.",
        explanationEn:
          "Django does not serve static files itself in production; workers do not collect files, enabling debug is a security disaster not a fix, and browser cache cannot create files missing on the server.",
      },
      {
        questionAr:
          "بعد فرض `SECURE_SSL_REDIRECT` خلف وكيل عكسي صار الموقع يعيد التوجيه في حلقة لا نهائية رغم شهادة صالحة. ما التشخيص الأرجح؟",
        questionEn:
          "After enforcing `SECURE_SSL_REDIRECT` behind a reverse proxy, the site redirects in an infinite loop despite a valid certificate. What is the most likely diagnosis?",
        optionsAr: [
          "الشهادة تحتاج تجديدًا فوريًا",
          "عمال `Gunicorn` قليلون فيتأخر الرد حتى ينتهي مهلة المتصفح",
          "`HSTS` طويل أكثر من اللازم فيرفض المتصفح الاتصال",
          "Django لا يعرف أن الطلب الأصلي آمن لأن ترويسة `X-Forwarded-Proto` غير ممررة أو `SECURE_PROXY_SSL_HEADER` غير مضبوط، فيظن كل طلب غير آمن ويعيد توجيهه",
        ],
        optionsEn: [
          "The certificate needs immediate renewal",
          "Too few Gunicorn workers delay responses past browser timeout",
          "HSTS is too long so the browser refuses the connection",
          "Django does not know the original request was secure because `X-Forwarded-Proto` is not passed or `SECURE_PROXY_SSL_HEADER` is unset, so it treats every request as insecure and redirects it",
        ],
        answer: 3,
        explanationAr:
          "الوكيل ينهي `TLS` ويكلم Django داخليًا بلا تشفير؛ بلا ترويسة أصل مضبوطة يرى Django طلبًا غير آمن دائمًا. الشهادة والعمال و`HSTS` لا تسبب حلقة توجيه بهذا الشكل.",
        explanationEn:
          "The proxy terminates TLS and talks to Django unencrypted internally; without a configured origin header Django always sees an insecure request. Certificate, workers, and HSTS do not cause a redirect loop of this shape.",
      },
      {
        questionAr:
          "ثلاث نسخ من التطبيق تهاجر عند إقلاعها فتتسابق على تغيير المخطط وتفشل نسخة عشوائيًا عند كل نشر. ما التصميم الصحيح؟",
        questionEn:
          "Three app replicas migrate at startup, racing to change the schema, with a random replica failing on every deploy. What is the correct design?",
        optionsAr: [
          "إقلاع النسخ واحدة تلو الأخرى يدويًا دائمًا",
          "الهجرات مرحلة إصدار واحدة تعمل مرة قبل تبديل الحركة، والنسخ تقلع على مخطط جاهز دون هجرة",
          "حذف الهجرات وتعديل المخطط يدويًا في الإنتاج",
          "تشغيل نسخة واحدة فقط إلى الأبد تجنبًا للسباق",
        ],
        optionsEn: [
          "Always boot replicas one by one manually",
          "Migrations are a single release phase running once before traffic switches; replicas boot onto a ready schema without migrating",
          "Delete migrations and edit the schema manually in production",
          "Run only one replica forever to avoid the race",
        ],
        answer: 1,
        explanationAr:
          "مرحلة الإصدار الواحدة تزيل السباق بنيويًا؛ الإقلاع اليدوي المتسلسل هش وبطيء، وتعديل المخطط يدويًا يفقد التتبع، ونسخة واحدة تضحي بالتوفر والتوسع.",
        explanationEn:
          "A single release phase removes the race structurally; manual sequential booting is fragile and slow, manual schema edits lose traceability, and one replica sacrifices availability and scaling.",
      },
      {
        questionAr:
          "فريق يفعّل `HSTS` بسنة كاملة من أول يوم إنتاج قبل التأكد أن كل النطاقات الفرعية تعمل عبر `HTTPS`. ما المخاطرة تحديدًا؟",
        questionEn:
          "A team enables one-year HSTS from the first production day before confirming every subdomain works over HTTPS. What exactly is the risk?",
        optionsAr: [
          "المتصفحات ترفض `HTTP` للنطاق ونطاقاته الفرعية طوال السنة بلا استثناء، فأي كسر شهادة أو إعداد يقفل الزوار خارجًا حتى تنتهي المدة",
          "بطء أول طلب فقط بسبب ترويسة إضافية",
          "محركات البحث تعاقب النطاق على الترويسة الطويلة",
          "ملفات تعريف الارتباط تنتهي صلاحيتها مع الترويسة",
        ],
        optionsEn: [
          "Browsers refuse HTTP for the domain and subdomains for the whole year without exception, so any certificate or configuration break locks visitors out until expiry",
          "Only a slower first request due to an extra header",
          "Search engines penalize the domain for a long header",
          "Cookies expire together with the header",
        ],
        answer: 0,
        explanationAr:
          "`HSTS` التزام متصفح طويل لا يُلغى من الخادم بعد إرساله؛ لذلك يبدأ قصيرًا ويطول تدريجيًا بعد إثبات `HTTPS` في كل مكان.",
        explanationEn:
          "HSTS is a long browser commitment the server cannot revoke after sending; hence it starts short and lengthens gradually after HTTPS is proven everywhere.",
      },
    ],
  },
  {
    slug: "django-observability-api-hardening",
    titleAr:
      "المراقبة وتصليب الواجهة: السجلّات وفحوص الصحة وتحديد المعدل والإصدارات",
    titleEn:
      "Observability and API hardening: logging, health checks, rate limiting, and versioning",
    summaryAr:
      "تشغيل واجهة Django Ninja بعيون مفتوحة وحماية متطبقة: سجلّات مهيكلة (`Structured Logging`) بمعرّف طلب يربط الشكوى بسطر السجل، فحصا حيوية وجاهزية (`Liveness`/`Readiness`) بمعنييهما المختلفين، تحديد معدل (`Rate Limiting`) يحمي نقاط المصادقة والكتابة من الإساءة، تصليب إضافي بترويسات أمان وحدود حجم ومهلات، وإدارة إصدارات العقد وإهمالها (`Deprecation`) دون كسر عملاء قائمين.",
    summaryEn:
      "Operating a Django Ninja API with open eyes and layered protection: structured logging with a request ID tying complaints to log lines, liveness and readiness probes with their distinct meanings, rate limiting protecting authentication and write endpoints from abuse, further hardening with security headers, size limits, and timeouts, and governing contract versions and deprecation without breaking existing clients.",
    duration: "125 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/logging/",
    prerequisitesAr: [
      "دروس الواجهة والمصادقة والنشر: موجّهات محمية وغلاف خطأ و`Gunicorn` خلف وكيل عكسي وفحص صحة أولي.",
      "فهم وسيط Django (`Middleware`) ودورة الطلب، لأن معرّف الطلب وتحديد المعدل يعيشان غالبًا هناك.",
      "أساسيات التخزين المؤقت (`Cache`) في Django و`Redis` بوصفه عدّادًا مشتركًا بين النسخ.",
    ],
    prerequisitesEn: [
      "The API, auth, and deployment lessons: protected routers, error envelope, Gunicorn behind a reverse proxy, and an initial health check.",
      "Django middleware and the request cycle, because request IDs and rate limiting often live there.",
      "Django cache basics and Redis as a counter shared across replicas.",
    ],
    objectivesAr: [
      "إعداد سجلّات مهيكلة بمستويات وسياق ومعرّف طلب، دون تسجيل أسرار أو بيانات شخصية حساسة.",
      "تمييز فحص الحيوية عن الجاهزية وبناء كل منهما بما يفحصه فعلًا لا بما يبدو مطمئنًا.",
      "تحديد معدل نقاط حساسة بعدّاد ذري في ذاكرة مشتركة ورد `429` مع ترويسة إعادة محاولة.",
      "تصليب الواجهة بترويسات أمان وحدود حجم جسم ومهلات وفحص مدخلات عند كل حد.",
      "إصدار عقد جديد وإهمال قديم بخطة معلنة وترويسات إهمال دون كسر عملاء قائمين فجأة.",
    ],
    objectivesEn: [
      "Configure structured logging with levels, context, and a request ID, without logging secrets or sensitive personal data.",
      "Distinguish liveness from readiness probes and build each to check what it actually should, not what looks reassuring.",
      "Rate-limit sensitive endpoints with an atomic counter in shared memory and a 429 response with a retry header.",
      "Harden the API with security headers, body-size limits, timeouts, and input checks at every boundary.",
      "Release a new contract version and deprecate the old with an announced plan and deprecation headers, without suddenly breaking existing clients.",
    ],
    explanationAr: [
      "حين يشتكي مستخدم أن «التسليم فشل أمس مساءً» تحتاج إجابة من بيانات لا من ذاكرة: سجلّات مهيكلة (`Structured Logging`) كل سطر فيها حدث بسياق — زمن ومستوى وحدث ومعرّف طلب (`Request ID`) ومستخدم ومسار ورمز حالة وزمن تنفيذ — قابلة للبحث والتصفية والتنبيه، لا نصوص حرة تتفاوت صياغتها. معرّف الطلب يولد عند دخول الطلب في وسيط، يرافق كل سجل أثناء معالجته، ويعود للعميل في غلاف الخطأ أو ترويسة، فيربط شكوى واحدة بسطورها الدقيقة عبر كل الخدمات. ومستويات السجل قرار تشغيلي: `DEBUG` للتطوير، و`INFO` لأحداث أعمال مهمة، و`WARNING` لتدهور محتمل، و`ERROR` لفشل يحتاج انتباهًا؛ وسجلّات بلا مستويات منضبطة إما صامتة وقت الحاجة أو غارقة في ضجيج يخفي الإشارة.",
      "السجلّات سلاح ذو حدين: ما تسجله اليوم قد يقرأه غدًا من لا يجب. لا تسجل كلمات مرور ولا رموز جلسات ولا ترويسات مصادقة ولا أجسام طلبات كاملة تحمل بيانات شخصية؛ سجّل معرّفات وأحداثًا ونتائج، واخفِ الحقول الحساسة عند المصدر لا عند العرض. واجعل السجلّات تخرج إلى المخرجات القياسية (`stdout`) لتلتقطها منصة التشغيل وتجمعها مركزيًا، بدل ملفات على قرص نسخة قد تختفي بإعادة إنشائها. وفوق السجلّات تأتي مؤشرات قابلة للتنبيه: معدل أخطاء `5xx`، وزمن استجابة عند المئوي الخامس والتسعين، وعمق طابور المهام؛ تنبيه على أعراض يشعر بها المستخدم لا على كل استثناء عابر، وإلا تعلّم الفريق تجاهل التنبيهات كلها.",
      "فحصا الصحة يُخلط بينهما باستمرار وثمن الخلط أعطال متسلسلة. **الحيوية (`Liveness`)** تجيب: هل العملية حية أم عالقة يجب إعادة تشغيلها؟ فتكون خفيفة لا تفحص اعتماديات خارجية، لأن قاعدة بيانات متعثرة لحظيًا لا يجب أن تقتل كل النسخ دفعة واحدة فتتحول هزة عابرة إلى انقطاع كامل. **الجاهزية (`Readiness`)** تجيب: هل تستطيع هذه النسخة استقبال حركة الآن؟ فتفحص قاعدة البيانات والتخزين المؤقت والاعتماديات الحرجة، وفشلها يخرج النسخة من موازن الحمل مؤقتًا دون قتلها حتى تتعافى. نقطة `/health` الواحدة التي بنيناها أول درس بداية جيدة، لكن الإنتاج الناضج يفصلهما بمعنييهما ويختبر سلوكهما عند تعثر الاعتماديات لا عند سلامتها فقط.",
      "أما تصليب الواجهة فطبقات رخيصة متراكمة: **تحديد معدل (`Rate Limiting`)** على نقاط المصادقة والكتابة والبحث المكلف يصد تخمين كلمات المرور وكشط البيانات وإغراق الموارد، بعدّاد ذري في ذاكرة مشتركة (`Redis`) حتى لا يتضاعف الحد بعدد النسخ، ورد `429` مع ترويسة `Retry-After` تخبر العميل الشرعي متى يعيد. حدود حجم جسم عند الوكيل والمخطط معًا، ومهلات لكل اعتماد خارجي حتى لا يعلّق بطء مزوّد عمالك، وترويسات أمان من وسيط Django، وإصدارات عقد منضبطة: جديد في `v2`، وقديم يبقى عاملًا بفترة إهمال معلنة وترويسات تحذير، فلا يستيقظ عميل جوال منشور على كسر مفاجئ. كل طبقة وحدها قابلة للتجاوز؛ اجتماعها هو الدفاع.",
    ],
    explanationEn: [
      "When a user complains 'submission failed yesterday evening', you need an answer from data, not memory: structured logging where every line is an event with context—time, level, event, request ID, user, path, status code, duration—searchable, filterable, and alertable, not free text of varying phrasing. The request ID is generated at request entry in middleware, accompanies every log during processing, and returns to the client in the error envelope or a header, tying one complaint to its exact lines across services. Log levels are an operational decision: DEBUG for development, INFO for important business events, WARNING for potential degradation, ERROR for failure needing attention; logs without disciplined levels are either silent when needed or drowned in noise hiding the signal.",
      "Logs are double-edged: what you record today may be read tomorrow by those who should not. Never log passwords, session tokens, authorization headers, or full request bodies carrying personal data; log identifiers, events, and outcomes, masking sensitive fields at the source, not at display. Send logs to standard output for the platform to collect centrally, rather than files on a replica disk that may vanish on recreation. Above logs come alertable indicators: 5xx error rate, ninety-fifth-percentile response time, task-queue depth; alert on symptoms users feel, not every transient exception, or the team learns to ignore all alerts.",
      "The two health probes are constantly confused, and the price is cascading failure. **Liveness** answers: is the process alive or stuck needing restart? It stays light, checking no external dependencies, because a momentarily faltering database must not kill every replica at once, turning a transient wobble into full outage. **Readiness** answers: can this replica receive traffic now? It checks database, cache, and critical dependencies, and its failure removes the replica from the load balancer temporarily without killing it, until it recovers. The single `/health` endpoint built in the first lesson is a good start, but mature production separates them by meaning and tests their behavior when dependencies falter, not only when healthy.",
      "API hardening is accumulated cheap layers: **rate limiting** on authentication, write, and expensive search endpoints deflecting password guessing, data scraping, and resource flooding, with an atomic counter in shared memory (Redis) so the limit does not multiply by replica count, and a 429 response with a `Retry-After` header telling legitimate clients when to retry. Body-size limits at both proxy and schema, timeouts on every external dependency so a slow provider cannot hang your workers, security headers from Django middleware, and governed contract versions: new in `v2`, old kept working through an announced deprecation period with warning headers, so no published mobile client wakes to a sudden break. Each layer alone is bypassable; together they are the defense.",
    ],
    sections: [
      {
        title: {
          ar: "سجلّات مهيكلة بمعرّف طلب من الوسيط إلى غلاف الخطأ",
          en: "Structured logging with a request ID from middleware to error envelope",
        },
        paragraphs: {
          ar: [
            "وسيط صغير يولّد معرّف طلب عند الدخول — أو يقبل معرّفًا قادمًا من وكيل موثوق — ويخزنه في سياق محلي (`contextvars`) تلتقطه مرشحات السجلّات تلقائيًا في كل سطر، ثم يعيده ترويسة `X-Request-ID` في كل رد. بهذا يصبح تتبع طلب واحد عبر سجلّات الويب والمهام والخدمات بحثًا بمعرّف واحد لا تخمينًا بالأزمنة. وسجّل حدثًا واحدًا منضبطًا عند اكتمال كل طلب — مسار ورمز حالة وزمن تنفيذ ومستخدم — وأحداث أعمال مهمة في الخدمات، واستثناءات كاملة التتبع في السجلّات الداخلية فقط بينما يرى العميل غلافًا آمنًا يحمل المعرّف نفسه.",
            "اضبط `LOGGING` في الإعدادات بمُنسّق يضم المعرّف والمستوى والحدث، ومخرجات إلى `stdout` تلتقطها المنصة، ومستويات مختلفة لبيئات التطوير والإنتاج من متغير بيئة. وراجع سجلّاتك بحثًا عن أسرار متسربة كما تراجع شيفرتك؛ فترويسة مصادقة واحدة في سجل خطأ قد تنسخ إلى أنظمة تجميع وتذاكر دعم وتبقى سنوات. القاعدة: سجّل ما يساعد على التشخيص، واخفِ ما يساعد على الاختراق.",
          ],
          en: [
            "A small middleware generates a request ID at entry—or accepts one from a trusted proxy—stores it in a context variable that log filters pick up automatically on every line, and returns it as an `X-Request-ID` header on every response. Tracing one request across web, task, and service logs becomes a single-ID search, not timestamp guessing. Log one disciplined event at each request's completion—path, status, duration, user—important business events in services, and full-traceback exceptions in internal logs only, while the client sees a safe envelope carrying the same ID.",
            "Configure `LOGGING` in settings with a formatter including ID, level, and event, output to stdout for the platform to collect, and per-environment levels from an environment variable. Audit your logs for leaked secrets as you audit code; one authorization header in an error log may be copied into aggregation systems and support tickets and persist for years. The rule: log what helps diagnosis, mask what helps intrusion.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/middleware.py - request ID: generated once, logged everywhere
import logging
import time
import uuid
from contextvars import ContextVar

request_id_var: ContextVar[str] = ContextVar("request_id", default="-")
logger = logging.getLogger("academy.requests")


class RequestIdMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request_id = request.headers.get("X-Request-ID") or uuid.uuid4().hex
        request_id_var.set(request_id)
        request.request_id = request_id
        started = time.monotonic()
        response = self.get_response(request)
        duration_ms = round((time.monotonic() - started) * 1000)
        # One disciplined event per request. Never log bodies, passwords,
        # session tokens, or Authorization headers.
        logger.info(
            "request_completed path=%s status=%s duration_ms=%s user_id=%s",
            request.path, response.status_code, duration_ms,
            getattr(request.user, "id", None),
            extra={"request_id": request_id},
        )
        response["X-Request-ID"] = request_id
        return response

# settings.py LOGGING sketch: formatter includes %(request_id)s via a
# filter reading request_id_var; handler writes to stdout for the
# platform to collect centrally. Levels from environment variable.`,
          explanation: {
            ar: "معرّف واحد يولد في الوسيط ويرافق كل سجل ويعود للعميل ترويسةً، وحدث مكتمل منضبط لكل طلب دون أجسام أو أسرار.",
            en: "One ID generated in middleware, accompanying every log and returning to the client as a header, with one disciplined completion event per request and no bodies or secrets.",
          },
          expectedOutput: `$ curl -sI https://academy.example/api/v1/courses/ | grep -i x-request
x-request-id: 9f2c41ab7e0d4c1aa83b5e6f0d2c91e7
# Server log, same ID - one search traces the whole request:
# INFO request_completed path=/api/v1/courses/ status=200 duration_ms=42 user_id=10 request_id=9f2c...`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: السجلّات ليست مكانًا آمنًا للأسرار",
            en: "Security: logs are not a safe place for secrets",
          },
          body: {
            ar: "كلمات المرور والرموز وترويسات المصادقة في السجلّات تنسخ إلى مجمّعات ونسخ احتياطية وتذاكر وتبقى أطول من عمر السر نفسه. اخفِ الحقول الحساسة عند كتابة السجل، وراجع مخرجاتك دوريًا بحثًا عن تسرب غير مقصود.",
            en: "Passwords, tokens, and authorization headers in logs get copied into aggregators, backups, and tickets, outliving the secret itself. Mask sensitive fields when writing the log, and periodically audit output for unintended leaks.",
          },
        },
      },
      {
        title: {
          ar: "حيوية وجاهزية بمعنيين مختلفين لا يتبادلان",
          en: "Liveness and readiness with two meanings that never swap",
        },
        paragraphs: {
          ar: [
            "نقطة الحيوية تعيد `200` ما دامت العملية تستجيب، دون لمس قاعدة بيانات أو تخزين مؤقت؛ فمهمتها كشف عملية عالقة تحتاج إعادة تشغيل، لا الحكم على اعتماديات خارجية. نقطة الجاهزية تفحص قاعدة البيانات باستعلام خفيف (`SELECT 1`) والتخزين المؤقت عند كونه حرجًا، وتعيد `503` عند فشل أي منهما فيخرج موازن الحمل النسخة من الحركة دون قتلها، وتعود تلقائيًا عند التعافي. واجعل الفحوص سريعة بمهلات قصيرة حتى لا تتحول هي نفسها إلى حمل أو تعليق، ولا تكشف في ردودها تفاصيل داخلية يستفيد منها مهاجم يرسم بنيتك.",
            "اختبر الفحصين عند الفشل لا عند السلامة فقط: عطّل اعتمادًا في بيئة اختبار وتحقق أن الجاهزية تسقط والحيوية تبقى، فلا تقتل المنصة كل النسخ بسبب هزة قاعدة بيانات عابرة. وأثناء إيقاف رشيق عند النشر، اسحب الجاهزية أولًا فتتوقف حركة جديدة، ثم صرّف الطلبات الجارية، ثم أغلق؛ ترتيب يمنع أخطاء `502` التي يراها مستخدمون في كل نشر مهمل.",
          ],
          en: [
            "The liveness endpoint returns 200 as long as the process responds, touching no database or cache; its job is detecting a stuck process needing restart, not judging external dependencies. The readiness endpoint checks the database with a light query (`SELECT 1`) and the cache when critical, returning 503 on any failure so the load balancer removes the replica from traffic without killing it, returning automatically on recovery. Keep probes fast with short timeouts so they never become load or hanging themselves, and reveal no internal detail in responses that an attacker mapping your infrastructure could use.",
            "Test both probes under failure, not only health: disable a dependency in a test environment and verify readiness drops while liveness stays, so the platform never kills all replicas over a transient database wobble. During graceful shutdown at deploy time, withdraw readiness first so new traffic stops, then drain in-flight requests, then close; an ordering preventing the 502 errors users see at every careless deploy.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/health.py - liveness: process only. readiness: dependencies.
from django.core.cache import cache
from django.db import connection
from ninja import NinjaAPI, Router

health_router = Router(tags=["Health"])


@health_router.get("/health/live", operation_id="liveness")
def liveness(request):
    # No DB, no cache: a faltering dependency must not kill replicas.
    return {"status": "alive"}


@health_router.get("/health/ready", operation_id="readiness",
                   response={200: dict, 503: dict})
def readiness(request):
    checks = {}
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
        checks["database"] = "ok"
    except Exception:
        checks["database"] = "error"
    try:
        cache.set("health:ping", "1", timeout=5)
        checks["cache"] = "ok" if cache.get("health:ping") == "1" else "error"
    except Exception:
        checks["cache"] = "error"

    ready = all(value == "ok" for value in checks.values())
    # Coarse status only: no versions, hosts, or error detail leaked.
    return (200, {"status": "ready"}) if ready else (503, {"status": "not-ready"})`,
          explanation: {
            ar: "حيوية خفيفة بلا اعتماديات فلا تقتل هزة عابرة كل النسخ، وجاهزية تفحص قاعدة البيانات والتخزين وتسحب النسخة من الحركة دون قتلها.",
            en: "Light liveness with no dependencies, so a transient wobble never kills all replicas; readiness checking database and cache, withdrawing the replica from traffic without killing it.",
          },
          expectedOutput: `$ curl -s https://academy.example/api/v1/health/live
{"status": "alive"}
$ curl -s https://academy.example/api/v1/health/ready -w " %{http_code}\n"
{"status": "ready"} 200
# Database paused: live stays 200, ready returns 503, traffic shifts
# to healthy replicas, and this one rejoins automatically on recovery.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فحص حيوية يفحص قاعدة البيانات يقتل عند أول هزة",
            en: "Warning: a liveness probe checking the database kills at the first wobble",
          },
          body: {
            ar: "إن فشلت الحيوية عند تعثر قاعدة البيانات أعادت المنصة تشغيل كل النسخ معًا، فازدحم الإقلاع والاتصالات وتحولت هزة ثوانٍ إلى انقطاع دقائق. الحيوية للعملية فقط، والجاهزية للاعتماديات؛ الخلط بينهما عطل متسلسل مصمم بيدك.",
            en: "If liveness fails when the database falters, the platform restarts every replica together, stampeding startup and connections and turning a seconds-long wobble into a minutes-long outage. Liveness is for the process only, readiness for dependencies; confusing them is a cascading failure of your own design.",
          },
        },
      },
      {
        title: {
          ar: "تحديد المعدل وإصدارات العقد وإهمالها دون كسر العملاء",
          en: "Rate limiting and contract versions with deprecation that breaks no clients",
        },
        paragraphs: {
          ar: [
            "حدّد معدل النقاط الحساسة بعدّاد نافذة ثابتة أو منزلقة في ذاكرة مشتركة: مفتاح بحسب المستخدم المسجل أو عنوان `IP` لغير المسجل، وزيادة ذرية مع انتهاء صلاحية، وتجاوز الحد يعيد `429` مع `Retry-After`. نقاط الدخول والتسجيل وإعادة التعيين حدودها أضيق بكثير من القراءة العامة، لأن هدفها صد تخمين كلمات المرور وإغراق البريد، بينما البحث المكلف حده بحسب كلفته. وانتبه لعناوين `IP` خلف وكيل عكسي: اقرأ العنوان الحقيقي من ترويسات موثوقة فقط، وإلا حدّدت معدل كل مستخدميك كأنهم عنوان الوكيل واحدًا أو فتحت باب تزوير العنوان لتجاوز الحد.",
            "إدارة الإصدارات انضباط عقد لا سباق ميزات: تغييرات متوافقة — حقل اختياري جديد أو نقطة إضافية — تدخل الإصدار الحالي، وكاسرة تفتح `v2` بجانب `v1` العامل. الإهمال خطة معلنة: ترويسات `Deprecation` و`Sunset` بتاريخ إيقاف، وسجلّات تقيس استخدام الإصدار القديم، وتواصل مع العملاء المعروفين، وإيقاف فقط بعد أن يقترب الاستخدام من الصفر. والجدول التالي يلخّص طبقات التصليب وموضع كل منها؛ راجعها قبل كل إطلاق عام.",
          ],
          en: [
            "Rate-limit sensitive endpoints with a fixed or sliding window counter in shared memory: keyed by authenticated user or IP address for anonymous callers, atomically incremented with expiry, exceeding returning 429 with `Retry-After`. Login, registration, and reset endpoints get far tighter limits than public reads, because their goal is deflecting password guessing and email flooding, while expensive search is limited by its cost. Mind IP addresses behind a reverse proxy: read the real address only from trusted headers, or you will rate-limit all users as the proxy's single address—or open address forgery to bypass the limit.",
            "Version management is contract discipline, not a feature race: compatible changes—a new optional field or additional endpoint—enter the current version; breaking ones open `v2` beside working `v1`. Deprecation is an announced plan: `Deprecation` and `Sunset` headers with a shutdown date, logs measuring old-version usage, communication with known clients, and shutdown only after usage approaches zero. The table below summarizes hardening layers and each one's place; review it before every public launch.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/throttling.py - atomic fixed-window counter in shared cache
from django.core.cache import cache
from ninja.errors import HttpError


def enforce_rate_limit(key: str, limit: int, window_seconds: int) -> None:
    # cache.add is atomic: first request in the window sets the expiry.
    if cache.add(key, 1, timeout=window_seconds):
        return
    try:
        count = cache.incr(key)      # atomic increment in Redis
    except ValueError:
        cache.set(key, 1, timeout=window_seconds)
        return
    if count > limit:
        raise HttpError(429, "Too many requests. Retry later.")


# In a sensitive endpoint (login): tight limit per IP + email pair.
#   enforce_rate_limit(f"rl:login:{client_ip}:{email}", 5, 300)
# Public reads get a far wider limit; expensive search by its cost.
# Behind a trusted proxy, client_ip comes from X-Forwarded-For as set
# by YOUR proxy - never trust a client-supplied header directly.
# Response on excess: 429 with Retry-After header for honest clients.`,
          explanation: {
            ar: "عدّاد نافذة ذري في ذاكرة مشتركة فلا يتضاعف الحد بعدد النسخ، وحدود ضيقة لنقاط المصادقة وواسعة للقراءة، وعنوان عميل من وكيل موثوق فقط.",
            en: "An atomic window counter in shared memory so the limit never multiplies by replica count, tight limits for auth endpoints and wide for reads, and client address only from a trusted proxy.",
          },
          expectedOutput: `$ for i in 1 2 3 4 5 6; do
    curl -s -o /dev/null -w "%{http_code} " -X POST \
      https://academy.example/api/v1/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"a@sanad.example","password":"wrong"}'
  done; echo
401 401 401 401 401 429
# Sixth attempt in five minutes: rate limited, Retry-After applies.`,
        },
        table: {
          title: {
            ar: "طبقات تصليب الواجهة وموضع كل طبقة",
            en: "API hardening layers and where each belongs",
          },
          headers: {
            ar: ["الطبقة", "موضعها", "تصدّ ماذا"],
            en: ["Layer", "Where it lives", "What it deflects"],
          },
          rows: [
            {
              cellsAr: [
                "تحديد معدل المصادقة",
                "عدّاد ذري مشترك قبل منطق الدخول",
                "تخمين كلمات المرور وإغراق البريد",
              ],
              cellsEn: [
                "Auth rate limiting",
                "Atomic shared counter before login logic",
                "Password guessing and email flooding",
              ],
            },
            {
              cellsAr: [
                "حدود حجم الجسم",
                "الوكيل العكسي ومخطط الإدخال معًا",
                "رفعات عملاقة تستنزف العمال والذاكرة",
              ],
              cellsEn: [
                "Body-size limits",
                "Reverse proxy and input schema together",
                "Giant uploads exhausting workers and memory",
              ],
            },
            {
              cellsAr: [
                "مهلات الاعتماديات الخارجية",
                "كل عميل خدمة خارجية صراحة",
                "بطء مزوّد يعلّق عمالك وطلبات مستخدميك",
              ],
              cellsEn: [
                "External-dependency timeouts",
                "Every external service client, explicitly",
                "A slow provider hanging your workers and user requests",
              ],
            },
            {
              cellsAr: [
                "ترويسات أمان وكوكيز آمنة",
                "وسيط Django وإعدادات الإنتاج",
                "تضمين مؤطر وتسرب جلسات عبر `HTTP`",
              ],
              cellsEn: [
                "Security headers, secure cookies",
                "Django middleware and production settings",
                "Framing embeds and session leaks over HTTP",
              ],
            },
            {
              cellsAr: [
                "إصدارات وإهمال معلن",
                "مسارات `v1`/`v2` وترويسات إهمال وسجلّات استخدام",
                "كسر مفاجئ لعملاء منشورين لا تستطيع تحديثهم",
              ],
              cellsEn: [
                "Versions and announced deprecation",
                "`v1`/`v2` paths, deprecation headers, usage logs",
                "Sudden breaks for published clients you cannot update",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قِس استخدام الإصدار القديم قبل إيقافه",
            en: "Tip: measure old-version usage before shutting it down",
          },
          body: {
            ar: "تاريخ إهمال معلن بلا قياس استخدام مقامرة؛ سجّل طلبات كل إصدار وراقب انحسار القديم، وتواصل مع العملاء الباقين، وأوقف فقط حين يقترب الاستخدام من الصفر فعلًا لا أملًا.",
            en: "An announced deprecation date without usage measurement is a gamble; log requests per version, watch the old one recede, contact remaining clients, and shut down only when usage truly approaches zero, not hopefully.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تسجيل أجسام الطلبات وترويسات المصادقة كاملة",
          en: "Logging full request bodies and authorization headers",
        },
        body: {
          ar: "سجل خطأ واحد يحمل كلمة مرور أو رمز جلسة ينسخ إلى مجمّعات ونسخ وتذاكر ويعيش أطول من السر. سجّل معرّفات وأحداثًا ونتائج، واخفِ الحقول الحساسة عند المصدر، وراجع مخرجات السجلّات دوريًا.",
          en: "One error log carrying a password or session token copies into aggregators, backups, and tickets, outliving the secret. Log identifiers, events, and outcomes; mask sensitive fields at the source; audit log output periodically.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تحديد معدل في ذاكرة كل نسخة على حدة",
          en: "Rate limiting in each replica's own memory",
        },
        body: {
          ar: "عدّاد محلي لكل نسخة يعني حدًا فعليًا مضروبًا في عدد النسخ ومتذبذبًا بحسب توزيع الحمل، فيتجاوز المهاجم الحد المقصود بسهولة. العدّاد في ذاكرة مشتركة (`Redis`) بزيادة ذرية وانتهاء صلاحية نافذة.",
          en: "A local counter per replica means an effective limit multiplied by replica count and wobbling with load distribution, so attackers easily exceed the intended limit. The counter belongs in shared memory (Redis) with atomic increment and window expiry.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تنبيه على كل استثناء حتى يتجاهل الفريق الكل",
          en: "Alerting on every exception until the team ignores all",
        },
        body: {
          ar: "تنبيهات ضجيجية تدرب الفريق على تجاهلها، فيمر العطل الحقيقي وسط الزحام صامتًا. نبّه على أعراض مستخدم — معدل `5xx` وزمن استجابة وعمق طابور — بعتبات مدروسة، واترك الاستثناءات العابرة للسجلّات والمراجعة.",
          en: "Noisy alerts train the team to ignore them, so the real outage passes silently in the crowd. Alert on user symptoms—5xx rate, response time, queue depth—with considered thresholds, leaving transient exceptions to logs and review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "معرّف طلب وسجلّات مهيكلة بلا أسرار",
          en: "Request IDs and structured logs with no secrets",
        },
        prompt: {
          ar: "أضف وسيط معرّف طلب يرافق كل سجل ويعود ترويسةً في الرد وغلاف الخطأ، مع حدث مكتمل منضبط لكل طلب، وتحقق بطلبات حقيقية أن بحثًا بمعرّف واحد يجمع سطور الطلب كاملة وأنه لا كلمة مرور ولا رمز في أي سطر.",
          en: "Add request-ID middleware accompanying every log and returning as a header in responses and the error envelope, with one disciplined completion event per request, verifying with real requests that one ID search gathers the request's full lines and no password or token appears in any line.",
        },
        requirements: {
          ar: [
            "المعرّف في ترويسة الرد وغلاف الخطأ وسطور السجل معًا.",
            "حدث مكتمل واحد بمسار ورمز حالة وزمن تنفيذ.",
            "فحص صريح لمخرجات السجل بحثًا عن أسرار متسربة.",
          ],
          en: [
            "The ID appears in response header, error envelope, and log lines together.",
            "One completion event with path, status code, and duration.",
            "Explicit inspection of log output for leaked secrets.",
          ],
        },
        hint: {
          ar: "استخدم `contextvars` حتى يصل المعرّف لمرشح السجلّات دون تمريره يدويًا عبر كل دالة وخدمة.",
          en: "Use `contextvars` so the ID reaches the log filter without manual passing through every function and service.",
        },
        solution: {
          language: "python",
          code: `# config/middleware.py
import logging
import time
import uuid
from contextvars import ContextVar

request_id_var: ContextVar[str] = ContextVar("request_id", default="-")
logger = logging.getLogger("academy.requests")


class RequestIdFilter(logging.Filter):
    def filter(self, record):
        record.request_id = request_id_var.get()
        return True


class RequestIdMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        request_id = uuid.uuid4().hex
        request_id_var.set(request_id)
        request.request_id = request_id
        started = time.monotonic()
        response = self.get_response(request)
        logger.info(
            "request_completed path=%s status=%s duration_ms=%s",
            request.path, response.status_code,
            round((time.monotonic() - started) * 1000),
        )
        response["X-Request-ID"] = request_id
        return response

# Error envelope includes the same ID for support correlation:
#   {"code": "NOT_FOUND", "message": "...", "request_id": "<id>"}
# Verify: grep the ID in logs -> full request story;
# grep -i "password|authorization" in logs -> no matches allowed.`,
          explanation: {
            ar: "معرّف سياقي يصل كل سطر دون تمرير يدوي، وحدث مكتمل واحد، وتحقق مزدوج: تتبع كامل بمعرّف وغياب أسرار ببحث صريح.",
            en: "A contextual ID reaching every line without manual passing, one completion event, and double verification: full trace by ID and secret absence by explicit search.",
          },
        },
      },
      {
        title: {
          ar: "تحديد معدل دخول بعدّاد مشترك وفحصا صحة منفصلان",
          en: "Login rate limiting with a shared counter and separate health probes",
        },
        prompt: {
          ar: "حدّد معدل محاولات الدخول بخمس محاولات كل خمس دقائق لكل عنوان وبريد بعدّاد ذري في ذاكرة مشتركة ورد `429`، وابنِ فحصَي حيوية وجاهزية منفصلين، واختبر أن تعثر قاعدة البيانات يسقط الجاهزية دون الحيوية وأن المحاولة السادسة تُحدّ فعلًا.",
          en: "Rate-limit login attempts to five per five minutes per address-and-email pair with an atomic shared-memory counter and 429 response, build separate liveness and readiness probes, and test that database failure drops readiness without liveness and the sixth attempt is actually limited.",
        },
        requirements: {
          ar: [
            "عدّاد ذري مشترك لا ذاكرة نسخة محلية.",
            "حيوية بلا اعتماديات وجاهزية تفحص قاعدة البيانات.",
            "اختبار فشل اعتماد واختبار تجاوز حد صريحان.",
          ],
          en: [
            "An atomic shared counter, not local replica memory.",
            "Liveness without dependencies; readiness checking the database.",
            "Explicit dependency-failure and limit-exceeded tests.",
          ],
        },
        hint: {
          ar: "مفتاح العدّاد يجمع العنوان والبريد معًا حتى لا يحجب مهاجم حساب ضحية من كل العناوين ولا يتجاوز الحد بتدوير البريد وحده.",
          en: "The counter key combines address and email together, so an attacker neither locks a victim's account from everywhere nor bypasses the limit by rotating email alone.",
        },
        solution: {
          language: "python",
          code: `# config/throttling.py - shared atomic counter (Redis-backed cache)
from django.core.cache import cache
from ninja.errors import HttpError


def enforce_rate_limit(key: str, limit: int, window_seconds: int) -> None:
    if cache.add(key, 1, timeout=window_seconds):
        return
    try:
        count = cache.incr(key)
    except ValueError:
        cache.set(key, 1, timeout=window_seconds)
        return
    if count > limit:
        raise HttpError(429, "Too many attempts. Retry later.")


# accounts/api.py - tight limit on the login operation
@auth_router.post("/login", response={200: dict, 401: dict, 429: dict})
def login_view(request, payload: LoginIn):
    client_ip = trusted_client_ip(request)  # from YOUR proxy headers
    enforce_rate_limit(
        f"rl:login:{client_ip}:{payload.email.lower()}", 5, 300)
    user = authenticate(request, username=payload.email,
                        password=payload.password)
    if user is None:
        return 401, {"code": "INVALID_CREDENTIALS",
                     "message": "Email or password is incorrect."}
    login(request, user)
    return {"id": user.id, "email": user.email}

# Health probes: /health/live (process only, always 200 while up)
#                /health/ready (SELECT 1 + cache, 503 on failure)
# Tests: 6th login attempt -> 429; DB paused -> ready 503, live 200.`,
          explanation: {
            ar: "حد ضيق بمفتاح مركب وعدّاد مشترك ذري، وفحصان منفصلان بمعنيين لا يتبادلان، واختباران يثبتان الحد وسلوك الفشل فعلًا.",
            en: "A tight limit with a composite key and atomic shared counter, two probes with non-swapping meanings, and tests proving both the limit and failure behavior.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجلّات مهيكلة بمعرّف طلب ومستويات منضبطة إلى `stdout`، بلا أسرار أو أجسام كاملة أبدًا.",
      "الحيوية للعملية فقط والجاهزية للاعتماديات؛ الخلط بينهما عطل متسلسل عند أول هزة.",
      "تحديد معدل بعدّاد ذري مشترك وحدود بحسب حساسية النقطة ورد `429` مع `Retry-After`.",
      "تصليب طبقي: حدود حجم ومهلات اعتماديات وترويسات أمان، كل طبقة رخيصة واجتماعها الدفاع.",
      "إصدارات عقد منضبطة وإهمال معلن مقاس الاستخدام، فلا كسر مفاجئ لعملاء منشورين.",
    ],
    takeawaysEn: [
      "Structured logs with request IDs and disciplined levels to stdout, never containing secrets or full bodies.",
      "Liveness is for the process only, readiness for dependencies; confusing them is a cascading failure at the first wobble.",
      "Rate limiting with an atomic shared counter, limits by endpoint sensitivity, and 429 with `Retry-After`.",
      "Layered hardening: size limits, dependency timeouts, and security headers—each layer cheap, together the defense.",
      "Governed contract versions and announced, usage-measured deprecation, so published clients never break suddenly.",
    ],
    glossary: [
      {
        term: "Structured Logging",
        definition: {
          ar: "سجلّات أحداث بسياق ثابت — معرّف طلب ومستوى ومسار وزمن — قابلة للبحث والتنبيه لا نصوص حرة.",
          en: "Event logs with fixed context—request ID, level, path, duration—searchable and alertable rather than free text.",
        },
      },
      {
        term: "Request ID",
        definition: {
          ar: "معرّف فريد يرافق الطلب في كل سجل ويعود للعميل فيربط شكوى واحدة بسطورها الدقيقة.",
          en: "A unique identifier accompanying a request in every log and returning to the client, tying one complaint to its exact lines.",
        },
      },
      {
        term: "Liveness Probe",
        definition: {
          ar: "فحص خفيف يجيب هل العملية حية أم عالقة تحتاج إعادة تشغيل، دون فحص اعتماديات خارجية.",
          en: "A light probe answering whether the process is alive or stuck needing restart, checking no external dependencies.",
        },
      },
      {
        term: "Readiness Probe",
        definition: {
          ar: "فحص اعتماديات يجيب هل النسخة تستقبل حركة الآن، وفشله يخرجها من الموازن دون قتلها.",
          en: "A dependency probe answering whether the replica can receive traffic now; failure removes it from the balancer without killing it.",
        },
      },
      {
        term: "Rate Limiting",
        definition: {
          ar: "حد عدد طلبات بحسب مستخدم أو عنوان في نافذة زمنية بعدّاد ذري مشترك ورد `429` عند التجاوز.",
          en: "Bounding request count per user or address in a time window with an atomic shared counter and 429 on excess.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-observability-demo.py - rate limit + probes simulation
# (pure-Python simulation labelled as such: no Django/Redis needed)
import time
from dataclasses import dataclass, field


@dataclass
class SharedCounter:
    counts: dict[str, tuple[int, float]] = field(default_factory=dict)

    def hit(self, key: str, limit: int, window: float) -> bool:
        now = time.monotonic()
        count, expires = self.counts.get(key, (0, now + window))
        if now > expires:
            count, expires = 0, now + window
        count += 1
        self.counts[key] = (count, expires)
        return count <= limit


counter = SharedCounter()


def login_attempt(ip: str, email: str) -> int:
    if not counter.hit(f"rl:login:{ip}:{email}", limit=5, window=300):
        return 429
    return 401  # wrong password, but within the limit


def liveness(process_up: bool) -> int:
    return 200 if process_up else 503  # dependencies never consulted


def readiness(db_ok: bool, cache_ok: bool) -> int:
    return 200 if db_ok and cache_ok else 503


print([login_attempt("1.2.3.4", "a@sanad.example") for _ in range(7)])
print("db down -> live:", liveness(True), "ready:", readiness(False, True))
print("all healthy -> live:", liveness(True), "ready:", readiness(True, True))

# Output:
# [401, 401, 401, 401, 401, 429, 429]
# db down -> live: 200 ready: 503
# all healthy -> live: 200 ready: 200`,
    quiz: [
      {
        questionAr:
          "قاعدة البيانات تتعثر لحظيًا فتفشل فحوص حيوية كل النسخ لأنها تفحص قاعدة البيانات، فتعيد المنصة تشغيلها كلها ويطول الانقطاع. ما الخطأ التصميمي؟",
        questionEn:
          "The database falters momentarily, every replica's liveness probe fails because it checks the database, the platform restarts them all, and the outage lengthens. What is the design error?",
        optionsAr: [
          "المنصة تحتاج نسخًا أكثر لامتصاص إعادة التشغيل",
          "قاعدة البيانات يجب أن تكون أسرع حتى لا تتعثر أبدًا",
          "الفحوص يجب تعطيلها نهائيًا في الإنتاج",
          "خلط الحيوية بالجاهزية؛ الحيوية للعملية فقط بلا اعتماديات، والجاهزية تفحص قاعدة البيانات وتسحب النسخة من الحركة دون قتلها",
        ],
        optionsEn: [
          "The platform needs more replicas to absorb restarts",
          "The database must be faster so it never falters",
          "Probes should be disabled entirely in production",
          "Confusing liveness with readiness; liveness is process-only with no dependencies, readiness checks the database and withdraws replicas from traffic without killing them",
        ],
        answer: 3,
        explanationAr:
          "نسخ أكثر تعيد تشغيلًا جماعيًا أكبر، ولا قاعدة لا تتعثر أبدًا، وتعطيل الفحوص يفقد كشف العالق وسحب غير الجاهز معًا.",
        explanationEn:
          "More replicas mean a larger mass restart, no database never falters, and disabling probes loses both stuck detection and unready withdrawal.",
      },
      {
        questionAr:
          "حد دخول خمس محاولات يعمل على نسخة واحدة، لكن بعد التوسع لخمس نسخ صار المهاجم يحصل على خمس وعشرين محاولة. لماذا وما الإصلاح؟",
        questionEn:
          "A five-attempt login limit worked on one replica, but after scaling to five replicas an attacker gets twenty-five attempts. Why, and what is the fix?",
        optionsAr: [
          "العدّاد في ذاكرة كل نسخة محليًا فيتضاعف الحد بعدد النسخ؛ الإصلاح عدّاد ذري في ذاكرة مشتركة مثل `Redis`",
          "المهاجم يستخدم عناوين متعددة ولا حل لذلك",
          "موازن الحمل يوزع بغير عدالة ويجب ضبطه",
          "الحد يجب رفعه رسميًا إلى خمس وعشرين ليتطابق الواقع",
        ],
        optionsEn: [
          "The counter lives in each replica's local memory, multiplying the limit by replica count; the fix is an atomic counter in shared memory such as Redis",
          "The attacker uses multiple addresses and nothing can be done",
          "The load balancer distributes unfairly and must be tuned",
          "The limit should officially rise to twenty-five to match reality",
        ],
        answer: 0,
        explanationAr:
          "العدّاد المحلي يجعل الحد الفعلي حاصل ضرب النسخ؛ توزيع الحمل لا يصلح غياب الذاكرة المشتركة، ورفع الحد يشرعن الثغرة بدل سدها.",
        explanationEn:
          "A local counter makes the effective limit the product of replicas; load distribution does not fix missing shared memory, and raising the limit legitimizes the hole instead of closing it.",
      },
      {
        questionAr:
          "سجلّات أخطاء تحمل ترويسات مصادقة وأجسام طلبات كاملة «لتسهيل التشخيص»، ونسخت إلى نظام تجميع وتذاكر دعم. ما التقييم والإصلاح؟",
        questionEn:
          "Error logs carry authorization headers and full request bodies 'to ease diagnosis', copied into an aggregation system and support tickets. What is the assessment and fix?",
        optionsAr: [
          "ممارسة سليمة؛ السجلّات داخلية فلا خطر",
          "الحل تقصير مدة الاحتفاظ بالسجلّات إلى يوم واحد فقط",
          "تسرب أسرار يعيش أطول من عمرها؛ الإصلاح إخفاء الحقول الحساسة عند المصدر وتسجيل معرّفات وأحداث ونتائج فقط مع تدوير ما تسرب",
          "الحل تشفير السجلّات مع بقاء محتواها كاملًا",
        ],
        optionsEn: [
          "Sound practice; logs are internal so there is no risk",
          "Shorten log retention to one day only",
          "A secret leak outliving the secrets themselves; fix by masking sensitive fields at the source, logging only identifiers, events, and outcomes, and rotating what leaked",
          "Encrypt the logs while keeping their content complete",
        ],
        answer: 2,
        explanationAr:
          "السجلّات تنسخ وتُحتفظ وتُشارك أوسع من الشيفرة؛ تقصير الاحتفاظ أو التشفير لا يمنع قراءة من يملك الوصول، وما تسرب فعلًا يحتاج تدويرًا لا إخفاءً لاحقًا فقط.",
        explanationEn:
          "Logs are copied, retained, and shared more widely than code; shorter retention or encryption does not stop authorized readers, and what already leaked needs rotation, not merely later masking.",
      },
      {
        questionAr:
          "فريق يغيّر شكل رد `v1` تغييرًا كاسرًا وينشره فورًا فينكسر تطبيق جوال منشور لا يستطيع مستخدموه التحديث قسرًا. ما الانضباط الغائب؟",
        questionEn:
          "A team changes the `v1` response shape breaking-ly and ships immediately, breaking a published mobile app whose users cannot be force-updated. What discipline was missing?",
        optionsAr: [
          "اختبار الواجهة على أجهزة جوال أكثر قبل النشر",
          "إصدارات عقد منضبطة: الكاسر يفتح `v2` بجانب `v1` العامل، وإهمال معلن بترويسات وتاريخ وقياس استخدام قبل أي إيقاف",
          "إجبار التطبيق على تحديث نفسه عند كل إقلاع",
          "إخفاء رقم الإصدار من المسار حتى لا يلاحظ العملاء التغيير",
        ],
        optionsEn: [
          "Testing the API on more mobile devices before shipping",
          "Governed contract versions: breaking changes open `v2` beside working `v1`, with announced deprecation via headers, date, and usage measurement before any shutdown",
          "Forcing the app to update itself at every launch",
          "Hiding the version number from the path so clients do not notice the change",
        ],
        answer: 1,
        explanationAr:
          "الاختبار الأوسع لا يصلح كسر عقد منشور، والتحديث القسري غير ممكن دائمًا، وإخفاء الإصدار يخفي الكسر عنك لا عن العملاء؛ الإصدار الموازي والإهمال المقاس هو الحل.",
        explanationEn:
          "Broader testing does not fix breaking a published contract, forced updates are not always possible, and hiding the version hides the break from you, not clients; parallel versions with measured deprecation are the fix.",
      },
    ],
  },
  {
    slug: "django-capstone-production-backend",
    titleAr: "المشروع الختامي: باك إند إنتاجي متكامل بـDjango وDjango Ninja",
    titleEn: "Capstone: a production-grade Django and Django Ninja backend",
    summaryAr:
      "دمج مسار Django كاملًا في مشروع ختامي واحد قابل للقياس والتقييم: منصة تعلم مصغرة بنماذج وعلاقات وهجرات، واجهة Ninja بمخططات ومصادقة جلسة وحماية `CSRF` وملكية صارمة وتقييم خادمي، مهام خلفية عديمة الأثر، اختبارات عقد وأمن وتغطية بسقّاطة في `CI`، نشر `Gunicorn` خلف وكيل عكسي بملفات ثابتة مبصومة و`HTTPS`، وسجلّات مهيكلة وفحوص حيوية وجاهزية وتحديد معدل — محكومًا بمعايير قبول قابلة للقياس وسلّم تقييم موزون بأدلة مطلوبة وخصومات صريحة.",
    summaryEn:
      "Integrating the whole Django track into one measurable, assessable capstone: a mini learning platform with models, relationships, and migrations; a Ninja API with schemas, session auth, CSRF protection, strict ownership, and server-side grading; idempotent background tasks; contract and security tests with ratcheted coverage in CI; Gunicorn deployment behind a reverse proxy with fingerprinted static files and HTTPS; and structured logging, liveness/readiness probes, and rate limiting—governed by measurable acceptance criteria and a weighted rubric with required evidence and explicit deductions.",
    duration: "135 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/howto/deployment/checklist/",
    prerequisitesAr: [
      "إتمام وحدات المسار كلها: `MVT` والإعدادات والنماذج و`ORM` والنماذج والمصادقة والصلاحيات والأمن، ثم واجهة Ninja والاختبار والمهام والنشر والمراقبة في هذه الوحدة.",
      "القدرة على تشغيل `PostgreSQL` و`Redis` محليًا أو بحاويات، وكتابة اختبارات عميل اختبار، ونشر خلف وكيل عكسي أو منصة مكافئة.",
      "إتقان مخططات Ninja المنفصلة وغلاف الخطأ الموحد والملكية في الاستعلام كما بُنيت عبر هذه الوحدة.",
    ],
    prerequisitesEn: [
      "Completion of the whole track: MVT, settings, models, ORM, forms, auth, permissions, and security; then the Ninja API, testing, tasks, deployment, and observability in this unit.",
      "Ability to run PostgreSQL and Redis locally or via containers, write test-client tests, and deploy behind a reverse proxy or equivalent platform.",
      "Fluency in separate Ninja schemas, the unified error envelope, and ownership-in-query as built across this unit.",
    ],
    objectivesAr: [
      "بناء باك إند بمعمارية منضبطة: موجّهات رقيقة وخدمات أعمال ونماذج تحرس سلامة البيانات بقيود قاعدة بيانات.",
      "دمج مصادقة الجلسة و`CSRF` والملكية والتقييم الخادمي وتحديد المعدل في تدفق طلب واحد متماسك وآمن.",
      "إثبات الجودة باختبارات عقد وأمن وتغطية بسقّاطة في `CI`، لا بتشغيل يدوي ناجح مرة واحدة.",
      "تشغيل النظام إنتاجيًا: `Gunicorn` وملفات ثابتة مبصومة و`HTTPS` وسجلّات مهيكلة وفحوص صحة منفصلة.",
      "تقييم التسليم بمعايير قبول قابلة للقياس وسلّم موزون معلن وخصومات صريحة، لا بانطباعات.",
    ],
    objectivesEn: [
      "Build a backend with disciplined architecture: thin routers, business services, and models guarding data integrity with database constraints.",
      "Integrate session auth, CSRF, ownership, server-side grading, and rate limiting into one coherent, secure request flow.",
      "Prove quality with contract and security tests and ratcheted coverage in CI, not a single successful manual run.",
      "Operate the system in production form: Gunicorn, fingerprinted static files, HTTPS, structured logging, and separate health probes.",
      "Assess the submission against measurable acceptance criteria and a published weighted rubric with explicit deductions, not impressions.",
    ],
    explanationAr: [
      "المشروع الختامي محاكاة مصغرة لعمل مهندس باك إند إنتاجي: نظام واحد تجتمع فيه كل قرارات المسار، حيث لا يكفي أن يعمل المسار السعيد مرة على جهازك، بل يجب أن يصمد أمام مدخلات خبيثة واعتماديات متعثرة ونشر جديد ومراجع يسأل لماذا. المجال المقترح منصة تعلم مصغرة — دورات ودروس وتقدم متعلم وامتحان يُقيَّم خادميًا وشهادة تصدر بمهمة خلفية — أو مجال مكافئ توافق عليه بعمليات `CRUD` على موارد يملكها مستخدم، وعلاقات نماذج حقيقية، وعملية معاملة متعددة الخطوات، وحدث يطلق مهمة خلفية. مجال مألوف مقصود: التقييم على جودة الهندسة لا غرابة الفكرة، وهو المجال نفسه الذي يبنيه باك إند أكاديمية سند فتستطيع مقارنة قراراتك بقرارات نظام حقيقي.",
      "المعمارية المطلوبة حدود قابلة للفحص في مراجعة الشيفرة. **الموجّهات (`Routers`)** رقيقة: مصادقة و`CSRF` عبر الإطار، استدعاء خدمة، رسم رد أو خطأ معلن — لا منطق أعمال ثقيل ولا استعلامات متشعبة. **الخدمات (`Services`)** تحمل قواعد الأعمال: ملكية وتقييم خادمي وتنسيق معاملة وإطلاق مهمة بعد الالتزام، وتُختبر وحدويًا دون محاكاة `HTTP`. **النماذج (`Models`)** تحرس سلامة البيانات بقيود قاعدة بيانات (`UniqueConstraint` و`CheckConstraint`) لا بفحوص تطبيق فقط، لأن قاعدة البيانات خط الدفاع الأخير أمام سباقات التزامن. وحولها بنية تحتية منضبطة: إعدادات من البيئة، طابور مهام بعدّادات وحراس عدم تكرار، سجلّات مهيكلة بمعرّف طلب، وفحوص صحة بمعنييها.",
      "على مستوى الطلب الواحد تظهر طبقات الحماية متناسقة: تحديد معدل رخيص على النقاط الحساسة، مصادقة جلسة `HttpOnly`، تحقق `CSRF` على كل كتابة، مخطط إدخال ضيق يرفض بـ`422` قبل منطقك، ملكية داخل الاستعلام تعيد `404` موحدًا، تقييم يُحسب خادميًا من إجابات لا يُقبل جاهزًا، غلاف خطأ ثابت برمز مستقر ومعرّف طلب، وسجل مهيكل واحد على الأقل لكل طلب. الكتابة التي تطلق عملًا بطيئًا — شهادة أو بريد — تدفع مهمة عديمة الأثر بعد الالتزام وتعود فورًا، والعملية متعددة الخطوات تُغلَّف بمعاملة تنجح كلها أو تتراجع كلها، والقوائم مرقمة بترتيب حتمي وحدود محافظة.",
      "إثبات أن كل ذلك يعمل منظومة تحقق قابلة لإعادة التشغيل لا لقطة شاشة: اختبارات عقد وأمن بعميل اختبار صارم تغطي `401` و`403` و`404` الملكية و`422` والدرجة المزورة، وتغطية بسقّاطة لا تنخفض، و`CI` بوابة دمج ضد `PostgreSQL` حقيقية. تشغيليًا: `check --deploy` نظيف، ملفات ثابتة مجمعة مبصومة، هجرات مرحلة إصدار، `HTTPS` و`HSTS` متدرج، فحصا حيوية وجاهزية منفصلان، ونسخ احتياطي مختبر الاستعادة. وكل ذلك مقيد بمعايير قبول قابلة للقياس في القسم الثاني وسلّم تقييم موزون في الثالث: أرقام وعتبات وأدلة وخصومات معلنة قبل التقييم، فالمهندس الإنتاجي يعرّف النجاح قبل أن يدّعيه.",
    ],
    explanationEn: [
      "The capstone is a miniature simulation of production backend engineering: one system where every track decision must cohere, where a happy path working once on your machine is not enough, and where the system must withstand hostile input, faltering dependencies, a fresh deploy, and a reviewer asking why. The suggested domain is a mini learning platform—courses, lessons, learner progress, a server-graded exam, and a certificate issued by background task—or an equivalent agreed domain with CRUD over user-owned resources, real model relationships, a multi-step transactional operation, and an event firing a background task. A familiar domain is deliberate: grading targets engineering quality, not novelty, and it is the same domain the Sanad Academy backend builds, so you can compare your decisions with a real system's.",
      "The required architecture has boundaries a code review can inspect. **Routers** are thin: framework auth and CSRF, a service call, a declared response or error mapping—no heavy business logic, no sprawling queries. **Services** carry business rules: ownership, server-side grading, transaction coordination, and post-commit task launching, unit-testable without simulating HTTP. **Models** guard data integrity with database constraints (`UniqueConstraint`, `CheckConstraint`), not application checks alone, because the database is the last defense against concurrency races. Around them, disciplined infrastructure: environment settings, a task queue with idempotency guards, structured logging with request IDs, and health probes with their two meanings.",
      "Within a single request, protection layers appear coherently: cheap rate limiting on sensitive endpoints, HttpOnly session auth, CSRF verification on every write, a narrow input schema rejecting with 422 before your logic, ownership inside the query returning a unified 404, grading computed server-side from answers never accepted ready-made, a fixed error envelope with stable code and request ID, and at least one structured log per request. Writes triggering slow work—certificate or email—enqueue an idempotent task after commit and return immediately; multi-step operations are wrapped in a transaction committing or rolling back entirely; lists are paginated with deterministic ordering and conservative limits.",
      "Proving all of this works is a re-runnable verification system, not a screenshot: contract and security tests with a strict test client covering 401, 403, ownership 404, 422, and forged scores; ratcheted coverage that never drops; CI as a merge gate against real PostgreSQL. Operationally: clean `check --deploy`, collected fingerprinted static files, release-phase migrations, HTTPS with graduated HSTS, separate liveness and readiness probes, and backups with tested restores. All of it is bound by measurable acceptance criteria in the second section and a weighted rubric in the third: numbers, thresholds, evidence, and deductions declared before grading—production engineers define success before claiming it.",
    ],
    sections: [
      {
        title: {
          ar: "مواصفة المشروع والمعمارية وحدود الطبقات القابلة للفحص",
          en: "Project specification, architecture, and reviewable layer boundaries",
        },
        paragraphs: {
          ar: [
            "المواصفة الدنيا الملزمة: تسجيل ودخول وخروج بجلسات خادمية، دورات ودروس بقائمة مرقمة قابلة للبحث، تقدم متعلم يملكه مستخدم مع `CRUD` مقيد بالملكية، امتحان يُسلَّم بإجابات ويُقيَّم خادميًا داخل معاملة، شهادة أو بريد يصدر بمهمة خلفية عديمة الأثر بعد الالتزام، ونقطة إحصاءات أو بحث مكلف محددة المعدل. كل ما زاد توسعة اختيارية بعد استيفاء الأساس؛ فمشروع مكتمل الأساسيات بإتقان يتفوق على مشروع واسع الميزات مخترق الأمن أو غير مختبر، والتقييم في القسم الثالث يجسد هذا الترتيب بالأوزان والخصومات.",
            "ابنِ شريحة عمودية واحدة كاملة أولًا — دخول وإنشاء تقدم وقائمة مرقمة باختباراتها ونشرها — ثم وسّع؛ فالشريحة المكتملة تثبت المعمارية كلها مبكرًا بينما بناء كل الميزات ثم لصق الأمن والاختبارات في النهاية ينتج ثغرات هيكلية. والجدول التالي حدود الطبقات التي سيفحصها المراجع؛ أي تسرب منطق عبر حد — استعلام متشعب في موجّه أو قاعدة ملكية في قالب — ملاحظة مراجعة صريحة لا ذوق شخصي.",
          ],
          en: [
            "The binding minimum specification: registration, login, and logout with server-side sessions; courses and lessons with a paginated searchable list; learner progress owned by a user with ownership-scoped CRUD; an exam submitted as answers and graded server-side inside a transaction; a certificate or email issued by an idempotent background task after commit; and a rate-limited statistics or expensive-search endpoint. Anything beyond is optional extension after the foundation; a project with flawless fundamentals outscores a feature-wide project with broken security or no tests, and the third section's grading embodies this ordering in weights and deductions.",
            "Build one complete vertical slice first—login, create progress, paginated list, with its tests and deployment—then expand; a finished slice proves the whole architecture early, while building all features then bolting on security and tests at the end produces structural holes. The table below gives the layer boundaries a reviewer will inspect; any logic leaking across a boundary—a sprawling query in a router, an ownership rule in a template—is an explicit review finding, not personal taste.",
          ],
        },
        code: {
          language: "python",
          snippet: `# exams/services.py - business layer: grading + transaction + task
from django.db import transaction

from .models import ExamAttempt
from .tasks import issue_certificate

PASS_THRESHOLD = 60


class ExamNotFound(Exception):
    pass


def submit_exam(user, course_slug: str, answers: dict) -> ExamAttempt:
    # Ownership and existence collapse into one outcome for the API.
    exam = get_published_exam(course_slug)  # raises ExamNotFound
    with transaction.atomic():
        # Score is computed HERE from answers - never accepted from
        # the client, whose input schema has no score field at all.
        score = grade_answers(exam, answers)
        attempt = ExamAttempt.objects.create(
            user=user, exam=exam, answers=answers,
            score=score, passed=score >= PASS_THRESHOLD,
        )
        if attempt.passed:
            # Idempotent task, launched only after commit succeeds.
            transaction.on_commit(
                lambda: issue_certificate.delay(attempt.id))
    return attempt

# Router stays thin: auth + CSRF by framework, schema-validated input,
# one service call, declared response/error mapping. Nothing else.`,
          explanation: {
            ar: "خدمة تحمل التقييم الخادمي والمعاملة وإطلاق مهمة الشهادة بعد الالتزام، بينما يبقى الموجّه منسّقًا رقيقًا بين `HTTP` والخدمة.",
            en: "A service carrying server-side grading, the transaction, and post-commit certificate-task launching, while the router stays a thin coordinator between HTTP and service.",
          },
          expectedOutput: `POST /api/v1/courses/django/exams/final/submit
{"answers": {"q1": "a", "q2": "c"}}
-> 201 {"score": 100, "passed": true}
# Worker log after commit:
[INFO] Task exams.tasks.issue_certificate[...] succeeded: 'issued'
# Forged {"answers": {}, "score": 100} -> score computed as 0.`,
        },
        table: {
          title: {
            ar: "حدود الطبقات القابلة للفحص في مراجعة الشيفرة",
            en: "Layer boundaries inspectable in code review",
          },
          headers: {
            ar: ["الطبقة", "مسؤوليتها", "ممنوع فيها", "كيف تُختبر"],
            en: [
              "Layer",
              "Responsibility",
              "Forbidden inside",
              "How it is tested",
            ],
          },
          rows: [
            {
              cellsAr: [
                "الموجّهات (`Routers`)",
                "مصادقة و`CSRF`، مخططات، استدعاء خدمة، رد وخطأ معلنان",
                "منطق أعمال ثقيل واستعلامات متشعبة وقواعد ملكية",
                "اختبارات عقد وأمن بعميل اختبار صارم",
              ],
              cellsEn: [
                "Routers",
                "Auth and CSRF, schemas, service call, declared response/error",
                "Heavy business logic, sprawling queries, ownership rules",
                "Contract and security tests with a strict test client",
              ],
            },
            {
              cellsAr: [
                "الخدمات (`Services`)",
                "ملكية وتقييم خادمي ومعاملات وإطلاق مهام بعد الالتزام",
                "كائنات طلب `HTTP` ورموز حالة وغلاف خطأ",
                "اختبارات وحدة ووحدات تكامل بقاعدة اختبار",
              ],
              cellsEn: [
                "Services",
                "Ownership, server-side grading, transactions, post-commit task launching",
                "HTTP request objects, status codes, error envelope",
                "Unit tests and integration tests on a test database",
              ],
            },
            {
              cellsAr: [
                "النماذج (`Models`)",
                "علاقات وقيود قاعدة بيانات تحرس سلامة البيانات",
                "منطق طلب أو إرسال بريد أو قرارات صلاحيات",
                "اختبارات قيود وتفرّد وسباق تزامن",
              ],
              cellsEn: [
                "Models",
                "Relationships and database constraints guarding data integrity",
                "Request logic, email sending, permission decisions",
                "Constraint, uniqueness, and concurrency-race tests",
              ],
            },
            {
              cellsAr: [
                "البنية التحتية",
                "إعدادات بيئة وطابور وسجلّات وفحوص صحة وتحديد معدل",
                "معرفة بقواعد مجال التعلم أو درجاته",
                "فحوص تشغيلية واختبارات فشل اعتماديات",
              ],
              cellsEn: [
                "Infrastructure",
                "Environment settings, queue, logging, health probes, rate limiting",
                "Knowledge of learning-domain rules or grades",
                "Operational checks and dependency-failure tests",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الميزات أولًا والأمن والاختبارات أخيرًا وصفة ثغرات",
            en: "Warning: features first, security and tests last is a recipe for holes",
          },
          body: {
            ar: "مشروع يبدأ بعشر ميزات ثم يحاول لصق المصادقة و`CSRF` والملكية والاختبارات في الأسبوع الأخير ينتهي بثغرات هيكلية واختبارات شكلية. شريحة عمودية مكتملة واحدة أولًا تثبت كل الطبقات، ثم التوسع فوق أساس مختبر وآمن.",
            en: "A project starting with ten features then bolting on auth, CSRF, ownership, and tests in the final week ends with structural holes and ceremonial tests. One complete vertical slice first proves every layer; then expand on a tested, secure foundation.",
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
            "تتبّع تسليم امتحان من الباب إلى الباب: تحديد معدل على نقطة التسليم، مصادقة جلسة، تحقق `CSRF`، مخطط إجابات ضيق بلا حقل درجة، خدمة تقيّم خادميًا داخل معاملة وتحفظ المحاولة، مهمة شهادة عديمة الأثر بعد الالتزام عند النجاح، ورد `201` بغلاف ثابت وسجل مهيكل بمعرّف طلب. أي فشل يتحول لغلاف خطأ برمز مستقر دون تسريب داخلي، ومورد مستخدم آخر `404` موحد، وقائمة الدورات مرقمة بترتيب حتمي. إن استطعت تتبع طلبك هكذا دون ثغرة في السرد فتصميمك متماسك؛ وإن تعثر السرد عند طبقة فهي موضع عملك التالي.",
            "معايير القبول التالية أرقام وعتبات وأدلة لا انطباعات، وتُفحص آليًا حيث أمكن: اختبارات بعدد وتغطية، وفحوص نشر نظيفة، وطلبات تحقق حقيقية، واستعادة نسخة موثقة. عرّفها قبل البناء واجعل كل معيار قابلًا لإعادة الفحص بأمر أو طلب واحد؛ فمعيار لا يستطيع مراجع التحقق منه بنفسه ليس معيارًا بل ادعاء.",
          ],
          en: [
            "Trace an exam submission end to end: rate limiting on the submission endpoint, session auth, CSRF verification, a narrow answers schema with no score field, a service grading server-side inside a transaction and saving the attempt, an idempotent certificate task after commit on pass, and a 201 in a fixed envelope with a structured log carrying the request ID. Any failure becomes an error envelope with a stable code and no internal leak; another user's resource is a unified 404; the course list is paginated with deterministic ordering. If you can trace your request this way with no gap in the story, your design coheres; where the story stumbles is your next work site.",
            "The acceptance criteria below are numbers, thresholds, and evidence, not impressions, checked automatically where possible: test count and coverage, clean deployment checks, real verification requests, and a documented restore. Define them before building and make each criterion re-checkable by one command or request; a criterion a reviewer cannot verify themselves is not a criterion but a claim.",
          ],
        },
        code: {
          language: "python",
          snippet: `# exams/api.py - thin router over the grading service
from ninja import Router, Schema
from ninja.security import django_auth

from .services import ExamNotFound, submit_exam

exams_router = Router(tags=["Exams"], auth=django_auth)


class ExamSubmissionIn(Schema):
    answers: dict[str, str]   # no score field exists to forge


class ExamResultOut(Schema):
    score: int
    passed: bool


@exams_router.post(
    "/{course_slug}/exams/final/submit",
    response={201: ExamResultOut, 404: dict},
    operation_id="submitFinalExam",
)
def submit_final_exam(request, course_slug: str, payload: ExamSubmissionIn):
    try:
        attempt = submit_exam(request.user, course_slug, payload.answers)
    except ExamNotFound:
        return 404, {"code": "NOT_FOUND", "message": "Exam not found.",
                     "request_id": request.request_id}
    return 201, {"score": attempt.score, "passed": attempt.passed}

# Rate limiting wraps this endpoint; CSRF is enforced API-wide;
# every outcome logs one structured event with the request ID.`,
          explanation: {
            ar: "موجّه رقيق بمخطط بلا درجة وخدمة تقييم خادمي وخطأ موحد بمعرّف طلب، ضمن تدفق تحميه طبقات المعدل والجلسة و`CSRF`.",
            en: "A thin router with a score-less schema, server-side grading service, and unified error with request ID, inside a flow protected by rate-limit, session, and CSRF layers.",
          },
          expectedOutput: `$ curl -s -b cookies.txt -H "X-CSRFToken: $TOKEN" -X POST \
    https://academy.example/api/v1/courses/django/exams/final/submit \
    -H "Content-Type: application/json" -d '{"answers":{"q1":"a"}}'
{"score": 100, "passed": true}   # HTTP 201, certificate task enqueued`,
        },
        table: {
          title: {
            ar: "معايير قبول قابلة للقياس وأدلة تحققها",
            en: "Measurable acceptance criteria and their verification evidence",
          },
          headers: {
            ar: ["المعيار", "العتبة", "دليل التحقق"],
            en: ["Criterion", "Threshold", "Verification evidence"],
          },
          rows: [
            {
              cellsAr: [
                "اختبارات عقد وأمن",
                "25 اختبارًا ناجحًا على الأقل بأمر واحد",
                "مخرجات `manage.py test` في `CI` أخضر",
              ],
              cellsEn: [
                "Contract and security tests",
                "At least 25 tests passing with one command",
                "Green `manage.py test` output in CI",
              ],
            },
            {
              cellsAr: [
                "تغطية بسقّاطة",
                "85% على الأقل ولا تنخفض عن خط الأساس",
                "تقرير `coverage` بعتبة فشل في `CI`",
              ],
              cellsEn: [
                "Ratcheted coverage",
                "At least 85%, never below baseline",
                "Coverage report with fail-under threshold in CI",
              ],
            },
            {
              cellsAr: [
                "مسارات أمن مثبتة",
                "`401` و`403` و`404` ملكية و`422` ودرجة مزورة",
                "اختبارات مسمّاة بجمل سلوك لكل مسار",
              ],
              cellsEn: [
                "Proven security paths",
                "401, 403, ownership 404, 422, forged score",
                "Behavior-sentence-named tests per path",
              ],
            },
            {
              cellsAr: [
                "نشر إنتاجي نظيف",
                "`check --deploy` بلا تحذيرات وملف ثابت `200`",
                "مخرجات فحص وطلبات تحقق موثقة",
              ],
              cellsEn: [
                "Clean production deploy",
                "`check --deploy` warning-free, static file 200",
                "Check output and documented verification requests",
              ],
            },
            {
              cellsAr: [
                "صحة ومراقبة",
                "حيوية وجاهزية منفصلتان وسجل بمعرّف طلب",
                "طلبا فحص وبحث سجل بمعرّف واحد",
              ],
              cellsEn: [
                "Health and observability",
                "Separate liveness/readiness, log with request ID",
                "Two probe requests and one-ID log search",
              ],
            },
            {
              cellsAr: [
                "نسخ احتياطي مختبر",
                "استعادة موثقة لقاعدة منفصلة بتحقق عددي",
                "تقرير استعادة بزمن وعدّادات جداول حرجة",
              ],
              cellsEn: [
                "Tested backup",
                "Documented restore to separate DB with numeric checks",
                "Restore report with time and critical-table counts",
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
            ar: "كل معيار قبول يجب أن يستطيع مراجع التحقق منه بأمر أو طلب أو تقرير دون ثقة بكلامك. حوّل ما يمكن أتمتته إلى `CI` وسكربت تحقق، واترك الحكمي لمراجعة موثقة بأدلة مرفقة.",
            en: "Every acceptance criterion must be verifiable by a reviewer via a command, request, or report without trusting your word. Automate what can be automated into CI and a verification script; leave judgement-based items to documented review with attached evidence.",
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
            "يوزع السلّم مئة درجة على ستة محاور تعكس ترتيب الأولويات الهندسي: الأمن والعقد أولًا، ثم صحة الأعمال والبيانات، ثم الاختبارات، ثم التشغيل، ثم جودة الشيفرة والتوثيق. كل محور بدليل مطلوب يقدمه التسليم — اختبارات ومخرجات وتقارير وطلبات تحقق — فلا تُمنح درجة لادعاء بلا دليل. والخصومات الصريحة تعلن قبل التقييم حتى يعرف الطالب ثمن كل خطأ هيكلي: سر في الشيفرة أو درجة مقبولة من العميل أو ملكية مكشوفة ليست ملاحظات ذوق بل خصومات محددة، لأنها في الإنتاج حوادث لا آراء.",
            "استخدم السلّم على نفسك قبل التسليم كمراجع خصم: شغّل كل دليل بنفسك، وحاول كسر أمنك بطلبات مزورة وملكية غيرك ودرجة جاهزة، وعطّل اعتمادًا وراقب فحوصك، واستعد نسختك. ما تجده بنفسك يصلح بهدوء؛ وما يجده المقيّم يخصم بعلن. وبعد استيفاء الأساس، توسعات مرتبة بالأثر: بحث متقدم، إشعارات، تقارير، أو واجهة `v2` — كلها بعد أن يثبت الأساس لا بدلًا عنه.",
          ],
          en: [
            "The rubric distributes one hundred points over six axes reflecting engineering priority order: security and contract first, then business and data correctness, then tests, then operations, then code quality and documentation. Each axis has required evidence the submission provides—tests, outputs, reports, verification requests—so no points are granted for claims without evidence. Explicit deductions are declared before grading so students know the price of each structural error: a secret in code, a client-accepted score, or exposed ownership are not taste notes but specified deductions, because in production they are incidents, not opinions.",
            "Use the rubric on yourself before submission as a hostile reviewer: run every piece of evidence yourself, try breaking your security with forged requests, others' ownership, and ready-made scores, disable a dependency and watch your probes, and restore your backup. What you find yourself gets fixed quietly; what the grader finds gets deducted publicly. After the foundation is complete, extensions ordered by impact: advanced search, notifications, reports, or a `v2` API—all after the foundation proves itself, never instead of it.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# verify-delivery.sh - automatable acceptance evidence in one run
set -e
echo "== deployment checks =="
python manage.py check --deploy
echo "== tests + coverage ratchet =="
coverage run manage.py test --parallel
coverage report --fail-under=85
echo "== static + health verification =="
curl -sf https://academy.example/api/v1/health/live
curl -sf https://academy.example/api/v1/health/ready
curl -sfI https://academy.example/static/admin/css/base.css | head -1
echo "== secret scan (cautious patterns, review hits manually) =="
grep -RInE "(SECRET_KEY|PASSWORD) *= *['\"][^'\"]+['\"]" \
  --include="*.py" . && echo "REVIEW: possible hard-coded secret" || true
echo "All automatable criteria passed. Judgement items: see rubric."`,
          explanation: {
            ar: "سكربت تحقق واحد يجمع فحوص النشر والاختبارات والتغطية والصحة والملفات الثابتة ومسح أسرار حذرًا، فيتحول القبول من ادعاء إلى دليل قابل لإعادة التشغيل.",
            en: "One verification script gathering deployment checks, tests, coverage, health, static files, and a cautious secret scan, turning acceptance from claim into re-runnable evidence.",
          },
          expectedOutput: `$ ./verify-delivery.sh
== deployment checks ==
System check identified no issues (0 silenced).
== tests + coverage ratchet ==
Ran 34 tests in 8.210s - OK - TOTAL coverage 91%
== static + health verification ==
{"status": "alive"} {"status": "ready"} HTTP/2 200
All automatable criteria passed. Judgement items: see rubric.`,
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي: أوزان وأدلة وخصومات صريحة",
            en: "Capstone rubric: weights, evidence, and explicit deductions",
          },
          headers: {
            ar: ["المحور", "الوزن", "دليل الاستيفاء", "خصم صريح عند"],
            en: [
              "Axis",
              "Weight",
              "Required evidence",
              "Explicit deduction for",
            ],
          },
          rows: [
            {
              cellsAr: [
                "أمن وعقد واجهة",
                "25",
                "اختبارات `401`/`403`/`404` ملكية/`422` ومخططات منفصلة وغلاف خطأ موحد",
                "درجة أو صلاحية مقبولة من العميل: ‎-15؛ ملكية مكشوفة بـ`403`: ‎-10",
              ],
              cellsEn: [
                "API security and contract",
                "25",
                "401/403/ownership-404/422 tests, separate schemas, unified error envelope",
                "Client-accepted score or permission: -15; ownership exposed via 403: -10",
              ],
            },
            {
              cellsAr: [
                "صحة أعمال وبيانات",
                "20",
                "معاملة امتحان وقيود قاعدة بيانات ومهمة عديمة الأثر بعد الالتزام",
                "مهمة قبل الالتزام أو غير عديمة الأثر: ‎-10؛ سلامة بفحص تطبيق فقط: ‎-5",
              ],
              cellsEn: [
                "Business and data correctness",
                "20",
                "Exam transaction, database constraints, idempotent post-commit task",
                "Pre-commit or non-idempotent task: -10; integrity by app checks only: -5",
              ],
            },
            {
              cellsAr: [
                "اختبارات وتغطية و`CI`",
                "20",
                "25 اختبارًا على الأقل وتغطية 85% بسقّاطة و`CI` أخضر بوابة دمج",
                "اختبارات مسار سعيد فقط: ‎-10؛ لا `CI` أو تغطية بلا عتبة: ‎-5",
              ],
              cellsEn: [
                "Tests, coverage, and CI",
                "20",
                "At least 25 tests, 85% ratcheted coverage, green CI merge gate",
                "Happy-path-only tests: -10; no CI or unthresholded coverage: -5",
              ],
            },
            {
              cellsAr: [
                "نشر وتشغيل إنتاجي",
                "15",
                "`check --deploy` نظيف وثابت مبصوم و`HTTPS` وهجرات مرحلة إصدار",
                "`DEBUG` أو سر في الشيفرة: ‎-15؛ هجرات عند إقلاع كل نسخة: ‎-5",
              ],
              cellsEn: [
                "Production deployment and operation",
                "15",
                "Clean `check --deploy`, fingerprinted static, HTTPS, release-phase migrations",
                "DEBUG or secret in code: -15; migrations at every replica startup: -5",
              ],
            },
            {
              cellsAr: [
                "مراقبة وتصليب",
                "10",
                "سجل بمعرّف طلب وفحصا صحة منفصلان وتحديد معدل مثبت",
                "أسرار في السجلّات: ‎-10؛ حيوية تفحص قاعدة البيانات: ‎-5",
              ],
              cellsEn: [
                "Observability and hardening",
                "10",
                "Request-ID logging, separate health probes, proven rate limiting",
                "Secrets in logs: -10; liveness checking the database: -5",
              ],
            },
            {
              cellsAr: [
                "جودة شيفرة وتوثيق",
                "10",
                "حدود طبقات نظيفة و`README` تشغيل ونسخ احتياطي مختبر الاستعادة",
                "منطق أعمال في موجّهات: ‎-5؛ نسخ لم تُختبر استعادته: ‎-5",
              ],
              cellsEn: [
                "Code quality and documentation",
                "10",
                "Clean layer boundaries, run-book README, restore-tested backup",
                "Business logic in routers: -5; backup with untested restore: -5",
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
            ar: "سر في الشيفرة أو درجة من العميل أو ملكية مكشوفة أخطاء يعرف الطالب ثمنها مسبقًا من السلّم، فيصلحها قبل التسليم بدل اكتشافها في الدرجة. الإعلان المسبق عدالة تقييم وأداة تعليم معًا: يجعل الأولويات الهندسية صريحة قابلة للاتباع.",
            en: "A secret in code, a client-supplied score, or exposed ownership are errors whose price students know in advance from the rubric, fixing them before submission instead of discovering them in the grade. Prior declaration is both grading fairness and a teaching tool: it makes engineering priorities explicit and followable.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بناء الميزات كلها ثم لصق الأمن والاختبارات أخيرًا",
          en: "Building all features, then bolting on security and tests last",
        },
        body: {
          ar: "مشروع واسع بلا مصادقة وملكية واختبارات حتى الأسبوع الأخير ينتهي بثغرات هيكلية لا يصلحها ترقيع متعجل. شريحة عمودية مكتملة أولًا بكل طبقاتها، ثم توسع فوق أساس آمن مختبر منشور.",
          en: "A wide project without auth, ownership, and tests until the final week ends with structural holes no hurried patching fixes. One complete vertical slice first with all its layers, then expansion on a secure, tested, deployed foundation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تسليم يعمل محليًا فقط بلا نشر ولا أدلة تحقق",
          en: "A submission working only locally, with no deployment or verification evidence",
        },
        body: {
          ar: "«يعمل على جهازي» ليس معيار قبول إنتاجيًا؛ بلا `check --deploy` نظيف وملفات ثابتة مخدومة وفحوص صحة وطلبات تحقق موثقة لا دليل أن النظام يعمل حيث سيعيش فعلًا. انشر مبكرًا وتحقق بطلبات حقيقية من أول شريحة.",
          en: "'Works on my machine' is not a production acceptance criterion; without clean `check --deploy`, served static files, health probes, and documented verification requests, there is no evidence the system works where it will actually live. Deploy early and verify with real requests from the first slice.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مطاردة توسعات براقة قبل استيفاء الأساس",
          en: "Chasing shiny extensions before completing the foundation",
        },
        body: {
          ar: "بحث متقدم وإشعارات وتقارير فوق أساس مخترق أو غير مختبر تزيد سطح الهجوم وكلفة الصيانة دون رفع التقييم. السلّم يوزن الأساس أولًا؛ استوفِ معايير القبول كاملة ثم توسع مرتبًا بالأثر والمخاطرة.",
          en: "Advanced search, notifications, and reports atop a broken or untested foundation increase attack surface and maintenance cost without raising the grade. The rubric weights the foundation first; meet every acceptance criterion, then extend ordered by impact and risk.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "شريحة عمودية مكتملة قبل أي توسع",
          en: "A complete vertical slice before any expansion",
        },
        prompt: {
          ar: "ابنِ شريحة واحدة كاملة عبر كل الطبقات: دخول بجلسة و`CSRF`، إنشاء تقدم مقيد بالملكية، قائمة مرقمة، اختبارات عقد وأمن لها، ونشرها بفحص صحة أخضر، قبل كتابة أي ميزة ثانية، ووثّق أدلة كل طبقة.",
          en: "Build one complete slice through every layer: session login with CSRF, ownership-scoped progress creation, a paginated list, contract and security tests for it, and deployment with a green health check—before writing any second feature—documenting evidence for each layer.",
        },
        requirements: {
          ar: [
            "شريحة تعمل من الواجهة إلى قاعدة البيانات إلى النشر فعلًا.",
            "اختبارات `401` و`403` وملكية غير وقائمة مرقمة خضراء في `CI`.",
            "فحص صحة أخضر عبر `HTTPS` وملف ثابت مخدوم.",
          ],
          en: [
            "A slice working from API to database to deployment for real.",
            "Green 401, 403, others'-ownership, and paginated-list tests in CI.",
            "Green health check over HTTPS and a served static file.",
          ],
        },
        hint: {
          ar: "قاوم إغراء الميزة الثانية حتى تنشر الأولى؛ فالنشر المبكر يكشف إعدادات وملفات ثابتة وترويسات وهي رخيصة الإصلاح.",
          en: "Resist the second feature until the first is deployed; early deployment reveals settings, static-file, and header issues while they are cheap to fix.",
        },
        solution: {
          language: "bash",
          code: `# Vertical slice checklist - every layer proven before expanding
# 1. Auth slice: session login + CSRF token endpoint
curl -s -c cookies.txt https://academy.example/api/v1/auth/csrf
# 2. Ownership-scoped write + paginated read
curl -s -b cookies.txt -H "X-CSRFToken: $TOKEN" -X POST \
  https://academy.example/api/v1/progress/ \
  -H "Content-Type: application/json" \
  -d '{"course_slug": "django", "completed_lessons": 1}'
curl -s -b cookies.txt "https://academy.example/api/v1/courses/?page=1"
# 3. Contract + security tests green in CI (401/403/404/pagination)
python manage.py test progress courses --parallel
# 4. Deployed and verified, not assumed
python manage.py check --deploy
curl -sf https://academy.example/api/v1/health/ready
# Only now: expand to exams, tasks, certificates - on proven ground.`,
          explanation: {
            ar: "شريحة واحدة تثبت المصادقة والملكية والترقيم والاختبارات والنشر معًا، فتصبح كل ميزة لاحقة توسعًا فوق أرض مثبتة لا مغامرة جديدة.",
            en: "One slice proving auth, ownership, pagination, tests, and deployment together, making every later feature an expansion on proven ground, not a new adventure.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة خصم ذاتية بسلّم التقييم قبل التسليم",
          en: "Hostile self-review with the rubric before submission",
        },
        prompt: {
          ar: "راجع تسليمك بسلّم التقييم كخصم: حاول درجة مزورة وملكية غيرك وكتابة بلا `CSRF` وتجاوز حد معدل، عطّل اعتمادًا وراقب فحصَي الصحة، استعد نسختك الاحتياطية، وابحث عن أسرار في الشيفرة والسجلّات، ووثّق كل نتيجة وإصلاح.",
          en: "Review your submission with the rubric as a hostile reviewer: attempt a forged score, others' ownership, a token-less write, and rate-limit bypass; disable a dependency and watch both health probes; restore your backup; search code and logs for secrets; document every result and fix.",
        },
        requirements: {
          ar: [
            "كل محاولة كسر موثقة بنتيجة متوقعة آمنة أو إصلاح منفذ.",
            "فحصا صحة بسلوك صحيح عند فشل اعتماد.",
            "استعادة نسخة ومسح أسرار بأدلة مرفقة لا ادعاءات.",
          ],
          en: [
            "Every break attempt documented with a safe expected result or an implemented fix.",
            "Both health probes behaving correctly under dependency failure.",
            "Backup restore and secret scan with attached evidence, not claims.",
          ],
        },
        hint: {
          ar: "ابدأ بالخصومات الأكبر في السلّم — سر في الشيفرة ودرجة من العميل وملكية مكشوفة — فهي الأعلى ثمنًا والأسهل فحصًا بنفسك.",
          en: "Start with the rubric's largest deductions—secret in code, client-supplied score, exposed ownership—as they cost most and are easiest to check yourself.",
        },
        solution: {
          language: "bash",
          code: `# Hostile self-review: break it yourself before the grader does
# Forged score must be ignored (computed server-side as 0):
curl -s -b cookies.txt -H "X-CSRFToken: $TOKEN" -X POST \
  https://academy.example/api/v1/courses/django/exams/final/submit \
  -H "Content-Type: application/json" \
  -d '{"answers": {}, "score": 100}'
# Others' ownership must be unified 404, token-less write 403,
# sixth login attempt 429 - each asserted in the test suite too.
python manage.py test --parallel
coverage report --fail-under=85
python manage.py check --deploy
# Dependency failure drill: pause DB -> ready 503, live stays 200.
# Backup restore drill: restore to separate DB, compare counts.
# Secret scan: grep code + logs for passwords/tokens/headers.
grep -RInE "(SECRET_KEY|PASSWORD) *= *['\"][^'\"]+['\"]" --include="*.py" . || true
echo "Self-review complete: findings fixed or documented with evidence."`,
          explanation: {
            ar: "مراجعة خصم منهجية بأكبر الخصومات أولًا وأدلة قابلة لإعادة التشغيل، فتحول مفاجآت التقييم إلى إصلاحات هادئة قبل التسليم.",
            en: "Methodical hostile review starting with the largest deductions and re-runnable evidence, turning grading surprises into quiet pre-submission fixes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الختامي محاكاة إنتاج: شريحة عمودية مكتملة أولًا ثم توسع، والأساس المتقن يتفوق على ميزات واسعة مخترقة.",
      "حدود طبقات قابلة للفحص: موجّهات رقيقة وخدمات أعمال ونماذج بقيود قاعدة بيانات وبنية تحتية منضبطة.",
      "طلب واحد آمن متناسق: معدل وجلسة و`CSRF` ومخطط ضيق وملكية في الاستعلام وتقييم خادمي وغلاف خطأ وسجل بمعرّف.",
      "القبول أرقام وأدلة قابلة لإعادة الفحص: اختبارات وتغطية وفحوص نشر وصحة واستعادة موثقة.",
      "سلّم موزون وخصومات معلنة قبل التقييم تجعل الأولويات الهندسية صريحة والعدالة قابلة للتحقق.",
    ],
    takeawaysEn: [
      "The capstone is a production simulation: one complete vertical slice first, then expansion; a flawless foundation beats wide, broken features.",
      "Reviewable layer boundaries: thin routers, business services, models with database constraints, disciplined infrastructure.",
      "One coherent secure request: rate limit, session, CSRF, narrow schema, ownership in query, server-side grading, error envelope, request-ID log.",
      "Acceptance is numbers and re-checkable evidence: tests, coverage, deployment checks, health, and documented restore.",
      "A weighted rubric with deductions declared before grading makes engineering priorities explicit and fairness verifiable.",
    ],
    glossary: [
      {
        term: "Vertical Slice",
        definition: {
          ar: "شريحة وظيفية ضيقة مكتملة عبر كل الطبقات من الواجهة إلى النشر مع اختباراتها، تثبت المعمارية مبكرًا.",
          en: "A narrow functional slice complete through every layer from API to deployment with its tests, proving the architecture early.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط نجاح معلنة قبل التقييم بأرقام وعتبات وأدلة قابلة لإعادة الفحص بأمر أو طلب واحد.",
          en: "Success conditions declared before grading as numbers, thresholds, and evidence re-checkable by one command or request.",
        },
      },
      {
        term: "Weighted Rubric",
        definition: {
          ar: "سلّم تقييم يوزع الدرجات على محاور بأوزان تعكس الأولويات الهندسية وأدلة مطلوبة لكل محور.",
          en: "A grading rubric distributing points over axes with weights reflecting engineering priorities and required evidence per axis.",
        },
      },
      {
        term: "Explicit Deduction",
        definition: {
          ar: "خصم محدد معلن مسبقًا لخطأ هيكلي معروف، فيصلحه الطالب قبل التسليم بدل اكتشافه في الدرجة.",
          en: "A specified deduction declared in advance for a known structural error, so students fix it before submission instead of discovering it in the grade.",
        },
      },
      {
        term: "Server-Side Grading",
        definition: {
          ar: "حساب درجة الامتحان في الباك إند من الإجابات المرسلة، دون قبول أي درجة جاهزة من العميل أبدًا.",
          en: "Computing an exam score in the backend from submitted answers, never accepting any ready-made score from the client.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-capstone-demo.py - integrated request flow simulation
# (pure-Python simulation labelled as such: no Django/Ninja needed)
from dataclasses import dataclass, field


@dataclass
class Attempt:
    user_id: int
    score: int
    passed: bool


ANSWER_KEY = {"q1": "a", "q2": "c"}
PASS_THRESHOLD = 60
CERTIFICATES: set[int] = set()       # idempotency guard for the task
LOG: list[str] = []


def issue_certificate(attempt_id: int) -> str:
    if attempt_id in CERTIFICATES:
        return "already-issued"
    CERTIFICATES.add(attempt_id)
    return "issued"


@dataclass
class Backend:
    attempts: list[Attempt] = field(default_factory=list)
    login_hits: dict[str, int] = field(default_factory=dict)

    def submit_exam(self, user_id: int | None, csrf_ok: bool,
                    payload: dict, request_id: str) -> tuple[int, dict]:
        if user_id is None:
            return 401, {"code": "UNAUTHORIZED", "request_id": request_id}
        if not csrf_ok:
            return 403, {"code": "CSRF_FAILED", "request_id": request_id}
        answers = payload.get("answers", {})   # payload score ignored
        correct = sum(answers.get(q) == a for q, a in ANSWER_KEY.items())
        score = round(100 * correct / len(ANSWER_KEY))  # server-side
        attempt = Attempt(user_id, score, score >= PASS_THRESHOLD)
        self.attempts.append(attempt)          # inside a transaction
        if attempt.passed:                     # after commit: task
            LOG.append(issue_certificate(len(self.attempts)))
        LOG.append(f"request_completed status=201 request_id={request_id}")
        return 201, {"score": score, "passed": attempt.passed}


backend = Backend()
print(backend.submit_exam(None, True, {"answers": {}}, "r1"))
print(backend.submit_exam(10, False, {"answers": {}}, "r2"))
print(backend.submit_exam(10, True,
      {"answers": {"q1": "a", "q2": "c"}, "score": 0}, "r3"))
print(backend.submit_exam(10, True,
      {"answers": {}, "score": 100}, "r4"))  # forged score ignored
print("task log:", LOG)

# Output:
# (401, {'code': 'UNAUTHORIZED', 'request_id': 'r1'})
# (403, {'code': 'CSRF_FAILED', 'request_id': 'r2'})
# (201, {'score': 100, 'passed': True})
# (201, {'score': 0, 'passed': False})
# task log: ['issued', 'request_completed status=201 request_id=r3', ...]`,
    quiz: [
      {
        questionAr:
          "مشروع ختامي بعشر ميزات واسعة لكن بلا اختبارات أمن وملكية مكشوفة بـ`403` ودرجة يقبلها من العميل، مقابل مشروع بمواصفة دنيا متقنة مختبرة منشورة. كيف يحسم السلّم المقارنة ولماذا؟",
        questionEn:
          "A capstone with ten wide features but no security tests, ownership exposed via 403, and a client-accepted score, versus a project with a flawless tested deployed minimum specification. How does the rubric settle the comparison, and why?",
        optionsAr: [
          "الواسع يتفوق لأن عدد الميزات هو معيار الهندسة الأول",
          "المتقن يتفوق؛ أوزان الأمن والعقد والاختبارات وخصومات الدرجة المزورة والملكية المكشوفة تجعل الأساس أثقل من اتساع الميزات",
          "يتعادلان لأن لكل منهما مزايا مختلفة",
          "الواسع يتفوق إن عملت ميزاته على جهاز صاحبه",
        ],
        optionsEn: [
          "The wide one wins because feature count is engineering's first criterion",
          "The flawless one wins; security, contract, and test weights plus deductions for forged scores and exposed ownership make the foundation outweigh feature breadth",
          "They tie because each has different advantages",
          "The wide one wins if its features work on its author's machine",
        ],
        answer: 1,
        explanationAr:
          "السلّم يجسد أولويات إنتاج حقيقية: ثغرة أمن ودرجة مزورة حوادث، بينما ميزة إضافية فوق أساس مكسور تزيد سطح الهجوم لا القيمة.",
        explanationEn:
          "The rubric embodies real production priorities: a security hole and forged score are incidents, while an extra feature atop a broken foundation adds attack surface, not value.",
      },
      {
        questionAr:
          "طالب يبني كل الميزات أولًا ويؤجل المصادقة و`CSRF` والاختبارات والنشر للأسبوع الأخير. ما البديل الذي يفرضه تصميم الختامي؟",
        questionEn:
          "A student builds all features first, postponing auth, CSRF, tests, and deployment to the final week. What alternative does the capstone design impose?",
        optionsAr: [
          "تسريع البناء بفريق أكبر في الأسبوع الأخير",
          "حذف المصادقة من المواصفة لتوفير الوقت",
          "شريحة عمودية مكتملة واحدة أولًا عبر كل الطبقات باختباراتها ونشرها، ثم توسع فوق أساس آمن مختبر منشور",
          "كتابة الاختبارات بعد التسليم إن تبقى وقت",
        ],
        optionsEn: [
          "Speeding up with a bigger team in the final week",
          "Removing authentication from the specification to save time",
          "One complete vertical slice first through every layer with its tests and deployment, then expansion on a secure, tested, deployed foundation",
          "Writing tests after submission if time remains",
        ],
        answer: 2,
        explanationAr:
          "الشريحة المكتملة تثبت المعمارية والأمن والنشر مبكرًا وهي رخيصة الإصلاح؛ فريق أكبر متأخرًا يضاعف التنسيق، وحذف المصادقة يلغي جوهر المشروع.",
        explanationEn:
          "A complete slice proves architecture, security, and deployment early while fixes are cheap; a bigger late team multiplies coordination, and removing auth deletes the project's core.",
      },
      {
        questionAr:
          "تسليم يدّعي تغطية عالية ونشرًا آمنًا واستعادة نسخ ناجحة دون تقارير أو مخرجات أو طلبات تحقق مرفقة. كيف يعامله السلّم؟",
        questionEn:
          "A submission claims high coverage, safe deployment, and successful backup restore with no attached reports, outputs, or verification requests. How does the rubric treat it?",
        optionsAr: [
          "يصدق الادعاءات لأن الطالب يعرف مشروعه",
          "يطلب إعادة المشروع كاملًا من الصفر",
          "يمنح نصف الدرجة تقديرًا للجهد المبذول",
          "لا درجة لادعاء بلا دليل؛ كل محور بدليل مطلوب قابل لإعادة الفحص بأمر أو طلب أو تقرير",
        ],
        optionsEn: [
          "It trusts the claims because the student knows their project",
          "It demands rebuilding the whole project from scratch",
          "It grants half the points in appreciation of effort",
          "No points for claims without evidence; every axis requires evidence re-checkable by command, request, or report",
        ],
        answer: 3,
        explanationAr:
          "معايير القبول أرقام وأدلة لا انطباعات؛ إعادة البناء عقوبة غير متناسبة، ونصف الدرجة للجهد يلغي معنى العتبات المعلنة.",
        explanationEn:
          "Acceptance criteria are numbers and evidence, not impressions; rebuilding is a disproportionate penalty, and half points for effort nullifies the declared thresholds.",
      },
      {
        questionAr:
          "قبل التسليم بيوم اكتشف طالب بنفسه أن مهمة الشهادة تعمل قبل التزام المعاملة وأن سجلّاته تحمل رمز جلسة. ما قيمة اكتشافه الذاتي بمنطق السلّم؟",
        questionEn:
          "A day before submission, a student discovers themselves that the certificate task runs before transaction commit and their logs carry a session token. What is the value of self-discovery in rubric logic?",
        optionsAr: [
          "قيمة كاملة إن أصلح ووثّق الدليل؛ الخصومات المعلنة والمراجعة الخصم الذاتية مصممة لتحويل مفاجآت التقييم إلى إصلاحات هادئة قبل التسليم",
          "لا قيمة؛ الخصم يقع سواء اكتشفه أم لا",
          "يجب إخفاء الاكتشاف عن المقيّم حتى لا يخصم",
          "الاكتشاف المتأخر يعني فشل المشروع حتمًا",
        ],
        optionsEn: [
          "Full value if fixed with documented evidence; declared deductions and hostile self-review are designed to turn grading surprises into quiet pre-submission fixes",
          "No value; the deduction applies whether discovered or not",
          "The discovery must be hidden from the grader to avoid deduction",
          "Late discovery means the project necessarily fails",
        ],
        answer: 0,
        explanationAr:
          "السلّم أداة تعليم قبل أن يكون أداة درجات: خصومات معلنة ومراجعة ذاتية خصم تجعلان الإصلاح قبل التسليم هو السلوك المكافأ، والإخفاء عكس أمانة المهندس الإنتاجي.",
        explanationEn:
          "The rubric is a teaching tool before a grading tool: declared deductions and hostile self-review make pre-submission fixing the rewarded behavior, and concealment is the opposite of production-engineer honesty.",
      },
    ],
  },
];
