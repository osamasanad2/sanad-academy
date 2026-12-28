import type { CourseLesson } from "@/data/course-types";

export const djangoUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "django-auth-users-password-hashing",
    titleAr: "المستخدمون وتجزئة كلمات المرور ونظام المصادقة (`Authentication`)",
    titleEn: "Users, password hashing, and the authentication system",
    summaryAr:
      "قلب نظام المصادقة في Django 5.x: نموذج المستخدم (`User Model`) ومتى تستبدله بنموذج مخصص (`Custom User Model`) قبل أول هجرة، لماذا لا تُخزَّن كلمات المرور أبدًا كنص صريح بل مجزّأة (`Password Hashing`) بخوارزمية `PBKDF2` مع ملح (`Salt`) وعدد تكرارات (`Iterations`)، دوال `set_password` و`check_password` و`make_password`، مدققّات كلمات المرور (`Password Validators`)، وكيف تتحقق `authenticate()` من الهوية دون أن تسجّل الدخول بنفسها.",
    summaryEn:
      "The heart of Django 5.x authentication: the user model and when to replace it with a custom user model before the first migration, why passwords are never stored in plain text but hashed with PBKDF2 plus a salt and iteration count, the `set_password`, `check_password`, and `make_password` functions, password validators, and how `authenticate()` verifies identity without logging anyone in by itself.",
    duration: "125 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/auth/default/",
    prerequisitesAr: [
      "إتقان النماذج والهجرات و`ORM` من دروس الوحدة الأولى، خاصة إنشاء الكائنات وحفظها والاستعلام عنها.",
      "فهم الفرق بين المصادقة (`Authentication`: من أنت؟) والتفويض (`Authorization`: ما المسموح لك؟) ولو بصورة عامة.",
      "معرفة أن تخزين كلمات المرور كنص صريح خطأ أمني جسيم، ولو دون معرفة البديل بعد.",
    ],
    prerequisitesEn: [
      "Mastery of models, migrations, and the ORM from Unit 1, especially creating, saving, and querying objects.",
      "A general grasp of the difference between authentication (who are you?) and authorization (what may you do?).",
      "Knowing that storing passwords in plain text is a grave security error, even without yet knowing the alternative.",
    ],
    objectivesAr: [
      "شرح بنية نموذج المستخدم المدمج وحقوله الجوهرية وعلاقته بالمجموعات والصلاحيات.",
      "اتخاذ قرار نموذج المستخدم المخصص في الوقت الصحيح: قبل أول هجرة، عبر `AUTH_USER_MODEL` و`AbstractUser`.",
      "تفسير تجزئة كلمات المرور: `PBKDF2` والملح والتكرارات ولماذا تجعل التجزئة البطيئة كسر كلمات المرور مكلفًا.",
      "استخدام `create_user` و`set_password` و`check_password` و`make_password` استخدامًا صحيحًا دون لمس النص الصريح.",
      "ضبط مدققّات كلمات المرور (`AUTH_PASSWORD_VALIDATORS`) والتمييز بين `authenticate()` وتسجيل الدخول الفعلي.",
    ],
    objectivesEn: [
      "Explain the built-in user model's structure, its core fields, and its relation to groups and permissions.",
      "Make the custom user model decision at the right time: before the first migration, via `AUTH_USER_MODEL` and `AbstractUser`.",
      "Explain password hashing: PBKDF2, salts, and iterations, and why slow hashing makes password cracking expensive.",
      "Use `create_user`, `set_password`, `check_password`, and `make_password` correctly without touching plain text.",
      "Configure password validators (`AUTH_PASSWORD_VALIDATORS`) and distinguish `authenticate()` from actually logging in.",
    ],
    explanationAr: [
      "يأتي Django بنظام مصادقة كامل في تطبيق `django.contrib.auth`: نموذج مستخدم (`User`) بحقول `username` و`email` و`password` و`first_name` و`last_name` وأعلام `is_active` و`is_staff` و`is_superuser`، وعلاقات بالمجموعات (`Groups`) والصلاحيات (`Permissions`)، وعروض ونماذج جاهزة لتسجيل الدخول والخروج وإعادة تعيين كلمة المرور. هذا ليس كودًا تجريبيًا؛ إنه النظام الذي تعتمد عليه لوحة الإدارة نفسها، ومُختبَر أمنيًا عبر سنوات. القاعدة الهندسية الأولى: **لا تبنِ نظام مصادقة من الصفر أبدًا** ما لم يكن لديك سبب استثنائي موثّق؛ فأخطاء المصادقة اليدوية (توقيت المقارنة، تسريب وجود الحساب، جلسات لا تُبطَل) هي الثغرات التي تُخترق بها المواقع الحقيقية، بينما يمنحك النظام المدمج سلوكًا آمنًا افتراضيًا تستطيع تخصيصه عند الحواف فقط.",
      "أهم قرار معماري في هذا الدرس يُتخذ مرة واحدة ولا يُتراجع عنه بسهولة: **هل تستخدم نموذج المستخدم المدمج أم نموذجًا مخصصًا؟** توصية وثائق Django صريحة: إن كان هناك أي احتمال أن تحتاج حقولًا إضافية على المستخدم (رقم هاتف، اسم عرض، تسجيل دخول بالبريد بدل اسم المستخدم) فأنشئ نموذجًا مخصصًا يرث `AbstractUser` من اليوم الأول، واضبط `AUTH_USER_MODEL` قبل تشغيل أول هجرة. السبب أن نموذج المستخدم تتشابك علاقاته (`ForeignKey` من كل مكان تقريبًا) مع بقية النماذج، فاستبداله بعد وجود بيانات وهجرات عملية مؤلمة وخطرة. أما إن كان المدمج يكفيك فعلًا، فاستخدمه كما هو ولا تعقّد مشروعك؛ وفي كل الأحوال، عند الإشارة إلى نموذج المستخدم في كودك استخدم `get_user_model()` أو `settings.AUTH_USER_MODEL` في العلاقات، ولا تستورد `User` مباشرة، حتى يبقى كودك صالحًا لو تغيّر النموذج.",
      "الآن إلى قلب الأمان: **كلمات المرور لا تُخزَّن، بل تُجزَّأ**. التجزئة (`Hashing`) دالة أحادية الاتجاه تحوّل كلمة المرور إلى بصمة لا يمكن عكسها عمليًا إلى الأصل؛ وعند تسجيل الدخول تُجزَّأ الكلمة المُدخلة بالطريقة نفسها وتُقارن البصمتان. لكن التجزئة السريعة وحدها لا تكفي، لأن مهاجمًا سرق قاعدة البيانات يستطيع تجربة مليارات التخمينات في الثانية على عتاد حديث. لذلك يستخدم Django افتراضيًا خوارزمية **`PBKDF2`** مع دالة `SHA256` وعدد تكرارات كبير (مئات الآلاف في إصدارات 5.x) يجعل كل محاولة تخمين مكلفة زمنيًا، مع **ملح (`Salt`)** عشوائي فريد لكل كلمة مرور يمنع هجمات الجداول المعدّة مسبقًا (`Rainbow Tables`) ويجعل كلمتي مرور متماثلتين لمستخدمين مختلفين بصمتين مختلفتين تمامًا. تُخزَّن النتيجة في حقل `password` بصيغة واصفة لذاتها: `algorithm$iterations$salt$hash`، فيعرف Django كيف يتحقق منها وكيف يرقّيها تلقائيًا عند زيادة التكرارات في إصدار أحدث.",
      "عمليًا، لا تلمس حقل `password` مباشرة أبدًا: أنشئ المستخدمين بـ`User.objects.create_user(...)` التي تجزّئ الكلمة قبل الحفظ، وغيّر كلمة المرور بـ`user.set_password(raw)` ثم `user.save()`، وتحقق بـ`user.check_password(raw)`. أما `authenticate(request, username=..., password=...)` فمهمتها التحقق فقط: تعيد كائن المستخدم إن صحّت البيانات أو `None` إن أخطأت، دون إنشاء أي جلسة؛ وتسجيل الدخول الفعلي خطوة منفصلة بدالة `login()` في الدرس التالي. وأخيرًا، جودة كلمة المرور نفسها مسؤولية **المدققّات (`Password Validators`)** في إعداد `AUTH_PASSWORD_VALIDATORS`: حد أدنى للطول، ورفض الكلمات الشائعة، ورفض التشابه مع بيانات المستخدم، ورفض الكلمات الرقمية بالكامل؛ وهي تعمل عند إنشاء كلمة المرور أو تغييرها عبر النماذج و`validate_password()`، لا عند كل تسجيل دخول.",
    ],
    explanationEn: [
      "Django ships a complete authentication system in `django.contrib.auth`: a `User` model with `username`, `email`, `password`, `first_name`, and `last_name` fields, `is_active`, `is_staff`, and `is_superuser` flags, relations to groups and permissions, and ready-made views and forms for login, logout, and password reset. This is not sample code; it is the very system the admin site relies on, security-tested over years. The first engineering rule: **never build authentication from scratch** without an exceptional, documented reason. Hand-rolled auth mistakes—timing-unsafe comparisons, leaking whether an account exists, sessions that never invalidate—are exactly the holes real sites get breached through, while the built-in system gives you secure behavior by default that you customize only at the edges.",
      "The most important architectural decision in this lesson is made once and is painful to reverse: **the built-in user model or a custom one?** Django's documentation is explicit: if there is any chance you will need extra fields on the user (a phone number, a display name, email-as-username login), create a custom model inheriting from `AbstractUser` on day one and set `AUTH_USER_MODEL` before running the first migration. The reason is that the user model is entangled by foreign keys from almost everywhere, so swapping it after data and migrations exist is a painful, risky operation. If the built-in model truly suffices, use it as is and do not complicate your project; either way, reference the user model in your code through `get_user_model()` or `settings.AUTH_USER_MODEL` in relations, never by importing `User` directly, so your code survives a model change.",
      "Now the security core: **passwords are not stored, they are hashed**. Hashing is a one-way function turning a password into a fingerprint that cannot practically be reversed; at login, the entered password is hashed the same way and the fingerprints are compared. But fast hashing alone is not enough, because an attacker who stole the database could try billions of guesses per second on modern hardware. So Django defaults to **`PBKDF2`** with `SHA256` and a large iteration count (hundreds of thousands in 5.x releases), making every guess expensive in time, plus a unique random **salt** per password that defeats precomputed rainbow tables and makes identical passwords for two users produce completely different fingerprints. The result is stored in the `password` field in a self-describing format, `algorithm$iterations$salt$hash`, so Django knows how to verify it and how to upgrade it automatically when newer releases raise the iteration count.",
      "In practice, never touch the `password` field directly: create users with `User.objects.create_user(...)`, which hashes before saving; change a password with `user.set_password(raw)` followed by `user.save()`; verify with `user.check_password(raw)`. And `authenticate(request, username=..., password=...)` only verifies: it returns the user object if the credentials are correct or `None` if not, without creating any session; actually logging in is a separate step with `login()`, covered next lesson. Finally, password quality itself is the job of **password validators** in the `AUTH_PASSWORD_VALIDATORS` setting: minimum length, rejecting common passwords, rejecting similarity to user data, and rejecting entirely numeric passwords. They run when a password is created or changed, via forms and `validate_password()`, not at every login.",
    ],
    sections: [
      {
        title: {
          ar: "نموذج المستخدم المخصص: القرار الذي يُتخذ قبل أول هجرة",
          en: "The custom user model: the decision made before the first migration",
        },
        paragraphs: {
          ar: [
            'النمط الموصى به بسيط: أنشئ تطبيقًا مثل `accounts`، وعرّف فيه نموذج `User` يرث `AbstractUser` (الذي يمنحك كل حقول وسلوك النموذج المدمج) مضيفًا حقولك الخاصة، ثم اضبط `AUTH_USER_MODEL = "accounts.User"` في الإعدادات قبل أي `migrate`. منذ تلك اللحظة يتعامل Django كله — الإدارة والمصادقة والصلاحيات — مع نموذجك أنت. إن أردت تسجيل دخول بالبريد الإلكتروني بدل اسم المستخدم، فهذا ممكن بتعديل `USERNAME_FIELD = "email"` مع مدير مخصص (`Custom Manager`)، لكنه قرار أعمق؛ لا تتخذه إلا إن كان متطلب منتج حقيقيًا، لأن كثيرًا من الحزم الخارجية تفترض وجود `username`.',
            "وفي كودك اليومي، القاعدة الذهبية: لا تستورد نموذج المستخدم مباشرة أبدًا. في النماذج والعلاقات استخدم `settings.AUTH_USER_MODEL`، وفي بقية الكود استخدم `get_user_model()`. بهذا يبقى كودك محايدًا تجاه النموذج الفعلي، ويعمل سواء كان المدمج أو مخصصًا. ولاحظ أن إنشاء أول مستخدم إداري يتم بأمر `python manage.py createsuperuser` الذي يطلب كلمة مرور ويمرّرها عبر المدققّات والتجزئة نفسها؛ لا توجد أي طريق مختصرة تزرع كلمة مرور صريحة في قاعدة البيانات.",
          ],
          en: [
            'The recommended pattern is simple: create an app such as `accounts`, define a `User` model inheriting from `AbstractUser` (which gives you all the built-in model\'s fields and behavior) plus your own fields, then set `AUTH_USER_MODEL = "accounts.User"` in settings before any `migrate`. From that moment, all of Django—admin, auth, permissions—works with your model. Email-as-username login is possible by setting `USERNAME_FIELD = "email"` with a custom manager, but that is a deeper decision; take it only if it is a real product requirement, because many third-party packages assume a `username` exists.',
            "In everyday code, the golden rule: never import the user model directly. In models and relations use `settings.AUTH_USER_MODEL`; elsewhere use `get_user_model()`. Your code then stays neutral about the actual model and works whether it is built-in or custom. Note that the first admin user is created with `python manage.py createsuperuser`, which prompts for a password and passes it through the same validators and hashing; there is no shortcut that plants a plain-text password in the database.",
          ],
        },
        code: {
          language: "python",
          snippet: `# accounts/models.py - custom user decided BEFORE the first migration
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    # AbstractUser already provides username, email, password (hashed),
    # is_active / is_staff / is_superuser, groups and permissions.
    display_name = models.CharField(max_length=80, blank=True)
    phone = models.CharField(max_length=20, blank=True)

    def __str__(self) -> str:
        return self.display_name or self.username


# config/settings.py
# AUTH_USER_MODEL = "accounts.User"   # set this BEFORE the first migrate
# INSTALLED_APPS = [..., "accounts"]


# courses/models.py - reference the user model, never import it directly
from django.conf import settings
from django.db import models


class Enrollment(models.Model):
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
        related_name="enrollments",
    )
    enrolled_at = models.DateTimeField(auto_now_add=True)


# Anywhere else in code:
#   from django.contrib.auth import get_user_model
#   User = get_user_model()`,
          explanation: {
            ar: "نموذج مخصص يرث `AbstractUser` مع إشارة محايدة إليه عبر `settings.AUTH_USER_MODEL`؛ القرار يُتخذ قبل أول هجرة لا بعدها.",
            en: "A custom model inheriting `AbstractUser` with neutral references via `settings.AUTH_USER_MODEL`; the decision is made before the first migration, not after.",
          },
          expectedOutput: `$ python manage.py makemigrations accounts
Migrations for 'accounts':
  accounts/migrations/0001_initial.py
    + Create model User
$ python manage.py migrate
  Applying accounts.0001_initial... OK
$ python manage.py createsuperuser
Username: sara
Email address: sara@sanad.example
Password: ********
Superuser created successfully.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تبديل نموذج المستخدم بعد وجود بيانات عملية جراحية",
            en: "Warning: swapping the user model after data exists is surgery",
          },
          body: {
            ar: "وثائق Django تحذّر صراحة: تغيير `AUTH_USER_MODEL` بعد إنشاء جداول وبيانات يتطلب إصلاح علاقات وهجرات يدويًا وقد يفقد بيانات. إن ترددت، فاختر النموذج المخصص من البداية حتى لو كان فارغًا اليوم؛ كلفته الآن صفر وكلفته لاحقًا عالية.",
            en: "Django's docs warn explicitly: changing `AUTH_USER_MODEL` after tables and data exist requires manually fixing relations and migrations and can lose data. If in doubt, choose the custom model from the start even if it is empty today; it costs nothing now and a lot later.",
          },
        },
      },
      {
        title: {
          ar: "تشريح التجزئة: `PBKDF2` والملح والتكرارات",
          en: "Anatomy of a hash: PBKDF2, salt, and iterations",
        },
        paragraphs: {
          ar: [
            'حين تنفّذ `user.set_password("...")` لا يحفظ Django كلمتك؛ بل يولّد ملحًا عشوائيًا، ويمرّر كلمة المرور مع الملح عبر `PBKDF2-SHA256` مئات آلاف المرات، ويخزّن سلسلة واحدة تصف كل شيء: الخوارزمية وعدد التكرارات والملح والبصمة الناتجة، مفصولة بعلامة `$`. عند تسجيل الدخول يقرأ `check_password` هذه السلسلة، ويعيد الحساب بالملح والتكرارات نفسيهما على الكلمة المُدخلة، ويقارن النتيجتين بمقارنة ثابتة الزمن (`Constant-Time Comparison`) لا تسرّب عبر التوقيت كم حرفًا تطابق. وإن وجد أن التكرارات المخزّنة أقل من المعيار الحالي (لأنك رقّيت Django)، أعاد تجزئة كلمة المرور بالمعيار الجديد تلقائيًا عند أول دخول ناجح؛ ترقية أمنية صامتة بلا أي تدخل منك.',
            "لماذا البطء ميزة؟ لأن كلفة التحقق الواحد المشروع (أجزاء من الثانية) لا يشعر بها مستخدم يسجّل دخوله مرة، بينما يدفعها المهاجم مليارات المرات عند كسر قاعدة مسروقة، فتتحول هجمات القواميس من ثوانٍ إلى سنوات. ولهذا أيضًا لا تستخدم أبدًا تجزئة سريعة عامة مثل `SHA256` وحدها لكلمات المرور، ولا تشفيرًا قابلًا للعكس (`Encryption`) لأن مفتاحه إن سُرق كشف كل شيء، ولا اختراعًا خاصًا بك. Django يدعم أيضًا خوارزميات أقوى مثل `Argon2` و`bcrypt` عبر إعداد `PASSWORD_HASHERS` إن ثبّتّ مكتباتها، ويبقى `PBKDF2` الافتراضي الآمن بلا تبعيات إضافية.",
          ],
          en: [
            'When you call `user.set_password("...")`, Django does not save your word; it generates a random salt, runs the password with the salt through `PBKDF2-SHA256` hundreds of thousands of times, and stores one self-describing string: algorithm, iteration count, salt, and resulting fingerprint, separated by `$`. At login, `check_password` reads that string, recomputes with the same salt and iterations on the entered password, and compares the results with a constant-time comparison that leaks nothing through timing about how many characters matched. If the stored iteration count is below the current standard (because you upgraded Django), it re-hashes the password at the new standard automatically on the next successful login—a silent security upgrade with no action from you.',
            "Why is slowness a feature? Because the cost of one legitimate verification (a fraction of a second) is imperceptible to a user logging in once, while an attacker pays it billions of times when cracking a stolen database, turning dictionary attacks from seconds into years. That is also why you must never use a fast general-purpose hash like bare `SHA256` for passwords, nor reversible encryption (whose stolen key reveals everything), nor a scheme of your own invention. Django also supports stronger algorithms such as `Argon2` and `bcrypt` via the `PASSWORD_HASHERS` setting if you install their libraries, while `PBKDF2` remains the safe default with no extra dependencies.",
          ],
        },
        code: {
          language: "python",
          snippet: `# In: python manage.py shell
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password, check_password

User = get_user_model()

# create_user hashes the password before saving - never assign it raw.
user = User.objects.create_user(
    username="layla", email="layla@sanad.example",
    password="correct horse battery staple",
)
print(user.password)
# pbkdf2_sha256$1000000$<random-salt>$<base64-hash>   (Django 5.2 default)

print(user.check_password("correct horse battery staple"))  # True
print(user.check_password("wrong guess"))                    # False

# Changing a password: set_password + save. The old hash is replaced.
user.set_password("a brand new passphrase 42!")
user.save()
print(user.check_password("correct horse battery staple"))  # False now

# make_password / check_password work standalone too (e.g. in tests):
encoded = make_password("s3cret-value")
print(encoded.split("$")[0])              # pbkdf2_sha256
print(check_password("s3cret-value", encoded))  # True

# Same password, different user -> different salt -> different stored hash:
other = make_password("s3cret-value")
print(encoded == other)                   # False (unique salt each time)`,
          explanation: {
            ar: "إنشاء وتغيير وتحقق دون لمس النص الصريح؛ لاحظ صيغة التخزين الواصفة لذاتها واختلاف البصمة لاختلاف الملح رغم تطابق الكلمة.",
            en: "Create, change, and verify without touching plain text; note the self-describing storage format and how the same password yields different hashes thanks to unique salts.",
          },
          expectedOutput: `pbkdf2_sha256$1000000$xK9...salt...$aGVsbG8...hash...
True
False
False
pbkdf2_sha256
True
False`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: لا تسجّل كلمات المرور ولا تعرضها أبدًا",
            en: "Security rule: never log or display passwords",
          },
          body: {
            ar: "لا تضع كلمة المرور الصريحة في سجلات (`Logs`) ولا رسائل خطأ ولا ردود `API`، ولا ترسلها بالبريد. حتى بصمة التجزئة لا حاجة لعرضها للمستخدم. وإن احتجت إعادة تعيين، فالطريق الوحيد هو رابط رمز مؤقت كما في الدرس التالي، لا «إرسال كلمة المرور الحالية» لأنها غير قابلة للاسترجاع أصلًا بفضل التجزئة.",
            en: "Never put a plain password in logs, error messages, or API responses, and never email it. Even the hash fingerprint needs no display to the user. If a reset is needed, the only path is a temporary-token link as in the next lesson—not 'sending the current password', which is unrecoverable by design thanks to hashing.",
          },
        },
      },
      {
        title: {
          ar: "التحقق من الهوية والمدققّات: `authenticate()` وسياسة كلمة المرور",
          en: "Verifying identity and validators: `authenticate()` and password policy",
        },
        paragraphs: {
          ar: [
            "دالة `authenticate()` هي بوابة التحقق: تمرّر لها اسم المستخدم وكلمة المرور فتمرّ عبر سلسلة **خلفيات مصادقة (`Authentication Backends`)** في إعداد `AUTHENTICATION_BACKENDS` (الافتراضية `ModelBackend` التي تتحقق من قاعدة البيانات)، وتعيد كائن المستخدم عند النجاح أو `None` عند الفشل، وترفض أيضًا المستخدمين غير المفعّلين (`is_active=False`). النقطة التي يخطئ فيها كثيرون: `authenticate()` لا تسجّل الدخول؛ لا جلسة تُنشأ ولا كوكي يُكتب. هي تجيب عن سؤال «هل هذه البيانات صحيحة؟» فقط، وخطوة `login(request, user)` المنفصلة هي التي تربط المستخدم بالجلسة. هذا الفصل مقصود: يتيح لك التحقق في سياقات لا جلسة فيها، ويجعل تدفق تسجيل الدخول صريحًا في كودك.",
            "أما سياسة جودة كلمة المرور فتُضبط في `AUTH_PASSWORD_VALIDATORS` بقائمة مدققّات تعمل عند الإنشاء والتغيير: `MinimumLengthValidator` (الافتراضي 8 أحرف على الأقل)، و`CommonPasswordValidator` (يرفض آلاف الكلمات الشائعة مثل `password123`)، و`UserAttributeSimilarityValidator` (يرفض التشابه مع اسم المستخدم والبريد)، و`NumericPasswordValidator` (يرفض الكلمات الرقمية بالكامل). النماذج الجاهزة مثل `UserCreationForm` تطبّقها تلقائيًا، وفي كودك الخاص استدعِ `validate_password(password, user)` قبل الحفظ. وازن السياسة: صرامة مفرطة تدفع المستخدمين لكتابة كلماتهم على ورق لاصق؛ الطول والعبارة الطويلة (`Passphrase`) أهم من رموز معقدة قصيرة.",
          ],
          en: [
            "`authenticate()` is the verification gate: pass it a username and password and it runs through the chain of **authentication backends** in the `AUTHENTICATION_BACKENDS` setting (the default `ModelBackend` checks the database), returning the user object on success or `None` on failure, and also rejecting inactive users (`is_active=False`). The point many get wrong: `authenticate()` does not log anyone in; no session is created and no cookie is written. It only answers 'are these credentials correct?', while the separate `login(request, user)` step binds the user to the session. This separation is deliberate: it lets you verify in contexts with no session, and makes the login flow explicit in your code.",
            "Password quality policy is configured in `AUTH_PASSWORD_VALIDATORS` as a list of validators that run at creation and change time: `MinimumLengthValidator` (8 characters by default), `CommonPasswordValidator` (rejects thousands of common passwords like `password123`), `UserAttributeSimilarityValidator` (rejects similarity to username and email), and `NumericPasswordValidator` (rejects entirely numeric passwords). Ready-made forms such as `UserCreationForm` apply them automatically; in your own code call `validate_password(password, user)` before saving. Balance the policy: excessive strictness pushes users to write passwords on sticky notes; length and passphrases matter more than short complex symbols.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/settings.py - password policy (Django's secure defaults)
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
     "OPTIONS": {"min_length": 10}},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

# accounts/services.py - verify credentials, then (next lesson) log in
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError


def verify_credentials(request, username: str, password: str):
    """Return the user if credentials are correct, else None.
    NOTE: this does NOT log the user in - no session is created here."""
    user = authenticate(request, username=username, password=password)
    return user  # None on wrong password OR inactive account


def check_new_password(raw: str, user) -> list[str]:
    """Return validator error messages, empty list means acceptable."""
    try:
        validate_password(raw, user=user)
    except ValidationError as exc:
        return list(exc.messages)
    return []


# >>> check_new_password("12345678", user)
# ['This password is too common.', 'This password is entirely numeric.']
# >>> check_new_password("correct horse battery staple", user)
# []`,
          explanation: {
            ar: "سياسة كلمة مرور صريحة في الإعدادات، وتحقق من الهوية منفصل تمامًا عن تسجيل الدخول؛ الخلط بينهما مصدر أخطاء شائع.",
            en: "An explicit password policy in settings, and identity verification fully separate from logging in; confusing the two is a common source of bugs.",
          },
          expectedOutput: `>>> user = verify_credentials(request, "layla", "wrong")
>>> user is None
True
>>> user = verify_credentials(request, "layla", "a brand new passphrase 42!")
>>> user.username
'layla'
>>> request.user.is_authenticated   # still False: authenticate != login
False`,
        },
        table: {
          title: {
            ar: "قرارات المصادقة الأساسية: الخيارات ومتى تختار كلًا منها",
            en: "Core authentication decisions: the options and when to choose each",
          },
          headers: {
            ar: ["القرار", "الخيار الافتراضي الآمن", "متى تخرج عنه"],
            en: ["Decision", "Safe default", "When to deviate"],
          },
          rows: [
            {
              cellsAr: [
                "نموذج المستخدم",
                "مخصص يرث `AbstractUser` من اليوم الأول ولو فارغًا",
                "المدمج فقط إن كنت متأكدًا أنك لن تحتاج حقولًا إضافية أبدًا",
              ],
              cellsEn: [
                "User model",
                "Custom model inheriting `AbstractUser` from day one, even if empty",
                "Built-in only if certain you will never need extra fields",
              ],
            },
            {
              cellsAr: [
                "خوارزمية التجزئة",
                "`PBKDF2-SHA256` الافتراضية بلا تبعيات",
                "`Argon2` عبر `PASSWORD_HASHERS` إن قبلت تبعية إضافية لأمان أقوى",
              ],
              cellsEn: [
                "Hashing algorithm",
                "Default `PBKDF2-SHA256` with no dependencies",
                "`Argon2` via `PASSWORD_HASHERS` if you accept an extra dependency for stronger security",
              ],
            },
            {
              cellsAr: [
                "هوية تسجيل الدخول",
                "`username` كما هو افتراضيًا",
                "البريد عبر `USERNAME_FIELD` فقط إن كان متطلب منتج صريحًا",
              ],
              cellsEn: [
                "Login identity",
                "`username` as the default",
                "Email via `USERNAME_FIELD` only if it is an explicit product requirement",
              ],
            },
            {
              cellsAr: [
                "سياسة كلمة المرور",
                "المدققّات الأربعة الافتراضية مع طول أدنى 10",
                "تشديد إضافي للأنظمة الحساسة، دون إفراط يدفع لتدوين الكلمات",
              ],
              cellsEn: [
                "Password policy",
                "The four default validators with minimum length 10",
                "Extra strictness for sensitive systems, without excess that drives password write-downs",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رسالة فشل واحدة لا تسرّب وجود الحساب",
            en: "Tip: one failure message that never leaks account existence",
          },
          body: {
            ar: "عند فشل `authenticate()` اعرض رسالة عامة مثل «بيانات الدخول غير صحيحة» سواء كان اسم المستخدم غير موجود أو كلمة المرور خاطئة؛ التمييز بين الحالتين يتيح للمهاجم تعداد الحسابات الموجودة (`User Enumeration`) تمهيدًا لهجمات مركزة.",
            en: "When `authenticate()` fails, show a generic message like 'Invalid credentials' whether the username does not exist or the password is wrong; distinguishing the cases lets an attacker enumerate existing accounts ahead of targeted attacks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تعيين كلمة المرور مباشرة على الحقل",
          en: "Assigning the password directly to the field",
        },
        body: {
          ar: 'كتابة `user.password = "secret"` ثم الحفظ تخزّن النص الصريح كما هو، ولن يستطيع المستخدم تسجيل الدخول أصلًا لأن `check_password` تتوقع صيغة مجزّأة. الطريق الوحيد: `create_user` أو `set_password` ثم `save`.',
          en: 'Writing `user.password = "secret"` and saving stores the plain text as is, and the user cannot even log in because `check_password` expects a hashed format. The only paths: `create_user`, or `set_password` then `save`.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استيراد نموذج المستخدم مباشرة في كل مكان",
          en: "Importing the user model directly everywhere",
        },
        body: {
          ar: "استيراد `from django.contrib.auth.models import User` يربط كودك بالنموذج المدمج؛ فإن اعتمدت نموذجًا مخصصًا لاحقًا انكسرت العلاقات والاستعلامات بصمت أو بصخب. استخدم `get_user_model()` و`settings.AUTH_USER_MODEL` دائمًا.",
          en: "Importing `from django.contrib.auth.models import User` binds your code to the built-in model; if you later adopt a custom model, relations and queries break silently or loudly. Always use `get_user_model()` and `settings.AUTH_USER_MODEL`.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الظن أن `authenticate()` تسجّل الدخول",
          en: "Assuming `authenticate()` logs the user in",
        },
        body: {
          ar: "`authenticate()` تتحقق فقط وتعيد المستخدم أو `None`؛ دون استدعاء `login(request, user)` لا جلسة ولا كوكي وسيبقى `request.user` مجهولًا في الطلب التالي. الفصل مقصود فاحترمه في تدفقك.",
          en: "`authenticate()` only verifies and returns the user or `None`; without calling `login(request, user)` there is no session and no cookie, and `request.user` stays anonymous on the next request. The separation is deliberate—respect it in your flow.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نموذج مستخدم مخصص من الصفر",
          en: "A custom user model from scratch",
        },
        prompt: {
          ar: "في مشروع جديد، أنشئ تطبيق `accounts` بنموذج مستخدم يرث `AbstractUser` ويضيف حقل `display_name`، واضبط `AUTH_USER_MODEL` قبل أول هجرة، ثم أنشئ مستخدمًا عاديًا ومشرفًا وتحقق من عمل الإدارة بهما.",
          en: "In a fresh project, create an `accounts` app with a user model inheriting `AbstractUser` plus a `display_name` field, set `AUTH_USER_MODEL` before the first migration, then create a regular user and a superuser and verify the admin works with them.",
        },
        requirements: {
          ar: [
            '`AUTH_USER_MODEL = "accounts.User"` مضبوط قبل أي `migrate`.',
            "مستخدم عادي منشأ بـ`create_user` وكلمة مروره مخزّنة بصيغة `pbkdf2_sha256$...`.",
            "مشرف منشأ بـ`createsuperuser` ويدخل لوحة الإدارة بنجاح.",
          ],
          en: [
            '`AUTH_USER_MODEL = "accounts.User"` set before any `migrate`.',
            "A regular user created with `create_user` whose password is stored as `pbkdf2_sha256$...`.",
            "A superuser created with `createsuperuser` who can enter the admin.",
          ],
        },
        hint: {
          ar: "سجّل تطبيق `accounts` في `INSTALLED_APPS` قبل ضبط `AUTH_USER_MODEL`، وإن سبقك `migrate` فابدأ قاعدة بيانات جديدة بدل محاولة إصلاح التاريخ.",
          en: "Register the `accounts` app in `INSTALLED_APPS` before setting `AUTH_USER_MODEL`; if `migrate` already ran, start with a fresh database instead of trying to repair history.",
        },
        solution: {
          language: "python",
          code: `# accounts/models.py
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    display_name = models.CharField(max_length=80, blank=True)


# config/settings.py
# INSTALLED_APPS = [..., "accounts"]
# AUTH_USER_MODEL = "accounts.User"

# Terminal sequence (order matters):
#   python manage.py makemigrations accounts
#   python manage.py migrate
#   python manage.py createsuperuser
#   python manage.py shell
# >>> from django.contrib.auth import get_user_model
# >>> u = get_user_model().objects.create_user(
# ...     username="omar", password="correct horse battery staple")
# >>> u.password.split("$")[0]
# 'pbkdf2_sha256'
# >>> u.check_password("correct horse battery staple")
# True`,
          explanation: {
            ar: "الترتيب هو الدرس: التطبيق والنموذج والإعداد قبل أول هجرة، وبعدها يعمل كل شيء — الإدارة والمصادقة — على نموذجك.",
            en: "Order is the lesson: app, model, and setting before the first migration; afterwards everything—admin and auth—runs on your model.",
          },
        },
      },
      {
        title: {
          ar: "خدمة تحقق آمنة مع سياسة كلمة مرور",
          en: "A safe verification service with a password policy",
        },
        prompt: {
          ar: "اكتب دالتين: واحدة تتحقق من بيانات الدخول وتعيد المستخدم أو `None` دون تسريب سبب الفشل، وأخرى تتحقق من قبول كلمة مرور جديدة وفق المدققّات المضبوطة وتعيد قائمة الأخطاء. اختبرهما بكلمة شائعة وكلمة قوية وبيانات خاطئة.",
          en: "Write two functions: one verifying login credentials and returning the user or `None` without leaking the failure reason, and one checking a new password against the configured validators and returning the error list. Test them with a common password, a strong one, and wrong credentials.",
        },
        requirements: {
          ar: [
            "استخدام `authenticate()` لا مقارنة يدوية مع الحقول.",
            "استخدام `validate_password()` مع تمرير المستخدم لفحص التشابه.",
            "رسالة فشل عامة واحدة في واجهة الاستخدام مهما كان السبب.",
          ],
          en: [
            "Use `authenticate()`, not manual field comparison.",
            "Use `validate_password()` passing the user for similarity checks.",
            "One generic failure message in the UI whatever the reason.",
          ],
        },
        hint: {
          ar: "`validate_password` ترفع `ValidationError` تحمل قائمة `messages`؛ التقطها وأعدها بدل ترك الاستثناء يصعد إلى العرض.",
          en: "`validate_password` raises `ValidationError` carrying a `messages` list; catch it and return it instead of letting the exception bubble to the view.",
        },
        solution: {
          language: "python",
          code: `# accounts/services.py
from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError

GENERIC_FAILURE = "Invalid credentials."  # same message for every failure


def verify(request, username: str, password: str):
    """User on success, None on any failure (wrong password,
    unknown username, or inactive account - caller cannot tell)."""
    return authenticate(request, username=username, password=password)


def password_errors(raw: str, user) -> list[str]:
    try:
        validate_password(raw, user=user)
    except ValidationError as exc:
        return list(exc.messages)
    return []


# >>> password_errors("password123", user)
# ['This password is too common.']
# >>> password_errors("correct horse battery staple", user)
# []
# >>> verify(request, "layla", "wrong") is None
# True`,
          explanation: {
            ar: "تحقق عبر القنوات الرسمية فقط، وفشل موحّد لا يسرّب وجود الحساب، وسياسة مطبّقة قبل أي حفظ.",
            en: "Verification through official channels only, a uniform failure that leaks no account existence, and policy applied before any save.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا تبنِ مصادقة من الصفر: نظام `django.contrib.auth` مُختبَر أمنيًا ويغطي المستخدمين والجلسات والصلاحيات والإدارة.",
      "قرار نموذج المستخدم المخصص يُتخذ قبل أول هجرة عبر `AbstractUser` و`AUTH_USER_MODEL`، ويُشار إليه بـ`get_user_model()` دائمًا.",
      "كلمات المرور تُجزَّأ بـ`PBKDF2` وملح فريد وتكرارات كثيرة؛ البطء مقصود ليجعل كسر قاعدة مسروقة مكلفًا.",
      "لا تلمس حقل `password` مباشرة: `create_user` و`set_password` و`check_password` هي الواجهة الوحيدة.",
      "`authenticate()` تتحقق فقط ولا تسجّل الدخول، والمدققّات في `AUTH_PASSWORD_VALIDATORS` تحرس جودة كلمة المرور عند إنشائها.",
    ],
    takeawaysEn: [
      "Never build auth from scratch: `django.contrib.auth` is security-tested and covers users, sessions, permissions, and admin.",
      "The custom user model decision happens before the first migration via `AbstractUser` and `AUTH_USER_MODEL`, referenced always through `get_user_model()`.",
      "Passwords are hashed with PBKDF2, a unique salt, and many iterations; the slowness is deliberate, making a stolen database expensive to crack.",
      "Never touch the `password` field directly: `create_user`, `set_password`, and `check_password` are the only interface.",
      "`authenticate()` only verifies and does not log in, while validators in `AUTH_PASSWORD_VALIDATORS` guard password quality at creation.",
    ],
    glossary: [
      {
        term: "Authentication",
        definition: {
          ar: "التحقق من هوية المستخدم: إثبات أنه من يدّعي، عادة باسم مستخدم وكلمة مرور.",
          en: "Verifying a user's identity—proving they are who they claim, usually with username and password.",
        },
      },
      {
        term: "Password Hashing",
        definition: {
          ar: "تحويل كلمة المرور بدالة أحادية الاتجاه بطيئة عمدًا إلى بصمة تُخزَّن بدل الكلمة نفسها.",
          en: "Transforming a password with a deliberately slow one-way function into a fingerprint stored instead of the password itself.",
        },
      },
      {
        term: "Salt",
        definition: {
          ar: "قيمة عشوائية فريدة لكل كلمة مرور تُخلط معها قبل التجزئة لمنع الجداول المعدّة مسبقًا.",
          en: "A unique random value per password mixed in before hashing to defeat precomputed tables.",
        },
      },
      {
        term: "AUTH_USER_MODEL",
        definition: {
          ar: "إعداد يخبر Django أي نموذج هو نموذج المستخدم في المشروع، ويُضبط قبل أول هجرة.",
          en: "The setting telling Django which model is the project's user model, set before the first migration.",
        },
      },
      {
        term: "Password Validators",
        definition: {
          ar: "مدققّات سياسة كلمة المرور: الطول والشيوع والتشابه والرقمية، تعمل عند الإنشاء والتغيير.",
          en: "Password policy validators—length, commonness, similarity, numeric-only—running at creation and change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# password-hashing-demo.py - how Django-style hashing works
# (pure-Python simulation using hashlib.pbkdf2_hmac, the same primitive
# Django's PBKDF2 hasher uses; no Django install needed to run this)
import base64
import hashlib
import hmac
import os

ITERATIONS = 600_000  # Django 5.x uses hundreds of thousands; slow on purpose


def make_password(raw: str) -> str:
    salt = base64.b64encode(os.urandom(12)).decode()
    digest = hashlib.pbkdf2_hmac(
        "sha256", raw.encode(), salt.encode(), ITERATIONS)
    encoded = base64.b64encode(digest).decode()
    return f"pbkdf2_sha256\${ITERATIONS}\${salt}\${encoded}"


def check_password(raw: str, stored: str) -> bool:
    algorithm, iterations, salt, encoded = stored.split("$")
    assert algorithm == "pbkdf2_sha256"
    digest = hashlib.pbkdf2_hmac(
        "sha256", raw.encode(), salt.encode(), int(iterations))
    candidate = base64.b64encode(digest).decode()
    return hmac.compare_digest(candidate, encoded)  # constant-time


stored = make_password("correct horse battery staple")
print("stored format:", stored.split("$")[0], "iterations:",
      stored.split("$")[1])
print("correct password accepted:",
      check_password("correct horse battery staple", stored))
print("wrong password accepted:  ",
      check_password("Tr0ub4dor&3", stored))
print("same password, new salt differs:",
      make_password("correct horse battery staple") != stored)

# Output:
# stored format: pbkdf2_sha256 iterations: 600000
# correct password accepted: True
# wrong password accepted:   False
# same password, new salt differs: True`,
    quiz: [
      {
        questionAr:
          "مشروع جديد سيحتاج بعد أشهر حقل رقم هاتف على المستخدم وتسجيل دخول بالبريد. ما القرار الصحيح اليوم قبل أي هجرة؟",
        questionEn:
          "A new project will need a phone field on the user and email login in a few months. What is the right decision today, before any migration?",
        optionsAr: [
          "استخدام النموذج المدمج الآن وتبديله لاحقًا عند الحاجة، فالتبديل عملية بسيطة",
          "إنشاء نموذج مخصص يرث `AbstractUser` وضبط `AUTH_USER_MODEL` من البداية، لأن التبديل بعد وجود بيانات وهجرات مؤلم وخطِر",
          "تخزين رقم الهاتف في جدول منفصل وربطه باسم المستخدم نصيًا",
          "تأجيل القرار حتى يكتمل المشروع ثم إعادة بناء قاعدة البيانات",
        ],
        optionsEn: [
          "Use the built-in model now and swap later when needed; swapping is simple",
          "Create a custom model inheriting `AbstractUser` and set `AUTH_USER_MODEL` from the start, because swapping after data and migrations exist is painful and risky",
          "Store the phone in a separate table linked by username as text",
          "Postpone the decision until the project is complete, then rebuild the database",
        ],
        answer: 1,
        explanationAr:
          "وثائق Django توصي بالنموذج المخصص من اليوم الأول عند أي احتمال لحقول إضافية؛ التبديل اللاحق ليس بسيطًا لتشابك العلاقات، والربط النصي هش، وإعادة البناء إهدار.",
        explanationEn:
          "Django's docs recommend a custom model from day one if extra fields are at all likely; later swapping is not simple due to entangled relations, text linking is fragile, and rebuilding is waste.",
      },
      {
        questionAr:
          "سُرقت قاعدة بيانات موقع يخزّن كلمات المرور مجزّأة بـ`PBKDF2` وملح فريد وتكرارات كثيرة. لماذا يصعب على المهاجم استرجاع الكلمات رغم امتلاكه البصمات؟",
        questionEn:
          "A site's database was stolen; passwords are hashed with PBKDF2, unique salts, and many iterations. Why is recovering the passwords hard for the attacker despite holding the fingerprints?",
        optionsAr: [
          "لأن التجزئة مشفّرة بمفتاح `SECRET_KEY` ولا تُفك بدونه",
          "لأن البصمات تُحذف تلقائيًا عند سرقة قاعدة البيانات",
          "لأن التجزئة أحادية الاتجاه فلا عكس لها، وكل تخمين يكلّف حساب `PBKDF2` كاملًا بتكراراته، والملح الفريد يبطل الجداول المعدّة مسبقًا ويمنع كسر كلمات كثيرة دفعة واحدة",
          "لأن كلمات المرور أطول من أن تُخمَّن دائمًا",
        ],
        optionsEn: [
          "Because the hashes are encrypted with `SECRET_KEY` and cannot be decrypted without it",
          "Because fingerprints delete themselves when a database is stolen",
          "Because hashing is one-way with no inverse, every guess costs a full PBKDF2 computation with all its iterations, and unique salts invalidate precomputed tables and prevent cracking many passwords at once",
          "Because passwords are always too long to guess",
        ],
        answer: 2,
        explanationAr:
          "لا تشفير قابل للعكس هنا ولا حذف سحري؛ الحماية من أحادية الاتجاه وكلفة كل تخمين وفردية الملح، مع بقاء الكلمات الضعيفة الشائعة عرضة للتخمين المبكر رغم ذلك.",
        explanationEn:
          "There is no reversible encryption or magic deletion; protection comes from one-wayness, per-guess cost, and unique salts—though weak common passwords remain guessable early despite all that.",
      },
      {
        questionAr:
          'مطوّر كتب `user.password = "new-secret"` ثم `user.save()` فلم يستطع المستخدم تسجيل الدخول بعدها. ما التشخيص والإصلاح؟',
        questionEn:
          'A developer wrote `user.password = "new-secret"` then `user.save()`, and the user could no longer log in. What is the diagnosis and fix?',
        optionsAr: [
          'التعيين المباشر خزّن النص الصريح بدل بصمة مجزّأة ففشل `check_password` في تفسيره؛ الإصلاح `user.set_password("new-secret")` ثم الحفظ',
          "المشكلة في جلسة المستخدم ويكفي مسح الكوكيز",
          "يجب إعادة تشغيل الخادم بعد كل تغيير كلمة مرور",
          "كلمة المرور قصيرة فرفضها المدققّ عند تسجيل الدخول",
        ],
        optionsEn: [
          'Direct assignment stored plain text instead of a hash fingerprint, so `check_password` cannot interpret it; the fix is `user.set_password("new-secret")` then save',
          "The problem is the user's session; clearing cookies suffices",
          "The server must restart after every password change",
          "The password is short, so the validator rejected it at login",
        ],
        answer: 0,
        explanationAr:
          "الحقل يتوقع صيغة `algorithm$iterations$salt$hash`؛ المدققّات تعمل عند الإنشاء لا الدخول، والجلسة وإعادة التشغيل لا علاقة لهما بصيغة التخزين الفاسدة.",
        explanationEn:
          "The field expects the `algorithm$iterations$salt$hash` format; validators run at creation not login, and sessions or restarts have nothing to do with the corrupted storage format.",
      },
      {
        questionAr:
          "عرض تسجيل دخول يستدعي `authenticate()` بنجاح ويعيد توجيه المستخدم لصفحته، لكن الصفحة تعامله كمجهول. ما الخطوة الناقصة؟",
        questionEn:
          "A login view calls `authenticate()` successfully and redirects the user to their page, but the page treats them as anonymous. What step is missing?",
        optionsAr: [
          "استدعاء `authenticate()` مرة ثانية في الصفحة الهدف",
          "حفظ كلمة المرور في الجلسة يدويًا",
          "تفعيل `is_staff` للمستخدم",
          "استدعاء `login(request, user)` لربط المستخدم بالجلسة؛ فـ`authenticate()` تتحقق فقط ولا تنشئ أي جلسة",
        ],
        optionsEn: [
          "Calling `authenticate()` again on the target page",
          "Saving the password into the session manually",
          "Enabling `is_staff` for the user",
          "Calling `login(request, user)` to bind the user to the session; `authenticate()` only verifies and creates no session",
        ],
        answer: 3,
        explanationAr:
          "التحقق وتسجيل الدخول خطوتان منفصلتان عمدًا؛ حفظ كلمة المرور في الجلسة خطأ أمني، و`is_staff` تخص دخول الإدارة لا المصادقة العامة.",
        explanationEn:
          "Verification and logging in are deliberately separate steps; storing the password in the session is a security error, and `is_staff` concerns admin access, not general authentication.",
      },
    ],
  },
  {
    slug: "django-sessions-login-registration-flows",
    titleAr:
      "الجلسات وتدفقات تسجيل الدخول والخروج والتسجيل وإعادة تعيين كلمة المرور",
    titleEn:
      "Sessions and the login, logout, registration, and password-reset flows",
    summaryAr:
      'كيف يتذكّر Django مستخدمًا عبر طلبات `HTTP` عديمة الحالة (`Stateless`): الجلسات (`Sessions`) وكوكي `sessionid` وتدوير مفتاح الجلسة عند تسجيل الدخول، دالتا `login()` و`logout()`، العروض والنماذج الجاهزة في `django.contrib.auth` وربطها بـ`path("accounts/", include("django.contrib.auth.urls"))`، بناء تدفق تسجيل (`Registration`) بـ`UserCreationForm`، إعادة تعيين كلمة المرور برموز موقّعة مؤقتة (`Password Reset Tokens`)، وحماية العروض بـ`login_required` وإعدادات الكوكيز الآمنة.',
    summaryEn:
      'How Django remembers a user across stateless HTTP requests: sessions, the `sessionid` cookie, and session-key rotation at login; the `login()` and `logout()` functions; the ready-made views and forms in `django.contrib.auth` wired via `path("accounts/", include("django.contrib.auth.urls"))`; building a registration flow with `UserCreationForm`; password reset with temporary signed tokens; and protecting views with `login_required` plus secure cookie settings.',
    duration: "125 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/auth/default/",
    prerequisitesAr: [
      "درس المصادقة السابق: نموذج المستخدم والتجزئة و`authenticate()` التي تتحقق دون تسجيل دخول.",
      "فهم الكوكيز (`Cookies`) من دروس الويب: المتصفح يرسلها مع كل طلب إلى النطاق نفسه.",
      "النماذج والتحقق من الوحدة الأولى: `Form` و`is_valid()` وإعادة العرض مع الأخطاء.",
    ],
    prerequisitesEn: [
      "The previous auth lesson: the user model, hashing, and `authenticate()` verifying without logging in.",
      "Understanding cookies from web lessons: the browser sends them with every request to the same domain.",
      "Forms and validation from Unit 1: `Form`, `is_valid()`, and re-rendering with errors.",
    ],
    objectivesAr: [
      "شرح كيف تعمل الجلسات: بيانات على الخادم ومفتاح عشوائي في كوكي، ولماذا لا تُخزَّن بيانات حساسة في الكوكي نفسه.",
      "استخدام `login()` و`logout()` وفهم تدوير مفتاح الجلسة (`Session Key Rotation`) ضد هجوم تثبيت الجلسة.",
      "ربط عروض المصادقة الجاهزة وتخصيص قوالبها وإعدادات التوجيه `LOGIN_URL` و`LOGIN_REDIRECT_URL`.",
      "بناء تدفق تسجيل كامل بـ`UserCreationForm` مع تسجيل دخول فوري أو تأكيد بالبريد بحسب المنتج.",
      "تفسير إعادة تعيين كلمة المرور بالرموز الموقّعة المؤقتة وحماية العروض بـ`login_required` و`LoginRequiredMixin`.",
    ],
    objectivesEn: [
      "Explain how sessions work: data on the server, a random key in a cookie, and why sensitive data never lives in the cookie itself.",
      "Use `login()` and `logout()` and understand session-key rotation against session-fixation attacks.",
      "Wire the ready-made auth views, customize their templates, and configure `LOGIN_URL` and `LOGIN_REDIRECT_URL`.",
      "Build a complete registration flow with `UserCreationForm`, with immediate login or email confirmation per product needs.",
      "Explain password reset via temporary signed tokens and protect views with `login_required` and `LoginRequiredMixin`.",
    ],
    explanationAr: [
      "بروتوكول `HTTP` عديم الحالة (`Stateless`): كل طلب يصل إلى الخادم كأنه الأول، فلا ذاكرة طبيعية تربط طلب تسجيل الدخول بالطلب الذي يليه. الحل القياسي هو **الجلسة (`Session`)**: عند تسجيل الدخول ينشئ Django سجل جلسة على الخادم (افتراضيًا في قاعدة البيانات عبر تطبيق `django.contrib.sessions`) يحمل بيانات صغيرة مثل معرّف المستخدم، ويعطي المتصفح كوكي `sessionid` يحمل مفتاحًا عشوائيًا طويلًا فقط. في كل طلب لاحق يرسل المتصفح الكوكي، فيقرأ `SessionMiddleware` المفتاح ويسترجع بيانات الجلسة، ثم يقرأ `AuthenticationMiddleware` معرّف المستخدم منها ويضع كائن المستخدم في `request.user`؛ فإن لم توجد جلسة صالحة كان `request.user` كائن `AnonymousUser` يجيب `is_authenticated` بـ`False`. لاحظ التصميم الآمن: الكوكي لا يحمل بيانات بل مفتاحًا لا معنى له، فلا يستطيع المستخدم تزوير «أنا المدير» بتعديل الكوكي، وإبطال الجلسة على الخادم يقطع الوصول فورًا.",
      "دالتا `login(request, user)` و`logout(request)` هما واجهة هذا النظام. تستدعي `login()` بعد نجاح `authenticate()` فتربط المستخدم بالجلسة وتدوّر مفتاح الجلسة (`Session Key Rotation`): إن كانت هناك جلسة مجهولة قبل الدخول (كسلة تسوق) حُفظت بياناتها لكن بمفتاح جديد، وإن تغيّر المستخدم المتصل بالجلسة مُسحت البيانات القديمة كلها. هذا التدوير يهزم هجوم **تثبيت الجلسة (`Session Fixation`)** حيث يزرع مهاجم مفتاح جلسة معروفًا في متصفح الضحية ثم يستخدمه بعد دخولها. أما `logout()` فتمسح بيانات الجلسة وتدوّر مفتاحها، فلا يعود الكوكي القديم صالحًا لأي شيء. وتتفاعل الجلسات مع كلمة المرور: يخزّن Django بصمة تجزئة كلمة المرور داخل الجلسة، فإذا غيّرت كلمة مرورك أُبطلت جلساتك على الأجهزة الأخرى تلقائيًا عند طلبها التالي، بينما تبقى جلستك الحالية حية عبر `update_session_auth_hash()` التي تستدعيها عروض تغيير كلمة المرور الجاهزة.",
      'لا تحتاج كتابة عروض الدخول والخروج وإعادة التعيين بنفسك: حزمة `django.contrib.auth` توفرها جاهزة، وربطها سطر واحد: `path("accounts/", include("django.contrib.auth.urls"))` يمنحك مسارات مسمّاة مثل `login` و`logout` و`password_reset` و`password_change` مع نماذجها المدققة. ما عليك إلا توفير القوالب بأسماء افتراضية مثل `registration/login.html` أو تمرير `template_name` مخصص، وضبط إعدادات التوجيه: `LOGIN_URL` (أين يُرسل المجهول حين يطلب صفحة محمية، وافتراضيه `/accounts/login/`) و`LOGIN_REDIRECT_URL` (أين يذهب بعد دخول ناجح بلا وجهة محددة) و`LOGOUT_REDIRECT_URL`. وانتبه: تسجيل الخروج في Django الحديث يتطلب طلب `POST` لا رابط `GET`، حمايةً من تسجيل خروج قسري عبر صورة مزروعة في موقع آخر؛ فاستخدم نموذجًا صغيرًا بزر خروج لا رابطًا عاديًا. أما معامل `next` الذي يحمل وجهة ما بعد الدخول فيتحقق منه Django ليكون مسارًا داخليًا آمنًا، فلا يتحول موقعك إلى منصة إعادة توجيه مفتوحة (`Open Redirect`) لصالح التصيّد.',
      "التسجيل (`Registration`) ليس من العروض الجاهزة، لأنه قرار منتج: هل يدخل المستخدم فورًا أم يؤكد بريده أولًا؟ الأساس الجاهز هو نموذج `UserCreationForm` الذي يتحقق من تطابق كلمتي المرور ويطبّق مدققّات السياسة ويحفظ المستخدم مجزّأ الكلمة. عرض التسجيل النموذجي: `GET` يعرض النموذج، و`POST` صالح يحفظ المستخدم ثم إما `login()` فوري وتوجيه للوحة التحكم، أو إرسال رابط تأكيد وتفعيل لاحق. وإعادة تعيين كلمة المرور المنسية تدفق جاهز كامل: يطلب المستخدم بريده، فيرسل Django رابطًا يحمل معرّفًا مشفّرًا ورمزًا موقّعًا (`Token`) مشتقًا من بصمة كلمة المرور الحالية وطابع زمني، فينتهي الرمز تلقائيًا بعد الاستخدام (لأن كلمة المرور تغيّرت) أو بعد مهلة `PASSWORD_RESET_TIMEOUT` (ثلاثة أيام افتراضيًا)، وكل ذلك دون تخزين أي رمز في قاعدة البيانات. ورسالة «إن وجد حساب بهذا البريد فقد أرسلنا رابطًا» الموحّدة تمنع تعداد الحسابات. أخيرًا، حماية العروض: مزخرف `@login_required` للعروض الدالية و`LoginRequiredMixin` للأصنافية، يوجّهان المجهول إلى `LOGIN_URL` مع `next` يعود به بعد الدخول.",
    ],
    explanationEn: [
      "HTTP is stateless: every request reaches the server as if it were the first, with no natural memory linking the login request to the next one. The standard solution is the **session**: at login, Django creates a session record on the server (by default in the database via `django.contrib.sessions`) holding small data such as the user id, and gives the browser a `sessionid` cookie carrying only a long random key. On each later request the browser sends the cookie, `SessionMiddleware` reads the key and retrieves the session data, then `AuthenticationMiddleware` reads the user id from it and places the user object on `request.user`; with no valid session, `request.user` is an `AnonymousUser` whose `is_authenticated` is `False`. Note the safe design: the cookie carries no data, only a meaningless key, so a user cannot forge 'I am the admin' by editing the cookie, and invalidating the session server-side cuts access immediately.",
      "`login(request, user)` and `logout(request)` are this system's interface. You call `login()` after a successful `authenticate()`; it binds the user to the session and rotates the session key: if an anonymous session existed before login (like a shopping cart), its data is kept under a fresh key, and if the session's user changed, all old data is flushed. This rotation defeats **session fixation**, where an attacker plants a known session key in the victim's browser and reuses it after they log in. `logout()` flushes the session data and rotates the key, so the old cookie becomes worthless. Sessions also interact with the password: Django stores a hash of the password hash inside the session, so changing your password automatically invalidates your sessions on other devices at their next request, while your current session stays alive via `update_session_auth_hash()`, which the ready-made password-change views call for you.",
      'You do not need to write login, logout, and reset views yourself: `django.contrib.auth` provides them ready-made, wired with one line—`path("accounts/", include("django.contrib.auth.urls"))` gives you named routes such as `login`, `logout`, `password_reset`, and `password_change` with their validated forms. You only supply templates at default names like `registration/login.html` (or pass a custom `template_name`) and configure redirect settings: `LOGIN_URL` (where anonymous users are sent when requesting a protected page; default `/accounts/login/`), `LOGIN_REDIRECT_URL` (where to go after a successful login with no specific destination), and `LOGOUT_REDIRECT_URL`. Note that logout in modern Django requires a POST request, not a GET link, protecting against forced logout via an image planted on another site; use a small form with a logout button, not a plain link. And the `next` parameter carrying the post-login destination is validated by Django to be a safe internal path, so your site never becomes an open-redirect platform for phishing.',
      "Registration is not among the ready-made views because it is a product decision: does the user enter immediately or confirm their email first? The ready foundation is `UserCreationForm`, which checks the two passwords match, applies the policy validators, and saves the user with a hashed password. The typical registration view: GET shows the form; a valid POST saves the user, then either immediate `login()` and a redirect to the dashboard, or a confirmation link and later activation. Forgotten-password reset is a complete ready-made flow: the user enters their email, Django sends a link carrying an encoded id and a signed token derived from the current password hash and a timestamp, so the link expires automatically after use (because the password changed) or after `PASSWORD_RESET_TIMEOUT` (three days by default), all without storing any token in the database. The uniform 'if an account with this email exists, we sent a link' message prevents account enumeration. Finally, protecting views: the `@login_required` decorator for function views and `LoginRequiredMixin` for class-based ones redirect anonymous users to `LOGIN_URL` with a `next` that brings them back after login.",
    ],
    sections: [
      {
        title: {
          ar: "ربط عروض المصادقة الجاهزة وتخصيصها",
          en: "Wiring and customizing the ready-made auth views",
        },
        paragraphs: {
          ar: [
            "سطر واحد في الروابط الجذرية يفعّل منظومة كاملة: دخول وخروج وتغيير كلمة مرور وإعادة تعيينها بأربع خطوات (طلب، إرسال، تأكيد من الرابط، اكتمال). العروض الجاهزة تبحث عن قوالب بأسماء افتراضية داخل مجلد `registration/`، فوفّرها بصفحات تحمل هويتك البصرية مع نموذج `POST` ورمز `{% csrf_token %}` وحقل `next` المخفي. وإن أردت تخصيصًا أعمق — قالب مختلف أو نموذج دخول ببريد — مرّر وسائط إلى العرض في تعريف المسار نفسه بدل نسخ كود العرض؛ فالعروض الأصنافية الجاهزة مثل `LoginView` تقبل `template_name` و`authentication_form` و`extra_context`.",
            "اضبط إعدادات التوجيه الثلاثة صراحة في `settings.py` حتى لا تعتمد على افتراضيات قد لا تناسب بنية موقعك، وتذكّر أن الخروج `POST` فقط: ضع في شريط التنقل نموذجًا صغيرًا بزر «تسجيل الخروج» مع رمز `CSRF`. وللبريد في تدفق إعادة التعيين، اضبط `EMAIL_BACKEND`؛ في التطوير استخدم وحدة التحكم (`console` backend) لترى الرسالة والرابط في الطرفية بدل إرسال بريد حقيقي، وفي الإنتاج خادم `SMTP` أو خدمة بريد عبر متغيرات بيئة لا أسرار في الكود.",
          ],
          en: [
            "One line in the root URLconf activates a complete system: login, logout, password change, and four-step password reset (request, sent, confirm from link, complete). The ready-made views look for templates at default names inside a `registration/` folder, so provide them with your visual identity, a POST form, a `{% csrf_token %}`, and the hidden `next` field. For deeper customization—a different template or an email-based login form—pass arguments to the view in the route definition itself instead of copying view code; ready class-based views such as `LoginView` accept `template_name`, `authentication_form`, and `extra_context`.",
            "Set the three redirect settings explicitly in `settings.py` rather than relying on defaults that may not fit your site structure, and remember logout is POST-only: put a small form with a 'Log out' button and a CSRF token in the navigation bar. For reset-flow email, configure `EMAIL_BACKEND`; in development use the console backend to see the message and link in the terminal instead of sending real mail, and in production an SMTP server or mail service via environment variables, never secrets in code.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/urls.py - one line wires the whole auth view set
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    # login, logout, password_change, password_reset (+ done/confirm/complete)
    path("accounts/", include("django.contrib.auth.urls")),
    path("courses/", include("courses.urls")),
]

# config/settings.py - explicit redirect contract
# LOGIN_URL = "login"                    # where @login_required sends guests
# LOGIN_REDIRECT_URL = "dashboard"       # after login with no ?next=
# LOGOUT_REDIRECT_URL = "home"           # after POST logout
# EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"  # dev only

# templates/registration/login.html (excerpt)
#   <form method="post">
#     {% csrf_token %}
#     {{ form.as_p }}
#     <input type="hidden" name="next" value="{{ next }}">
#     <button type="submit">Log in</button>
#   </form>
#   <a href="{% url 'password_reset' %}">Forgot your password?</a>
#
# Logout is POST-only in modern Django - a form, never a bare link:
#   <form method="post" action="{% url 'logout' %}">
#     {% csrf_token %}<button type="submit">Log out</button>
#   </form>`,
          explanation: {
            ar: "منظومة مصادقة كاملة بسطر روابط واحد وقوالب بهويتك؛ لاحظ أن الخروج نموذج `POST` لا رابط، وأن `next` يعود بالمستخدم لوجهته الأصلية.",
            en: "A complete auth system from one URL line plus your branded templates; note logout as a POST form, not a link, and `next` returning the user to their original destination.",
          },
          expectedOutput: `$ python manage.py show_urls 2>/dev/null || python - <<'PY'
# Named routes now available:
#   login            /accounts/login/
#   logout           /accounts/logout/          (POST only)
#   password_change  /accounts/password_change/
#   password_reset   /accounts/password_reset/
#   password_reset_confirm /accounts/reset/<uidb64>/<token>/
PY
# Visiting /courses/my/ as a guest redirects to:
#   /accounts/login/?next=/courses/my/`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أسماء المسارات الجاهزة واجهة تعتمد عليها",
            en: "Note: the ready-made route names are an interface you rely on",
          },
          body: {
            ar: "أسماء مثل `login` و`password_reset` ثابتة عبر إصدارات Django؛ استخدمها في القوالب بـ`{% url 'login' %}` بدل كتابة المسارات يدويًا، فتستطيع تغيير البادئة `accounts/` لاحقًا دون كسر أي رابط.",
            en: "Names like `login` and `password_reset` are stable across Django versions; use them in templates via `{% url 'login' %}` instead of hard-coding paths, so you can change the `accounts/` prefix later without breaking any link.",
          },
        },
      },
      {
        title: {
          ar: "تدفق التسجيل: من `UserCreationForm` إلى أول جلسة",
          en: "The registration flow: from `UserCreationForm` to the first session",
        },
        paragraphs: {
          ar: [
            "عرض التسجيل هو العرض الوحيد الذي تكتبه بنفسك في منظومة المصادقة الأساسية، وبنيته هي بنية أي عرض نموذج تعلمتها: `GET` يعرض نموذجًا فارغًا، و`POST` يربط البيانات ويتحقق، فإن صحّت حفظ المستخدم ووجّهه، وإن أخطأت أعاد العرض مع الأخطاء بجانب الحقول. نموذج `UserCreationForm` يمنحك مجانًا: حقلَي كلمة مرور متطابقين، وتطبيق مدققّات السياسة، ورفض اسم مستخدم مكرر، وحفظًا مجزّأ الكلمة. إن كان نموذج مستخدمك مخصصًا، فاشتق نموذج تسجيلك من `UserCreationForm` وحدّد `Meta.model` نموذجك وحقوله الظاهرة، ولا تعرض أبدًا حقولًا حساسة مثل `is_staff` في نموذج تسجيل عام.",
            "قرار ما بعد التسجيل منتجي: الدخول الفوري بـ`login(request, user)` يقلل الاحتكاك ويناسب منصات التعلم، بينما تأكيد البريد (حساب `is_active=False` حتى النقر على رابط موقّع) يثبت ملكية البريد ويقلل الحسابات الوهمية لكنه يضيف خطوة قد تفقد مستخدمين. كثير من المنتجات تبدأ بالفوري ثم تضيف التأكيد عند ظهور إساءة استخدام. وفي الحالين: لا ترسل كلمة المرور بالبريد أبدًا، واعرض رسالة نجاح واضحة، وسجّل حدث التسجيل في سجلاتك دون أي بيانات حساسة.",
          ],
          en: [
            "The registration view is the one view you write yourself in the core auth system, and its structure is the form-view structure you already know: GET shows an empty form, POST binds and validates, and on success saves the user and redirects, on failure re-renders with errors beside the fields. `UserCreationForm` gives you for free: two matching password fields, policy-validator enforcement, duplicate-username rejection, and hashed-password saving. If your user model is custom, derive your registration form from `UserCreationForm`, set `Meta.model` to your model and its visible fields, and never expose sensitive fields such as `is_staff` in a public registration form.",
            "The post-registration decision is a product one: immediate `login(request, user)` reduces friction and suits learning platforms, while email confirmation (`is_active=False` until a signed link is clicked) proves email ownership and reduces fake accounts but adds a step that can lose users. Many products start with immediate login and add confirmation when abuse appears. Either way: never email the password, show a clear success message, and log the registration event without any sensitive data.",
          ],
        },
        code: {
          language: "python",
          snippet: `# accounts/forms.py - registration form bound to YOUR user model
from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import UserCreationForm

User = get_user_model()


class RegistrationForm(UserCreationForm):
    email = forms.EmailField(required=True)

    class Meta:
        model = User
        # Never expose is_staff / is_superuser in a public form.
        fields = ("username", "email", "display_name")


# accounts/views.py
from django.contrib import messages
from django.contrib.auth import login
from django.shortcuts import redirect, render

from .forms import RegistrationForm


def register(request):
    if request.method == "POST":
        form = RegistrationForm(request.POST)
        if form.is_valid():
            user = form.save()          # password already hashed by the form
            login(request, user)        # immediate first session
            messages.success(request, "Welcome to Sanad Academy!")
            return redirect("dashboard")
    else:
        form = RegistrationForm()
    return render(request, "registration/register.html", {"form": form})


# accounts/urls.py
#   path("register/", views.register, name="register")`,
          explanation: {
            ar: "تسجيل كامل بنموذج جاهز الأساس وعرض رقيق؛ الحفظ يجزّئ كلمة المرور، و`login()` تنشئ أول جلسة فورًا.",
            en: "Complete registration from a ready-made form base and a thin view; saving hashes the password, and `login()` creates the first session immediately.",
          },
          expectedOutput: `POST /accounts/register/  (valid data)
  -> 302 redirect to /dashboard/
  -> Set-Cookie: sessionid=<random-key>; HttpOnly; Path=/; SameSite=Lax
  -> dashboard greets the new user by name

POST /accounts/register/  (password "12345678")
  -> 200 re-rendered form with errors:
     "This password is too common."
     "This password is entirely numeric."`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تعرض حقول الصلاحيات في نموذج التسجيل",
            en: "Warning: never expose privilege fields in the registration form",
          },
          body: {
            ar: "إدراج `is_staff` أو `is_superuser` أو `groups` في حقول نموذج تسجيل عام يعني أن أي زائر يستطيع منح نفسه صلاحيات إدارية بطلب معدّل يدويًا، حتى لو أخفيت الحقل في `HTML`. قائمة `fields` في النموذج هي حد الأمان، لا ما يظهر في الصفحة.",
            en: "Including `is_staff`, `is_superuser`, or `groups` in a public registration form's fields means any visitor can grant themselves admin rights with a hand-crafted request, even if the field is hidden in HTML. The form's `fields` list is the security boundary, not what the page shows.",
          },
        },
      },
      {
        title: {
          ar: "حماية العروض وإعدادات الجلسة والكوكيز الآمنة",
          en: "Protecting views and secure session/cookie settings",
        },
        paragraphs: {
          ar: [
            "حماية عرض تعني سؤالًا واحدًا قبل تنفيذه: هل `request.user` مصادَق؟ مزخرف `@login_required` يجيب ويوجّه المجهول إلى `LOGIN_URL` مرفقًا بمعامل `next` يحمل الصفحة المطلوبة، فيعود إليها بعد الدخول؛ وللعروض الأصنافية يقوم `LoginRequiredMixin` بالمهمة نفسها بشرط أن يسبق صنف العرض في ترتيب الوراثة. تذكّر أن هذه الحماية تجيب عن «هل سجّلت الدخول؟» فقط، لا عن «هل يحق لك هذا المورد بعينه؟»؛ فالتفويض الدقيق بالصلاحيات وملكية الكائنات موضوع الدرس التالي، والخلط بينهما ثغرة كلاسيكية: مستخدم مسجل يستطيع تعديل بيانات غيره لأن العرض اكتفى بفحص الدخول.",
            'أما إعدادات الجلسة والكوكي فهي طبقة الدفاع الصامتة: `SESSION_COOKIE_HTTPONLY` مفعّل افتراضيًا فيمنع `JavaScript` من قراءة كوكي الجلسة فيحدّ من سرقته عبر `XSS`، و`SESSION_COOKIE_SAMESITE = "Lax"` افتراضيًا يقلل إرسال الكوكي مع طلبات المواقع الأخرى، وفي الإنتاج عبر `HTTPS` فعّل `SESSION_COOKIE_SECURE = True` و`CSRF_COOKIE_SECURE = True` فلا يسافر الكوكي إلا مشفّرًا. عمر الجلسة الافتراضي أسبوعان (`SESSION_COOKIE_AGE`) ويُجدَّد عند كل طلب إن فعّلت `SESSION_SAVE_EVERY_REQUEST`؛ وازن بين راحة «تذكّرني» وخطر جهاز مشترك، واجعل جلسات الأنظمة الحساسة أقصر. واختر محرك جلسات يناسب بنيتك: قاعدة البيانات افتراضيًا وبسيط، و`cache` مع `Redis` أسرع عند التوسع، والكوكي الموقّع بلا حالة خادم لكنه يحدّ حجم البيانات ويصعّب الإبطال الفوري.',
          ],
          en: [
            "Protecting a view means one question before it runs: is `request.user` authenticated? The `@login_required` decorator answers it and redirects anonymous users to `LOGIN_URL` with a `next` parameter carrying the requested page, returning them there after login; for class-based views `LoginRequiredMixin` does the same job, provided it precedes the view class in inheritance order. Remember this protection answers only 'are you logged in?', not 'may you access this specific resource?'; fine-grained authorization via permissions and object ownership is the next lesson, and confusing the two is a classic hole: a logged-in user editing someone else's data because the view only checked login.",
            "Session and cookie settings are the silent defense layer: `SESSION_COOKIE_HTTPONLY` is on by default, preventing JavaScript from reading the session cookie and limiting theft via XSS; `SESSION_COOKIE_SAMESITE = \"Lax\"` by default reduces cookie sending with cross-site requests; and in production over HTTPS enable `SESSION_COOKIE_SECURE = True` and `CSRF_COOKIE_SECURE = True` so cookies travel only encrypted. The default session age is two weeks (`SESSION_COOKIE_AGE`), renewed on every request if you enable `SESSION_SAVE_EVERY_REQUEST`; balance 'remember me' convenience against shared-device risk, and make sensitive systems' sessions shorter. Choose a session engine fitting your architecture: database by default and simple, cache with Redis faster at scale, and signed cookies stateless but limiting data size and making instant invalidation hard.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - authentication gate (authorization comes next lesson)
from django.contrib.auth.decorators import login_required
from django.shortcuts import render


@login_required
def my_courses(request):
    # request.user is guaranteed authenticated here.
    enrollments = request.user.enrollments.select_related("course")
    return render(request, "courses/my_courses.html",
                  {"enrollments": enrollments})


# config/settings.py - session & cookie hardening
# SESSION_COOKIE_HTTPONLY = True     # default: JS cannot read the cookie
# SESSION_COOKIE_SAMESITE = "Lax"    # default: limited cross-site sending
# SESSION_COOKIE_AGE = 60 * 60 * 24 * 14   # two weeks (default)
# In production behind HTTPS:
# SESSION_COOKIE_SECURE = True       # cookie only over encrypted connections
# CSRF_COOKIE_SECURE = True
# SESSION_ENGINE = "django.contrib.sessions.backends.cache"  # + Redis at scale


# What happens on each request:
#   browser sends sessionid cookie
#   -> SessionMiddleware loads session data from the server store
#   -> AuthenticationMiddleware sets request.user (or AnonymousUser)
#   -> @login_required redirects guests to LOGIN_URL?next=<original path>`,
          explanation: {
            ar: "بوابة مصادقة على العرض وإعدادات كوكي آمنة؛ لاحظ أن فحص الدخول لا يغني عن فحص الصلاحية على المورد بعينه.",
            en: "An authentication gate on the view plus secure cookie settings; note that checking login never replaces checking permission on the specific resource.",
          },
          expectedOutput: `GET /courses/my/            (guest)
  -> 302 /accounts/login/?next=/courses/my/
POST /accounts/login/       (valid credentials, next=/courses/my/)
  -> 302 /courses/my/       (back to the original destination)
GET /courses/my/            (with sessionid cookie)
  -> 200, page shows only this user's enrollments`,
        },
        table: {
          title: {
            ar: "محركات الجلسات في Django: المقارنة والاختيار",
            en: "Django session engines: comparison and choice",
          },
          headers: {
            ar: ["المحرك", "أين تعيش البيانات", "متى تختاره"],
            en: ["Engine", "Where data lives", "When to choose it"],
          },
          rows: [
            {
              cellsAr: [
                "`db` (الافتراضي)",
                "جدول في قاعدة البيانات",
                "البداية والإنتاج الصغير والمتوسط؛ إبطال فوري وبساطة",
              ],
              cellsEn: [
                "`db` (default)",
                "A database table",
                "Getting started and small/medium production; instant invalidation and simplicity",
              ],
            },
            {
              cellsAr: [
                "`cache`",
                "ذاكرة تخزين مؤقت مثل `Redis`",
                "التوسع والأداء العالي، مع قبول فقدان الجلسات عند إفراغ الذاكرة",
              ],
              cellsEn: [
                "`cache`",
                "A cache such as Redis",
                "Scale and high performance, accepting session loss if the cache is flushed",
              ],
            },
            {
              cellsAr: [
                "`cached_db`",
                "ذاكرة مؤقتة مع نسخة قاعدة بيانات",
                "أفضل العالمين: سرعة الذاكرة وبقاء البيانات، بكلفة تعقيد أعلى",
              ],
              cellsEn: [
                "`cached_db`",
                "Cache with a database copy",
                "Best of both: cache speed with durable data, at higher complexity",
              ],
            },
            {
              cellsAr: [
                "`signed_cookies`",
                "داخل كوكي موقّع عند العميل",
                "بلا حالة خادم إطلاقًا، لكن بيانات صغيرة وإبطال فوري صعب",
              ],
              cellsEn: [
                "`signed_cookies`",
                "Inside a signed client cookie",
                "Fully stateless server, but small data and hard instant invalidation",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: الجلسة على الخادم، والمفتاح فقط عند العميل",
            en: "Security rule: session data on the server, only the key at the client",
          },
          body: {
            ar: "لا تخزّن في الجلسة بيانات حساسة زائدة عن الحاجة، ولا تثق أبدًا ببيانات قادمة من العميل تدّعي هوية أو صلاحية. مفتاح الجلسة العشوائي الطويل هو سرّ بحد ذاته: لا تضعه في روابط ولا سجلات، وفعّل `HttpOnly` و`Secure` و`SameSite` حتى لا يُسرق ولا يُساء استخدامه.",
            en: "Do not store unnecessary sensitive data in the session, and never trust client-supplied data claiming an identity or permission. The long random session key is itself a secret: never put it in URLs or logs, and enable `HttpOnly`, `Secure`, and `SameSite` so it is neither stolen nor abused.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "رابط تسجيل خروج `GET` في شريط التنقل",
          en: "A GET logout link in the navigation bar",
        },
        body: {
          ar: "الخروج عبر `GET` يعني أن صورة مزروعة في أي موقع يزوره المستخدم تستطيع تسجيل خروجه قسرًا، ولهذا يشترط Django الحديث `POST` مع رمز `CSRF`. استخدم نموذجًا صغيرًا بزر، لا رابطًا.",
          en: "Logout via GET means an image planted on any site the user visits can force-log them out, which is why modern Django requires POST with a CSRF token. Use a small form with a button, not a link.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قبول معامل `next` دون تحقق في عرض دخول مخصص",
          en: "Accepting the `next` parameter unchecked in a custom login view",
        },
        body: {
          ar: "إن كتبت عرض دخول بنفسك ووجّهت إلى `next` كما جاء، حوّلت موقعك إلى إعادة توجيه مفتوحة يستغلها التصيّد: رابط يبدو من نطاقك وينتهي بموقع مزيف. العروض الجاهزة تتحقق بـ`url_has_allowed_host_and_scheme`؛ استخدمها أو استخدم العروض الجاهزة.",
          en: "If you write your own login view and redirect to `next` as given, you turn your site into an open redirect exploited by phishing: a link that looks like your domain and lands on a fake site. The ready-made views validate with `url_has_allowed_host_and_scheme`; use it, or use the ready-made views.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الخلط بين «مسجل الدخول» و«مخوّل لهذا المورد»",
          en: "Confusing 'logged in' with 'authorized for this resource'",
        },
        body: {
          ar: "`login_required` يفتح الباب لأي مستخدم مصادَق، لكنه لا يمنع مستخدمًا من تعديل تسجيلات غيره بتغيير المعرّف في الرابط. فحص الملكية والصلاحية لكل كائن مسؤولية إضافية يغطيها الدرس التالي.",
          en: "`login_required` opens the door to any authenticated user, but does not stop a user from editing another's enrollments by changing the id in the URL. Per-object ownership and permission checks are an additional responsibility covered next lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "منظومة حسابات كاملة بالقوالب الجاهزة الأساس",
          en: "A complete accounts system on the ready-made foundation",
        },
        prompt: {
          ar: "اربط عروض المصادقة الجاهزة تحت `accounts/`، ووفّر قوالب الدخول وإعادة التعيين بهوية مشروعك، واضبط إعدادات التوجيه وبريد وحدة التحكم للتطوير، ثم اختبر دورة كاملة: تسجيل، دخول، خروج، إعادة تعيين من رابط الطرفية.",
          en: "Wire the ready-made auth views under `accounts/`, provide login and reset templates with your project's identity, configure redirect settings and the console email backend for development, then test a full cycle: register, login, logout, and reset from the terminal link.",
        },
        requirements: {
          ar: [
            "مسارات `login` و`logout` و`password_reset` تعمل بأسمائها الجاهزة.",
            "الخروج نموذج `POST` برمز `CSRF` في شريط التنقل.",
            "رابط إعادة التعيين يصل إلى الطرفية ويعمل مرة واحدة فقط.",
          ],
          en: [
            "The `login`, `logout`, and `password_reset` routes work by their ready-made names.",
            "Logout is a POST form with a CSRF token in the navigation bar.",
            "The reset link arrives in the terminal and works exactly once.",
          ],
        },
        hint: {
          ar: "أسماء القوالب الافتراضية داخل `registration/`؛ إن لم يجد Django قالبك فالمسار أو تسجيل مجلد القوالب في الإعدادات هو المشكلة غالبًا.",
          en: "Default template names live inside `registration/`; if Django cannot find your template, the path or the templates directory registration in settings is usually the problem.",
        },
        solution: {
          language: "python",
          code: `# config/urls.py
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("accounts/", include("django.contrib.auth.urls")),
    path("accounts/", include("accounts.urls")),  # register/ lives here
]

# config/settings.py
# LOGIN_URL = "login"
# LOGIN_REDIRECT_URL = "dashboard"
# LOGOUT_REDIRECT_URL = "home"
# EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"  # dev

# templates needed (your branding, POST + {% csrf_token %} in each form):
#   registration/login.html
#   registration/password_reset_form.html
#   registration/password_reset_done.html
#   registration/password_reset_confirm.html
#   registration/password_reset_complete.html
#   registration/password_reset_email.html
#
# Test cycle:
#   1. register -> redirected to dashboard, session cookie set
#   2. POST logout -> redirected home, old cookie now useless
#   3. password_reset with your email -> link printed in terminal
#   4. open link, set new password -> old link reuse now fails`,
          explanation: {
            ar: "منظومة كاملة بلا كتابة منطق مصادقة؛ عملك هو القوالب والإعدادات والاختبار، والمنطق الحساس يبقى عند Django.",
            en: "A complete system without writing auth logic; your work is templates, settings, and testing, while the sensitive logic stays with Django.",
          },
        },
      },
      {
        title: {
          ar: "صفحة محمية تعود بالمستخدم بعد الدخول",
          en: "A protected page that returns the user after login",
        },
        prompt: {
          ar: "ابنِ عرض «دوراتي» محميًا بـ`login_required` يعرض تسجيلات المستخدم الحالي فقط، وتحقق أن الزائر يُوجَّه للدخول مع `next` ثم يعود للصفحة نفسها بعد نجاح الدخول، وأن مستخدمًا آخر لا يرى تسجيلات غيره.",
          en: "Build a 'My courses' view protected by `login_required` showing only the current user's enrollments, and verify that a guest is redirected to login with `next` and returns to the same page after logging in, and that another user never sees someone else's enrollments.",
        },
        requirements: {
          ar: [
            "الاستعلام مقيّد بـ`request.user` لا بمعرّف قادم من الرابط.",
            "توجيه الزائر يحمل `next` صحيحًا والعودة بعد الدخول تعمل.",
            "اختبار بمستخدمين مختلفين يؤكد عزل البيانات.",
          ],
          en: [
            "The query is scoped to `request.user`, not to an id from the URL.",
            "The guest redirect carries a correct `next` and the post-login return works.",
            "A test with two different users confirms data isolation.",
          ],
        },
        hint: {
          ar: "ابدأ الاستعلام من علاقة المستخدم العكسية (`request.user.enrollments`) بدل ترشيح جدول عام بمعرّف قد يُنسى أو يُعبث به.",
          en: "Start the query from the user's reverse relation (`request.user.enrollments`) instead of filtering a global table by an id that might be forgotten or tampered with.",
        },
        solution: {
          language: "python",
          code: `# courses/views.py
from django.contrib.auth.decorators import login_required
from django.shortcuts import render


@login_required
def my_courses(request):
    # Scoped to the session user: no id from the URL to tamper with.
    enrollments = (
        request.user.enrollments
        .select_related("course")
        .order_by("-enrolled_at")
    )
    return render(request, "courses/my_courses.html",
                  {"enrollments": enrollments})


# courses/urls.py
#   path("my/", views.my_courses, name="my-courses")
#
# Verification:
#   guest  GET /courses/my/ -> 302 /accounts/login/?next=/courses/my/
#   login with next         -> 302 /courses/my/ (original destination)
#   user A sees only A's enrollments; user B only B's`,
          explanation: {
            ar: "الحماية بالمزخرف والعزل بتقييد الاستعلام بالمستخدم الحالي؛ نمط ستكرره في كل صفحة شخصية.",
            en: "Protection via the decorator and isolation by scoping the query to the current user—a pattern you will repeat on every personal page.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجلسة بيانات على الخادم ومفتاح عشوائي في كوكي `sessionid`؛ الكوكي لا يحمل هوية قابلة للتزوير.",
      "`login()` تربط المستخدم بالجلسة وتدوّر مفتاحها ضد التثبيت، و`logout()` تمسحها وتدوّرها، والخروج `POST` فقط.",
      "عروض المصادقة الجاهزة تُربط بسطر واحد وتُخصَّص بالقوالب والإعدادات، لا بنسخ منطقها.",
      "التسجيل قرار منتج فوق `UserCreationForm`، وإعادة التعيين رموز موقّعة مؤقتة تنتهي بالاستخدام أو المهلة.",
      "`login_required` يفحص الدخول فقط؛ عزل بيانات كل مستخدم بتقييد الاستعلامات بـ`request.user` مسؤوليتك.",
    ],
    takeawaysEn: [
      "A session is data on the server plus a random key in the `sessionid` cookie; the cookie carries no forgeable identity.",
      "`login()` binds the user to the session and rotates its key against fixation, `logout()` flushes and rotates it, and logout is POST-only.",
      "The ready-made auth views wire up in one line and are customized via templates and settings, never by copying their logic.",
      "Registration is a product decision on top of `UserCreationForm`, and reset uses temporary signed tokens expiring on use or timeout.",
      "`login_required` checks login only; isolating each user's data by scoping queries to `request.user` is your job.",
    ],
    glossary: [
      {
        term: "Session",
        definition: {
          ar: "بيانات صغيرة محفوظة على الخادم مرتبطة بمفتاح عشوائي في كوكي، تتذكّر المستخدم عبر طلبات عديمة الحالة.",
          en: "Small server-side data bound to a random cookie key, remembering the user across stateless requests.",
        },
      },
      {
        term: "Session Fixation",
        definition: {
          ar: "هجوم يزرع فيه المهاجم مفتاح جلسة معروفًا في متصفح الضحية لاستخدامه بعد دخولها؛ يهزمه تدوير المفتاح عند الدخول.",
          en: "An attack planting a known session key in the victim's browser for reuse after login; key rotation at login defeats it.",
        },
      },
      {
        term: "AnonymousUser",
        definition: {
          ar: "كائن يمثل الزائر غير المسجل في `request.user`، و`is_authenticated` عنده `False` دائمًا.",
          en: "The object representing a logged-out visitor on `request.user`, whose `is_authenticated` is always `False`.",
        },
      },
      {
        term: "Password Reset Token",
        definition: {
          ar: "رمز موقّع مشتق من بصمة كلمة المرور وطابع زمني، ينتهي بعد الاستخدام أو المهلة دون تخزين في قاعدة البيانات.",
          en: "A signed token derived from the password hash and a timestamp, expiring after use or timeout with nothing stored in the database.",
        },
      },
      {
        term: "Open Redirect",
        definition: {
          ar: "ثغرة توجيه المستخدم بعد الدخول إلى موقع خارجي عبر معامل `next` غير مُتحقق منه، تُستغل في التصيّد.",
          en: "A flaw redirecting users after login to an external site via an unvalidated `next` parameter, exploited for phishing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# session-lifecycle-demo.py - sessions, login rotation, logout
# (pure-Python simulation of Django's session behavior; no Django needed)
import secrets


class SessionStore:
    """Server-side session data; the browser holds only the random key."""
    def __init__(self):
        self._data = {}

    def create(self, data: dict) -> str:
        key = secrets.token_urlsafe(32)
        self._data[key] = dict(data)
        return key

    def get(self, key: str) -> dict | None:
        return self._data.get(key)

    def flush(self, key: str) -> None:
        self._data.pop(key, None)


store = SessionStore()

# 1) Anonymous visitor with a cart gets a session key.
key = store.create({"cart": ["django-course"]})
print("anonymous session:", store.get(key))

# 2) login(): keep anonymous data but ROTATE the key (anti-fixation).
data = store.get(key)
store.flush(key)
key = store.create({**data, "user_id": 7})
print("after login:    ", store.get(key))

# 3) Later request: browser sends only the key, server resolves the user.
print("request user_id:", store.get(key)["user_id"])

# 4) logout(): flush everything; the old cookie is now worthless.
store.flush(key)
print("after logout:   ", store.get(key))

# Output:
# anonymous session: {'cart': ['django-course']}
# after login:     {'cart': ['django-course'], 'user_id': 7}
# request user_id: 7
# after logout:    None`,
    quiz: [
      {
        questionAr:
          "لماذا يدوّر Django مفتاح الجلسة عند تسجيل الدخول بدل الإبقاء على مفتاح الجلسة المجهولة نفسه؟",
        questionEn:
          "Why does Django rotate the session key at login instead of keeping the anonymous session's key?",
        optionsAr: [
          "لتقليل حجم قاعدة بيانات الجلسات",
          "لأن الكوكيز تنتهي عند تسجيل الدخول تلقائيًا",
          "لهزم تثبيت الجلسة: لو زرع مهاجم مفتاحًا معروفًا في متصفح الضحية قبل الدخول، صار عديم القيمة بعد التدوير لأن الجلسة المصادَقة تحمل مفتاحًا جديدًا لا يعرفه",
          "لإجبار المتصفح على إعادة تحميل الصفحة",
        ],
        optionsEn: [
          "To shrink the session database",
          "Because cookies expire automatically at login",
          "To defeat session fixation: if an attacker planted a known key in the victim's browser before login, it becomes worthless after rotation because the authenticated session carries a new key they do not know",
          "To force the browser to reload the page",
        ],
        answer: 2,
        explanationAr:
          "التدوير إجراء أمني ضد التثبيت مع حفظ بيانات الجلسة المجهولة كالسلة؛ حجم القاعدة وانتهاء الكوكي وإعادة التحميل ليست أسبابًا حقيقية.",
        explanationEn:
          "Rotation is a security measure against fixation while preserving anonymous data like a cart; database size, cookie expiry, and page reloads are not real reasons.",
      },
      {
        questionAr:
          "غيّرت كلمة مرورك من حاسوبك، فوجدت نفسك مسجل الخروج على هاتفك عند فتحه، بينما بقيت جلستك على الحاسوب تعمل. ما الآلية؟",
        questionEn:
          "You changed your password on your laptop and found yourself logged out on your phone, while your laptop session kept working. What is the mechanism?",
        optionsAr: [
          "Django يخزّن بصمة من تجزئة كلمة المرور داخل كل جلسة؛ عند تغيّر كلمة المرور لا تعود بصمة جلسة الهاتف مطابقة فتُبطل، بينما تحدّث `update_session_auth_hash()` جلسة الحاسوب الحالية فتبقى حية",
          "الهاتف مسح الكوكيز تلقائيًا عند تغيير كلمة المرور",
          "تغيير كلمة المرور يحذف حساب المستخدم من الأجهزة الأخرى",
          "الجلسات تنتهي كلها كلما تغيّرت أي كلمة مرور في النظام",
        ],
        optionsEn: [
          "Django stores a hash of the password hash inside each session; when the password changes, the phone session's stored hash no longer matches so it is invalidated, while `update_session_auth_hash()` refreshes the current laptop session so it stays alive",
          "The phone automatically cleared its cookies when the password changed",
          "Changing a password deletes the user account from other devices",
          "All sessions expire whenever any password in the system changes",
        ],
        answer: 0,
        explanationAr:
          "ربط الجلسة ببصمة كلمة المرور يجعل تغييرها يطرد الجلسات الأخرى — حماية مهمة إن سُرقت كلمة المرور — مع إبقاء الجلسة الحالية عبر التحديث الصريح.",
        explanationEn:
          "Binding sessions to a password-hash fingerprint makes a password change evict other sessions—key protection if the password was stolen—while the current session is explicitly refreshed to stay alive.",
      },
      {
        questionAr:
          "رابط إعادة تعيين كلمة مرور استُخدم مرة بنجاح، ثم حاول شخص استخدامه ثانية بعد ساعة فرفضه Django رغم أن مهلة الثلاثة أيام لم تنتهِ. لماذا؟",
        questionEn:
          "A password-reset link was used successfully once; an hour later someone tried it again and Django rejected it although the three-day timeout had not elapsed. Why?",
        optionsAr: [
          "لأن الروابط تعمل في المتصفح نفسه فقط",
          "لأن الرمز مشتق من بصمة كلمة المرور الحالية؛ بعد تغييرها لم تعد البصمة مطابقة فبطل الرمز تلقائيًا دون تخزين أي حالة",
          "لأن Django يحذف المستخدم بعد إعادة التعيين",
          "لأن البريد الإلكتروني انتهت صلاحيته",
        ],
        optionsEn: [
          "Because links only work in the same browser",
          "Because the token is derived from the current password hash; after the password changed, the hash no longer matches, so the token invalidates itself with no stored state",
          "Because Django deletes the user after a reset",
          "Because the email expired",
        ],
        answer: 1,
        explanationAr:
          "اشتقاق الرمز من بصمة كلمة المرور يجعله أحادي الاستخدام بطبيعته؛ لا علاقة بالمتصفح ولا بحذف المستخدم ولا بانتهاء البريد.",
        explanationEn:
          "Deriving the token from the password hash makes it single-use by construction; the browser, user deletion, and email expiry are irrelevant.",
      },
      {
        questionAr:
          "عرض «تعديل تسجيلي» محمي بـ`login_required` ويجلب التسجيل بمعرّفه من الرابط دون فحص مالكه. مستخدم مسجل غيّر المعرّف فعدّل تسجيل غيره. ما الثغرة والعلاج؟",
        questionEn:
          "An 'edit my enrollment' view is protected by `login_required` and fetches the enrollment by its URL id without checking the owner. A logged-in user changed the id and edited someone else's enrollment. What is the flaw and the cure?",
        optionsAr: [
          "الثغرة في الجلسة؛ العلاج تقصير عمرها",
          "الثغرة أن `login_required` لا يعمل؛ العلاج إزالته",
          "لا ثغرة؛ أي مستخدم مسجل يحق له تعديل أي تسجيل",
          "الثغرة خلط المصادقة بالتفويض: فحص الدخول لا يكفي، والعلاج تقييد الجلب بمالك الكائن مثل `get_object_or_404(Enrollment, pk=pk, student=request.user)` فيعود `404` لغير المالك",
        ],
        optionsEn: [
          "The flaw is in the session; the cure is shortening its age",
          "The flaw is that `login_required` does not work; the cure is removing it",
          "No flaw; any logged-in user may edit any enrollment",
          "The flaw is confusing authentication with authorization: checking login is not enough, and the cure is scoping the fetch to the owner, e.g. `get_object_or_404(Enrollment, pk=pk, student=request.user)`, returning 404 for non-owners",
        ],
        answer: 3,
        explanationAr:
          "هذه ثغرة مرجع كائن مباشر غير آمن (`IDOR`) كلاسيكية؛ عمر الجلسة لا يصلحها، وإزالة الحماية تزيدها، والتفويض لكل كائن هو العلاج — وهو موضوع الدرس التالي.",
        explanationEn:
          "This is a classic insecure direct object reference (IDOR); session age does not fix it, removing protection worsens it, and per-object authorization is the cure—the next lesson's topic.",
      },
    ],
  },
  {
    slug: "django-permissions-groups-access-control",
    titleAr:
      "الصلاحيات والمجموعات والتحكم في الوصول (`Permissions, Groups & Access Control`)",
    titleEn: "Permissions, groups, and access control",
    summaryAr:
      "التفويض (`Authorization`) في Django 5.x بعد إثبات الهوية: الصلاحيات الافتراضية الأربع لكل نموذج (`add`/`change`/`delete`/`view`) وصلاحيات مخصصة في `Meta.permissions`، المجموعات (`Groups`) بوصفها أدوارًا (`Roles`) تُدار دون لمس الكود، فحص الصلاحية بـ`user.has_perm()` ومزخرف `permission_required` و`PermissionRequiredMixin` ووسم القالب `perms`، أعلام `is_staff` و`is_superuser` وحدودها، والتحكم على مستوى الكائن (`Object-Level Permissions`) وفحص الملكية الذي يمنع ثغرات `IDOR`، مع مبدأ أقل امتياز (`Least Privilege`).",
    summaryEn:
      "Authorization in Django 5.x after identity is proven: the four default permissions per model (`add`/`change`/`delete`/`view`) and custom permissions in `Meta.permissions`; groups as roles managed without touching code; checking permissions with `user.has_perm()`, the `permission_required` decorator, `PermissionRequiredMixin`, and the `perms` template variable; the `is_staff` and `is_superuser` flags and their limits; and object-level access control and ownership checks preventing IDOR flaws, under the principle of least privilege.",
    duration: "120 دقيقة",
    source:
      "https://docs.djangoproject.com/en/5.2/topics/auth/default/#permissions-and-authorization",
    prerequisitesAr: [
      "الدرسان السابقان: نموذج المستخدم والجلسات وتسجيل الدخول و`request.user`.",
      "النماذج والعلاقات من الوحدة الأولى، خاصة `ForeignKey` وعلاقات كثير-لكثير (`ManyToManyField`).",
      "فهم ثغرة `IDOR` من درس الجلسات: مستخدم مسجل يصل إلى كائن غيره بتغيير المعرّف.",
    ],
    prerequisitesEn: [
      "The previous two lessons: the user model, sessions, login, and `request.user`.",
      "Models and relations from Unit 1, especially `ForeignKey` and `ManyToManyField`.",
      "Understanding the IDOR flaw from the sessions lesson: a logged-in user reaching another's object by changing the id.",
    ],
    objectivesAr: [
      "شرح الصلاحيات الافتراضية الأربع لكل نموذج وكيف تُنشأ تلقائيًا مع الهجرات وتُسمّى بصيغة `app_label.codename`.",
      "تعريف صلاحيات مخصصة في `Meta.permissions` لأفعال لا تغطيها الافتراضية مثل النشر أو الاعتماد.",
      "استخدام المجموعات أدوارًا وظيفية وإسناد الصلاحيات لها بدل منحها فرديًا لكل مستخدم.",
      "فحص الصلاحيات في العروض والقوالب بـ`has_perm` و`permission_required` و`perms` مع رد فعل صحيح عند الرفض.",
      "تطبيق فحص الملكية على مستوى الكائن والتمييز بينه وبين صلاحيات النموذج العامة.",
    ],
    objectivesEn: [
      "Explain the four default permissions per model, how migrations create them automatically, and the `app_label.codename` naming.",
      "Define custom permissions in `Meta.permissions` for actions the defaults do not cover, such as publishing or approving.",
      "Use groups as functional roles and assign permissions to them instead of granting individually per user.",
      "Check permissions in views and templates with `has_perm`, `permission_required`, and `perms`, with correct denial behavior.",
      "Apply object-level ownership checks and distinguish them from general model permissions.",
    ],
    explanationAr: [
      "المصادقة تجيب «من أنت؟» والتفويض يجيب «ما المسموح لك؟»، ونظام صلاحيات Django يبني الإجابة الثانية على وحدة صغيرة واضحة: **الصلاحية (`Permission`)**، وهي إذن بفعل واحد على نموذج واحد. عند إنشاء أي نموذج وهجرته، يولّد Django تلقائيًا أربع صلاحيات افتراضية: `add` و`change` و`delete` و`view`، بأسماء رمزية مثل `courses.add_course` و`courses.change_course` بصيغة `app_label.codename`. هذه الصلاحيات هي ما تحترمه لوحة الإدارة أصلًا: موظف يملك `view` فقط يرى النماذج دون تعديل، ومن يملك `change` يعدّل دون حذف. وحين يحتاج منتجك أفعالًا أغنى من الأربعة — نشر دورة، اعتماد تعليق، تصدير تقارير — تعرّف **صلاحيات مخصصة** في `Meta.permissions` داخل النموذج، فتُنشأ مع الهجرة التالية وتعامل معاملة الافتراضية تمامًا في الإدارة والفحص.",
      'منح الصلاحيات فرديًا لكل مستخدم وصفة لفوضى إدارية: بعد سنة لن يعرف أحد لماذا يملك فلان صلاحية الحذف. الحل هو **المجموعات (`Groups`)**: حاويات صلاحيات تمثل أدوارًا وظيفية مثل «محررو المحتوى» و«الدعم» و«المشرفون»، تُسند الصلاحيات للمجموعة مرة واحدة، ويُضاف المستخدمون إليها أو يُزالون منها دون لمس كود أو صلاحيات فردية. فحص `user.has_perm("courses.change_course")` يجيب بصدق سواء جاءت الصلاحية مباشرة أو عبر أي مجموعة ينتمي إليها المستخدم، و`user.get_all_permissions()` يعرض المجموع الكلي عند الحاجة للتدقيق. هذا هو مبدأ **أقل امتياز (`Least Privilege`)** عمليًا: كل دور يملك بالضبط ما يحتاجه عمله، ومراجعة دور واحد أيسر من مراجعة مئة مستخدم.',
      "علمان على المستخدم يحتاجان فهمًا دقيقًا لحدودهما: `is_staff` يعني فقط «يستطيع دخول لوحة الإدارة»، ولا يمنح أي صلاحية على النماذج بذاته؛ فموظف `is_staff` بلا صلاحيات يدخل الإدارة فيراها فارغة تقريبًا. و`is_superuser` يعني «يملك كل الصلاحيات ضمنيًا» فيتجاوز كل فحص `has_perm`، وهو مفتاح رئيسي لا يُمنح إلا لعدد ضئيل موثوق، ولا يُستخدم حسابًا يوميًا للعمل العادي. و`is_active=False` يعطّل الحساب فيمنع تسجيل الدخول أصلًا دون حذف بياناته، وهو أداة إيقاف حسابات مسيئة مع الحفاظ على سجلها. خلط هذه الأعلام بالصلاحيات — كمنح `is_staff` ظنًا أنه «دور محرر» — مصدر صلاحيات زائدة صامتة.",
      "لكن صلاحيات النموذج عامة بطبيعتها: `courses.change_course` تعني تعديل أي دورة، لا دوراتك أنت فقط. كثير من المنتجات تحتاج **تحكمًا على مستوى الكائن (`Object-Level Access Control`)**: الطالب يرى تسجيلاته هو، والمدرّس يعدّل دوراته هو. Django الأساسي لا يوفر صلاحيات لكل كائن جاهزة، والنمط القياسي هو **فحص الملكية** في العرض: تقييد الاستعلام نفسه بالمالك (`get_object_or_404(Course, pk=pk, instructor=request.user)`) فيعود `404` لمن لا يملك الكائن، دون تسريب حتى وجوده. هذا النمط يمنع ثغرة `IDOR` التي رأيتها في الدرس السابق. وحين تتعقد القواعد — مشاركة كائن مع مستخدمين بعينهم بصلاحيات متفاوتة — توجد حزم متخصصة مثل `django-guardian` تضيف صلاحيات لكل كائن، لكن لا تستدعها قبل أن تثبت الحاجة فعلًا؛ ففحص الملكية البسيط يغطي أغلب المنتجات. وفي القوالب، متغير `perms` يعرض صلاحيات المستخدم الحالي لإخفاء أزرار لا يحق له استخدامها، مع تذكّر أن إخفاء الزر تجربة استخدام، والحماية الحقيقية فحص الخادم في العرض دائمًا.",
    ],
    explanationEn: [
      "Authentication answers 'who are you?' and authorization answers 'what may you do?', and Django's permission system builds the second answer on one small clear unit: the **permission**, an allowance for one action on one model. When any model is created and migrated, Django automatically generates four default permissions—`add`, `change`, `delete`, and `view`—with codenames like `courses.add_course` and `courses.change_course` in `app_label.codename` form. These are exactly what the admin site respects: staff with only `view` see models without editing, and those with `change` edit without deleting. When your product needs richer actions than the four—publishing a course, approving a comment, exporting reports—you define **custom permissions** in the model's `Meta.permissions`; they are created with the next migration and treated exactly like the defaults in admin and checks.",
      "Granting permissions individually per user is a recipe for administrative chaos: a year later nobody knows why someone holds delete permission. The solution is **groups**: permission containers representing functional roles such as 'Content editors', 'Support', and 'Moderators'. Permissions are assigned to the group once, and users are added or removed without touching code or individual grants. `user.has_perm(\"courses.change_course\")` answers truthfully whether the permission came directly or through any group the user belongs to, and `user.get_all_permissions()` shows the full set when auditing. This is the **principle of least privilege** in practice: each role holds exactly what its work needs, and reviewing one role is easier than reviewing a hundred users.",
      "Two user flags need precise understanding of their limits: `is_staff` means only 'may enter the admin site' and grants no model permissions by itself; a staff user with no permissions enters the admin and sees it nearly empty. `is_superuser` means 'implicitly holds every permission', bypassing every `has_perm` check—a master key granted only to a tiny trusted few, never used as a daily working account. And `is_active=False` disables the account, preventing login entirely without deleting its data: the tool for suspending abusive accounts while preserving their record. Confusing these flags with permissions—granting `is_staff` imagining it is an 'editor role'—is a source of silent excess privilege.",
      "But model permissions are general by nature: `courses.change_course` means editing any course, not only yours. Many products need **object-level access control**: a student sees their own enrollments, an instructor edits their own courses. Core Django does not ship per-object permissions; the standard pattern is an **ownership check** in the view: scoping the query itself by owner (`get_object_or_404(Course, pk=pk, instructor=request.user)`), returning 404 to non-owners without even leaking the object's existence. This pattern prevents the IDOR flaw from the previous lesson. When rules grow complex—sharing an object with specific users at differing levels—specialized packages such as `django-guardian` add per-object permissions, but do not reach for them before the need is proven; simple ownership checks cover most products. In templates, the `perms` variable exposes the current user's permissions to hide buttons they may not use, remembering that hiding a button is user experience while the real protection is always the server-side check in the view.",
    ],
    sections: [
      {
        title: {
          ar: "صلاحيات مخصصة ومجموعات بوصفها أدوارًا",
          en: "Custom permissions and groups as roles",
        },
        paragraphs: {
          ar: [
            'عرّف الصلاحيات المخصصة حيث تنتمي دلاليًا: في `Meta.permissions` للنموذج المعني، بزوج (اسم رمزي، وصف مقروء). بعد `makemigrations` و`migrate` تظهر الصلاحية في لوحة الإدارة ضمن قائمة صلاحيات المستخدمين والمجموعات، وتصبح قابلة للفحص بـ`has_perm("courses.publish_course")`. اختر أسماء أفعال واضحة (`publish_course` و`approve_comment`) لا أسماء أدوار (`is_editor`)؛ فالصلاحية تصف فعلًا، والمجموعة تصف دورًا يجمع أفعالًا، والخلط بينهما يجعل النظام جامدًا عند أول إعادة تنظيم للفريق.',
            "إنشاء المجموعات وإسناد صلاحياتها عمل إداري يتم من لوحة الإدارة أو بأوامر وسكربتات إعداد (`Data Migration` أو أمر إداري مخصص) حتى تتكرر البيئات بلا عمل يدوي. النمط الاحترافي أن تُعرّف الأدوار الأساسية في هجرة بيانات أو سكربت تهيئة موثّق، فيحصل أي نشر جديد على «محررين» و«دعم» بصلاحياتهما الصحيحة فورًا. وبرمجيًا، إضافة مستخدم لمجموعة سطر واحد عبر علاقتها، وإزالته سطر واحد، دون أي تغيير في الكود الذي يفحص الصلاحيات.",
          ],
          en: [
            'Define custom permissions where they belong semantically: in the relevant model\'s `Meta.permissions`, as (codename, human-readable label) pairs. After `makemigrations` and `migrate`, the permission appears in the admin among user and group permissions and becomes checkable via `has_perm("courses.publish_course")`. Choose clear action names (`publish_course`, `approve_comment`), not role names (`is_editor`); a permission describes an action and a group describes a role bundling actions, and confusing them makes the system rigid at the first team reorganization.',
            "Creating groups and assigning their permissions is administrative work done in the admin or via setup scripts (a data migration or custom management command) so environments repeat without manual work. The professional pattern defines core roles in a data migration or documented setup script, so any fresh deployment immediately has 'Editors' and 'Support' with their correct permissions. Programmatically, adding a user to a group is one line through its relation, removing them is one line, with no change to the code checking permissions.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/models.py - custom permissions beside the model they govern
from django.db import models


class Course(models.Model):
    title = models.CharField(max_length=200)
    is_published = models.BooleanField(default=False)

    class Meta:
        permissions = [
            ("publish_course", "Can publish a course"),
            ("approve_comment", "Can approve a comment"),
        ]
        # Django also auto-creates: add_course, change_course,
        # delete_course, view_course with the first migration.


# One-time role setup (data migration or management command):
from django.contrib.auth.models import Group, Permission

editors, _ = Group.objects.get_or_create(name="Content editors")
for codename in ("add_course", "change_course", "view_course",
                 "publish_course", "approve_comment"):
    perm = Permission.objects.get(
        content_type__app_label="courses", codename=codename)
    editors.permissions.add(perm)
# Note: no delete_course - least privilege for the editor role.

# Granting a role is one line; revoking it is one line:
#   user.groups.add(editors)
#   user.groups.remove(editors)
#   user.has_perm("courses.publish_course")  # True via the group`,
          explanation: {
            ar: "صلاحيات أفعال مخصصة في النموذج، ومجموعة دور تجمعها بأقل امتياز؛ لاحظ غياب صلاحية الحذف عن دور المحررين عمدًا.",
            en: "Custom action permissions on the model and a role group bundling them with least privilege; note the deliberate absence of delete from the editors role.",
          },
          expectedOutput: `$ python manage.py makemigrations courses
Migrations for 'courses':
  courses/migrations/0002_alter_course_options.py
$ python manage.py migrate
  Applying courses.0002_alter_course_options... OK
>>> editor.has_perm("courses.publish_course")
True
>>> editor.has_perm("courses.delete_course")
False
>>> sorted(editor.get_all_permissions())
['courses.add_course', 'courses.approve_comment', 'courses.change_course',
 'courses.publish_course', 'courses.view_course']`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الصلاحية فعلًا والمجموعة دورًا",
            en: "Tip: name permissions as actions and groups as roles",
          },
          body: {
            ar: "صلاحية باسم `publish_course` تبقى مفهومة مهما تغيّرت فرق العمل، بينما صلاحية باسم `is_editor` تجمّد تنظيمًا لحظيًا داخل الكود. الأدوار تتغير باجتماع، والأفعال تتغير بتغيّر المنتج؛ افصل بينهما تعش مرتاحًا.",
            en: "A permission named `publish_course` stays meaningful however teams reorganize, while one named `is_editor` freezes a momentary org chart into code. Roles change in a meeting; actions change with the product. Separate them and live comfortably.",
          },
        },
      },
      {
        title: {
          ar: "فحص الصلاحية في العروض والقوالب",
          en: "Checking permissions in views and templates",
        },
        paragraphs: {
          ar: [
            'في العروض الدالية، مزخرف `@permission_required("courses.publish_course", raise_exception=True)` يفحص قبل تنفيذ العرض: فإن كان المستخدم مجهولًا وُجّه لتسجيل الدخول، وإن كان مسجلًا بلا الصلاحية رُفع `PermissionDenied` فيعود `403 Forbidden` صريح بدل توجيه مضلل لصفحة دخول هو فيها أصلًا. وللعروض الأصنافية يقوم `PermissionRequiredMixin` بالمهمة نفسها عبر خاصية `permission_required` التي تقبل صلاحية واحدة أو قائمة. وفي منطق متفرع داخل العرض، `request.user.has_perm(...)` يتيح قرارات أدق: إظهار بيانات إضافية للمشرفين داخل الصفحة نفسها مثلًا.',
            "في القوالب، متغير `perms` مرآة لصلاحيات المستخدم الحالي: `{% if perms.courses.publish_course %}` يظهر زر النشر لمن يملكه فقط. لكن احفظ القاعدة الذهبية: **إخفاء الزر ليس حماية**؛ فالمهاجم لا يستخدم واجهتك بل يرسل طلبًا مباشرًا إلى الرابط. الحماية الحقيقية فحص الخادم في العرض، وإخفاء الزر مجرد تجربة استخدام نظيفة تمنع إرباك من لا يملك الصلاحية. كل زر مخفي يجب أن يقابله فحص خادم، وكل فحص خادم يستحسن أن يقابله إخفاء زر.",
          ],
          en: [
            'In function views, the `@permission_required("courses.publish_course", raise_exception=True)` decorator checks before the view runs: anonymous users are redirected to login, while logged-in users without the permission get `PermissionDenied`, an explicit 403 instead of a misleading redirect to a login page they are already past. For class-based views, `PermissionRequiredMixin` does the same via a `permission_required` attribute accepting one permission or a list. For branching logic inside a view, `request.user.has_perm(...)` enables finer decisions, such as showing extra data to moderators within the same page.',
            "In templates, the `perms` variable mirrors the current user's permissions: `{% if perms.courses.publish_course %}` shows the publish button only to holders. But keep the golden rule: **hiding a button is not protection**; an attacker does not use your interface, they send a direct request to the URL. Real protection is the server-side check in the view, and hiding the button is merely clean user experience sparing non-holders confusion. Every hidden button must have a matching server check, and every server check deserves a matching hidden button.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - server-side permission checks (the real protection)
from django.contrib.auth.decorators import permission_required
from django.shortcuts import get_object_or_404, redirect
from django.views.decorators.http import require_POST

from .models import Course


@require_POST
@permission_required("courses.publish_course", raise_exception=True)
def publish_course(request, pk: int):
    course = get_object_or_404(Course, pk=pk)
    course.is_published = True
    course.save(update_fields=["is_published"])
    return redirect("course-detail", pk=course.pk)


# Class-based equivalent (deep dive next lesson):
#   class PublishCourseView(PermissionRequiredMixin, View):
#       permission_required = "courses.publish_course"

# templates/courses/detail.html - UX only, never the protection itself:
#   {% if perms.courses.publish_course and not course.is_published %}
#     <form method="post" action="{% url 'course-publish' course.pk %}">
#       {% csrf_token %}<button type="submit">Publish</button>
#     </form>
#   {% endif %}`,
          explanation: {
            ar: "فحص خادم صارم يعيد `403` لمن لا يملك الصلاحية، وزر مخفي في القالب لتجربة نظيفة؛ الحماية في العرض لا في الإخفاء.",
            en: "A strict server check returning 403 to non-holders, plus a hidden template button for clean UX; protection lives in the view, not the hiding.",
          },
          expectedOutput: `POST /courses/5/publish/   (editor with publish_course)
  -> 302 to /courses/5/, course now published
POST /courses/5/publish/   (student without the permission)
  -> 403 Forbidden
POST /courses/5/publish/   (guest)
  -> 302 /accounts/login/?next=/courses/5/publish/`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: كل فحص في القالب يقابله فحص في الخادم",
            en: "Security rule: every template check needs a server check",
          },
          body: {
            ar: "المهاجم يتجاوز واجهتك ويرسل الطلب مباشرة إلى الرابط بأدوات مثل `curl`. إن كان إخفاء الزر حمايتك الوحيدة، فلا حماية لديك. افحص الصلاحية في العرض دائمًا، واجعل القالب يعكس القرار لا يتخذه.",
            en: "An attacker bypasses your interface and sends the request straight to the URL with tools like `curl`. If hiding the button is your only protection, you have none. Always check the permission in the view, and let the template reflect the decision, not make it.",
          },
        },
      },
      {
        title: {
          ar: "التحكم على مستوى الكائن: فحص الملكية ضد `IDOR`",
          en: "Object-level control: ownership checks against IDOR",
        },
        paragraphs: {
          ar: [
            "صلاحية النموذج تجيب «هل تستطيع تعديل الدورات عمومًا؟» لكن سؤال المنتج غالبًا «هل تستطيع تعديل هذه الدورة بعينها؟». النمط القياسي في Django الأساسي هو تقييد الاستعلام بالمالك منذ البداية: بدل جلب الكائن بمعرّفه ثم فحص مالكه في خطوة قد تُنسى، اجعل المالك جزءًا من الاستعلام نفسه بـ`get_object_or_404(Course, pk=pk, instructor=request.user)`، فيستحيل بنيويًا أن يصل العرض إلى كائن غيره. الرد `404` لا `403` مقصود هنا: لا نؤكد للمهاجم حتى أن الكائن موجود، فلا يستطيع تعداد معرّفات صالحة من اختلاف الردود.",
            "حين يحتاج مشرفون استثناءً — يعدّلون أي دورة بينما المدرّس يعدّل دوراته فقط — اجمع الطبقتين بوعي: إن ملك المستخدم صلاحية النموذج العامة جلبت بلا قيد ملكية، وإلا قيّدت بالمالك. اكتب هذا القرار في دالة مساعدة واحدة مختبرة بدل تكراره متناثرًا في العروض، فالتفويض المتناثر هو حيث تختبئ الثغرات. وإن وصل منتجك إلى مشاركة كائنات مع مستخدمين محددين بدرجات متفاوتة (عرض فقط، تعليق، تحرير) فتلك إشارة حزمة صلاحيات لكل كائن مثل `django-guardian`، لا إشارة لاختراع جداول صلاحيات خاصة بك على عجل.",
          ],
          en: [
            "A model permission answers 'may you edit courses in general?', but the product question is usually 'may you edit this specific course?'. The standard pattern in core Django is scoping the query by owner from the start: instead of fetching by id then checking the owner in a step that might be forgotten, make the owner part of the query itself with `get_object_or_404(Course, pk=pk, instructor=request.user)`, so it becomes structurally impossible for the view to reach someone else's object. The 404 rather than 403 is deliberate: we do not even confirm to an attacker that the object exists, so they cannot enumerate valid ids from differing responses.",
            "When moderators need an exception—editing any course while instructors edit only their own—combine the layers deliberately: if the user holds the general model permission, fetch unscoped; otherwise scope by owner. Write this decision in one tested helper instead of scattering it across views, because scattered authorization is where holes hide. And if your product reaches sharing objects with specific users at graded levels (view, comment, edit), that is the signal for a per-object permissions package such as `django-guardian`, not for hastily inventing your own permission tables.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - ownership scoping: IDOR-proof by construction
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render

from .forms import CourseForm
from .models import Course


def editable_course_or_404(user, pk: int) -> Course:
    """One tested place for the authorization decision:
    holders of the general permission edit any course;
    everyone else only their own (others get 404, not 403)."""
    if user.has_perm("courses.change_course"):
        return get_object_or_404(Course, pk=pk)
    return get_object_or_404(Course, pk=pk, instructor=user)


@login_required
def edit_course(request, pk: int):
    course = editable_course_or_404(request.user, pk)
    form = CourseForm(request.POST or None, instance=course)
    if request.method == "POST" and form.is_valid():
        form.save()
        return redirect("course-detail", pk=course.pk)
    return render(request, "courses/edit.html",
                  {"form": form, "course": course})


# Instructor A edits own course 5        -> 200
# Instructor A tries B's course 9        -> 404 (existence not leaked)
# Moderator with change_course edits 9   -> 200`,
          explanation: {
            ar: "قرار تفويض واحد في دالة مختبرة يجمع صلاحية النموذج وفحص الملكية، ورد `404` لا يسرّب وجود كائنات الغير.",
            en: "One authorization decision in a tested helper combining model permission and ownership check, with 404 leaking nothing about others' objects.",
          },
          expectedOutput: `GET /courses/5/edit/   (owner instructor)
  -> 200 edit form
GET /courses/9/edit/   (different instructor, no general permission)
  -> 404 Not Found
GET /courses/9/edit/   (moderator with courses.change_course)
  -> 200 edit form`,
        },
        table: {
          title: {
            ar: "طبقات التحكم في الوصول: أي سؤال تجيب عنه كل طبقة",
            en: "Access-control layers: which question each layer answers",
          },
          headers: {
            ar: ["الطبقة", "السؤال", "الأداة في Django"],
            en: ["Layer", "The question", "The Django tool"],
          },
          rows: [
            {
              cellsAr: [
                "المصادقة",
                "هل سجّلت الدخول أصلًا؟",
                "`@login_required` و`LoginRequiredMixin`",
              ],
              cellsEn: [
                "Authentication",
                "Are you logged in at all?",
                "`@login_required` and `LoginRequiredMixin`",
              ],
            },
            {
              cellsAr: [
                "صلاحية النموذج",
                "هل تستطيع هذا الفعل على هذا النوع عمومًا؟",
                "`has_perm` و`@permission_required` والمجموعات",
              ],
              cellsEn: [
                "Model permission",
                "May you perform this action on this type in general?",
                "`has_perm`, `@permission_required`, and groups",
              ],
            },
            {
              cellsAr: [
                "ملكية الكائن",
                "هل هذا الكائن بعينه لك أو مشارك معك؟",
                "تقييد الاستعلام بالمالك ورد `404` لغيره",
              ],
              cellsEn: [
                "Object ownership",
                "Is this specific object yours or shared with you?",
                "Owner-scoped queries returning 404 to others",
              ],
            },
            {
              cellsAr: [
                "أعلام الإدارة",
                "هل تدخل لوحة الإدارة؟ هل أنت مشرف عام؟",
                "`is_staff` للدخول، و`is_superuser` لكل شيء",
              ],
              cellsEn: [
                "Admin flags",
                "May you enter the admin? Are you a superuser?",
                "`is_staff` for entry, `is_superuser` for everything",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `404` أم `403` لغير المالك؟",
            en: "Note: 404 or 403 for non-owners?",
          },
          body: {
            ar: "للكائنات الخاصة (تسجيلات، مسودات، فواتير) ردّ بـ`404` حتى لا تؤكد وجودها لمن يخمّن المعرّفات. وللصفحات العامة المعروفة الوجود (لوحة مشرف) ردّ بـ`403` الصريح فهو أوضح للمستخدم الشرعي وأسهل في التتبع.",
            en: "For private objects (enrollments, drafts, invoices) answer 404 so you never confirm existence to id-guessers. For known public pages (a moderator panel) answer explicit 403—it is clearer for legitimate users and easier to trace.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "منح `is_staff` ظنًا أنه دور محرر",
          en: "Granting `is_staff` imagining it is an editor role",
        },
        body: {
          ar: "`is_staff` يفتح باب لوحة الإدارة فقط ولا يمنح أي صلاحية نموذج؛ المحرر يحتاج مجموعة بصلاحيات `add` و`change` و`view` على نماذجه. الخلط ينتج إما إدارة فارغة محبطة أو منحًا تعويضيًا مفرطًا لاحقًا.",
          en: "`is_staff` only opens the admin door and grants no model permissions; an editor needs a group with `add`, `change`, and `view` on their models. The confusion yields either a frustrating empty admin or compensating over-grants later.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "الحماية بإخفاء الأزرار فقط",
          en: "Protecting by hiding buttons only",
        },
        body: {
          ar: "زر مخفي في القالب لا يمنع طلبًا مباشرًا إلى الرابط. كل فعل حسّاس يحتاج فحص صلاحية أو ملكية في العرض على الخادم؛ القالب يعكس القرار لتجربة نظيفة ولا يتخذه أبدًا.",
          en: "A hidden template button does not stop a direct request to the URL. Every sensitive action needs a permission or ownership check in the server-side view; the template reflects the decision for clean UX and never makes it.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "استخدام حساب `is_superuser` للعمل اليومي",
          en: "Using an `is_superuser` account for daily work",
        },
        body: {
          ar: "المشرف العام يتجاوز كل فحص صلاحية، فخطأ واحد أو جلسة مسروقة منه كارثة كاملة، ولن تكتشف أبدًا أن صلاحيات فريقك ناقصة لأن حسابك يرى كل شيء. اعمل بحساب عادي بأدوار حقيقية واحتفظ بالمشرف للطوارئ.",
          en: "A superuser bypasses every permission check, so one mistake or a stolen session is a total disaster, and you will never discover your team's missing permissions because your account sees everything. Work with a normal account holding real roles and keep the superuser for emergencies.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أدوار منصة تعليمية بثلاث مجموعات",
          en: "Learning-platform roles with three groups",
        },
        prompt: {
          ar: "عرّف صلاحية مخصصة `publish_course` على نموذج الدورة، وأنشئ مجموعات «محررون» و«مشرفون» و«دعم» بصلاحيات أقل امتياز لكل منها، واكتب سكربت تهيئة قابلًا لإعادة التشغيل ينشئها، ثم تحقق بـ`has_perm` من حدود كل دور.",
          en: "Define a custom `publish_course` permission on the course model, create 'Editors', 'Moderators', and 'Support' groups with least-privilege permissions each, write a re-runnable setup script creating them, and verify each role's boundaries with `has_perm`.",
        },
        requirements: {
          ar: [
            "المحررون: إضافة وتعديل وعرض ونشر دون حذف.",
            "المشرفون: عرض واعتماد تعليقات دون نشر أو حذف دورات.",
            "الدعم: عرض فقط على الدورات والمستخدمين.",
            "السكربت آمن عند إعادة التشغيل (`get_or_create`).",
          ],
          en: [
            "Editors: add, change, view, publish—no delete.",
            "Moderators: view and approve comments—no publish or course delete.",
            "Support: view-only on courses and users.",
            "The script is safe to re-run (`get_or_create`).",
          ],
        },
        hint: {
          ar: "اجلب الصلاحية بـ`Permission.objects.get(content_type__app_label=..., codename=...)`؛ واسم تطبيق المستخدمين هو `auth` حتى مع نموذج مخصص.",
          en: "Fetch permissions via `Permission.objects.get(content_type__app_label=..., codename=...)`; the user model's app label is `auth` even with a custom model.",
        },
        solution: {
          language: "python",
          code: `# accounts/management/commands/setup_roles.py
from django.contrib.auth.models import Group, Permission
from django.core.management.base import BaseCommand

ROLES = {
    "Editors": [("courses", "add_course"), ("courses", "change_course"),
                ("courses", "view_course"), ("courses", "publish_course")],
    "Moderators": [("courses", "view_course"),
                   ("courses", "approve_comment")],
    "Support": [("courses", "view_course"), ("auth", "view_user")],
}


class Command(BaseCommand):
    help = "Create/update platform role groups (idempotent)."

    def handle(self, *args, **options):
        for name, wanted in ROLES.items():
            group, _ = Group.objects.get_or_create(name=name)
            perms = [
                Permission.objects.get(
                    content_type__app_label=app, codename=code)
                for app, code in wanted
            ]
            group.permissions.set(perms)  # exact set: revokes extras too
            self.stdout.write(f"{name}: {len(perms)} permissions")


# Verify:
#   editor.has_perm("courses.publish_course")   -> True
#   editor.has_perm("courses.delete_course")    -> False
#   support.has_perm("courses.change_course")   -> False`,
          explanation: {
            ar: "أدوار موثّقة في كود قابل لإعادة التشغيل، و`permissions.set` يجعل المجموعة مطابقة للتعريف تمامًا فيلغي أي منح زائد تسلل يدويًا.",
            en: "Roles documented in re-runnable code, and `permissions.set` makes each group match its definition exactly, revoking any manual extra grants that crept in.",
          },
        },
      },
      {
        title: {
          ar: "عرض تعديل محمي بالملكية والصلاحية معًا",
          en: "An edit view protected by ownership and permission together",
        },
        prompt: {
          ar: "اكتب عرض تعديل دورة يجمع الطبقات: دخول إلزامي، مالك يعدّل دورته، حامل صلاحية `change_course` يعدّل أي دورة، وغيرهما يتلقى `404`. غطِّ الحالات الثلاث باختبارات أو تحقق يدوي موثّق.",
          en: "Write a course edit view combining the layers: login required, owners edit their own course, holders of `change_course` edit any course, everyone else gets 404. Cover the three cases with tests or documented manual verification.",
        },
        requirements: {
          ar: [
            "قرار التفويض في دالة مساعدة واحدة لا متناثرًا في العرض.",
            "رد `404` لغير المالك دون تسريب وجود الدورة.",
            "زر التعديل في القالب يظهر فقط لمن سيجتاز فحص الخادم.",
          ],
          en: [
            "The authorization decision in one helper, not scattered in the view.",
            "404 for non-owners without leaking the course's existence.",
            "The edit button in the template shown only to those who would pass the server check.",
          ],
        },
        hint: {
          ar: "في القالب لا تستطيع فحص الملكية بـ`perms` وحده؛ قارن `course.instructor_id` بـ`user.id` أو مرّر علمًا محسوبًا من العرض.",
          en: "In the template `perms` alone cannot check ownership; compare `course.instructor_id` with `user.id`, or pass a computed flag from the view.",
        },
        solution: {
          language: "python",
          code: `# courses/views.py
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render

from .forms import CourseForm
from .models import Course


def can_edit(user, course) -> bool:
    return (user.has_perm("courses.change_course")
            or course.instructor_id == user.id)


@login_required
def edit_course(request, pk: int):
    # Fetch scoped first for owners; permission holders fetch any.
    if request.user.has_perm("courses.change_course"):
        course = get_object_or_404(Course, pk=pk)
    else:
        course = get_object_or_404(Course, pk=pk, instructor=request.user)
    form = CourseForm(request.POST or None, instance=course)
    if request.method == "POST" and form.is_valid():
        form.save()
        return redirect("course-detail", pk=course.pk)
    return render(request, "courses/edit.html",
                  {"form": form, "course": course})


# detail view passes:  "can_edit": can_edit(request.user, course)
# template:            {% if can_edit %} ... edit button ... {% endif %}
#
# Cases: owner -> 200 | other instructor -> 404 | moderator -> 200`,
          explanation: {
            ar: "طبقات واضحة: مصادقة بالمزخرف، وتفويض بقرار واحد، وقالب يعكس القرار بعلم محسوب لا يعيد اختراعه.",
            en: "Clear layers: authentication via the decorator, authorization via one decision, and a template reflecting it with a computed flag instead of reinventing it.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل نموذج يولّد أربع صلاحيات افتراضية، والصلاحيات المخصصة في `Meta.permissions` تغطي أفعال منتجك الأغنى.",
      "المجموعات أدوار وظيفية تُدار بلا كود؛ امنح الصلاحية للدور لا للفرد، وبأقل امتياز ممكن.",
      "`is_staff` باب الإدارة فقط، و`is_superuser` مفتاح رئيسي للطوارئ لا حساب عمل يومي.",
      "فحص الخادم في العرض هو الحماية، وإخفاء الزر في القالب تجربة استخدام تعكس القرار فقط.",
      "صلاحية النموذج عامة وفحص الملكية خاص بالكائن؛ تقييد الاستعلام بالمالك ورد `404` يهزم `IDOR`.",
    ],
    takeawaysEn: [
      "Every model generates four default permissions, and custom permissions in `Meta.permissions` cover your product's richer actions.",
      "Groups are functional roles managed without code; grant permissions to roles, not individuals, with least privilege.",
      "`is_staff` is only the admin door, and `is_superuser` is an emergency master key, not a daily account.",
      "The server check in the view is the protection; hiding the template button is UX reflecting the decision only.",
      "Model permissions are general and ownership checks are per-object; owner-scoped queries with 404 defeat IDOR.",
    ],
    glossary: [
      {
        term: "Authorization",
        definition: {
          ar: "تحديد ما يحق للمستخدم المصادَق فعله: الصلاحيات والأدوار وملكية الكائنات.",
          en: "Deciding what an authenticated user may do: permissions, roles, and object ownership.",
        },
      },
      {
        term: "Permission",
        definition: {
          ar: "إذن بفعل واحد على نموذج واحد بصيغة `app_label.codename`، افتراضيًا أو مخصصًا.",
          en: "Allowance for one action on one model in `app_label.codename` form, default or custom.",
        },
      },
      {
        term: "Group",
        definition: {
          ar: "حاوية صلاحيات تمثل دورًا وظيفيًا؛ يُسند المستخدمون إليها بدل منحهم صلاحيات فردية.",
          en: "A permission container representing a functional role; users join it instead of receiving individual grants.",
        },
      },
      {
        term: "Least Privilege",
        definition: {
          ar: "مبدأ منح كل دور بالضبط ما يحتاجه عمله ولا شيء زائدًا، تقليلًا لأثر الخطأ والاختراق.",
          en: "Granting each role exactly what its work needs and nothing more, limiting the blast radius of mistakes and breaches.",
        },
      },
      {
        term: "IDOR",
        definition: {
          ar: "ثغرة وصول مستخدم مسجل إلى كائن غيره بتغيير معرّفه في الرابط لغياب فحص الملكية.",
          en: "A flaw where a logged-in user reaches another's object by changing its id in the URL, absent ownership checks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# access-control-demo.py - permissions, groups, ownership layers
# (pure-Python simulation of Django's model; no Django needed to run)


class User:
    def __init__(self, name, groups=(), is_superuser=False):
        self.name = name
        self.groups = set(groups)
        self.is_superuser = is_superuser

    def has_perm(self, perm: str) -> bool:
        if self.is_superuser:
            return True
        return any(perm in GROUP_PERMISSIONS[g] for g in self.groups)


GROUP_PERMISSIONS = {
    "Editors": {"courses.add_course", "courses.change_course",
                "courses.view_course", "courses.publish_course"},
    "Support": {"courses.view_course"},
}

editor = User("layla", groups=["Editors"])
support = User("omar", groups=["Support"])
admin = User("sara", is_superuser=True)

print("editor can publish:", editor.has_perm("courses.publish_course"))
print("editor can delete: ", editor.has_perm("courses.delete_course"))
print("support can change:", support.has_perm("courses.change_course"))
print("superuser anything:", admin.has_perm("courses.delete_course"))


# Object-level layer: ownership check on top of model permissions.
def can_edit_course(user: User, course: dict) -> bool:
    return (user.has_perm("courses.change_course")
            or course["instructor"] == user.name)


course = {"id": 9, "instructor": "sara"}
print("owner sara edits:  ", can_edit_course(User("sara"), course))
print("stranger edits:    ", can_edit_course(User("mallory"), course))
print("editor edits any:  ", can_edit_course(editor, course))

# Output:
# editor can publish: True
# editor can delete:  False
# support can change: False
# superuser anything: True
# owner sara edits:   True
# stranger edits:     False
# editor edits any:   True`,
    quiz: [
      {
        questionAr:
          "موظف جديد يحتاج تعديل الدورات ونشرها دون حذفها. ما الإعداد الصحيح بأقل امتياز؟",
        questionEn:
          "A new employee needs to edit and publish courses without deleting them. What is the correct least-privilege setup?",
        optionsAr: [
          "منحه `is_superuser` لأنه الأسرع",
          "منحه `is_staff` فقط فهو يعني دور محرر",
          "إضافته إلى مجموعة «محررون» تحمل `add` و`change` و`view` و`publish_course` دون `delete`، مع `is_staff` إن احتاج دخول الإدارة",
          "منحه كل الصلاحيات فرديًا ثم سحب الحذف لاحقًا عند الحاجة",
        ],
        optionsEn: [
          "Grant `is_superuser` because it is fastest",
          "Grant only `is_staff`, since it means editor role",
          "Add them to an 'Editors' group holding `add`, `change`, `view`, and `publish_course` without `delete`, plus `is_staff` if they need admin entry",
          "Grant all permissions individually, then revoke delete later if needed",
        ],
        answer: 2,
        explanationAr:
          "المجموعة الدور بأقل امتياز هي النمط الصحيح؛ المشرف العام مفرط خطِر، و`is_staff` وحده لا يمنح صلاحيات نماذج، والمنح الفردي الشامل فوضى مؤجلة.",
        explanationEn:
          "A least-privilege role group is the correct pattern; superuser is dangerously excessive, `is_staff` alone grants no model permissions, and blanket individual grants are deferred chaos.",
      },
      {
        questionAr:
          "زر «نشر» مخفي في القالب عمن لا يملك الصلاحية، لكن العرض نفسه بلا أي فحص. طالب أرسل طلب `POST` مباشرًا إلى رابط النشر فنجح. ما الدرس؟",
        questionEn:
          "The 'Publish' button is hidden in the template from non-holders, but the view itself has no check. A student sent a direct POST to the publish URL and succeeded. What is the lesson?",
        optionsAr: [
          "إخفاء الزر ليس حماية؛ الحماية فحص صلاحية على الخادم في العرض مثل `@permission_required`، والقالب يعكس القرار فقط",
          "يجب إخفاء الرابط من شريط العنوان أيضًا",
          "يجب تغيير اسم الرابط إلى اسم سري لا يعرفه الطلاب",
          "المشكلة في المتصفح الذي سمح بالطلب المباشر",
        ],
        optionsEn: [
          "Hiding a button is not protection; protection is a server-side permission check in the view such as `@permission_required`, and the template only reflects the decision",
          "The URL must also be hidden from the address bar",
          "The route name should be changed to a secret students cannot guess",
          "The problem is the browser allowing direct requests",
        ],
        answer: 0,
        explanationAr:
          "الأمان بالغموض وإخفاء الروابط ليسا حماية؛ أي رابط معروف أو مخمّن يُطلب مباشرة، والفحص الخادمي وحده يقرر.",
        explanationEn:
          "Security through obscurity and hidden URLs is not protection; any known or guessed URL can be requested directly, and only the server-side check decides.",
      },
      {
        questionAr:
          "مدرّس يملك صلاحية `courses.change_course` ضمن مجموعة المحررين، لكن منتجك يريد أن يعدّل كل مدرّس دوراته فقط بينما المشرفون يعدّلون الكل. ما التصميم الصحيح؟",
        questionEn:
          "An instructor holds `courses.change_course` via the editors group, but your product wants each instructor to edit only their own courses while moderators edit all. What is the right design?",
        optionsAr: [
          "سحب الصلاحية من الجميع والاعتماد على إخفاء الأزرار",
          "جمع الطبقتين: من يملك صلاحية عامة مخصصة للمشرفين يعدّل أي دورة، وغيره يُقيَّد استعلامه بملكيته فيعود `404` لدورات الغير؛ مع مراجعة منح `change_course` للمدرّسين أصلًا",
          "إنشاء نموذج دورة منفصل لكل مدرّس",
          "منع المدرّسين من تسجيل الدخول خارج أوقات العمل",
        ],
        optionsEn: [
          "Revoke the permission from everyone and rely on hidden buttons",
          "Combine the layers: holders of a moderator-only general permission edit any course, others get owner-scoped queries returning 404 for others' courses; and review granting `change_course` to instructors at all",
          "Create a separate course model per instructor",
          "Block instructors from logging in outside working hours",
        ],
        answer: 1,
        explanationAr:
          "صلاحية النموذج عامة بطبيعتها فلا تعبّر عن «دوراتي فقط»؛ فحص الملكية هو الطبقة الخاصة بالكائن، ومنح العامة للمدرّسين يناقض القصد فيُراجَع.",
        explanationEn:
          "Model permissions are inherently general and cannot express 'only my courses'; the ownership check is the per-object layer, and granting the general permission to instructors contradicts the intent and should be reviewed.",
      },
      {
        questionAr:
          "مستخدم `is_staff=True` دخل لوحة الإدارة فوجدها شبه فارغة لا نماذج فيها. ما التفسير والإصلاح؟",
        questionEn:
          "A user with `is_staff=True` entered the admin and found it nearly empty with no models. What is the explanation and fix?",
        optionsAr: [
          "لوحة الإدارة معطلة ويجب إعادة تثبيت Django",
          "يجب منحه `is_superuser` ليرى النماذج",
          "يجب تسجيل النماذج في الإدارة من جديد لكل مستخدم",
          "`is_staff` يفتح باب الإدارة فقط دون أي صلاحية نماذج؛ الإصلاح منحه عبر مجموعة صلاحيات `view`/`change` على النماذج التي يعمل عليها",
        ],
        optionsEn: [
          "The admin is broken and Django must be reinstalled",
          "He must be granted `is_superuser` to see models",
          "Models must be re-registered in the admin for each user",
          "`is_staff` only opens the admin door with no model permissions; the fix is granting `view`/`change` on his working models via a group",
        ],
        answer: 3,
        explanationAr:
          "الإدارة تعرض لكل موظف ما تسمح به صلاحياته فقط، وهذا سلوك صحيح لا عطل؛ المشرف العام حل مفرط، وتسجيل النماذج عام لا لكل مستخدم.",
        explanationEn:
          "The admin shows each staff member only what their permissions allow—correct behavior, not a breakdown; superuser is an excessive fix, and model registration is global, not per user.",
      },
    ],
  },
  {
    slug: "django-class-based-views-mixins",
    titleAr:
      "العروض الأصنافية والعروض العامة للتحرير والخلائط (`Class-Based Views & Mixins`)",
    titleEn: "Class-based views, generic editing views, and mixins",
    summaryAr:
      "الانتقال من العروض الدالية (`Function-Based Views`) إلى الأصنافية (`Class-Based Views`) في Django 5.x دون فقدان الوضوح: آلية `as_view()` وتوزيع المناهج (`dispatch`)، العروض العامة (`Generic Views`) مثل `ListView` و`DetailView` و`CreateView` و`UpdateView` و`DeleteView` و`FormView` واتفاقياتها في أسماء القوالب والسياق، نقاط التجاوز الآمنة مثل `get_queryset` و`get_context_data` و`form_valid`، الخلائط (`Mixins`) مثل `LoginRequiredMixin` و`PermissionRequiredMixin` و`UserPassesTestMixin` وترتيب الوراثة الحاكم، ومتى تبقى الدالة البسيطة هي الاختيار الأفضل.",
    summaryEn:
      "Moving from function-based views to class-based views in Django 5.x without losing clarity: the `as_view()` mechanism and method dispatch; generic views such as `ListView`, `DetailView`, `CreateView`, `UpdateView`, `DeleteView`, and `FormView` with their template and context conventions; safe override points like `get_queryset`, `get_context_data`, and `form_valid`; mixins such as `LoginRequiredMixin`, `PermissionRequiredMixin`, and `UserPassesTestMixin` with governing inheritance order; and when a simple function remains the better choice.",
    duration: "120 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/class-based-views/",
    prerequisitesAr: [
      "العروض الدالية والروابط والقوالب والنماذج من الوحدة الأولى، وعرض نموذج كامل بـ`GET` و`POST`.",
      "أساسيات أصناف Python: الوراثة وتجاوز المناهج واستدعاء `super()`.",
      "درسا المصادقة والصلاحيات: `login_required` و`permission_required` في صورتهما الدالية.",
    ],
    prerequisitesEn: [
      "Function views, URLs, templates, and forms from Unit 1, including a complete GET/POST form view.",
      "Python class basics: inheritance, method overriding, and calling `super()`.",
      "The auth and permissions lessons: `login_required` and `permission_required` in their function form.",
    ],
    objectivesAr: [
      "شرح آلية العرض الأصنافي: `as_view()` تنشئ نسخة لكل طلب و`dispatch` توزّع على مناهج `get` و`post`.",
      "استخدام العروض العامة للقوائم والتفاصيل والإنشاء والتحديث والحذف باتفاقياتها الافتراضية وتخصيصها بخصائص لا بنسخ كود.",
      "تجاوز نقاط التخصيص الآمنة: `get_queryset` للعزل والترشيح، و`get_context_data` للسياق، و`form_valid` لما بعد الحفظ.",
      "تركيب الخلائط (`Mixins`) للمصادقة والصلاحية وفحص الملكية بترتيب وراثة صحيح يسبق صنف العرض.",
      "اتخاذ قرار واعٍ بين عرض دالي وأصنافي بحسب بساطة المنطق وقابلية إعادة الاستخدام.",
    ],
    objectivesEn: [
      "Explain the class-based view mechanism: `as_view()` creates an instance per request and `dispatch` routes to `get` and `post` methods.",
      "Use generic views for lists, details, creation, update, and deletion with their default conventions, customized via attributes rather than copied code.",
      "Override the safe customization points: `get_queryset` for scoping and filtering, `get_context_data` for context, and `form_valid` for post-save logic.",
      "Compose mixins for authentication, permission, and ownership checks in correct inheritance order preceding the view class.",
      "Decide deliberately between function and class views based on logic simplicity and reusability.",
    ],
    explanationAr: [
      "العرض الدالي الذي كتبته في الوحدة الأولى واضح ومباشر، لكن لاحظ كم يتكرر: عرض قائمة يجلب كائنات ويرسم قالبًا، وعرض تفاصيل يجلب كائنًا أو `404`، وعرض إنشاء يعرض نموذجًا في `GET` ويحفظ ويوجّه في `POST` صالح ويعيد العرض مع الأخطاء في غير الصالح. هذه أنماط مستقرة كتبها كل مشروع Django ألف مرة، و**العروض الأصنافية (`Class-Based Views`)** هي إجابة الإطار: أصناف ترث سلوكًا جاهزًا وتخصّصه بخصائص ومناهج صغيرة بدل إعادة كتابة الهيكل. الآلية بسيطة: في الروابط تستدعي `CourseListView.as_view()` فتُنشأ دالة عرض تنشئ نسخة جديدة من الصنف لكل طلب (فلا حالة مشتركة بين الطلبات) وتستدعي `dispatch` التي توزّع بحسب منهج `HTTP` إلى `get()` أو `post()` أو تعيد `405` لمنهج غير مدعوم. فهم هذه الآلية يزيل رهبة «السحر»؛ لا سحر، بل وراثة وتوزيع مناهج.",
      "**العروض العامة (`Generic Views`)** في `django.views.generic` تغطي الأنماط الشائعة: `TemplateView` لصفحة قالب بسيطة، و`ListView` لقائمة كائنات مع ترقيم صفحات (`Pagination`) جاهز عبر `paginate_by`، و`DetailView` لكائن واحد بمعرّفه أو `slug`، و`FormView` لنموذج لا يرتبط بنموذج بيانات، وثلاثي التحرير `CreateView` و`UpdateView` و`DeleteView` الذي يدير دورة النموذج والحفظ والتوجيه. قوتها في **الاتفاقيات (`Conventions`)**: `ListView` على نموذج `Course` يبحث عن قالب `courses/course_list.html` ويضع القائمة في السياق باسم `course_list` و`object_list`، و`DetailView` يضع الكائن باسم `course` و`object`؛ فإن وافقت الاتفاقية كتبت أسطرًا معدودة، وإن خالفتها خصّصت بـ`template_name` و`context_object_name`. وفي عروض التحرير، `fields` أو `form_class` يحدد النموذج، و`success_url` وجهة ما بعد النجاح (غالبًا `reverse_lazy` لأن الروابط لم تُحمّل بعد عند تعريف الصنف)، و`get_absolute_url` على النموذج نفسه بديل أنيق تستخدمه العروض تلقائيًا.",
      "التخصيص العميق يتم بتجاوز مناهج محددة لا بإعادة كتابة العرض: `get_queryset()` لتقييد القائمة بالمستخدم الحالي أو ترشيحها بمعاملات الرابط — وهي نقطة عزل البيانات الحاسمة أمنيًا في `ListView` و`UpdateView` و`DeleteView` على السواء، إذ تقييدها بالمالك يجعل كائنات الغير `404` كما في الدرس السابق — و`get_context_data()` لإضافة بيانات سياق إضافية مع استدعاء `super()` أولًا، و`form_valid()` لتنفيذ منطق بعد نجاح النموذج وقبل الحفظ أو بعده مثل إسناد المالك الحالي `form.instance.instructor = self.request.user` ثم استدعاء `super().form_valid(form)`، و`get_success_url()` لوجهة ديناميكية تعتمد على الكائن المحفوظ. القاعدة: تجاوز أصغر منهج يغطي حاجتك، واستدعِ `super()` دائمًا ما لم تقصد استبدال السلوك كاملًا بوعي، فأغلب أخطاء العروض الأصنافية تجاوزٌ نسي `super()` أو تجاوزٌ للمنهج الخطأ.",
      "**الخلائط (`Mixins`)** أصناف صغيرة تضيف سلوكًا عرضيًا عبر الوراثة المتعددة: `LoginRequiredMixin` يفرض تسجيل الدخول، و`PermissionRequiredMixin` يفرض صلاحية، و`UserPassesTestMixin` يفرض اختبارًا مخصصًا تكتبه في `test_func()` مثل فحص الملكية. قاعدتان حاكمتان: الخليط يسبق صنف العرض في قائمة الوراثة دائمًا (`class EditView(LoginRequiredMixin, UpdateView)`) لأن ترتيب حل المناهج (`MRO`) يمرّ بالخلائط أولًا فتفحص قبل أن يعمل العرض، وعند تركيب خلائط عدة رتّبها من الأعم إلى الأخص. وبهذا يصبح عرض «تعديل دورتي» من الدرس السابق أسطرًا معدودة تجمع العزل والصلاحية والتحرير. لكن لا تبالغ: عرض بمنطق فريد معقد أو خطوات متفرعة كثيرة قد يبقى أوضح كدالة صريحة تقرأ من الأعلى إلى الأسفل؛ العروض الأصنافية تتألق في الأنماط القياسية وإعادة الاستخدام، والدوال تتألق في المنطق الخاص الواحد. المهندس الجيد يعرف كليهما ويختار بوعي لا بتعصب.",
    ],
    explanationEn: [
      "The function view you wrote in Unit 1 is clear and direct, but notice how much repeats: a list view fetching objects and rendering a template, a detail view fetching one object or 404, a create view showing a form on GET, saving and redirecting on valid POST, re-rendering with errors otherwise. These are stable patterns every Django project has written a thousand times, and **class-based views** are the framework's answer: classes inheriting ready behavior, customized with small attributes and methods instead of rewriting the skeleton. The mechanism is simple: in URLs you call `CourseListView.as_view()`, producing a view function that creates a fresh class instance per request (so no state is shared between requests) and calls `dispatch`, which routes by HTTP method to `get()` or `post()`, or returns 405 for an unsupported method. Understanding this mechanism removes the fear of 'magic'; there is no magic, only inheritance and method dispatch.",
      "**Generic views** in `django.views.generic` cover the common patterns: `TemplateView` for a simple template page, `ListView` for object lists with ready pagination via `paginate_by`, `DetailView` for one object by id or slug, `FormView` for a form not bound to a model, and the editing trio `CreateView`, `UpdateView`, and `DeleteView` managing the form-save-redirect cycle. Their power is **conventions**: a `ListView` on the `Course` model looks for template `courses/course_list.html` and puts the list in context as `course_list` and `object_list`; `DetailView` puts the object as `course` and `object`. Follow the convention and you write a handful of lines; deviate and you customize with `template_name` and `context_object_name`. In editing views, `fields` or `form_class` defines the form, `success_url` the post-success destination (usually `reverse_lazy`, since URLs are not loaded yet when the class is defined), and `get_absolute_url` on the model itself is an elegant alternative the views use automatically.",
      "Deep customization happens by overriding specific methods, not rewriting the view: `get_queryset()` to scope the list to the current user or filter by URL parameters—and it is the security-critical data-isolation point in `ListView`, `UpdateView`, and `DeleteView alike, since owner-scoping it makes others' objects 404 as in the previous lesson; `get_context_data()` to add extra context, calling `super()` first; `form_valid()` for logic after form success, such as assigning the current owner with `form.instance.instructor = self.request.user` then calling `super().form_valid(form)`; and `get_success_url()` for a dynamic destination depending on the saved object. The rule: override the smallest method covering your need, and always call `super()` unless you consciously intend to replace behavior wholesale—most class-based view bugs are overrides that forgot `super()` or overrode the wrong method.",
      "**Mixins** are small classes adding cross-cutting behavior through multiple inheritance: `LoginRequiredMixin` enforces login, `PermissionRequiredMixin` enforces a permission, and `UserPassesTestMixin` enforces a custom test you write in `test_func()`, such as an ownership check. Two governing rules: the mixin always precedes the view class in the inheritance list (`class EditView(LoginRequiredMixin, UpdateView)`) because method resolution order passes through mixins first so they check before the view runs, and when composing several mixins order them from most general to most specific. With that, the previous lesson's 'edit my course' view becomes a handful of lines combining isolation, permission, and editing. But do not overdo it: a view with unique complex logic or many branching steps may stay clearer as an explicit function read top to bottom; class views shine at standard patterns and reuse, functions at one-off special logic. A good engineer knows both and chooses deliberately, not dogmatically.",
    ],
    sections: [
      {
        title: {
          ar: "عروض القائمة والتفاصيل باتفاقياتها الافتراضية",
          en: "List and detail views with their default conventions",
        },
        paragraphs: {
          ar: [
            "قارن عرض قائمة داليًا من الوحدة الأولى بنظيره الأصنافي: خصائص معدودة تحل محل جلب وترقيم ورسم يدوي. `model` و`paginate_by` و`context_object_name` تكفي لقائمة مرقّمة الصفحات، ويضيف `get_queryset()` ترشيحًا بالبحث أو الفئة من معاملات الرابط مع `select_related` لتفادي استعلامات زائدة ستفصّل في درس `ORM` المتقدم. لاحظ أن `self.request` و`self.kwargs` (معاملات المسار الملتقطة) متاحان داخل كل منهج، فلا حاجة لتمريرهما يدويًا كما في الدوال.",
            "وفي `DetailView` يأتي الكائن من `pk` أو `slug` في المسار تلقائيًا، وغيابه `404` تلقائيًا أيضًا. تجاوز `get_context_data()` يضيف بيانات جانبية — دروس الدورة أو حالة تسجيل المستخدم — مع الحفاظ على سياق الأب باستدعاء `super()`. إن وجدت نفسك تتجاوز كل منهج تقريبًا، فهذه إشارة أن النمط ليس قياسيًا وأن دالة صريحة قد تكون أوضح؛ العرض العام الجيد يبدو مملًا، والملل هنا فضيلة.",
          ],
          en: [
            "Compare a Unit 1 function list view with its class counterpart: a few attributes replace manual fetching, pagination, and rendering. `model`, `paginate_by`, and `context_object_name` suffice for a paginated list, and `get_queryset()` adds search or category filtering from URL parameters with `select_related` to avoid extra queries, detailed in the advanced ORM lesson. Note that `self.request` and `self.kwargs` (captured path parameters) are available inside every method, with no manual passing as in functions.",
            "In `DetailView` the object comes from the path `pk` or `slug` automatically, and its absence is an automatic 404. Overriding `get_context_data()` adds side data—the course's lessons or the user's enrollment state—while preserving the parent context via `super()`. If you find yourself overriding nearly every method, that signals the pattern is not standard and an explicit function may be clearer; a good generic view looks boring, and boring here is a virtue.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - generic list & detail views
from django.views.generic import DetailView, ListView

from .models import Course


class CourseListView(ListView):
    model = Course
    context_object_name = "courses"   # default would be course_list
    paginate_by = 12                  # page_obj + paginator in context
    # template defaults to courses/course_list.html by convention

    def get_queryset(self):
        qs = (Course.objects.filter(is_published=True)
              .select_related("instructor")
              .order_by("-created_at"))
        query = self.request.GET.get("q", "").strip()
        if query:
            qs = qs.filter(title__icontains=query)
        return qs


class CourseDetailView(DetailView):
    model = Course
    context_object_name = "course"
    slug_field = "slug"               # look up by slug, not pk
    slug_url_kwarg = "course_slug"
    # missing slug -> automatic 404

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)  # keep parent context
        context["lessons"] = self.object.lessons.order_by("position")
        user = self.request.user
        context["is_enrolled"] = (
            user.is_authenticated
            and self.object.enrollments.filter(student=user).exists()
        )
        return context


# courses/urls.py
#   path("", CourseListView.as_view(), name="list"),
#   path("<slug:course_slug>/", CourseDetailView.as_view(), name="detail"),`,
          explanation: {
            ar: "قائمة مرقّمة قابلة للبحث وتفاصيل بسياق إضافي بخصائص وتجاوزين صغيرين؛ الهيكل المتكرر كله عند الإطار.",
            en: "A searchable paginated list and a detail view with extra context via attributes and two small overrides; all repeated skeleton lives in the framework.",
          },
          expectedOutput: `GET /courses/?q=django&page=2
  -> 200, template courses/course_list.html
  -> context: courses (12 items), page_obj, paginator, is_paginated
GET /courses/django-basics/
  -> 200, context: course, lessons, is_enrolled
GET /courses/no-such-course/
  -> 404 Not Found (automatic)`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تعلّم الاتفاقيات قبل كسرها",
            en: "Tip: learn the conventions before breaking them",
          },
          body: {
            ar: "أسماء القوالب والسياق الافتراضية (`course_list.html` و`course_list`) ليست عشوائية؛ موافقتها تجعل كودك متوقعًا لأي مطوّر Django، وكسرها بلا سبب يضيف خصائص يجب تذكّرها. خصّص عند حاجة حقيقية فقط.",
            en: "Default template and context names (`course_list.html`, `course_list`) are not arbitrary; following them makes your code predictable to any Django developer, and breaking them without reason adds attributes to remember. Customize only for a real need.",
          },
        },
      },
      {
        title: {
          ar: "عروض التحرير العامة: إنشاء وتحديث وحذف",
          en: "Generic editing views: create, update, and delete",
        },
        paragraphs: {
          ar: [
            "ثلاثي `CreateView` و`UpdateView` و`DeleteView` يدير دورة النموذج كاملة: عرض فارغ أو مملوء في `GET`، تحقق وحفظ وتوجيه في `POST` صالح، إعادة عرض مع الأخطاء في غير الصالح، وصفحة تأكيد قبل الحذف. ما تحدده أنت: النموذج وحقوله أو صنف نموذجه، ووجهة النجاح. تجاوز `form_valid()` هو نقطة إسناد المالك الحالي قبل الحفظ، وتجاوز `get_queryset()` في التحديث والحذف هو نقطة عزل الملكية، فتجتمع الحماية والتحرير في أسطر معدودة مقروءة.",
            "انتبه لتفاصيل تصنع الفرق: `success_url` يستخدم `reverse_lazy` لا `reverse` لأن تعريف الصنف يحدث قبل تحميل الروابط، أو اعتمد `get_absolute_url` على النموذج فيوجّه العرض إليه تلقائيًا. و`DeleteView` يعرض قالب تأكيد في `GET` ولا يحذف إلا بـ`POST`، حماية من حذف برابط. وحقول النموذج في `fields` قائمة بيضاء أمنية كما في درس التسجيل: لا تدرج حقول صلاحيات أو مالك يعبث بها المستخدم؛ المالك يُسند في `form_valid` من الجلسة لا من الطلب.",
          ],
          en: [
            "The `CreateView`, `UpdateView`, and `DeleteView` trio manages the full form cycle: blank or filled form on GET, validate-save-redirect on valid POST, re-render with errors otherwise, and a confirmation page before deletion. You specify the model and its fields or form class, and the success destination. Overriding `form_valid()` is the point to assign the current owner before saving, and overriding `get_queryset()` in update and delete is the ownership-isolation point, so protection and editing combine in a few readable lines.",
            "Mind the details that make the difference: `success_url` uses `reverse_lazy`, not `reverse`, because class definition happens before URLs load—or rely on the model's `get_absolute_url`, which the view redirects to automatically. `DeleteView` shows a confirmation template on GET and deletes only on POST, protecting against link-triggered deletion. And the `fields` list is a security whitelist as in the registration lesson: never include privilege or owner fields a user could tamper with; the owner is assigned in `form_valid` from the session, not from the request.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - generic editing views with ownership isolation
from django.contrib.auth.mixins import LoginRequiredMixin
from django.urls import reverse_lazy
from django.views.generic import CreateView, DeleteView, UpdateView

from .models import Course


class CourseCreateView(LoginRequiredMixin, CreateView):
    model = Course
    fields = ("title", "slug", "description")  # whitelist: no owner field
    template_name = "courses/course_form.html"

    def form_valid(self, form):
        # Owner comes from the session, never from submitted data.
        form.instance.instructor = self.request.user
        return super().form_valid(form)  # saves + redirects


class CourseUpdateView(LoginRequiredMixin, UpdateView):
    model = Course
    fields = ("title", "description")
    template_name = "courses/course_form.html"

    def get_queryset(self):
        # Isolation point: others' courses simply do not exist here -> 404.
        return Course.objects.filter(instructor=self.request.user)


class CourseDeleteView(LoginRequiredMixin, DeleteView):
    model = Course
    template_name = "courses/course_confirm_delete.html"
    success_url = reverse_lazy("courses:list")  # lazy: URLs not loaded yet

    def get_queryset(self):
        return Course.objects.filter(instructor=self.request.user)


# Create/Update redirect to course.get_absolute_url() when defined,
# otherwise to success_url. Delete shows confirmation on GET,
# deletes only on POST.`,
          explanation: {
            ar: "تحرير كامل مع عزل ملكية وإسناد مالك من الجلسة؛ لاحظ `reverse_lazy` وقائمة الحقول البيضاء وخلائط الدخول قبل صنف العرض.",
            en: "Complete editing with ownership isolation and session-assigned owner; note `reverse_lazy`, the field whitelist, and login mixins preceding the view class.",
          },
          expectedOutput: `GET  /courses/new/          (logged in)  -> 200 blank form
POST /courses/new/          (valid)      -> 302 to the new course page
POST /courses/new/          (invalid)    -> 200 form with field errors
GET  /courses/9/edit/       (not owner)  -> 404 Not Found
GET  /courses/5/delete/     (owner)      -> 200 confirmation page
POST /courses/5/delete/     (owner)      -> 302 to course list, deleted`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `fields` قائمة بيضاء لا قائمة عرض",
            en: "Warning: `fields` is a whitelist, not a display list",
          },
          body: {
            ar: "كل حقل في `fields` قابل للإرسال من طلب معدّل حتى لو لم يظهر في قالبك. إدراج `instructor` أو `is_published` يعني أن أي مستخدم يستطيع إسناد دورته لغيره أو نشرها بنفسه. أبقِ القائمة أضيق ما يمكن وأسند الباقي في `form_valid`.",
            en: "Every field in `fields` is submittable from a crafted request even if absent from your template. Including `instructor` or `is_published` lets any user assign their course to someone else or self-publish. Keep the list as narrow as possible and assign the rest in `form_valid`.",
          },
        },
      },
      {
        title: {
          ar: "الخلائط وترتيب الوراثة ومتى تختار الدالة",
          en: "Mixins, inheritance order, and when to choose a function",
        },
        paragraphs: {
          ar: [
            "الخلائط تحوّل فحوص الدرسين السابقين إلى قطع تركيب: `LoginRequiredMixin` للمصادقة، و`PermissionRequiredMixin` مع خاصية `permission_required` للصلاحية، و`UserPassesTestMixin` مع `test_func()` لفحص مخصص كالملكية أو عضوية مجموعة. ترتيب الوراثة حاكم لأن Python يبحث عن المناهج بترتيب `MRO` من اليسار إلى اليمين: خليط بعد صنف العرض قد لا يُستدعى فحصه أصلًا فيمرّ الطلب بلا حماية صامتًا، وهو من أخطر أخطاء العروض الأصنافية لأنه لا يصرخ. القاعدة البصرية: الخلائط أولًا دائمًا، من الأعم (الدخول) إلى الأخص (الاختبار المخصص)، وصنف العرض أخيرًا.",
            "ومتى تبقى الدالة أفضل؟ حين يكون المنطق فريدًا متفرعًا: معالج دفع بخطوات متتابعة، أو عرض يجمع مصادر بيانات عدة بقرارات متشابكة، أو منطق صغير واحد لا يتكرر. الدالة تُقرأ من الأعلى إلى الأسفل كقصة، بينما العرض الأصنافي يوزّع القصة على مناهج متجاوزة فيصعب تتبّعها إن كثرت. المعيار العملي: إن طابق عرضك نمطًا عامًا بتخصيصات صغيرة فالأصنافي، وإن احتجت تجاوز أكثر من ثلاثة مناهج أو كتابة `dispatch` خاصة ففكّر في دالة. وكثير من المشاريع الناضجة تمزج النوعين بوعي في التطبيق نفسه.",
          ],
          en: [
            "Mixins turn the previous lessons' checks into composable pieces: `LoginRequiredMixin` for authentication, `PermissionRequiredMixin` with a `permission_required` attribute for permission, and `UserPassesTestMixin` with `test_func()` for a custom check such as ownership or group membership. Inheritance order governs because Python resolves methods left to right through the MRO: a mixin placed after the view class may never have its check invoked, letting requests pass unprotected silently—among the most dangerous class-view bugs because it does not scream. The visual rule: mixins first always, from most general (login) to most specific (custom test), view class last.",
            "And when does a function stay better? When logic is unique and branching: a multi-step payment handler, a view combining several data sources with intertwined decisions, or small one-off logic that never repeats. A function reads top to bottom like a story, while a class view distributes the story across overridden methods that grow hard to trace. The practical criterion: if your view matches a generic pattern with small customizations, go class-based; if you need to override more than three methods or write a custom `dispatch`, consider a function. Many mature projects deliberately mix both in the same app.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/views.py - composing mixins: general -> specific -> view last
from django.contrib.auth.mixins import (
    LoginRequiredMixin, PermissionRequiredMixin, UserPassesTestMixin,
)
from django.views.generic import DetailView, UpdateView

from .models import Course


class CoursePublishView(LoginRequiredMixin, PermissionRequiredMixin,
                        UpdateView):
    model = Course
    fields = ()  # no editable fields: POST just flips the flag below
    permission_required = "courses.publish_course"
    template_name = "courses/course_publish.html"

    def form_valid(self, form):
        form.instance.is_published = True
        return super().form_valid(form)


class MyCourseDetailView(LoginRequiredMixin, UserPassesTestMixin,
                         DetailView):
    model = Course
    context_object_name = "course"

    def test_func(self):
        # Custom check: owner or holder of the general permission.
        course = self.get_object()
        user = self.request.user
        return (course.instructor_id == user.id
                or user.has_perm("courses.change_course"))


# WRONG order - the mixin check may never run, silently unprotected:
#   class BrokenView(UpdateView, LoginRequiredMixin): ...
# RIGHT order - mixins first, view class last:
#   class GoodView(LoginRequiredMixin, UpdateView): ...`,
          explanation: {
            ar: "تركيب خلائط من الأعم إلى الأخص وصنف العرض أخيرًا؛ عكس الترتيب قد يعطّل الفحص بصمت وهو أخطر أخطاء هذا النمط.",
            en: "Composing mixins from most general to most specific with the view class last; reversing the order can silently disable checks, this pattern's most dangerous bug.",
          },
          expectedOutput: `POST /courses/5/publish/  (editor with publish_course) -> 302, published
POST /courses/5/publish/  (student, logged in)         -> 403 Forbidden
POST /courses/5/publish/  (guest)                      -> 302 to login
GET  /courses/9/mine/     (other instructor)           -> 403 Forbidden
GET  /courses/9/mine/     (owner)                      -> 200`,
        },
        table: {
          title: {
            ar: "قرار العرض: دالي أم أصنافي عام أم أصنافي مخصص",
            en: "The view decision: function, generic class, or custom class",
          },
          headers: {
            ar: ["حالة العرض", "الاختيار الأنسب", "السبب"],
            en: ["View situation", "Best choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة أو تفاصيل أو إنشاء/تحديث/حذف قياسي",
                "عرض عام (`ListView` وأخواته)",
                "الهيكل والاتفاقيات جاهزة وتخصيصك أسطر معدودة",
              ],
              cellsEn: [
                "Standard list, detail, or create/update/delete",
                "Generic view (`ListView` and siblings)",
                "Skeleton and conventions ready; your customization is a few lines",
              ],
            },
            {
              cellsAr: [
                "نمط قياسي مع فحوص دخول وصلاحية وملكية",
                "عرض عام مع خلائط",
                "الفحوص قطع تركيب معلنة في سطر الوراثة نفسه",
              ],
              cellsEn: [
                "Standard pattern with login, permission, ownership checks",
                "Generic view with mixins",
                "Checks are composable pieces declared in the inheritance line itself",
              ],
            },
            {
              cellsAr: [
                "منطق فريد متفرع أو خطوات متتابعة معقدة",
                "عرض دالي صريح",
                "يُقرأ كقصة من الأعلى إلى الأسفل دون تتبّع مناهج متجاوزة",
              ],
              cellsEn: [
                "Unique branching logic or complex sequential steps",
                "Explicit function view",
                "Reads as a top-to-bottom story without tracing overridden methods",
              ],
            },
            {
              cellsAr: [
                "سلوك مشترك يتكرر في عروض كثيرة",
                "خليط مخصص أو صنف أساس",
                "كتابة واحدة وتركيب في كل عرض يحتاجه",
              ],
              cellsEn: [
                "Shared behavior repeated across many views",
                "Custom mixin or base class",
                "Written once, composed into every view that needs it",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: راجع ترتيب الوراثة في كل عرض محمي",
            en: "Security rule: audit inheritance order in every protected view",
          },
          body: {
            ar: "خليط حماية بعد صنف العرض قد لا يعمل أبدًا دون أي خطأ ظاهر. اجعل قاعدة مراجعة الكود: الخلائط أولًا وصنف العرض أخيرًا، واختبر كل عرض محمي بطلب زائر وبطلب مستخدم بلا صلاحية، لا بطلبك الناجح فقط.",
            en: "A protection mixin placed after the view class may never run, with no visible error. Make it a code-review rule: mixins first, view class last, and test every protected view as a guest and as a user without permission, not only with your successful request.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خليط الحماية بعد صنف العرض في الوراثة",
          en: "Protection mixin after the view class in inheritance",
        },
        body: {
          ar: "`class EditView(UpdateView, LoginRequiredMixin)` قد يتجاوز فحص الدخول بصمت بسبب ترتيب حل المناهج. الخلائط أولًا دائمًا وصنف العرض أخيرًا، واختبر بطلب زائر لتتأكد أن الحماية تعمل فعلًا.",
          en: "`class EditView(UpdateView, LoginRequiredMixin)` can silently bypass the login check due to method resolution order. Mixins first always, view class last, and test with a guest request to confirm protection actually works.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاوز منهج ونسيان استدعاء `super()`",
          en: "Overriding a method and forgetting `super()`",
        },
        body: {
          ar: "تجاوز `get_context_data` دون `super()` يفقد سياق الأب كله فيختفي الكائن من القالب بصمت، وتجاوز `form_valid` دونها يمنع الحفظ والتوجيه. استدعِ `super()` دائمًا ما لم تستبدل السلوك كاملًا بقصد موثّق.",
          en: "Overriding `get_context_data` without `super()` loses the whole parent context so the object silently vanishes from the template, and overriding `form_valid` without it prevents saving and redirecting. Always call `super()` unless replacing behavior wholesale on documented purpose.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "استخدام `reverse` بدل `reverse_lazy` في `success_url`",
          en: "Using `reverse` instead of `reverse_lazy` in `success_url`",
        },
        body: {
          ar: "تعريف الصنف يحدث عند الاستيراد قبل تحميل الروابط، فـ`reverse` الفوري قد يفشل أو يلتقط روابط ناقصة. `reverse_lazy` يؤجل الحل حتى الحاجة الفعلية، وهو النمط القياسي في خصائص الأصناف.",
          en: "Class definition happens at import time before URLs load, so immediate `reverse` can fail or capture incomplete routes. `reverse_lazy` defers resolution until actually needed and is the standard pattern in class attributes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحويل عروض الدورات إلى عروض عامة",
          en: "Converting course views to generic views",
        },
        prompt: {
          ar: "حوّل عروض قائمة الدورات وتفاصيلها وإنشائها وتحديثها وحذفها من دوال إلى عروض عامة مع خلائط حماية وعزل ملكية، وحافظ على أسماء المسارات والقوالب نفسها حتى لا ينكسر أي رابط.",
          en: "Convert the course list, detail, create, update, and delete views from functions to generic views with protection mixins and ownership isolation, keeping the same route names and templates so no link breaks.",
        },
        requirements: {
          ar: [
            "القائمة مرقّمة الصفحات وقابلة للبحث عبر `get_queryset`.",
            "التحديث والحذف مقيّدان بالمالك في `get_queryset`.",
            "أسماء المسارات والقوالب مطابقة لما قبل التحويل.",
          ],
          en: [
            "The list is paginated and searchable via `get_queryset`.",
            "Update and delete are owner-scoped in `get_queryset`.",
            "Route names and templates identical to before the conversion.",
          ],
        },
        hint: {
          ar: "إن اختلف اسم متغير السياق عن قالبك الحالي فاضبط `context_object_name` بدل تعديل القالب؛ التحويل الآمن يغيّر العرض لا واجهاته.",
          en: "If the context variable name differs from your current template, set `context_object_name` instead of editing the template; a safe conversion changes the view, not its interfaces.",
        },
        solution: {
          language: "python",
          code: `# courses/views.py - five generic views replacing five functions
from django.contrib.auth.mixins import LoginRequiredMixin
from django.urls import reverse_lazy
from django.views.generic import (
    CreateView, DeleteView, DetailView, ListView, UpdateView,
)

from .models import Course


class CourseListView(ListView):
    model = Course
    context_object_name = "courses"
    paginate_by = 12

    def get_queryset(self):
        qs = Course.objects.filter(is_published=True)
        q = self.request.GET.get("q", "").strip()
        return qs.filter(title__icontains=q) if q else qs


class CourseDetailView(DetailView):
    model = Course
    context_object_name = "course"
    slug_field = slug_url_kwarg = "slug"


class CourseCreateView(LoginRequiredMixin, CreateView):
    model = Course
    fields = ("title", "slug", "description")

    def form_valid(self, form):
        form.instance.instructor = self.request.user
        return super().form_valid(form)


class OwnerScopedMixin(LoginRequiredMixin):
    def get_queryset(self):
        return Course.objects.filter(instructor=self.request.user)


class CourseUpdateView(OwnerScopedMixin, UpdateView):
    model = Course
    fields = ("title", "description")


class CourseDeleteView(OwnerScopedMixin, DeleteView):
    model = Course
    success_url = reverse_lazy("courses:list")


# urls.py keeps the same names; only .as_view() replaces function names.`,
          explanation: {
            ar: "خليط عزل واحد يخدم التحديث والحذف معًا، وبقية السلوك اتفاقيات جاهزة؛ لاحظ بقاء واجهات القوالب والمسارات كما هي.",
            en: "One isolation mixin serving both update and delete, the rest ready conventions; note template and route interfaces unchanged.",
          },
        },
      },
      {
        title: {
          ar: "خليط مخصص لفحص عضوية مجموعة",
          en: "A custom mixin for group-membership checks",
        },
        prompt: {
          ar: "اكتب خليطًا مخصصًا `GroupRequiredMixin` يفرض عضوية مجموعة يحددها العرض بخاصية، ويعيد `403` لغير الأعضاء ويوجّه الزوار للدخول، ثم طبّقه على عرض لوحة مشرفين واختبر الحالات الثلاث.",
          en: "Write a custom `GroupRequiredMixin` enforcing membership in a group named by a view attribute, returning 403 for non-members and redirecting guests to login, then apply it to a moderators dashboard view and test the three cases.",
        },
        requirements: {
          ar: [
            "الخليط يبني على `UserPassesTestMixin` لا يعيد اختراع آليته.",
            "اسم المجموعة خاصية على العرض لا قيمة مدفونة في الخليط.",
            "زائر يوجَّه للدخول، وعضو يمر، وغير عضو يتلقى `403`.",
          ],
          en: [
            "The mixin builds on `UserPassesTestMixin` rather than reinventing its mechanism.",
            "The group name is a view attribute, not a value buried in the mixin.",
            "Guests redirect to login, members pass, non-members get 403.",
          ],
        },
        hint: {
          ar: "`UserPassesTestMixin` مع `LoginRequiredMixin` قبله يمنحك سلوك الزائر والرفض جاهزًا؛ مهمتك `test_func` فقط تقرأ `self.group_required`.",
          en: "`UserPassesTestMixin` with `LoginRequiredMixin` before it gives guest and denial behavior ready-made; your job is only `test_func` reading `self.group_required`.",
        },
        solution: {
          language: "python",
          code: `# accounts/mixins.py - reusable group gate built on Django's test mixin
from django.contrib.auth.mixins import UserPassesTestMixin


class GroupRequiredMixin(UserPassesTestMixin):
    group_required: str = ""  # each view names its group

    def test_func(self):
        user = self.request.user
        return (
            user.is_superuser
            or user.groups.filter(name=self.group_required).exists()
        )


# courses/views.py
from django.contrib.auth.mixins import LoginRequiredMixin
from django.views.generic import TemplateView

from accounts.mixins import GroupRequiredMixin


class ModeratorsDashboardView(LoginRequiredMixin, GroupRequiredMixin,
                              TemplateView):
    template_name = "courses/moderators.html"
    group_required = "Moderators"


# guest        -> 302 to login (LoginRequiredMixin runs first)
# member       -> 200 dashboard
# non-member   -> 403 Forbidden (UserPassesTestMixin denial)`,
          explanation: {
            ar: "خليط صغير يركّب على آلية جاهزة ويُعاد استخدامه في أي عرض بتعيين اسم المجموعة فقط؛ ترتيب الوراثة هو ما يجعل سلوك الزائر صحيحًا.",
            en: "A small mixin composing on a ready mechanism, reusable in any view by setting the group name; inheritance order is what makes guest behavior correct.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العرض الأصنافي وراثة وتوزيع مناهج لا سحر: `as_view()` نسخة لكل طلب و`dispatch` إلى `get` و`post`.",
      "العروض العامة تغطي القائمة والتفاصيل والتحرير باتفاقيات أسماء قوالب وسياق تختصر كودًا متكررًا.",
      "خصّص بأصغر تجاوز: `get_queryset` للعزل، و`get_context_data` للسياق، و`form_valid` لإسناد المالك، مع `super()` دائمًا.",
      "الخلائط أولًا في الوراثة وصنف العرض أخيرًا؛ عكس الترتيب قد يعطّل الحماية بصمت.",
      "النمط القياسي للأصنافي والمنطق الفريد المتفرع للدالة؛ اختر بوعي لا بتعصب.",
    ],
    takeawaysEn: [
      "Class-based views are inheritance and method dispatch, not magic: `as_view()` makes an instance per request and `dispatch` routes to `get`/`post`.",
      "Generic views cover list, detail, and editing with template and context conventions that compress repeated code.",
      "Customize with the smallest override: `get_queryset` for isolation, `get_context_data` for context, `form_valid` for owner assignment, always with `super()`.",
      "Mixins first in inheritance, view class last; reversing the order can silently disable protection.",
      "Standard patterns suit class views, unique branching logic suits functions; choose deliberately, not dogmatically.",
    ],
    glossary: [
      {
        term: "Class-Based View",
        definition: {
          ar: "عرض مكتوب صنفًا يرث سلوكًا جاهزًا ويخصّصه بخصائص ومناهج، ويُربط بالروابط عبر `as_view()`.",
          en: "A view written as a class inheriting ready behavior, customized via attributes and methods, wired to URLs through `as_view()`.",
        },
      },
      {
        term: "Generic View",
        definition: {
          ar: "عرض أصنافي جاهز لنمط شائع كالقائمة والتفاصيل والإنشاء والتحديث والحذف باتفاقيات افتراضية.",
          en: "A ready class-based view for a common pattern such as list, detail, create, update, or delete, with default conventions.",
        },
      },
      {
        term: "Mixin",
        definition: {
          ar: "صنف صغير يضيف سلوكًا عرضيًا كفحص الدخول أو الصلاحية عبر الوراثة المتعددة قبل صنف العرض.",
          en: "A small class adding cross-cutting behavior such as login or permission checks via multiple inheritance before the view class.",
        },
      },
      {
        term: "dispatch",
        definition: {
          ar: "منهج يوزّع الطلب بحسب منهج `HTTP` إلى `get` أو `post` أو يعيد `405` لغير المدعوم.",
          en: "The method routing a request by HTTP method to `get` or `post`, or returning 405 for unsupported methods.",
        },
      },
      {
        term: "MRO",
        definition: {
          ar: "ترتيب حل المناهج في Python: تسلسل بحث الوراثة من اليسار إلى اليمين الذي يجعل ترتيب الخلائط حاكمًا.",
          en: "Python's method resolution order: the left-to-right inheritance search sequence that makes mixin order governing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# class-based-view-demo.py - dispatch, mixins, generic list behavior
# (pure-Python simulation of Django's CBV mechanics; no Django needed)


class LoginRequiredMixin:
    def dispatch(self, request):
        if not request.get("user"):
            return (302, "redirect to /accounts/login/")
        return super().dispatch(request)


class ListView:
    model_name = "Course"
    paginate_by = 2
    objects = ["Django", "Node.js", "Python", "Vue", "Next.js"]

    def dispatch(self, request):
        handler = getattr(self, request["method"].lower(), None)
        if handler is None:
            return (405, "Method Not Allowed")
        return handler(request)

    def get(self, request):
        page = request.get("page", 1)
        start = (page - 1) * self.paginate_by
        items = self.objects[start:start + self.paginate_by]
        return (200, f"{self.model_name} page {page}: {items}")


class CourseListView(LoginRequiredMixin, ListView):
    pass  # mixin first, view last - the governing order


view = CourseListView()  # as_view() would create one instance per request
print(view.dispatch({"method": "GET", "user": None}))
print(view.dispatch({"method": "GET", "user": "layla", "page": 2}))
print(view.dispatch({"method": "DELETE", "user": "layla"}))

# Output:
# (302, 'redirect to /accounts/login/')
# (200, "Course page 2: ['Python', 'Vue']")
# (405, 'Method Not Allowed')`,
    quiz: [
      {
        questionAr:
          "عرض تحديث أصنافي يعمل للمالك لكنه يسمح أيضًا لغير المالك بتعديل دورات غيره. أين الإصلاح الأصح بنيويًا؟",
        questionEn:
          "A class-based update view works for owners but also lets non-owners edit others' courses. Where is the structurally correct fix?",
        optionsAr: [
          "إخفاء زر التعديل في القالب عن غير المالك",
          "تجاوز `get_queryset()` لتقييد الكائنات بالمستخدم الحالي فيصبح كائن الغير `404`، مع `LoginRequiredMixin` قبل صنف العرض",
          "تغيير اسم المسار إلى اسم أصعب تخمينًا",
          "إضافة فحص ملكية في `get_context_data()`",
        ],
        optionsEn: [
          "Hiding the edit button in the template from non-owners",
          "Overriding `get_queryset()` to scope objects to the current user so others' objects become 404, with `LoginRequiredMixin` before the view class",
          "Changing the route name to something harder to guess",
          "Adding an ownership check in `get_context_data()`",
        ],
        answer: 1,
        explanationAr:
          "العزل في الاستعلام نفسه يجعل الوصول لغير المالك مستحيلًا بنيويًا؛ إخفاء الزر تجربة استخدام، وغموض الرابط ليس حماية، وسياق القالب لا يحرس الحفظ.",
        explanationEn:
          "Isolation in the query itself makes non-owner access structurally impossible; hiding the button is UX, URL obscurity is not protection, and template context does not guard saving.",
      },
      {
        questionAr:
          "بعد تجاوز `get_context_data()` لإضافة قائمة دروس، اختفت الدورة نفسها من قالب التفاصيل. ما السبب الأرجح؟",
        questionEn:
          "After overriding `get_context_data()` to add a lessons list, the course itself vanished from the detail template. What is the most likely cause?",
        optionsAr: [
          "القالب يحتاج إعادة تشغيل الخادم ليتعرف على السياق الجديد",
          "اسم متغير الدروس يتعارض مع اسم الدورة",
          "التجاوز لم يستدعِ `super().get_context_data()` ففُقد سياق الأب الذي يحمل الكائن",
          "`DetailView` لا يدعم سياقًا إضافيًا أصلًا",
        ],
        optionsEn: [
          "The template needs a server restart to recognize new context",
          "The lessons variable name conflicts with the course name",
          "The override never called `super().get_context_data()`, losing the parent context carrying the object",
          "`DetailView` does not support extra context at all",
        ],
        answer: 2,
        explanationAr:
          "سياق الأب يحمل الكائن ومتغيراته؛ تجاوز بلا `super()` يستبدله كاملًا بصمت، بينما `DetailView` يدعم السياق الإضافي بهذا التجاوز نفسه حين يُكتب صحيحًا.",
        explanationEn:
          "The parent context carries the object and its variables; an override without `super()` silently replaces it wholesale, while `DetailView` supports extra context through this very override when written correctly.",
      },
      {
        questionAr:
          "عرض محمي معرّف هكذا: `class EditView(UpdateView, LoginRequiredMixin)` والزوار يصلون إليه دون توجيه للدخول. ما التشخيص؟",
        questionEn:
          "A protected view is defined as `class EditView(UpdateView, LoginRequiredMixin)` and guests reach it without a login redirect. What is the diagnosis?",
        optionsAr: [
          "ترتيب الوراثة معكوس: الخليط بعد صنف العرض فقد لا يُستدعى فحصه بسبب ترتيب حل المناهج؛ الصحيح `class EditView(LoginRequiredMixin, UpdateView)`",
          "`LoginRequiredMixin` يحتاج إعدادًا في `settings.py` ليعمل",
          "الزوار يملكون جلسات صالحة تلقائيًا",
          "`UpdateView` لا يقبل خلائط حماية أصلًا",
        ],
        optionsEn: [
          "Inheritance order is reversed: the mixin after the view class may never have its check invoked due to method resolution order; correct is `class EditView(LoginRequiredMixin, UpdateView)`",
          "`LoginRequiredMixin` needs a setting in `settings.py` to work",
          "Guests automatically hold valid sessions",
          "`UpdateView` does not accept protection mixins at all",
        ],
        answer: 0,
        explanationAr:
          "الخلائط أولًا قاعدة حاكمة لأن البحث عن المناهج يمر بالوراثة من اليسار؛ لا إعداد خاصًا مطلوبًا، والزائر بلا جلسة مصادَقة، و`UpdateView` يقبل الخلائط بترتيبها الصحيح.",
        explanationEn:
          "Mixins-first is the governing rule because method lookup walks inheritance left to right; no special setting is required, guests hold no authenticated session, and `UpdateView` accepts mixins in correct order.",
      },
      {
        questionAr:
          "عرض معالجة دفع بخطوات متفرعة كثيرة وحالات استثنائية متشابكة لا يشبه أي نمط قياسي. ما الاختيار الهندسي الأفضل غالبًا؟",
        questionEn:
          "A payment-processing view with many branching steps and intertwined edge cases resembles no standard pattern. What is usually the best engineering choice?",
        optionsAr: [
          "إجبار المنطق داخل `FormView` بتجاوز كل مناهجه",
          "كتابة خليط لكل خطوة من خطوات الدفع",
          "نسخ كود عرض عام وتعديله يدويًا",
          "عرض دالي صريح يُقرأ من الأعلى إلى الأسفل كقصة واحدة، لأن العروض العامة تتألق في الأنماط القياسية لا في المنطق الفريد المتفرع",
        ],
        optionsEn: [
          "Forcing the logic into `FormView` by overriding all its methods",
          "Writing a mixin for every payment step",
          "Copying a generic view's code and editing it manually",
          "An explicit function view read top to bottom as one story, because generic views shine at standard patterns, not unique branching logic",
        ],
        answer: 3,
        explanationAr:
          "حين تتجاوز كل منهج تقريبًا فقدت فائدة النمط العام وبقي تعقيده؛ الدالة الصريحة أوضح للمنطق الفريد، والخلائط للسلوك المشترك المتكرر لا لخطوات عملية واحدة.",
        explanationEn:
          "When you override nearly every method you have lost the generic pattern's benefit and kept its complexity; an explicit function is clearer for unique logic, and mixins are for repeated shared behavior, not steps of one process.",
      },
    ],
  },
];
