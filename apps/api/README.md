# Sanad Academy API (`apps/api`)

الخادم الخلفي لأكاديمية سند مبني بـ**Django 5** و**Django Ninja** وفق العقد الرسمي في [`docs/api-contract/openapi.yaml`](../../docs/api-contract/openapi.yaml).

## التبعيات والتراخيص

| الحزمة | الترخيص | الاستخدام |
| --- | --- | --- |
| `Django` | BSD-3-Clause | الإطار الأساسي، ORM، الجلسات، CSRF، وpassword hashing |
| `django-ninja` | MIT | واجهة REST سريعة متوافقة مع OpenAPI 3.1 عبر Pydantic |
| `email-validator` | Unlicense | التحقق من صحة البريد الإلكتروني عبر Pydantic `EmailStr` |
| `psycopg[binary]` | LGPL-3.0 | الاتصال بقاعدة بيانات PostgreSQL |
| `django-cors-headers` | MIT | CORS ببيانات اعتماد لأصل الواجهة الدقيق |
| `gunicorn` | MIT | خادم WSGI للإنتاج |
| `whitenoise` | MIT | تقديم الملفات الثابتة من عملية Django |
| `redis` | MIT | عميل Cache مشترك اختياري عند ضبط `REDIS_URL` |

## التشغيل المحلي

```bash
cp .env.example .env
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"

# تشغيل سريع بدون Docker: اضبط USE_SQLITE_FOR_DEV=true في .env
python manage.py makemigrations academy
python manage.py migrate
python manage.py runserver 127.0.0.1:8000
```

## تشغيل الاختبارات

```bash
USE_SQLITE_FOR_DEV=true DJANGO_SECRET_KEY=dev-only-test-key python manage.py test
```

## التوثيق التلقائي

بعد تشغيل الخادم المحلي: `http://127.0.0.1:8000/api/v1/docs`.

## النشر

الجاهزية والمسار المجاني وحدوده موثقة في
[`docs/backend-deployment.md`](../../docs/backend-deployment.md)، وبيان
Render في [`render.yaml`](../../render.yaml)، وصورة حاوية في `Dockerfile`.
الخادم غير منشور خارجيًا حتى يُنشأ حساب الاستضافة صراحة.

نقاط حساب إضافية: تأكيد البريد (`/auth/verify-email`،
`/auth/resend-verification`)، استعادة كلمة المرور (`/auth/password-reset`
و`/auth/password-reset/confirm`)، حذف الحساب (`DELETE /auth/me`)،
وجاهزية (`/health/ready`). البريد عبر `EMAIL_PROVIDER`
(console/locmem/smtp/brevo/resend)؛ Brevo وResend عبر HTTPS لأن خدمات
Render المجانية تحجب منافذ SMTP.
