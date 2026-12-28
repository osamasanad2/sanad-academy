# أكاديمية سند (Sanad Academy)

منصة تعلّم برمجة جامعية ثنائية اللغة (عربي/إنجليزي) موجّهة أولًا للناطقين بالعربية، مع دعم كامل لـ`RTL`/`LTR`، وطبقة `i18n`، و`Accessibility`. الشرح بالعربية مع المصطلحات التقنية الدقيقة بالإنجليزية، مدعومًا بمقاطع شيفرة قابلة للنسخ، ومحرّر تفاعلي داخل المتصفح، وبوابات وحدات باختبارات اجتياز (≥ 60%)، وامتحانات نهائية، وشهادات إتمام قابلة للطباعة.

- **الموقع الحي (GitHub Pages):** https://osamasanad2.github.io/sanad-academy/ar/
- **النسخة الإنجليزية:** https://osamasanad2.github.io/sanad-academy/en/

## حالة المشروع

### 1. المسارات المكتملة حاليًا (`available`)

**29 مقررًا كاملًا** بإجمالي **624 درس جامعي، 90 وحدة مقفلة باختبار اجتياز ≥ 60%، 29 امتحانًا نهائيًا، ولوحة تحكم حيّة**:

| المقرر                                                   | الدروس | الوحدات | المحرّر                   |
| -------------------------------------------------------- | :----: | :-----: | ------------------------ |
| HTML                                                     |   28   |    4    | HTML حي                  |
| CSS                                                      |   31   |    4    | CSS حي                   |
| JavaScript                                               |   31   |    4    | JavaScript حي            |
| React 19                                                 |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Angular 19                                               |   18   |    3    | محرّر قابل للتحرير والنسخ |
| Python 3.12+                                             |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Java 21 LTS                                              |   21   |    3    | محرّر قابل للتحرير والنسخ |
| TypeScript 5                                             |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Vue 3                                                    |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Next.js (App Router)                                     |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Node.js 22 LTS                                           |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Django 5.x                                               |   21   |    3    | محرّر قابل للتحرير والنسخ |
| REST وOpenAPI 3.1                                        |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Flutter / Dart                                           |   21   |    3    | محرّر قابل للتحرير والنسخ |
| React Native / Expo                                      |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Git وGitHub                                              |   21   |    3    | محرّر قابل للتحرير والنسخ |
| C++20/23                                                 |   21   |    3    | محرّر قابل للتحرير والنسخ |
| C# 12/13 · .NET 8/9                                      |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Go 1.23+                                                 |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Rust 2021                                                |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Tauri 2                                                  |   21   |    3    | محرّر قابل للتحرير والنسخ |
| PHP 8.3+                                                 |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Laravel 11/12                                            |   21   |    3    | محرّر قابل للتحرير والنسخ |
| أساسيات الشبكات                                          |   21   |    3    | محرّر قابل للتحرير والنسخ |
| Linux وسطر الأوامر                                       |   21   |    3    | محرّر قابل للتحرير والنسخ |
| مدخل إلى الأمن السيبراني                                 |   18   |    3    | محرّر قابل للتحرير والنسخ |
| أساسيات SQL                                              |   18   |    3    | محرّر قابل للتحرير والنسخ |
| أمن تطبيقات الويب                                        |   21   |    3    | محرّر قابل للتحرير والنسخ |
| مدخل إلى علوم الحاسوب (Introduction to Computer Science) |   18   |    3    | محرّر قابل للتحرير والنسخ |

### 2. خريطة المقررات وبقيتها (`planned`)

تضم خريطة الكتالوج في [course-catalog-map.ts](./apps/web/src/data/course-catalog-map.ts) **73 عنصرًا** موزّعة على 7 مجالات (تطوير الويب والتطبيقات، لغات البرمجة، علوم الحاسوب والرياضيات، البيانات والذكاء الاصطناعي، الأمن السيبراني والشبكات، الحوسبة السحابية وDevOps، وهندسة البرمجيات والاختبار). اكتمل منها **29 مقررًا** (`available`) هي المدرجة في الجدول أعلاه (واكتمل بها مجالا تطوير الويب والتطبيقات 16/16 بإضافة Laravel كورسًا جديدًا بعد PHP ومتطلبه PHP، ولغات البرمجة 7/7 باكتمال PHP، وتقدم مجال الأمن السيبراني والشبكات 4/8 بأساسيات الشبكات ثم Linux ثم مدخل إلى الأمن السيبراني ثم أمن تطبيقات الويب بعد PHP/Laravel، وافتتح مجال البيانات والذكاء الاصطناعي 1/15 بأساسيات SQL، وافتتح مجال علوم الحاسوب 1/5 بمدخل إلى علوم الحاسوب)، والترتيب التالي: إكمال الشبكات والأمن السيبراني أولًا، ثم الذكاء الاصطناعي والبيانات بالتوازي، ثم بقية الكتالوج. حالة كل مقرر وخطوات الاستئناف في [docs/course-completion.md](./docs/course-completion.md).

### 3. الواجهة الخلفية وعقد API (`apps/api`)

