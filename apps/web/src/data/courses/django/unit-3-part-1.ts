import type { CourseLesson } from "@/data/course-types";

export const djangoUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "django-ninja-api-foundations",
    titleAr: "أساسيات واجهات `API` بـDjango Ninja: الموجّهات والمخططات والتحقق",
    titleEn: "Django Ninja API foundations: routers, schemas, and validation",
    summaryAr:
      "بناء واجهة `REST API` حديثة فوق Django 5.x باستخدام Django Ninja: إنشاء كائن `NinjaAPI` وتقسيم النقاط النهائية على موجّهات (`Routers`) بحسب المجال، تعريف مخططات إدخال وإخراج (`Schemas`) مبنية على `Pydantic` تتحقق من الأنواع والحدود قبل وصول البيانات إلى منطقك، ربط العمليات بنماذج `ORM` مع ردود حالة صريحة (`201`/`404`)، وفهم كيف تُولَّد وثائق `OpenAPI` تلقائيًا من توقيعات الدوال لتصبح عقدًا (`Contract`) بين الخادم والواجهة الأمامية كما في مشروع أكاديمية سند نفسه.",
    summaryEn:
      "Building a modern REST API on Django 5.x with Django Ninja: creating the `NinjaAPI` object and splitting endpoints across domain routers, defining Pydantic-based input/output schemas that validate types and bounds before data reaches your logic, wiring operations to ORM models with explicit status responses (201/404), and understanding how OpenAPI documentation is generated automatically from function signatures to become a contract between server and frontend—as in the Sanad Academy project itself.",
    duration: "120 دقيقة",
    source: "https://django-ninja.dev/",
    prerequisitesAr: [
      "إتمام وحدتَي Django: النماذج والهجرات و`ORM` والنماذج (`Forms`) والمصادقة والصلاحيات وعروض الأصناف (`Class-Based Views`).",
      "فهم `REST` و`JSON`: المناهج `GET`/`POST`/`PUT`/`DELETE` ورموز الحالة ومعنى جسم الطلب والاستجابة.",
      "معرفة تلميحات الأنواع في Python (`Type Hints`) والأصناف، لأن مخططات Ninja تُبنى عليها مباشرة.",
    ],
    prerequisitesEn: [
      "Both Django units: models, migrations, the ORM, forms, authentication, permissions, and class-based views.",
      "REST and JSON fluency: GET/POST/PUT/DELETE methods, status codes, and request/response bodies.",
      "Python type hints and classes, because Ninja schemas are built directly on them.",
    ],
    objectivesAr: [
      "إنشاء `NinjaAPI` وربطه في `urls.py` وتقسيم النقاط النهائية على `Router` لكل مجال مع وسوم (`Tags`) منظمة.",
      "تعريف مخططات إدخال وإخراج منفصلة (`Schema`) بقيود `Field` ترفض البيانات الخاطئة بـ`422` قبل لمس قاعدة البيانات.",
      "كتابة عمليات `CRUD` كاملة تربط المخططات بنماذج `ORM` مع ردود حالة متعددة معلنة في التوقيع.",
      "التمييز بين معاملات المسار والاستعلام والجسم (`Path`/`Query`/`Body`) ومتى يُستخدم كل منها.",
      "قراءة وثائق `OpenAPI` المولّدة والتحقق أن العقد المعلن يطابق سلوك الخادم فعليًا.",
    ],
    objectivesEn: [
      "Create a `NinjaAPI`, mount it in `urls.py`, and split endpoints across one router per domain with organized tags.",
      "Define separate input/output schemas with `Field` constraints that reject bad data with 422 before it touches the database.",
      "Write full CRUD operations wiring schemas to ORM models with multiple status responses declared in the signature.",
      "Distinguish path, query, and body parameters and when each is used.",
      "Read the generated OpenAPI documentation and verify the declared contract matches actual server behavior.",
    ],
    explanationAr: [
      "حين تحتاج واجهة أمامية منفصلة (`Next.js` مثلًا) أو تطبيق جوال إلى بيانات Django، لا تعود القوالب هي الوسيلة؛ بل تبني واجهة برمجية (`API`) تتكلم `JSON`. أمامك في منظومة Django خياران ناضجان: `Django REST Framework` الأقدم والأوسع، و**Django Ninja** الأحدث الذي يبني على تلميحات الأنواع و`Pydantic` ليمنحك تحققًا ووثائق تلقائية من توقيع الدالة نفسه. اختارت أكاديمية سند Ninja لباك إندها، ولهذا يبني هذا الدرس عليه: ستكتب دالة Python عادية مزيّنة بموجّه، فيقرأ Ninja توقيعها ويولّد التحقق من المدخلات وتسلسل المخرجات ووثيقة `OpenAPI` دون طبقات إضافية من المسلسلات (`Serializers`) اليدوية.",
      "وحدة التنظيم الأولى هي **الموجّه (`Router`)**: مجموعة نقاط نهائية تنتمي لمجال واحد مثل `courses` أو `auth` أو `progress`، تُعرَّف في ملف التطبيق ثم تُركَّب على كائن `NinjaAPI` المركزي ببادئة مسار ووسوم (`Tags`) تجمّعها في الوثائق. هذا التقسيم ليس تجميليًا؛ إنه ما يبقي ملف `api.py` الواحد من التحول إلى آلاف الأسطر، ويجعل ملكية كل نقطة نهائية واضحة لفريق يعمل بالتوازي. وكائن `NinjaAPI` نفسه يحمل عنوان الواجهة وإصدارها ووصفها، ويُربط في `urls.py` الجذري تحت بادئة مُصدَّرة مثل `api/v1/`؛ فالإصدار في المسار منذ اليوم الأول يمنحك حرية كسر العقد لاحقًا في `v2` دون كسر عملاء `v1` القائمين.",
      "قلب Ninja هو **المخطط (`Schema`)**: صنف `Pydantic` يصف شكل البيانات بدقة — الحقول وأنواعها وقيودها — في اتجاهين منفصلين عمدًا. مخطط الإدخال (`CourseIn`) يصف ما تقبله من العميل بقيود مثل طول العنوان الأدنى والأقصى، ومخطط الإخراج (`CourseOut`) يصف ما تعيده إليه فقط، فلا تتسرب حقول داخلية مثل ملاحظات الإدارة أو تجزئة كلمة المرور لمجرد أنها موجودة في النموذج. أي طلب يخالف المخطط يُرفض تلقائيًا برمز `422 Unprocessable Entity` وتفاصيل حقل بحقل قبل أن تُستدعى دالتك أصلًا؛ وهذا يعني أن منطق الأعمال يستلم بيانات نظيفة مضمونة النوع، وأن التحقق الشكلي لم يعد شيفرة متكررة في كل عرض بل إعلانًا واحدًا قابلًا لإعادة الاستخدام والاختبار والتوثيق.",
      "أخيرًا، توقيع الدالة هو العقد كاملًا: معاملات المسار (`course_id: int`) تُحوَّل وتُتحقق من نوعها، ومعاملات الاستعلام (`?search=`) لها قيم افتراضية وقيود، وجسم الطلب مخطط كامل، وقاموس `response={201: CourseOut, 404: ErrorOut}` يعلن كل رمز حالة ممكن وشكل جسمه. من هذا التوقيع يولّد Ninja وثيقة `OpenAPI` وصفحة وثائق تفاعلية عند `/api/docs` تستطيع تجربة النقاط منها مباشرة، وتستطيع الواجهة الأمامية توليد أنواع `TypeScript` منها. القاعدة الذهبية: إن لم يكن السلوك معلنًا في التوقيع فهو غير موجود في العقد؛ فلا تعِد رموز حالة أو أشكالًا غير معلنة، لأن العميل والوثائق والاختبارات جميعًا يثقون بالإعلان.",
    ],
    explanationEn: [
      "When a separate frontend (such as Next.js) or a mobile app needs Django's data, templates are no longer the medium; you build an API speaking JSON. The Django ecosystem offers two mature choices: the older, broader Django REST Framework, and **Django Ninja**, which builds on type hints and Pydantic to give you validation and documentation generated from the function signature itself. Sanad Academy chose Ninja for its backend, so this lesson builds on it: you write an ordinary Python function decorated by a router, and Ninja reads its signature to generate input validation, output serialization, and an OpenAPI document—without extra layers of hand-written serializers.",
      "The first organizing unit is the **router**: a group of endpoints belonging to one domain such as `courses`, `auth`, or `progress`, defined in the app and mounted onto the central `NinjaAPI` object with a path prefix and tags that group them in the docs. This split is not cosmetic; it keeps a single `api.py` from growing into thousands of lines and makes ownership of each endpoint clear for a team working in parallel. The `NinjaAPI` object itself carries the API's title, version, and description, and is mounted in the root `urls.py` under a versioned prefix such as `api/v1/`; versioning in the path from day one lets you break the contract later in `v2` without breaking existing `v1` clients.",
      "Ninja's heart is the **schema**: a Pydantic class describing data shape precisely—fields, types, and constraints—in two deliberately separate directions. The input schema (`CourseIn`) describes what you accept from the client with constraints such as minimum and maximum title length, while the output schema (`CourseOut`) describes only what you return, so internal fields like admin notes or password hashes never leak merely because they exist on the model. Any request violating the schema is rejected automatically with `422 Unprocessable Entity` and field-by-field detail before your function is even called; business logic therefore receives clean, type-guaranteed data, and shape validation stops being repeated code in every view and becomes one reusable, testable, documented declaration.",
      "Finally, the function signature is the whole contract: path parameters (`course_id: int`) are converted and type-checked, query parameters (`?search=`) carry defaults and constraints, the request body is a full schema, and the `response={201: CourseOut, 404: ErrorOut}` mapping declares every possible status code and its body shape. From this signature Ninja generates the OpenAPI document and interactive docs at `/api/docs` where you can try endpoints directly, and from which the frontend can generate TypeScript types. The golden rule: if behavior is not declared in the signature, it does not exist in the contract; never return undeclared status codes or shapes, because clients, docs, and tests all trust the declaration.",
    ],
    sections: [
      {
        title: {
          ar: "إنشاء `NinjaAPI` والموجّهات وتركيبها على مسار مُصدَّر",
          en: "Creating the `NinjaAPI`, routers, and mounting on a versioned path",
        },
        paragraphs: {
          ar: [
            "ثبّت الحزمة بنطاق مضبوط (`django-ninja>=1.3,<2.0` كما في مشروع الأكاديمية) ولا تحتاج إضافتها إلى `INSTALLED_APPS` لتعمل النقاط الأساسية. أنشئ كائن `NinjaAPI` واحدًا في مكان مركزي — عادة `config/urls.py` أو ملف `api.py` في حزمة الإعدادات — بعنوان وإصدار ووصف يظهران في الوثائق، ثم عرّف موجّهًا لكل مجال داخل تطبيقه واركبه بـ`add_router` مع بادئة ووسوم. الوسوم ليست زينة: هي ما يجعل صفحة الوثائق مقسمة بحسب المجال بدل قائمة واحدة طويلة، وهي ما يقرأه مطوّر الواجهة ليفهم حدود كل مجموعة.",
            "اربط الواجهة في `urlpatterns` تحت `api/v1/` عبر `api.urls`، واترك `admin/` كما هو؛ فالإدارة والقوالب والواجهة تتعايش في المشروع نفسه دون تعارض. أضف نقطة فحص صحة (`Health Check`) بسيطة منذ اليوم الأول تعيد حالة وإصدارًا؛ ستحتاجها في درسَي النشر والمراقبة لاحقًا، وهي أسرع طريقة للتحقق أن الخادم حيّ بعد كل نشر. ثم افتح `/api/docs` لتتأكد أن الموجّهات ظهرت بمجموعاتها قبل كتابة أي منطق أعمال.",
          ],
          en: [
            "Install the package with a pinned range (`django-ninja>=1.3,<2.0`, as in the Academy project); basic endpoints need no `INSTALLED_APPS` entry. Create one `NinjaAPI` object in a central place—usually `config/urls.py` or an `api.py` in the config package—with title, version, and description shown in the docs, then define one router per domain inside its app and mount it with `add_router`, a prefix, and tags. Tags are not decoration: they split the docs page by domain instead of one long list, and they tell the frontend developer where each group's boundaries lie.",
            "Mount the API in `urlpatterns` under `api/v1/` via `api.urls`, leaving `admin/` untouched; admin, templates, and API coexist in one project without conflict. Add a simple health-check endpoint from day one returning status and version; you will need it in the deployment and observability lessons, and it is the fastest way to confirm the server is alive after each deploy. Then open `/api/docs` to confirm routers appear in their groups before writing any business logic.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/urls.py - one NinjaAPI, domain routers, versioned mount
from django.contrib import admin
from django.urls import path
from ninja import NinjaAPI

from courses.api import courses_router
from accounts.api import auth_router

api = NinjaAPI(
    title="Sanad Academy API",
    version="1.0.0",
    description="REST API for courses, auth, and learner progress.",
)


@api.get("/health", tags=["Health"], operation_id="healthCheck")
def health_check(request):
    return {"status": "ok", "version": "1.0.0"}


api.add_router("/courses", courses_router)
api.add_router("/auth", auth_router)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/v1/", api.urls),   # version in the path from day one
]
# Interactive docs:  /api/docs      OpenAPI JSON: /api/openapi.json`,
          explanation: {
            ar: "كائن مركزي واحد يحمل هوية الواجهة، وموجّه لكل مجال يُركَّب ببادئته، ونقطة صحة مبكرة، وتركيب مُصدَّر تحت `api/v1/` بجانب الإدارة دون تعارض.",
            en: "One central object carrying the API identity, a router per domain mounted with its prefix, an early health endpoint, and a versioned mount under `api/v1/` beside the admin with no conflict.",
          },
          expectedOutput: `$ curl -s http://127.0.0.1:8000/api/v1/health
{"status": "ok", "version": "1.0.0"}
# Browser: http://127.0.0.1:8000/api/docs  -> grouped interactive docs`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: موجّه لكل مجال، لا ملف واحد لكل شيء",
            en: "Tip: one router per domain, not one file for everything",
          },
          body: {
            ar: "حين يتجاوز ملف `api.py` بضع مئات من الأسطر يصبح مراجعة الشيفرة والعمل المتوازي مؤلمين. قسّم بحسب المجال (`courses` و`auth` و`progress`) منذ البداية؛ فإعادة التقسيم لاحقًا بعد انتشار الاستيرادات أكلف بكثير.",
            en: "Once an `api.py` passes a few hundred lines, code review and parallel work become painful. Split by domain (`courses`, `auth`, `progress`) from the start; re-splitting later, after imports spread, costs far more.",
          },
        },
      },
      {
        title: {
          ar: "المخططات: إدخال مقيّد وإخراج آمن وتحقق `422` تلقائي",
          en: "Schemas: constrained input, safe output, automatic 422 validation",
        },
        paragraphs: {
          ar: [
            "عرّف مخططين منفصلين دائمًا: `CourseIn` لما تقبله بقيود صريحة عبر `Field` (طول أدنى وأقصى، قيمة افتراضية، وصف يظهر في الوثائق)، و`CourseOut` لما تعيده بحقول مختارة بعناية. الفصل بينهما قرار أمني قبل أن يكون تنظيميًا: نموذج `Course` قد يحمل حقولًا داخلية لا يجب أن يراها العميل، ولو أعدت النموذج كاملًا لتسربت مع أول حقل داخلي يُضاف لاحقًا دون أن ينتبه أحد. وبالمقابل، مخطط الإدخال الضيق يمنع هجوم الإسناد الجماعي (`Mass Assignment`) الذي يرسل فيه العميل حقلًا مثل `is_published=true` أو `owner_id` لغيره فيُحفظ دون قصد.",
            "حين يخالف الطلب المخطط — عنوان أقصر من الحد، أو نوع خاطئ، أو حقل مفقود — يرد Ninja تلقائيًا بـ`422` وقائمة أخطاء بحقل وموضع ورسالة، دون استدعاء دالتك. اختبر ذلك بنفسك بطلبات خاطئة عمدًا قبل كتابة أي تحقق يدوي؛ ستكتشف أن معظم «التحقق» الذي كنت تكتبه في العروض أصبح إعلانًا في المخطط. ما يبقى عليك هو التحقق الدلالي الذي يحتاج قاعدة البيانات أو سياق المستخدم — مثل تفرّد العنوان أو ملكية المورد — وهو موضوع القسم التالي والدرس التالي.",
          ],
          en: [
            "Always define two separate schemas: `CourseIn` for what you accept, with explicit `Field` constraints (minimum/maximum length, defaults, descriptions shown in docs), and `CourseOut` for what you return, with carefully chosen fields. Separating them is a security decision before an organizational one: the `Course` model may carry internal fields the client must never see, and returning the whole model would leak them with the first internal field added later, unnoticed. Conversely, a narrow input schema prevents mass-assignment attacks where a client sends a field like `is_published=true` or someone else's `owner_id` and it gets saved unintentionally.",
            "When a request violates the schema—a too-short title, a wrong type, a missing field—Ninja automatically responds 422 with a list of errors by field, location, and message, without calling your function. Test this yourself with deliberately wrong requests before writing any manual validation; you will find most 'validation' you used to write in views is now a schema declaration. What remains yours is semantic validation needing the database or user context—such as title uniqueness or resource ownership—the subject of the next section and lesson.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/schemas.py - input and output are separate contracts
from datetime import datetime

from ninja import Schema
from pydantic import Field


class CourseIn(Schema):
    title: str = Field(min_length=3, max_length=120)
    summary: str = Field(default="", max_length=500)
    level: str = Field(default="beginner", pattern="^(beginner|intermediate|advanced)$")
    price_cents: int = Field(default=0, ge=0, le=1_000_000)


class CourseOut(Schema):
    id: int
    title: str
    summary: str
    level: str
    price_cents: int
    created_at: datetime
    # Internal model fields (admin notes, cost data) are absent on purpose:
    # what is not declared here can never leak to clients.


class ErrorOut(Schema):
    code: str
    message: str`,
          explanation: {
            ar: "مخطط إدخال بقيود طول ونمط ومدى عددية ترفض الطلبات الخاطئة بـ`422` تلقائيًا، ومخطط إخراج بحقول مختارة فقط يمنع تسرب الحقول الداخلية والإسناد الجماعي.",
            en: "An input schema with length, pattern, and numeric-range constraints rejecting bad requests with automatic 422s, and an output schema with chosen fields only, preventing internal-field leaks and mass assignment.",
          },
          expectedOutput: `$ curl -s -X POST http://127.0.0.1:8000/api/v1/courses/ \
    -H "Content-Type: application/json" -d '{"title": "x", "price_cents": -5}'
{"detail": [
  {"loc": ["body", "title"], "msg": "String should have at least 3 characters"},
  {"loc": ["body", "price_cents"], "msg": "Input should be greater than or equal to 0"}
]}  # HTTP 422 - your view function was never called`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: لا تعِد النموذج كاملًا أبدًا",
            en: "Security: never return the whole model",
          },
          body: {
            ar: "إعادة كائن النموذج دون مخطط إخراج صريح تعني أن كل حقل يُضاف للنموذج مستقبلًا — ملاحظة داخلية أو تكلفة أو حالة مراجعة — يصبح عامًا فورًا. مخطط الإخراج قائمة سماح (`Allowlist`)؛ راجعه كأنه واجهة عامة لأنه كذلك فعلًا.",
            en: "Returning a model object without an explicit output schema means every field added to the model later—internal notes, costs, review state—becomes public immediately. The output schema is an allowlist; review it as a public interface, because it is one.",
          },
        },
      },
      {
        title: {
          ar: "عمليات `CRUD` كاملة: ربط المخططات بـ`ORM` وردود معلنة",
          en: "Full CRUD: wiring schemas to the ORM with declared responses",
        },
        paragraphs: {
          ar: [
            "اكتب العمليات دوالًا رقيقة: تستلم بيانات متحققًا منها، تستعلم أو تكتب عبر `ORM`، وتعيد كائنًا أو زوج `(status, body)` يطابق الإعلان في `response`. لاحظ ثلاث قواعد: إنشاء مورد جديد يعيد `201` لا `200`، وغياب المورد يعيد `404` بجسم خطأ معلن لا استثناءً غير معالج، والحذف الناجح يعيد `204` بلا جسم. ومعاملات الاستعلام مثل `search` و`level` تُعلن بقيم افتراضية وقيود في التوقيع نفسه، فتظهر في الوثائق وتُتحقق تلقائيًا بدل قراءة `request.GET` يدويًا وتحويل الأنواع بنفسك في كل مرة.",
            "أبقِ منطق الأعمال الثقيل خارج دالة النقطة النهائية: ضعه في طبقة خدمات (`services.py`) تستدعيها الواجهة والقوالب والمهام الخلفية معًا، فتبقى الدالة منسّقًا رقيقًا بين `HTTP` والخدمة. والجدول التالي يلخّص قرارات التصميم التي ستواجهها في كل نقطة نهائية جديدة؛ احسمها بوعي قبل كتابة الشيفرة، لأن تغيير العقد بعد أن يبني العميل عليه أكلف بكثير من اختياره صحيحًا أول مرة.",
          ],
          en: [
            "Write operations as thin functions: receive validated data, query or write via the ORM, and return an object or a `(status, body)` pair matching the `response` declaration. Note three rules: creating a resource returns 201, not 200; a missing resource returns 404 with a declared error body, not an unhandled exception; successful deletion returns 204 with no body. Query parameters such as `search` and `level` are declared with defaults and constraints in the signature itself, appearing in docs and validated automatically instead of reading `request.GET` and converting types by hand every time.",
            "Keep heavy business logic out of the endpoint function: put it in a services layer (`services.py`) called by the API, templates, and background tasks alike, leaving the function a thin coordinator between HTTP and service. The table below summarizes design decisions you will face at every new endpoint; settle them deliberately before writing code, because changing a contract after clients build on it costs far more than choosing correctly the first time.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/api.py - thin endpoints: validated in, declared responses out
from django.shortcuts import get_object_or_404
from ninja import Router

from .models import Course
from .schemas import CourseIn, CourseOut, ErrorOut

courses_router = Router(tags=["Courses"])


@courses_router.get("/", response=list[CourseOut])
def list_courses(request, search: str = "", level: str | None = None):
    qs = Course.objects.filter(is_published=True).order_by("-created_at")
    if search:
        qs = qs.filter(title__icontains=search)
    if level:
        qs = qs.filter(level=level)
    return qs


@courses_router.post("/", response={201: CourseOut})
def create_course(request, payload: CourseIn):
    course = Course.objects.create(**payload.dict())
    return 201, course


@courses_router.get("/{course_id}", response={200: CourseOut, 404: ErrorOut})
def get_course(request, course_id: int):
    course = Course.objects.filter(id=course_id, is_published=True).first()
    if course is None:
        return 404, {"code": "NOT_FOUND", "message": "Course not found."}
    return course


@courses_router.delete("/{course_id}", response={204: None, 404: ErrorOut})
def delete_course(request, course_id: int):
    course = get_object_or_404(Course, id=course_id)
    course.delete()
    return 204, None`,
          explanation: {
            ar: "عمليات رقيقة بردود معلنة لكل رمز حالة، ومعاملات استعلام متحقق منها في التوقيع، و`404` بجسم خطأ ثابت بدل استثناء مكشوف.",
            en: "Thin operations with a declared response per status code, signature-validated query parameters, and a 404 with a fixed error body instead of an exposed exception.",
          },
          expectedOutput: `$ curl -s -X POST http://127.0.0.1:8000/api/v1/courses/ \
    -H "Content-Type: application/json" \
    -d '{"title": "Django Ninja", "level": "intermediate"}' -w "\n%{http_code}\n"
{"id": 7, "title": "Django Ninja", "summary": "", "level": "intermediate",
 "price_cents": 0, "created_at": "2026-12-26T18:00:00Z"}
201`,
        },
        table: {
          title: {
            ar: "قرارات تصميم كل نقطة نهائية قبل كتابة شيفرتها",
            en: "Design decisions for every endpoint before writing its code",
          },
          headers: {
            ar: ["القرار", "الاختيار السليم", "الخطأ الشائع"],
            en: ["Decision", "Sound choice", "Common mistake"],
          },
          rows: [
            {
              cellsAr: [
                "مخطط الإخراج",
                "`Schema` بحقول مختارة (قائمة سماح)",
                "إعادة النموذج كاملًا فيتسرب كل حقل جديد",
              ],
              cellsEn: [
                "Output schema",
                "A schema with chosen fields (allowlist)",
                "Returning the whole model, leaking every new field",
              ],
            },
            {
              cellsAr: [
                "رمز الإنشاء",
                "`201` مع جسم المورد المنشأ",
                "`200` عام لكل نجاح فيضيع المعنى",
              ],
              cellsEn: [
                "Creation status",
                "201 with the created resource body",
                "A generic 200 for every success, losing meaning",
              ],
            },
            {
              cellsAr: [
                "غياب المورد",
                "`404` بجسم خطأ معلن ثابت الشكل",
                "استثناء غير معالج أو `500` مكشوف",
              ],
              cellsEn: [
                "Missing resource",
                "404 with a declared, fixed-shape error body",
                "An unhandled exception or exposed 500",
              ],
            },
            {
              cellsAr: [
                "التحقق الشكلي",
                "قيود `Field` في مخطط الإدخال ترفض بـ`422`",
                "فحوص يدوية متكررة داخل كل دالة",
              ],
              cellsEn: [
                "Shape validation",
                "`Field` constraints in the input schema rejecting with 422",
                "Repeated manual checks inside every function",
              ],
            },
            {
              cellsAr: [
                "منطق الأعمال",
                "طبقة خدمات تستدعيها نقطة رقيقة",
                "منطق ثقيل داخل الدالة لا يُعاد استخدامه",
              ],
              cellsEn: [
                "Business logic",
                "A services layer called by a thin endpoint",
                "Heavy logic inside the function, never reused",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الوثائق عقد لا زينة",
            en: "Note: the docs are a contract, not decoration",
          },
          body: {
            ar: "صفحة `/api/docs` مولّدة من توقيعاتك، فأي اختلاف بين الإعلان والسلوك الفعلي خطأ في العقد يكتشفه العميل في الإنتاج. اجعل مراجعة الوثائق جزءًا من مراجعة كل نقطة نهائية جديدة، وستولّد الواجهة الأمامية أنواعها منها بثقة.",
            en: "The `/api/docs` page is generated from your signatures, so any gap between declaration and actual behavior is a contract bug clients discover in production. Make reviewing the docs part of reviewing every new endpoint, and the frontend will generate its types from them with confidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "مخطط واحد للإدخال والإخراج معًا",
          en: "One schema for both input and output",
        },
        body: {
          ar: "إعادة استخدام المخطط نفسه في الاتجاهين تعني أن العميل يستطيع إرسال حقول الإخراج فقط مثل `id` أو `is_published` فتُحفظ، وأن حقولًا داخلية تتسرب للخارج. افصل دائمًا: إدخال ضيق مقيّد، وإخراج مختار بعناية.",
          en: "Reusing one schema both ways lets clients send output-only fields like `id` or `is_published` and have them saved, and leaks internal fields outward. Always separate: narrow constrained input, carefully chosen output.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نقاط نهائية سمينة تحمل منطق الأعمال كله",
          en: "Fat endpoints carrying all business logic",
        },
        body: {
          ar: "حين تعيش قواعد الأعمال داخل دالة النقطة النهائية لا تستطيع القوالب ولا المهام الخلفية ولا الاختبارات الوحدوية إعادة استخدامها دون محاكاة `HTTP`. انقل المنطق إلى خدمات، وأبقِ الدالة منسّقًا رقيقًا بين الطلب والخدمة والرد.",
          en: "When business rules live inside the endpoint function, templates, background tasks, and unit tests cannot reuse them without simulating HTTP. Move logic into services and keep the function a thin coordinator between request, service, and response.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إهمال إصدار المسار حتى أول تغيير كاسر",
          en: "Ignoring path versioning until the first breaking change",
        },
        body: {
          ar: "تركيب الواجهة تحت `api/` بلا إصدار يبدو أبسط اليوم، لكن أول تغيير كاسر للعقد سيكسر كل عميل قائم دفعة واحدة. ابدأ بـ`api/v1/` منذ اليوم الأول؛ كلفته صفر تقريبًا وحرية التطور التي يمنحها كبيرة.",
          en: "Mounting under `api/` with no version looks simpler today, but the first breaking contract change will break every existing client at once. Start with `api/v1/` from day one; it costs almost nothing and buys large freedom to evolve.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "واجهة دروس كاملة بمخططين منفصلين",
          en: "A complete lessons API with separate schemas",
        },
        prompt: {
          ar: "ابنِ موجّه `lessons` بنقاط قائمة وإنشاء وجلب وحذف، مع مخطط إدخال مقيّد (عنوان ومدة بالدقائق بين 1 و600 ومستوى من قيم محددة) ومخطط إخراج لا يكشف حقلًا داخليًا واحدًا على الأقل موجودًا في نموذجك، وردود معلنة لكل رمز حالة.",
          en: "Build a `lessons` router with list, create, retrieve, and delete endpoints, a constrained input schema (title, duration in minutes between 1 and 600, level from fixed values), an output schema hiding at least one internal model field, and declared responses for every status code.",
        },
        requirements: {
          ar: [
            "موجّه موسوم يُركَّب تحت `api/v1/lessons` ويظهر مجمّعًا في `/api/docs`.",
            "طلب إدخال خاطئ يعيد `422` بتفاصيل الحقول دون استدعاء الدالة.",
            "إنشاء ناجح يعيد `201`، ومورد غائب يعيد `404` بجسم خطأ ثابت، وحذف يعيد `204`.",
          ],
          en: [
            "A tagged router mounted under `api/v1/lessons`, grouped in `/api/docs`.",
            "Invalid input returns 422 with field detail without calling the function.",
            "Successful creation returns 201, a missing resource 404 with a fixed error body, deletion 204.",
          ],
        },
        hint: {
          ar: "ابدأ بالمخططين قبل الدوال؛ فحين يستقر العقد تصبح الدوال سطورًا قليلة لكل عملية، وتتحقق الوثائق من نفسها.",
          en: "Start with the two schemas before the functions; once the contract settles, each operation is a few lines and the docs verify themselves.",
        },
        solution: {
          language: "python",
          code: `# lessons/schemas.py
from ninja import Schema
from pydantic import Field


class LessonIn(Schema):
    title: str = Field(min_length=3, max_length=140)
    duration_minutes: int = Field(ge=1, le=600)
    level: str = Field(default="beginner",
                       pattern="^(beginner|intermediate|advanced)$")


class LessonOut(Schema):
    id: int
    title: str
    duration_minutes: int
    level: str
    # model.internal_review_note is deliberately absent


# lessons/api.py
from ninja import Router
from .models import Lesson
from .schemas import LessonIn, LessonOut

lessons_router = Router(tags=["Lessons"])


@lessons_router.get("/", response=list[LessonOut])
def list_lessons(request):
    return Lesson.objects.order_by("id")


@lessons_router.post("/", response={201: LessonOut})
def create_lesson(request, payload: LessonIn):
    return 201, Lesson.objects.create(**payload.dict())


@lessons_router.get("/{lesson_id}", response={200: LessonOut, 404: dict})
def get_lesson(request, lesson_id: int):
    lesson = Lesson.objects.filter(id=lesson_id).first()
    if lesson is None:
        return 404, {"code": "NOT_FOUND", "message": "Lesson not found."}
    return lesson


@lessons_router.delete("/{lesson_id}", response={204: None, 404: dict})
def delete_lesson(request, lesson_id: int):
    deleted, _ = Lesson.objects.filter(id=lesson_id).delete()
    if not deleted:
        return 404, {"code": "NOT_FOUND", "message": "Lesson not found."}
    return 204, None

# config/urls.py: api.add_router("/lessons", lessons_router)`,
          explanation: {
            ar: "عقد واضح بمخططين منفصلين ودوال رقيقة وردود معلنة؛ التحقق الشكلي كله في المخطط، والحقل الداخلي لا يظهر في أي رد.",
            en: "A clear contract with separate schemas, thin functions, and declared responses; all shape validation lives in the schema, and the internal field appears in no response.",
          },
        },
      },
      {
        title: {
          ar: "بحث وتصفية بمعاملات استعلام متحقق منها",
          en: "Search and filtering with validated query parameters",
        },
        prompt: {
          ar: "وسّع نقطة قائمة الدورات بمعاملات استعلام: نص بحث اختياري، ومستوى من قيم محددة، وحد أقصى لعدد النتائج بين 1 و100 بقيمة افتراضية 20، بحيث ترفض القيم الخاطئة بـ`422` وتظهر كلها موثقة في `OpenAPI` دون قراءة `request.GET` يدويًا.",
          en: "Extend the course-list endpoint with query parameters: optional search text, a level from fixed values, and a result limit between 1 and 100 defaulting to 20, so invalid values are rejected with 422 and all appear documented in OpenAPI without reading `request.GET` manually.",
        },
        requirements: {
          ar: [
            "معاملات معلنة في التوقيع بقيود وقيم افتراضية، لا قراءة يدوية من `request.GET`.",
            "`limit=0` أو `limit=500` أو مستوى غير معروف يعيد `422`.",
            "الترتيب ثابت وحتمي حتى لا تتذبذب النتائج بين الطلبات.",
          ],
          en: [
            "Parameters declared in the signature with constraints and defaults, no manual `request.GET` reading.",
            "`limit=0`, `limit=500`, or an unknown level returns 422.",
            "Ordering is fixed and deterministic so results do not wobble between requests.",
          ],
        },
        hint: {
          ar: "استخدم `Query` من `ninja` مع `Field` لقيود معاملات الاستعلام، وتذكّر أن حد النتائج حماية أداء قبل أن يكون ميزة.",
          en: "Use `Query` from `ninja` with `Field` for query-parameter constraints, and remember a result limit is performance protection before it is a feature.",
        },
        solution: {
          language: "python",
          code: `# courses/api.py - validated query parameters in the signature
from ninja import Query, Router
from pydantic import Field

from .models import Course
from .schemas import CourseOut

courses_router = Router(tags=["Courses"])


class CourseFilter(Query):
    search: str = ""
    level: str | None = Field(
        default=None, pattern="^(beginner|intermediate|advanced)$")
    limit: int = Field(default=20, ge=1, le=100)


@courses_router.get("/", response=list[CourseOut])
def list_courses(request, filters: CourseFilter = Query(...)):
    qs = Course.objects.filter(is_published=True).order_by("-created_at", "-id")
    if filters.search:
        qs = qs.filter(title__icontains=filters.search)
    if filters.level:
        qs = qs.filter(level=filters.level)
    return qs[: filters.limit]

# GET /api/v1/courses/?level=expert      -> 422 (pattern)
# GET /api/v1/courses/?limit=500         -> 422 (le=100)
# GET /api/v1/courses/?search=django     -> 200, at most 20 rows`,
          explanation: {
            ar: "مخطط معاملات استعلام واحد يجمع القيود والافتراضيات والتوثيق، وترتيب حتمي بمفتاحين، وحد نتائج يحمي قاعدة البيانات من طلبات غير محدودة.",
            en: "One query-parameter schema gathering constraints, defaults, and documentation, deterministic two-key ordering, and a result limit protecting the database from unbounded requests.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Django Ninja يولّد التحقق والتسلسل ووثائق `OpenAPI` من توقيع الدالة والمخططات، فالعقد مكتوب مرة واحدة في الشيفرة.",
      "موجّه لكل مجال يُركَّب على `NinjaAPI` واحد تحت مسار مُصدَّر `api/v1/` مع وسوم تنظّم الوثائق والملكية.",
      "مخططا إدخال وإخراج منفصلان دائمًا: إدخال مقيّد يرفض بـ`422` ويمنع الإسناد الجماعي، وإخراج قائمة سماح تمنع تسرب الحقول الداخلية.",
      "ردود الحالة معلنة في التوقيع: `201` للإنشاء و`404` بجسم خطأ ثابت و`204` للحذف، فلا سلوك غير موثق.",
      "النقاط النهائية رقيقة تنسّق بين `HTTP` وطبقة خدمات تحمل منطق الأعمال القابل لإعادة الاستخدام والاختبار.",
    ],
    takeawaysEn: [
      "Django Ninja generates validation, serialization, and OpenAPI docs from function signatures and schemas, so the contract is written once in code.",
      "One router per domain mounted on a single `NinjaAPI` under a versioned `api/v1/` path, with tags organizing docs and ownership.",
      "Input and output schemas are always separate: constrained input rejecting with 422 and preventing mass assignment, output as an allowlist preventing internal-field leaks.",
      "Status responses are declared in the signature: 201 for creation, 404 with a fixed error body, 204 for deletion—no undocumented behavior.",
      "Endpoints stay thin, coordinating between HTTP and a services layer holding reusable, testable business logic.",
    ],
    glossary: [
      {
        term: "Router",
        definition: {
          ar: "مجموعة نقاط نهائية لمجال واحد تُركَّب على `NinjaAPI` ببادئة مسار ووسوم.",
          en: "A group of endpoints for one domain, mounted on the `NinjaAPI` with a path prefix and tags.",
        },
      },
      {
        term: "Schema",
        definition: {
          ar: "صنف `Pydantic` يصف شكل البيانات وقيودها للإدخال أو الإخراج ويولّد التحقق والتوثيق.",
          en: "A Pydantic class describing data shape and constraints for input or output, generating validation and docs.",
        },
      },
      {
        term: "OpenAPI Contract",
        definition: {
          ar: "وثيقة مولّدة تصف كل نقطة نهائية ومدخلاتها وردودها، يعتمد عليها العميل لتوليد الأنواع والاختبارات.",
          en: "The generated document describing every endpoint, its inputs, and responses, which clients rely on for types and tests.",
        },
      },
      {
        term: "Mass Assignment",
        definition: {
          ar: "هجوم يرسل فيه العميل حقولًا غير مقصودة مثل `is_published` فتُحفظ إن لم يكن مخطط الإدخال ضيقًا.",
          en: "An attack where a client sends unintended fields like `is_published` that get saved if the input schema is not narrow.",
        },
      },
      {
        term: "422 Unprocessable Entity",
        definition: {
          ar: "رمز رفض البيانات المخالفة للمخطط مع تفاصيل حقل بحقل، يحدث قبل استدعاء دالة النقطة النهائية.",
          en: "The status rejecting schema-violating data with field-by-field detail, before the endpoint function is called.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-ninja-foundations-demo.py - schema validation + routing simulation
# (pure-Python simulation labelled as such: no Django/Ninja install needed)
import re
from dataclasses import dataclass, field


@dataclass
class CourseIn:  # stands in for a Ninja/Pydantic input schema
    title: str
    level: str = "beginner"
    price_cents: int = 0

    def validate(self) -> list[str]:
        errors = []
        if not 3 <= len(self.title) <= 120:
            errors.append("title: length must be 3..120")
        if not re.fullmatch(r"beginner|intermediate|advanced", self.level):
            errors.append("level: unknown value")
        if not 0 <= self.price_cents <= 1_000_000:
            errors.append("price_cents: out of range")
        return errors


@dataclass
class Store:
    rows: list[dict] = field(default_factory=list)
    next_id: int = 1

    def create(self, payload: CourseIn) -> tuple[int, dict]:
        errors = payload.validate()          # Ninja would answer 422 here
        if errors:
            return 422, {"detail": errors}
        row = {"id": self.next_id, "title": payload.title,
               "level": payload.level, "price_cents": payload.price_cents}
        self.next_id += 1
        self.rows.append(row)
        return 201, row                       # output schema = allowlist

    def get(self, course_id: int) -> tuple[int, dict]:
        for row in self.rows:
            if row["id"] == course_id:
                return 200, row
        return 404, {"code": "NOT_FOUND", "message": "Course not found."}


store = Store()
print(store.create(CourseIn(title="Django Ninja", level="intermediate")))
print(store.create(CourseIn(title="x", price_cents=-5)))
print(store.get(1))
print(store.get(99))

# Output:
# (201, {'id': 1, 'title': 'Django Ninja', 'level': 'intermediate', 'price_cents': 0})
# (422, {'detail': ['title: length must be 3..120', 'price_cents: out of range']})
# (200, {'id': 1, ...})
# (404, {'code': 'NOT_FOUND', 'message': 'Course not found.'})`,
    quiz: [
      {
        questionAr:
          "أعادت نقطة نهائية كائن النموذج مباشرة دون مخطط إخراج، وبعد شهر أُضيف حقل `internal_cost` للنموذج فظهر للعملاء فورًا. ما الدرس الهندسي؟",
        questionEn:
          "An endpoint returned the model object directly with no output schema; a month later an `internal_cost` field was added to the model and immediately appeared to clients. What is the engineering lesson?",
        optionsAr: [
          "المشكلة في تسمية الحقل وكان يجب تسميته باسم أقل وضوحًا",
          "مخطط الإخراج قائمة سماح إلزامية؛ بدونه يصبح كل حقل مستقبلي في النموذج عامًا تلقائيًا",
          "يجب حذف الحقل من النموذج والاحتفاظ به في ملف خارجي",
          "الحل إعادة تشغيل الخادم بعد كل هجرة حتى لا تظهر الحقول الجديدة",
        ],
        optionsEn: [
          "The problem is the field name; it should have been named less clearly",
          "The output schema is a mandatory allowlist; without it every future model field becomes public automatically",
          "The field should be deleted from the model and kept in an external file",
          "Restart the server after every migration so new fields do not appear",
        ],
        answer: 1,
        explanationAr:
          "التسرب نتيجة غياب قائمة السماح لا التسمية؛ حذف الحقل يفقد بيانات مشروعة داخليًا، وإعادة التشغيل لا تغيّر ما يُسلسَل في الرد.",
        explanationEn:
          "The leak results from the missing allowlist, not the name; deleting the field loses legitimate internal data, and restarting does not change what gets serialized.",
      },
      {
        questionAr:
          "أرسل عميل طلب إنشاء بعنوان من حرفين وسعر سالب فعاد `422` بتفاصيل الحقلين دون أن تُستدعى دالتك. أين حدث التحقق ولماذا يهم؟",
        questionEn:
          "A client sent a create request with a two-character title and a negative price and got a 422 with both fields' details, without your function being called. Where did validation happen, and why does it matter?",
        optionsAr: [
          "في قاعدة البيانات عبر قيود الجدول، ودالتك لم تُستدعَ لأن الخادم تعطّل",
          "في متصفح العميل، ولا يمكن الوثوق به أبدًا",
          "في وسيط `Middleware` عام يفحص كل الطلبات بنفس القواعد",
          "في مخطط الإدخال قبل الدالة، فتصل منطقَ الأعمال بيانات نظيفة مضمونة النوع والحدود دائمًا",
        ],
        optionsEn: [
          "In the database via table constraints, and your function was skipped because the server crashed",
          "In the client's browser, which can never be trusted",
          "In generic middleware checking every request with the same rules",
          "In the input schema before the function, so business logic always receives clean, type- and bound-guaranteed data",
        ],
        answer: 3,
        explanationAr:
          "قيود `Field` في المخطط ترفض الطلب قبل الدالة؛ قيود قاعدة البيانات خط دفاع أخير لا مصدر رسائل `422` المفصلة، وتحقق المتصفح لا يغني عن تحقق الخادم.",
        explanationEn:
          "`Field` constraints in the schema reject before the function; database constraints are a last line of defense, not the source of detailed 422s, and browser validation never replaces server validation.",
      },
      {
        questionAr:
          "فريق يريد تغيير شكل رد نقطة قائمة الدورات تغييرًا كاسرًا بينما تطبيق جوال منشور يعتمد الشكل الحالي. ما التصميم الذي كان يجب أن يكون موجودًا منذ البداية؟",
        questionEn:
          "A team wants a breaking change to the course-list response shape while a published mobile app depends on the current shape. What design should have existed from the start?",
        optionsAr: [
          "تركيب الواجهة تحت مسار مُصدَّر `api/v1/` فيُطلق الشكل الجديد في `v2` ويبقى `v1` عاملًا للعملاء القائمين",
          "إجبار كل المستخدمين على تحديث التطبيق في اليوم نفسه",
          "تغيير الشكل بصمت وأمل أن يتحمل العميل الحقول المفقودة",
          "نسخ المشروع كاملًا إلى خادم ثانٍ للشكل الجديد",
        ],
        optionsEn: [
          "Mounting the API under a versioned `api/v1/` path, so the new shape ships in `v2` while `v1` keeps serving existing clients",
          "Forcing every user to update the app on the same day",
          "Changing the shape silently and hoping the client tolerates missing fields",
          "Copying the whole project to a second server for the new shape",
        ],
        answer: 0,
        explanationAr:
          "الإصدار في المسار منذ اليوم الأول يمنح حرية التطور دون كسر العملاء؛ الإجبار على التحديث غير واقعي، والتغيير الصامت يكسر العقد، ونسخ المشروع مضاعفة كلفة بلا داعٍ.",
        explanationEn:
          "Path versioning from day one grants freedom to evolve without breaking clients; forced updates are unrealistic, silent changes break the contract, and copying the project doubles cost needlessly.",
      },
      {
        questionAr:
          "نقطة إنشاء تعيد `200` عند النجاح و`500` عند غياب مورد مرتبط، والوثائق لا تذكر أيًا منهما. ما الإصلاح الصحيح في Ninja؟",
        questionEn:
          "A create endpoint returns 200 on success and 500 when a related resource is missing, and the docs mention neither. What is the correct Ninja fix?",
        optionsAr: [
          "إخفاء الوثائق حتى لا يلاحظ العملاء الاختلاف",
          "إعادة `200` دائمًا مع حقل `ok` منطقي داخل الجسم",
          "إعلان الردود في التوقيع `response={201: Out, 404: ErrorOut}` وإعادة أزواج `(status, body)` مطابقة، فيصبح السلوك عقدًا موثقًا",
          "تسجيل الأخطاء في السجلّات فقط وترك الردود كما هي",
        ],
        optionsEn: [
          "Hide the docs so clients do not notice the mismatch",
          "Always return 200 with a boolean `ok` field in the body",
          "Declare responses in the signature `response={201: Out, 404: ErrorOut}` and return matching `(status, body)` pairs, making behavior a documented contract",
          "Only log the errors and leave responses as they are",
        ],
        answer: 2,
        explanationAr:
          "العقد يُعلن في التوقيع ويُطابَق في الإعادة؛ إخفاء الوثائق أو `200` الدائم يدمران معنى رموز الحالة، والتسجيل وحده لا يصلح عقد العميل.",
        explanationEn:
          "The contract is declared in the signature and matched in returns; hiding docs or an eternal 200 destroys status-code meaning, and logging alone does not fix the client contract.",
      },
    ],
  },
  {
    slug: "django-ninja-auth-openapi-errors",
    titleAr:
      "مصادقة `API` وحماية `CSRF` والأخطاء الموحدة والترقيم ووثائق `OpenAPI`",
    titleEn:
      "API authentication, CSRF protection, unified errors, pagination, and OpenAPI docs",
    summaryAr:
      "تأمين واجهة Django Ninja وتجهيزها لعملاء حقيقيين: مصادقة الجلسة (`Session Auth`) للمتصفح مع حماية `CSRF` ونقطة جلب الرمز كما في باك إند أكاديمية سند، ومتى تختار رموز `Bearer` بدلًا منها، فرض الملكية والصلاحيات داخل كل عملية حتى لا يقرأ مستخدم بيانات غيره، غلاف خطأ موحد (`Error Envelope`) برموز مستقرة عبر معالجات استثناءات مركزية، ترقيم صفحات (`Pagination`) يحمي الأداء، وضبط وثائق `OpenAPI` بوصفها عقدًا يُولّد منه العميل أنواعه.",
    summaryEn:
      "Securing a Django Ninja API for real clients: session authentication for browsers with CSRF protection and a token endpoint as in the Sanad Academy backend, when to choose Bearer tokens instead, enforcing ownership and permissions inside every operation so no user reads another's data, a unified error envelope with stable codes via central exception handlers, pagination protecting performance, and governing the OpenAPI docs as the contract clients generate types from.",
    duration: "120 دقيقة",
    source: "https://django-ninja.dev/guides/authentication/",
    prerequisitesAr: [
      "الدرس السابق: موجّهات ومخططات إدخال وإخراج وردود معلنة في Django Ninja.",
      "مصادقة Django وجلساته وصلاحياته من الوحدة الثانية، ومفهوم حماية `CSRF` في النماذج.",
      "فهم ملفات تعريف الارتباط (`Cookies`) وخصائص `HttpOnly` و`SameSite` و`Secure`.",
    ],
    prerequisitesEn: [
      "The previous lesson: routers, input/output schemas, and declared responses in Django Ninja.",
      "Django authentication, sessions, and permissions from Unit 2, plus CSRF protection in forms.",
      "Cookies and the `HttpOnly`, `SameSite`, and `Secure` attributes.",
    ],
    objectivesAr: [
      "حماية نقاط نهائية بمصادقة جلسة `django_auth` مع تفعيل `CSRF` ونقطة جلب رمز للواجهة الأمامية.",
      "التمييز بين مصادقة الجلسة ورموز `Bearer` واختيار المناسبة بحسب نوع العميل وموضع تخزين السر.",
      "فرض الملكية داخل الاستعلام نفسه بحيث يعيد مورد مستخدم آخر `404` لا `403` كاشفًا للوجود.",
      "توحيد كل الأخطاء في غلاف ثابت برمز مستقر عبر معالجات استثناءات مركزية دون تسريب تفاصيل داخلية.",
      "ترقيم القوائم الكبيرة بـ`paginate` وضبط وثائق `OpenAPI` عنوانًا ووصفًا وعمليات مسمّاة.",
    ],
    objectivesEn: [
      "Protect endpoints with `django_auth` session authentication, CSRF enabled, and a token endpoint for the frontend.",
      "Distinguish session authentication from Bearer tokens and choose by client type and where the secret lives.",
      "Enforce ownership inside the query itself so another user's resource returns 404, not an existence-revealing 403.",
      "Unify all errors in a fixed envelope with stable codes via central exception handlers, leaking no internals.",
      "Paginate large lists with `paginate` and govern OpenAPI docs with title, description, and named operations.",
    ],
    explanationAr: [
      "المصادقة في `API` ليست خيارًا واحدًا بل قرارًا بحسب العميل. حين يكون العميل متصفحًا على النطاق نفسه أو نطاق شقيق — كما في أكاديمية سند حيث واجهة `Next.js` تكلّم باك إند Django — فمصادقة **الجلسة (`Session Auth`)** هي الأقوى افتراضيًا: ملف تعريف `HttpOnly` لا تستطيع شيفرة `JavaScript` قراءته فلا يسرقه هجوم `XSS`، وإبطاله فوري من الخادم عند تسجيل الخروج أو الاشتباه، ولا سرّ يُخزَّن في `localStorage`. ثمنها أن المتصفح يرسل ملف التعريف تلقائيًا مع كل طلب، وهذا بالضبط ما يجعل حماية `CSRF` إلزامية على كل عملية مغيّرة للحالة. أما عملاء غير المتصفح — تطبيق جوال أصيل أو تكامل خادم لخادم — فيناسبهم رمز `Bearer` في ترويسة `Authorization`، حيث لا إرسال تلقائيًا فلا `CSRF`، لكن عبء حماية الرمز وتدويره وإبطاله ينتقل إليك.",
      "في Django Ninja تُفعَّل مصادقة الجلسة بتمرير `auth=django_auth` على الموجّه أو العملية، وتُفعَّل حماية `CSRF` على مستوى الواجهة بـ`NinjaAPI(csrf=True)`؛ فتتحقق Django من رمز `X-CSRFToken` في كل طلب مغيّر للحالة كما تفعل مع النماذج تمامًا. ولأن الواجهة الأمامية المنفصلة تحتاج الرمز قبل أول `POST`، توفّر نقطة `GET` صغيرة تعيد `get_token(request)` — وهو النمط نفسه المستخدم في باك إند الأكاديمية — فتقرأ الواجهة الرمز وترسله ترويسةً مع كل كتابة، بينما يبقى ملف تعريف الجلسة `HttpOnly` بعيدًا عن شيفرتها. ولاحظ أن طلبات `GET` الآمنة لا تحتاج رمزًا؛ فإذا وجدت نفسك تحتاج `CSRF` على قراءة، فغالبًا عمليتك تغيّر حالة خفية ويجب إعادة تصميمها.",
      "المصادقة تجيب «من أنت؟» لكن **التفويض (`Authorization`)** يجيب «ما الذي يحق لك؟» وهو مسؤوليتك في كل عملية. القاعدة العملية: ادمج الملكية في الاستعلام نفسه — `Progress.objects.filter(user=request.user, ...)` — بدل جلب المورد ثم فحص مالكه؛ فحين لا يطابق الاستعلام شيئًا يعيد `404` مطابقًا لغياب المورد أصلًا، فلا يحصل مهاجم يخمّن المعرّفات على مرشد وجود (`Existence Oracle`) يميّز به «موجود لكن ليس لك» (`403`) من «غير موجود» (`404`). وينطبق المبدأ على التقييم في الخادم: درجة امتحان تُحسب في الباك إند من إجابات مرسلة، لا تُقبل جاهزة من العميل؛ فأي قيمة يرسلها العميل عن نفسه — درجة أو صلاحية أو سعر — ادّعاء يحتاج تحققًا خادميًا لا حقيقة تُحفظ.",
      "أخيرًا، تجربة العميل مع واجهتك تُبنى على ثلاث ركائز. **غلاف خطأ موحد**: كل خطأ — تحقق أو مصادقة أو غياب أو عطل داخلي — يعود بالشكل نفسه `{code, message}` برمز مستقر يبرمج العميل ضده، بينما تبقى التفاصيل الداخلية في سجلّاتك مرتبطة بمعرّف طلب. **الترقيم (`Pagination`)**: قائمة بلا حد قنبلة أداء تنفجر مع نمو البيانات، فاستخدم `@paginate` ليعود الرد بعناصر وعدد كلي وحدود افتراضية آمنة. **وثائق `OpenAPI` منضبطة**: عنوان ووصف ووسوم وأسماء عمليات (`operation_id`) مستقرة، لأن الواجهة تولّد أنواع `TypeScript` منها؛ فكل تغيير غير معلن في العقد كسر صامت لعميلك.",
    ],
    explanationEn: [
      "API authentication is not one choice but a decision per client. When the client is a browser on the same or a sibling domain—as at Sanad Academy, where the Next.js frontend talks to the Django backend—**session authentication** is the strongest default: an `HttpOnly` cookie JavaScript cannot read, so XSS cannot steal it; instant server-side revocation on logout or suspicion; and no secret stored in `localStorage`. Its price is that the browser sends the cookie automatically with every request, which is exactly why CSRF protection is mandatory on every state-changing operation. Non-browser clients—a native mobile app or server-to-server integration—suit a Bearer token in the `Authorization` header, where nothing is sent automatically so there is no CSRF, but protecting, rotating, and revoking the token becomes your burden.",
      "In Django Ninja, session auth is enabled by passing `auth=django_auth` on the router or operation, and CSRF protection at the API level with `NinjaAPI(csrf=True)`; Django then verifies the `X-CSRFToken` header on every state-changing request exactly as with forms. Because a separate frontend needs the token before its first POST, provide a small GET endpoint returning `get_token(request)`—the same pattern used in the Academy backend—so the frontend reads the token and sends it as a header with every write, while the session cookie stays `HttpOnly`, away from its code. Note safe GET requests need no token; if you find yourself needing CSRF on a read, your operation probably changes hidden state and should be redesigned.",
      "Authentication answers 'who are you?' but **authorization** answers 'what may you do?', and it is your responsibility in every operation. The practical rule: fold ownership into the query itself—`Progress.objects.filter(user=request.user, ...)`—instead of fetching the resource then checking its owner; when the query matches nothing it returns a 404 identical to the resource not existing, so an attacker guessing identifiers gets no existence oracle distinguishing 'exists but not yours' (403) from 'does not exist' (404). The same principle applies to server-side grading: an exam score is computed in the backend from submitted answers, never accepted ready-made from the client; any value a client sends about itself—score, permission, price—is a claim needing server verification, not a fact to store.",
      "Finally, the client experience of your API rests on three pillars. A **unified error envelope**: every error—validation, auth, absence, internal failure—returns in the same `{code, message}` shape with a stable code clients program against, while internal detail stays in your logs tied to a request ID. **Pagination**: an unbounded list is a performance bomb that explodes as data grows, so use `@paginate` to return items plus a total count with safe default limits. **Governed OpenAPI docs**: title, description, tags, and stable operation IDs, because the frontend generates TypeScript types from them; every undeclared contract change is a silent break for your client.",
    ],
    sections: [
      {
        title: {
          ar: "مصادقة الجلسة مع `CSRF`: النمط الكامل للواجهة المنفصلة",
          en: "Session auth with CSRF: the complete separate-frontend pattern",
        },
        paragraphs: {
          ar: [
            "فعّل الحماية على مستويين: `NinjaAPI(csrf=True)` يجعل Django يتحقق من رمز `CSRF` في كل كتابة، و`auth=django_auth` على الموجّه يجعل كل عملية فيه تتطلب مستخدمًا مسجلًا فيعيد `401` لغير المسجل قبل استدعاء دالتك. ثم وفّر نقطة `GET /auth/csrf` تعيد الرمز الحالي بـ`get_token(request)`؛ تطلبها الواجهة عند الإقلاع وتحتفظ بالرمز في الذاكرة وترسله ترويسة `X-CSRFToken` مع كل `POST`/`PUT`/`DELETE`. تسجيل الدخول نفسه يتم بـ`authenticate` و`login` من Django فيدور مفتاح الجلسة تلقائيًا حمايةً من تثبيت الجلسة (`Session Fixation`).",
            "اضبط ملفات التعريف في الإعدادات بوعي: `SESSION_COOKIE_HTTPONLY=True` افتراضيًا، و`SESSION_COOKIE_SECURE` و`CSRF_COOKIE_SECURE` بقيمة `not DEBUG`، و`SameSite=Lax` توازنًا بين الحماية وقابلية الاستخدام، و`CSRF_TRUSTED_ORIGINS` بأصول واجهتك الصريحة لا بنجمة شاملة. واختبر النمط كاملًا بطلبات حقيقية: كتابة بلا رمز تعيد `403`، وبغير تسجيل تعيد `401`، وبالرمز والجلسة تنجح — ثلاث حالات يجب أن تغطيها اختباراتك في الدرس التالي.",
          ],
          en: [
            "Enable protection at two levels: `NinjaAPI(csrf=True)` makes Django verify the CSRF token on every write, and `auth=django_auth` on the router makes every operation in it require a logged-in user, returning 401 to anonymous callers before your function runs. Then provide a `GET /auth/csrf` endpoint returning the current token via `get_token(request)`; the frontend fetches it at startup, keeps it in memory, and sends it as the `X-CSRFToken` header with every POST/PUT/DELETE. Login itself uses Django's `authenticate` and `login`, which rotate the session key automatically against session fixation.",
            "Configure cookies deliberately in settings: `SESSION_COOKIE_HTTPONLY=True` by default, `SESSION_COOKIE_SECURE` and `CSRF_COOKIE_SECURE` set to `not DEBUG`, `SameSite=Lax` balancing protection and usability, and `CSRF_TRUSTED_ORIGINS` with your frontend's explicit origins, never a wildcard. Test the whole pattern with real requests: a write without a token returns 403, without login 401, and with token plus session succeeds—three cases your tests in the next lesson must cover.",
          ],
        },
        code: {
          language: "python",
          snippet: `# config/urls.py - CSRF enforced for the whole API
api = NinjaAPI(title="Sanad Academy API", version="1.0.0", csrf=True)

# accounts/api.py - session auth + CSRF token endpoint (platform pattern)
from django.contrib.auth import authenticate, login, logout
from django.middleware.csrf import get_token
from ninja import Router, Schema
from ninja.security import django_auth

auth_router = Router(tags=["Auth"])
progress_router = Router(tags=["Progress"], auth=django_auth)  # all protected


class CsrfOut(Schema):
    csrf_token: str


@auth_router.get("/csrf", response=CsrfOut, operation_id="getCsrfToken")
def csrf_token(request):
    return {"csrf_token": get_token(request)}


class LoginIn(Schema):
    email: str
    password: str


@auth_router.post("/login", response={200: dict, 401: dict})
def login_view(request, payload: LoginIn):
    user = authenticate(request, username=payload.email,
                        password=payload.password)
    if user is None:
        return 401, {"code": "INVALID_CREDENTIALS",
                     "message": "Email or password is incorrect."}
    login(request, user)  # rotates the session key automatically
    return {"id": user.id, "email": user.email}


@progress_router.get("/me")
def my_progress(request):
    return {"user_id": request.user.id}  # request.user is authenticated here`,
          explanation: {
            ar: "حماية `CSRF` على مستوى الواجهة، ومصادقة جلسة على الموجّه كله، ونقطة جلب رمز للواجهة المنفصلة، ودخول بـ`login` يدور مفتاح الجلسة تلقائيًا.",
            en: "CSRF protection at API level, session auth on the whole router, a token endpoint for the separate frontend, and login via `login` rotating the session key automatically.",
          },
          expectedOutput: `$ curl -s -c cookies.txt http://127.0.0.1:8000/api/v1/auth/csrf
{"csrf_token": "a1b2c3..."}
$ curl -s -b cookies.txt -X POST http://127.0.0.1:8000/api/v1/progress/me -w " %{http_code}\n"
{"detail": "CSRF Failed: CSRF token missing."} 403
$ curl -s http://127.0.0.1:8000/api/v1/progress/me -w " %{http_code}\n"
{"detail": "Unauthorized"} 401`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: تعطيل `CSRF` بحجة «واجهة API» خطأ كلاسيكي",
            en: "Security: disabling CSRF because 'it is an API' is a classic mistake",
          },
          body: {
            ar: "حجة «واجهات `API` لا تحتاج `CSRF`» صحيحة فقط حين لا تُرسل الاعتماديات تلقائيًا، أي مع رموز `Bearer`. أما مع مصادقة الجلسة فالمتصفح يرسل ملف التعريف تلقائيًا من أي موقع، وبدون تحقق الرمز يستطيع موقع خبيث تنفيذ كتابات باسم مستخدمك المسجل.",
            en: "The claim 'APIs do not need CSRF' holds only when credentials are not sent automatically—i.e., with Bearer tokens. With session auth the browser sends the cookie automatically from any site, and without token verification a malicious site can perform writes in your logged-in user's name.",
          },
        },
      },
      {
        title: {
          ar: "الملكية في الاستعلام وغلاف خطأ موحد بمعالجات مركزية",
          en: "Ownership in the query and a unified error envelope via central handlers",
        },
        paragraphs: {
          ar: [
            "اجعل كل استعلام على مورد يملكه مستخدم مقيدًا بـ`user=request.user` منذ البداية، فينهار التمييز بين «غير موجود» و«ليس لك» إلى `404` واحد لا يكشف شيئًا. وينطبق الحذر نفسه على الإنشاء: المالك يُؤخذ من الجلسة دائمًا لا من جسم الطلب، فلا يستطيع عميل إنشاء مورد باسم غيره بإرسال `owner_id` مختلف — وهو ما يمنعه أصلًا مخطط إدخال لا يحتوي الحقل. أما العمليات الإدارية فتفحص صلاحية صريحة (`is_staff` أو إذن محدد) وتعيد `403` مقصودًا لأن وجودها معروف وموثق.",
            "ثم وحّد الأخطاء: عرّف استثناء أعمال واحدًا يحمل رمزًا ورسالة ورمز حالة، وسجّل معالجًا مركزيًا بـ`add_exception_handler` يحوّله — ويحوّل أخطاء التحقق والمصادقة — إلى الغلاف نفسه `{code, message}`. النتيجة أن العميل يكتب معالج أخطاء واحدًا يقرأ `code` المستقر ويعرض `message`، بدل مطاردة أشكال مختلفة لكل نقطة نهائية. ولا تضع في الرسالة تفاصيل داخلية: لا `SQL` ولا مسارات ملفات ولا تتبع مكدس؛ تلك مكانها السجلّات بمعرّف طلب يربط شكوى العميل بسطر السجل الدقيق.",
          ],
          en: [
            "Scope every query on a user-owned resource with `user=request.user` from the start, collapsing the distinction between 'does not exist' and 'not yours' into a single revealing-nothing 404. The same care applies to creation: the owner always comes from the session, never the request body, so no client can create a resource in another's name by sending a different `owner_id`—which an input schema lacking the field already prevents. Administrative operations check an explicit permission (`is_staff` or a specific permission) and return a deliberate 403, since their existence is known and documented.",
            "Then unify errors: define one business exception carrying code, message, and status, and register a central handler with `add_exception_handler` converting it—and validation and auth errors—into the same `{code, message}` envelope. The client then writes one error handler reading the stable `code` and displaying `message`, instead of chasing different shapes per endpoint. Never put internal detail in the message: no SQL, file paths, or stack traces; those belong in logs under a request ID tying a client complaint to the exact log line.",
          ],
        },
        code: {
          language: "python",
          snippet: `# academy/errors.py - one envelope for every failure
from ninja import NinjaAPI
from ninja.errors import HttpError, ValidationError


class ApiError(Exception):
    def __init__(self, status: int, code: str, message: str):
        self.status, self.code, self.message = status, code, message


def register_error_handlers(api: NinjaAPI) -> None:
    @api.exception_handler(ApiError)
    def handle_api_error(request, exc: ApiError):
        return api.create_response(
            request, {"code": exc.code, "message": exc.message},
            status=exc.status)

    @api.exception_handler(ValidationError)
    def handle_validation(request, exc: ValidationError):
        return api.create_response(
            request,
            {"code": "VALIDATION_ERROR", "message": "Invalid input.",
             "field_errors": exc.errors},
            status=422)


# progress/api.py - ownership folded into the query itself
@progress_router.get("/courses/{slug}", response={200: dict, 404: dict})
def course_progress(request, slug: str):
    row = (CourseProgress.objects
           .filter(user=request.user, course_slug=slug)  # owner in query
           .first())
    if row is None:
        # Identical for "missing" and "someone else's": no existence oracle
        raise ApiError(404, "NOT_FOUND", "Progress not found.")
    return {"course_slug": row.course_slug, "completed": row.completed}`,
          explanation: {
            ar: "استثناء أعمال واحد ومعالجات مركزية توحّد كل الأخطاء في غلاف ثابت، وملكية داخل الاستعلام تجعل مورد الغير مطابقًا لغيابه تمامًا.",
            en: "One business exception and central handlers unifying every error into a fixed envelope, with ownership inside the query making another's resource identical to its absence.",
          },
          expectedOutput: `$ curl -s -b cookies.txt http://127.0.0.1:8000/api/v1/progress/courses/django -w " %{http_code}\n"
{"code": "NOT_FOUND", "message": "Progress not found."} 404
# Same response whether the slug is unknown or belongs to another user.`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رسائل خطأ مختلفة تسرّب معلومات",
            en: "Warning: differing error messages leak information",
          },
          body: {
            ar: "«البريد غير مسجل» مقابل «كلمة المرور خاطئة» يمنح المهاجم قائمة بريد مسجلة يهاجمها، و«المورد موجود لكنه ليس لك» يرسم خريطة معرّفات صالحة. وحّد رسائل المصادقة والملكية، واترك التفصيل للسجلّات الداخلية.",
            en: "'Email not registered' versus 'wrong password' hands attackers a list of registered emails to attack, and 'exists but not yours' maps valid identifiers. Unify auth and ownership messages; leave detail to internal logs.",
          },
        },
      },
      {
        title: {
          ar: "الترقيم ووثائق `OpenAPI` بوصفها عقد عميل",
          en: "Pagination and OpenAPI docs as a client contract",
        },
        paragraphs: {
          ar: [
            "قائمة تعيد كل الصفوف تعمل في التطوير بعشرة سجلات وتنهار في الإنتاج بمئة ألف: ذاكرة وزمن استجابة وحجم رد يتضخم بلا حد. الحل مزيّن `@paginate` من `ninja.pagination` مع صنف ترقيم صريح مثل `PageNumberPagination` وحد صفحة افتراضي محافظ، فيعود الرد بعناصر الصفحة والعدد الكلي معًا فيستطيع العميل بناء واجهة ترقيم حقيقية. واشترط ترتيبًا حتميًا في الاستعلام — بمفتاح فريد أخير مثل `-id` — وإلا تذبذبت العناصر بين الصفحات عند تساوي مفاتيح الترتيب فظهر عنصر مرتين أو اختفى.",
            "أما الوثائق فعاملها كمنتج: عنوان ووصف يشرحان المصادقة والأخطاء، ووسوم بحسب المجال، و`operation_id` مستقر لكل عملية لأن مولّدات أنواع العميل تبني أسماء دوالها عليه فتغييره كسر للعقد. والجدول التالي يحسم قرار المصادقة بحسب العميل؛ راجعه قبل كل واجهة جديدة، فالاختيار الخاطئ هنا يُدفع ثمنه ثغرات أو إعادة بناء كاملة لاحقًا.",
          ],
          en: [
            "A list returning every row works in development with ten records and collapses in production with a hundred thousand: memory, response time, and payload growing without bound. The fix is the `@paginate` decorator from `ninja.pagination` with an explicit pagination class such as `PageNumberPagination` and a conservative default page size, returning page items plus total count so the client can build a real paging UI. Require deterministic ordering in the query—with a final unique key such as `-id`—or items wobble between pages when sort keys tie, appearing twice or vanishing.",
            "Treat the docs as a product: a title and description explaining auth and errors, tags by domain, and a stable `operation_id` per operation, because client type generators build function names on it, so changing it breaks the contract. The table below settles the authentication decision by client; review it before every new API, because a wrong choice here is paid for in vulnerabilities or a full rebuild later.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/api.py - paginated list with deterministic ordering
from ninja import Router
from ninja.pagination import PageNumberPagination, paginate

from .models import Course
from .schemas import CourseOut

courses_router = Router(tags=["Courses"])


@courses_router.get("/", response=list[CourseOut],
                    operation_id="listCourses")
@paginate(PageNumberPagination, page_size=20)
def list_courses(request, search: str = ""):
    # Deterministic order: unique final key prevents page wobble
    qs = Course.objects.filter(is_published=True).order_by("-created_at", "-id")
    if search:
        qs = qs.filter(title__icontains=search)
    return qs

# GET /api/v1/courses/?page=2
# -> {"items": [ ...20 courses... ], "count": 137}
# Client builds paging UI from count; server never returns 137 rows at once.`,
          explanation: {
            ar: "ترقيم صريح بحد صفحة محافظ وعدد كلي لبناء واجهة الترقيم، وترتيب حتمي بمفتاح فريد أخير يمنع تذبذب العناصر بين الصفحات.",
            en: "Explicit pagination with a conservative page size and total count for building paging UI, plus deterministic ordering with a final unique key preventing items wobbling between pages.",
          },
          expectedOutput: `$ curl -s "http://127.0.0.1:8000/api/v1/courses/?page=2" | head -c 200
{"items": [{"id": 117, "title": "Django", ...}, ...], "count": 137}`,
        },
        table: {
          title: {
            ar: "اختيار مصادقة `API` بحسب نوع العميل",
            en: "Choosing API authentication by client type",
          },
          headers: {
            ar: ["العميل", "المصادقة المناسبة", "السبب الحاسم"],
            en: ["Client", "Fitting authentication", "Decisive reason"],
          },
          rows: [
            {
              cellsAr: [
                "متصفح على نطاقك أو نطاق شقيق",
                "جلسة `HttpOnly` + حماية `CSRF`",
                "السر لا تلمسه `JavaScript` والإبطال فوري من الخادم",
              ],
              cellsEn: [
                "Browser on your or a sibling domain",
                "HttpOnly session + CSRF protection",
                "The secret is untouched by JavaScript; revocation is instant server-side",
              ],
            },
            {
              cellsAr: [
                "تطبيق جوال أصيل",
                "رمز `Bearer` قصير العمر مع تحديث مدروس",
                "لا ملفات تعريف تلقائية، والتخزين الآمن في مخزن النظام",
              ],
              cellsEn: [
                "Native mobile app",
                "Short-lived Bearer token with considered refresh",
                "No automatic cookies; secure storage in the OS keystore",
              ],
            },
            {
              cellsAr: [
                "تكامل خادم لخادم",
                "مفتاح `API` أو `Bearer` بمجال صلاحيات ضيق",
                "هوية خدمة لا مستخدم، قابلة للتدوير والإبطال منفردة",
              ],
              cellsEn: [
                "Server-to-server integration",
                "API key or Bearer with narrow scope",
                "A service identity, not a user, individually rotatable and revocable",
              ],
            },
            {
              cellsAr: [
                "بيانات عامة للقراءة فقط",
                "بلا مصادقة + تحديد معدل وتخزين مؤقت",
                "لا سر أصلًا؛ الحماية من الإساءة لا من القراءة",
              ],
              cellsEn: [
                "Public read-only data",
                "No auth + rate limiting and caching",
                "No secret at all; protection is from abuse, not reading",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ العمليات وثبّت أسماءها",
            en: "Tip: name operations and keep the names stable",
          },
          body: {
            ar: "`operation_id` مثل `getCsrfToken` و`listCourses` يتحول إلى اسم دالة في شيفرة العميل المولّدة؛ تغييره لاحقًا كسر صامت لبناء الواجهة. اختر أسماء فعلية واضحة منذ اليوم الأول وعاملها كجزء من العقد العام.",
            en: "An `operation_id` like `getCsrfToken` or `listCourses` becomes a function name in generated client code; changing it later silently breaks the frontend build. Choose clear verb names from day one and treat them as part of the public contract.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تخزين رمز الجلسة أو `Bearer` في `localStorage`",
          en: "Storing session or Bearer tokens in `localStorage`",
        },
        body: {
          ar: "أي شيفرة `JavaScript` في الصفحة — بما فيها مكتبة مخترقة — تقرأ `localStorage`، فثغرة `XSS` واحدة تسرق الجلسة كاملة. للمتصفح استخدم جلسة `HttpOnly` لا تلمسها الشيفرة، واترك الرموز لعملاء غير المتصفح بمخازن آمنة.",
          en: "Any JavaScript on the page—including a compromised library—can read `localStorage`, so one XSS flaw steals the whole session. For browsers use an HttpOnly session code cannot touch; leave tokens to non-browser clients with secure stores.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قوائم بلا ترقيم «لأن البيانات قليلة الآن»",
          en: "Unpaginated lists 'because data is small now'",
        },
        body: {
          ar: "البيانات تنمو والعميل يبني على شكل الرد الحالي، فإضافة الترقيم لاحقًا تغيير كاسر للعقد. رقّم منذ اليوم الأول بحد محافظ؛ فصفحة واحدة من عشرين عنصرًا اليوم هي الشكل نفسه الذي يتسع لمئة ألف غدًا.",
          en: "Data grows and clients build on the current response shape, so adding pagination later is a breaking contract change. Paginate from day one with a conservative limit; one page of twenty today is the same shape that scales to a hundred thousand tomorrow.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "قبول قيم حساسة من العميل كحقائق",
          en: "Accepting sensitive client values as facts",
        },
        body: {
          ar: "درجة امتحان أو سعر أو صلاحية يرسلها العميل ادّعاءات لا حقائق؛ احسب الدرجة في الخادم من الإجابات، واجلب السعر من قاعدة البيانات، وافحص الصلاحية من الجلسة. مخطط إدخال لا يحتوي هذه الحقول أصلًا هو خط الدفاع الأول.",
          en: "An exam score, price, or permission sent by the client is a claim, not a fact; compute the score server-side from answers, fetch the price from the database, and check permission from the session. An input schema not containing these fields at all is the first line of defense.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حماية موجّه التقدم بالجلسة و`CSRF` والملكية",
          en: "Protecting a progress router with session, CSRF, and ownership",
        },
        prompt: {
          ar: "ابنِ موجّه تقدم محميًا بمصادقة الجلسة على مستوى الموجّه، مع نقطة جلب رمز `CSRF`، وعملية إنشاء تقدم يأتي مالكها من الجلسة لا من الجسم، وعملية جلب تعيد `404` موحدًا لغياب المورد أو ملكيته لغير الطالب.",
          en: "Build a progress router protected by session auth at router level, with a CSRF token endpoint, a create-progress operation whose owner comes from the session not the body, and a retrieve operation returning a unified 404 for missing or other-owned resources.",
        },
        requirements: {
          ar: [
            "غير المسجل يعيد `401`، وكتابة بلا رمز `CSRF` تعيد `403`.",
            "مخطط الإدخال لا يحتوي حقل مالك أصلًا، والمالك يُؤخذ من `request.user`.",
            "مورد مستخدم آخر يعيد جسم الخطأ نفسه ورمز `404` نفسه كالمورد الغائب.",
          ],
          en: [
            "Anonymous callers get 401; a write without a CSRF token gets 403.",
            "The input schema contains no owner field at all; the owner comes from `request.user`.",
            "Another user's resource returns the same error body and 404 as a missing one.",
          ],
        },
        hint: {
          ar: "فعّل `csrf=True` على `NinjaAPI` و`auth=django_auth` على الموجّه، وادمج `user=request.user` في كل استعلام منذ كتابته الأول.",
          en: "Enable `csrf=True` on the `NinjaAPI` and `auth=django_auth` on the router, and fold `user=request.user` into every query from its first writing.",
        },
        solution: {
          language: "python",
          code: `# config/urls.py
api = NinjaAPI(title="Sanad Academy API", version="1.0.0", csrf=True)
api.add_router("/auth", auth_router)
api.add_router("/progress", progress_router)

# progress/api.py
from django.middleware.csrf import get_token
from ninja import Router, Schema
from ninja.security import django_auth

from .models import CourseProgress

auth_router = Router(tags=["Auth"])
progress_router = Router(tags=["Progress"], auth=django_auth)


@auth_router.get("/csrf", operation_id="getCsrfToken")
def csrf_token(request):
    return {"csrf_token": get_token(request)}


class ProgressIn(Schema):
    course_slug: str
    completed_lessons: int  # note: no owner field exists to forge


@progress_router.post("/", response={201: dict})
def create_progress(request, payload: ProgressIn):
    row = CourseProgress.objects.create(
        user=request.user,  # owner from the session, never the body
        course_slug=payload.course_slug,
        completed=payload.completed_lessons,
    )
    return 201, {"id": row.id, "course_slug": row.course_slug}


@progress_router.get("/{progress_id}", response={200: dict, 404: dict})
def get_progress(request, progress_id: int):
    row = CourseProgress.objects.filter(
        id=progress_id, user=request.user).first()
    if row is None:
        return 404, {"code": "NOT_FOUND", "message": "Progress not found."}
    return {"id": row.id, "course_slug": row.course_slug}`,
          explanation: {
            ar: "ثلاث طبقات متكاملة: جلسة على الموجّه، و`CSRF` على الواجهة، وملكية في الاستعلام ومخطط بلا حقل مالك؛ فلا طريق لانتحال أو كشف وجود.",
            en: "Three integrated layers: session on the router, CSRF on the API, ownership in the query and a schema with no owner field; no path to impersonation or existence disclosure.",
          },
        },
      },
      {
        title: {
          ar: "غلاف خطأ موحد وترقيم قائمة عامة",
          en: "A unified error envelope and a paginated public list",
        },
        prompt: {
          ar: "سجّل معالجات مركزية تحوّل استثناءات الأعمال والتحقق إلى غلاف `{code, message}` واحد، ثم رقّم قائمة دورات عامة بحد صفحة 20 وترتيب حتمي، وتحقق أن خطأ تحقق وخطأ غياب ونجاحًا مرقمًا كلها تطابق العقد المعلن.",
          en: "Register central handlers converting business and validation exceptions into one `{code, message}` envelope, then paginate a public course list with page size 20 and deterministic ordering, verifying that a validation error, a not-found error, and a paginated success all match the declared contract.",
        },
        requirements: {
          ar: [
            "كل خطأ يعيد الغلاف نفسه برمز مستقر، دون تفاصيل داخلية في الرسالة.",
            "القائمة تعيد `items` و`count` ولا تتجاوز حد الصفحة مهما كبرت البيانات.",
            "الترتيب حتمي بمفتاح فريد أخير فلا تتذبذب العناصر بين الصفحات.",
          ],
          en: [
            "Every error returns the same envelope with a stable code and no internal detail in the message.",
            "The list returns `items` and `count`, never exceeding the page limit however large the data grows.",
            "Ordering is deterministic with a final unique key, so items do not wobble between pages.",
          ],
        },
        hint: {
          ar: "استخدم `api.exception_handler` للاستثناءين، و`@paginate(PageNumberPagination, page_size=20)` فوق العملية مع `order_by` بمفتاحين.",
          en: "Use `api.exception_handler` for both exceptions and `@paginate(PageNumberPagination, page_size=20)` over the operation with a two-key `order_by`.",
        },
        solution: {
          language: "python",
          code: `# config/api.py - central handlers: one envelope for every failure
from ninja import NinjaAPI
from ninja.errors import ValidationError


class ApiError(Exception):
    def __init__(self, status: int, code: str, message: str):
        self.status, self.code, self.message = status, code, message


api = NinjaAPI(title="Sanad Academy API", version="1.0.0", csrf=True)


@api.exception_handler(ApiError)
def handle_api_error(request, exc: ApiError):
    return api.create_response(
        request, {"code": exc.code, "message": exc.message},
        status=exc.status)


@api.exception_handler(ValidationError)
def handle_validation(request, exc: ValidationError):
    return api.create_response(
        request,
        {"code": "VALIDATION_ERROR", "message": "Invalid input.",
         "field_errors": exc.errors},
        status=422)


# courses/api.py - paginated public list, deterministic order
from ninja import Router
from ninja.pagination import PageNumberPagination, paginate

from .models import Course
from .schemas import CourseOut

courses_router = Router(tags=["Courses"])


@courses_router.get("/", response=list[CourseOut], operation_id="listCourses")
@paginate(PageNumberPagination, page_size=20)
def list_courses(request):
    return Course.objects.filter(is_published=True).order_by(
        "-created_at", "-id")`,
          explanation: {
            ar: "معالجان مركزيان يجعلان شكل الخطأ عقدًا واحدًا لكل الواجهة، وترقيم بحد محافظ وترتيب حتمي يجعل القائمة آمنة الأداء مهما نمت البيانات.",
            en: "Two central handlers making the error shape one contract for the whole API, and conservative pagination with deterministic ordering making the list performance-safe however data grows.",
          },
        },
      },
    ],
    takeawaysAr: [
      "للمتصفح على نطاقك: جلسة `HttpOnly` مع حماية `CSRF` ونقطة جلب رمز؛ ولغير المتصفح رموز `Bearer` بمخزن آمن وتدوير مدروس.",
      "المصادقة تجيب «من أنت؟» والتفويض مسؤوليتك في كل عملية: ملكية داخل الاستعلام تعيد `404` موحدًا بلا مرشد وجود.",
      "قيم العميل الحساسة ادّعاءات: الدرجة تُحسب خادميًا والسعر من قاعدة البيانات والصلاحية من الجلسة.",
      "غلاف خطأ واحد `{code, message}` برموز مستقرة عبر معالجات مركزية، والتفاصيل الداخلية في السجلّات لا في الرد.",
      "رقّم كل قائمة منذ اليوم الأول بترتيب حتمي، وعامل وثائق `OpenAPI` وأسماء العمليات كعقد عميل لا يتغير بصمت.",
    ],
    takeawaysEn: [
      "For browsers on your domain: an HttpOnly session with CSRF protection and a token endpoint; for non-browsers, Bearer tokens with secure storage and considered rotation.",
      "Authentication answers 'who are you?'; authorization is your job in every operation—ownership inside the query returning a unified 404 with no existence oracle.",
      "Sensitive client values are claims: scores computed server-side, prices from the database, permissions from the session.",
      "One error envelope `{code, message}` with stable codes via central handlers; internal detail belongs in logs, not responses.",
      "Paginate every list from day one with deterministic ordering, and treat OpenAPI docs and operation names as a client contract that never changes silently.",
    ],
    glossary: [
      {
        term: "Session Authentication",
        definition: {
          ar: "مصادقة بملف تعريف جلسة `HttpOnly` يرسله المتصفح تلقائيًا، قوية ضد سرقة `XSS` وتحتاج حماية `CSRF`.",
          en: "Authentication via an HttpOnly session cookie the browser sends automatically; strong against XSS theft and requiring CSRF protection.",
        },
      },
      {
        term: "CSRF Token",
        definition: {
          ar: "رمز سرّي يرسله العميل ترويسةً مع كل كتابة ليثبت أن الطلب من صفحتك لا من موقع خبيث يستغل الجلسة.",
          en: "A secret token the client sends as a header with every write, proving the request came from your page, not a malicious site abusing the session.",
        },
      },
      {
        term: "Existence Oracle",
        definition: {
          ar: "تمييز الردود بين «موجود لكن ليس لك» و«غير موجود» فيستطيع مهاجم تعداد المعرّفات الصالحة.",
          en: "Responses distinguishing 'exists but not yours' from 'does not exist', letting an attacker enumerate valid identifiers.",
        },
      },
      {
        term: "Error Envelope",
        definition: {
          ar: "شكل ثابت لكل ردود الخطأ يحمل رمزًا مستقرًا ورسالة آمنة يبرمج العميل ضدهما.",
          en: "A fixed shape for all error responses carrying a stable code and safe message clients program against.",
        },
      },
      {
        term: "Pagination",
        definition: {
          ar: "تقسيم القوائم الكبيرة صفحات محدودة الحجم مع عدد كلي، حمايةً للأداء وعقدًا ثابتًا للعميل.",
          en: "Splitting large lists into bounded pages with a total count, protecting performance under a stable client contract.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-ninja-auth-demo.py - session + CSRF + ownership simulation
# (pure-Python simulation labelled as such: no Django/Ninja install needed)
import secrets
from dataclasses import dataclass, field


@dataclass
class Session:
    user_id: int
    csrf_token: str = field(default_factory=lambda: secrets.token_hex(8))


@dataclass
class Progress:
    id: int
    owner_id: int
    course_slug: str


SESSIONS: dict[str, Session] = {}
ROWS = [Progress(1, owner_id=10, course_slug="django"),
        Progress(2, owner_id=20, course_slug="nodejs")]


def login(user_id: int) -> tuple[str, str]:
    session_id = secrets.token_hex(8)      # HttpOnly cookie value
    session = Session(user_id)
    SESSIONS[session_id] = session
    return session_id, session.csrf_token  # token handed to the frontend


def create_progress(session_id: str | None, csrf: str | None,
                    slug: str) -> tuple[int, dict]:
    session = SESSIONS.get(session_id or "")
    if session is None:
        return 401, {"code": "UNAUTHORIZED", "message": "Login required."}
    if csrf != session.csrf_token:         # NinjaAPI(csrf=True) equivalent
        return 403, {"code": "CSRF_FAILED", "message": "CSRF token missing."}
    row = Progress(len(ROWS) + 1, session.user_id, slug)  # owner from session
    ROWS.append(row)
    return 201, {"id": row.id, "course_slug": row.course_slug}


def get_progress(session_id: str, progress_id: int) -> tuple[int, dict]:
    session = SESSIONS[session_id]
    for row in ROWS:  # ownership folded into the "query"
        if row.id == progress_id and row.owner_id == session.user_id:
            return 200, {"id": row.id, "course_slug": row.course_slug}
    return 404, {"code": "NOT_FOUND", "message": "Progress not found."}


sid, token = login(user_id=10)
print(create_progress(sid, None, "python"))        # no CSRF token
print(create_progress(None, token, "python"))      # not logged in
print(create_progress(sid, token, "python"))       # session + token
print(get_progress(sid, 2))                        # someone else's row
print(get_progress(sid, 99))                       # missing row: identical

# Output:
# (403, {'code': 'CSRF_FAILED', ...})
# (401, {'code': 'UNAUTHORIZED', ...})
# (201, {'id': 3, 'course_slug': 'python'})
# (404, {'code': 'NOT_FOUND', 'message': 'Progress not found.'})
# (404, {'code': 'NOT_FOUND', 'message': 'Progress not found.'})`,
    quiz: [
      {
        questionAr:
          "واجهة `Next.js` على نطاق شقيق تكلّم باك إند Django، وفريق يقترح حفظ رمز `Bearer` في `localStorage` «للبساطة». ما التقييم الأصح؟",
        questionEn:
          "A Next.js frontend on a sibling domain talks to a Django backend, and a team proposes storing a Bearer token in `localStorage` 'for simplicity'. What is the soundest assessment?",
        optionsAr: [
          "اقتراح سليم؛ `localStorage` محمي من شيفرة الصفحة",
          "الأفضل حفظ كلمة المرور نفسها في `localStorage` لتجديد الرمز",
          "الأقوى مصادقة جلسة `HttpOnly` مع `CSRF`؛ فالرمز في `localStorage` تسرقه أي ثغرة `XSS` بينما ملف الجلسة لا تلمسه الشيفرة وإبطاله فوري",
          "لا فرق أمنيًا بين الخيارين ما دام الاتصال عبر `HTTPS`",
        ],
        optionsEn: [
          "Sound proposal; `localStorage` is protected from page code",
          "Best to store the password itself in `localStorage` to renew the token",
          "An HttpOnly session with CSRF is stronger; a token in `localStorage` is stolen by any XSS flaw, while the session cookie is untouched by code and instantly revocable",
          "No security difference between the options as long as the connection uses HTTPS",
        ],
        answer: 2,
        explanationAr:
          "`HTTPS` يحمي النقل لا التخزين في الصفحة؛ و`localStorage` مكشوف لأي شيفرة تعمل في الصفحة، وحفظ كلمة المرور أسوأ من الرمز نفسه.",
        explanationEn:
          "HTTPS protects transport, not in-page storage; `localStorage` is exposed to any code running on the page, and storing the password is worse than the token itself.",
      },
      {
        questionAr:
          "مستخدم مسجل يطلب تقدم مستخدم آخر بتخمين المعرّف فيعيد الخادم `403` «هذا التقدم ليس لك»، بينما المعرّف الغائب يعيد `404`. ما الثغرة وما الإصلاح؟",
        questionEn:
          "A logged-in user requests another's progress by guessing the ID and gets 403 'this progress is not yours', while a missing ID returns 404. What is the flaw and the fix?",
        optionsAr: [
          "الثغرة مرشد وجود يعدّد به المهاجم المعرّفات الصالحة؛ الإصلاح دمج الملكية في الاستعلام وإعادة `404` موحد للحالتين",
          "لا ثغرة؛ `403` أدق دلاليًا دائمًا",
          "الإصلاح إعادة `500` للحالتين حتى لا يفهم المهاجم شيئًا",
          "الإصلاح تشفير المعرّفات في الروابط فقط مع بقاء الردود كما هي",
        ],
        optionsEn: [
          "The flaw is an existence oracle letting attackers enumerate valid IDs; fix by folding ownership into the query and returning a unified 404 for both cases",
          "No flaw; 403 is always more semantically precise",
          "Fix by returning 500 for both cases so attackers understand nothing",
          "Fix by only encrypting IDs in URLs while keeping responses as they are",
        ],
        answer: 0,
        explanationAr:
          "التمييز بين الحالتين يرسم خريطة معرّفات صالحة؛ `500` يكسر العقد ويخفي أعطالًا حقيقية، وتشفير المعرّفات لا يعالج تسرب الرد نفسه.",
        explanationEn:
          "Distinguishing the cases maps valid identifiers; 500 breaks the contract and hides real failures, and encrypting IDs does not fix the response leak itself.",
      },
      {
        questionAr:
          "نقطة تسليم امتحان تقبل حقل `score` من العميل وتحفظه، وواجهة معدّلة ترسل `score=100` دون إجابة أي سؤال. أين الخلل الجذري؟",
        questionEn:
          "An exam-submission endpoint accepts a `score` field from the client and stores it; a modified frontend sends `score=100` without answering any question. Where is the root flaw?",
        optionsAr: [
          "في الواجهة المعدّلة؛ يجب منع تعديل شيفرة العميل",
          "في غياب تحديد معدل على نقطة التسليم",
          "في تخزين الدرجة عددًا صحيحًا بدل عدد عشري",
          "في قبول قيمة حساسة من العميل كحقيقة؛ الدرجة تُحسب في الخادم من الإجابات المرسلة ومخطط الإدخال لا يحتوي `score` أصلًا",
        ],
        optionsEn: [
          "In the modified frontend; client code modification must be prevented",
          "In the missing rate limit on the submission endpoint",
          "In storing the score as an integer instead of a decimal",
          "In accepting a sensitive client value as fact; the score is computed server-side from submitted answers and the input schema contains no `score` at all",
        ],
        answer: 3,
        explanationAr:
          "شيفرة العميل تحت سيطرة المستخدم دائمًا فلا تُمنع من التعديل؛ تحديد المعدل يبطئ الإساءة ولا يمنع درجة مزورة واحدة، ونوع التخزين لا علاقة له.",
        explanationEn:
          "Client code is always under the user's control and cannot be made unmodifiable; rate limiting slows abuse but does not prevent one forged score, and storage type is irrelevant.",
      },
      {
        questionAr:
          "قائمة دورات تعيد كل الصفوف ونجحت في التطوير، لكنها في الإنتاج بعشرات آلاف الصفوف تبطئ الخادم وتضخّم الرد. ما الحل الذي كان يجب أن يكون عقدًا منذ البداية؟",
        questionEn:
          "A course list returns every row and worked in development, but in production with tens of thousands of rows it slows the server and bloats responses. What solution should have been the contract from the start?",
        optionsAr: [
          "حذف الدورات القديمة دوريًا لإبقاء الجدول صغيرًا",
          "ترقيم بـ`@paginate` وحد صفحة محافظ وترتيب حتمي، فيعود `items` و`count` بشكل ثابت مهما نمت البيانات",
          "ضغط الرد بـ`gzip` فقط وترك عدد الصفوف بلا حد",
          "تخزين القائمة كاملة في ذاكرة الخادم عند الإقلاع",
        ],
        optionsEn: [
          "Periodically deleting old courses to keep the table small",
          "Pagination with `@paginate`, a conservative page limit, and deterministic ordering, returning `items` and `count` in a fixed shape however data grows",
          "Only compressing the response with gzip, leaving row count unbounded",
          "Caching the entire list in server memory at startup",
        ],
        answer: 1,
        explanationAr:
          "الترقيم يحدّ العمل والحجم معًا ويحفظ العقد؛ الحذف يفقد بيانات، والضغط لا يحدّ استعلام قاعدة البيانات ولا الذاكرة، والتخزين الكامل ينقل المشكلة للذاكرة ويقدّم بيانات قديمة.",
        explanationEn:
          "Pagination bounds both work and size while preserving the contract; deletion loses data, compression bounds neither the database query nor memory, and full caching moves the problem to memory while serving stale data.",
      },
    ],
  },
  {
    slug: "django-testing-test-client-coverage",
    titleAr: "اختبار Django: عميل الاختبار والمصانع والتغطية والتكامل المستمر",
    titleEn: "Testing Django: the test client, factories, coverage, and CI",
    summaryAr:
      "منظومة اختبار تحمي مشروع Django أثناء نموه: أصناف `TestCase` و`SimpleTestCase` وقاعدة بيانات اختبار معزولة، عميل الاختبار (`Test Client`) وعميل Ninja لضرب النقاط النهائية بمصادقة و`CSRF` حقيقيين، بيانات اختبار بمصانع (`Factories`) بدل تجهيزات هشة، اختبار الصلاحيات والملكية والأخطاء لا المسار السعيد فقط، قياس التغطية (`Coverage`) بوصفها مؤشرًا لا هدفًا، وتشغيل كل ذلك آليًا في `CI` مع كل دفع (`Push`) حتى لا يصل كسر إلى `main`.",
    summaryEn:
      "A testing system protecting a Django project as it grows: `TestCase` and `SimpleTestCase` with an isolated test database, the test client and Ninja's test client hitting endpoints with real auth and CSRF, test data via factories instead of brittle fixtures, testing permissions, ownership, and errors—not only the happy path—measuring coverage as an indicator rather than a goal, and running it all automatically in CI on every push so no break reaches `main`.",
    duration: "125 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/testing/overview/",
    prerequisitesAr: [
      "وحدتا Django والدرسان السابقان: نماذج وعروض ومصادقة وواجهة Ninja بمخططات وردود معلنة.",
      "أساسيات اختبار Python: التأكيدات (`assert`) وتنظيم الاختبارات في أصناف ودوال.",
      "معرفة Git والدفع إلى مستودع بعيد، لأن `CI` يعمل عند كل دفع أو طلب دمج.",
    ],
    prerequisitesEn: [
      "Both Django units and the previous two lessons: models, views, auth, and a Ninja API with schemas and declared responses.",
      "Python testing basics: assertions and organizing tests into classes and functions.",
      "Git and pushing to a remote, because CI runs on every push or pull request.",
    ],
    objectivesAr: [
      "اختيار صنف الاختبار المناسب: `SimpleTestCase` بلا قاعدة بيانات و`TestCase` بمعاملة معزولة لكل اختبار.",
      "ضرب النقاط النهائية بعميل اختبار Django وNinja مع تسجيل دخول و`CSRF` وفحص رموز الحالة والأجسام.",
      "بناء بيانات اختبار بمصانع قابلة لإعادة الاستخدام بدل تجهيزات `JSON` هشة تنكسر مع كل تغيير نموذج.",
      "اختبار مسارات الأمن والخطأ صراحة: `401` و`403` و`404` الملكية و`422` التحقق، لا النجاح فقط.",
      "قياس التغطية وتفسيرها بوعي وتشغيل الاختبارات آليًا في `CI` بوصفها بوابة دمج لا زينة.",
    ],
    objectivesEn: [
      "Choose the right test class: `SimpleTestCase` without a database and `TestCase` with an isolated transaction per test.",
      "Hit endpoints with Django's and Ninja's test clients using login and CSRF, asserting status codes and bodies.",
      "Build test data with reusable factories instead of brittle JSON fixtures that break with every model change.",
      "Explicitly test security and error paths: 401, 403, ownership 404, and validation 422—not only success.",
      "Measure and interpret coverage wisely and run tests automatically in CI as a merge gate, not decoration.",
    ],
    explanationAr: [
      "الاختبارات في مشروع Django ليست رفاهية أكاديمية؛ هي ما يسمح لك بتغيير نموذج أو إعادة هيكلة خدمة أو ترقية إصدار Django دون خوف من كسر صامت يكتشفه المستخدمون. يوفر الإطار منظومة متكاملة: مشغّل اختبارات (`manage.py test`) يكتشف الاختبارات ويبني قاعدة بيانات اختبار منفصلة تمامًا عن بياناتك الحقيقية، وأصناف أساسية تدير العزل والتراجع، وعميل اختبار (`Test Client`) يضرب عروضك وواجهتك عبر طبقة `HTTP` كاملة دون خادم حقيقي. القاعدة العملية التي تحكم كل ما يلي: اختبر **السلوك المعلن في العقد** — رموز الحالة وأشكال الأجسام والصلاحيات — لا تفاصيل التنفيذ الداخلية؛ فاختبار يرتبط بالتنفيذ ينكسر مع كل إعادة هيكلة مشروعة ويفقد قيمته كشبكة أمان.",
      "اختيار صنف الاختبار قرار أداء وعزل معًا. **`SimpleTestCase`** لمن لا يلمس قاعدة البيانات: دوال نقية وتحقق مخططات ومنطق خدمات بمحولات وهمية؛ سريع لأنه لا يبني جداول ولا معاملات. **`TestCase`** لمن يلمس قاعدة البيانات: يغلّف كل اختبار في معاملة (`Transaction`) تُرجَع في نهايته، فيبدأ كل اختبار من حالة نظيفة دون حذف يدوي، وهو الاختيار الافتراضي لاختبارات النماذج والواجهة. أما `TransactionTestCase` فيقتطع الجداول فعليًا ويُحتاج فقط حين تختبر سلوك المعاملات نفسها أو إشارات `on_commit`، وهو أبطأ فلا تستخدمه افتراضيًا. وفوق ذلك، `setUpTestData` يبني بيانات مشتركة مرة واحدة لكل صنف بدل إعادة بنائها لكل اختبار، وهو فارق سرعة حقيقي في مجموعات كبيرة.",
      "بيانات الاختبار هي حيث تموت مجموعات كثيرة ببطء. التجهيزات (`Fixtures`) ملفات `JSON` مجمّدة تنكسر بصمت مع كل تغيير حقل وتخفي علاقاتها عن القارئ، بينما **المصانع (`Factories`)** — بمكتبة `factory_boy` مثلًا — دوال وأصناف تولّد كائنات صالحة بقيم افتراضية معقولة وتسمح بتجاوز حقل واحد لكل اختبار، فيقرأ الاختبار كقصة: «مستخدم، ودورة منشورة له، وتقدم لمستخدم آخر». والأهم من الأداة هو الانضباط: كل اختبار يبني بياناته بنفسه ولا يعتمد على ترتيب تنفيذ أو بيانات تركها اختبار سابق، لأن الاختبارات التي تعتمد على بعضها تفشل عشوائيًا وتفقد ثقة الفريق فتُهمَل ثم تُحذف.",
      "أخيرًا، قيمة الاختبار في ما يغطيه لا في عدده. مجموعة تختبر المسار السعيد فقط تمنح ثقة زائفة؛ فاختبر صراحة أن غير المسجل يعيد `401`، وأن كتابة بلا `CSRF` تعيد `403`، وأن مورد مستخدم آخر يعيد `404` الموحد، وأن إدخالًا خاطئًا يعيد `422`، وأن درجة الامتحان تُحسب خادميًا لا تُقبل من العميل. قياس **التغطية (`Coverage`)** يريك الأسطر التي لم تُنفَّذ قط فتكتشف فروعًا منسية، لكنه مؤشر لا هدف: تغطية 100% بتأكيدات فارغة أسوأ من 85% بتأكيدات حقيقية على المسارات الحرجة. وكل ذلك لا يعمل إلا إذا شُغّل آليًا في **التكامل المستمر (`CI`)** مع كل دفع وطلب دمج، بوابةً تمنع الدمج عند الفشل؛ فاختبارات لا تعمل إلا حين يتذكرها مطوّر ليست شبكة أمان بل أمنية.",
    ],
    explanationEn: [
      "Tests in a Django project are not academic luxury; they are what lets you change a model, refactor a service, or upgrade Django without fearing a silent break users discover. The framework ships an integrated system: a test runner (`manage.py test`) discovering tests and building a test database fully separate from your real data, base classes managing isolation and rollback, and a test client hitting your views and API through the full HTTP layer without a real server. The practical rule governing everything below: test the **behavior declared in the contract**—status codes, body shapes, permissions—not internal implementation details; a test coupled to implementation breaks with every legitimate refactor and loses its value as a safety net.",
      "Choosing the test class is a performance and isolation decision together. **`SimpleTestCase`** for anything not touching the database: pure functions, schema validation, service logic with fake adapters; fast because it builds no tables or transactions. **`TestCase`** for database work: it wraps each test in a transaction rolled back at the end, so every test starts clean without manual deletion—the default for model and API tests. `TransactionTestCase` actually truncates tables and is needed only when testing transaction behavior itself or `on_commit` callbacks; it is slower, so do not use it by default. On top of that, `setUpTestData` builds shared data once per class instead of rebuilding per test, a real speed difference in large suites.",
      "Test data is where many suites slowly die. Fixtures are frozen JSON files breaking silently with every field change and hiding their relationships from the reader, while **factories**—with a library such as `factory_boy`—are functions and classes generating valid objects with sensible defaults and allowing one-field overrides per test, so a test reads like a story: 'a user, a published course of theirs, progress belonging to another user'. More important than the tool is discipline: each test builds its own data and depends on no execution order or leftovers from a previous test, because interdependent tests fail randomly, lose the team's trust, get ignored, then deleted.",
      "Finally, a test's value lies in what it covers, not its count. A suite testing only the happy path grants false confidence; explicitly test that anonymous callers get 401, a write without CSRF gets 403, another user's resource returns the unified 404, invalid input returns 422, and exam scores are computed server-side, never accepted from the client. **Coverage** measurement shows lines never executed, revealing forgotten branches, but it is an indicator, not a goal: 100% coverage with empty assertions is worse than 85% with real assertions on critical paths. And none of it works unless run automatically in **continuous integration (CI)** on every push and pull request, as a gate blocking merges on failure; tests that run only when a developer remembers are not a safety net but a wish.",
    ],
    sections: [
      {
        title: {
          ar: "عميل الاختبار: ضرب الواجهة بمصادقة و`CSRF` حقيقيين",
          en: "The test client: hitting the API with real auth and CSRF",
        },
        paragraphs: {
          ar: [
            "عميل اختبار Django (`self.client`) يمرّر الطلب عبر الوسائط والتوجيه والعروض كاملة دون شبكة، فيختبر العقد كما يراه العميل الحقيقي. سجّل الدخول بـ`force_login(user)` حين تختبر ما بعد المصادقة، وبطلب دخول حقيقي حين تختبر الدخول نفسه. وانتبه لفخ `CSRF`: العميل افتراضيًا لا يفرض فحص الرمز، فاختباراتك قد تنجح بينما الواجهة الحقيقية ترفض كتابات بلا رمز؛ فعّل الفرض بـ`Client(enforce_csrf_checks=True)` في اختبارات الأمن تحديدًا لتثبت أن `403` يحدث فعلًا. ولنقاط Ninja يوجد أيضًا `ninja.testing.TestClient` يضرب الموجّه مباشرة، مفيد لاختبارات وحدوية سريعة، لكن اختبارات العقد والأمن مرّرها عبر عميل Django الكامل حتى تشمل الوسائط والجلسة.",
            "اكتب تأكيدات على العقد لا على التنفيذ: رمز الحالة، وحقول الجسم وقيمها، وأثر قاعدة البيانات بعد العملية — لا على أسماء دوال داخلية أو ترتيب استعلامات. واستخدم `assertNumQueries` بحذر في النقاط الساخنة لتثبيت سقف استعلامات يكشف تراجع `N+1` فور حدوثه، و`override_settings` لاختبار سلوك إعدادات مختلفة دون لمس إعدادات المشروع. وكل اختبار اسم يصف السلوك المتوقع كجملة، فحين يفشل تقرأ اسمه فتعرف ما انكسر دون فتح الشيفرة.",
          ],
          en: [
            "Django's test client (`self.client`) passes requests through middleware, routing, and views in full without a network, testing the contract as a real client sees it. Log in with `force_login(user)` when testing what comes after authentication, and with a real login request when testing login itself. Beware the CSRF trap: the client does not enforce token checks by default, so tests can pass while the real API rejects token-less writes; enable enforcement with `Client(enforce_csrf_checks=True)` specifically in security tests to prove the 403 actually happens. Ninja endpoints also have `ninja.testing.TestClient` hitting the router directly, useful for fast unit tests, but run contract and security tests through the full Django client so middleware and sessions are included.",
            "Assert on the contract, not implementation: status code, body fields and values, and database effect after the operation—not internal function names or query order. Use `assertNumQueries` sparingly on hot endpoints to pin a query ceiling revealing N+1 regressions the moment they appear, and `override_settings` to test differing-settings behavior without touching project settings. Give every test a name describing expected behavior as a sentence, so when it fails you read the name and know what broke without opening code.",
          ],
        },
        code: {
          language: "python",
          snippet: `# progress/tests.py - contract + security tests through the full stack
from django.contrib.auth import get_user_model
from django.test import Client, TestCase

from .models import CourseProgress

User = get_user_model()


class ProgressApiTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.owner = User.objects.create_user("owner@sanad.example")
        cls.other = User.objects.create_user("other@sanad.example")
        cls.row = CourseProgress.objects.create(
            user=cls.owner, course_slug="django", completed=3)

    def test_anonymous_gets_401(self):
        response = self.client.get("/api/v1/progress/me")
        self.assertEqual(response.status_code, 401)

    def test_other_users_progress_is_unified_404(self):
        self.client.force_login(self.other)
        response = self.client.get(f"/api/v1/progress/{self.row.id}")
        self.assertEqual(response.status_code, 404)
        self.assertEqual(response.json()["code"], "NOT_FOUND")

    def test_write_without_csrf_token_is_403(self):
        strict = Client(enforce_csrf_checks=True)
        strict.force_login(self.owner)
        response = strict.post(
            "/api/v1/progress/",
            data='{"course_slug": "python", "completed_lessons": 1}',
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 403)

    def test_invalid_input_is_422_with_field_errors(self):
        self.client.force_login(self.owner)
        response = self.client.post(
            "/api/v1/progress/",
            data='{"course_slug": "", "completed_lessons": -1}',
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 422)`,
          explanation: {
            ar: "أربعة اختبارات عقد وأمن: `401` لغير المسجل و`404` موحد لملكية الغير و`403` لكتابة بلا `CSRF` بعميل صارم و`422` لإدخال خاطئ، وبيانات مشتركة تُبنى مرة واحدة.",
            en: "Four contract and security tests: 401 for anonymous, unified 404 for others' ownership, 403 for a token-less write via a strict client, 422 for invalid input, with shared data built once.",
          },
          expectedOutput: `$ python manage.py test progress -v 2
test_anonymous_gets_401 ... ok
test_other_users_progress_is_unified_404 ... ok
test_write_without_csrf_token_is_403 ... ok
test_invalid_input_is_422_with_field_errors ... ok
----------------------------------------------------------------------
Ran 4 tests in 0.412s
OK`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عميل الاختبار الافتراضي لا يفرض `CSRF`",
            en: "Warning: the default test client does not enforce CSRF",
          },
          body: {
            ar: "اختبارات كتابة تنجح كلها قد تخفي أن الواجهة الحقيقية ترفض طلبات واجهتك الأمامية لغياب الرمز، أو العكس: أن حمايتك معطلة أصلًا. اختبار أمن واحد على الأقل بعميل `enforce_csrf_checks=True` يثبت أن الحماية تعمل فعلًا لا افتراضًا.",
            en: "All-passing write tests can hide that the real API rejects your frontend's requests for a missing token—or the opposite: that your protection is disabled entirely. At least one security test with `enforce_csrf_checks=True` proves protection actually works, not by assumption.",
          },
        },
      },
      {
        title: {
          ar: "المصانع: بيانات اختبار تقرأ كقصة ولا تنكسر مع النموذج",
          en: "Factories: test data that reads like a story and survives model changes",
        },
        paragraphs: {
          ar: [
            "المصنع صنف يعرّف كيفية توليد كائن صالح بقيم افتراضية معقولة وتسلسلات فريدة (`Sequence`) وعلاقات (`SubFactory`)، فيختصر إنشاء مستخدم ودورة وتقدم من عشرين سطرًا إلى ثلاثة، ويجعل كل اختبار يصرّح فقط بما يهمه ويترك الباقي للافتراضيات. حين يتغير النموذج — حقل إلزامي جديد مثلًا — تصلح المصنع في مكان واحد فتعود مئات الاختبارات للعمل، بدل مطاردة ملفات تجهيزات مجمّدة في كل تطبيق. وإن لم ترغب في تبعية إضافية، فدوال مساعدة بسيطة في `tests/factories.py` تؤدي الفكرة نفسها؛ المهم المبدأ لا المكتبة، لكن `factory_boy` ناضجة ومختصرة فتستحق تبعيتها في مشاريع حقيقية.",
            "انضباط البيانات أهم من أداتها: كل اختبار مستقل يبني ما يحتاجه، ولا يعتمد على ترتيب أو بقايا، ويستخدم قيمًا ذات معنى في التأكيدات لا أرقامًا سحرية. وتجنب إنشاء كائنات لا يحتاجها الاختبار عبر `setUp` ضخم مشترك؛ فهو يبطئ المجموعة ويخفي سبب فشل كل اختبار. البيانات المشتركة الثابتة فعلًا مكانها `setUpTestData`، وما يختلف لكل اختبار يُبنى داخل الاختبار نفسه بمصنع.",
          ],
          en: [
            "A factory is a class defining how to generate a valid object with sensible defaults, unique sequences, and relationships (`SubFactory`), shrinking creation of a user, course, and progress from twenty lines to three, and letting each test declare only what matters while defaults cover the rest. When the model changes—a new required field, say—you fix the factory in one place and hundreds of tests work again, instead of hunting frozen fixture files across every app. If you prefer no extra dependency, simple helper functions in `tests/factories.py` serve the same idea; the principle matters, not the library, though `factory_boy` is mature and concise enough to earn its dependency in real projects.",
            "Data discipline matters more than its tool: every test is independent, building what it needs, depending on no order or leftovers, using meaningful values in assertions rather than magic numbers. Avoid creating objects a test does not need via a huge shared `setUp`; it slows the suite and hides why each test fails. Truly constant shared data belongs in `setUpTestData`; what differs per test is built inside the test itself with a factory.",
          ],
        },
        code: {
          language: "python",
          snippet: `# progress/factories.py - valid objects by default, override per test
import factory
from django.contrib.auth import get_user_model

from .models import Course, CourseProgress

User = get_user_model()


class UserFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = User

    username = factory.Sequence(lambda n: f"learner{n}@sanad.example")
    email = factory.LazyAttribute(lambda o: o.username)


class CourseFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = Course

    title = factory.Sequence(lambda n: f"Course {n}")
    level = "beginner"
    is_published = True


class ProgressFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = CourseProgress

    user = factory.SubFactory(UserFactory)
    course_slug = "django"
    completed = 0


# In a test, the story is three readable lines:
#   owner = UserFactory()
#   mine = ProgressFactory(user=owner, completed=5)
#   theirs = ProgressFactory(completed=9)   # a different user entirely`,
          explanation: {
            ar: "مصانع بقيم افتراضية صالحة وتسلسلات فريدة وعلاقات فرعية، فيصرّح كل اختبار بما يهمه فقط ويُصلَح تغيير النموذج في مكان واحد.",
            en: "Factories with valid defaults, unique sequences, and sub-factory relationships, so each test declares only what matters and a model change is fixed in one place.",
          },
          expectedOutput: `$ python manage.py test progress.tests.test_factories -v 2
test_factory_builds_valid_progress_with_owner ... ok
test_override_completed_lessons ... ok
----------------------------------------------------------------------
Ran 2 tests in 0.180s
OK`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ الاختبار جملة سلوك كاملة",
            en: "Tip: name tests as complete behavior sentences",
          },
          body: {
            ar: "اسم مثل `test_other_users_progress_is_unified_404` يخبرك عند الفشل ما انكسر بالضبط دون فتح الشيفرة، بينما `test_progress_3` لا يقول شيئًا. الاسم الجيد وثيقة سلوك حية تتجدد مع كل تشغيل.",
            en: "A name like `test_other_users_progress_is_unified_404` tells you exactly what broke on failure without opening code, while `test_progress_3` says nothing. A good name is living behavior documentation renewed on every run.",
          },
        },
      },
      {
        title: {
          ar: "التغطية و`CI`: مؤشر صادق وبوابة دمج لا تُتجاوز",
          en: "Coverage and CI: an honest indicator and an unskippable merge gate",
        },
        paragraphs: {
          ar: [
            "شغّل التغطية بأداة `coverage.py` فوق مجموعة الاختبارات واقرأ تقرير الأسطر المفقودة بحثًا عن فروع لم تُختبر قط — معالج خطأ نادر أو صلاحية إدارية منسية — لا مطاردةً لنسبة مئوية للتباهي. حدّد عتبة واقعية لمشروعك (مثلًا لا تنخفض التغطية عن مستواها الحالي) واجعل انخفاضها يفشل البناء، فتتحول التغطية إلى سقّاطة (`Ratchet`) تمنع التراجع دون أن تفرض اختبارات فارغة. وركّز جهد الاختبار حيث الخطر: المصادقة والملكية وحساب الدرجات والمدفوعات، لا أسطر تعريف بسيطة.",
            "ثم انقل التشغيل إلى `CI`: ملف سير عمل يشغّل عند كل دفع وطلب دمج تثبيت التبعيات وفحوص `check` والاختبارات مع التغطية، بقاعدة بيانات خدمة حقيقية (`PostgreSQL`) لا `SQLite` فقط حتى لا تختلف بيئة الاختبار عن الإنتاج في سلوكيات دقيقة. اجعل نجاح `CI` شرط دمج في إعدادات المستودع، فلا يصل كسر إلى `main` بحجة الاستعجال. والجدول التالي يلخّص اختيار أدوات الاختبار بحسب السؤال الذي تجيب عنه.",
          ],
          en: [
            "Run coverage with `coverage.py` over the suite and read the missing-lines report hunting branches never tested—a rare error handler or forgotten admin permission—not chasing a percentage for show. Set a realistic threshold for your project (for example, coverage never drops below its current level) and fail the build when it does, turning coverage into a ratchet preventing regression without forcing empty tests. Focus testing effort where risk lives: authentication, ownership, grade computation, and payments—not trivial definition lines.",
            "Then move execution to CI: a workflow file running on every push and pull request—dependency install, `check`, and tests with coverage—against a real PostgreSQL service database, not only SQLite, so the test environment does not differ from production in subtle behaviors. Make CI success a merge condition in repository settings, so no break reaches `main` on grounds of urgency. The table below summarizes choosing testing tools by the question each answers.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `# .github/workflows/ci.yml - tests as a merge gate on every push/PR
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: test-only-password
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s
          --health-timeout 3s --health-retries 10
    env:
      DATABASE_URL: postgres://postgres:test-only-password@localhost:5432/postgres
      DJANGO_SECRET_KEY: ci-only-secret-not-used-in-production
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt coverage
      - run: python manage.py check
      - run: coverage run manage.py test --parallel
      - run: coverage report --fail-under=85`,
          explanation: {
            ar: "سير عمل يشغّل الفحوص والاختبارات متوازية ضد `PostgreSQL` حقيقية مع عتبة تغطية تمنع التراجع، ليكون نجاحه شرط دمج لا اقتراحًا.",
            en: "A workflow running checks and parallel tests against real PostgreSQL with a coverage threshold preventing regression, its success a merge condition, not a suggestion.",
          },
          expectedOutput: `$ coverage run manage.py test --parallel && coverage report --fail-under=85
Ran 128 tests in 9.431s
OK
Name                          Stmts   Miss  Cover
-------------------------------------------------
progress/api.py                  64      4    94%
accounts/api.py                  88      9    90%
TOTAL                           812     71    91%`,
        },
        table: {
          title: {
            ar: "اختيار أداة الاختبار بحسب السؤال",
            en: "Choosing the testing tool by the question",
          },
          headers: {
            ar: ["السؤال", "الأداة المناسبة", "لماذا"],
            en: ["Question", "Fitting tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هل دالة نقية أو مخطط صحيح؟",
                "`SimpleTestCase` بلا قاعدة بيانات",
                "سريع ومعزول، لا جداول ولا معاملات",
              ],
              cellsEn: [
                "Is a pure function or schema correct?",
                "`SimpleTestCase` without a database",
                "Fast and isolated; no tables or transactions",
              ],
            },
            {
              cellsAr: [
                "هل العقد والأمن صحيحان عبر `HTTP`؟",
                "`TestCase` مع عميل اختبار Django",
                "يمر بالوسائط والجلسة و`CSRF` كعميل حقيقي",
              ],
              cellsEn: [
                "Are contract and security right over HTTP?",
                "`TestCase` with Django's test client",
                "Passes through middleware, session, and CSRF like a real client",
              ],
            },
            {
              cellsAr: [
                "هل سلوك المعاملة و`on_commit` صحيح؟",
                "`TransactionTestCase`",
                "وحده يرى الالتزام الفعلي لا التراجع الاختباري",
              ],
              cellsEn: [
                "Is transaction and `on_commit` behavior right?",
                "`TransactionTestCase`",
                "Only it sees real commits, not test rollback",
              ],
            },
            {
              cellsAr: [
                "هل بيانات الاختبار قابلة للصيانة؟",
                "مصانع (`factory_boy`) لا تجهيزات مجمّدة",
                "تُصلَح في مكان واحد وتقرأ كقصة في الاختبار",
              ],
              cellsEn: [
                "Is test data maintainable?",
                "Factories (`factory_boy`), not frozen fixtures",
                "Fixed in one place and read as a story in the test",
              ],
            },
            {
              cellsAr: [
                "هل انكسر شيء قبل الدمج؟",
                "`CI` بوابة دمج مع تغطية بسقّاطة",
                "تشغيل آلي لا يعتمد على ذاكرة مطوّر",
              ],
              cellsEn: [
                "Did something break before merge?",
                "CI merge gate with ratcheted coverage",
                "Automatic execution independent of developer memory",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التغطية مؤشر لا هدف",
            en: "Note: coverage is an indicator, not a goal",
          },
          body: {
            ar: "مطاردة 100% تنتج اختبارات تؤكد أن الشيفرة تعمل دون أن تؤكد أنها صحيحة. اقرأ الأسطر المفقودة بحثًا عن فروع خطرة منسية، واستثمر الجهد في تأكيدات حقيقية على مسارات الأمن والأعمال الحرجة.",
            en: "Chasing 100% produces tests asserting code runs without asserting it is correct. Read missing lines hunting forgotten dangerous branches, and invest effort in real assertions on critical security and business paths.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختبارات تعتمد على ترتيب التنفيذ أو بيانات سابقة",
          en: "Tests depending on execution order or leftover data",
        },
        body: {
          ar: "اختبار ينجح فقط لأن اختبارًا قبله أنشأ مستخدمًا سيفشل عند التشغيل المتوازي أو إعادة الترتيب، فيفقد الفريق ثقته بالمجموعة كلها. كل اختبار يبني بياناته بنفسه ويبدأ من حالة نظيفة يضمنها عزل المعاملة.",
          en: "A test passing only because a previous test created a user will fail under parallel runs or reordering, costing the team trust in the whole suite. Each test builds its own data and starts from the clean state transaction isolation guarantees.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اختبار المسار السعيد فقط وترك الأمن بلا إثبات",
          en: "Testing only the happy path, leaving security unproven",
        },
        body: {
          ar: "مجموعة خضراء لا تختبر `401` و`403` وملكية الغير تعطي ثقة زائفة بينما الثغرات تنتظر أول مهاجم. كل قاعدة أمن في دروس سابقة تستحق اختبارًا يثبت أنها تعمل، ويمنع حذفها صمتًا في إعادة هيكلة لاحقة.",
          en: "A green suite never testing 401, 403, and others' ownership grants false confidence while holes await the first attacker. Every security rule from earlier lessons deserves a test proving it works and preventing its silent removal in a later refactor.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "محاكاة كل شيء فلا يُختبر شيء حقيقي",
          en: "Mocking everything so nothing real is tested",
        },
        body: {
          ar: "حين تُحاكى قاعدة البيانات والوسائط والمصادقة معًا يصبح الاختبار تأكيدًا أن محاكاتك تعمل كما كتبتها. حاكِ الحدود الخارجية البطيئة أو المكلفة فقط — بريد وبوابات دفع — واترك طبقات Django الحقيقية تعمل في اختبارات العقد.",
          en: "When database, middleware, and auth are all mocked, the test merely asserts your mocks work as written. Mock only slow or costly external boundaries—email, payment gateways—and let real Django layers run in contract tests.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مجموعة اختبارات عقد وأمن لنقطة تسليم امتحان",
          en: "Contract and security test suite for an exam-submission endpoint",
        },
        prompt: {
          ar: "اكتب اختبارات لنقطة تسليم امتحان تثبت: غير المسجل يعيد `401`، وكتابة بلا `CSRF` بعميل صارم تعيد `403`، وإجابات صحيحة تُحسب درجتها خادميًا، ومحاولة إرسال `score` جاهزة لا تؤثر في الدرجة المحفوظة، وتسليم امتحان مستخدم آخر يعيد `404` الموحد.",
          en: "Write tests for an exam-submission endpoint proving: anonymous gets 401, a token-less write via a strict client gets 403, correct answers are graded server-side, attempting to send a ready-made `score` does not affect the stored grade, and submitting another user's exam returns the unified 404.",
        },
        requirements: {
          ar: [
            "بيانات بمصانع أو دوال مساعدة، وكل اختبار مستقل باسم جملة سلوك.",
            "تأكيدات على رمز الحالة والجسم وأثر قاعدة البيانات معًا.",
            "اختبار `CSRF` بعميل `enforce_csrf_checks=True` صراحة.",
          ],
          en: [
            "Data via factories or helpers; each test independent with a behavior-sentence name.",
            "Assertions on status code, body, and database effect together.",
            "The CSRF test explicitly uses an `enforce_csrf_checks=True` client.",
          ],
        },
        hint: {
          ar: "ابدأ باختبار الدرجة المزورة؛ فهو الذي يثبت أن مخطط الإدخال بلا `score` وأن الحساب خادمي، ثم أضف حالات الأمن حوله.",
          en: "Start with the forged-score test; it proves the input schema has no `score` and grading is server-side, then add security cases around it.",
        },
        solution: {
          language: "python",
          code: `# exams/tests.py - security and grading contract, proven not assumed
import json

from django.contrib.auth import get_user_model
from django.test import Client, TestCase

from .models import ExamAttempt

User = get_user_model()
URL = "/api/v1/courses/django/exams/final/submit"


class ExamSubmissionTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.learner = User.objects.create_user("learner@sanad.example")
        cls.other = User.objects.create_user("other@sanad.example")

    def post_json(self, client, payload):
        return client.post(URL, data=json.dumps(payload),
                           content_type="application/json")

    def test_anonymous_submission_is_401(self):
        response = self.post_json(self.client, {"answers": {"q1": "a"}})
        self.assertEqual(response.status_code, 401)

    def test_write_without_csrf_token_is_403(self):
        strict = Client(enforce_csrf_checks=True)
        strict.force_login(self.learner)
        response = self.post_json(strict, {"answers": {"q1": "a"}})
        self.assertEqual(response.status_code, 403)

    def test_forged_score_is_ignored_and_grading_is_server_side(self):
        self.client.force_login(self.learner)
        response = self.post_json(
            self.client,
            {"answers": {"q1": "wrong"}, "score": 100})  # forged claim
        self.assertEqual(response.status_code, 201)
        attempt = ExamAttempt.objects.get(user=self.learner)
        self.assertLess(attempt.score, 100)  # computed from answers only
        self.assertEqual(response.json()["score"], attempt.score)`,
          explanation: {
            ar: "ثلاثة اختبارات تثبت الأمن والحساب الخادمي معًا: مصادقة و`CSRF` صارم ودرجة مزورة تُتجاهل لأن المخطط لا يقبلها والحساب من الإجابات.",
            en: "Three tests proving security and server-side grading together: auth, strict CSRF, and a forged score ignored because the schema rejects it and grading uses answers.",
          },
        },
      },
      {
        title: {
          ar: "تغطية بسقّاطة وبوابة `CI` ضد `PostgreSQL`",
          en: "Ratcheted coverage and a CI gate against PostgreSQL",
        },
        prompt: {
          ar: "أعدّ تشغيل الاختبارات مع التغطية محليًا، وحدّد عتبة لا تنخفض عن مستواك الحالي، ثم اكتب سير عمل `CI` يشغّل الفحوص والاختبارات متوازية ضد خدمة `PostgreSQL` عند كل دفع وطلب دمج، واشرح كيف تجعل نجاحه شرط دمج.",
          en: "Set up running tests with coverage locally, pick a threshold no lower than your current level, then write a CI workflow running checks and parallel tests against a PostgreSQL service on every push and pull request, explaining how to make its success a merge condition.",
        },
        requirements: {
          ar: [
            "أمر تغطية واحد يعيد تقريرًا ويفشل عند انخفاض العتبة.",
            "سير عمل بخدمة `PostgreSQL` صحية وأسرار اختبار فقط لا أسرار إنتاج.",
            "اختبارات متوازية `--parallel` وفحص `check` قبلها.",
          ],
          en: [
            "One coverage command producing a report and failing below the threshold.",
            "A workflow with a healthy PostgreSQL service and test-only secrets, never production ones.",
            "Parallel tests with `--parallel`, preceded by `check`.",
          ],
        },
        hint: {
          ar: "قِس تغطيتك الحالية أولًا واجعل العتبة عندها أو دونها بقليل؛ فالسقّاطة تمنع التراجع ولا تفرض قفزة مستحيلة توقف الفريق.",
          en: "Measure current coverage first and set the threshold at or slightly below it; the ratchet prevents regression without imposing an impossible leap that stalls the team.",
        },
        solution: {
          language: "yaml",
          code: `# Local: measure, then ratchet at the current level
#   coverage run manage.py test --parallel
#   coverage report --fail-under=85   # raise as coverage genuinely grows

# .github/workflows/ci.yml
name: CI
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: test-only-password
        ports: ["5432:5432"]
        options: >-
          --health-cmd pg_isready --health-interval 5s
          --health-timeout 3s --health-retries 10
    env:
      DATABASE_URL: postgres://postgres:test-only-password@localhost:5432/postgres
      DJANGO_SECRET_KEY: ci-only-secret
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt coverage
      - run: python manage.py check
      - run: coverage run manage.py test --parallel
      - run: coverage report --fail-under=85

# Merge gate: repository Settings -> Branches -> protect main ->
# require the CI status check to pass before merging.`,
          explanation: {
            ar: "قياس أولًا ثم عتبة سقّاطة واقعية، وسير عمل ضد قاعدة إنتاجية الشكل بأسرار اختبار فقط، وحماية فرع تجعل النجاح شرط دمج لا أمنية.",
            en: "Measure first, then a realistic ratchet threshold; a workflow against a production-shaped database with test-only secrets; and branch protection making success a merge condition, not a wish.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبر السلوك المعلن في العقد — رموزًا وأجسامًا وصلاحيات — لا تفاصيل التنفيذ، فيبقى الاختبار شبكة أمان عند إعادة الهيكلة.",
      "`SimpleTestCase` لما لا يلمس قاعدة البيانات و`TestCase` بمعاملة معزولة افتراضيًا، و`TransactionTestCase` لسلوك المعاملات فقط.",
      "عميل الاختبار الافتراضي لا يفرض `CSRF`؛ اختبارات الأمن تحتاج عميلًا صارمًا يثبت `403` فعلًا.",
      "المصانع بيانات قابلة للصيانة تقرأ كقصة وتُصلَح في مكان واحد، وكل اختبار مستقل لا يعتمد على ترتيب أو بقايا.",
      "التغطية مؤشر بسقّاطة تمنع التراجع، و`CI` بوابة دمج ضد `PostgreSQL` حقيقية لا تشغيل يعتمد على الذاكرة.",
    ],
    takeawaysEn: [
      "Test behavior declared in the contract—codes, bodies, permissions—not implementation details, so tests remain a safety net during refactoring.",
      "`SimpleTestCase` for non-database work, `TestCase` with isolated transactions by default, `TransactionTestCase` only for transaction behavior.",
      "The default test client does not enforce CSRF; security tests need a strict client proving the 403 actually happens.",
      "Factories are maintainable data reading as a story and fixed in one place; every test is independent of order and leftovers.",
      "Coverage is a ratcheted indicator preventing regression, and CI is a merge gate against real PostgreSQL, not memory-dependent execution.",
    ],
    glossary: [
      {
        term: "Test Client",
        definition: {
          ar: "عميل يمرّر الطلبات عبر وسائط Django وتوجيهه وعروضه دون شبكة لاختبار العقد كما يراه عميل حقيقي.",
          en: "A client passing requests through Django middleware, routing, and views without a network, testing the contract as a real client sees it.",
        },
      },
      {
        term: "Factory",
        definition: {
          ar: "صنف أو دالة تولّد كائنات اختبار صالحة بقيم افتراضية وتجاوزات لكل اختبار بدل تجهيزات مجمّدة.",
          en: "A class or function generating valid test objects with defaults and per-test overrides instead of frozen fixtures.",
        },
      },
      {
        term: "Coverage",
        definition: {
          ar: "قياس الأسطر والفروع المنفذة أثناء الاختبارات لكشف ما لم يُختبر قط، مؤشر لا هدف بذاته.",
          en: "Measuring lines and branches executed during tests to reveal what was never tested—an indicator, not a goal itself.",
        },
      },
      {
        term: "CI Merge Gate",
        definition: {
          ar: "اشتراط نجاح فحوص آلية عند كل دفع وطلب دمج قبل السماح بالدمج إلى الفرع الرئيسي.",
          en: "Requiring automated checks to pass on every push and pull request before merging into the main branch is allowed.",
        },
      },
      {
        term: "Test Isolation",
        definition: {
          ar: "بدء كل اختبار من حالة نظيفة مستقلة بمعاملة تُرجَع، فلا يعتمد على ترتيب أو بقايا اختبارات أخرى.",
          en: "Each test starting from a clean independent state via a rolled-back transaction, depending on no order or other tests' leftovers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-django-testing-demo.py - contract tests in miniature
# (pure-Python simulation labelled as such: no Django install needed)
from dataclasses import dataclass


@dataclass
class Response:
    status: int
    body: dict


class FakeApi:  # stands in for the Ninja API behind the test client
    def __init__(self):
        self.progress = {1: {"owner": 10, "completed": 3}}

    def get_progress(self, user_id: int | None, row_id: int) -> Response:
        if user_id is None:
            return Response(401, {"code": "UNAUTHORIZED"})
        row = self.progress.get(row_id)
        if row is None or row["owner"] != user_id:  # ownership in query
            return Response(404, {"code": "NOT_FOUND"})
        return Response(200, {"completed": row["completed"]})

    def submit(self, user_id: int, csrf_ok: bool, payload: dict) -> Response:
        if not csrf_ok:
            return Response(403, {"code": "CSRF_FAILED"})
        answers = payload.get("answers", {})
        score = 100 if answers.get("q1") == "a" else 0  # server-side grading
        return Response(201, {"score": score})  # payload score is ignored


def check(name: str, actual, expected) -> None:
    status = "ok" if actual == expected else "FAIL"
    print(f"{name} ... {status}")
    assert actual == expected, f"{name}: {actual} != {expected}"


api = FakeApi()
check("test_anonymous_gets_401", api.get_progress(None, 1).status, 401)
check("test_other_users_progress_is_unified_404",
      api.get_progress(20, 1).status, 404)
check("test_missing_progress_is_same_404",
      api.get_progress(10, 99).status, 404)
check("test_write_without_csrf_is_403",
      api.submit(10, False, {"answers": {"q1": "a"}}).status, 403)
check("test_forged_score_is_ignored",
      api.submit(10, True, {"answers": {"q1": "x"}, "score": 100}).body,
      {"score": 0})
print("Ran 5 tests - OK")

# Output: five ok lines, then "Ran 5 tests - OK"`,
    quiz: [
      {
        questionAr:
          "مجموعة اختبارات خضراء كلها، لكن أول طلب كتابة من الواجهة الحقيقية عاد `403` لغياب رمز `CSRF` لم تلاحظه الاختبارات. ما السبب الأرجح؟",
        questionEn:
          "A test suite is all green, yet the first real frontend write returned 403 for a missing CSRF token the tests never noticed. What is the most likely cause?",
        optionsAr: [
          "قاعدة بيانات الاختبار مختلفة عن الإنتاج",
          "الواجهة الأمامية تستخدم منهج `GET` للكتابة",
          "الاختبارات تعمل متوازية فتتخطى الوسائط",
          "عميل اختبار Django الافتراضي لا يفرض فحص `CSRF`، فلم يختبر أحد بعميل صارم أن الحماية والرمز يعملان فعلًا",
        ],
        optionsEn: [
          "The test database differs from production",
          "The frontend uses GET for writes",
          "Parallel tests skip middleware",
          "Django's default test client does not enforce CSRF checks, so nobody tested with a strict client that protection and token actually work",
        ],
        answer: 3,
        explanationAr:
          "العميل الافتراضي يعطّل فرض الرمز تسهيلًا، فيحتاج اختبار الأمن عميلًا صارمًا؛ اختلاف قاعدة البيانات والتوازي لا يلغيان وسائط `CSRF`.",
        explanationEn:
          "The default client disables token enforcement for convenience, so security tests need a strict client; database differences and parallelism do not disable CSRF middleware.",
      },
      {
        questionAr:
          "كل تغيير حقل في نموذج يكسر عشرات ملفات تجهيزات `JSON` في تطبيقات مختلفة ويستغرق إصلاحها ساعات. ما الانتقال الهندسي الصحيح؟",
        questionEn:
          "Every model field change breaks dozens of JSON fixture files across apps, taking hours to fix. What is the correct engineering transition?",
        optionsAr: [
          "تجميد النموذج نهائيًا حتى لا تتغير التجهيزات",
          "الانتقال إلى مصانع تولّد كائنات صالحة بقيم افتراضية وتُصلَح في مكان واحد عند تغيير النموذج",
          "حذف الاختبارات التي تستخدم تجهيزات والاكتفاء بالباقي",
          "نسخ التجهيزات إلى ملف واحد ضخم يسهل البحث فيه",
        ],
        optionsEn: [
          "Freeze the model forever so fixtures never change",
          "Move to factories generating valid objects with defaults, fixed in one place when the model changes",
          "Delete tests using fixtures and keep the rest",
          "Copy fixtures into one huge file that is easier to search",
        ],
        answer: 1,
        explanationAr:
          "المصانع تركز معرفة «كيف يُبنى كائن صالح» في مكان واحد؛ تجميد النموذج يوقف التطور، وحذف الاختبارات يفقد الحماية، والملف الضخم يجمع الهشاشة لا يزيلها.",
        explanationEn:
          "Factories concentrate 'how to build a valid object' knowledge in one place; freezing the model stops evolution, deleting tests loses protection, and one huge file gathers brittleness without removing it.",
      },
      {
        questionAr:
          "فريق رفع التغطية إلى 100% باختبارات تستدعي كل دالة دون تأكيدات ذات معنى، وما زالت أخطاء صلاحيات تصل للإنتاج. ما التشخيص؟",
        questionEn:
          "A team raised coverage to 100% with tests calling every function without meaningful assertions, yet permission bugs still reach production. What is the diagnosis?",
        optionsAr: [
          "أداة التغطية معطلة ويجب استبدالها",
          "الاختبارات تحتاج قاعدة بيانات إنتاج حقيقية لتصبح صادقة",
          "التغطية تقيس التنفيذ لا الصحة؛ المطلوب تأكيدات حقيقية على العقد ومسارات الأمن الحرجة، والتغطية مؤشر بسقّاطة لا هدف",
          "نسبة 100% غير كافية ويجب تجاوزها باختبارات إضافية",
        ],
        optionsEn: [
          "The coverage tool is broken and must be replaced",
          "Tests need a real production database to become honest",
          "Coverage measures execution, not correctness; what is needed is real assertions on the contract and critical security paths, with coverage as a ratcheted indicator, not a goal",
          "100% is insufficient and must be exceeded with more tests",
        ],
        answer: 2,
        explanationAr:
          "تنفيذ سطر دون تأكيد على نتيجته لا يثبت صحته؛ اختبار ضد بيانات إنتاج خطر وغير قابل للتكرار، وتجاوز 100% مستحيل حسابيًا ويدل على فهم خاطئ للمؤشر.",
        explanationEn:
          "Executing a line without asserting its result proves nothing about correctness; testing against production data is dangerous and unrepeatable, and exceeding 100% is arithmetically impossible, betraying a misunderstanding of the metric.",
      },
      {
        questionAr:
          "اختبارات تمر على جهاز مطوّر لكنها تفشل عشوائيًا في `CI` عند التشغيل المتوازي، وتنجح عند إعادة التشغيل دون تغيير. ما السبب الأرجح والإصلاح؟",
        questionEn:
          "Tests pass on a developer's machine but fail randomly in CI under parallel execution, then pass on rerun with no changes. What is the most likely cause and fix?",
        optionsAr: [
          "اختبارات تعتمد على ترتيب أو بيانات مشتركة وبقايا؛ الإصلاح عزل كامل: كل اختبار يبني بياناته ويبدأ نظيفًا بمعاملة مرجعة",
          "خادم `CI` بطيء ويجب زيادة مهلته",
          "التوازي غير مدعوم في Django ويجب تعطيله نهائيًا",
          "قاعدة `PostgreSQL` في `CI` يجب استبدالها بـ`SQLite`",
        ],
        optionsEn: [
          "Tests depend on order, shared data, or leftovers; the fix is full isolation—each test builds its data and starts clean via rolled-back transaction",
          "The CI server is slow and its timeout must be raised",
          "Parallelism is unsupported in Django and must be disabled forever",
          "PostgreSQL in CI must be replaced with SQLite",
        ],
        answer: 0,
        explanationAr:
          "الفشل العشوائي المرتبط بالتوازي بصمة اعتماد متبادل بين الاختبارات؛ تعطيل التوازي يخفي العيب ويبطئ المجموعة، وتغيير قاعدة البيانات يبعد بيئة الاختبار عن الإنتاج.",
        explanationEn:
          "Random failure tied to parallelism is the fingerprint of inter-test dependence; disabling parallelism hides the defect and slows the suite, and changing the database distances the test environment from production.",
      },
    ],
  },
  {
    slug: "django-background-tasks-email-async",
    titleAr:
      "المهام الخلفية والبريد الإلكتروني والأنماط غير المتزامنة في Django",
    titleEn: "Background tasks, email, and async patterns in Django",
    summaryAr:
      "إخراج العمل البطيء من دورة الطلب: متى تحتاج طابور مهام (`Task Queue`) مثل `Celery` مع `Redis` وسيطًا، كتابة مهام قابلة لإعادة المحاولة وعديمة الأثر عند التكرار (`Idempotent`)، إطلاقها بعد التزام المعاملة (`on_commit`) حتى لا تعمل على بيانات لم تُحفظ، إرسال بريد إلكتروني احترافي بقوالب وبدائل نصية عبر مهمة خلفية لا داخل الطلب، وأنماط `async` في Django 5.x بعروض غير متزامنة و`ORM` غير متزامن وحدودها الصادقة مقابل طابور المهام.",
    summaryEn:
      "Moving slow work out of the request cycle: when you need a task queue such as Celery with Redis as broker, writing retryable, idempotent tasks, firing them after transaction commit (`on_commit`) so they never run on unsaved data, sending professional email with templates and text alternatives via a background task rather than inside the request, and async patterns in Django 5.x with async views and async ORM—and their honest limits versus a task queue.",
    duration: "130 دقيقة",
    source: "https://docs.djangoproject.com/en/5.2/topics/email/",
    prerequisitesAr: [
      "وحدتا Django: النماذج والمعاملات (`Transactions`) والإشارات، ودروس الواجهة والاختبار السابقة.",
      "فهم أن طلب `HTTP` يجب أن يعود سريعًا، وأن العمليات البطيئة أو القابلة للفشل تحتاج معالجة منفصلة.",
      "أساسيات `Redis` بوصفه مخزنًا ووسيط رسائل، وتشغيل عمليات منفصلة بجانب خادم الويب.",
    ],
    prerequisitesEn: [
      "Both Django units: models, transactions, and signals, plus the previous API and testing lessons.",
      "Understanding that an HTTP request must return quickly and slow or failure-prone work needs separate handling.",
      "Redis basics as a store and message broker, and running separate processes beside the web server.",
    ],
    objectivesAr: [
      "تمييز العمل الذي يبقى في الطلب عن العمل الذي ينتقل لطابور مهام بمعايير زمن وقابلية فشل وإعادة محاولة.",
      "كتابة مهمة `Celery` عديمة الأثر عند التكرار مع إعادة محاولة بتراجع أسي (`Exponential Backoff`) ومهلات واضحة.",
      "إطلاق المهام بعد التزام المعاملة بـ`transaction.on_commit` حتى لا تقرأ بيانات لم تُحفظ أو تراجعت.",
      "إرسال بريد بقوالب `HTML` وبديل نصي عبر مهمة خلفية، مع إعدادات مزوّد من البيئة لا من الشيفرة.",
      "استخدام عروض و`ORM` غير متزامنين في Django 5.x بوعي بحدودهما مقابل طابور مهام حقيقي.",
    ],
    objectivesEn: [
      "Distinguish work staying in the request from work moving to a task queue by time, failure, and retry criteria.",
      "Write an idempotent Celery task with exponential-backoff retries and clear timeouts.",
      "Fire tasks after transaction commit with `transaction.on_commit` so they never read unsaved or rolled-back data.",
      "Send email with HTML templates and a text alternative via a background task, with provider settings from the environment.",
      "Use async views and async ORM in Django 5.x with awareness of their limits versus a real task queue.",
    ],
    explanationAr: [
      "كل عملية بطيئة داخل طلب `HTTP` تحجز عامل ويب (`Worker`) كان يستطيع خدمة مستخدمين آخرين، وتربط نجاح الطلب بنجاح أنظمة خارجية لا تملكها: خادم بريد بطيء أو واجهة دفع متعثرة أو توليد شهادة `PDF` ثقيل. القاعدة العملية: إن تجاوز العمل بضع مئات من الميلي ثانية، أو اعتمد على نظام خارجي قد يفشل ويحتاج إعادة محاولة، أو لم يحتج المستخدم نتيجته فورًا، فمكانه **طابور مهام (`Task Queue`)** لا دورة الطلب. في منظومة Django الخيار الناضج الأشهر `Celery` مع `Redis` وسيطًا (`Broker`) ينقل الرسائل وعمال منفصلين ينفذونها، وهو الاتجاه المخطط في مشروع الأكاديمية حيث `Redis` مخصص للتخزين المؤقت والمهام. الطلب حينها يحفظ نيّته في قاعدة البيانات، يدفع مهمة، ويعود فورًا؛ والعمل الثقيل يحدث خلف الكواليس بمراقبة وإعادة محاولة.",
      "المهمة الخلفية الجيدة تُصمَّم على افتراض أنها ستُنفَّذ **أكثر من مرة**: عامل ينهار بعد التنفيذ وقبل الإقرار، أو إعادة محاولة بعد مهلة، أو دفع مكرر من شيفرة الطلب. لذا يجب أن تكون **عديمة الأثر عند التكرار (`Idempotent`)**: إرسال بريد ترحيبي مرتين إزعاج، لكن خصم مبلغ مرتين كارثة؛ فاجعل المهمة تتحقق من حالة العمل قبل تنفيذه — سجل إرسال فريد لكل حدث، أو انتقال حالة مشروط لا ينجح إلا مرة — بدل افتراض تنفيذ وحيد. وأضف إعادة محاولة محدودة بتراجع أسي (`Exponential Backoff`) للأعطال العابرة، ومهلات (`Timeouts`) صريحة حتى لا تعلّق مهمة عاملًا للأبد، وتمرير معرّفات صغيرة (`user_id`) لا كائنات كاملة، فتقرأ المهمة أحدث حالة من قاعدة البيانات عند تنفيذها لا لقطة قديمة من زمن الدفع.",
      "أخطر فخ في إطلاق المهام هو التوقيت مع المعاملات: إن دفعت مهمة داخل معاملة لم تلتزم بعد، قد ينفذها عامل سريع قبل الحفظ فيبحث عن سجل غير موجود، أو تلتزم المعاملة بالتراجع فتعمل المهمة على حدث لم يحدث أصلًا — بريد ترحيبي لمستخدم لم يُنشأ. الحل `transaction.on_commit` الذي يؤجل الدفع إلى ما بعد الالتزام الفعلي، فيرتبط إطلاق المهمة بنجاح الحفظ ارتباطًا ذريًا عمليًا. وللعمليات الحرجة التي لا تحتمل ضياع الدفع بين الالتزام والإرسال يوجد نمط صندوق الصادر (`Transactional Outbox`): اكتب سجل مهمة في الجدول نفسه داخل المعاملة، ومرحّل (`Relay`) ينشره للطابور لاحقًا؛ كلفته أعلى فلا تستخدمه إلا حيث الضياع غير مقبول ماليًا أو قانونيًا.",
      "أما `async` في Django 5.x فأداة مختلفة لا بديل عن الطابور: عرض غير متزامن (`async def`) مع استعلامات `ORM` غير متزامنة (`aget` و`acount` والتكرار غير المتزامن) يخدم طلبات كثيرة منتظرة للإدخال والإخراج على عملية واحدة، وهو ممتاز لنقاط تجمع بيانات من خدمات خارجية متوازية. لكنه لا يمنحك إعادة محاولة ولا استمرارية عند إعادة التشغيل ولا جدولة؛ فعمل يجب أن يحدث حتى لو أُعيد نشر الخادم مكانه طابور مهام، وعمل انتظار شبكي داخل طلب حي مكانه `async`. وخلط العالمين بلا وعي — استدعاء شيفرة متزامنة حاجبة داخل عرض غير متزامن — يجمّد حلقة الأحداث ويضيّع الفائدة كلها، فاستخدم `sync_to_async` عند الحدود بحذر وقياس.",
    ],
    explanationEn: [
      "Every slow operation inside an HTTP request occupies a web worker that could serve other users, and ties request success to external systems you do not own: a slow mail server, a faltering payment API, heavy PDF certificate generation. The practical rule: if work exceeds a few hundred milliseconds, depends on an external system that may fail and need retry, or its result is not needed immediately, it belongs in a **task queue**, not the request cycle. In the Django ecosystem the best-known mature choice is Celery with Redis as broker carrying messages and separate workers executing them—the planned direction in the Academy project, where Redis is designated for caching and tasks. The request then saves its intent in the database, enqueues a task, and returns immediately; heavy work happens behind the scenes with monitoring and retries.",
      "A good background task is designed assuming it will run **more than once**: a worker crashes after execution but before acknowledgment, a retry after timeout, or a duplicate enqueue from request code. It must therefore be **idempotent**: sending a welcome email twice is an annoyance, but charging an amount twice is a disaster; make the task check work state before executing—a unique send record per event, or a conditional state transition succeeding only once—instead of assuming single execution. Add bounded retries with exponential backoff for transient failures, explicit timeouts so no task hangs a worker forever, and pass small identifiers (`user_id`), not whole objects, so the task reads the latest database state at execution rather than a stale snapshot from enqueue time.",
      "The most dangerous task-launching trap is transaction timing: enqueue inside an uncommitted transaction and a fast worker may execute before the save, hunting for a nonexistent record, or the transaction rolls back and the task acts on an event that never happened—a welcome email to a user never created. The fix is `transaction.on_commit`, deferring enqueue until after actual commit, tying task launch to save success practically atomically. For critical operations that cannot tolerate losing the enqueue between commit and send, there is the transactional outbox pattern: write a task record in the same transaction, and a relay publishes it to the queue later; it costs more, so use it only where loss is financially or legally unacceptable.",
      "Async in Django 5.x is a different tool, not a queue substitute: an async view (`async def`) with async ORM queries (`aget`, `acount`, async iteration) serves many I/O-waiting requests on one process, excellent for endpoints gathering data from parallel external services. But it grants no retries, no persistence across restarts, and no scheduling; work that must happen even if the server redeploys belongs in a task queue, while network waiting inside a live request belongs to async. Mixing the worlds carelessly—calling blocking synchronous code inside an async view—freezes the event loop and wastes the entire benefit, so use `sync_to_async` at boundaries with care and measurement.",
    ],
    sections: [
      {
        title: {
          ar: "مهمة `Celery` عديمة الأثر عند التكرار مع إعادة محاولة منضبطة",
          en: "An idempotent Celery task with disciplined retries",
        },
        paragraphs: {
          ar: [
            "عرّف المهمة بـ`@shared_task` لتعمل في أي مشروع دون ربطها بتطبيق `Celery` بعينه، ومرّر معرّفات فقط. داخل المهمة، أول خطوة فحص حالة يمنع التكرار: سجل إرسال يُنشأ بشرط فريد لكل حدث، فإن وُجد أصلًا عادت المهمة بهدوء. وفعّل إعادة المحاولة التلقائية للأعطال العابرة بحد أقصى وتراجع أسي مع اهتزاز عشوائي (`Jitter`) حتى لا تضرب كل المهام الفاشلة الخدمة الخارجية في اللحظة نفسها عند عودتها. واضبط مهلات زمنية ناعمة وصلبة (`soft_time_limit` و`time_limit`) حتى لا تحتجز مهمة عالقة عاملًا إلى الأبد.",
            "شغّل العمال عمليات منفصلة عن خادم الويب وراقبهم كخدمة إنتاجية: طوابير منفصلة للأعمال الحرجة والبطيئة حتى لا يزاحم توليد تقارير ثقيل بريد إعادة تعيين كلمة مرور عاجلًا، وتنبيه عند نمو الطابور أو فشل متكرر. واختبر المهام باستدعائها مباشرة كدوال في اختبارات الوحدة، وبوضع `CELERY_TASK_ALWAYS_EAGER` في اختبارات التكامل عند الحاجة، مع اختبار صريح أن التنفيذ الثاني لا يكرر الأثر.",
          ],
          en: [
            "Define the task with `@shared_task` so it works in any project without binding to a specific Celery app, and pass identifiers only. Inside, the first step is a state check preventing duplication: a send record created under a unique constraint per event—if it already exists, the task returns quietly. Enable automatic retries for transient failures with a maximum and exponential backoff plus jitter, so all failed tasks do not strike the external service at the same moment when it recovers. Set soft and hard time limits so a stuck task never holds a worker forever.",
            "Run workers as processes separate from the web server and monitor them as a production service: separate queues for critical and slow work so heavy report generation never crowds urgent password-reset email, and alerts on queue growth or repeated failure. Test tasks by calling them directly as functions in unit tests, and with `CELERY_TASK_ALWAYS_EAGER` in integration tests when needed, plus an explicit test that a second execution does not repeat the effect.",
          ],
        },
        code: {
          language: "python",
          snippet: `# accounts/tasks.py - idempotent, retryable, identifier-only payload
from celery import shared_task
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from django.db import IntegrityError, transaction

from .models import EmailLog

User = get_user_model()


@shared_task(
    bind=True,
    autoretry_for=(ConnectionError, TimeoutError),
    retry_backoff=True,          # exponential backoff between retries
    retry_jitter=True,           # spread retries, avoid thundering herd
    max_retries=5,
    soft_time_limit=30,
    time_limit=60,
)
def send_welcome_email(self, user_id: int) -> str:
    user = User.objects.filter(id=user_id).first()
    if user is None:
        return "user-missing"    # deleted before execution: nothing to do

    # Idempotency guard: one log row per (user, kind), enforced by DB.
    try:
        with transaction.atomic():
            EmailLog.objects.create(user=user, kind="welcome")
    except IntegrityError:
        return "already-sent"    # a previous execution did the work

    send_mail(
        subject="Welcome to Sanad Academy",
        message=f"Hello {user.get_full_name() or user.username}, welcome!",
        from_email=None,         # DEFAULT_FROM_EMAIL from settings/env
        recipient_list=[user.email],
    )
    return "sent"

# Enqueue from request code (after commit - next section):
#   send_welcome_email.delay(user.id)`,
          explanation: {
            ar: "مهمة بمعرّف فقط وحارس عدم تكرار بقيد قاعدة بيانات وإعادة محاولة بتراجع أسي واهتزاز ومهلات صريحة، فتنفيذها مرتين لا يرسل بريدين.",
            en: "A task with identifier-only payload, a database-constraint idempotency guard, exponential-backoff retries with jitter, and explicit time limits, so running it twice never sends two emails.",
          },
          expectedOutput: `$ celery -A config worker -l info -Q critical,default
[INFO] Connected to redis://localhost:6379/0
[INFO] Task accounts.tasks.send_welcome_email[abc-123] received
[INFO] Task accounts.tasks.send_welcome_email[abc-123] succeeded: 'sent'
# Duplicate delivery of the same task:
[INFO] Task accounts.tasks.send_welcome_email[abc-124] succeeded: 'already-sent'`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: افتراض التنفيذ الوحيد وهم خطير",
            en: "Warning: assuming single execution is a dangerous illusion",
          },
          body: {
            ar: "طوابير المهام تضمن التسليم مرة على الأقل (`At-Least-Once`) لا مرة واحدة بالضبط؛ فالانهيار بين التنفيذ والإقرار يعني إعادة تنفيذ حتمية يومًا ما. صمّم كل مهمة عديمة الأثر عند التكرار منذ كتابتها الأولى، خاصة ما يمس مالًا أو بريدًا أو حالة خارجية.",
            en: "Task queues guarantee at-least-once delivery, not exactly-once; a crash between execution and acknowledgment means re-execution someday, inevitably. Design every task idempotent from its first writing, especially anything touching money, email, or external state.",
          },
        },
      },
      {
        title: {
          ar: "الإطلاق بعد الالتزام وبريد احترافي بقوالب وبديل نصي",
          en: "Launching after commit and professional email with templates and a text alternative",
        },
        paragraphs: {
          ar: [
            "اربط إطلاق المهمة بنجاح الحفظ عبر `transaction.on_commit(lambda: send_welcome_email.delay(user.id))` داخل خدمة التسجيل، فيُدفع العمل فقط بعد التزام المعاملة فعلًا ولا يعمل على مستخدم تراجع إنشاؤه. هذا السطر الواحد يزيل فئة كاملة من أخطاء السباق (`Race Conditions`) التي تظهر عشوائيًا تحت الحمل وتختفي في التطوير. وإن كان ضياع الدفع نفسه غير مقبول — فاتورة مدفوعة يجب أن تُرسل حتمًا — فانتقل لنمط صندوق الصادر بسجل مهمة داخل المعاملة ومرحّل ينشره، وادفع كلفته بوعي لا افتراضيًا.",
            "البريد الاحترافي رسالة متعددة الأجزاء: قالب `HTML` منسق وبديل نصي صريح لمن لا يعرض `HTML` ولمرشحات البريد المزعج، عبر `EmailMultiAlternatives` و`render_to_string`. إعدادات المزوّد — المضيف والمنفذ وبيانات الاعتماد — من متغيرات البيئة حصرًا، وفي التطوير استخدم خلفية وحدة التحكم (`console`) أو ملفات لترى الرسائل دون إرسال حقيقي، وفي الاختبارات خلفية الذاكرة (`locmem`) لفحص صندوق الصادر. ولا تضع أسرارًا أو روابط إعادة تعيين طويلة العمر في نص الرسالة؛ روابط موقعة قصيرة العمر كما في دروس المصادقة.",
          ],
          en: [
            "Tie task launch to save success via `transaction.on_commit(lambda: send_welcome_email.delay(user.id))` inside the registration service, so work is enqueued only after the transaction actually commits and never acts on a rolled-back user. This one line removes a whole class of race conditions appearing randomly under load and vanishing in development. If losing the enqueue itself is unacceptable—a paid invoice that must be sent—move to the outbox pattern with a task record inside the transaction and a relay publishing it, paying its cost deliberately, not by default.",
            "Professional email is a multipart message: a styled HTML template and an explicit text alternative for clients not rendering HTML and for spam filters, via `EmailMultiAlternatives` and `render_to_string`. Provider settings—host, port, credentials—come from environment variables only; in development use the console or file backend to see messages without real sending, and in tests the locmem backend to inspect the outbox. Never put secrets or long-lived reset links in the message body; signed short-lived links, as in the auth lessons.",
          ],
        },
        code: {
          language: "python",
          snippet: `# accounts/services.py - enqueue only after the transaction commits
from django.db import transaction

from .tasks import send_welcome_email


def register_user(email: str, password: str):
    with transaction.atomic():
        user = create_user_with_profile(email=email, password=password)
        # Fires ONLY after commit: no email for a rolled-back user,
        # no worker racing ahead of the save.
        transaction.on_commit(lambda: send_welcome_email.delay(user.id))
    return user


# accounts/emailing.py - multipart email: HTML + text alternative
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string


def build_welcome_email(user) -> EmailMultiAlternatives:
    context = {"name": user.get_full_name() or user.username}
    text_body = render_to_string("emails/welcome.txt", context)
    html_body = render_to_string("emails/welcome.html", context)
    message = EmailMultiAlternatives(
        subject="Welcome to Sanad Academy",
        body=text_body,               # plain-text alternative first
        from_email=None,              # DEFAULT_FROM_EMAIL from env settings
        to=[user.email],
    )
    message.attach_alternative(html_body, "text/html")
    return message

# settings.py (values from environment, never from code):
#   EMAIL_BACKEND = env("DJANGO_EMAIL_BACKEND",
#                       "django.core.mail.backends.smtp.EmailBackend")
#   EMAIL_HOST = env("DJANGO_EMAIL_HOST"); EMAIL_PORT = 587
#   EMAIL_USE_TLS = True; DEFAULT_FROM_EMAIL = env("DJANGO_FROM_EMAIL")
# Development: console backend. Tests: locmem backend + mail.outbox.`,
          explanation: {
            ar: "إطلاق مرتبط بالالتزام يزيل أخطاء السباق والتراجع، ورسالة متعددة الأجزاء بقالبين وإعدادات مزوّد من البيئة وخلفيات تطوير واختبار آمنة.",
            en: "Commit-bound launching removing race and rollback errors, and a multipart message with two templates, provider settings from the environment, and safe development/test backends.",
          },
          expectedOutput: `$ python manage.py shell -c "register_user('a@sanad.example', '...')"
# After commit, worker log:
[INFO] Task accounts.tasks.send_welcome_email[...] succeeded: 'sent'
# Rolled-back registration (duplicate email): no task is ever enqueued.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر البريد بصندوق صادر الذاكرة",
            en: "Tip: test email with the locmem outbox",
          },
          body: {
            ar: "خلفية `locmem` في الاختبارات تجمع الرسائل في `django.core.mail.outbox` فتفحص المستلم والموضوع والمحتوى دون شبكة أو مزوّد. اختبار يثبت أن بريدًا واحدًا بالمحتوى الصحيح أُرسل أقوى من اختبار يثبت أن دالة استُدعيت.",
            en: "The locmem backend in tests collects messages in `django.core.mail.outbox`, so you assert recipient, subject, and content with no network or provider. A test proving one correct email was sent beats a test proving a function was called.",
          },
        },
      },
      {
        title: {
          ar: "`async` في Django 5.x: أين يفيد وأين يقف حدّه",
          en: "Async in Django 5.x: where it helps and where its limit lies",
        },
        paragraphs: {
          ar: [
            "عرض غير متزامن ينتظر إدخالًا وإخراجًا — استعلامات `ORM` غير متزامنة أو طلبات خدمات خارجية متوازية — يخدم طلبات متزامنة كثيرة على عملية واحدة دون حجز عامل لكل انتظار. في Django 5.x تكتب `async def` وتستخدم `aget` و`acount` و`aexists` والتكرار غير المتزامن على الاستعلامات، وتشغّل التطبيق عبر خادم `ASGI` مثل `Uvicorn` بدل `WSGI`. القاعدة الصارمة: لا شيفرة حاجبة داخل العرض غير المتزامن — لا استعلام متزامن ولا `time.sleep` ولا مكتبة شبكية متزامنة — لأنها تجمّد حلقة الأحداث لكل الطلبات معًا؛ وعند الحاجة لشيفرة متزامنة لا بد منها غلّفها بـ`sync_to_async` واعلم أنها تعمل في خيوط منفصلة بكلفة تبديل سياق.",
            "الجدول التالي يحسم الاختيار بين الطابور و`async` والبقاء في الطلب؛ فالأدوات الثلاث تكمل بعضها ولا تتنافس. وخطأ شائع أن يُستخدم `async` بديلًا عن طابور بحجة الحداثة، فيضيع العمل عند إعادة النشر ولا توجد إعادة محاولة، أو أن تُدفع كل قراءة بسيطة لطابور فتتعقد المنظومة بلا مكسب. اختر بحسب طبيعة العمل: انتظار شبكي داخل طلب حي، أم عمل يجب أن يبقى ويُعاد ويُجدول، أم حساب سريع ينتهي في ميلي ثوانٍ.",
          ],
          en: [
            "An async view waiting on I/O—async ORM queries or parallel external-service requests—serves many concurrent requests on one process without occupying a worker per wait. In Django 5.x you write `async def` and use `aget`, `acount`, `aexists`, and async iteration over querysets, running the app via an ASGI server such as Uvicorn instead of WSGI. The strict rule: no blocking code inside an async view—no synchronous query, no `time.sleep`, no synchronous network library—because it freezes the event loop for all requests together; when synchronous code is unavoidable, wrap it in `sync_to_async`, knowing it runs in separate threads at context-switch cost.",
            "The table below settles choosing between queue, async, and staying in the request; the three tools complement rather than compete. A common mistake is using async as a queue substitute for fashion's sake, losing work on redeploy with no retries, or pushing every simple read to a queue, complicating the system for no gain. Choose by the work's nature: network waiting inside a live request, work that must persist, retry, and schedule, or fast computation finishing in milliseconds.",
          ],
        },
        code: {
          language: "python",
          snippet: `# courses/api.py - async endpoint: parallel I/O waits, no blocking code
from ninja import Router

from .models import Course

courses_router = Router(tags=["Courses"])


@courses_router.get("/stats", operation_id="courseStats")
async def course_stats(request):
    # Async ORM: awaits release the event loop while the DB works.
    published = await Course.objects.filter(is_published=True).acount()
    latest = await (Course.objects.filter(is_published=True)
                    .order_by("-created_at").afirst())
    return {
        "published": published,
        "latest_title": latest.title if latest else None,
    }

# Run under ASGI for async views, e.g.:
#   uvicorn config.asgi:application --workers 2
# NEVER inside an async view: Course.objects.count() (sync ORM),
# time.sleep(...), or a synchronous HTTP client - each freezes the
# event loop for every concurrent request. Wrap unavoidable sync
# code with asgiref.sync.sync_to_async and measure the cost.`,
          explanation: {
            ar: "عرض غير متزامن باستعلامات `ORM` غير متزامنة يعمل تحت `ASGI`، مع تحذير صريح من الشيفرة الحاجبة التي تجمّد حلقة الأحداث لكل الطلبات.",
            en: "An async endpoint with async ORM queries running under ASGI, with an explicit warning against blocking code freezing the event loop for all requests.",
          },
          expectedOutput: `$ uvicorn config.asgi:application --port 8000
INFO:     Uvicorn running on http://127.0.0.1:8000
$ curl -s http://127.0.0.1:8000/api/v1/courses/stats
{"published": 137, "latest_title": "Django"}`,
        },
        table: {
          title: {
            ar: "أين يعيش العمل؟ طلب أم طابور أم `async`",
            en: "Where does work live? Request, queue, or async",
          },
          headers: {
            ar: ["طبيعة العمل", "المكان الصحيح", "السبب الحاسم"],
            en: ["Nature of work", "Right place", "Decisive reason"],
          },
          rows: [
            {
              cellsAr: [
                "حساب سريع واستعلام مفهرس",
                "داخل الطلب",
                "ينتهي في ميلي ثوانٍ والمستخدم يحتاج نتيجته فورًا",
              ],
              cellsEn: [
                "Fast computation, indexed query",
                "Inside the request",
                "Finishes in milliseconds; the user needs its result now",
              ],
            },
            {
              cellsAr: [
                "بريد وشهادات وتقارير ثقيلة",
                "طابور مهام (`Celery`)",
                "بطيء وقابل للفشل ويحتاج إعادة محاولة وبقاء بعد إعادة النشر",
              ],
              cellsEn: [
                "Email, certificates, heavy reports",
                "Task queue (Celery)",
                "Slow, failure-prone, needs retries and survival across redeploys",
              ],
            },
            {
              cellsAr: [
                "انتظار خدمات خارجية متوازية",
                "عرض `async` تحت `ASGI`",
                "انتظار شبكي داخل طلب حي يحرر العملية لطلبات أخرى",
              ],
              cellsEn: [
                "Parallel external-service waits",
                "Async view under ASGI",
                "Network waiting inside a live request frees the process for others",
              ],
            },
            {
              cellsAr: [
                "عمل مجدول دوري",
                "طابور مع مجدول (`Celery Beat`)",
                "توقيت واستمرارية ومراقبة لا يوفرها طلب ولا `async`",
              ],
              cellsEn: [
                "Periodic scheduled work",
                "Queue with a scheduler (Celery Beat)",
                "Timing, persistence, and monitoring neither request nor async provides",
              ],
            },
            {
              cellsAr: [
                "عمل حرج لا يحتمل الضياع",
                "صندوق صادر + طابور",
                "سجل داخل المعاملة يضمن النشر حتى لو انهار الدفع المباشر",
              ],
              cellsEn: [
                "Critical work tolerating no loss",
                "Outbox + queue",
                "A record inside the transaction guarantees publication even if direct enqueue crashes",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `async` ليس طابورًا ولا العكس",
            en: "Note: async is not a queue, nor vice versa",
          },
          body: {
            ar: "`async` يحرر العملية أثناء انتظار داخل طلب حي لكنه لا يحفظ عملًا ولا يعيد محاولته ولا يجدوله؛ والطابور يحفظ ويعيد ويجدول لكنه لا يسرّع انتظار طلب حي. مشروع ناضج يستخدم كليهما في موضعه، لا أحدهما بديلًا عن الآخر.",
            en: "Async frees the process during waiting inside a live request but persists, retries, and schedules nothing; a queue persists, retries, and schedules but does not speed a live request's waiting. A mature project uses both in place, neither as the other's substitute.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إرسال البريد داخل طلب التسجيل مباشرة",
          en: "Sending email directly inside the registration request",
        },
        body: {
          ar: "خادم بريد بطيء أو متعثر يجعل التسجيل نفسه بطيئًا أو فاشلًا رغم نجاح إنشاء الحساب، فيعيد المستخدم المحاولة ويصطدم ببريد مسجل أصلًا. احفظ الحساب، ادفع مهمة بعد الالتزام، وعد فورًا؛ فالبريد عمل خلفي بطبيعته.",
          en: "A slow or faltering mail server makes registration itself slow or failing despite the account being created, so the user retries and collides with an already-registered email. Save the account, enqueue after commit, return immediately; email is background work by nature.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "مهمة غير عديمة الأثر تمس مالًا أو حالة خارجية",
          en: "A non-idempotent task touching money or external state",
        },
        body: {
          ar: "تسليم مرة على الأقل يعني تنفيذًا مكررًا مؤكدًا يومًا ما؛ مهمة تخصم أو ترسل أو تنشئ دون حارس حالة ستكرر الأثر عند أول انهيار عامل. ضع قيدًا فريدًا أو انتقال حالة مشروطًا قبل أي أثر خارجي، واختبر التنفيذ الثاني صراحة.",
          en: "At-least-once delivery means duplicate execution someday for certain; a task charging, sending, or creating without a state guard will repeat its effect at the first worker crash. Put a unique constraint or conditional state transition before any external effect, and explicitly test the second execution.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "شيفرة حاجبة داخل عرض غير متزامن",
          en: "Blocking code inside an async view",
        },
        body: {
          ar: "استعلام متزامن واحد أو مكتبة شبكية حاجبة داخل `async def` تجمّد حلقة الأحداث فتتوقف كل الطلبات المتزامنة معًا، وتصبح أبطأ من المتزامن الصريح. استخدم `ORM` غير المتزامن وعميلًا غير متزامن، وغلّف ما لا بد منه بـ`sync_to_async` بقياس.",
          en: "One synchronous query or blocking network library inside `async def` freezes the event loop, stalling all concurrent requests together—slower than plain synchronous code. Use async ORM and an async client, wrapping the unavoidable in `sync_to_async` with measurement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بريد ترحيبي خلفي عديم الأثر يُطلق بعد الالتزام",
          en: "Idempotent background welcome email launched after commit",
        },
        prompt: {
          ar: "انقل بريد الترحيب من طلب التسجيل إلى مهمة `Celery` بمعرّف مستخدم فقط، مع حارس عدم تكرار بقيد قاعدة بيانات وإعادة محاولة بتراجع أسي، وإطلاق عبر `on_commit`، واختبار يثبت أن تنفيذ المهمة مرتين يرسل بريدًا واحدًا وأن تراجع التسجيل لا يطلق شيئًا.",
          en: "Move welcome email from the registration request into a Celery task taking only a user ID, with a database-constraint idempotency guard and exponential-backoff retries, launched via `on_commit`, plus a test proving two executions send one email and a rolled-back registration launches nothing.",
        },
        requirements: {
          ar: [
            "المهمة تمرّر معرّفًا وتقرأ أحدث حالة، ولا تحمل كائن مستخدم كاملًا.",
            "تنفيذ ثانٍ يعيد حالة «أُرسل سابقًا» دون بريد جديد في صندوق الصادر.",
            "إطلاق مرتبط بالالتزام فلا مهمة عند تراجع المعاملة.",
          ],
          en: [
            "The task passes an ID and reads latest state, carrying no whole user object.",
            "A second execution returns an 'already sent' state with no new email in the outbox.",
            "Launching is commit-bound, so no task fires on transaction rollback.",
          ],
        },
        hint: {
          ar: "سجل إرسال بقيد فريد على `(user, kind)` هو الحارس؛ واختبر بخلفية `locmem` وفحص `mail.outbox` بعد تنفيذين.",
          en: "A send log with a unique constraint on `(user, kind)` is the guard; test with the locmem backend and inspect `mail.outbox` after two executions.",
        },
        solution: {
          language: "python",
          code: `# accounts/tasks.py
from celery import shared_task
from django.contrib.auth import get_user_model
from django.core.mail import send_mail
from django.db import IntegrityError, transaction

from .models import EmailLog

User = get_user_model()


@shared_task(bind=True, autoretry_for=(ConnectionError, TimeoutError),
             retry_backoff=True, retry_jitter=True, max_retries=5,
             soft_time_limit=30, time_limit=60)
def send_welcome_email(self, user_id: int) -> str:
    user = User.objects.filter(id=user_id).first()
    if user is None:
        return "user-missing"
    try:
        with transaction.atomic():
            EmailLog.objects.create(user=user, kind="welcome")
    except IntegrityError:
        return "already-sent"
    send_mail("Welcome to Sanad Academy", "Welcome aboard!",
              None, [user.email])
    return "sent"


# accounts/services.py
from django.db import transaction
from .tasks import send_welcome_email


def register_user(email: str, password: str):
    with transaction.atomic():
        user = create_user_with_profile(email=email, password=password)
        transaction.on_commit(lambda: send_welcome_email.delay(user.id))
    return user


# accounts/tests.py (locmem backend): second run sends nothing new
#   self.assertEqual(send_welcome_email(user.id), "sent")
#   self.assertEqual(send_welcome_email(user.id), "already-sent")
#   self.assertEqual(len(mail.outbox), 1)`,
          explanation: {
            ar: "حارس قيد قاعدة البيانات يجعل التكرار آمنًا، و`on_commit` يربط الإطلاق بنجاح الحفظ، واختبار صندوق الصادر يثبت بريدًا واحدًا بعد تنفيذين.",
            en: "The database-constraint guard makes duplication safe, `on_commit` ties launching to save success, and the outbox test proves one email after two executions.",
          },
        },
      },
      {
        title: {
          ar: "نقطة إحصاءات غير متزامنة دون شيفرة حاجبة",
          en: "An async statistics endpoint with no blocking code",
        },
        prompt: {
          ar: "اكتب نقطة إحصاءات غير متزامنة تعيد عدد الدورات المنشورة وعدد المتعلمين وأحدث دورة، باستخدام `ORM` غير متزامن فقط، واشرح كيف تشغّلها تحت `ASGI` وما الشيفرة الحاجبة التي يجب أن تخلو منها ولماذا.",
          en: "Write an async statistics endpoint returning published-course count, learner count, and the latest course, using async ORM only, explaining how to run it under ASGI and what blocking code it must contain none of, and why.",
        },
        requirements: {
          ar: [
            "كل الاستعلامات غير متزامنة (`acount` و`afirst`) دون أي استدعاء متزامن.",
            "تشغيل موثق تحت خادم `ASGI` مثل `Uvicorn`.",
            "شرح أثر شيفرة حاجبة واحدة على كل الطلبات المتزامنة.",
          ],
          en: [
            "All queries async (`acount`, `afirst`) with no synchronous call anywhere.",
            "Documented running under an ASGI server such as Uvicorn.",
            "Explanation of one blocking call's effect on all concurrent requests.",
          ],
        },
        hint: {
          ar: "ابحث في شيفرتك عن أي استدعاء بلا `await` يلمس قاعدة البيانات أو الشبكة؛ فهو غالبًا الحاجب الخفي.",
          en: "Search your code for any call touching database or network without `await`; it is usually the hidden blocker.",
        },
        solution: {
          language: "python",
          code: `# courses/api.py - async stats: every DB touch is awaited
from django.contrib.auth import get_user_model
from ninja import Router

from .models import Course

User = get_user_model()
courses_router = Router(tags=["Courses"])


@courses_router.get("/stats", operation_id="courseStats")
async def course_stats(request):
    published = await Course.objects.filter(is_published=True).acount()
    learners = await User.objects.filter(is_active=True).acount()
    latest = await (Course.objects.filter(is_published=True)
                    .order_by("-created_at", "-id").afirst())
    return {
        "published_courses": published,
        "active_learners": learners,
        "latest_course": latest.title if latest else None,
    }

# Run: uvicorn config.asgi:application --workers 2
# Forbidden inside: Course.objects.count() (sync ORM), time.sleep(),
# synchronous HTTP clients, heavy CPU loops. Each blocks the single
# event loop, stalling EVERY concurrent request on this process -
# worse than plain sync views, which at least isolate per worker.
# Unavoidable sync code: wrap with sync_to_async and measure.`,
          explanation: {
            ar: "ثلاثة استعلامات غير متزامنة تنتظر دون حجز العملية، وتشغيل `ASGI` صريح، وقاعدة واضحة: حاجب واحد يجمّد الجميع.",
            en: "Three async queries waiting without occupying the process, explicit ASGI running, and a clear rule: one blocker freezes everyone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمل بطيء أو قابل للفشل أو غير مطلوب فورًا مكانه طابور مهام، والطلب يحفظ النية ويدفع ويعود فورًا.",
      "التسليم مرة على الأقل يعني تنفيذًا مكررًا مؤكدًا؛ كل مهمة عديمة الأثر عند التكرار بحارس حالة أو قيد فريد.",
      "أطلق المهام بعد الالتزام بـ`on_commit`، وصندوق الصادر لما لا يحتمل ضياع الدفع نفسه.",
      "البريد الاحترافي متعدد الأجزاء بقالب وبديل نصي عبر مهمة خلفية، وإعدادات المزوّد من البيئة حصرًا.",
      "`async` لانتظار شبكي داخل طلب حي تحت `ASGI`، والطابور لعمل يبقى ويُعاد ويُجدول؛ أداتان متكاملتان لا بديلتان.",
    ],
    takeawaysEn: [
      "Slow, failure-prone, or not-immediately-needed work belongs in a task queue; the request saves intent, enqueues, and returns at once.",
      "At-least-once delivery means duplicate execution is certain someday; every task is idempotent via a state guard or unique constraint.",
      "Launch tasks after commit with `on_commit`; the outbox pattern is for work that cannot tolerate losing the enqueue itself.",
      "Professional email is multipart with template and text alternative via a background task, provider settings from the environment only.",
      "Async is for network waiting inside a live request under ASGI; the queue is for work that persists, retries, and schedules—complementary tools, not substitutes.",
    ],
    glossary: [
      {
        term: "Task Queue",
        definition: {
          ar: "منظومة تنقل العمل البطيء من الطلب إلى عمال منفصلين عبر وسيط رسائل مع إعادة محاولة ومراقبة.",
          en: "A system moving slow work from requests to separate workers via a message broker, with retries and monitoring.",
        },
      },
      {
        term: "Idempotency",
        definition: {
          ar: "خاصية تنفيذ العملية مرات عدة بأثر التنفيذ الواحد نفسه، حارسها قيد فريد أو انتقال حالة مشروط.",
          en: "The property that running an operation many times has the same effect as once, guarded by a unique constraint or conditional state transition.",
        },
      },
      {
        term: "on_commit",
        definition: {
          ar: "تأجيل إطلاق مهمة إلى ما بعد التزام المعاملة فعليًا حتى لا تعمل على بيانات غير محفوظة أو متراجعة.",
          en: "Deferring task launch until after the transaction actually commits, so it never acts on unsaved or rolled-back data.",
        },
      },
      {
        term: "Transactional Outbox",
        definition: {
          ar: "كتابة سجل مهمة داخل معاملة العمل نفسه ومرحّل ينشره للطابور، ضمانًا ضد ضياع الدفع.",
          en: "Writing a task record inside the business transaction with a relay publishing it to the queue, guaranteeing against lost enqueues.",
        },
      },
      {
        term: "ASGI",
        definition: {
          ar: "واجهة خوادم غير متزامنة تشغّل عروض `async` وتخدم طلبات منتظرة كثيرة على عملية واحدة.",
          en: "The asynchronous server interface running async views and serving many waiting requests on one process.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `# complete-background-tasks-demo.py - queue + idempotency simulation
# (pure-Python simulation labelled as such: no Celery/Redis needed)
from collections import deque
from dataclasses import dataclass, field


@dataclass
class Broker:
    queue: deque = field(default_factory=deque)

    def enqueue(self, task_name: str, payload: dict) -> None:
        self.queue.append((task_name, payload))


SENT: set[tuple[int, str]] = set()   # stands in for EmailLog unique rows
OUTBOX: list[str] = []


def send_welcome_email(user_id: int) -> str:
    key = (user_id, "welcome")
    if key in SENT:                  # idempotency guard
        return "already-sent"
    SENT.add(key)
    OUTBOX.append(f"welcome -> user {user_id}")
    return "sent"


TASKS = {"send_welcome_email": send_welcome_email}
broker = Broker()


def register_user(user_id: int, commit: bool) -> str:
    # transaction.on_commit equivalent: enqueue only if commit succeeds
    if commit:
        broker.enqueue("send_welcome_email", {"user_id": user_id})
        return "registered, task enqueued after commit"
    return "rolled back, nothing enqueued"


def run_worker() -> None:
    while broker.queue:
        name, payload = broker.queue.popleft()
        print(name, payload, "->", TASKS[name](**payload))


print(register_user(10, commit=True))
print(register_user(11, commit=False))       # rolled-back registration
broker.enqueue("send_welcome_email", {"user_id": 10})  # duplicate delivery
run_worker()                                  # at-least-once in action
print("emails actually sent:", OUTBOX)

# Output:
# registered, task enqueued after commit
# rolled back, nothing enqueued
# send_welcome_email {'user_id': 10} -> sent
# send_welcome_email {'user_id': 10} -> already-sent
# emails actually sent: ['welcome -> user 10']`,
    quiz: [
      {
        questionAr:
          "تسجيل مستخدم يرسل بريد ترحيب داخل الطلب، وحين يبطؤ خادم البريد يفشل التسجيل ظاهريًا رغم إنشاء الحساب فيعيد المستخدم المحاولة ويصطدم ببريد مسجل. ما الإصلاح الهندسي؟",
        questionEn:
          "Registration sends welcome email inside the request; when the mail server slows, registration appears to fail despite the account existing, so users retry and collide with a registered email. What is the engineering fix?",
        optionsAr: [
          "حفظ الحساب وإطلاق مهمة بريد بعد الالتزام بـ`on_commit` والعودة فورًا، فلا يرتبط نجاح التسجيل بخادم البريد",
          "زيادة مهلة طلب التسجيل حتى ينتظر البريد مهما طال",
          "إلغاء بريد الترحيب نهائيًا من المنتج",
          "إرسال البريد قبل إنشاء الحساب حتى يفشل مبكرًا",
        ],
        optionsEn: [
          "Save the account, launch an email task after commit via `on_commit`, and return immediately, decoupling registration success from the mail server",
          "Raise the registration request timeout to wait for email however long it takes",
          "Remove welcome email from the product entirely",
          "Send the email before creating the account so it fails early",
        ],
        answer: 0,
        explanationAr:
          "البريد عمل بطيء قابل للفشل مكانه الطابور؛ إطالة المهلة تحجز العمال، والإلغاء يفقد قيمة، والإرسال قبل الإنشاء يرحب بمستخدم قد لا يوجد.",
        explanationEn:
          "Email is slow, failure-prone work belonging in a queue; longer timeouts occupy workers, removal loses value, and sending before creation welcomes a user who may never exist.",
      },
      {
        questionAr:
          "مهمة خصم مبلغ نُفذت ثم انهار العامل قبل الإقرار فأعيد تنفيذها وخصمت مرتين. ما الخاصية الغائبة وحارسها العملي؟",
        questionEn:
          "A charge task executed, then the worker crashed before acknowledgment, so it re-executed and charged twice. What property was missing, and what is its practical guard?",
        optionsAr: [
          "السرعة؛ عامل أسرع يقر قبل الانهيار",
          "التشفير؛ خصم مشفر لا يتكرر",
          "عدم الأثر عند التكرار (`Idempotency`)؛ حارسها قيد فريد أو انتقال حالة مشروط يتحقق قبل الأثر الخارجي فيجعل التنفيذ الثاني بلا أثر",
          "الجدولة؛ تنفيذ المهمة في وقت ثابت يمنع التكرار",
        ],
        optionsEn: [
          "Speed; a faster worker acknowledges before crashing",
          "Encryption; an encrypted charge cannot repeat",
          "Idempotency; its guard is a unique constraint or conditional state transition checked before the external effect, making the second execution effect-free",
          "Scheduling; running the task at a fixed time prevents duplication",
        ],
        answer: 2,
        explanationAr:
          "التسليم مرة على الأقل يجعل التكرار حتميًا مهما كانت السرعة أو الجدولة، والتشفير يحمي المحتوى لا عدد التنفيذات.",
        explanationEn:
          "At-least-once delivery makes duplication inevitable regardless of speed or scheduling, and encryption protects content, not execution count.",
      },
      {
        questionAr:
          "مهمة بريد تُدفع داخل معاملة إنشاء مستخدم فتصل العامل قبل الحفظ أحيانًا فلا تجد المستخدم، وأحيانًا تعمل رغم تراجع المعاملة. ما الحل المباشر؟",
        questionEn:
          "An email task enqueued inside the user-creation transaction sometimes reaches the worker before the save and finds no user, and sometimes runs despite rollback. What is the direct fix?",
        optionsAr: [
          "تأخير المهمة عشر ثوانٍ دائمًا أملًا أن يسبقها الحفظ",
          "إطلاقها عبر `transaction.on_commit` فلا تُدفع إلا بعد التزام فعلي ناجح",
          "إعادة محاولة المهمة حتى تجد المستخدم مهما طال",
          "حفظ المستخدم مرتين للتأكد من وجوده",
        ],
        optionsEn: [
          "Always delay the task ten seconds hoping the save precedes it",
          "Launch it via `transaction.on_commit` so it is enqueued only after an actually successful commit",
          "Retry the task until it finds the user however long that takes",
          "Save the user twice to be sure they exist",
        ],
        answer: 1,
        explanationAr:
          "التأخير الثابت سباق مقنّع يفشل تحت حمل مختلف، وإعادة المحاولة العمياء تعمل على تراجع نهائي، والحفظ المكرر لا يعالج التوقيت؛ الربط بالالتزام هو الحل الذري.",
        explanationEn:
          "A fixed delay is a disguised race failing under different load, blind retries act on final rollbacks, and double-saving does not fix timing; binding to commit is the atomic fix.",
      },
      {
        questionAr:
          "فريق استبدل طابور المهام بعروض `async` لبريد الشهادات بحجة الحداثة، فصار العمل يضيع عند كل إعادة نشر ولا إعادة محاولة عند فشل المزوّد. ما التشخيص؟",
        questionEn:
          "A team replaced its task queue with async views for certificate email in the name of modernity; work now vanishes on every redeploy with no retry on provider failure. What is the diagnosis?",
        optionsAr: [
          "خادم `ASGI` يحتاج عمالًا أكثر فقط",
          "المزوّد يجب تغييره لمزوّد لا يفشل أبدًا",
          "الشهادات يجب توليدها في متصفح المستخدم",
          "`async` لانتظار شبكي داخل طلب حي ولا يحفظ عملًا ولا يعيد محاولته؛ بريد الشهادات عمل يجب أن يبقى ويُعاد فمكانه طابور مهام",
        ],
        optionsEn: [
          "The ASGI server merely needs more workers",
          "The provider must be replaced with one that never fails",
          "Certificates should be generated in the user's browser",
          "Async is for network waiting inside a live request and persists and retries nothing; certificate email must persist and retry, so it belongs in a task queue",
        ],
        answer: 3,
        explanationAr:
          "زيادة العمال لا تمنح استمرارية ولا إعادة محاولة، ولا مزوّد لا يفشل، وتوليد الشهادة في المتصفح ينقل عملًا موثوقًا لبيئة لا تملكها.",
        explanationEn:
          "More workers grant neither persistence nor retries, no provider never fails, and generating certificates in the browser moves trusted work to an environment you do not control.",
      },
    ],
  },
];
