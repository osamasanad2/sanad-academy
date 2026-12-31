import type { CourseLesson } from "@/data/course-types";

export const pythonUnit3Part3: CourseLesson[] = [
  {
    slug: "python-web-apis-architecture",
    titleAr: "تصميم واجهات الـAPI الخلفية في Python (REST وOpenAPI وDjango)",
    titleEn: "Backend API architecture in Python (REST, OpenAPI, and Django)",
    summaryAr:
      "فهم كيف تُبنى خدمات الويب الاحترافية في Python تمهيدًا لمسارات Backend الحقيقية: عقد OpenAPI، التحقق من المدخلات عند الحدود، الفصل بين الطبقات (Views/Services/Models)، الحماية المدمجة في Django (ORM/CSRF/Password Hashing)، وإدارة متغيرات البيئة والأسرار.",
    summaryEn:
      "Understand how production Python web APIs are structured: OpenAPI contract-first design, boundary schema validation, layered architecture (Views / Services / Models), Django's built-in protections (ORM, CSRF, password hashing), and environment-based secrets.",
    duration: "45 دقيقة",
    source: "https://docs.djangoproject.com/en/stable/topics/security/",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام الوحدتين الأولى والثانية في Python (OOP، `typing`، والاستثناءات).",
      "فهم أساسيات HTTP (`GET`/`POST`/status codes/JSON) من مسار JavaScript.",
    ],
    prerequisitesEn: [
      "Completion of Python Units 1 and 2 (OOP, `typing`, exceptions).",
      "Basic HTTP familiarity (`GET`/`POST`, status codes, JSON).",
    ],
    objectivesAr: [
      "تصميم عقد OpenAPI واضح قبل كتابة الشيفرة لتوحيد الأنواع بين الخادم والواجهة.",
      "تطبيق معمارية الطبقات النظيفة (API Layer → Service Layer → Repository/ORM).",
      "توظيف وسائل الحماية المدمجة في الإطار (ORM parameterized queries، CSRF، password hashing).",
      "قراءة الإعدادات والأسرار من متغيرات البيئة (`os.environ`) وعدم وضعها أبدًا في Git.",
    ],
    objectivesEn: [
      "Adopt contract-first OpenAPI schemas shared cleanly with TypeScript frontends.",
      "Separate API transport, business-logic services, and ORM data access cleanly.",
      "Rely on framework security defaults (ORM parameterization, CSRF, password hashing).",
      "Load configuration and secrets exclusively from environment variables.",
    ],
    explanationAr: [
      "خدمة الويب الاحترافية طبقات منفصلة: عقد OpenAPI يصف الواجهة قبل تنفيذها، والتحقق من المدخلات عند الحدود، وفصل العروض عن الخدمات عن النماذج بحيث تُختبر قواعد العمل بلا خادم، وحماية الإطار المدمجة من CSRF وحقن SQL وتجزئة كلمات المرور بدل إعادة اختراعها.",
      "الأسرار والإعدادات من متغيرات البيئة لا من الشيفرة، والأخطاء بصيغة موحدة لا تسرّب داخليات، والترقيم وتحديد المعدل جزء من العقد لا إضافة لاحقة. هذا الدرس جسرك من Python اللغة إلى مسارات الخلفية الحقيقية كـDjango.",
    ],
    explanationEn: [
      "A professional web service is separated layers: an OpenAPI contract describing the interface before implementation, input validation at the boundaries, views separated from services from models so business rules test without a server, and the framework's built-in CSRF, SQL-injection, and password-hashing protection instead of reinventing it.",
      "Secrets and settings come from environment variables, not code; errors use a unified shape leaking no internals; and pagination and rate limiting are part of the contract, not later additions. This lesson is your bridge from Python the language to real backend tracks like Django.",
    ],
    sections: [
      {
        title: {
          ar: "معمارية الطبقات النظيفة في تطبيقات Python الخلفية",
          en: "Clean layered architecture for Python backends",
        },
        paragraphs: {
          ar: [
            "الخطأ الأكثر شيوعًا في المشاريع الناشئة هو وضع التحقق من الطلب، وقواعد العمل، واستعلامات قاعدة البيانات، وصياغة الرد داخل دالة `view` واحدة ضخمة. الحل الاحترافي هو تقسيم المسؤوليات إلى ثلاث طبقات: **طبقة الـAPI** (التحقق من المدخلات ورموز HTTP فقط)، **طبقة الخدمات (Services)** (منطق العمل الصافي القابل للاختبار السريع)، و**طبقة البيانات (Models/ORM)**.",
            "ومع اعتماد **OpenAPI** كعقد رسمي، يمكن توليد أنواع TypeScript للواجهة الأمامية تلقائيًا، ما يمنع أخطاء عدم تطابق أسماء الحقول بين فريقَي Backend وFrontend!",
          ],
          en: [
            "Putting HTTP parsing, business rules, SQL queries, and JSON formatting inside one giant view makes backends brittle and hard to test. Split responsibilities cleanly into **API handlers** (transport & validation), **Services** (pure business rules), and **Models/ORM** (persistence).",
            "Pairing that layout with a contract-first **OpenAPI** specification lets you auto-generate strict TypeScript client types so frontend and backend stay in sync automatically.",
          ],
        },
        table: {
          title: {
            ar: "وسائل الحماية المدمجة التي يجب الاعتماد عليها دائمًا",
            en: "Built-in security protections you must rely on",
          },
          headers: {
            ar: ["التهديد", "الحماية الصحيحة في Python / Django"],
            en: ["Threat", "Recommended protection"],
          },
          rows: [
            {
              cellsAr: [
                "SQL Injection",
                "استعلامات ORM أو معاملات `?`/`%s` (بلا f-strings!)",
              ],
              cellsEn: [
                "SQL injection",
                "ORM or parameterized queries (never f-strings)",
              ],
            },
            {
              cellsAr: [
                "كلمات المرور",
                "خوارزميات الإطار (`Argon2`/`PBKDF2`) — لا تشفير يدوي",
              ],
              cellsEn: [
                "Passwords",
                "Framework hashing (`Argon2`/`PBKDF2`), never custom crypto",
              ],
            },
            {
              cellsAr: [
                "تزوير الطلبات (CSRF)",
                "تفعيل CSRF protection مع `SameSite` cookies",
              ],
              cellsEn: [
                "CSRF",
                "Enable framework CSRF middleware + `SameSite` cookies",
              ],
            },
            {
              cellsAr: [
                "تسرّب الأسرار",
                "`os.environ` + `.env.example` بدون أسرار في Git",
              ],
              cellsEn: [
                "Secret leakage",
                "`os.environ` + `.env.example` only in Git",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تنفيذ شيفرة المستخدم داخل عملية Backend الرئيسية",
          en: "Executing user-submitted code inside the main backend process",
        },
        body: {
          ar: "استدعاء `exec()` أو `eval()` على مدخلات المستخدم يمنح المهاجم سيطرة كاملة على الخادم! يجب أن يُعزل أي تنفيذ تعليمي في المتصفح (sandbox) أو حاويات معزولة بلا صلاحيات شبكة/ملفات.",
          en: "Calling `exec()` or `eval()` on user input grants full remote code execution. Run educational code strictly in sandboxed browser frames or locked-down ephemeral containers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين معماري: استخلاص طبقة Service من دالة API",
          en: "Architecture exercise: extract a Service function",
        },
        prompt: {
          ar: "اكتب دالة `record_exam_result(student_id, module_id, correct, total)` تتحقق من `0 <= correct <= total` وتعيد `ExamResult` بوضوح مع `passed = (score >= 60)` دون أي اعتماد على HTTP.",
          en: "Write a framework-free `record_exam_result(student_id, module_id, correct, total)` validating `0 <= correct <= total` and returning an `ExamResult` with `passed = (score >= 60)`.",
        },
        hint: {
          ar: "استخدم `@dataclass(frozen=True)` وأطلق `ValueError` إذا كانت `total <= 0` أو `correct > total`.",
          en: "Use `@dataclass(frozen=True)` and raise `ValueError` for invalid totals or counts.",
        },
      },
    ],
    takeawaysAr: [
      "افصل منطق العمل (Services) عن طبقة الـHTTP وقاعدة البيانات لتسهيل الاختبار والصيانة.",
      "اجعل عقد OpenAPI مصدر الحقيقة الوحيد بين Backend وFrontend.",
      "استخدم وسائل الحماية القياسية في الإطار ولا تكتب تشفيرًا مخصصًا أو استعلامات SQL مركّبة نصيًا.",
    ],
    takeawaysEn: [
      "Separate pure service logic from HTTP handlers and persistence for effortless testing.",
      "Keep OpenAPI as the single source of truth shared between backend and frontend.",
      "Trust framework security primitives (ORM, CSRF, password hashing) instead of rolling custom crypto.",
    ],
    glossary: [
      {
        term: "Contract-First API",
        definition: {
          ar: "منهجية يُكتب فيها عقد الـAPI (مثل OpenAPI) قبل التنفيذ لضمان توافق الخادم والواجهة وتوليد الأنواع تلقائيًا.",
          en: "Designing and reviewing the API contract (e.g., OpenAPI) before coding handlers so clients and servers stay aligned.",
        },
      },
    ],
    code: `from dataclasses import dataclass
import os

PASS_THRESHOLD = 60


@dataclass(frozen=True, slots=True)
class ExamSubmission:
    student_id: str
    module_id: str
    score: int
    passed: bool


def grade_exam(*, student_id: str, module_id: str, correct: int, total: int) -> ExamSubmission:
    if total <= 0 or not (0 <= correct <= total):
        raise ValueError("Invalid exam score bounds.")
    score = round((correct / total) * 100)
    return ExamSubmission(
        student_id=student_id,
        module_id=module_id,
        score=score,
        passed=score >= PASS_THRESHOLD,
    )


def get_database_url() -> str:
    url = os.environ.get("DATABASE_URL")
    if not url:
        raise RuntimeError("Missing required DATABASE_URL environment variable.")
    return url


result = grade_exam(student_id="u-1", module_id="module-1", correct=9, total=12)
print(result)
assert result.passed is True`,
    quiz: [
      {
        questionAr:
          "ما الفائدة الأساسية من فصل طبقة الخدمات (`Services`) عن دوال `Views`؟",
        questionEn:
          "What is the main benefit of separating a Service layer from HTTP View handlers?",
        optionsAr: [
          "اختبار منطق العمل بسهولة دون الحاجة لطلب HTTP كامل وإعادة استخدامه من عدة نقاط",
          "إلغاء الحاجة إلى قاعدة بيانات",
          "منع استخدام `typing`",
          "حذف ملف `urls.py`",
        ],
        optionsEn: [
          "Testing and reusing business logic cleanly without spinning up HTTP transport",
          "Eliminating the database completely",
          "Disabling type hints",
          "Removing URL routing",
        ],
        answer: 0,
        explanationAr:
          "الدوال النقية في طبقة Services تُختبر بسرعة وتُستخدم من REST وCLI والمهام الخلفية معًا.",
        explanationEn:
          "Transport-free service functions are fast to unit-test and reusable across HTTP, CLI, and background jobs.",
      },
      {
        questionAr:
          "من أين يجب قراءة أسرار التطبيق مثل `SECRET_KEY` و`DATABASE_URL`؟",
        questionEn:
          "Where should secrets like `SECRET_KEY` and `DATABASE_URL` be loaded from?",
        optionsAr: [
          "ملف `README.md`",
          "متغيرات البيئة (`os.environ`) مع حفظ `.env.example` فقط في Git",
          "تعليقات الشيفرة",
          "واجهة المستخدم في `NEXT_PUBLIC_*`",
        ],
        optionsEn: [
          "`README.md`",
          "Environment variables (`os.environ`) with only `.env.example` committed to Git",
          "Inline code comments",
          "Frontend `NEXT_PUBLIC_*` variables",
        ],
        answer: 1,
        explanationAr:
          "إبقاء الأسرار خارج Git يمنع تسرّبها إلى تاريخ المستودع أو الواجهة الأمامية.",
        explanationEn:
          "Loading secrets from the environment prevents leaking credentials into Git history or client bundles.",
      },
      {
        questionAr:
          "لماذا يُمنع تمامًا استخدام `exec()` أو `eval()` على مدخلات المستخدم في Backend؟",
        questionEn:
          "Why must `exec()` / `eval()` never be run on user input inside the backend process?",
        optionsAr: [
          "لأنهما غير مدعومَين في Python 3",
          "لأنهما يبطئان HTML فقط",
          "لأنهما يمنحان المهاجم تنفيذ شيفرة عشوائية كاملة (RCE) على الخادم",
          "لأنهما يعطّلان `dataclass`",
        ],
        optionsEn: [
          "They were removed in Python 3",
          "They slow down HTML rendering",
          "They grant attackers full Remote Code Execution (RCE) inside your server",
          "They disable dataclasses",
        ],
        answer: 2,
        explanationAr:
          "تنفيذ مدخلات غير موثوقة يتيح قراءة الأسرار وحذف البيانات والسيطرة على الخادم.",
        explanationEn:
          "Arbitrary code execution lets attackers exfiltrate secrets, corrupt databases, or hijack the host.",
      },
      {
        questionAr: "ما دور ملف عقد **OpenAPI** في المشاريع متعددة الفرق؟",
        questionEn:
          "What role does an **OpenAPI** contract play across frontend and backend?",
        optionsAr: [
          "تنسيق CSS تلقائيًا",
          "ضغط الصور داخل `public/`",
          "استبدال PostgreSQL",
          "توثيق المسارات والأنواع كمصدر حقيقة واحد وتوليد أنواع TypeScript للواجهة",
        ],
        optionsEn: [
          "Styling CSS automatically",
          "Compressing images in `public/`",
          "Replacing PostgreSQL",
          "Serving as the single API schema source of truth for generating TypeScript client types",
        ],
        answer: 3,
        explanationAr:
          "عقد OpenAPI يمنع تخمين endpoints ويضمن توافق الواجهة مع الخادم قبل التنفيذ.",
        explanationEn:
          "OpenAPI prevents invented endpoints and keeps frontend types strictly aligned with backend payloads.",
      },
    ],
  },
  {
    slug: "python-capstone-project",
    titleAr:
      "المشروع الختامي لمسار Python: خدمة تصحيح اختبارات وتقارير آمنة بـSQLite",
    titleEn:
      "Python Capstone Project: Secure Quiz Grading & Progress Engine (SQLite + Typing)",
    summaryAr:
      "مشروع ختامي شامل يدمج الوحدات الثلاث لمسار Python 3.12+: `@dataclass(frozen=True, slots=True)` مع type hints حديثة، `sqlite3` باستعلامات معلَّمة آمنة (`?`) ضد SQL Injection، مولّد تقارير، فحوص أمنية (`secrets.token_urlsafe`)، واختبارات تحقق كاملة بـ`assert`.",
    summaryEn:
      "A production-style capstone uniting all three Python units: modern Python 3.12 type hints + `@dataclass(frozen=True, slots=True)`, parameterized `sqlite3` persistence (SQL-injection safe), `secrets.token_urlsafe` certificate codes, lazy reporting, and full `assert` tests.",
    duration: "120 دقيقة",
    source: "https://docs.python.org/3/library/sqlite3.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام الوحدات الثلاث لمسار Python: الأساسيات وهياكل البيانات، OOP والملفات والمولّدات، و`typing` و`pytest` و`asyncio` و`sqlite3` والأمن.",
    ],
    prerequisitesEn: [
      "Completion of all three Python units: foundations, OOP/stdlib/generators, and typing/pytest/asyncio/sqlite3/security.",
    ],
    objectivesAr: [
      "بناء طبقة تخزين `sqlite3` كاملة باستخدام `with` واستعلامات معلَّمة (`?`) حصريًا.",
      "تطبيق قاعدة الاجتياز `>= 60%` وحفظ أعلى درجة وعدد المحاولات بشكل ذري وواضح.",
      "توليد رموز شهادات غير قابلة للتخمين باستخدام `secrets.token_urlsafe(12)` (وليس `random`).",
      "إثبات صحة جميع الحالات (الرسوب، النجاح، إعادة الاختبار، ومنع حقن SQL) باختبارات `assert`.",
    ],
    objectivesEn: [
      "Implement a parameterized `sqlite3` repository wrapped in context managers.",
      "Enforce the `>= 60%` pass threshold while tracking best score and attempt counts safely.",
      "Issue unpredictable certificate verification codes with `secrets.token_urlsafe(12)`.",
      "Verify pass, fail, retake, and SQL-injection resistance using `assert` tests.",
    ],
    explanationAr: [
      "المشروع الختامي خدمة تصحيح اختبارات وتقارير آمنة تجمع المسار كله: كائنات قيمة مجمدة بتلميحات حديثة، وSQLite باستعلامات معلّمة ضد الحقن، ومولد تقارير كسول، ورموز آمنة بـ`secrets`، واختبارات تحقق بـ`assert` على سلوك معلن.",
      "معايير القبول هي الحكم: إدخال درجات والتحقق منها، ورفض المدخلات التالفة برسائل واضحة، وتقرير صحيح على بيانات معروفة، ولا سرّ واحد داخل الشيفرة. اجتيازها يعني أنك لا تعرف Python فقط، بل تبني بها خدمة صغيرة آمنة قابلة للنشر.",
    ],
    explanationEn: [
      "The capstone is a secure exam-grading and reporting service combining the whole track: frozen value objects with modern hints, SQLite with parameterized anti-injection queries, a lazy report generator, secure tokens via `secrets`, and `assert` verification tests on declared behavior.",
      "Acceptance criteria are the judge: enter and validate grades, reject malformed input with clear messages, produce a correct report on known data, and keep zero secrets in code. Passing means you do not merely know Python — you build a small, secure, publishable service with it.",
    ],
    sections: [
      {
        title: {
          ar: "كيف يجمع المشروع الختامي كل مفاهيم مسار Python 3.12+؟",
          en: "How the capstone unifies the entire Python 3.12+ track",
        },
        paragraphs: {
          ar: [
            "يربط هذا المشروع الختامي كل ما تعلّمته بمحرك حقيقي يشبه تمامًا القلب الخلفي لمنصّتنا التعليمية: يحفظ نتائج اختبارات الوحدات داخل **SQLite** (في الذاكرة `:memory:` للتجربة الفورية أو ملف في الإنتاج)، يصحّح ويحسب النتيجة في الخادم بنسبة نجاح **60%**، ويصدر رمز تحقّق آمن للشهادة باستخدام **`secrets`**.",
            'جرّب تمرير اسم طالب يحتوي على حمولة حقن SQL مثل `"Ali\'); DROP TABLE attempts;--"`: لأن الاستعلام يستخدم **معاملات `?`**، سيعامله `sqlite3` كنص عادي تمامًا دون أي ضرر!',
          ],
          en: [
            "This capstone mirrors the core engine of a real learning platform backend: storing exam attempts in parameterized **SQLite**, grading strictly server-side with the **60% pass threshold**, and issuing cryptographic certificate codes via **`secrets`**.",
            'Pass a hostile SQL-injection probe like `"Ali\'); DROP TABLE attempts;--"` as a student name—parameterized `?` placeholders guarantee it is stored harmlessly as literal text.',
          ],
        },
        table: {
          title: {
            ar: "خريطة تغطية الوحدات الثلاث في المشروع الختامي",
            en: "Capstone coverage across all three Python units",
          },
          headers: {
            ar: ["الوحدة", "المفهوم المطبّق"],
            en: ["Unit", "Applied concept"],
          },
          rows: [
            {
              cellsAr: [
                "الوحدة 1: الأساسيات",
                "الدوال، الشروط، القواميس، و`assert`",
              ],
              cellsEn: [
                "Unit 1: Foundations",
                "Functions, conditionals, dicts, `assert`",
              ],
            },
            {
              cellsAr: [
                "الوحدة 2: OOP والمكتبة القياسية",
                "`@dataclass(frozen=True, slots=True)` و`with`",
              ],
              cellsEn: [
                "Unit 2: OOP & stdlib",
                "`@dataclass(frozen=True, slots=True)` & `with`",
              ],
            },
            {
              cellsAr: [
                "الوحدة 3: المتقدم والأمن",
                "`typing` الحديث، `sqlite3` معلَّمة، و`secrets`",
              ],
              cellsEn: [
                "Unit 3: Advanced & security",
                "Modern typing, parameterized `sqlite3`, `secrets`",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "استخدام `random` لتوليد رموز الشهادات أو روابط إعادة التعيين",
          en: "Using `random` to generate certificate codes or reset tokens",
        },
        body: {
          ar: "وحدة `random` ليست آمنة تشفيريًا ويمكن التنبّؤ بمخرجاتها! استخدم دائمًا وحدة **`secrets`** القياسية للرموز الأمنية والمعرّفات العامة.",
          en: "Python's `random` module is predictable and NOT cryptographically secure. Always use **`secrets`** for tokens and verification codes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: كتابة اختبارات `pytest` باستخدام Fixture لقاعدة بيانات مؤقّتة",
          en: "Extension: wrap the repository in `pytest` fixtures",
        },
        prompt: {
          ar: 'انقل فحوص `assert` في نهاية البرنامج إلى ملف `test_engine.py` مع `@pytest.fixture` تنشئ اتصال `sqlite3.connect(":memory:")` مستقلًا لكل اختبار.',
          en: "Move the trailing `assert` checks into `test_engine.py` with a `@pytest.fixture` yielding a fresh `:memory:` connection per test.",
        },
        hint: {
          ar: "استخدم `yield conn` داخل الـfixture وأغلق الاتصال بعد `yield` باستخدام `conn.close()`.",
          en: "Yield the connection from the fixture and call `conn.close()` during teardown.",
        },
      },
    ],
    takeawaysAr: [
      "أكملت الآن مسار **Python 3.12+** كاملًا (**21 درسًا و84 سؤال اختبار مشروح**).",
      "الجمع بين `sqlite3` المعلَّمة و`secrets` و`dataclass` و`typing` يبني خدمات خلفية نظيفة وآمنة.",
      "أنت جاهز تمامًا للانتقال إلى Angular أو Java أو بناء `apps/api` باستخدام Django!",
    ],
    takeawaysEn: [
      "You have completed the full **Python 3.12+** track (**21 lessons, 84 explained questions**).",
      "Combining parameterized `sqlite3`, `secrets`, `dataclass`, and modern typing yields crisp, secure backends.",
      "You are ready to move on to Angular, Java, or building production Django APIs!",
    ],
    glossary: [
      {
        term: "Parameterized Query",
        definition: {
          ar: "استعلام SQL يفصل بنية الأمر عن بيانات المستخدم عبر عناصر نائبة مثل `?` لمنع هجمات SQL Injection تمامًا.",
          en: "An SQL query separating command structure from user values via placeholders like `?` to eliminate SQL injection.",
        },
      },
    ],
    code: `from dataclasses import dataclass
import secrets
import sqlite3

PASS_THRESHOLD = 60


@dataclass(frozen=True, slots=True)
class AttemptSummary:
    student: str
    module_id: str
    score: int
    passed: bool
    cert_code: str | None


class ProgressEngine:
    def __init__(self, db_path: str = ":memory:") -> None:
        self.conn = sqlite3.connect(db_path)
        self.conn.row_factory = sqlite3.Row
        with self.conn:
            self.conn.execute(
                """
                CREATE TABLE IF NOT EXISTS attempts (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    student TEXT NOT NULL,
                    module_id TEXT NOT NULL,
                    score INTEGER NOT NULL,
                    passed INTEGER NOT NULL,
                    cert_code TEXT
                )
                """
            )

    def submit_attempt(
        self, *, student: str, module_id: str, correct: int, total: int
    ) -> AttemptSummary:
        if total <= 0 or not (0 <= correct <= total):
            raise ValueError("Invalid score bounds.")
        score = round((correct / total) * 100)
        passed = score >= PASS_THRESHOLD
        cert_code = secrets.token_urlsafe(9) if passed else None

        # استعلام معلَّم بالكامل (?) — آمن ضد SQL Injection
        with self.conn:
            self.conn.execute(
                """
                INSERT INTO attempts (student, module_id, score, passed, cert_code)
                VALUES (?, ?, ?, ?, ?)
                """,
                (student, module_id, score, int(passed), cert_code),
            )
        return AttemptSummary(student, module_id, score, passed, cert_code)

    def best_score(self, student: str, module_id: str) -> int:
        row = self.conn.execute(
            "SELECT MAX(score) AS best FROM attempts WHERE student = ? AND module_id = ?",
            (student, module_id),
        ).fetchone()
        return int(row["best"]) if row and row["best"] is not None else 0

    def close(self) -> None:
        self.conn.close()


engine = ProgressEngine()
try:
    hostile_name = "Ali'); DROP TABLE attempts;--"
    fail = engine.submit_attempt(student=hostile_name, module_id="module-1", correct=5, total=10)
    win = engine.submit_attempt(student=hostile_name, module_id="module-1", correct=9, total=10)
    assert fail.passed is False and fail.cert_code is None
    assert win.passed is True and win.cert_code is not None
    assert engine.best_score(hostile_name, "module-1") == 90
    print("Passed safely:", win)
    print("All capstone assertions passed!")
finally:
    engine.close()`,
    quiz: [
      {
        questionAr:
          "لماذا لم تنجح حمولة `Ali'); DROP TABLE attempts;--` في حذف الجدول؟",
        questionEn:
          "Why did `Ali'); DROP TABLE attempts;--` fail to drop the table?",
        optionsAr: [
          "لأن SQLite لا تدعم `DROP TABLE`",
          "لأن الاستعلام استخدم معاملات `?` تفصل البيانات عن بنية أمر SQL",
          "لأن `@dataclass` شفّرت الاسم",
          "لأن `secrets` أزالت الفواصل",
        ],
        optionsEn: [
          "SQLite does not support `DROP TABLE`",
          "Parameterized `?` placeholders separate user data from SQL command syntax",
          "`@dataclass` encrypted the string",
          "`secrets` stripped punctuation automatically",
        ],
        answer: 1,
        explanationAr:
          "المعاملات المعلَّمة تجعل SQLite تعامل أي مدخل كنص خام لا كشيفرة SQL قابلة للتنفيذ.",
        explanationEn:
          "Parameterized queries force SQLite to bind the value strictly as data, never executable SQL.",
      },
      {
        questionAr: "أي وحدة قياسية يجب استخدامها لتوليد رمز تحقّق الشهادة؟",
        questionEn:
          "Which standard-library module should generate certificate verification codes?",
        optionsAr: ["`random`", "`math`", "`secrets`", "`statistics`"],
        optionsEn: ["`random`", "`math`", "`secrets`", "`statistics`"],
        answer: 2,
        explanationAr:
          "تولّد `secrets` رموزًا عشوائية آمنة تشفيريًا لا يمكن التنبّؤ بها.",
        explanationEn:
          "`secrets` produces cryptographically strong, unpredictable tokens.",
      },
      {
        questionAr:
          "ما الغرض من وضع `with self.conn:` حول استعلام `INSERT` في `sqlite3`؟",
        questionEn:
          "What does `with self.conn:` handle around an `INSERT` in `sqlite3`?",
        optionsAr: [
          "ينفّذ `commit()` تلقائيًا عند النجاح و`rollback()` عند حدوث استثناء",
          "يحذف الجدول تلقائيًا",
          "يُغلق الاتصال فورًا بعد كل سطر",
          "يحوّل النتيجة إلى JSON",
        ],
        optionsEn: [
          "Automatically commits on success and rolls back on exception",
          "Drops the table afterward",
          "Closes the connection immediately",
          "Serializes results to JSON",
        ],
        answer: 0,
        explanationAr:
          "يضمن `with self.conn:` سلامة المعاملة (transaction atomicity) دون ترك تغييرات نصف مكتملة.",
        explanationEn:
          "The connection context manager guarantees atomic commit/rollback semantics for transactions.",
      },
      {
        questionAr:
          "ماذا تعيد `best_score()` إذا لم يسجّل الطالب أي محاولة بعد؟",
        questionEn:
          "What does `best_score()` return when a student has no recorded attempts?",
        optionsAr: ["`None`", "`-1`", "يطلق `ValueError`", "`0`"],
        optionsEn: ["`None`", "`-1`", "Raises `ValueError`", "`0`"],
        answer: 3,
        explanationAr:
          'فحص `row["best"] is not None` يحوّل `NULL` القادمة من `MAX(score)` بأمان إلى `0`. أما None فهي قيمة MAX الخام قبل تحويلها الآمن إلى صفر.',
        explanationEn:
          'Checking `row["best"] is not None` safely converts SQL `NULL` from `MAX()` into `0`. None is the raw MAX value before its safe conversion to zero.',
      },
    ],
  },
];