- **العقد الرسمي:** [docs/api-contract/openapi.yaml](./docs/api-contract/openapi.yaml) (`OpenAPI 3.1.0`).
- **الإطار:** **Django 5** و**Django Ninja** مع PostgreSQL في الإنتاج/التطوير وخيار `USE_SQLITE_FOR_DEV=true` للاختبار السريع.
- **المزايا المنجزة:**
  - المصادقة عبر جلسات `HttpOnly` وحماية `CSRF`.
  - تتبع التقدم وسجلات الاختبارات (`CourseProgress`, `ExamRecord`).
  - بنك مفاتيح الإجابات (`QuestionKey`) وتصحيح صارم على الخادم يمنع التلاعب (≥ 60%).
  - أمر تغذية متكرر وآمن: `python manage.py seed_question_keys <file.json>`.
  - إصدار الشهادات برمز فريد (`SA-...`) والتحقق العام بدون كشف البريد الإلكتروني.
- **عميل الواجهة وصفحات المصادقة:**
  - أنواع TypeScript المولّدة لعقد OpenAPI في [api-types.ts](./apps/web/src/lib/api-types.ts).
  - عميل `fetch` داعم لـ`CSRF` و`credentials: "include"` في [api-client.ts](./apps/web/src/lib/api-client.ts).
  - صفحتا `/auth/login` و`/auth/register` مع تنبيه تلقائي بالوضع المحلي عند غياب `NEXT_PUBLIC_API_BASE_URL` (مثل النشر الثابت على GitHub Pages).

## المتطلبات

- Git
- Node.js `22` (أو `20.9` فأحدث) و`pnpm` (الإصدار محدد في `package.json`)
- Python `3.12+` لتشغيل الخادم الخلفي (`apps/api`)
- Docker Engine / Docker Compose لتشغيل PostgreSQL وRedis محليًا

## تشغيل الخدمات المحلية

```sh
cp .env.example .env
# استبدل القيم الوهمية بكلمتي مرور قويتين ومختلفتين
docker compose up -d
docker compose ps
```

المنافذ محصورة محليًا: PostgreSQL على `127.0.0.1:5432` وRedis على `127.0.0.1:6379`.

## تشغيل تطبيق الويب (`apps/web`)

```sh
pnpm install
pnpm dev
```

افتح `http://localhost:3000/ar` أو `http://localhost:3000/en`.

فحوص تطبيق الويب:

```sh
pnpm lint
pnpm type-check
pnpm build
```

## تشغيل الخادم الخلفي (`apps/api`)

راجع الدليل الكامل في [apps/api/README.md](./apps/api/README.md):

```sh
cd apps/api
cp .env.example .env
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"

# تشغيل سريع للاختبارات بدون Docker
USE_SQLITE_FOR_DEV=true DJANGO_SECRET_KEY=dev-only-test-key python manage.py migrate
USE_SQLITE_FOR_DEV=true DJANGO_SECRET_KEY=dev-only-test-key python manage.py check
USE_SQLITE_FOR_DEV=true DJANGO_SECRET_KEY=dev-only-test-key python manage.py test academy
```

## الأتمتة والنشر (`CI/CD`)

- [ci.yml](./.github/workflows/ci.yml) — يفحص `web` (`lint`, `type-check`, `build`) و`api` (`manage.py check`, `manage.py test academy`) على كل Pull Request وكل دفع إلى `main`.
- [deploy-pages.yml](./.github/workflows/deploy-pages.yml) — يبني وينشر النسخة الثابتة على GitHub Pages تلقائيًا عند الدفع إلى `main`.

## مراحل المشروع

- **Phase 0 — مكتملة:** تأسيس المستودع وقواعد العمل.
- **Phase 1 — مكتملة:** البنية المحلية (PostgreSQL وRedis عبر Docker Compose).
- **Phase 2 — مكتملة:** تطبيق الويب Next.js مع `RTL`/`LTR` و`i18n` و`Accessibility`.
- **Phase 3 — مستمرة:** اكتملت 29 مقررًا (HTML، CSS، JavaScript، React 19، Angular 19، Python 3.12+، Java 21 LTS، TypeScript 5، Vue 3، Next.js App Router، Node.js 22 LTS، Django 5.x، واجهات REST وOpenAPI 3.1، Flutter وDart، React Native وExpo، Git وGitHub، C++20/23، C# و.NET، Go، Rust، Tauri 2، PHP 8.3+، Laravel 11/12، أساسيات الشبكات، Linux وسطر الأوامر، مدخل إلى الأمن السيبراني، أساسيات SQL، أمن تطبيقات الويب، مدخل إلى علوم الحاسوب)، ويتواصل بناء بقية مقررات الخريطة (44 مقررًا) كورسًا بعد كورس بالترتيب المعتمد: الشبكات والأمن السيبراني أولًا، ثم الذكاء الاصطناعي والبيانات بالتوازي، ثم بقية الكتالوج. كما بدأ تضمين فيديوهات الدروس داخل صفحاتها (HTML 1–7 مضمّنة من قناة يوتيوب).
- **Phase 4 — مكتملة:** عقد OpenAPI 3.1.0 وتأسيس Django Ninja API وبنك الأسئلة والتصحيح على الخادم.
- **Phase 5 — قيد الاستكمال:** عميل API وصفحات المصادقة جاهزة، والتقدم يُحفظ محليًا في المتصفح حاليًا؛ تتبقى مزامنة التقدم المباشرة مع الخادم في الإنتاج بعد نشر الـAPI.

يُكتب المحتوى التعليمي بصياغة أصلية كاملة بالاستناد إلى التوثيق الرسمي لكل تقنية. لا تُحفظ أي أسرار أو ملفات `.env` داخل Git.
