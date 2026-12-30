import type { CourseLesson } from "@/data/course-types";

export const javaUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "java-jdbc-sql-security",
    titleAr: "قواعد البيانات JDBC والأمن",
    titleEn: "Databases with JDBC and Security",
    summaryAr:
      "فهم معمارية JDBC في Java 21 لربط التطبيقات بقواعد البيانات العلائقية عبر Connection وPreparedStatement لمنع حقن SQL، وإدارة المعاملات (Transactions) بـ setAutoCommit(false) وcommit وrollback، وإغلاق الموارد تلقائيًا بـ try-with-resources، ومفاهيم تجميع الاتصالات (Connection Pooling)، وتحميل بيانات الاعتماد من متغيرات البيئة فقط.",
    summaryEn:
      "Master Java 21 JDBC architecture for connecting to relational databases safely using Connection and PreparedStatement to prevent SQL injection, managing transactions with setAutoCommit(false), commit, and rollback, releasing resources automatically with try-with-resources, understanding connection pooling concepts, and loading credentials strictly from environment variables.",
    duration: "105 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.sql/java/sql/package-summary.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان أساسيات لغة SQL (SELECT وINSERT وUPDATE وDELETE والمفاتيح الأساسية والأجنبية).",
      "فهم معالجة الاستثناءات في Java وتقنية try-with-resources مع واجهة AutoCloseable.",
      "معرفة أساسية باستخدام متغيرات البيئة عبر System.getenv في تطبيقات الخلفية.",
    ],
    prerequisitesEn: [
      "Solid familiarity with SQL fundamentals (SELECT, INSERT, UPDATE, DELETE, primary and foreign keys).",
      "Understanding of Java exception handling and try-with-resources with AutoCloseable.",
      "Basic knowledge of reading environment variables via System.getenv in backend applications.",
    ],
    objectivesAr: [
      "إنشاء اتصال قاعدة بيانات آمن عبر قراءة عنوان الاتصال وبيانات الاعتماد من متغيرات البيئة دون تضمين أي أسرار في الشيفرة.",
      "كتابة استعلامات مُعاملية (Parameterized Queries) باستخدام PreparedStatement لمنع هجمات حقن SQL بشكل جذري.",
      "إدارة المعاملات المتعددة الخطوات باستخدام setAutoCommit(false) وcommit() وrollback() لضمان ذرية البيانات (Atomicity).",
      "ضمان عدم تسريب الاتصالات أو المؤشرات باستخدام try-with-resources مع Connection وPreparedStatement وResultSet.",
      "شرح دور مجمّع الاتصالات (Connection Pool) ومخاطر فتح اتصال TCP جديد مع كل طلب في الأنظمة الإنتاجية.",
    ],
    objectivesEn: [
      "Open database connections securely by reading JDBC URLs and credentials from environment variables with zero hardcoded secrets.",
      "Write parameterized queries with PreparedStatement to prevent SQL injection attacks at the protocol level.",
      "Coordinate multi-step transactions using setAutoCommit(false), commit(), and rollback() to guarantee atomicity.",
      "Prevent connection and cursor leaks by wrapping Connection, PreparedStatement, and ResultSet in try-with-resources.",
      "Explain why production services rely on connection pools instead of opening a fresh TCP connection per request.",
    ],
    explanationAr: [
      "تُوفّر واجهة `java.sql` (المعروفة بـ `JDBC`) طبقة تجريد قياسية في Java 21 للتواصل مع قواعد البيانات العلائقية مثل PostgreSQL وMySQL وH2 عبر برامج تشغيل (Drivers) مخصصة. يفصل هذا التصميم منطق التطبيق عن تفاصيل البروتوكول الداخلي لكل محرك قاعدة بيانات، مع الحفاظ على تحكم دقيق في الاستعلامات والمعاملات والأداء.",
      "يمثّل التعامل المباشر مع SQL مسؤولية أمنية عالية؛ فدمج مدخلات المستخدم النصية داخل نص الاستعلام عبر `+` يفتح باب **حقن SQL (SQL Injection)**، وهو من أخطر الثغرات التي قد تسمح بقراءة أو حذف كامل بيانات النظام. يعالج `PreparedStatement` هذه المشكلة عبر فصل هيكل الاستعلام عن قيم المعاملات، بحيث يُرسل النص المترجم وتُمرَّر القيم عبر دوال مُنمَّطة مثل `setString` و`setLong`.",
      "في العمليات التجارية التي تتضمن أكثر من تعديل — مثل تحويل رصيد بين حسابين أو إنشاء طلب وخصم الكمية من المخزون — لا يكفي نجاح استعلام واحد فقط. يجب تجميع الخطوات داخل **معاملة (Transaction)** واحدة عبر إيقاف الحفظ التلقائي `setAutoCommit(false)`، ثم استدعاء `commit()` عند اكتمال جميع الخطوات، أو `rollback()` فور حدوث أي خطأ لضمان بقاء قاعدة البيانات في حالة متسقة.",
      "إلى جانب صحة الاستعلامات والمعاملات، تُعد إدارة الموارد وأمن الأسرار ركيزتين لا غنى عنهما. فكل كائن `Connection` أو `Statement` أو `ResultSet` يحجز موارد على مستوى التطبيق والخادم، ولهذا يجب إغلاقه دائمًا عبر `try-with-resources`. كما تُحمَّل بيانات الدخول من متغيرات البيئة فقط (`DB_URL` و`DB_USER` و`DB_PASSWORD`) وتُدار في الإنتاج عبر **مجمّع اتصالات (Connection Pool)** مثل HikariCP.",
    ],
    explanationEn: [
      "The `java.sql` API (commonly known as `JDBC`) provides a standard Java 21 abstraction for talking to relational databases such as PostgreSQL, MySQL, and H2 through vendor-supplied drivers. It decouples application code from wire-protocol specifics while preserving fine-grained control over SQL execution, transactions, and performance.",
      "Working directly with SQL carries serious security responsibility. Concatenating untrusted user input into a SQL string with `+` introduces **SQL Injection**, one of the most destructive vulnerability classes capable of exposing or wiping an entire database. `PreparedStatement` prevents this structurally by separating the SQL template from bound parameter values via typed setters such as `setString` and `setLong`.",
      "Business workflows that execute multiple writes—such as transferring funds between two accounts or creating an order while reserving inventory—cannot tolerate partial completion. They must execute inside an explicit **transaction** by calling `setAutoCommit(false)`, committing only when every step succeeds with `commit()`, and reverting everything with `rollback()` upon any failure.",
      "Beyond query safety and atomicity, resource lifecycle management and secret hygiene are mandatory in production. Every `Connection`, `Statement`, and `ResultSet` holds sockets and server cursors and must be closed automatically with `try-with-resources`. Credentials are loaded exclusively from environment variables (`DB_URL`, `DB_USER`, `DB_PASSWORD`), and real services reuse connections through a **connection pool** such as HikariCP.",
    ],
    sections: [
      {
        title: {
          ar: "إنشاء اتصال آمن عبر متغيرات البيئة وtry-with-resources",
          en: "Secure Connection Setup with Environment Variables and try-with-resources",
        },
        paragraphs: {
          ar: [
            "لا يجوز مطلقًا كتابة عنوان قاعدة البيانات أو اسم المستخدم أو كلمة المرور داخل الشيفرة المصدرية أو إرسالها إلى مستودع Git. استخدم دالة مساعدة تقرأ متغيرات البيئة عبر `System.getenv` وتتحقق من وجودها فورًا قبل محاولة الاتصال، مما يحقق مبدأ الفشل المبكر (Fail-Fast) دون طباعة قيمة السر في رسالة الخطأ.",
            "يُغلّف `try-with-resources` كائنات `Connection` و`PreparedStatement` و`ResultSet` لأن جميعها تنفّذ واجهة `AutoCloseable`. عند الخروج من الكتلة — سواء بنجاح أو بسبب استثناء — تُغلق Java الموارد تلقائيًا بترتيب عكسي لمنع استنزاف اتصالات الخادم.",
          ],
          en: [
            "Never hardcode database URLs, usernames, or passwords in source code or commit them to Git. Use a small configuration helper that reads values from `System.getenv` and validates their presence immediately so the service fails fast without ever logging secret values.",
            "Wrap `Connection`, `PreparedStatement`, and `ResultSet` inside `try-with-resources` because each implements `AutoCloseable`. Java guarantees they are closed in reverse declaration order whether the block completes normally or throws an exception, preventing connection leaks.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public record DbConfig(String url, String user, String password) {
    public static DbConfig fromEnv() {
        String url = requireEnv("DB_URL");
        String user = requireEnv("DB_USER");
        String password = requireEnv("DB_PASSWORD");
        return new DbConfig(url, user, password);
    }

    private static String requireEnv(String key) {
        String value = System.getenv(key);
        if (value == null || value.isBlank()) {
            throw new IllegalStateException("Missing required environment variable: " + key);
        }
        return value;
    }

    // تجاوز toString حتى لا تظهر كلمات المرور في السجلات أو تتبع المكدس
    @Override
    public String toString() {
        return "DbConfig[url=" + url + ", user=" + user + ", password=***]";
    }
}

public class SecureConnectionExample {
    public static void checkConnection() throws SQLException {
        DbConfig config = DbConfig.fromEnv();
        try (Connection conn = DriverManager.getConnection(
                config.url(), config.user(), config.password())) {
            System.out.println("Database reachable: " + conn.isValid(2));
        }
    }
}`,
          explanation: {
            ar: "يقرأ السجل `DbConfig` القيم الثلاث من متغيرات البيئة فقط، ويعيد تعريف `toString()` لإخفاء كلمة المرور حتى لو طُبع الكائن عن طريق الخطأ في السجلات.",
            en: "The `DbConfig` record loads all three credentials strictly from environment variables and overrides `toString()` so the password is masked even if the record is accidentally logged.",
          },
          expectedOutput: `Database reachable: true`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: الأسرار ورسائل الخطأ",
            en: "Security Alert: Secrets and Error Redaction",
          },
          body: {
            ar: "لا تطبع كلمة المرور أو رابط الاتصال الكامل إذا كان يحتوي على معاملات حساسة، ولا تُرجع رسالة `SQLException` الخام للمستخدم النهائي لأنها قد تكشف أسماء الجداول والأعمدة وبنية قاعدة البيانات الداخلية. سجّل التفاصيل فنيًا بمعرّف تتبّع (Trace ID) وأرجِع للمستخدم رسالة عامة آمنة.",
            en: "Never log passwords or full connection strings containing sensitive parameters, and never return raw `SQLException` messages to clients because they leak table names, column names, and schema details. Log technical details internally with a trace ID and return a generic safe message to the caller.",
          },
        },
      },
      {
        title: {
          ar: "PreparedStatement ومنع حقن SQL جذريًا",
          en: "PreparedStatement and Preventing SQL Injection",
        },
        paragraphs: {
          ar: [
            "يعتمد `PreparedStatement` على علامات الاستفهام `?` كعناصر نائبة (Placeholders) داخل نص SQL الثابت. عندما يستدعي المبرمج `stmt.setString(1, email)`، تُرسل القيمة كبيانات منفصلة عن بنية الأمر، لذلك حتى لو أدخل المهاجم نصًا مثل `' OR '1'='1` فستعامله قاعدة البيانات كنص بريد إلكتروني حرفي لا كشرط منطقي.",
            "بالإضافة إلى الحماية الأمنية، يُتيح `PreparedStatement` لمحرك قاعدة البيانات إعادة استخدام خطة التنفيذ (Execution Plan) عند تكرار نفس الاستعلام بقيم مختلفة، كما يوفّر خيار `Statement.RETURN_GENERATED_KEYS` لاسترجاع المفتاح الأساسي المُولّد تلقائيًا بعد عمليات `INSERT`.",
          ],
          en: [
            "`PreparedStatement` uses `?` placeholders inside a static SQL template. When you call `stmt.setString(1, email)`, the value is bound strictly as data separate from the SQL syntax tree—so even malicious input like `' OR '1'='1` is searched literally rather than altering the query logic.",
            "Beyond security, `PreparedStatement` lets the database cache and reuse query execution plans across repeated calls, and supports `Statement.RETURN_GENERATED_KEYS` to retrieve auto-generated primary keys right after an `INSERT`.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.Optional;

public record StudentRow(long id, String fullName, String email) {}

public class StudentJdbcQueries {
    public Optional<StudentRow> findByEmail(Connection conn, String email) throws SQLException {
        String sql = "SELECT id, full_name, email FROM students WHERE email = ?";
        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, email);
            try (ResultSet rs = stmt.executeQuery()) {
                if (!rs.next()) {
                    return Optional.empty();
                }
                return Optional.of(new StudentRow(
                        rs.getLong("id"),
                        rs.getString("full_name"),
                        rs.getString("email")
                ));
            }
        }
    }

    public long insertStudent(Connection conn, String fullName, String email) throws SQLException {
        String sql = "INSERT INTO students (full_name, email) VALUES (?, ?)";
        try (PreparedStatement stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {
            stmt.setString(1, fullName);
            stmt.setString(2, email);
            stmt.executeUpdate();
            try (ResultSet keys = stmt.getGeneratedKeys()) {
                if (keys.next()) {
                    return keys.getLong(1);
                }
                throw new SQLException("Insert succeeded but no generated key was returned.");
            }
        }
    }
}`,
          explanation: {
            ar: "نلاحظ أن ترقيم المعاملات في `PreparedStatement` يبدأ من `1` وليس `0`، وأن `ResultSet` مُغلف بدوره داخل `try-with-resources` لضمان إغلاقه فور انتهاء القراءة.",
            en: "Notice that JDBC parameter indices start at `1` (not `0`), and each `ResultSet` is wrapped in its own `try-with-resources` block so cursors are released immediately.",
          },
          expectedOutput: `Inserted ID: 42
Found: StudentRow[id=42, fullName=Nadia Hassan, email=nadia@sanad.edu]`,
        },
        table: {
          title: {
            ar: "مقارنة بين Statement وPreparedStatement",
            en: "Statement vs PreparedStatement Comparison",
          },
          headers: {
            ar: ["المعيار", "Statement (دمج نصي)", "PreparedStatement (مُعاملي)"],
            en: ["Criterion", "Statement (String Concatenation)", "PreparedStatement (Parameterized)"],
          },
          rows: [
            {
              cellsAr: ["مقاومة حقن SQL", "ضعيف جدًا عند وجود مدخلات مستخدم", "آمن بنيويًا لأن القيم مفصولة عن النص"],
              cellsEn: ["SQL Injection Safety", "Vulnerable whenever user input is included", "Structurally safe; values are bound separately"],
            },
            {
              cellsAr: ["إعادة استخدام خطة التنفيذ", "يُحلَّل الاستعلام في كل مرة", "يمكن لقاعدة البيانات تخزين الخطة وإعادة استخدامها"],
              cellsEn: ["Query Plan Reuse", "Re-parsed on every execution", "Database can cache and reuse execution plans"],
            },
            {
              cellsAr: ["تحديد أنواع البيانات", "تحويل نصي يدوي معرض للأخطاء", "دوال مُنمَّطة (setInt, setString, setTimestamp)"],
              cellsEn: ["Type Handling", "Manual string formatting prone to bugs", "Typed setters (setInt, setString, setTimestamp)"],
            },
            {
              cellsAr: ["الاستخدام الموصى به", "أوامر DDL الثابتة فقط بلا مدخلات", "جميع استعلامات التطبيق الإنتاجية"],
              cellsEn: ["Recommended Use", "Static DDL only with zero user input", "All production application queries"],
            },
          ],
        },
      },
      {
        title: {
          ar: "المعاملات (Transactions): setAutoCommit وcommit وrollback",
          en: "Transactions: setAutoCommit, commit, and rollback",
        },
        paragraphs: {
          ar: [
            "افتراضيًا، يعمل كل اتصال JDBC بوضع `autoCommit = true`، أي أن كل استعلام يُثبَّت فورًا في قاعدة البيانات ولا يمكن التراجع عنه إذا فشل الاستعلام التالي. لتنفيذ عدة تعديلات كوحدة ذرية واحدة، يجب حفظ الوضع السابق ثم تعطيل الحفظ التلقائي عبر `conn.setAutoCommit(false)`.",
            "عند نجاح جميع الخطوات نستدعي `conn.commit()`. أما إذا وقع أي `SQLException` أو استثناء غير متوقع فنستدعي `conn.rollback()` داخل كتلة `catch`، ثم نُعيد قيمة `autoCommit` إلى وضعها الأصلي داخل `finally` — وهو أمر بالغ الأهمية عند استخدام مجمّع اتصالات حيث يُعاد استخدام نفس الاتصال لطلبات أخرى.",
          ],
          en: [
            "By default, JDBC connections run with `autoCommit = true`, meaning every SQL statement is committed immediately and cannot be undone if the next statement fails. To execute multiple updates as a single atomic unit, save the previous flag and call `conn.setAutoCommit(false)`.",
            "Call `conn.commit()` only after every step succeeds. If any `SQLException` or runtime failure occurs, call `conn.rollback()` inside `catch`, and restore the original `autoCommit` flag inside `finally`—especially critical when the connection belongs to a pool and will be reused by future requests.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class WalletTransferService {
    public void transfer(Connection conn, long fromAccountId, long toAccountId, BigDecimal amount)
            throws SQLException {
        if (amount.signum() <= 0) {
            throw new IllegalArgumentException("Transfer amount must be positive.");
        }
        if (fromAccountId == toAccountId) {
            throw new IllegalArgumentException("Source and destination accounts must differ.");
        }

        boolean previousAutoCommit = conn.getAutoCommit();
        conn.setAutoCommit(false);
        try {
            String debitSql = "UPDATE accounts SET balance = balance - ? WHERE id = ? AND balance >= ?";
            try (PreparedStatement debit = conn.prepareStatement(debitSql)) {
                debit.setBigDecimal(1, amount);
                debit.setLong(2, fromAccountId);
                debit.setBigDecimal(3, amount);
                if (debit.executeUpdate() != 1) {
                    throw new IllegalStateException("Insufficient balance or missing source account.");
                }
            }

            String creditSql = "UPDATE accounts SET balance = balance + ? WHERE id = ?";
            try (PreparedStatement credit = conn.prepareStatement(creditSql)) {
                credit.setBigDecimal(1, amount);
                credit.setLong(2, toAccountId);
                if (credit.executeUpdate() != 1) {
                    throw new IllegalStateException("Destination account not found.");
                }
            }

            conn.commit();
        } catch (SQLException | RuntimeException ex) {
            try {
                conn.rollback();
            } catch (SQLException rollbackEx) {
                ex.addSuppressed(rollbackEx);
            }
            throw ex;
        } finally {
            conn.setAutoCommit(previousAutoCommit);
        }
    }
}`,
          explanation: {
            ar: "التحقق من `balance >= ?` داخل جملة `UPDATE` نفسها يمنع حدوث سباق زمني (Race Condition) عند وصول طلبات تحويل متزامنة، وإرفاق استثناء التراجع عبر `addSuppressed` يحافظ على الخطأ الأصلي دون إخفائه.",
            en: "Checking `balance >= ?` directly in the `UPDATE` predicate avoids check-then-act race conditions under concurrency, while `ex.addSuppressed(rollbackEx)` preserves the root cause exception.",
          },
          expectedOutput: `Transaction committed: moved 150.00 from account 101 to account 202.`,
        },
      },
      {
        title: {
          ar: "مفاهيم تجميع الاتصالات (Connection Pooling) ومواجهة الأعطال",
          en: "Connection Pooling Concepts and Resilience",
        },
        paragraphs: {
          ar: [
            "إنشاء اتصال `DriverManager.getConnection(...)` جديد مع كل طلب HTTP عملية مكلفة جدًا؛ فهي تتطلب مصافحة TCP ومصافحة TLS ومصادقة مستخدم وتخصيص ذاكرة داخل خادم قاعدة البيانات. في التطبيقات الإنتاجية، يُستخدم `javax.sql.DataSource` مدعومًا بمجمّع اتصالات مثل **HikariCP** يحتفظ بعدد محدود من الاتصالات الجاهزة لإعارتها مؤقتًا لكل طلب.",
            "عند استدعاء `conn.close()` على اتصال مستعار من مجمّع، لا يُغلق اتصال TCP الفعلي، بل يُعاد فورًا إلى المجمّع ليكون متاحًا للطلب التالي. من الممارسات الأساسية تحديد مهلة الحصول على اتصال (`connectionTimeout`)، وحجم أقصى للمجمّع يتناسب مع عدد أنوية قاعدة البيانات، ومهلة تنفيذ للاستعلام (`stmt.setQueryTimeout`).",
          ],
          en: [
            "Opening a fresh `DriverManager.getConnection(...)` on every HTTP request is expensive: it performs a TCP handshake, TLS negotiation, authentication, and server-side backend allocation. Production services instead inject a `javax.sql.DataSource` backed by a pool such as **HikariCP** that maintains a bounded set of warm, reusable connections.",
            "Calling `conn.close()` on a pooled connection does not terminate the underlying TCP socket; it returns the connection to the pool for the next caller. Best practice sets explicit bounds for `connectionTimeout`, `maximumPoolSize` (sized carefully for database CPU cores rather than blindly high), and per-statement query timeouts (`stmt.setQueryTimeout`).",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import javax.sql.DataSource;

public class CourseCatalogRepository {
    private final DataSource dataSource;

    public CourseCatalogRepository(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    public int countPublishedCourses() throws SQLException {
        String sql = "SELECT COUNT(*) FROM courses WHERE published = TRUE";
        // إعادة الاتصال إلى تجمع DataSource تحدث تلقائيًا عند الخروج من الكتلة
        try (Connection conn = dataSource.getConnection();
             PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setQueryTimeout(5);
            try (ResultSet rs = stmt.executeQuery()) {
                return rs.next() ? rs.getInt(1) : 0;
            }
        }
    }
}`,
          explanation: {
            ar: "تعتمد طبقة المستودع على الواجهة القياسية `DataSource` بدلًا من `DriverManager`، مما يسهّل استبدال التنفيذ بمجمّع اتصالات في الإنتاج أو بقاعدة بيانات اختبارية في الاختبارات الآلية.",
            en: "Depending on the standard `DataSource` interface instead of `DriverManager` lets production wire a connection pool while tests substitute a lightweight or embedded database.",
          },
          expectedOutput: `Published courses: 12`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إهمال إغلاق ResultSet أو Connection خارج try-with-resources",
          en: "Forgetting to Close ResultSet or Connection Outside try-with-resources",
        },
        body: {
          ar: "استدعاء `conn.close()` في نهاية الدالة فقط دون `try-with-resources` يعني أن أي استثناء يحدث في المنتصف سيتجاوز سطر الإغلاق ويُسرّب الاتصال، فيتوقف التطبيق بعد نفاد سعة المجمّع (Pool Exhaustion).",
          en: "Calling `conn.close()` at the end of a method without `try-with-resources` leaks the connection whenever an exception is thrown mid-method, eventually causing pool exhaustion and total downtime.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "استخدام PreparedStatement مع دمج أسماء الأعمدة من المستخدم",
          en: "Concatenating Column Names into ORDER BY Even with PreparedStatement",
        },
        body: {
          ar: "علامات `?` تصلح للقيم فقط ولا تصلح لأسماء الجداول أو الأعمدة أو اتجاه الفرز (`ASC`/`DESC`). إذا سمحت للمستخدم باختيار عمود الفرز، تحقّق منه عبر قائمة بيضاء ثابتة (Allowlist) باستخدام `switch` أو `Map` قبل بناء جملة SQL.",
          en: "Placeholders (`?`) only bind data values, never table names, column names, or sort directions (`ASC`/`DESC`). When users choose a sort field, map the input strictly through a hardcoded allowlist before constructing the SQL string.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: فرز آمن بقائمة بيضاء (Allowlist)",
          en: "Exercise 1: Safe Sorting with an Allowlist",
        },
        prompt: {
          ar: "اكتب دالة تبني استعلام SELECT للبحث عن المهام وترتيبها حسب عمود واتجاه يختارهما المستخدم، مع منع أي حقن SQL في عبارة ORDER BY.",
          en: "Write a method that constructs a parameterized SELECT query for tasks sorted by a user-supplied column and direction while preventing SQL injection in the ORDER BY clause.",
        },
        requirements: {
          ar: [
            "تمرير حالة المهمة عبر معامل PreparedStatement.",
            "قصر عمود الفرز على القيم المسموحة فقط: created_at أو priority أو title.",
            "قصر اتجاه الفرز على ASC أو DESC فقط مع قيمة افتراضية آمنة.",
          ],
          en: [
            "Bind the task status filter using a PreparedStatement placeholder.",
            "Restrict the sort column strictly to: created_at, priority, or title.",
            "Restrict the sort direction strictly to ASC or DESC with a safe default.",
          ],
        },
        hint: {
          ar: "استخدم تعبير switch في Java 21 لتحويل المدخل النصي إلى ثابت آمن، وارمِ IllegalArgumentException لأي قيمة غير معروفة.",
          en: "Use a Java 21 switch expression to map user input to a known safe SQL identifier, throwing IllegalArgumentException for unrecognized keys.",
        },
        solution: {
          language: "java",
          code: `import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class SafeTaskSorter {
    public List<String> listTaskTitlesByStatus(
            Connection conn, String status, String sortBy, String direction) throws SQLException {
        String safeColumn = switch (sortBy == null ? "created_at" : sortBy) {
            case "created_at" -> "created_at";
            case "priority" -> "priority";
            case "title" -> "title";
            default -> throw new IllegalArgumentException("Unsupported sort column");
        };
        String safeDirection = "ASC".equalsIgnoreCase(direction) ? "ASC" : "DESC";

        String sql = "SELECT title FROM tasks WHERE status = ? ORDER BY "
                + safeColumn + " " + safeDirection;

        List<String> titles = new ArrayList<>();
        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, status);
            try (ResultSet rs = stmt.executeQuery()) {
                while (rs.next()) {
                    titles.add(rs.getString("title"));
                }
            }
        }
        return titles;
    }
}`,
          explanation: {
            ar: "تُمرَّر قيمة `status` عبر `?` بينما يُختار اسم العمود والاتجاه حصرًا من ثوابت شيفرة آمنة لا من نص المستخدم مباشرة.",
            en: "`status` is bound via `?`, and the identifier/direction tokens come strictly from trusted constants inside code rather than raw user input.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إدراج دفعي داخل معاملة واحدة (Batch Insert)",
          en: "Exercise 2: Transactional Batch Insert",
        },
        prompt: {
          ar: "نفّذ دالة تُدرج قائمة من وسوم المشاريع (Tags) باستخدام addBatch وexecuteBatch داخل معاملة واحدة بحيث يُلغى الإدراج بالكامل إذا فشل أي عنصر.",
          en: "Implement a method that inserts a list of project tags using addBatch and executeBatch inside a single transaction so the entire batch rolls back if any item fails.",
        },
        requirements: {
          ar: [
            "تعطيل autoCommit قبل بدء الدفعة وإعادته في finally.",
            "استدعاء rollback في حالة حدوث أي SQLException.",
            "تجاهل أي قائمة فارغة دون فتح معاملة غير ضرورية.",
          ],
          en: [
            "Disable autoCommit before the batch and restore it in finally.",
            "Call rollback on any SQLException.",
            "Return early if the input list is empty without starting a transaction.",
          ],
        },
        hint: {
          ar: "استخدم stmt.addBatch() داخل الحلقة ثم stmt.executeBatch() مرة واحدة قبل conn.commit().",
          en: "Call stmt.addBatch() inside the loop and execute once with stmt.executeBatch() before conn.commit().",
        },
        solution: {
          language: "java",
          code: `import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.List;

public class TagBatchImporter {
    public int insertAll(Connection conn, long projectId, List<String> tags) throws SQLException {
        if (tags.isEmpty()) {
            return 0;
        }
        String sql = "INSERT INTO project_tags (project_id, tag_name) VALUES (?, ?)";
        boolean previousAutoCommit = conn.getAutoCommit();
        conn.setAutoCommit(false);
        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            for (String tag : tags) {
                stmt.setLong(1, projectId);
                stmt.setString(2, tag.trim().toLowerCase());
                stmt.addBatch();
            }
            int[] results = stmt.executeBatch();
            conn.commit();
            return results.length;
        } catch (SQLException ex) {
            try {
                conn.rollback();
            } catch (SQLException rollbackEx) {
                ex.addSuppressed(rollbackEx);
            }
            throw ex;
        } finally {
            conn.setAutoCommit(previousAutoCommit);
        }
    }
}`,
          explanation: {
            ar: "تقلّل الدفعات (Batching) عدد الرحلات الشبكية إلى قاعدة البيانات، بينما تضمن المعاملة عدم بقاء نصف الوسوم فقط عند حدوث تعارض أو خطأ.",
            en: "Batching minimizes network round-trips, while the surrounding transaction guarantees all-or-nothing persistence if any row violates a constraint.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم PreparedStatement مع عناصر `?` دائمًا لأي استعلام يتضمن بيانات متغيرة لمنع حقن SQL.",
      "غلّف Connection وPreparedStatement وResultSet داخل try-with-resources لتفادي تسريب الموارد.",
      "ادمج التعديلات المترابطة في معاملة واحدة باستخدام setAutoCommit(false) وcommit وrollback مع إعادة الوضع الأصلي في finally.",
      "حمّل بيانات اعتماد قاعدة البيانات من متغيرات البيئة فقط ولا تطبع كلمات المرور أو أخطاء SQL الخام في الاستجابات.",
      "اعتمد على DataSource ومجمّع اتصالات مثل HikariCP في الأنظمة الإنتاجية بدلًا من فتح اتصال جديد مع كل طلب.",
    ],
    takeawaysEn: [
      "Always use PreparedStatement with `?` placeholders for variable query values to prevent SQL injection.",
      "Wrap Connection, PreparedStatement, and ResultSet in try-with-resources to eliminate resource leaks.",
      "Group related writes into a single transaction with setAutoCommit(false), commit, and rollback, restoring autoCommit in finally.",
      "Load database credentials strictly from environment variables and never expose passwords or raw SQL errors to clients.",
      "Use DataSource backed by a connection pool (e.g., HikariCP) in production instead of opening a TCP connection per request.",
    ],
    glossary: [
      {
        term: "JDBC",
        definition: {
          ar: "واجهة Java القياسية في الحزمة `java.sql` للتواصل مع قواعد البيانات العلائقية عبر برامج تشغيل متخصصة.",
          en: "The standard Java API in `java.sql` for communicating with relational databases through vendor drivers.",
        },
      },
      {
        term: "SQL Injection",
        definition: {
          ar: "ثغرة أمنية تحدث عند دمج مدخلات المستخدم مباشرة في نص SQL مما يسمح بتغيير منطق الاستعلام الأصلي.",
          en: "A vulnerability caused by concatenating untrusted input directly into SQL text, allowing attackers to alter query logic.",
        },
      },
      {
        term: "PreparedStatement",
        definition: {
          ar: "كائن استعلام مُسبق التحضير يفصل بنية أمر SQL عن قيم المعاملات لحماية التطبيق وتحسين الأداء.",
          en: "A precompiled SQL statement that separates query structure from bound parameter values for security and performance.",
        },
      },
      {
        term: "Transaction (المعاملة)",
        definition: {
          ar: "مجموعة عمليات قاعدة بيانات تُنفّذ كوحدة ذرية واحدة: إما أن تنجح جميعها (commit) أو يُتراجع عنها جميعها (rollback).",
          en: "A sequence of database operations executed as one atomic unit: either all succeed (commit) or all revert (rollback).",
        },
      },
      {
        term: "Connection Pool",
        definition: {
          ar: "مجمّع يُبقي عددًا محدودًا من اتصالات قاعدة البيانات المفتوحة لإعادة استخدامها بسرعة بين الطلبات المتزامنة.",
          en: "A cache of open database connections shared and reused across concurrent requests to avoid repeated handshake overhead.",
        },
      },
    ],
    code: `import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.Map;

/**
 * Self-contained simulation illustrating parameterized SQL binding
 * and environment-only configuration validation without requiring an external DB server.
 */
public class JdbcSecurityChecklistDemo {
    public static void main(String[] args) {
        String userInput = "ali@sanad.edu' OR '1'='1";
        String sqlTemplate = "SELECT id, full_name FROM students WHERE email = ?";

        System.out.println("Safe SQL template: " + sqlTemplate);
        System.out.println("Bound parameter [1]: \"" + userInput + "\" (treated strictly as literal data)");

        Map<String, String> mockEnv = Map.of(
                "DB_URL", "jdbc:postgresql://db.sanad.local:5432/academy",
                "DB_USER", "academy_app",
                "DB_PASSWORD", "loaded-from-env-not-source"
        );
        System.out.println("Config ready for user: " + mockEnv.get("DB_USER") + " (password masked: ***)");
        System.out.println("Transaction policy: autoCommit=false -> commit() on success, rollback() on error.");
    }

    // دالة مرجع تعرض استخدام JDBC حقيقي بـPreparedStatement وtry-with-resources.
    static String lookupName(Connection conn, String email) throws SQLException {
        String sql = "SELECT full_name FROM students WHERE email = ?";
        try (PreparedStatement stmt = conn.prepareStatement(sql)) {
            stmt.setString(1, email);
            try (ResultSet rs = stmt.executeQuery()) {
                return rs.next() ? rs.getString("full_name") : "NOT_FOUND";
            }
        }
    }
}`,
    quiz: [
      {
        questionAr: "ما السبب الرئيسي الذي يجعل `PreparedStatement` يمنع هجمات حقن SQL مقارنةً بالدمج النصي في `Statement`؟",
        questionEn: "What is the primary reason `PreparedStatement` prevents SQL injection compared to string concatenation with `Statement`?",
        optionsAr: [
          "يشفّر نص الاستعلام بالكامل باستخدام AES قبل إرساله للخادم.",
          "يفصل هيكل استعلام SQL عن قيم المعاملات المربوطة بحيث تُعامل المدخلات كبيانات فقط.",
          "يمنع تنفيذ أي جملة WHERE تحتوي على علامات اقتباس.",
          "يُغلق اتصال قاعدة البيانات تلقائيًا بعد كل استعلام.",
        ],
        optionsEn: [
          "It encrypts the entire SQL string using AES before sending it.",
          "It separates the SQL command structure from bound parameter values so inputs are treated strictly as data.",
          "It rejects any WHERE clause containing quotation marks.",
          "It closes the database connection automatically after every query.",
        ],
        answer: 1,
        explanationAr: "يفصل `PreparedStatement` قالب SQL عن القيم المُمررة عبر `setString` و`setLong`، فلا يمكن لقيمة المستخدم تغيير بنية الأمر.",
        explanationEn: "`PreparedStatement` binds parameter values separately from the parsed SQL template, so user input cannot alter query syntax.",
      },
      {
        questionAr: "لماذا يجب إعادة `autoCommit` إلى قيمته السابقة داخل كتلة `finally` بعد انتهاء معاملة يدوية؟",
        questionEn: "Why should `autoCommit` be restored to its previous value inside a `finally` block after a manual transaction?",
        optionsAr: [
          "لأن Java لا تسمح باستدعاء `commit()` دون ذلك.",
          "لأن الاتصال قد يكون مُستعارًا من مجمّع اتصالات (Pool) وسيُعاد استخدامه لطلبات أخرى تتوقع السلوك الافتراضي.",
          "لتحرير ذاكرة Garbage Collector فورًا.",
          "لتسريع استعلامات SELECT المستقبلية فقط.",
        ],
        optionsEn: [
          "Because Java forbids calling `commit()` otherwise.",
          "Because the connection may belong to a pool and be reused by subsequent callers expecting the default mode.",
          "To force immediate garbage collection.",
          "Only to speed up future SELECT queries.",
        ],
        answer: 1,
        explanationAr: "إعادة حالة الاتصال تمنع تسرب حالة `autoCommit=false` إلى طلبات لاحقة تستعير نفس الاتصال من المجمّع.",
        explanationEn: "Restoring connection state prevents leaking `autoCommit=false` into unrelated requests that reuse the same pooled connection.",
      },
      {
        questionAr: "أيُّ ممارسة هي الأصح للتعامل مع اسم عمود الفرز (`ORDER BY`) القادم من طلب المستخدم؟",
        questionEn: "Which practice is correct for handling a user-supplied `ORDER BY` column name?",
        optionsAr: [
          "تمرير اسم العمود عبر `stmt.setString(1, sortColumn)` مباشرةً.",
          "دمجه مباشرة داخل نص SQL بعد إزالة المسافات.",
          "مطابقته ضد قائمة بيضاء ثابتة (Allowlist) داخل الشيفرة ورفض أي قيمة أخرى.",
          "تشفيره بـ Base64 قبل إضافته إلى الاستعلام.",
        ],
        optionsEn: [
          "Bind the column name using `stmt.setString(1, sortColumn)`.",
          "Concatenate it directly into SQL after trimming spaces.",
          "Validate it against a hardcoded allowlist in code and reject anything else.",
          "Base64-encode it before appending to the query.",
        ],
        answer: 2,
        explanationAr: "لا تعمل معاملات `?` مع المعرّفات (أسماء الأعمدة والجداول)، لذا يجب استخدام قائمة بيضاء ثابتة.",
        explanationEn: "JDBC `?` placeholders cannot bind SQL identifiers such as column names, so a strict allowlist is required.",
      },
      {
        questionAr: "ماذا يحدث فعليًا عند استدعاء `conn.close()` على اتصال حصلت عليه من مجمّع اتصالات (Connection Pool)؟",
        questionEn: "What actually happens when `conn.close()` is called on a connection obtained from a connection pool?",
        optionsAr: [
          "يُغلق مقبس TCP نهائيًا ويُحذف من الخادم.",
          "تُلغى جميع المعاملات السابقة التي تم تثبيتها بـ commit.",
          "يُعاد الاتصال إلى المجمّع ليكون متاحًا للطلب التالي دون إعادة المصافحة.",
          "يُرمى استثناء UnsupportedOperationException.",
        ],
        optionsEn: [
          "The underlying TCP socket is permanently closed on the server.",
          "All previously committed transactions are rolled back.",
          "The connection is returned to the pool to be reused by the next caller without a new handshake.",
          "An UnsupportedOperationException is thrown.",
        ],
        answer: 2,
        explanationAr: "تُعيد طبقة المجمّع تغليف `close()` لتُعيد الاتصال إلى حالة الخمول داخل المجمّع بدلًا من قطعه عن الخادم.",
        explanationEn: "Pools wrap `close()` so the connection is returned to the idle pool for reuse rather than physically disconnected.",
      },
    ],
  },
  {
    slug: "java-testing-junit5-quality",
    titleAr: "الاختبارات الآلية بـ JUnit 5 وجودة الشيفرة",
    titleEn: "Automated Testing with JUnit 5 and Code Quality",
    summaryAr:
      "بناء اختبارات وحدة وتكامل موثوقة باستخدام JUnit 5 عبر التعليقات التوضيحية @Test و@DisplayName و@ParameterizedTest، والتوكيدات الدقيقة assertEquals وassertThrows وassertAll، وتطبيق نمط AAA (Arrange-Act-Assert)، وعزل التبعيات ببدائل الاختبار (Fakes وStubs)، وقياس التغطية ذات المعنى.",
    summaryEn:
      "Build reliable automated tests with JUnit 5 using @Test, @DisplayName, and @ParameterizedTest; expressive assertions (assertEquals, assertThrows, assertAll); the Arrange-Act-Assert (AAA) pattern; isolating dependencies with fakes and stubs; and focusing on meaningful branch and behavior coverage.",
    duration: "95 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/AssertionError.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان كتابة الأصناف والواجهات (Interfaces) والاستثناءات في Java 21.",
      "فهم حقن التبعيات البسيط عبر المُنشئ (Constructor Injection).",
      "معرفة أساسية ببنية مشروع Maven أو Gradle لإضافة تبعية JUnit 5.",
    ],
    prerequisitesEn: [
      "Comfort writing Java 21 classes, interfaces, records, and exceptions.",
      "Understanding of simple constructor-based dependency injection.",
      "Basic familiarity with Maven or Gradle project layout for test dependencies.",
    ],
    objectivesAr: [
      "كتابة اختبارات وحدة واضحة ومستقلة باستخدام @Test و@DisplayName ودورة حياة @BeforeEach.",
      "تطبيق نمط Arrange-Act-Assert (AAA) لتحسين قابلية القراءة وتحديد سبب الفشل بسرعة.",
      "اختبار الحالات الحدية والمدخلات المتعددة بكفاءة عبر @ParameterizedTest مع @ValueSource و@CsvSource.",
      "التحقق من الاستثناءات المتوقعة وتجميع عدة توكيدات معًا باستخدام assertThrows وassertAll.",
      "عزل الطبقات الخارجية مثل قواعد البيانات والوقت والشبكة باستخدام Fakes وStubs للحصول على اختبارات سريعة وحتمية.",
    ],
    objectivesEn: [
      "Author clear, isolated unit tests using @Test, @DisplayName, and @BeforeEach lifecycle hooks.",
      "Apply the Arrange-Act-Assert (AAA) pattern to keep tests readable and failure causes obvious.",
      "Verify edge cases across many inputs cleanly with @ParameterizedTest, @ValueSource, and @CsvSource.",
      "Validate expected exceptions and group related checks with assertThrows and assertAll.",
      "Isolate external dependencies (databases, clocks, networks) with lightweight fakes and stubs for fast, deterministic tests.",
    ],
    explanationAr: [
      "الاختبارات الآلية ليست خطوة تكميلية بعد إنهاء المشروع، بل هي شبكة أمان هندسية تسمح بتطوير الشيفرة وإعادة هيكلتها بثقة دون كسر السلوك السابق. يُعد **JUnit 5** (المكوّن من Platform وJupiter وVintage) الإطار القياسي للاختبار في Java 21 بفضل واجهته النظيفة ودعمه الممتاز للاختبارات المُعاملية والتنظيم الهرمي.",
      "يمتاز الاختبار الجيد بخاصيتين محوريتين: **الحتمية (Determinism)** أي أنه يعطي النتيجة نفسها في كل مرة يُشغَّل فيها بغض النظر عن الترتيب أو الوقت أو الشبكة، و**الوضوح** أي أن رسالة الفشل تخبرك فورًا ما السلوك الذي انكسر ولماذا. لهذا يُنصح بتنظيم كل اختبار وفق نمط **AAA**: تهيئة البيانات (Arrange)، ثم تنفيذ الفعل الواحد (Act)، ثم التحقق من النتيجة (Assert).",
      "بدلًا من نسخ ولصق اختبار واحد عشر مرات لقيم إدخال مختلفة، يقدّم JUnit 5 التعليق التوضيحي `@ParameterizedTest` الذي يشغّل المنطق نفسه على مجموعة بيانات مع `@ValueSource` أو `@CsvSource`. كما يتيح `assertAll` فحص جميع خصائص الكائن الناتج دفعة واحدة دون التوقف عند أول فشل.",
      "عند اختبار منطق الأعمال الذي يعتمد على مستودع بيانات أو خدمة بريد إلكتروني، لا نُشغّل قاعدة بيانات حقيقية في اختبارات الوحدة. نُحقن واجهة (Interface) ثم نُمرر في الاختبار **Fake** بسيطًا في الذاكرة أو **Stub** يُرجع قيمة محددة، مما يجعل تشغيل مئات الاختبارات يستغرق أجزاء من الثانية.",
    ],
    explanationEn: [
      "Automated tests are not an afterthought once code is written—they are the engineering safety net that lets teams refactor and add features without regressions. **JUnit 5** (comprising Platform, Jupiter, and Vintage) is the standard testing framework for Java 21 thanks to its clean annotations, lambda-friendly assertions, and parameterized test engine.",
      "Great unit tests share two defining traits: **determinism** (identical results regardless of run order, clock time, or network health) and **clarity** (failure messages pinpoint the broken contract immediately). Structuring each test with **AAA**—Arrange inputs, Act on one behavior, Assert the outcome—enforces that clarity.",
      "Instead of copy-pasting the same test method for a dozen edge cases, JUnit 5 provides `@ParameterizedTest` paired with `@ValueSource` or `@CsvSource`. Meanwhile, `assertAll` evaluates multiple assertions together so you see every mismatch in a single run instead of fixing them one by one.",
      "When business logic collaborates with a database repository or email gateway, unit tests should never hit live infrastructure. By injecting an interface via the constructor, tests can pass a tiny in-memory **fake** or canned **stub**, keeping hundreds of tests executing in milliseconds.",
    ],
    sections: [
      {
        title: {
          ar: "بنية الاختبار بـ @Test و@DisplayName ونمط AAA",
          en: "Test Structure with @Test, @DisplayName, and the AAA Pattern",
        },
        paragraphs: {
          ar: [
            "يُشير `@Test` إلى دالة اختبار مستقلة، ويوفّر `@DisplayName` وصفًا بشريًا واضحًا يظهر في تقارير البناء وبيئات التطوير بدلًا من أسماء الدوال الطويلة. في JUnit 5 يُنشئ الإطار نسخة جديدة من صنف الاختبار لكل دالة اختبار افتراضيًا، مما يقلل تسرّب الحالة بين الاختبارات.",
            "قسّم جسم كل اختبار بصريًا إلى ثلاث مراحل: `Arrange` لإعداد المدخلات والكائن تحت الاختبار، `Act` لاستدعاء الدالة المستهدفة مرة واحدة، و`Assert` للتحقق من القيمة المرجعة أو الأثر المتوقع. تجنّب خلط الشروط `if` أو الحلقات المعقدة داخل الاختبار نفسه.",
          ],
          en: [
            "`@Test` marks an independent test method, while `@DisplayName` gives test reports and IDEs a human-readable behavior specification. By default, JUnit 5 instantiates a fresh test class instance per test method, preventing accidental state leakage between tests.",
            "Visually divide every test into three phases: `Arrange` sets up inputs and the unit under test, `Act` invokes the target behavior once, and `Assert` verifies the return value or observable state. Avoid embedding conditional branches or complex loops inside test bodies.",
          ],
        },
        code: {
          language: "java",
          snippet: `import static org.junit.jupiter.api.Assertions.assertAll;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.math.BigDecimal;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

record PriceSummary(BigDecimal subtotal, BigDecimal discount, BigDecimal total) {}

class DiscountCalculator {
    PriceSummary applyPercent(BigDecimal subtotal, int percent) {
        if (subtotal.signum() < 0) {
            throw new IllegalArgumentException("Subtotal cannot be negative");
        }
        if (percent < 0 || percent > 100) {
            throw new IllegalArgumentException("Percent must be between 0 and 100");
        }
        BigDecimal discount = subtotal.multiply(BigDecimal.valueOf(percent))
                .divide(BigDecimal.valueOf(100));
        return new PriceSummary(subtotal, discount, subtotal.subtract(discount));
    }
}

class DiscountCalculatorTest {
    private DiscountCalculator calculator;

    @BeforeEach
    void setUp() {
        calculator = new DiscountCalculator();
    }

    @Test
    @DisplayName("Applies 20% discount accurately and preserves subtotal")
    void appliesTwentyPercentDiscount() {
        // التجهيز (Arrange)
        BigDecimal subtotal = new BigDecimal("200.00");

        // التنفيذ (Act)
        PriceSummary result = calculator.applyPercent(subtotal, 20);

        // التحقق (Assert)
        assertAll("price summary",
                () -> assertEquals(new BigDecimal("200.00"), result.subtotal()),
                () -> assertEquals(new BigDecimal("40.00"), result.discount()),
                () -> assertEquals(new BigDecimal("160.00"), result.total())
        );
    }

    @Test
    @DisplayName("Rejects discount percentages outside 0..100")
    void rejectsInvalidPercentage() {
        // التجهيز (Arrange)
        BigDecimal subtotal = new BigDecimal("100.00");

        // التنفيذ والتحقق (Act & Assert)
        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> calculator.applyPercent(subtotal, 150)
        );
        assertEquals("Percent must be between 0 and 100", ex.getMessage());
    }
}`,
          explanation: {
            ar: "تُظهر الدالة الأولى فائدة `assertAll` في فحص ثلاث قيم مرتبطة في تقرير واحد، وتُظهر الثانية كيفية التقاط الاستثناء المتوقع والتحقق من رسالته عبر `assertThrows`.",
            en: "The first test uses `assertAll` to report every mismatch inside a `PriceSummary` together, while the second uses `assertThrows` to verify both the exception type and message.",
          },
          expectedOutput: `DiscountCalculatorTest
  ✓ Applies 20% discount accurately and preserves subtotal (4 ms)
  ✓ Rejects discount percentages outside 0..100 (1 ms)`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تجنّب التوكيدات الفارغة أو المتأخرة",
            en: "Assert Behavior, Not Implementation Details",
          },
          body: {
            ar: "اختر الترتيب الصحيح لمعاملات `assertEquals(expected, actual)`؛ فوضع القيمة المتوقعة أولًا يجعل رسالة الفشل في JUnit 5 دقيقة وواضحة. كذلك اختبر العقد العام (Public Behavior) بدلًا من اختبار الحقول الخاصة حتى لا تتكسر اختباراتك مع كل إعادة هيكلة داخلية.",
            en: "Always keep the parameter order `assertEquals(expected, actual)` so failure diagnostics read accurately. Focus assertions on public contracts rather than private internals so refactoring stays frictionless.",
          },
        },
      },
      {
        title: {
          ar: "الاختبارات المُعاملية بـ @ParameterizedTest",
          en: "Parameterized Testing with @ParameterizedTest",
        },
        paragraphs: {
          ar: [
            "يُستخدم `@ParameterizedTest` عند التحقق من قاعدة عمل أو مدقق مدخلات أمام عدد كبير من القيم الصالحة وغير الصالحة (مثل الحالات الحدية: نص فارغ، مسافات فقط، طول أقصى، أو رموز غير مسموحة).",
            "مع `@ValueSource` نمرر قائمة قيم من نوع واحد (مثل `String` أو `int`). ومع `@CsvSource` نمرر صفوفًا كاملة من المدخلات والمخرجات المتوقعة، مما يُحوّل الاختبار إلى جدول حالات واضح يسهل مراجعته وتوسيعه.",
          ],
          en: [
            "Use `@ParameterizedTest` whenever a rule or validator must be exercised against many valid and invalid inputs—blank strings, boundary lengths, special characters, or negative numbers.",
            "`@ValueSource` feeds a single list of primitives or strings, while `@CsvSource` supplies rows of input/expected-output pairs, turning the test into a concise executable specification table.",
          ],
        },
        code: {
          language: "java",
          snippet: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

class UsernameValidator {
    boolean isValid(String username) {
        if (username == null) {
            return false;
        }
        String trimmed = username.trim();
        return trimmed.length() >= 3
                && trimmed.length() <= 20
                && trimmed.matches("^[a-zA-Z0-9_]+$");
    }
}

class UsernameValidatorTest {
    private final UsernameValidator validator = new UsernameValidator();

    @ParameterizedTest(name = "rejects invalid username: \"{0}\"")
    @ValueSource(strings = {"", "   ", "ab", "bad user", "user@mail", "a_very_long_username_123"})
    void rejectsInvalidUsernames(String input) {
        assertFalse(validator.isValid(input));
    }

    @ParameterizedTest(name = "{0} -> valid={1}")
    @CsvSource({
            "ali_99, true",
            "Nadia, true",
            "sanad_dev, true",
            "12, false",
            "drop;--table, false"
    })
    void validatesExpectedOutcomes(String input, boolean expected) {
        assertEquals(expected, validator.isValid(input));
    }
}`,
          explanation: {
            ar: "صيغة `name` في `@ParameterizedTest` تجعل كل حالة تظهر كسطر مستقل في تقرير الاختبار، بما في ذلك قيمة الإدخال التي تسببت في الفشل.",
            en: "The `name` template makes each dataset row appear as a distinct entry in the test report, immediately surfacing which input failed.",
          },
          expectedOutput: `UsernameValidatorTest
  ✓ rejects invalid username: ""
  ✓ rejects invalid username: "   "
  ✓ rejects invalid username: "ab"
  ✓ rejects invalid username: "bad user"
  ✓ ali_99 -> valid=true
  ✓ drop;--table -> valid=false`,
        },
      },
      {
        title: {
          ar: "عزل التبعيات باستخدام Fakes وStubs",
          en: "Isolating Dependencies with Fakes and Stubs",
        },
        paragraphs: {
          ar: [
            "إذا استدعت خدمة الأعمال مباشرةً `DriverManager.getConnection(...)` أو `Instant.now()`، يصبح اختبارها بطيئًا أو مرتبطًا بتوقيت النظام. الحل المعماري هو تعريف واجهة صغيرة (مثل `TaskRepository` أو `Clock`) وتمريرها عبر المُنشئ.",
            "يُقصد بـ **Fake** تنفيذ عامل وخفيف مخصص للاختبارات (مثل مستودع يعتمد على `HashMap` في الذاكرة)، بينما يُقصد بـ **Stub** بديل بسيط يُعيد قيمة ثابتة مُبرمجة مسبقًا (مثل ساعة ثابتة). لا تحتاج دائمًا لمكتبات Mocking معقدة عندما تكون الواجهات صغيرة وواضحة.",
          ],
          en: [
            "When a service directly calls `DriverManager.getConnection(...)` or `Instant.now()`, unit testing becomes slow and flaky. The architectural fix is injecting small interfaces (such as `TaskRepository` or `Clock`) through the constructor.",
            "A **fake** is a lightweight working implementation (such as an in-memory `HashMap`-backed repository), whereas a **stub** returns canned answers (such as a fixed `Clock`). When interfaces stay small and cohesive, plain Java fakes and stubs are often clearer and safer than heavy mocking frameworks.",
          ],
        },
        code: {
          language: "java",
          snippet: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.Test;

record AuditEntry(String actor, String action, Instant at) {}

interface AuditStore {
    void save(AuditEntry entry);
    Optional<AuditEntry> findLatest(String actor);
}

class InMemoryAuditStoreFake implements AuditStore {
    private final Map<String, AuditEntry> storage = new HashMap<>();

    @Override
    public void save(AuditEntry entry) {
        storage.put(entry.actor(), entry);
    }

    @Override
    public Optional<AuditEntry> findLatest(String actor) {
        return Optional.ofNullable(storage.get(actor));
    }
}

class AuditService {
    private final AuditStore store;
    private final Clock clock;

    AuditService(AuditStore store, Clock clock) {
        this.store = store;
        this.clock = clock;
    }

    void recordLogin(String actor) {
        store.save(new AuditEntry(actor, "LOGIN", clock.instant()));
    }
}

class AuditServiceTest {
    @Test
    void recordsLoginWithDeterministicTimestamp() {
        // التجهيز (Arrange)
        Instant fixedTime = Instant.parse("2026-05-01T10:00:00Z");
        Clock fixedClock = Clock.fixed(fixedTime, ZoneOffset.UTC);
        InMemoryAuditStoreFake fakeStore = new InMemoryAuditStoreFake();
        AuditService service = new AuditService(fakeStore, fixedClock);

        // التنفيذ (Act)
        service.recordLogin("nadia");

        // التحقق (Assert)
        Optional<AuditEntry> saved = fakeStore.findLatest("nadia");
        assertTrue(saved.isPresent());
        assertEquals(fixedTime, saved.get().at());
        assertEquals("LOGIN", saved.get().action());
    }
}`,
          explanation: {
            ar: "استخدام `Clock.fixed` كـ Stub مع `InMemoryAuditStoreFake` يجعل الاختبار حتميًا تمامًا في أي وقت وفي أي منطقة زمنية.",
            en: "Combining `Clock.fixed` as a stub with `InMemoryAuditStoreFake` makes the test 100% deterministic across time zones and machines.",
          },
          expectedOutput: `AuditServiceTest
  ✓ recordsLoginWithDeterministicTimestamp (2 ms)`,
        },
      },
      {
        title: {
          ar: "أداة المحاكاة الاحترافية Mockito: متى تحتاجها فعلًا؟",
          en: "The professional mocking tool Mockito: when do you actually need it?",
        },
        paragraphs: {
          ar: [
            "البدائل اليدوية (Fakes وStubs) تكفي غالبًا، لكن فرق Java الاحترافية تستخدم أيضًا مكتبة Mockito، وهي الأداة الأشهر لتوليد بديل (Mock) لواجهة دون كتابة صنف كامل: تضبط ما يعيده البديل عند استدعاء معين، وتتحقق أن خدمتك استدعته فعلًا. تحتاجها عندما تكون الواجهة كبيرة أو تريد التحقق من تفاعل محدد، لا في كل اختبار.",
            "في المثال التالي نبدأ سهلًا: واجهة صغيرة من دالة واحدة، وبديل Mockito يعيد سعرًا ثابتًا، ثم نتحقق من النتيجة ومن الاستدعاء. اقرأ الأسطر بالترتيب: (1) نستورد أدوات Mockito. (2) نعرّف واجهة التسعير. (3) ننشئ البديل. (4) نضبط رده بـ when وthenReturn. (5) نستدعيه ونتحقق بـ verify. لتشغيله أضف تبعية mockito-core إلى Maven أو Gradle بجانب JUnit 5.",
          ],
          en: [
            "Hand-written fakes and stubs often suffice, but professional Java teams also use the Mockito library, the best-known tool for generating a mock of an interface without writing a whole class: you set what the mock returns for a given call and verify your service actually called it. You need it when the interface is large or you must verify a specific interaction, not in every test.",
            "The example below starts easy: a one-method interface, a Mockito mock returning a fixed price, then assertions on the result and the call. Read line by line: (1) import Mockito tools. (2) define the pricing interface. (3) create the mock. (4) stub its answer with when and thenReturn. (5) call it and verify. To run it, add the mockito-core dependency to Maven or Gradle next to JUnit 5.",
          ],
        },
        code: {
          language: "java",
          snippet: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import org.junit.jupiter.api.Test;

interface PriceService {
    int priceOf(String item);
}

class PriceServiceTest {
    @Test
    void returnsStubbedPrice() {
        // (3) إنشاء البديل دون صنف حقيقي
        PriceService prices = mock(PriceService.class);
        // (4) ضبط الرد: سعر الكتاب 50 دائمًا في هذا الاختبار
        when(prices.priceOf("book")).thenReturn(50);
        // (5) التنفيذ والتحقق من النتيجة والاستدعاء
        assertEquals(50, prices.priceOf("book"));
        verify(prices).priceOf("book");
    }
}`,
          explanation: {
            ar: "شرح سطرًا سطرًا: mock يصنع بديلًا للواجهة، وwhen...thenReturn يعلّمه الرد، وassertEquals يتحقق من القيمة، وverify يتحقق أن الاستدعاء حدث فعلًا. لا قاعدة بيانات ولا شبكة في الاختبار، فهو سريع وحتمي.",
            en: "Line by line: mock creates a double of the interface, when...thenReturn teaches it the answer, assertEquals checks the value, and verify checks the call really happened. No database or network, so the test is fast and deterministic.",
          },
          expectedOutput: `PriceServiceTest
  \u2713 returnsStubbedPrice`,
        },
      },
      {
        title: {
          ar: "تغطية الشيفرة ذات المعنى وجودة مجموعة الاختبارات",
          en: "Meaningful Coverage and Test Suite Quality",
        },
        paragraphs: {
          ar: [
            "يُقيس عدد الأسطر المُنفَّذة (Line Coverage) فقط أي أسطر مرت بها الاختبارات، لكنه **لا يضمن** أنك تحققت من النتائج الصحيحة. يمكن أن تصل التغطية إلى 90% مع اختبارات بلا توكيدات فعلية أو تتجاهل مسارات الأخطاء.",
            "ركّز بدلًا من ذلك على **تغطية الفروع والسلوك (Branch & Behavior Coverage)**: اختبر المسار الطبيعي (Happy Path)، والحالات الحدية (الحد الأدنى والأقصى)، ورسائل الرفض والأخطاء، ومسارات الأمن مثل رفض المدخلات الخبيثة أو عدم كفاية الصلاحيات.",
          ],
          en: [
            "Line coverage only reports which lines executed during a test run—it **never proves** that assertions verified the right behavior. A suite can hit 90% line coverage while missing critical edge cases or lacking meaningful assertions.",
            "Optimize instead for **branch and behavior coverage**: exercise the happy path, boundary conditions (min/max/empty/null), rejection paths, and security invariants such as authorization checks and input validation.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة بين مؤشرات جودة الاختبارات",
            en: "Test Quality Metrics Comparison",
          },
          headers: {
            ar: ["المؤشر", "ماذا يقيس؟", "الحد أو القيد"],
            en: ["Metric", "What It Measures", "Limitation"],
          },
          rows: [
            {
              cellsAr: ["Line Coverage", "نسبة الأسطر التي نُفّذت أثناء الاختبار", "لا يثبت صحة المخرجات أو وجود توكيدات"],
              cellsEn: ["Line Coverage", "Percentage of lines executed during tests", "Does not prove assertions verify outputs"],
            },
            {
              cellsAr: ["Branch Coverage", "نسبة مسارات if/switch التي اختُبرت", "أكثر دقة لكنه لا يكشف الحالات المفقودة خارج الشيفرة"],
              cellsEn: ["Branch Coverage", "Percentage of if/switch branches covered", "Stronger, yet misses omitted requirements"],
            },
            {
              cellsAr: ["Mutation Score", "قدرة الاختبارات على كشف تعديلات صغيرة متعمدة", "أبطأ في التشغيل؛ يُستخدم في الوحدات الحرجة"],
              cellsEn: ["Mutation Score", "Ability of tests to catch deliberate small bugs", "Slower to run; best for critical domains"],
            },
            {
              cellsAr: ["Execution Speed", "الوقت الكلي لتشغيل مجموعة اختبارات الوحدة", "اختبارات بطيئة تجعل المطورين يتجنبون تشغيلها"],
              cellsEn: ["Execution Speed", "Total runtime of the unit test suite", "Slow suites discourage frequent execution"],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `// ملاحظات أوامر اختبار Maven Surefire وJUnit 5:
// 1. تشغيل كل الاختبارات:          mvn test
// 2. تشغيل صنف اختبار واحد:     mvn -Dtest=DiscountCalculatorTest test
// 3. مكافئ Gradle:      ./gradlew test
//
// في خطوط CI، أوقف البناء عند فشل أي اختبار وحدة
// وتتبّع اتجاهات تغطية الفروع في حزم النطاق الأساسية`,
          explanation: {
            ar: "تشغيل الاختبارات في مسار التكامل المستمر (CI) يضمن عدم دمج أي تعديل يكسر السلوك المتفق عليه.",
            en: "Running the suite in CI ensures no change merges if it violates an agreed behavioral contract.",
          },
          expectedOutput: `Tests run: 9, Failures: 0, Errors: 0, Skipped: 0 — BUILD SUCCESS`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على ترتيب تنفيذ الاختبارات",
          en: "Depending on Test Execution Order",
        },
        body: {
          ar: "مشاركة حقل `static` قابل للتعديل بين دوال `@Test` تجعل الاختبار ينجح عند تشغيله ضمن الصنف ويفشل عند تشغيله بمفرده. اجعل كل اختبار مستقلًا ويُنشئ حالته النظيفة داخل `@BeforeEach` أو محليًا.",
          en: "Sharing mutable `static` fields across `@Test` methods creates flaky order-dependent suites that pass together and fail in isolation. Keep every test independent with fresh local or `@BeforeEach` state.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "اختبار التوافه بدلًا من القواعد الحقيقية",
          en: "Chasing 100% Coverage by Testing Trivial Getters",
        },
        body: {
          ar: "كتابة اختبارات لدوال getter/setter أو `record` البسيطة يرفع الرقم دون حماية حقيقية. وجّه جهدك إلى قواعد التحقق، وحسابات الأعمال، وحالات الحدود، ومعالجة الأخطاء، وضوابط الأمن.",
          en: "Testing trivial getters or plain records inflates numbers without reducing risk. Focus test effort on validation rules, business calculations, edge cases, error handling, and security controls.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار مُعاملي لحاسبة رسوم الشحن",
          en: "Exercise 1: Parameterized Shipping Fee Tests",
        },
        prompt: {
          ar: "لديك قاعدة شحن: مجاني للطلبات >= 200، ورسوم 15 للطلبات من 100 إلى أقل من 200، ورسوم 25 لما دون 100، مع رفض المبالغ السالبة. اكتب اختبارين باستخدام JUnit 5 لتغطية جميع الفروع.",
          en: "Given a shipping rule: free for orders >= 200, 15 for orders in [100, 200), and 25 below 100 (negative totals rejected), write JUnit 5 tests covering all branches and boundary values.",
        },
        requirements: {
          ar: [
            "استخدام @ParameterizedTest مع @CsvSource للقيم الحدية (0 و99.99 و100 و199.99 و200 و500).",
            "استخدام assertThrows للتحقق من رفض القيم السالبة.",
          ],
          en: [
            "Use @ParameterizedTest with @CsvSource for boundary values (0, 99.99, 100, 199.99, 200, 500).",
            "Use assertThrows to verify negative totals are rejected.",
          ],
        },
        hint: {
          ar: "حوّل القيم من CSV إلى BigDecimal ثم قارن باستخدام `compareTo == 0` لتجنّب فروقات مقياس الأصفار العشرية.",
          en: "Parse CSV inputs into BigDecimal and compare with `compareTo == 0` or exact scale formatting.",
        },
        solution: {
          language: "java",
          code: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.math.BigDecimal;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class ShippingPolicy {
    BigDecimal feeFor(BigDecimal orderTotal) {
        if (orderTotal.signum() < 0) {
            throw new IllegalArgumentException("Order total cannot be negative");
        }
        if (orderTotal.compareTo(new BigDecimal("200")) >= 0) {
            return BigDecimal.ZERO;
        }
        if (orderTotal.compareTo(new BigDecimal("100")) >= 0) {
            return new BigDecimal("15");
        }
        return new BigDecimal("25");
    }
}

class ShippingPolicyTest {
    private final ShippingPolicy policy = new ShippingPolicy();

    @ParameterizedTest(name = "order={0} -> fee={1}")
    @CsvSource({
            "0.00, 25",
            "99.99, 25",
            "100.00, 15",
            "199.99, 15",
            "200.00, 0",
            "500.00, 0"
    })
    void calculatesBoundaryFees(String order, String expectedFee) {
        BigDecimal actual = policy.feeFor(new BigDecimal(order));
        assertEquals(0, new BigDecimal(expectedFee).compareTo(actual));
    }

    @Test
    void rejectsNegativeOrderTotal() {
        assertThrows(IllegalArgumentException.class,
                () -> policy.feeFor(new BigDecimal("-0.01")));
    }
}`,
          explanation: {
            ar: "اختُبرت جميع القيم الحدية الحساسة (`99.99`/`100.00` و`199.99`/`200.00` و`-0.01`) دون تكرار شيفرة الاختبار.",
            en: "Every critical boundary (`99.99`/`100.00`, `199.99`/`200.00`, and `-0.01`) is verified without duplicated test methods.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار خدمة إشعارات باستخدام Fake",
          en: "Exercise 2: Testing a Notification Service with a Fake",
        },
        prompt: {
          ar: "صمّم واجهة `MessageSender` وبديلًا داخل الذاكرة `RecordingSenderFake` يسجل الرسائل المُرسلة، ثم اكتب اختبارًا يتحقق من عدم إرسال أي إشعار عند تمرير بريد إلكتروني غير صالح.",
          en: "Define a `MessageSender` interface and an in-memory `RecordingSenderFake`, then write a test verifying that no message is dispatched when the recipient email is invalid.",
        },
        requirements: {
          ar: [
            "حقن `MessageSender` عبر المُنشئ في `WelcomeService`.",
            "التحقق من رمي استثناء `IllegalArgumentException` وبقاء قائمة الرسائل فارغة.",
          ],
          en: [
            "Inject `MessageSender` via constructor in `WelcomeService`.",
            "Assert that `IllegalArgumentException` is thrown and zero messages were recorded.",
          ],
        },
        hint: {
          ar: "أضف قائمة `List<String>` داخل `RecordingSenderFake` وتحقق من `sent.isEmpty()` بعد `assertThrows`.",
          en: "Keep a `List<String>` inside `RecordingSenderFake` and assert `sent.isEmpty()` after `assertThrows`.",
        },
        solution: {
          language: "java",
          code: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

interface MessageSender {
    void send(String to, String body);
}

class RecordingSenderFake implements MessageSender {
    final List<String> sentTo = new ArrayList<>();

    @Override
    public void send(String to, String body) {
        sentTo.add(to);
    }
}

class WelcomeService {
    private final MessageSender sender;

    WelcomeService(MessageSender sender) {
        this.sender = sender;
    }

    void welcome(String email) {
        if (email == null || !email.contains("@") || email.isBlank()) {
            throw new IllegalArgumentException("Invalid email address");
        }
        sender.send(email, "Welcome to Sanad Academy!");
    }
}

class WelcomeServiceTest {
    @Test
    void sendsWelcomeToValidEmail() {
        RecordingSenderFake fake = new RecordingSenderFake();
        WelcomeService service = new WelcomeService(fake);

        service.welcome("student@sanad.edu");

        assertEquals(List.of("student@sanad.edu"), fake.sentTo);
    }

    @Test
    void doesNotSendWhenEmailIsInvalid() {
        RecordingSenderFake fake = new RecordingSenderFake();
        WelcomeService service = new WelcomeService(fake);

        assertThrows(IllegalArgumentException.class, () -> service.welcome("invalid-email"));
        assertTrue(fake.sentTo.isEmpty());
    }
}`,
          explanation: {
            ar: "تتيح لنا القائمة الداخلية في `RecordingSenderFake` التحقق من عدم حدوث أي أثر جانبي غير مرغوب عند رفض المدخل.",
            en: "The recording fake verifies both the raised exception and the absence of any unwanted side effect.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظّم كل اختبار وفق نمط AAA (Arrange-Act-Assert) ليظل قصيرًا وواضحًا وسهل التشخيص عند الفشل.",
      "استخدم @DisplayName لوصف السلوك المطلوب، وassertAll لتجميع التوكيدات المترابطة في تقرير واحد.",
      "طبّق @ParameterizedTest مع @ValueSource و@CsvSource لتغطية الحالات الحدية دون تكرار الشيفرة.",
      "اعزل قواعد البيانات والوقت والشبكة خلف واجهات واستبدلها بـ Fakes وStubs لضمان اختبارات سريعة وحتمية.",
      "ركز على تغطية الفروع والسلوك وضوابط الأمن بدلًا من السعي الأعمى وراء نسبة أسطر مرتفعة.",
    ],
    takeawaysEn: [
      "Structure every test with AAA (Arrange-Act-Assert) so failures remain fast and obvious to diagnose.",
      "Use @DisplayName for behavior-focused names and assertAll to group related checks in a single report.",
      "Leverage @ParameterizedTest with @ValueSource and @CsvSource to cover edge cases without copy-paste.",
      "Isolate databases, clocks, and networks behind interfaces and swap in lightweight fakes and stubs.",
      "Prioritize branch, behavior, and security coverage over blindly chasing a line-coverage percentage.",
    ],
    glossary: [
      {
        term: "AAA Pattern",
        definition: {
          ar: "نمط كتابة الاختبار في ثلاث خطوات واضحة: التهيئة (Arrange)، التنفيذ (Act)، التحقق (Assert).",
          en: "A test layout separating setup (Arrange), execution (Act), and verification (Assert).",
        },
      },
      {
        term: "Fake",
        definition: {
          ar: "بديل اختباري خفيف وعامل (مثل مستودع في الذاكرة) يحل محل تبعية ثقيلة مثل قاعدة البيانات.",
          en: "A lightweight working substitute (e.g., an in-memory repository) replacing a heavy external dependency.",
        },
      },
      {
        term: "Stub",
        definition: {
          ar: "بديل اختباري يُعيد إجابات ثابتة ومحددة مسبقًا للتحكم في مسار الاختبار (مثل ساعة ثابتة).",
          en: "A test double returning predetermined answers to keep a test deterministic (e.g., a fixed clock).",
        },
      },
      {
        term: "Parameterized Test",
        definition: {
          ar: "اختبار يُنفّذ عدة مرات بالمنطق نفسه مع مجموعة مختلفة من المدخلات والمخرجات المتوقعة.",
          en: "A test method executed repeatedly with different input/expected-output datasets.",
        },
      },
      {
        term: "Branch Coverage",
        definition: {
          ar: "مقياس يبيّن نسبة المسارات الشرطية (if/switch) التي تم تنفيذها فعليًا أثناء الاختبارات.",
          en: "A metric measuring the fraction of conditional branches (if/switch) exercised by tests.",
        },
      },
    ],
    code: `import java.util.Objects;

/**
 * Runnable standalone demonstration of AAA test organization and assertion semantics
 * in plain Java 21 (no external JUnit JAR needed in a read-only snippet preview).
 */
public class JunitConceptsRunnableDemo {
    static int add(int a, int b) {
        return Math.addExact(a, b);
    }

    static void assertEqual(Object expected, Object actual, String displayName) {
        if (!Objects.equals(expected, actual)) {
            throw new AssertionError(displayName + " failed: expected=" + expected + ", actual=" + actual);
        }
        System.out.println("PASS: " + displayName);
    }

    public static void main(String[] args) {
        // التجهيز (Arrange)
        int a = 15;
        int b = 27;
        // التنفيذ (Act)
        int result = add(a, b);
        // التحقق (Assert)
        assertEqual(42, result, "adds two positive integers accurately");

        // مفهوم assertThrows
        try {
            add(Integer.MAX_VALUE, 1);
            throw new AssertionError("Expected ArithmeticException on overflow");
        } catch (ArithmeticException ex) {
            System.out.println("PASS: rejects integer overflow cleanly");
        }
    }
}`,
    quiz: [
      {
        questionAr: "ما الترتيب الصحيح لخطوات نمط AAA في اختبارات الوحدة؟",
        questionEn: "What is the correct sequence of phases in the AAA unit testing pattern?",
        optionsAr: [
          "Assert ثم Arrange ثم Act.",
          "Arrange ثم Act ثم Assert.",
          "Act ثم Assert ثم Arrange.",
          "Arrange ثم Assert ثم Act.",
        ],
        optionsEn: [
          "Assert, Arrange, Act.",
          "Arrange, Act, Assert.",
          "Act, Assert, Arrange.",
          "Arrange, Assert, Act.",
        ],
        answer: 1,
        explanationAr: "نُهيّئ المدخلات أولًا (Arrange)، ثم ننفّذ الفعل الواحد (Act)، ثم نتحقق من النتيجة (Assert).",
        explanationEn: "Tests first prepare inputs (Arrange), invoke one target action (Act), and finally verify outcomes (Assert).",
      },
      {
        questionAr: "ما الميزة الأساسية لاستخدام `assertAll` بدلًا من عدة استدعاءات `assertEquals` منفصلة متتالية؟",
        questionEn: "What is the main advantage of `assertAll` over sequential standalone `assertEquals` calls?",
        optionsAr: [
          "ينفّذ جميع التوكيدات ويُظهر كل الإخفاقات معًا في تقرير واحد بدل التوقف عند أول فشل.",
          "يجعل الاختبارات تعمل بالتوازي على جميع أنوية المعالج تلقائيًا.",
          "يتجاهل الاستثناءات إذا فشل توكيد واحد فقط.",
          "يعوّض عن الحاجة لـ @Test.",
        ],
        optionsEn: [
          "It executes every assertion and reports all failures together instead of stopping at the first mismatch.",
          "It automatically runs assertions in parallel across all CPU cores.",
          "It ignores failures as long as at least one assertion passes.",
          "It replaces the need for the @Test annotation.",
        ],
        answer: 0,
        explanationAr: "تمنع `assertAll` ظاهرة التوقف المبكر، مما يعطيك الصورة الكاملة لخصائص الكائن الناتج عند الفشل.",
        explanationEn: "`assertAll` avoids failing fast on the first check, surfacing the full picture of every broken property in one run.",
      },
      {
        questionAr: "أيُّ بديل اختباري يناسب استبدال مستودع قاعدة بيانات بتنفيذ بسيط يعتمد على `HashMap` في الذاكرة؟",
        questionEn: "Which test double best describes a lightweight in-memory `HashMap` implementation of a database repository?",
        optionsAr: [
          "Fake",
          "Assertion",
          "Parameterized Source",
          "Lifecycle Hook",
        ],
        optionsEn: [
          "Fake",
          "Assertion",
          "Parameterized Source",
          "Lifecycle Hook",
        ],
        answer: 0,
        explanationAr: "الـ Fake هو تنفيذ عامل وخفيف مخصص للاختبارات ويحاكي سلوك التخزين دون بنية تحتية خارجية.",
        explanationEn: "A fake is a lightweight working implementation built for testing that mimics storage behavior without external infrastructure.",
      },
      {
        questionAr: "لماذا لا تكفي نسبة تغطية الأسطر (Line Coverage) وحدها للحكم على جودة مجموعة الاختبارات؟",
        questionEn: "Why is line coverage alone insufficient to judge the quality of a test suite?",
        optionsAr: [
          "لأنها تقيس سرعة تنفيذ الاختبار فقط.",
          "لأن الأسطر قد تُنفّذ دون وجود توكيدات تتحقق من صحة النتائج أو تغطية جميع الفروع والحالات الحدية.",
          "لأنها تعمل فقط مع Maven ولا تعمل مع Gradle.",
          "لأنها تمنع استخدام @ParameterizedTest.",
        ],
        optionsEn: [
          "Because it only measures test execution speed.",
          "Because lines can execute without meaningful assertions or coverage of all branches and edge cases.",
          "Because it works only with Maven and not Gradle.",
          "Because it disables @ParameterizedTest.",
        ],
        answer: 1,
        explanationAr: "يمكن تنفيذ 100% من الأسطر بتوكيدات ضعيفة؛ لذا يجب دمجها مع تغطية الفروع واختبار الحالات الحدية ومسارات الخطأ.",
        explanationEn: "Lines can be executed with weak or missing assertions; combine coverage metrics with thorough branch, boundary, and error assertions.",
      },
    ],
  },
  {
    slug: "java-capstone-task-api",
    titleAr: "المشروع الختامي: نظام إدارة مهام ومشاريع بـ Java 21",
    titleEn: "Capstone: Layered Task & Project Manager in Java 21",
    summaryAr:
      "دمج جميع مفاهيم المسار في مشروع ختامي متكامل بمعمارية طبقية نظيفة باستخدام Java 21: كائنات نقل بيانات عبر record، وتسلسل أخطاء ونتائج مُغلق عبر sealed interface، وواجهة مستودع آمنة للخيوط مع تنفيذ في الذاكرة بـ ConcurrentHashMap، وخدمة تحقق صارمة، واختبارات JUnit 5، وقائمة تحقق أمنية، وملاحظات التعبئة عبر Maven وGradle.",
    summaryEn:
      "Unify the Java 21 track in a clean layered Task & Project Manager capstone featuring record DTOs, a sealed result/error hierarchy, a thread-safe repository interface with ConcurrentHashMap in-memory implementation, strict validation service, JUnit 5 test coverage, a production security checklist, and Maven/Gradle packaging notes.",
    duration: "120 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/language/records.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان الأنواع الحديثة في Java 21: records وsealed interfaces ومطابقة الأنماط في switch.",
      "فهم التزامن الأساسي واستخدام ConcurrentHashMap والمجموعات غير القابلة للتعديل.",
      "إلمام بكتابة اختبارات JUnit 5 وممارسات أمن التطبيقات والتحقق من المدخلات.",
    ],
    prerequisitesEn: [
      "Mastery of modern Java 21 features: records, sealed interfaces, and pattern matching in switch.",
      "Understanding of basic thread safety, ConcurrentHashMap, and immutable collections.",
      "Familiarity with JUnit 5 testing and secure input validation principles.",
    ],
    objectivesAr: [
      "تصميم معمارية طبقية واضحة تفصل Domain/Model عن Repository عن Service دون تداخل مسؤوليات.",
      "تمثيل كائنات النقل غير القابلة للتعديل باستخدام record ونتائج العمليات المتوقعة باستخدام sealed interface.",
      "بناء مستودع آمن للخيوط (Thread-safe) باستخدام ConcurrentHashMap وAtomicLong لضمان اتساق المعرّفات.",
      "تطبيق تحقق صارم من المدخلات وتعتيم رسائل الخطأ الداخلية ضمن قائمة تحقق أمنية جاهزة للإنتاج.",
      "كتابة اختبارات JUnit 5 شاملة للخدمة والمستودع وتجهيز المشروع للتعبئة عبر Maven أو Gradle.",
    ],
    objectivesEn: [
      "Design a clean layered architecture separating Domain/Model, Repository, and Service concerns.",
      "Model immutable DTOs with records and explicit success/error outcomes with a sealed interface hierarchy.",
      "Build a thread-safe in-memory repository using ConcurrentHashMap and AtomicLong.",
      "Enforce strict input validation and safe error messages following a production security checklist.",
      "Cover the service and repository with JUnit 5 tests and prepare clean Maven/Gradle packaging.",
    ],
    explanationAr: [
      "يجمع هذا المشروع الختامي المهارات المعمارية والعملية التي بُنيت عبر وحدات المسار الثلاث في **نظام إدارة مهام ومشاريع (Task & Project Manager)** مصغّر قابل للتوسيع نحو واجهة REST أو قاعدة بيانات PostgreSQL لاحقًا دون إعادة كتابة منطق الأعمال.",
      "نعتمد معمارية طبقية واضحة من ثلاث طبقات: طبقة **النموذج والعقود (Domain & DTOs)** وتضم `record` غير قابلة للتعديل وتسلسل `sealed interface TaskResult` لتمثيل النجاح أو الفشل الصريح بدون استثناءات تحكم عشوائية، وطبقة **المستودع (Repository)** لتجريد التخزين بواجهة آمنة للخيوط، وطبقة **الخدمة (Service)** التي تحتوي على قواعد التحقق ومنطق الأعمال.",
      "يمثّل استخدام `sealed` مع `switch` الشامل في Java 21 ميزة نوعية: إذ يُجبر المترجم كل مستدعٍ على معالجة جميع الحالات (`Ok` و`ValidationError` و`NotFound` و`Conflict`) دون إغفال أي مسار خطأ، مع الحفاظ على رسائل خطأ آمنة لا تكشف تفاصيل داخلية.",
      "أخيرًا، نُختتم المشروع باختبارات JUnit 5 تغطي الحالات الطبيعية والحدية والتزامنية، وقائمة تحقق أمنية واضحة قبل النقل للإنتاج، وإرشادات عملية لتعبئة المشروع وتشغيله عبر **Maven** أو **Gradle**.",
    ],
    explanationEn: [
      "This capstone integrates the architectural and coding practices developed across all three units into a compact **Task & Project Manager** designed to evolve cleanly into a REST API backed by PostgreSQL without rewriting business rules.",
      "The codebase follows a crisp three-layer separation: **Domain & DTOs** (immutable `record` types and a `sealed interface TaskResult` modeling explicit outcomes), **Repository** (a thread-safe storage contract with a `ConcurrentHashMap` implementation), and **Service** (strict input validation and state-transition rules).",
      "Pairing a `sealed` result hierarchy with exhaustive Java 21 `switch` pattern matching makes error handling compiler-verified: every caller must account for `Ok`, `ValidationError`, `NotFound`, and `Conflict` explicitly, ensuring predictable, redacted responses.",
      "We finish with JUnit 5 tests validating core workflows and concurrency, a pragmatic security checklist, and packaging guidance for both **Maven** and **Gradle**.",
    ],
    sections: [
      {
        title: {
          ar: "الطبقة 1: نماذج record وتسلسل sealed للنتائج والأخطاء",
          en: "Layer 1: Record DTOs and Sealed Result/Error Hierarchy",
        },
        paragraphs: {
          ar: [
            "تُعد `record` مثالية لتمثيل طلبات الإدخال (`CreateTaskRequest`) والمخرجات (`TaskDto`) لأنها غير قابلة للتعديل (Immutable) وتوفّر `equals` و`hashCode` و`toString` تلقائيًا. هذا يمنع تعديل البيانات بصورة مفاجئة بين الطبقات أو الخيوط.",
            "يمثّل `sealed interface TaskResult<T>` مجموعة مغلقة من الحالات الممكنة لعمليات الخدمة. باستخدام مطابقة الأنماط في Java 21 يستطيع المستدعي التفريق بدقة بين النجاح (`Ok`) وأخطاء التحقق (`ValidationError`) وغياب العنصر (`NotFound`) والتعارض (`Conflict`).",
          ],
          en: [
            "Java `record` types fit input requests (`CreateTaskRequest`) and output DTOs (`TaskDto`) naturally: they are immutable, concise, and auto-generate `equals`, `hashCode`, and `toString`, eliminating accidental mutation across layers or threads.",
            "`sealed interface TaskResult<T>` defines a closed sum type for service outcomes. Combined with Java 21 pattern matching, callers handle `Ok`, `ValidationError`, `NotFound`, and `Conflict` exhaustively at compile time.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Instant;
import java.util.List;

enum TaskStatus {
    TODO, IN_PROGRESS, DONE
}

enum TaskPriority {
    LOW, MEDIUM, HIGH
}

record CreateTaskRequest(String projectCode, String title, TaskPriority priority) {}

record TaskDto(
        long id,
        String projectCode,
        String title,
        TaskPriority priority,
        TaskStatus status,
        Instant createdAt
) {}

sealed interface TaskResult<T>
        permits TaskResult.Ok, TaskResult.ValidationError, TaskResult.NotFound, TaskResult.Conflict {
    record Ok<T>(T value) implements TaskResult<T> {}
    record ValidationError<T>(List<String> messages) implements TaskResult<T> {
        ValidationError {
            messages = List.copyOf(messages);
        }
    }
    record NotFound<T>(String message) implements TaskResult<T> {}
    record Conflict<T>(String message) implements TaskResult<T> {}
}`,
          explanation: {
            ar: "يُجري المُنشئ المضغوط داخل `ValidationError` نسخًا دفاعيًا عبر `List.copyOf` لضمان عدم تعديل قائمة الأخطاء بعد إنشائها.",
            en: "The compact constructor in `ValidationError` performs a defensive copy via `List.copyOf` so the error list remains strictly immutable.",
          },
          expectedOutput: `Ok[value=TaskDto[id=1, projectCode=CORE, title=Add JDBC pool, priority=HIGH, status=TODO, ...]]`,
        },
      },
      {
        title: {
          ar: "الطبقة 2: واجهة المستودع الآمنة للخيوط والتنفيذ في الذاكرة",
          en: "Layer 2: Thread-Safe Repository Interface & In-Memory Implementation",
        },
        paragraphs: {
          ar: [
            "تفصل واجهة `TaskRepository` منطق الخدمة عن آلية التخزين الفعلية؛ ويمكن لاحقًا إضافة تنفيذ `JdbcTaskRepository` يعمل على PostgreSQL دون تعديل أي سطر في طبقة الخدمة أو الاختبارات.",
            "يعتمد التنفيذ `InMemoryTaskRepository` على `ConcurrentHashMap` و`AtomicLong` لتوليد معرّفات فريدة وآمنة للخيوط دون قفل شامل يبطئ الأداء. كما تُرجع دالة `findAllByProject` لقطة غير قابلة للتعديل (`List.copyOf` أو `.toList()`).",
          ],
          en: [
            "`TaskRepository` decouples business rules from persistence details. Later, you can plug in a PostgreSQL `JdbcTaskRepository` with zero edits to the service layer.",
            "`InMemoryTaskRepository` uses `ConcurrentHashMap` and `AtomicLong` for lock-free unique ID generation and thread-safe updates, returning immutable snapshots from queries so callers cannot mutate repository state.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Instant;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

interface TaskRepository {
    TaskDto create(String projectCode, String title, TaskPriority priority, Instant createdAt);
    Optional<TaskDto> findById(long id);
    List<TaskDto> findByProject(String projectCode);
    Optional<TaskDto> updateStatus(long id, TaskStatus nextStatus);
    boolean existsDuplicateTitle(String projectCode, String normalizedTitle);
}

final class InMemoryTaskRepository implements TaskRepository {
    private final AtomicLong sequence = new AtomicLong(1);
    private final ConcurrentHashMap<Long, TaskDto> store = new ConcurrentHashMap<>();

    @Override
    public TaskDto create(String projectCode, String title, TaskPriority priority, Instant createdAt) {
        long id = sequence.getAndIncrement();
        TaskDto task = new TaskDto(id, projectCode, title, priority, TaskStatus.TODO, createdAt);
        store.put(id, task);
        return task;
    }

    @Override
    public Optional<TaskDto> findById(long id) {
        return Optional.ofNullable(store.get(id));
    }

    @Override
    public List<TaskDto> findByProject(String projectCode) {
        return store.values().stream()
                .filter(task -> task.projectCode().equals(projectCode))
                .sorted(Comparator.comparingLong(TaskDto::id))
                .toList();
    }

    @Override
    public Optional<TaskDto> updateStatus(long id, TaskStatus nextStatus) {
        TaskDto updated = store.computeIfPresent(id, (key, existing) -> new TaskDto(
                existing.id(),
                existing.projectCode(),
                existing.title(),
                existing.priority(),
                nextStatus,
                existing.createdAt()
        ));
        return Optional.ofNullable(updated);
    }

    @Override
    public boolean existsDuplicateTitle(String projectCode, String normalizedTitle) {
        return store.values().stream()
                .anyMatch(t -> t.projectCode().equals(projectCode)
                        && t.title().equalsIgnoreCase(normalizedTitle));
    }
}`,
          explanation: {
            ar: "استخدام `computeIfPresent` يضمن تحديث حالة المهمة ذريًا (Atomically) حتى عند وصول عدة خيوط لتعديل نفس المعرّف في اللحظة ذاتها.",
            en: "Using `computeIfPresent` makes status updates atomic even when multiple threads attempt to modify the same task ID concurrently.",
          },
          expectedOutput: `Stored tasks for CORE: 2 (thread-safe snapshot)`,
        },
      },
      {
        title: {
          ar: "الطبقة 3: خدمة التحقق ومنطق انتقال الحالة",
          en: "Layer 3: Validation Service and Status Transition Rules",
        },
        paragraphs: {
          ar: [
            "تجمع طبقة `TaskService` جميع قواعد الأعمال والتحقق قبل لمس المستودع: تتحقق من رمز المشروع (`^[A-Z0-9_-]{2,12}$`)، وتُنظّف عنوان المهمة وتقصره على طول آمن (3 إلى 120 حرفًا)، وتمنع التكرار داخل نفس المشروع.",
            "كذلك تمنع انتقالًا غير منطقي للحالة مثل العودة من `DONE` إلى `IN_PROGRESS` مباشرة دون مسار معتمد. عند أي رفض تُرجع `TaskResult` واضحًا دون رمي استثناءات خام قد تُسرّب تفاصيل داخلية.",
          ],
          en: [
            "`TaskService` centralizes validation and domain invariants before calling the repository: validating project codes (`^[A-Z0-9_-]{2,12}$`), trimming and bounding titles (3–120 chars), and preventing duplicate task titles within the same project.",
            "It also enforces valid status transitions—for example preventing a `DONE` task from jumping backward to `IN_PROGRESS`. Every failure returns a typed `TaskResult` rather than leaking raw exceptions.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.time.Clock;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.regex.Pattern;

final class TaskService {
    private static final Pattern PROJECT_CODE = Pattern.compile("^[A-Z0-9_-]{2,12}$");
    private final TaskRepository repository;
    private final Clock clock;

    TaskService(TaskRepository repository, Clock clock) {
        this.repository = repository;
        this.clock = clock;
    }

    TaskResult<TaskDto> createTask(CreateTaskRequest request) {
        List<String> errors = new ArrayList<>();
        if (request == null) {
            return new TaskResult.ValidationError<>(List.of("Request body is required."));
        }
        String code = request.projectCode() == null ? "" : request.projectCode().trim().toUpperCase();
        String title = request.title() == null ? "" : request.title().trim();

        if (!PROJECT_CODE.matcher(code).matches()) {
            errors.add("Project code must be 2-12 chars (A-Z, 0-9, _, -).");
        }
        if (title.length() < 3 || title.length() > 120) {
            errors.add("Task title length must be between 3 and 120 characters.");
        }
        if (request.priority() == null) {
            errors.add("Task priority is required.");
        }
        if (!errors.isEmpty()) {
            return new TaskResult.ValidationError<>(errors);
        }
        if (repository.existsDuplicateTitle(code, title)) {
            return new TaskResult.Conflict<>("A task with the same title already exists in this project.");
        }
        return new TaskResult.Ok<>(repository.create(code, title, request.priority(), clock.instant()));
    }

    TaskResult<TaskDto> transitionStatus(long taskId, TaskStatus nextStatus) {
        if (nextStatus == null) {
            return new TaskResult.ValidationError<>(List.of("Target status is required."));
        }
        Optional<TaskDto> existing = repository.findById(taskId);
        if (existing.isEmpty()) {
            return new TaskResult.NotFound<>("Task not found.");
        }
        TaskStatus current = existing.get().status();
        boolean allowed = switch (current) {
            case TODO -> nextStatus == TaskStatus.IN_PROGRESS || nextStatus == TaskStatus.DONE;
            case IN_PROGRESS -> nextStatus == TaskStatus.TODO || nextStatus == TaskStatus.DONE;
            case DONE -> false;
        };
        if (!allowed) {
            return new TaskResult.Conflict<>("Transition from " + current + " to " + nextStatus + " is not allowed.");
        }
        return repository.updateStatus(taskId, nextStatus)
                .<TaskResult<TaskDto>>map(TaskResult.Ok::new)
                .orElseGet(() -> new TaskResult.NotFound<>("Task not found."));
    }
}`,
          explanation: {
            ar: "يُثبّت حقن `Clock` الزمن في الاختبارات، بينما تضمن قواعد `switch` وضوح آلة الحالة (State Machine) ومنع التغييرات غير المصرح بها.",
            en: "Injecting `Clock` keeps timestamps deterministic in tests, while the `switch` expression documents the legal state-machine transitions explicitly.",
          },
          expectedOutput: `Conflict: Transition from DONE to IN_PROGRESS is not allowed.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "قائمة التحقق الأمنية للنظام قبل الإنتاج",
            en: "Pre-Production Security Checklist",
          },
          body: {
            ar: "1) التحقق الصارم من الطول والأنماط على الخادم لكل مدخل. 2) عدم تضمين أسرار أو كلمات مرور في المستودع واستخدام متغيرات البيئة فقط. 3) عند استبدال المستودع بـ JDBC، استخدام `PreparedStatement` حصريًا. 4) عدم كشف Stack Trace أو أخطاء SQL الخام للعميل وتوحيد رسائل الخطأ. 5) فرض المصادقة والتحقق من الصلاحية (Authorization) قبل أي عملية تعديل.",
            en: "1) Enforce strict server-side length/pattern validation on every input. 2) Load all DB/API secrets from environment variables only. 3) Use parameterized `PreparedStatement` exclusively once backed by JDBC. 4) Redact stack traces and raw SQL errors from responses. 5) Enforce authentication and authorization checks before any mutating operation.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات JUnit 5 وملاحظات التعبئة عبر Maven وGradle",
          en: "JUnit 5 Verification & Maven/Gradle Packaging Notes",
        },
        paragraphs: {
          ar: [
            "يُنظَّم المشروع وفق الهيكل القياسي الموحد `src/main/java` للشيفرة الإنتاجية و`src/test/java` لاختبارات JUnit 5. هذا الفصل يضمن عدم تسرب مكتبات الاختبار إلى حزمة JAR النهائية عند التعبئة.",
            "يُضبط إصدار Java على `21` (`<maven.compiler.release>21</maven.compiler.release>` في Maven أو `JavaLanguageVersion.of(21)` في Gradle Toolchain). وبعد نجاح `mvn clean verify` أو `./gradlew check`، يصبح المشروع جاهزًا للنشر أو الربط بإطار ويب.",
          ],
          en: [
            "Follow the standard layout: production code in `src/main/java` and JUnit 5 tests in `src/test/java`. Both Maven and Gradle exclude test-scoped dependencies from the final distributable JAR automatically.",
            "Pin Java 21 explicitly (`<maven.compiler.release>21</maven.compiler.release>` in Maven or a Gradle `JavaLanguageVersion.of(21)` toolchain). Once `mvn clean verify` or `./gradlew check` passes cleanly, the core module is ready for deployment or wrapping in an HTTP layer.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين Maven وGradle لتعبئة المشروع",
            en: "Maven vs Gradle Packaging Quick Reference",
          },
          headers: {
            ar: ["المهمة", "Maven", "Gradle"],
            en: ["Task", "Maven", "Gradle"],
          },
          rows: [
            {
              cellsAr: ["ملف الضبط", "pom.xml", "build.gradle.kts"],
              cellsEn: ["Build File", "pom.xml", "build.gradle.kts"],
            },
            {
              cellsAr: ["تشغيل الاختبارات", "mvn test", "./gradlew test"],
              cellsEn: ["Run Unit Tests", "mvn test", "./gradlew test"],
            },
            {
              cellsAr: ["فحص وتعبئة JAR", "mvn clean verify", "./gradlew clean check build"],
              cellsEn: ["Verify & Package JAR", "mvn clean verify", "./gradlew clean check build"],
            },
            {
              cellsAr: ["تثبيت Java 21", "maven.compiler.release = 21", "java.toolchain = JavaLanguageVersion.of(21)"],
              cellsEn: ["Pin Java 21", "maven.compiler.release = 21", "java.toolchain = JavaLanguageVersion.of(21)"],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class TaskServiceTest {
    private TaskService service;

    @BeforeEach
    void setUp() {
        Clock fixedClock = Clock.fixed(Instant.parse("2026-06-01T08:00:00Z"), ZoneOffset.UTC);
        service = new TaskService(new InMemoryTaskRepository(), fixedClock);
    }

    @Test
    @DisplayName("Creates valid task and blocks duplicate titles in same project")
    void createsAndRejectsDuplicate() {
        CreateTaskRequest req = new CreateTaskRequest("core", "Write unit tests", TaskPriority.HIGH);

        TaskResult<TaskDto> first = service.createTask(req);
        TaskResult<TaskDto> second = service.createTask(req);

        TaskResult.Ok<TaskDto> ok = assertInstanceOf(TaskResult.Ok.class, first);
        assertEquals("CORE", ok.value().projectCode());
        assertInstanceOf(TaskResult.Conflict.class, second);
    }

    @Test
    @DisplayName("Prevents transitioning a DONE task back to IN_PROGRESS")
    void enforcesStateMachine() {
        TaskResult.Ok<TaskDto> created = assertInstanceOf(
                TaskResult.Ok.class,
                service.createTask(new CreateTaskRequest("API", "Lock down SQL", TaskPriority.HIGH))
        );
        long id = created.value().id();

        assertInstanceOf(TaskResult.Ok.class, service.transitionStatus(id, TaskStatus.DONE));
        assertInstanceOf(TaskResult.Conflict.class, service.transitionStatus(id, TaskStatus.IN_PROGRESS));
    }
}`,
          explanation: {
            ar: "يستفيد الاختبار من `assertInstanceOf` في JUnit 5 للتحقق من الفرع الدقيق للنوع المُغلق `TaskResult` وإرجاعه مُنمّطًا لمزيد من الفحوص.",
            en: "`assertInstanceOf` validates the exact branch of the sealed `TaskResult` and returns the typed record for follow-up assertions.",
          },
          expectedOutput: `TaskServiceTest
  ✓ Creates valid task and blocks duplicate titles in same project (3 ms)
  ✓ Prevents transitioning a DONE task back to IN_PROGRESS (2 ms)`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل كائنات داخل مستودع الذاكرة بعد إرجاعها",
          en: "Returning Mutable Collections or Entities from Repositories",
        },
        body: {
          ar: "إذا أرجع المستودع `ArrayList` داخلية أو كائنًا قابلًا للتعديل، يمكن لأي مستدعٍ تغيير البيانات دون المرور بخدمة التحقق أو إحداث `ConcurrentModificationException`. استخدم `record` وقوائم `.toList()` غير القابلة للتعديل.",
          en: "Returning internal mutable lists or entities lets callers bypass service validation or trigger `ConcurrentModificationException`. Prefer immutable `record` DTOs and `.toList()` snapshots.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "التراخي في التحقق عند ربط المشروع بواجهة ويب لاحقًا",
          en: "Trusting Client Validation Once Exposed Over HTTP",
        },
        body: {
          ar: "التحقق في الواجهة الأمامية يحسّن تجربة المستخدم فقط ولا يقدّم أي حماية أمنية. أبقِ جميع قواعد التحقق والطول والأنماط وانتقال الحالة مفعّلة داخل `TaskService` على الخادم.",
          en: "Frontend validation improves UX only and provides zero security guarantee. Keep every length, format, and state-transition invariant strictly enforced inside `TaskService` on the server.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إضافة دالة حذف مهمة بنتيجة مُغلقة",
          en: "Exercise 1: Add Task Deletion with Sealed Result",
        },
        prompt: {
          ar: "وسّع واجهة `TaskRepository` و`TaskService` لإضافة `deleteTask(long taskId)` بحيث تُرجع `TaskResult.Ok<Long>` عند الحذف أو `TaskResult.NotFound<Long>` إذا لم تكن المهمة موجودة، ثم اكتب اختبارًا يتحقق من الحالتين.",
          en: "Extend `TaskRepository` and `TaskService` with `deleteTask(long taskId)` returning `TaskResult.Ok<Long>` on success or `TaskResult.NotFound<Long>` when missing, and cover both paths with tests.",
        },
        requirements: {
          ar: [
            "الحفاظ على أمان الخيوط باستخدام `store.remove(id) != null`.",
            "عدم رمي استثناء عند حذف معرّف غير موجود.",
          ],
          en: [
            "Maintain thread safety using `store.remove(id) != null`.",
            "Return `NotFound` instead of throwing for missing IDs.",
          ],
        },
        hint: {
          ar: "في `ConcurrentHashMap` تُعيد `remove(key)` القيمة المحذوفة أو `null` في عملية ذرية واحدة.",
          en: "`ConcurrentHashMap.remove(key)` atomically removes and returns the previous value or `null`.",
        },
        solution: {
          language: "java",
          code: `// في TaskRepository:
// boolean deleteById(long id);

// في InMemoryTaskRepository:
boolean deleteById(long id) {
    return store.remove(id) != null;
}

// في TaskService:
TaskResult<Long> deleteTask(long taskId) {
    if (taskId <= 0) {
        return new TaskResult.ValidationError<>(List.of("Task ID must be positive."));
    }
    return repository.deleteById(taskId)
            ? new TaskResult.Ok<>(taskId)
            : new TaskResult.NotFound<>("Task not found.");
}`,
          explanation: {
            ar: "التحقق من `taskId <= 0` يمنع استعلامات غير منطقية، واستخدام `remove` الذرية يتجنب حالة السباق بين الفحص والحذف.",
            en: "Rejecting non-positive IDs filters invalid inputs early, and atomic `remove` avoids check-then-delete race conditions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار التزامن عند إنشاء عدة مهام",
          en: "Exercise 2: Concurrency Safety Test for Task Creation",
        },
        prompt: {
          ar: "اكتب اختبارًا يطلق 20 مهمة بالتوازي باستخدام `ExecutorService` للتأكد من أن جميع المهام حصلت على معرّفات فريدة وأن العدد النهائي في `InMemoryTaskRepository` يساوي 20 بالضبط.",
          en: "Write a test that submits 20 concurrent task creations via `ExecutorService`, asserting all generated IDs are unique and the final task count equals exactly 20.",
        },
        requirements: {
          ar: [
            "استخدام `try-with-resources` مع `Executors.newFixedThreadPool(4)` (ميزة Java 19+).",
            "التحقق من تميّز المعرّفات عبر `Set` أو `distinct().count()`.",
          ],
          en: [
            "Use `try-with-resources` with `Executors.newFixedThreadPool(4)` (Java 19+).",
            "Verify unique IDs using `distinct().count()`.",
          ],
        },
        hint: {
          ar: "اجمع كل كائنات `Future<TaskDto>` في قائمة ثم استخدم `future.get()` بعد الانتظار.",
          en: "Collect each `Future<TaskDto>` and unwrap results via `future.get()` to confirm all completions.",
        },
        solution: {
          language: "java",
          code: `import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import org.junit.jupiter.api.Test;

class InMemoryTaskRepositoryConcurrencyTest {
    @Test
    void assignsUniqueIdsUnderConcurrentCreates() throws Exception {
        InMemoryTaskRepository repo = new InMemoryTaskRepository();
        int totalTasks = 20;
        List<Future<TaskDto>> futures = new ArrayList<>();

        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            for (int i = 0; i < totalTasks; i++) {
                int index = i;
                futures.add(pool.submit(() -> repo.create(
                        "CONC", "Task " + index, TaskPriority.MEDIUM, Instant.now())));
            }
        }

        List<Long> ids = new ArrayList<>();
        for (Future<TaskDto> f : futures) {
            ids.add(f.get().id());
        }
        assertEquals(totalTasks, ids.stream().distinct().count());
        assertEquals(totalTasks, repo.findByProject("CONC").size());
    }
}`,
          explanation: {
            ar: "تُغلق `try-with-resources` مجمّع الخيوط وتنتظر اكتمال جميع المهام تلقائيًا في Java 21، مما يتيح التحقق الموثوق من غياب التصادم.",
            en: "In Java 21, `try-with-resources` shuts down the `ExecutorService` and awaits completion before verifying uniqueness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افصل التطبيق إلى طبقات واضحة (Domain/DTOs وRepository وService) ليسهل الاختبار واستبدال التخزين لاحقًا.",
      "استخدم record للبيانات غير القابلة للتعديل وsealed interface للنتائج والأخطاء الصريحة التي يتحقق منها المترجم.",
      "اعتمد على ConcurrentHashMap وAtomicLong لضمان أمان الخيوط في المستودعات الداخلية.",
      "اجعل التحقق من المدخلات وأمان رسائل الخطأ داخل طبقة الخدمة على الخادم دائمًا.",
      "ثبّت Java 21 في Maven أو Gradle وشغّل اختبارات JUnit 5 تلقائيًا في مسار البناء والتحقق.",
    ],
    takeawaysEn: [
      "Separate Domain/DTOs, Repository, and Service layers so tests stay fast and persistence remains swappable.",
      "Use records for immutable DTOs and sealed interfaces for compiler-checked success/error outcomes.",
      "Rely on ConcurrentHashMap and AtomicLong for lock-free thread safety in in-memory repositories.",
      "Enforce strict validation and safe error redaction inside the server-side service layer.",
      "Pin Java 21 in Maven or Gradle and run JUnit 5 verification on every build.",
    ],
    glossary: [
      {
        term: "DTO (Data Transfer Object)",
        definition: {
          ar: "كائن خفيف غير قابل للتعديل يُستخدم لنقل البيانات بين طبقات التطبيق دون تعريض البنية الداخلية.",
          en: "An immutable, lightweight object used to transfer data across application layers without exposing internal state.",
        },
      },
      {
        term: "Sealed Interface",
        definition: {
          ar: "واجهة تُحدّد صراحةً الأنواع المسموح لها بتنفيذها، مما يتيح فحص الشمولية في switch بوقت الترجمة.",
          en: "An interface that explicitly restricts its permitted subtypes, enabling exhaustive compile-time switch matching.",
        },
      },
      {
        term: "ConcurrentHashMap",
        definition: {
          ar: "خريطة آمنة للخيوط تسمح بقراءة وتحديث متزامن بأداء عالٍ دون قفل الجدول بأكمله.",
          en: "A thread-safe hash map supporting high-concurrency reads and atomic updates without locking the whole map.",
        },
      },
      {
        term: "Layered Architecture",
        definition: {
          ar: "أسلوب معماري يقسم التطبيق إلى طبقات مستقلة المسؤولية مثل النموذج والمستودع والخدمة.",
          en: "An architectural pattern organizing code into focused layers such as domain, repository, and service.",
        },
      },
      {
        term: "State Machine",
        definition: {
          ar: "نموذج يضبط الحالات الممكنة للكيان والانتقالات المسموح بها بينها لمنع البيانات غير المتسقة.",
          en: "A model defining legal states and permitted transitions for an entity to prevent inconsistent states.",
        },
      },
    ],
    code: `import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

public class TaskManagerCapstoneDemo {
    enum Status { TODO, IN_PROGRESS, DONE }
    record Task(long id, String project, String title, Status status, Instant createdAt) {}

    sealed interface Result<T> permits Result.Ok, Result.Invalid, Result.Conflict {
        record Ok<T>(T value) implements Result<T> {}
        record Invalid<T>(String reason) implements Result<T> {}
        record Conflict<T>(String reason) implements Result<T> {}
    }

    static final class Repo {
        private final AtomicLong seq = new AtomicLong(1);
        private final ConcurrentHashMap<Long, Task> map = new ConcurrentHashMap<>();

        Task save(String project, String title, Instant now) {
            long id = seq.getAndIncrement();
            Task task = new Task(id, project, title, Status.TODO, now);
            map.put(id, task);
            return task;
        }

        boolean exists(String project, String title) {
            return map.values().stream()
                    .anyMatch(t -> t.project().equals(project) && t.title().equalsIgnoreCase(title));
        }

        Optional<Task> update(long id, Status status) {
            return Optional.ofNullable(map.computeIfPresent(id,
                    (k, old) -> new Task(old.id(), old.project(), old.title(), status, old.createdAt())));
        }

        List<Task> all() {
            return List.copyOf(map.values());
        }
    }

    static Result<Task> create(Repo repo, Clock clock, String project, String title) {
        String p = project == null ? "" : project.trim().toUpperCase();
        String t = title == null ? "" : title.trim();
        if (!p.matches("^[A-Z0-9_-]{2,12}$")) {
            return new Result.Invalid<>("Invalid project code");
        }
        if (t.length() < 3 || t.length() > 120) {
            return new Result.Invalid<>("Title must be 3-120 chars");
        }
        if (repo.exists(p, t)) {
            return new Result.Conflict<>("Duplicate task title in project " + p);
        }
        return new Result.Ok<>(repo.save(p, t, clock.instant()));
    }

    static String format(Result<Task> result) {
        return switch (result) {
            case Result.Ok<Task> ok -> "CREATED #" + ok.value().id() + ": " + ok.value().title();
            case Result.Invalid<Task> err -> "INVALID: " + err.reason();
            case Result.Conflict<Task> c -> "CONFLICT: " + c.reason();
        };
    }

    public static void main(String[] args) {
        Repo repo = new Repo();
        Clock clock = Clock.fixed(Instant.parse("2026-06-01T08:00:00Z"), ZoneOffset.UTC);

        System.out.println(format(create(repo, clock, "core", "Add PreparedStatement")));
        System.out.println(format(create(repo, clock, "core", "Add PreparedStatement")));
        System.out.println(format(create(repo, clock, "x", "Hi")));
        System.out.println("Total stored tasks: " + repo.all().size());
    }
}`,
    quiz: [
      {
        questionAr: "ما الفائدة الرئيسية من تمثيل نتائج الخدمة عبر `sealed interface TaskResult<T>` في Java 21؟",
        questionEn: "What is the main benefit of modeling service outcomes with a `sealed interface TaskResult<T>` in Java 21?",
        optionsAr: [
          "يُجبر المترجم المستدعيَ على التعامل مع جميع حالات النجاح والخطأ المسموحة في `switch` شامل.",
          "يحفظ البيانات تلقائيًا في قاعدة بيانات PostgreSQL.",
          "يتيح تعديل قيم الكائنات من عدة خيوط دون أي حماية.",
          "يُلغي الحاجة لاختبارات JUnit 5.",
        ],
        optionsEn: [
          "It lets the compiler enforce exhaustive `switch` handling for every permitted success and error outcome.",
          "It automatically persists data to PostgreSQL.",
          "It allows mutating objects across threads with no synchronization.",
          "It removes the need for JUnit 5 tests.",
        ],
        answer: 0,
        explanationAr: "الأنواع المُغلقة (`sealed`) تحصر التفرعات الممكنة في وقت الترجمة فلا يمكن إغفال حالة خطأ مثل `Conflict` أو `NotFound`.",
        explanationEn: "Sealed hierarchies close the set of subtypes so the compiler flags any unhandled outcome branch such as `Conflict` or `NotFound`.",
      },
      {
        questionAr: "لماذا صُمّمت طبقة الخدمة لتعتمد على واجهة `TaskRepository` بدلًا من `InMemoryTaskRepository` مباشرةً؟",
        questionEn: "Why does `TaskService` depend on the `TaskRepository` interface rather than `InMemoryTaskRepository` directly?",
        optionsAr: [
          "لأن Java تمنع تمرير الأصناف داخل المُنشئات.",
          "لتسهيل استبدال التخزين بتنفيذ قاعدة بيانات JDBC لاحقًا أو ببديل اختباري دون تعديل منطق الأعمال.",
          "لأن الواجهات أسرع من الأصناف في استخدام الذاكرة.",
          "لإخفاء أسماء الحقول عن المترجم.",
        ],
        optionsEn: [
          "Because Java forbids passing classes to constructors.",
          "So storage can be swapped for a JDBC database implementation or test fake without changing business logic.",
          "Because interfaces consume less memory than classes.",
          "To hide field names from the compiler.",
        ],
        answer: 1,
        explanationAr: "الاعتماد على التجريد (واجهة المستودع) يحقق فصل المسؤوليات ويجعل الترقية إلى قاعدة بيانات حقيقية سلسة.",
        explanationEn: "Depending on the repository abstraction decouples business logic from storage and simplifies upgrading to JDBC.",
      },
      {
        questionAr: "أيُّ أداة في `InMemoryTaskRepository` تضمن تحديث حالة المهمة ذريًا عند وصول طلبات متزامنة؟",
        questionEn: "Which mechanism in `InMemoryTaskRepository` ensures atomic status updates under concurrent requests?",
        optionsAr: [
          "استخدام `ArrayList` عادية دون مزامنة.",
          "استخدام `computeIfPresent` على `ConcurrentHashMap` مع إنشاء `TaskDto` جديد غير قابل للتعديل.",
          "إضافة `Thread.sleep(10)` قبل كل تحديث.",
          "تخزين المهام داخل ملف نصي مشترك.",
        ],
        optionsEn: [
          "Using an unsynchronized `ArrayList`.",
          "Calling `computeIfPresent` on `ConcurrentHashMap` and replacing with a new immutable `TaskDto`.",
          "Calling `Thread.sleep(10)` before every update.",
          "Storing tasks in a shared plain text file.",
        ],
        answer: 1,
        explanationAr: "تُنفّذ `computeIfPresent` الفحص والاستبدال كعملية ذرية واحدة على مستوى المفتاح داخل `ConcurrentHashMap`.",
        explanationEn: "`computeIfPresent` executes the lookup and immutable replacement atomically per key inside `ConcurrentHashMap`.",
      },
      {
        questionAr: "ما الإجراء الأمني الصحيح عند عرض خطأ غير متوقع أو فشل قاعدة بيانات للمستخدم النهائي؟",
        questionEn: "What is the proper security practice when surfacing an unexpected or database failure to an end user?",
        optionsAr: [
          "إرسال نص Stack Trace الكامل للمستخدم لتسهيل التصحيح.",
          "إرسال جملة SQL التي فشلت مع قيم المعاملات.",
          "تسجيل التفاصيل التقنية داخليًا مع معرّف تتبّع وإرجاع رسالة عامة آمنة لا تكشف البنية الداخلية.",
          "إيقاف خادم التطبيق فورًا.",
        ],
        optionsEn: [
          "Return the full stack trace to the client for easier debugging.",
          "Return the failing SQL statement and parameter values.",
          "Log technical details internally with a trace ID and return a generic safe message that leaks no internals.",
          "Shut down the application server immediately.",
        ],
        answer: 2,
        explanationAr: "كشف تفاصيل الأخطاء الداخلية يسهّل على المهاجمين استكشاف بنية النظام وثغراته؛ يجب تعتيم الاستجابة الخارجية.",
        explanationEn: "Exposing internal error details aids attacker reconnaissance; always redact external responses while logging safely internally.",
      },
    ],
  },
];
