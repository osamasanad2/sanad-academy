import type { CourseLesson } from "@/data/course-types";

export const pythonUnit3Part2: CourseLesson[] = [
  {
    slug: "python-sqlite-and-security",
    titleAr:
      "SQLite3 والأمان في Python: الاستعلامات المُعامَلة، `secrets`، التجزئة، وفك التسلسل الآمن",
    titleEn:
      "SQLite3 and security in Python: parameterized queries, secrets, hashing, and safe deserialization",
    summaryAr:
      "تنفيذ عمليات CRUD باستخدام `sqlite3` ومديري السياق (`closing` و`with conn:`)، ومنع حقن SQL عبر الاستعلامات المُعامَلة (`?` و`:name`)، وتوليد الرموز الآمنة باستخدام `secrets` بدل `random`، ومبادئ تجزئة كلمات المرور (Argon2/PBKDF2/bcrypt عبر أطر ومكتبات موثوقة بدل MD5/SHA-256 الخام)، وتجنّب فك التسلسل غير الآمن (`pickle`/`yaml.load`/`eval`/`exec`)، وتشغيل الأوامر الخارجية بأمان عبر `subprocess.run([...], shell=False)`.",
    summaryEn:
      "Implementing `sqlite3` CRUD with context managers (`closing` and `with conn:`), preventing SQL injection with parameterized queries (`?` and `:name`), generating cryptographic tokens with `secrets` instead of `random`, password hashing fundamentals (Argon2/PBKDF2/bcrypt via vetted libraries rather than raw MD5/SHA-256), avoiding unsafe deserialization (`pickle`/`yaml.load`/`eval`/`exec`), and running external commands safely with `subprocess.run([...], shell=False)`.",
    duration: "100 دقيقة",
    source: "https://docs.python.org/3/library/sqlite3.html",
    prerequisitesAr: [
      "إتقان الدوال، مديري السياق (`with`)، ومعالجة الاستثناءات في Python 3.12+.",
      "معرفة أولية بمفاهيم SQL الأساسية (`CREATE TABLE`، `INSERT`، `SELECT`، `UPDATE`، `DELETE`).",
    ],
    prerequisitesEn: [
      "Comfort with Python 3.12+ functions, context managers (`with`), and exception handling.",
      "Basic familiarity with SQL concepts (`CREATE TABLE`, `INSERT`, `SELECT`, `UPDATE`, `DELETE`).",
    ],
    objectivesAr: [
      "تنفيذ عمليات CRUD كاملة في `sqlite3` باستخدام `contextlib.closing` و`with conn:` و`sqlite3.Row` لضمان سلامة المعاملات وإغلاق الاتصال.",
      "منع هجمات حقن SQL باستخدام الاستعلامات المُعامَلة (`?` و`:name`) مع تطبيق قائمة السماح عند التعامل مع أسماء الجداول أو الأعمدة.",
      "توليد الرموز السرّية ومقارنتها بأمان باستخدام `secrets` و`hmac.compare_digest`، وتفسير سبب استخدام خوارزميات تجزئة مخصّصة لكلمات المرور مثل Argon2 وbcrypt وPBKDF2.",
      "التمييز بين بدائل فك التسلسل وتنفيذ الأوامر الآمنة وغير الآمنة، وتطبيق `json.loads` و`yaml.safe_load` و`subprocess.run([...], shell=False)`.",
    ],
    objectivesEn: [
      "Implement full `sqlite3` CRUD operations using `contextlib.closing`, `with conn:`, and `sqlite3.Row` to manage transactions and close connections cleanly.",
      "Prevent SQL injection with parameterized queries (`?` and `:name`) and allowlist validation for dynamic table or column identifiers.",
      "Generate and compare security tokens safely using `secrets` and `hmac.compare_digest`, and explain why passwords require dedicated KDFs like Argon2, bcrypt, or PBKDF2.",
      "Distinguish unsafe deserialization and execution APIs from safe alternatives, applying `json.loads`, `yaml.safe_load`, and `subprocess.run([...], shell=False)`.",
    ],
    explanationAr: [
      "قاعدة SQLite المدمجة تكفي تطبيقات كاملة: عمليات CRUD بمديري سياق للإغلاق والمعاملات، واستعلامات معلّمة بـ`?` و`:name` تمنع حقن SQL منعًا بنيويًا لا بترشيح نصي هش. أي دمج لمدخل مستخدم داخل نص الاستعلام ثغرة مهما بدا بريئًا.",
      "الأمان عادات: رموز بـ`secrets` لا `random`، وتجزئة كلمات مرور بخوارزميات مخصصة عبر مكتبات موثوقة لا MD5 أو SHA-256 الخام، ورفض فك تسلسل بيانات غير موثوقة. هذه الحدود هي ما يفرّق مشروعًا تعليميًا عن خدمة تُنشر للناس.",
    ],
    explanationEn: [
      "Embedded SQLite suffices for whole applications: CRUD with context managers for closing and transactions, and parameterized queries with `?` and `:name` preventing SQL injection structurally, not by fragile text filtering. Any interpolation of user input into query text is a vulnerability however innocent it looks.",
      "Security is habits: tokens from `secrets`, not `random`; password hashing with dedicated algorithms via trusted libraries, not raw MD5 or SHA-256; and refusing to deserialize untrusted data. These boundaries separate a learning project from a service published to people.",
    ],
    sections: [
      {
        title: {
          ar: "عمليات CRUD في `sqlite3` باستخدام مديري السياق",
          en: "`sqlite3` CRUD operations with context managers",
        },
        paragraphs: {
          ar: [
            "تتضمّن المكتبة القياسية في Python وحدة `sqlite3` التي توفّر قاعدة بيانات علائقية مدمجة لا تحتاج إلى خادم منفصل، وهي مثالية للأدوات المحلية، والاختبارات، والتطبيقات الصغيرة. وفق التوثيق الرسمي لـPython 3.12+، يرتبط كل اتصال بكائن `Connection` ينفّذ الاستعلامات ضمن معاملات (`transactions`).",
            "من أهم التفاصيل التي يغفل عنها المبتدئون أن استخدام `with conn:` يدير **المعاملة فقط**: يُنفّذ `commit()` تلقائيًا عند نجاح الكتلة، و`rollback()` عند رفع استثناء، لكنه **لا يُغلق الاتصال**. لإغلاق الاتصال تلقائيًا أيضًا دون تسريب موارد، ندمجه مع `contextlib.closing(sqlite3.connect(...))`، ونضبط `conn.row_factory = sqlite3.Row` لقراءة الأعمدة بالاسم بدل الفهارس الرقمية.",
          ],
          en: [
            "Python's standard library ships with `sqlite3`, an embedded relational database that requires no separate server—ideal for local tools, tests, and small services. Per the official Python 3.12+ documentation, each `Connection` object executes statements inside database transactions.",
            "A crucial detail that surprises many beginners is that `with conn:` manages the **transaction only**: it calls `commit()` on normal exit and `rollback()` if an exception is raised, but it does **not** close the connection. To guarantee the connection is closed as well, wrap it in `contextlib.closing(sqlite3.connect(...))`, and set `conn.row_factory = sqlite3.Row` so rows can be accessed cleanly by column name.",
          ],
        },
        code: {
          language: "python",
          snippet: `import sqlite3
from contextlib import closing


def demo_crud(db_path: str = ":memory:") -> list[dict[str, object]]:
    with closing(sqlite3.connect(db_path)) as conn:
        conn.row_factory = sqlite3.Row
        with conn:
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS notes (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    done INTEGER NOT NULL DEFAULT 0
                )
                """
            )
            cursor = conn.execute(
                "INSERT INTO notes (title, done) VALUES (?, ?)",
                ("Review OWASP checklist", 0),
            )
            note_id = cursor.lastrowid
            conn.execute(
                "UPDATE notes SET done = ? WHERE id = ?",
                (1, note_id),
            )

        rows = conn.execute("SELECT id, title, done FROM notes").fetchall()
        results = [dict(row) for row in rows]

        with conn:
            conn.execute("DELETE FROM notes WHERE id = ?", (note_id,))

        return results`,
          explanation: {
            ar: "تُغلق `closing(...)` الاتصال عند الخروج حتى لو حدث خطأ، بينما تضمن كتل `with conn:` تنفيذ `commit` أو `rollback` تلقائيًا. الخاصية `cursor.lastrowid` تُرجع معرّف الصف المُدرج حديثًا.",
            en: "`closing(...)` guarantees the database connection is closed even on errors, while `with conn:` handles automatic `commit` or `rollback`. `cursor.lastrowid` returns the ID of the newly inserted row.",
          },
          expectedOutput: `[{"id": 1, "title": "Review OWASP checklist", "done": 1}]`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "تنفيذ إدخالات متعددة بكفاءة",
            en: "Efficient bulk inserts with `executemany`",
          },
          body: {
            ar: "عند إدراج عشرات أو آلاف الصفوف، استخدم `conn.executemany(sql, rows)` داخل معاملة `with conn:` واحدة لتجنّب إعادة تحليل الاستعلام وكتابة القرص مع كل صف على حدة.",
            en: "When inserting many rows, use `conn.executemany(sql, rows)` inside a single `with conn:` transaction to avoid reparsing and committing on every row.",
          },
        },
      },
      {
        title: {
          ar: "الاستعلامات المُعامَلة (`?`) مقابل كارثة حقن SQL",
          en: "Parameterized queries (`?`) vs. the SQL injection disaster",
        },
        paragraphs: {
          ar: [
            "يحدث **حقن SQL (`SQL Injection`)** عندما تُدمَج مدخلات المستخدم مباشرة في نص الاستعلام باستخدام `f-strings` أو `+` أو `.format()`. يستطيع المهاجم حينها إدخال محارف SQL خاصة مثل `'` و`OR 1=1` أو `--` لتغيير بنية الاستعلام وقراءة بيانات حسّاسة أو تعديلها أو حذفها. يُعدّ حقن SQL من أخطر الثغرات وأكثرها تكرارًا وفق إرشادات **OWASP SQL Injection Prevention**.",
            "الحل الأساسي هو **الاستعلامات المُعامَلة (`Parameterized Queries`)**: نضع علامات موضعية `?` (أو معاملات مُسمّاة `:username`) في نص الاستعلام، ونمرّر القيم منفصلة كـ`tuple` أو `dict`. عندئذٍ يفصل محرّك قاعدة البيانات بين بنية الأمر وبيانات المستخدم فلا تُفسَّر القيمة كشيفرة SQL أبدًا. وتذكّر أن المعاملات تخصّ **القيم فقط**؛ أما أسماء الجداول أو الأعمدة الديناميكية (مثل عمود الفرز) فيجب التحقّق منها عبر قائمة سماح (`allowlist`) صارمة.",
          ],
          en: [
            "**SQL injection** happens when untrusted input is interpolated directly into a SQL string with f-strings, `+`, or `.format()`. An attacker can supply characters such as `'`, `OR 1=1`, or `--` to rewrite the query's logic and read, alter, or wipe arbitrary rows. OWASP lists parameterized queries as the primary defense against SQL injection.",
            "With **parameterized queries**, you write placeholders such as `?` (qmark style) or `:username` (named style) and pass values separately as a `tuple` or `dict`. The database engine treats the parameters strictly as data, never as executable SQL syntax. Remember that placeholders bind **values only**; dynamic identifiers such as table names or `ORDER BY` columns must be validated against an explicit allowlist.",
          ],
        },
        code: {
          language: "python",
          snippet: `import sqlite3
from contextlib import closing

ALLOWED_SORT_COLUMNS = {"username", "role"}


def find_user_insecure(conn: sqlite3.Connection, username: str) -> list[sqlite3.Row]:
    # VULNERABLE: never interpolate untrusted input into SQL!
    query = f"SELECT id, username, role FROM users WHERE username = '{username}'"
    return conn.execute(query).fetchall()


def find_user_safe(conn: sqlite3.Connection, username: str) -> list[sqlite3.Row]:
    # SAFE: placeholder binds username strictly as a value
    return conn.execute(
        "SELECT id, username, role FROM users WHERE username = ?",
        (username,),
    ).fetchall()


def list_users_sorted(conn: sqlite3.Connection, sort_by: str) -> list[sqlite3.Row]:
    if sort_by not in ALLOWED_SORT_COLUMNS:
        raise ValueError(f"Unsupported sort column: {sort_by!r}")
    # Safe only because sort_by came from an explicit allowlist
    return conn.execute(
        f"SELECT id, username, role FROM users ORDER BY {sort_by}"
    ).fetchall()


with closing(sqlite3.connect(":memory:")) as conn:
    conn.row_factory = sqlite3.Row
    with conn:
        conn.execute("CREATE TABLE users (id INTEGER, username TEXT, role TEXT)")
        conn.executemany(
            "INSERT INTO users VALUES (?, ?, ?)",
            [(1, "admin", "owner"), (2, "sara", "student")],
        )

    payload = "' OR '1'='1"
    print("Insecure rows:", len(find_user_insecure(conn, payload)))
    print("Safe rows:", len(find_user_safe(conn, payload)))`,
          explanation: {
            ar: "الحمولة `' OR '1'='1` تُحوّل الاستعلام غير الآمن إلى شرط صحيح دائمًا فيُعيد جميع المستخدمين، بينما يبحث الاستعلام المُعامَل عن مستخدم يحمل ذلك النص الحرفي بالضبط فيُعيد 0 صفوف.لاحظ أيضًا أن `sort_by` مُحقّقة بقائمة سماح قبل إدراجها.",
            en: "The payload `' OR '1'='1` turns the vulnerable query into a tautology that leaks every row, while the parameterized query searches literally for that string and returns 0 rows. Dynamic column sorting uses an explicit allowlist.",
          },
          expectedOutput: `Insecure rows: 2
Safe rows: 0`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تستخدم الفاصلة المفقودة في `tuple` ذي العنصر الواحد",
            en: "Remember the trailing comma for single-element tuples",
          },
          body: {
            ar: 'في `sqlite3`، تمرير `(username)` يُمرّر سلسلة نصية عادية لا `tuple` وقد يرفع `ProgrammingError` لأن كل حرف يُعامل كمعامل منفصل. الصحيح دائمًا هو `(username,)` أو استخدام معامل مُسمّى `{"username": username}`.',
            en: 'Passing `(username)` instead of `(username,)` passes a bare string, not a tuple, causing `ProgrammingError` because SQLite expects one parameter per character. Always write `(username,)` or use named parameters `{"username": username}`.',
          },
        },
      },
      {
        title: {
          ar: "توليد الرموز الآمنة بوحدة `secrets` (لا تستخدم `random`!)",
          en: "Generating secure tokens with `secrets` (never `random`!)",
        },
        paragraphs: {
          ar: [
            "صُمّمت وحدة `random` في Python لأغراض النمذجة والمحاكاة والألعاب، وهي تعتمد على مولّد **Mersenne Twister** القابل للتنبؤ إذا رُصدت مخرجات كافية منه. لذلك يُحظَر استخدامها نهائيًا لتوليد رموز إعادة تعيين كلمة المرور، أو مفاتيح الجلسات، أو روابط التحقق.",
            "أضافت Python وحدة `secrets` المخصّصة للأمان، وهي تعتمد على مولّد أرقام عشوائية آمن تشفيريًا من نظام التشغيل (`CSPRNG`). كما توفّر `secrets.compare_digest()` (المُعاد تصديرها من `hmac`) لمقارنة الرموز بزمن ثابت (`constant-time`) مما يمنع **هجمات التوقيت (`timing attacks`)** التي قد تكشف الرمز حرفًا بعد حرف.",
          ],
          en: [
            "Python's `random` module is built for modeling and simulation. Its Mersenne Twister generator is completely predictable once enough outputs are observed, so you must **never** use `random` for password reset links, session IDs, API keys, or OTP codes.",
            "The standard `secrets` module uses the operating system's cryptographically strong pseudo-random number generator (`CSPRNG`). It also exposes `secrets.compare_digest()` (from `hmac`) for constant-time comparison, preventing **timing attacks** where subtle latency differences leak secret prefixes.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة `random` و`secrets`",
            en: "`random` vs. `secrets`",
          },
          headers: {
            ar: ["المعيار", "وحدة `random`", "وحدة `secrets`"],
            en: ["Criterion", "`random` module", "`secrets` module"],
          },
          rows: [
            {
              cellsAr: [
                "الغرض",
                "المحاكاة والألعاب والتجارب",
                "الرموز السرّية والمفاتيح والروابط الأمنية",
              ],
              cellsEn: [
                "Purpose",
                "Simulation, games, sampling",
                "Tokens, API keys, password resets",
              ],
            },
            {
              cellsAr: [
                "قابلية التنبؤ",
                "قابلة للتنبؤ (Mersenne Twister)",
                "آمنة تشفيريًا (OS CSPRNG)",
              ],
              cellsEn: [
                "Predictability",
                "Predictable (Mersenne Twister)",
                "Cryptographically strong (OS CSPRNG)",
              ],
            },
            {
              cellsAr: [
                "أمثلة دوال",
                "`randint`, `choice`, `shuffle`",
                "`token_urlsafe(32)`, `token_hex(32)`, `compare_digest`",
              ],
              cellsEn: [
                "Typical APIs",
                "`randint`, `choice`, `shuffle`",
                "`token_urlsafe(32)`, `token_hex(32)`, `compare_digest`",
              ],
            },
          ],
        },
        code: {
          language: "python",
          snippet: `import secrets

# 32 random bytes -> ~43 URL-safe Base64 characters (256 bits of entropy)
reset_token = secrets.token_urlsafe(32)
api_key = secrets.token_hex(32)

# Constant-time comparison prevents timing side-channel leaks
user_submitted = reset_token
is_valid = secrets.compare_digest(reset_token, user_submitted)

print("Token length:", len(reset_token))
print("API key length:", len(api_key))
print("Valid:", is_valid)`,
          expectedOutput: "Token length: 43\nAPI key length: 64\nValid: True\n(قيم الرموز نفسها عشوائية وتختلف كل تشغيل)",
          explanation: {
            ar: "الوسيط `32` يعني 32 بايت عشوائيًا (256 بت من الإنتروبيا)، وهو الحد الموصى به في التوثيق الرسمي لـ`secrets`. الدالة `compare_digest` تتجنّب الخروج المبكر عند أول حرف مختلف.",
            en: "Passing `32` requests 32 random bytes (256 bits of entropy), matching the official `secrets` recommendation. `compare_digest` avoids short-circuiting on the first mismatched character.",
          },
        },
      },
      {
        title: {
          ar: "تجزئة كلمات المرور: لماذا نرفض MD5 وSHA-256 الخام؟",
          en: "Password hashing: why raw MD5 and SHA-256 fail",
        },
        paragraphs: {
          ar: [
            "خوارزميات التجزئة العامة مثل `MD5` و`SHA-1` و`SHA-256` صُمّمت لتكون **سريعة جدًا** عند فحص سلامة الملفات. لكن هذه السرعة تُعدّ كارثة عند تخزين كلمات المرور، لأن بطاقة رسوميات واحدة تستطيع تجربة مليارات التخمينات في الثانية الواحدة. إضافةً إلى ذلك، تجزئة كلمة المرور بدون **ملح عشوائي فريد (`salt`)** تجعل المستخدمين ذوي الكلمة نفسها يملكون التجزئة نفسها وتُعرّضهم لجداول القوس قزح (`rainbow tables`).",
            "وفق توصيات **OWASP Password Storage Cheat Sheet**، يجب تخزين كلمات المرور عبر خوارزميات بطيئة أو مكثّفة للذاكرة (`Password KDFs`) مثل **Argon2id** أو **bcrypt** أو **PBKDF2-HMAC-SHA256**، ومن الأفضل دائمًا الاعتماد على **مدير كلمات المرور الخاص بإطار العمل** (مثل Django أو FastAPI/Passlib أو مكتبات متخصّصة مثل `argon2-cffi` و`bcrypt`) بدل كتابة منطق تشفير مخصّص. يعرض المثال التالي `hashlib.pbkdf2_hmac` القياسية لفهم المبدأ فقط: ملح عشوائي + عدد تكرارات مرتفع + مقارنة بزمن ثابت.",
          ],
          en: [
            "General-purpose hashes such as `MD5`, `SHA-1`, and `SHA-256` are engineered to be **extremely fast** for checksums and file integrity. For passwords, speed is fatal: modern GPUs can brute-force billions of candidates per second. Without a unique per-user **random salt**, identical passwords also produce identical digests, exposing users to rainbow tables.",
            "Per the **OWASP Password Storage Cheat Sheet**, always use a dedicated slow or memory-hard key derivation function (**Argon2id**, **bcrypt**, **scrypt**, or **PBKDF2-HMAC-SHA256**). In production, rely on your **web framework's built-in password hasher** (such as Django's hashers) or a vetted library like `argon2-cffi` or `bcrypt`—never invent custom cryptography. The snippet below shows standard-library `hashlib.pbkdf2_hmac` solely to illustrate how salting, iteration cost, and constant-time checks work.",
          ],
        },
        code: {
          language: "python",
          snippet: `import hashlib
import hmac
import secrets

# Educational illustration only — prefer framework hashers (Argon2id/bcrypt) in apps
ITERATIONS = 600_000


def hash_password(password: str) -> tuple[bytes, bytes]:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt,
        ITERATIONS,
    )
    return salt, digest


def verify_password(password: str, salt: bytes, expected_digest: bytes) -> bool:
    candidate = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        salt,
        ITERATIONS,
    )
    return hmac.compare_digest(candidate, expected_digest)


salt, stored_hash = hash_password("correct-horse-battery-staple")
print("Matches right password:", verify_password("correct-horse-battery-staple", salt, stored_hash))
print("Matches wrong password:", verify_password("wrong-password", salt, stored_hash))`,
          explanation: {
            ar: "لكل كلمة مرور ملح عشوائي مستقل بطول 16 بايت، ثم تُمرّر عبر 600,000 تكرار من PBKDF2-HMAC-SHA256 (متماشي مع توصية OWASP). لا يُسجَّل النص الأصلي أبدًا وتتم المقارنة عبر `hmac.compare_digest`.",
            en: "Each password gets its own 16-byte random salt and 600,000 iterations of PBKDF2-HMAC-SHA256 (aligned with OWASP's baseline guidance). Plaintext passwords are never logged and digests are compared in constant time.",
          },
          expectedOutput: `Matches right password: True
Matches wrong password: False`,
        },
      },
      {
        title: {
          ar: "فك التسلسل الآمن وتجنّب `pickle` و`eval` و`exec` و`yaml.load`",
          en: "Safe deserialization: avoiding `pickle`, `eval`, `exec`, and `yaml.load`",
        },
        paragraphs: {
          ar: [
            "يحذّر التوثيق الرسمي لـPython 3.12+ صراحةً في أعلى صفحة وحدة `pickle` من أنها **غير آمنة** عند التعامل مع بيانات غير موثوقة أو معدّلة. يستطيع المهاجم صياغة بايتات `pickle` تنفّذ أي شيفرة Python عشوائية فور استدعاء `pickle.loads()` عبر الدالة الخاصة `__reduce__`. ينطبق الخطر نفسه على `eval()` و`exec()` وعلى `yaml.load()` عند عدم تحديد محمّل آمن.",
            "للبيانات المتبادلة عبر الشبكة أو المخزّنة من المستخدمين، استخدم صيغًا بياناتية خالصة لا تنفّذ شيفرة مثل **`JSON`** عبر `json.loads()`، أو **`yaml.safe_load()`** عند استخدام PyYAML، أو **`ast.literal_eval()`** عندما تحتاج فقط إلى قراءة ثوابت Python حرفية (مثل قوائم وأرقام ونصوص).",
          ],
          en: [
            "The official Python 3.12+ `pickle` docs carry an explicit red warning: the `pickle` module is **not secure**. A crafted payload can execute arbitrary Python code the instant `pickle.loads()` runs via `__reduce__`. The same remote-code-execution risk applies to `eval()`, `exec()`, and unrestricted `yaml.load()`.",
            "When loading untrusted data or API payloads, always use data-only parsers that cannot construct executable objects: **`json.loads()`** for JSON, **`yaml.safe_load()`** for YAML, or **`ast.literal_eval()`** if you only need to parse Python literal constants.",
          ],
        },
        table: {
          title: {
            ar: "الواجهات الخطرة والبدائل الآمنة",
            en: "Unsafe APIs vs. safe alternatives",
          },
          headers: {
            ar: ["الأداة الخطرة", "الخطر الأساسي", "البديل الآمن"],
            en: ["Unsafe API", "Primary risk", "Safe alternative"],
          },
          rows: [
            {
              cellsAr: [
                "`pickle.loads(data)`",
                "تنفيذ شيفرة عشوائية عبر `__reduce__`",
                "`json.loads(data)` مع التحقّق من المخطط",
              ],
              cellsEn: [
                "`pickle.loads(data)`",
                "Arbitrary code execution via `__reduce__`",
                "`json.loads(data)` with schema validation",
              ],
            },
            {
              cellsAr: [
                "`eval(expr)` / `exec(code)`",
                "تنفيذ أي تعبير أو شيفرة Python",
                "`ast.literal_eval()` للثوابت أو محلّل صريح",
              ],
              cellsEn: [
                "`eval(expr)` / `exec(code)`",
                "Executes arbitrary Python expressions/code",
                "`ast.literal_eval()` for literals or an explicit parser",
              ],
            },
            {
              cellsAr: [
                "`yaml.load(text)`",
                "إنشاء كائنات Python وتنفيذ أوامر",
                "`yaml.safe_load(text)`",
              ],
              cellsEn: [
                "`yaml.load(text)`",
                "Instantiates arbitrary objects / runs code",
                "`yaml.safe_load(text)`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنفيذ الأوامر الخارجية بأمان مع `subprocess.run(..., shell=False)`",
          en: "Safe external commands with `subprocess.run(..., shell=False)`",
        },
        paragraphs: {
          ar: [
            "عند استدعاء أداة خارجية من Python، يتيح خيار `shell=True` تمرير سلسلة نصية واحدة إلى صدفة النظام (`bash` أو `cmd`). إذا شملت السلسلة أي مدخل خارجي، فقد يضيف المهاجم فواصل أوامر مثل `;` أو `&&` أو `$(...)` لتنفيذ أوامر عشوائية تُعرف بثغرة **حقن أوامر النظام (`OS Command Injection`)**.",
            "القاعدة الذهبية في `subprocess` هي تمرير الأمر ومعاملاته كـ**قائمة (`list[str]`)** مع إبقاء **`shell=False`** (وهو الوضع الافتراضي)، وتفعيل `check=True` لرفع `CalledProcessError` عند الفشل، واستخدام `timeout=` لتجنّب تعلّق العملية. كما أن استخدام `capture_output=True, text=True` يلتقط المخرجات كنصوص منظّمة.",
          ],
          en: [
            "Setting `shell=True` in `subprocess.run()` passes a single command string through the OS shell (`sh`, `bash`, or `cmd`). If any part of that string comes from untrusted input, metacharacters like `;`, `&&`, or `$(...)` let attackers append arbitrary commands—an **OS command injection** vulnerability.",
            "Always pass the executable and its arguments as a **sequence (`list[str]`)** with **`shell=False`** (the default). Add `check=True` so non-zero exit codes raise `CalledProcessError`, and set a reasonable `timeout=` to prevent hung subprocesses. `capture_output=True, text=True` captures decoded stdout and stderr cleanly.",
          ],
        },
        code: {
          language: "python",
          snippet: `import subprocess
import sys

# SAFE: argument list with shell=False — metacharacters are passed literally
user_text = "hello; echo INJECTED"
result = subprocess.run(
    [sys.executable, "-c", "import sys; print(sys.argv[1])", user_text],
    shell=False,
    check=True,
    capture_output=True,
    text=True,
    timeout=5,
)

print("Output:", result.stdout.strip())`,
          explanation: {
            ar: 'بفضل `shell=False` وقائمة الوسائط، يُعامَل النص `"hello; echo INJECTED"` كوسيط واحد حرفي ولا تُنفّذ الفاصلة المنقوطة كأمر صدفة ثانٍ.',
            en: 'Because `shell=False` passes an argument list directly to the OS, `"hello; echo INJECTED"` is received literally as a single argument and `;` is never interpreted as a shell separator.',
          },
          expectedOutput: `Output: hello; echo INJECTED`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن `with conn:` يغلق اتصال SQLite",
          en: "Assuming `with conn:` closes the SQLite connection",
        },
        body: {
          ar: "في `sqlite3`، الكتلة `with conn:` تُثبت المعاملة أو تتراجع عنها فقط، وتُبقي الاتصال مفتوحًا. استخدم `contextlib.closing(sqlite3.connect(...))` لضمان الإغلاق الفعلي.",
          en: "`with conn:` only commits or rolls back the active transaction; the connection stays open. Wrap `sqlite3.connect(...)` in `contextlib.closing(...)` to close it deterministically.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "دمج أسماء الجداول أو القيم مباشرة في نص SQL",
          en: "Interpolating values or unvalidated identifiers into SQL",
        },
        body: {
          ar: "استخدم `?` لكل القيم، ولا تُمرّر اسم جدول أو عمود من المستخدم إلا بعد التحقّق منه مقابل قائمة سماح (`allowlist`) ثابتة في الشيفرة.",
          en: "Use `?` for every value, and never interpolate dynamic table or column names unless validated against a hardcoded allowlist.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استخدام `random` للرموز أو `==` لمقارنة الأسرار",
          en: "Using `random` for tokens or `==` for secret comparison",
        },
        body: {
          ar: "المولّد `random` قابل للتنبؤ. ولّد الرموز عبر `secrets.token_urlsafe(32)` وقارنها عبر `secrets.compare_digest()` لتفادي هجمات التوقيت.",
          en: "`random` is predictable. Always generate tokens with `secrets.token_urlsafe(32)` and verify them with `secrets.compare_digest()`.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تمرير بيانات خارجية إلى `pickle` أو `yaml.load` أو `shell=True`",
          en: "Passing untrusted input to `pickle`, `yaml.load`, or `shell=True`",
        },
        body: {
          ar: "كلّها تسمح بتنفيذ شيفرة أو أوامر عشوائية. استبدلها بـ`json.loads` و`yaml.safe_load` و`subprocess.run([...], shell=False)`.",
          en: "All three enable arbitrary code or command execution. Replace them with `json.loads`, `yaml.safe_load`, and `subprocess.run([...], shell=False)`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مخزن مهام آمن بـ`sqlite3`",
          en: "Exercise 1: A safe `sqlite3` task store",
        },
        prompt: {
          ar: "اكتب دالتين `add_task(conn, title)` و`list_tasks(conn, only_pending=False)` تستخدمان استعلامات مُعامَلة و`with conn:` و`sqlite3.Row`.",
          en: "Write `add_task(conn, title)` and `list_tasks(conn, only_pending=False)` using parameterized queries, `with conn:`, and `sqlite3.Row`.",
        },
        requirements: {
          ar: [
            "إنشاء جدول `tasks(id, title, done)` إذا لم يكن موجودًا.",
            "عدم استخدام أي `f-string` لتمرير القيم داخل SQL.",
            "إرجاع قائمة قواميس (`list[dict[str, object]]`).",
          ],
          en: [
            "Create table `tasks(id, title, done)` if it does not exist.",
            "Never interpolate values into SQL strings.",
            "Return `list[dict[str, object]]`.",
          ],
        },
        hint: {
          ar: "استخدم `SELECT id, title, done FROM tasks WHERE done = ?` مع `(0,)` عند تفعيل `only_pending`.",
          en: "Use `SELECT id, title, done FROM tasks WHERE done = ?` with `(0,)` when `only_pending` is `True`.",
        },
        solution: {
          language: "python",
          code: `import sqlite3


def init_schema(conn: sqlite3.Connection) -> None:
    conn.row_factory = sqlite3.Row
    with conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS tasks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                done INTEGER NOT NULL DEFAULT 0
            )
            """
        )


def add_task(conn: sqlite3.Connection, title: str) -> int:
    with conn:
        cur = conn.execute(
            "INSERT INTO tasks (title, done) VALUES (?, ?)",
            (title, 0),
        )
        return int(cur.lastrowid)`,
          explanation: {
            ar: "كل استعلام مُعامَل ومغلف بـ`with conn:` لضمان تثبيت التغيير أو التراجع عنه عند حدوث خطأ.",
            en: "Every query is parameterized and wrapped in `with conn:` for atomic commit/rollback semantics.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مولّد رموز وقارئ إعدادات JSON آمن",
          en: "Exercise 2: Token generator and safe JSON config loader",
        },
        prompt: {
          ar: "اكتب دالة `verify_token(expected, candidate)` تقارن بزمن ثابت، ودالة `load_config(raw_json)` ترفض أي مدخل ليس قاموسًا يحتوي على المفتاح `env`.",
          en: "Write `verify_token(expected, candidate)` using constant-time comparison, and `load_config(raw_json)` rejecting non-dict payloads or missing `env` keys.",
        },
        hint: {
          ar: "استخدم `secrets.compare_digest` و`json.loads` ثم تحقّق من `isinstance(data, dict)`.",
          en: "Use `secrets.compare_digest` and `json.loads`, then check `isinstance(data, dict)`.",
        },
        solution: {
          language: "python",
          code: `import json
import secrets


def verify_token(expected: str, candidate: str) -> bool:
    return secrets.compare_digest(expected, candidate)


def load_config(raw_json: str) -> dict[str, object]:
    data = json.loads(raw_json)
    if not isinstance(data, dict) or "env" not in data:
        raise ValueError("Config must be a JSON object containing 'env'")
    return data`,
          explanation: {
            ar: "`json.loads` لا ينفّذ أي شيفرة عند فك التسلسل، والتحقّق من النوع والمفتاح يمنع البيانات المشوّهة.",
            en: "`json.loads` never executes arbitrary code, and the type/key guard rejects malformed payloads.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ادمج `contextlib.closing(sqlite3.connect(...))` مع `with conn:` لضمان إغلاق الاتصال وإدارة المعاملات.",
      "استخدم الاستعلامات المُعامَلة (`?` أو `:name`) دائمًا، وقائمة سماح (`allowlist`) لأسماء الجداول والأعمدة الديناميكية.",
      "استخدم `secrets` للرموز و`compare_digest` للمقارنة بزمن ثابت، ولا تعتمد على `random` أو `MD5`/`SHA-256` الخام لكلمات المرور.",
      "تجنّب `pickle` و`eval` و`exec` و`yaml.load` مع البيانات غير الموثوقة، واستبدلها بـ`json.loads` و`yaml.safe_load` و`ast.literal_eval`.",
      "مرّر الأوامر الخارجية كقائمة إلى `subprocess.run([...], shell=False)` لتفادي حقن أوامر النظام.",
    ],
    takeawaysEn: [
      "Pair `contextlib.closing(sqlite3.connect(...))` with `with conn:` so connections close and transactions commit/roll back cleanly.",
      "Always bind values with parameterized queries (`?` or `:name`) and validate dynamic identifiers with an allowlist.",
      "Use `secrets` for tokens and `compare_digest` for constant-time checks; never use `random` or raw `MD5`/`SHA-256` for passwords.",
      "Avoid `pickle`, `eval`, `exec`, and `yaml.load` on untrusted data; use `json.loads`, `yaml.safe_load`, or `ast.literal_eval`.",
      "Pass external commands as a list to `subprocess.run([...], shell=False)` to prevent OS command injection.",
    ],
    glossary: [
      {
        term: "Parameterized Query",
        definition: {
          ar: "استعلام SQL يستخدم علامات موضعية مثل `?` لفصل القيم عن بنية الاستعلام ومنع حقن SQL.",
          en: "A SQL statement using placeholders like `?` to separate data values from query syntax and prevent SQL injection.",
        },
      },
      {
        term: "SQL Injection",
        definition: {
          ar: "ثغرة أمنية تتيح للمهاجم تعديل بنية استعلام SQL عبر دمج مدخلات غير موثوقة مباشرة في النص.",
          en: "A vulnerability where untrusted input alters SQL query structure due to direct string interpolation.",
        },
      },
      {
        term: "CSPRNG",
        definition: {
          ar: "مولّد أرقام شبه عشوائية آمن تشفيريًا يعتمد على نظام التشغيل، وتستخدمه وحدة `secrets`.",
          en: "Cryptographically Strong Pseudo-Random Number Generator backed by the OS, used by Python's `secrets` module.",
        },
      },
      {
        term: "Password KDF",
        definition: {
          ar: "دالة اشتقاق مفاتيح بطيئة أو مكثّفة للذاكرة (مثل Argon2id وbcrypt وPBKDF2) تُستخدَم لتخزين كلمات المرور بأمان.",
          en: "A slow or memory-hard key derivation function (e.g., Argon2id, bcrypt, PBKDF2) designed for secure password storage.",
        },
      },
      {
        term: "Timing Attack",
        definition: {
          ar: "هجوم جانبي يستنتج فيه المهاجم قيمة سرّية من فروق الزمن الدقيقة أثناء المقارنة غير الثابتة.",
          en: "A side-channel attack that infers secret values from tiny timing differences during non-constant-time comparisons.",
        },
      },
      {
        term: "Command Injection",
        definition: {
          ar: "ثغرة تحدث عند تمرير مدخلات خارجية إلى صدفة النظام (`shell=True`) مما يسمح بحقن أوامر إضافية.",
          en: "A vulnerability caused by passing untrusted input through an OS shell (`shell=True`), allowing extra commands to execute.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Safe SQLite CRUD, secrets, JSON parsing, and subprocess usage in Python 3.12+."""

import json
import secrets
import sqlite3
import subprocess
import sys
from contextlib import closing


def run_security_demo() -> None:
    # 1. Safe SQLite CRUD with closing() + transaction context + parameters
    with closing(sqlite3.connect(":memory:")) as conn:
        conn.row_factory = sqlite3.Row
        with conn:
            conn.execute(
                "CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT NOT NULL)"
            )
            conn.execute("INSERT INTO users (username) VALUES (?)", ("nadia",))

        payload = "' OR '1'='1"
        rows = conn.execute(
            "SELECT username FROM users WHERE username = ?",
            (payload,),
        ).fetchall()
        print("SQLi payload matched rows:", len(rows))

    # 2. Cryptographic token generation and constant-time comparison
    token = secrets.token_urlsafe(32)
    print("Token verified:", secrets.compare_digest(token, token))

    # 3. Safe deserialization with JSON instead of pickle/eval
    config = json.loads('{"env": "production", "debug": false}')
    print("Config env:", config["env"])

    # 4. Safe subprocess call using argument list and shell=False
    proc = subprocess.run(
        [sys.executable, "-c", "import sys; print(sys.argv[1])", "ok; echo safe"],
        shell=False,
        check=True,
        capture_output=True,
        text=True,
        timeout=5,
    )
    print("Subprocess stdout:", proc.stdout.strip())


if __name__ == "__main__":
    run_security_demo()`,
    quiz: [
      {
        questionAr:
          "ما السلوك الدقيق لكتلة `with conn:` عند استخدام `sqlite3.Connection` في Python 3.12+؟",
        questionEn:
          "What does `with conn:` actually do for a `sqlite3.Connection` in Python 3.12+?",
        optionsAr: [
          "يُغلق الاتصال تلقائيًا دون حفظ التغييرات.",
          "يُنفّذ `commit` عند النجاح و`rollback` عند الاستثناء، لكنه لا يُغلق الاتصال.",
          "يمنع تنفيذ أي استعلام `SELECT` داخل الكتلة.",
          "يحذف قاعدة البيانات المؤقتة فقط.",
        ],
        optionsEn: [
          "Closes the connection automatically without committing.",
          "Commits on success and rolls back on exception, but does not close the connection.",
          "Prevents `SELECT` queries inside the block.",
          "Only deletes temporary databases.",
        ],
        answer: 1,
        explanationAr:
          "لإغلاق الاتصال تلقائيًا أيضًا يجب دمج `sqlite3.connect(...)` مع `contextlib.closing(...)`.",
        explanationEn:
          "To ensure the connection closes on exit, wrap `sqlite3.connect(...)` in `contextlib.closing(...)`.",
      },
      {
        questionAr:
          "لماذا لا تُعدّ خوارزمية `SHA-256` الخام (دون KDF وملح) مناسبة لتخزين كلمات المرور؟",
        questionEn:
          "Why is raw `SHA-256` (without a salt and password KDF) unsuitable for storing passwords?",
        optionsAr: [
          "لأنها تُنتج نصًا مختلفًا في كل مرة.",
          "لأنها غير مدعومة في Python 3.12+.",
          "لأن طول مخرجاتها يتغيّر حسب طول كلمة المرور.",
          "لأنها سريعة جدًا مما يسهّل التخمين السريع على البطاقات الرسومية، وبدون ملح فريد تتكرر التجزئة لكلمات المرور المتماثلة.",
        ],
        optionsEn: [
          "Because it produces a different digest every time.",
          "Because it was removed in Python 3.12+.",
          "Because its output length depends on password length.",
          "Because it is extremely fast—enabling rapid GPU brute-forcing—and without a unique salt identical passwords share the same digest.",
        ],
        answer: 3,
        explanationAr:
          "تُستخدَم خوارزميات مخصّصة بطيئة أو مكثّفة للذاكرة مثل Argon2id أو bcrypt أو PBKDF2 عبر إطار العمل أو مكتبة موثوقة.",
        explanationEn:
          "Password storage requires slow/memory-hard KDFs like Argon2id, bcrypt, or PBKDF2 via a framework or vetted library.",
      },
      {
        questionAr:
          "أيّ اختيار مما يلي هو الآمن لتوليد رمز إعادة تعيين كلمة مرور والتحقّق منه؟",
        questionEn:
          "Which option is safe for generating and verifying a password reset token?",
        optionsAr: [
          "`secrets.token_urlsafe(32)` مع `secrets.compare_digest()`.",
          "`random.randint(100000, 999999)` مع `==`.",
          '`hashlib.md5(b"seed").hexdigest()` مع `==`.',
          "`pickle.dumps(user_id)` مع `is`.",
        ],
        optionsEn: [
          "`secrets.token_urlsafe(32)` paired with `secrets.compare_digest()`.",
          "`random.randint(100000, 999999)` paired with `==`.",
          '`hashlib.md5(b"seed").hexdigest()` paired with `==`.',
          "`pickle.dumps(user_id)` paired with `is`.",
        ],
        answer: 0,
        explanationAr:
          "تستخدم `secrets` مولّد النظام الآمن تشفيريًا، وتمنع `compare_digest` هجمات التوقيت أثناء المقارنة.",
        explanationEn:
          "`secrets` uses the OS CSPRNG, and `compare_digest` prevents timing side-channel leaks during comparison.",
      },
      {
        questionAr:
          "ما الطريقة الآمنة لتحليل بيانات غير موثوقة وتشغيل أمر خارجي في Python؟",
        questionEn:
          "What is the safe way to parse untrusted structured data and run an external command in Python?",
        optionsAr: [
          "`pickle.loads()` و`subprocess.run(cmd, shell=True)`.",
          "`yaml.load()` و`eval()`.",
          "`json.loads()` و`subprocess.run([exe, arg], shell=False)`.",
          "`exec()` و`os.system(cmd)`.",
        ],
        optionsEn: [
          "`pickle.loads()` and `subprocess.run(cmd, shell=True)`.",
          "`yaml.load()` and `eval()`.",
          "`json.loads()` and `subprocess.run([exe, arg], shell=False)`.",
          "`exec()` and `os.system(cmd)`.",
        ],
        answer: 2,
        explanationAr:
          "`json.loads` يحلّل بيانات خالصة دون تنفيذ شيفرة، وقائمة الوسائط مع `shell=False` تمنع حقن أوامر الصدفة.",
        explanationEn:
          "`json.loads` parses pure data without executing code, and an argument list with `shell=False` prevents shell command injection.",
      },
    ],
  },
  {
    slug: "python-performance-profiling",
    titleAr:
      "قياس الأداء وتحسينه في Python: `timeit`، `cProfile`، التعقيد الزمني، المولّدات والتخزين المؤقت",
    titleEn:
      "Performance and profiling in Python: timeit, cProfile, Big-O pitfalls, generators, and caching",
    summaryAr:
      'منهجية القياس قبل التحسين باستخدام `time.perf_counter()` و`timeit` و`cProfile`، وتصحيح أخطاء التعقيد الزمني الشائعة (`list` مقابل `set`/`dict` و`+=` للنصوص مقابل `"".join()`)، وتقليل الذاكرة بالمولّدات و`@dataclass(slots=True)`، وتسريع الحسابات النقية عبر `@lru_cache`، واستخدام `collections.deque` للحذف والإضافة من الطرف الأيسر بزمن `O(1)`.',
    summaryEn:
      'Measuring before optimizing with `time.perf_counter()`, `timeit`, and `cProfile`; fixing common Python Big-O mistakes (`list` vs. `set`/`dict` lookups and string `+=` loops vs. `"".join()`); reducing memory with generators and `@dataclass(slots=True)`; memoizing pure functions with `@lru_cache`; and using `collections.deque` for `O(1)` left pops.',
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/library/profile.html",
    prerequisitesAr: [
      "إتقان القوائم والقواميس والمجموعات والصفوف والدوال والمزخرفات (`decorators`) في Python 3.12+.",
      "فهم مبدئي لتدوين Big-O (`O(1)` و`O(n)` و`O(n²)`).",
    ],
    prerequisitesEn: [
      "Comfort with Python 3.12+ lists, dicts, sets, tuples, functions, and decorators.",
      "A basic understanding of Big-O notation (`O(1)`, `O(n)`, `O(n²)`).",
    ],
    objectivesAr: [
      "قياس زمن التنفيذ واكتشاف عنق الزجاجة الحقيقي باستخدام `time.perf_counter()` و`timeit` و`cProfile`.",
      'استبدال العمليات التربيعية الشائعة في Python ببُنى بيانات وتقنيات خطّية (`set`/`dict` و`"".join()`).',
      "خفض استهلاك الذاكرة باستخدام المولّدات (`generators`) و`@dataclass(slots=True)` مع فهم قيودها.",
      "استخدام `@functools.lru_cache` للدوال النقية المتكررة، و`collections.deque` للعمليات من الطرفين بزمن `O(1)`.",
    ],
    objectivesEn: [
      "Measure execution time and locate real bottlenecks with `time.perf_counter()`, `timeit`, and `cProfile`.",
      'Replace common quadratic Python pitfalls with linear alternatives (`set`/`dict` lookups and `"".join()`).',
      "Reduce memory usage with generators and `@dataclass(slots=True)` while understanding their trade-offs.",
      "Apply `@functools.lru_cache` for repeated pure calls and `collections.deque` for `O(1)` ends operations.",
    ],
    explanationAr: [
      "لا تحسّن قبل أن تقيس: `timeit` للمقاطع الصغيرة، و`cProfile` لخريطة أين يذهب الوقت فعلًا، والتعقيد الزمني للحكم على النمو مع حجم البيانات قبل كتابة الشيفرة. أغلب البطء في اختيار بنية أو خوارزمية، لا في سطر بعينه.",
      "الأدوات العملية: مولدات بدل قوائم وسيطة، وتخزين مؤقت للنتائج المتكررة، وعضوية في مجموعة بدل قائمة، وقياس قبل وبعد كل تغيير برقم لا بانطباع. التحسين بلا قياس تخمين متنكر.",
    ],
    explanationEn: [
      "Do not optimize before measuring: `timeit` for small snippets, `cProfile` for a map of where time actually goes, and time complexity to judge growth with data size before writing code. Most slowness is a data-structure or algorithm choice, not a particular line.",
      "Practical tools: generators instead of intermediate lists, caching repeated results, set membership instead of list scans, and measuring before and after every change with a number, not an impression. Optimization without measurement is disguised guessing.",
    ],
    sections: [
      {
        title: {
          ar: "القياس قبل التحسين: `time.perf_counter` و`timeit` و`cProfile`",
          en: "Measure before optimizing: `time.perf_counter`, `timeit`, and `cProfile`",
        },
        paragraphs: {
          ar: [
            "أكثر خطأ شائع في الأداء هو التخمين وتحسين أجزاء نادرًا ما تُستدعى. وفق التوثيق الرسمي لـPython 3.12+، ابدأ دائمًا بالقياس على ثلاثة مستويات: `time.perf_counter()` لقياس مدة مقطع برمجي بدقّة عالية وبساعة رتيبة (`monotonic`) لا تتأثر بتعديلات ساعة النظام، و`timeit` لقياس مقاطع صغيرة مع تعطيل جامع القمامة مؤقتًا وتكرار التشغيل، و`cProfile` لتحديد الدوال التي تستهلك معظم وقت البرنامج.",
            "عند قراءة تقرير `cProfile` عبر `pstats.Stats`، انتبه إلى الفرق بين عمود **`tottime`** (الزمن المستهلك داخل الدالة نفسها دون الدوال التي استدعتها) و**`cumtime`** (الزمن التراكمي للدالة شاملًا كل ما استدعته). الأول يكشف الحلقات الداخلية البطيئة، والثاني يكشف الدوال العليا التي تقود المسارات المكلفة.",
          ],
          en: [
            "Guessing where code is slow usually wastes time optimizing irrelevant lines. Per the official Python 3.12+ docs, measure at three levels: `time.perf_counter()` for high-resolution monotonic wall-clock timing of a code block, `timeit` for microbenchmarks across repeated runs with garbage collection disabled, and `cProfile` to pinpoint which functions dominate runtime.",
            "When reading `cProfile` output via `pstats.Stats`, distinguish **`tottime`** (time spent strictly inside the function body, excluding subcalls) from **`cumtime`** (cumulative time including everything it called). Sorting by `tottime` reveals hot inner loops; sorting by `cumtime` reveals expensive call trees.",
          ],
        },
        code: {
          language: "python",
          snippet: `import cProfile
import pstats
import time
import timeit


def sum_squares(n: int) -> int:
    return sum(i * i for i in range(n))


# 1. Quick wall-clock timing with monotonic perf_counter()
start = time.perf_counter()
total = sum_squares(100_000)
elapsed_ms = (time.perf_counter() - start) * 1000
print(f"Total={total}, perf_counter={elapsed_ms:.2f} ms")

# 2. Microbenchmark with timeit
bench = timeit.timeit("sum_squares(10_000)", globals=globals(), number=100)
print(f"timeit (100 runs): {bench:.4f} s")

# 3. Function-level profiling with cProfile
profiler = cProfile.Profile()
profiler.enable()
sum_squares(200_000)
profiler.disable()

stats = pstats.Stats(profiler).sort_stats("tottime")
stats.print_stats(3)`,
          expectedOutput: "Total=333328333350000, perf_counter=<زمن> ms\ntimeit (100 runs): <زمن> s\n(ثم جدول cProfile بأثقل الدوال؛ الأزمنة تختلف حسب الجهاز)",
          explanation: {
            ar: "لا تستخدم `time.time()` لقياس الأداء لأن ساعة النظام قد تقفز للخلف أو الأمام (NTP). `perf_counter()` مصمّمة خصيصًا لقياس الفروق الزمنية القصيرة بدقّة عالية.",
            en: "Never use `time.time()` for benchmarking because wall clocks can jump due to NTP adjustments. `perf_counter()` is monotonic and built for measuring elapsed intervals.",
          },
        },
      },
      {
        title: {
          ar: "أخطاء التعقيد الزمني الشائعة في Python (Big-O)",
          en: "Common Big-O mistakes in Python",
        },
        paragraphs: {
          ar: [
            "السبب الأول لبطء برامج Python غالبًا ليس المفسّر نفسه، بل اختيار بنية بيانات خاطئة. التحقّق من الانتماء `x in container` في **`list`** هو عملية خطّية **`O(n)`** تفحص العناصر واحدًا تلو الآخر، بينما في **`set`** أو **`dict`** تكون **`O(1)` في المتوسط** بفضل جدول التجزئة (`hash table`). إذا وضعت `x in my_list` داخل حلقة على `m` عنصر، تحوّلت الشيفرة فورًا إلى `O(n × m)`.",
            'المصيدة الثانية هي بناء نص طويل باستخدام `result += piece` داخل حلقة. لأن السلاسل النصية (`str`) غير قابلة للتغيير، قد يضطر البرنامج لتخصيص ونسخ كائنات جديدة مرارًا. الحل الإيديوماتي الموثّق في Python هو تجميع الأجزاء في قائمة ثم دمجها مرة واحدة عبر **`"".join(parts)`**.',
          ],
          en: [
            "Python programs are usually slow because of the wrong data structure, not interpreter overhead. Membership checks (`x in container`) are **`O(n)`** on a **`list`**, scanning element by element, whereas **`set`** and **`dict`** lookups are **`O(1)` on average** via hash tables. Nesting `x in list` inside another loop silently turns code into `O(n × m)`.",
            'A second classic trap is building large strings with `result += piece` inside a loop. Because `str` is immutable, repeated concatenation risks quadratic copying across implementations and patterns. The idiomatic Python solution is collecting pieces in a list and calling **`"".join(parts)`** once.',
          ],
        },
        table: {
          title: {
            ar: "التعقيد الزمني المتوسط للعمليات الشائعة في CPython",
            en: "Average time complexity of common CPython operations",
          },
          headers: {
            ar: ["العملية", "`list`", "`set` / `dict`", "`collections.deque`"],
            en: [
              "Operation",
              "`list`",
              "`set` / `dict`",
              "`collections.deque`",
            ],
          },
          rows: [
            {
              cellsAr: [
                "اختبار الانتماء `x in c`",
                "`O(n)`",
                "`O(1)`",
                "`O(n)`",
              ],
              cellsEn: ["Membership `x in c`", "`O(n)`", "`O(1)`", "`O(n)`"],
            },
            {
              cellsAr: [
                "الإضافة للنهاية `append`",
                "`O(1)` مُطفَأ",
                "`O(1)` مُطفَأ",
                "`O(1)`",
              ],
              cellsEn: [
                "Append right `append`",
                "Amortized `O(1)`",
                "Amortized `O(1)`",
                "`O(1)`",
              ],
            },
            {
              cellsAr: [
                "الحذف من البداية `pop(0)` / `popleft()`",
                "`O(n)`",
                "—",
                "`O(1)`",
              ],
              cellsEn: [
                "Remove left `pop(0)` / `popleft()`",
                "`O(n)`",
                "—",
                "`O(1)`",
              ],
            },
            {
              cellsAr: [
                "الوصول العشوائي `c[i]`",
                "`O(1)`",
                "`O(1)` (بالمفتاح)",
                "`O(n)` في المنتصف",
              ],
              cellsEn: [
                "Indexing `c[i]`",
                "`O(1)`",
                "`O(1)` (by key)",
                "`O(n)` in middle",
              ],
            },
          ],
        },
        code: {
          language: "python",
          snippet: `import time

items = list(range(20_000))
lookup_list = items
lookup_set = set(items)
targets = range(10_000, 20_000, 2)

t0 = time.perf_counter()
hits_list = sum(1 for t in targets if t in lookup_list)
list_ms = (time.perf_counter() - t0) * 1000

t0 = time.perf_counter()
hits_set = sum(1 for t in targets if t in lookup_set)
set_ms = (time.perf_counter() - t0) * 1000

print(f"list lookup: {list_ms:.2f} ms (hits={hits_list})")
print(f"set  lookup: {set_ms:.2f} ms (hits={hits_set})")

# Idiomatic string assembly
parts = [f"item-{i}" for i in range(5_000)]
joined = ",".join(parts)
print("Joined length:", len(joined))`,
          expectedOutput: "list lookup: <زمن أكبر> ms (hits=5000)\nset  lookup: <زمن أصغر بكثير> ms (hits=5000)\nJoined length: 48889",
          explanation: {
            ar: "تحويل `lookup_list` إلى `set` مرة واحدة بتكلفة `O(n)` يُخفّض آلاف عمليات البحث من `O(n)` إلى `O(1)` لكل عملية، مما يحقق تسريعًا هائلًا.",
            en: "Building `lookup_set` once in `O(n)` turns thousands of subsequent `O(n)` scans into `O(1)` hash lookups.",
          },
        },
      },
      {
        title: {
          ar: "توفير الذاكرة بالمولّدات و`@dataclass(slots=True)`",
          en: "Saving memory with generators and `@dataclass(slots=True)`",
        },
        paragraphs: {
          ar: [
            "عندما تعالج ملايين السجلات، فإن بناء قائمة كاملة `[transform(x) for x in rows]` يحجز ذاكرة لكل العناصر دفعةً واحدة. **المولّد (`generator`)** — سواء بصيغة `(transform(x) for x in rows)` أو دالة تستخدم `yield` — يعمل بـ**التقييم الكسول (`lazy evaluation`)**، فينتج عنصرًا واحدًا عند الطلب ثم يسمح بتحريره فورًا، مما يبقي استهلاك الذاكرة ثابتًا `O(1)`.",
            "أما عند إنشاء مئات الآلاف من كائنات البيانات، فيحتفظ كل كائن Python عادي بقاموس **`__dict__`** الخاص به لتخزين السمات، وهو يستهلك ذاكرة كبيرة. في Python 3.10+/3.12+، يضيف **`@dataclass(slots=True)`** خاصية `__slots__` تلقائيًا فيُزيل قاموس `__dict__` من كل نسخة، مما يقلّص الذاكرة ويسرّع الوصول للسمات — مع قيد مقبول وهو عدم إمكانية إضافة سمات ديناميكية غير مصرّح بها.",
          ],
          en: [
            "When processing millions of rows, a list comprehension `[transform(x) for x in rows]` materializes every item in RAM at once. A **generator**—either `(transform(x) for x in rows)` or a function with `yield`—evaluates lazily, yielding one element at a time so peak memory stays `O(1)`.",
            "For hundreds of thousands of small record objects, standard Python instances allocate a per-object **`__dict__`**. In Python 3.10+/3.12+, **`@dataclass(slots=True)`** automatically generates `__slots__`, eliminating `__dict__` to shrink memory usage and speed up attribute access. The trade-off is that you cannot attach arbitrary undeclared attributes at runtime.",
          ],
        },
        code: {
          language: "python",
          snippet: `from collections.abc import Iterator
from dataclasses import dataclass
import sys


@dataclass(slots=True)
class PointSlotted:
    x: float
    y: float


@dataclass
class PointRegular:
    x: float
    y: float


def even_squares(limit: int) -> Iterator[int]:
    for n in range(limit):
        if n % 2 == 0:
            yield n * n


reg = PointRegular(1.0, 2.0)
slotted = PointSlotted(1.0, 2.0)
print("Regular size + __dict__:", sys.getsizeof(reg) + sys.getsizeof(reg.__dict__))
print("Slotted size:", sys.getsizeof(slotted))
print("First 4 even squares:", list(zip(range(4), even_squares(10))))`,
          expectedOutput: `Regular size + __dict__: 344
Slotted size: 48
First 4 even squares: [(0, 0), (1, 4), (2, 16), (3, 36)]`,
          explanation: {
            ar: "الكائن `PointRegular` يدفع تكلفة الكائن نفسه إضافةً إلى قاموس `__dict__`، بينما `PointSlotted` يخزّن قيمتَي `x` و`y` في مساحة ثابتة مدمجة.",
            en: "`PointRegular` pays for both the instance header and its `__dict__`, while `PointSlotted` stores `x` and `y` in fixed compact slots.",
          },
        },
      },
      {
        title: {
          ar: "التخزين المؤقت بـ`@lru_cache` و`collections.deque`",
          en: "Caching with `@lru_cache` and `collections.deque`",
        },
        paragraphs: {
          ar: [
            "إذا كانت لديك دالة **نقية (`pure`)** — أي تُرجع نفس النتيجة لنفس المدخلات ولا تُحدث آثارًا جانبية — وتُستدعى مرارًا بنفس الوسائط (مثل حسابات تكرارية أو استعلامات ثابتة)، فالمزخرف **`@functools.lru_cache(maxsize=...)`** يخزّن النتائج السابقة في الذاكرة ويعيدها بزمن `O(1)`. يجب أن تكون جميع الوسائط **قابلة للتجزئة (`hashable`)**، ويمكنك فحص كفاءته عبر `fn.cache_info()` أو تفريغه بـ`fn.cache_clear()`. (يوفّر Python 3.9+ أيضًا `@cache` غير المحدود، لكنه قد ينمو بلا سقف في الخوادم الطويلة العمر.)",
            "وفي المقابل، عندما تبني **طابورًا (`FIFO queue`)** أو **نافذة منزلقة (`sliding window`)** وتحتاج إلى `pop` أو `append` من الطرف الأيسر، فإن `list.pop(0)` تكلّف **`O(n)`** لأنها تُزيح جميع العناصر المتبقية. الحل القياسي هو **`collections.deque`** الذي ينفّذ `appendleft()` و`popleft()` بزمن **`O(1)`**، ويدعم معامل `maxlen` للاحتفاظ بآخر `N` عنصر تلقائيًا.",
          ],
          en: [
            "When a **pure function** (same inputs → same output, no side effects) is called repeatedly with identical hashable arguments, **`@functools.lru_cache(maxsize=...)`** memoizes results for `O(1)` cache hits. You can inspect hit/miss rates with `fn.cache_info()` and flush entries via `fn.cache_clear()`. Python 3.9+ also offers unbounded `@cache`, though bounded `lru_cache` is safer for long-running servers.",
            "For **FIFO queues** and **sliding windows** that push or pop from the left, `list.pop(0)` costs **`O(n)`** because every remaining pointer shifts left. **`collections.deque`** provides **`O(1)`** `appendleft()` and `popleft()`, plus an optional `maxlen` parameter for fixed-size rolling buffers.",
          ],
        },
        code: {
          language: "python",
          snippet: `from collections import deque
from functools import lru_cache


@lru_cache(maxsize=128)
def fibonacci(n: int) -> int:
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)


print("fib(35):", fibonacci(35))
print("cache_info:", fibonacci.cache_info())

# Bounded deque keeps only the most recent 3 events in O(1) per push
recent_events: deque[str] = deque(maxlen=3)
for event in ["login", "open", "edit", "save"]:
    recent_events.append(event)

first = recent_events.popleft()
print("Popped oldest in O(1):", first, "| Remaining:", list(recent_events))`,
          explanation: {
            ar: 'بدون `@lru_cache` كان `fibonacci(35)` سيحتاج ملايين الاستدعاءات، أما بالتخزين المؤقت فيُحسَب كل `n` مرةً واحدة. وبفضل `deque(maxlen=3)` يُطرَد الحدث الأقدم `"login"` تلقائيًا ثم تُنفّذ `popleft()` بزمن `O(1)`.',
            en: 'Without `@lru_cache`, `fibonacci(35)` makes millions of recursive calls; memoization computes each `n` once. With `deque(maxlen=3)`, `"login"` is evicted automatically and `popleft()` runs in `O(1)`.',
          },
          expectedOutput: `fib(35): 9227465
cache_info: CacheInfo(hits=33, misses=36, maxsize=128, currsize=36)
Popped oldest in O(1): open | Remaining: ['edit', 'save']`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `time.time()` لقياس الأداء",
          en: "Benchmarking with `time.time()` instead of `perf_counter()`",
        },
        body: {
          ar: "قد تتغيّر `time.time()` عند مزامنة ساعة النظام، مما ينتج فروقًا غير دقيقة أو سالبة. استخدم دائمًا `time.perf_counter()` أو `timeit`.",
          en: "`time.time()` can jump forward or backward when the system clock adjusts. Always use `time.perf_counter()` or `timeit`.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "التحسين المبكر قبل تشغيل `cProfile`",
          en: "Premature optimization without profiling",
        },
        body: {
          ar: "تحسين دالة لا تمثّل سوى 1% من زمن البرنامج يعقّد الشيفرة دون أثر ملموس. شغّل `cProfile` أولًا وركّز على أعلى الدوال زمنيًا.",
          en: "Micro-optimizing a function taking 1% of runtime adds complexity for zero visible gain. Profile first with `cProfile` and target the top hotspots.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخزين دوال غير نقية أو غير محدودة في الذاكرة المؤقتة",
          en: "Memoizing impure functions or leaking memory with unbounded `@cache`",
        },
        body: {
          ar: "لا تستخدم `@lru_cache` مع دوال تعتمد على الوقت أو حالة خارجية أو تُرجع كائنات متغيّرة يعدّلها المستدعي. واستخدم `maxsize` مناسبًا في الخوادم.",
          en: "Never cache functions with side effects, time-dependent outputs, or mutable returned objects that callers mutate. Prefer a bounded `maxsize` on servers.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "استخدام `deque` عندما تحتاج فهرسة عشوائية متكرّرة",
          en: "Using `deque` for frequent random middle indexing",
        },
        body: {
          ar: "`deque` ممتازة للأطراف فقط (`appendleft`/`popleft`)، لكن الوصول إلى `d[k]` في المنتصف تكلفته `O(n)` بينما في `list` هي `O(1)`.",
          en: "`deque` excels at both ends (`appendleft`/`popleft`), but indexing middle elements `d[k]` is `O(n)` compared to `O(1)` on a `list`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: كشف العناصر المكرّرة بزمن `O(n)`",
          en: "Exercise 1: Finding duplicates in `O(n)` time",
        },
        prompt: {
          ar: "اكتب دالة `find_duplicates(values)` تُرجع قائمة بالعناصر المكرّرة بالترتيب الأول لظهور التكرار دون استخدام `x in list` داخل حلقة.",
          en: "Write `find_duplicates(values)` returning duplicated items in the order their duplicate appears without checking `x in list` inside a loop.",
        },
        hint: {
          ar: "استخدم مجموعتين (`set`): `seen` لتتبّع كل عنصر، و`added` لمنع تكرار الإضافة إلى قائمة النتيجة.",
          en: "Use two `set`s: `seen` for encountered items and `added` to avoid appending the same duplicate twice.",
        },
        solution: {
          language: "python",
          code: `def find_duplicates(values: list[int]) -> list[int]:
    seen: set[int] = set()
    added: set[int] = set()
    duplicates: list[int] = []
    for item in values:
        if item in seen and item not in added:
            duplicates.append(item)
            added.add(item)
        seen.add(item)
    return duplicates`,
          explanation: {
            ar: "كل فحص انتماء يعمل بزمن `O(1)` في المتوسط، فتكون الكلفة الكلية خطّية `O(n)` بدل `O(n²)`.",
            en: "Each set lookup is `O(1)` average time, keeping the whole pass linear `O(n)` instead of `O(n²)`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: خط معالجة سجلات كسول بـ`deque` ومولّد",
          en: "Exercise 2: Lazy log pipeline with a generator and `deque`",
        },
        prompt: {
          ar: "اكتب دالة `tail_errors(lines, limit)` تقرأ أي `Iterable[str]` بكسل، وتُرشّح الأسطر التي تبدأ بـ`ERROR:`، وتُرجع آخر `limit` خطأ فقط باستخدام `collections.deque`.",
          en: "Write `tail_errors(lines, limit)` that lazily scans any `Iterable[str]`, filters lines starting with `ERROR:`, and returns only the last `limit` errors using `collections.deque`.",
        },
        hint: {
          ar: "مرّر تعبيرًا مولّدًا مباشرة إلى `deque(..., maxlen=limit)`.",
          en: "Pass a generator expression directly into `deque(..., maxlen=limit)`.",
        },
        solution: {
          language: "python",
          code: `from collections import deque
from collections.abc import Iterable


def tail_errors(lines: Iterable[str], limit: int) -> list[str]:
    errors = (line for line in lines if line.startswith("ERROR:"))
    return list(deque(errors, maxlen=limit))`,
          explanation: {
            ar: "حتى لو كان الإدخال ملفًا من ملايين الأسطر، فلن تحتفظ الذاكرة بأكثر من `limit` سطرًا في أي لحظة.",
            en: "Even when scanning millions of lines, memory only ever retains at most `limit` error lines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قِس الأداء دائمًا قبل التحسين باستخدام `time.perf_counter()` و`timeit` و`cProfile`.",
      'استبدل البحث الخطّي `x in list` بـ`set`/`dict` (`O(1)` في المتوسط)، وابنِ النصوص الطويلة بـ`"".join()`.',
      "المولّدات تُبقي استهلاك الذاكرة `O(1)` للمسارات الكبيرة، و`@dataclass(slots=True)` تُزيل قاموس `__dict__` من كل كائن.",
      "سرّع الدوال النقية المتكررة عبر `@lru_cache(maxsize=...)` وراقب كفاءتها بـ`cache_info()`.",
      "استخدم `collections.deque` للطوابير والنوافذ المنزلقة للحصول على `appendleft()` و`popleft()` بزمن `O(1)`.",
    ],
    takeawaysEn: [
      "Always measure before optimizing with `time.perf_counter()`, `timeit`, and `cProfile`.",
      'Replace `x in list` scans with `set`/`dict` (`O(1)` average) and assemble large strings with `"".join()`.',
      "Use generators for `O(1)` streaming memory and `@dataclass(slots=True)` to eliminate per-instance `__dict__` overhead.",
      "Memoize repeated pure functions with `@lru_cache(maxsize=...)` and inspect hit rates via `cache_info()`.",
      "Choose `collections.deque` for queues and rolling windows to get `O(1)` `appendleft()` and `popleft()`.",
    ],
    glossary: [
      {
        term: "Profiling",
        definition: {
          ar: "قياس توزيع زمن التنفيذ وعدد الاستدعاءات عبر دوال البرنامج لاكتشاف عنق الزجاجة الحقيقي.",
          en: "Measuring execution time and call counts across functions to locate real performance bottlenecks.",
        },
      },
      {
        term: "tottime vs. cumtime",
        definition: {
          ar: "`tottime` هو زمن الدالة وحدها دون الدوال الفرعية، بينما `cumtime` يشمل زمن الدالة وكل ما استدعته.",
          en: "`tottime` excludes subcalls, while `cumtime` includes time spent inside the function and all its subcalls.",
        },
      },
      {
        term: "Big-O Complexity",
        definition: {
          ar: "وصف نمو زمن التنفيذ أو استهلاك الذاكرة مع ازدياد حجم المدخلات `n`.",
          en: "Asymptotic notation describing how runtime or memory grows as input size `n` increases.",
        },
      },
      {
        term: "Lazy Evaluation",
        definition: {
          ar: "تأجيل حساب العناصر إلى اللحظة التي تُطلَب فيها فعليًا، كما تفعل المولّدات في Python.",
          en: "Deferring computation until each value is requested, as implemented by Python generators.",
        },
      },
      {
        term: "__slots__",
        definition: {
          ar: "آلية لتحديد سمات الصنف مسبقًا وحذف `__dict__` لتقليل الذاكرة وتسريع الوصول.",
          en: "A mechanism that declares fixed instance attributes and omits `__dict__` to save memory and speed lookups.",
        },
      },
      {
        term: "Memoization",
        definition: {
          ar: "تخزين نواتج استدعاءات الدالة النقية لتجنّب إعادة حساب نفس المدخلات مرةً أخرى.",
          en: "Caching outputs of pure function calls so repeated identical inputs return immediately.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Python 3.12+ performance and profiling patterns."""

from collections import deque
from dataclasses import dataclass
from functools import lru_cache
import time


@dataclass(slots=True)
class Metric:
    name: str
    value: int


@lru_cache(maxsize=64)
def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)


def run_perf_demo() -> None:
    # 1. O(1) set lookup vs O(n) list lookup
    data = list(range(10_000))
    data_set = set(data)
    targets = range(5_000, 10_000, 5)

    t0 = time.perf_counter()
    list_hits = sum(1 for t in targets if t in data)
    list_ms = (time.perf_counter() - t0) * 1000

    t0 = time.perf_counter()
    set_hits = sum(1 for t in targets if t in data_set)
    set_ms = (time.perf_counter() - t0) * 1000
    print(f"list={list_ms:.2f}ms ({list_hits}) | set={set_ms:.2f}ms ({set_hits})")

    # 2. Efficient string join
    joined = "-".join(str(i) for i in range(5))
    print("Joined:", joined)

    # 3. Slotted dataclass + memoized recursion
    sample = Metric("fib30", fib(30))
    print(sample, "| cache:", fib.cache_info())

    # 4. O(1) left pop with deque
    queue: deque[str] = deque(["first", "second", "third"], maxlen=3)
    print("popleft:", queue.popleft(), "| rest:", list(queue))


if __name__ == "__main__":
    run_perf_demo()`,
    quiz: [
      {
        questionAr:
          "أيّ أداة يُوصى بها لقياس المدة الزمنية لمقطع برمجي دون التأثر بتعديلات ساعة النظام؟",
        questionEn:
          "Which function is recommended for measuring elapsed time without being affected by system clock jumps?",
        optionsAr: [
          "`time.time()`",
          "`random.random()`",
          "`time.perf_counter()`",
          "`sys.getsizeof()`",
        ],
        optionsEn: [
          "`time.time()`",
          "`random.random()`",
          "`time.perf_counter()`",
          "`sys.getsizeof()`",
        ],
        answer: 2,
        explanationAr:
          "`time.perf_counter()` توفّر ساعة رتيبة عالية الدقّة مخصّصة لقياس الفروق الزمنية في المقارنات.",
        explanationEn:
          "`time.perf_counter()` provides a high-resolution monotonic clock specifically designed for benchmarking.",
      },
      {
        questionAr:
          "أيّ بنية بيانات تحقّق أفضل تعقيد زمني لاختبار الانتماء المتكرّر `x in c`؟",
        questionEn:
          "Which data structure offers the best average time complexity for repeated membership checks `x in c`?",
        optionsAr: [
          "`set` أو `dict` (`O(1)` في المتوسط)",
          "`list` (`O(n)`)",
          "`tuple` (`O(n)`)",
          "`collections.deque` (`O(n)`)",
        ],
        optionsEn: [
          "`set` or `dict` (average `O(1)`)",
          "`list` (`O(n)`)",
          "`tuple` (`O(n)`)",
          "`collections.deque` (`O(n)`)",
        ],
        answer: 0,
        explanationAr:
          "تعتمد `set` و`dict` على جداول التجزئة مما يجعل البحث متوسط التكلفة `O(1)` بدل الفحص التسلسلي `O(n)`.",
        explanationEn:
          "`set` and `dict` are hash-table backed, giving average `O(1)` lookups instead of `O(n)` linear scans.",
      },
      {
        questionAr:
          "ما الفائدة الرئيسية من استخدام `@dataclass(slots=True)` في Python 3.12+؟",
        questionEn:
          "What is the main benefit of `@dataclass(slots=True)` in Python 3.12+?",
        optionsAr: [
          "يجعل جميع الكائنات غير قابلة للتغيير تلقائيًا.",
          "يحوّل جميع الحقول إلى أعداد صحيحة.",
          "يفعّل التخزين المؤقت `lru_cache` على كل الدوال.",
          "يُزيل قاموس `__dict__` من كل نسخة فيُقلّل استهلاك الذاكرة ويسرّع الوصول للسمات.",
        ],
        optionsEn: [
          "Makes every instance immutable automatically.",
          "Converts all field types to integers.",
          "Enables `lru_cache` on every method.",
          "Eliminates the per-instance `__dict__`, reducing memory usage and speeding up attribute access.",
        ],
        answer: 3,
        explanationAr:
          "`slots=True` يولّد `__slots__` تلقائيًا، مما يوفّر ذاكرة لكل كائن عند إنشاء أعداد كبيرة من السجلات.",
        explanationEn:
          "`slots=True` automatically defines `__slots__`, saving substantial memory when creating many instances.",
      },
      {
        questionAr:
          "أيّ عملية تبرز فيها أفضلية `collections.deque` على `list` في التعقيد الزمني؟",
        questionEn:
          "For which operation does `collections.deque` outperform `list` in Big-O time complexity?",
        optionsAr: [
          "الوصول إلى عنصر في منتصف التسلسل `c[n // 2]`.",
          "الإزالة أو الإضافة من الطرف الأيسر (`popleft()` / `appendleft()` بزمن `O(1)`).",
          "الفرز المستقر `sorted()`.",
          "اختبار الانتماء `x in c`.",
        ],
        optionsEn: [
          "Indexing an element in the middle `c[n // 2]`.",
          "Removing or adding at the left end (`popleft()` / `appendleft()` in `O(1)`).",
          "Stable sorting with `sorted()`.",
          "Membership testing `x in c`.",
        ],
        answer: 1,
        explanationAr:
          "في `list` تتطلب `pop(0)` إزاحة جميع المؤشّرات بتكلفة `O(n)`، بينما تُنفّذ `deque.popleft()` بتكلفة `O(1)`.",
        explanationEn:
          "On a `list`, `pop(0)` shifts every remaining pointer in `O(n)`, whereas `deque.popleft()` runs in `O(1)`.",
      },
    ],
  },
];
