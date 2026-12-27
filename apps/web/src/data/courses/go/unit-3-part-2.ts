import type { CourseLesson } from "@/data/course-types";

export const goUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "go-observability-security",
    titleAr:
      "المراقبة والأمان في `Go`: تسجيل منظم بـ`slog`، وإعدادات وأسرار بيئة، وتحقق حدود، وتشفير قياسي وفحص ثغرات",
    titleEn:
      "Observability and security in Go: structured logging with slog, environment config and secrets, boundary validation, standard cryptography, and vulnerability scanning",
    summaryAr:
      "خدمة لا تُراقب لا تُدار: تسجيل منظم بـ`log/slog` بحقول قابلة للبحث ومعرّف طلب يربط كل سطر، ومقاييس وتتبع عند الحاجة، وفحص صحة صادق. وأمان حدود صارم: إعدادات من بيئة لا كود، وأسرار لا تُسجل ولا تُرتكب في مستودع، وتحقق مدخلات عند كل حد، وتشفير من مكتبة قياسية بأدوات حديثة لا اختراع ذاتي، وفحص ثغرات اعتماديات بـ`govulncheck`. نتعلم بناء طبقة مراقبة وأمان عملية لخدمة `Go` إنتاجية دون تسريب أسرار في سجلات أو أخطاء أو صور حاويات.",
    summaryEn:
      "A service that is not observed cannot be operated: structured logging with log/slog in searchable fields and a request ID tying every line, metrics and tracing when needed, and honest health checks. And strict boundary security: configuration from environment not code, secrets never logged or committed to a repository, input validation at every boundary, cryptography from the standard library with modern tools not self-invention, and dependency vulnerability scanning with govulncheck. We learn building a practical observability and security layer for a production Go service without leaking secrets into logs, errors, or container images.",
    duration: "70 دقيقة",
    source: "https://go.dev/blog/slog",
    prerequisitesAr: [
      "درس خوادم `HTTP`: وسطاء وأخطاء آمنة ومهلات حدود.",
      "درس البيانات: فك صارم وتحقق معنى عند حدود ثقة.",
      "فهم بيئة تشغيل حاوية ومتغيرات بيئة من سياق نشر عام.",
    ],
    prerequisitesEn: [
      "The HTTP servers lesson: middleware, safe errors, and boundary timeouts.",
      "The data lesson: strict decoding and meaning validation at trust boundaries.",
      "Understanding container runtime and environment variables from general deployment context.",
    ],
    objectivesAr: [
      "تسجيل منظم بـ`slog` بمستويات وحقول ومعرّف طلب بلا أسرار.",
      "تحميل إعدادات من بيئة بتحقق مبكر وفشل سريع عند نقص أو فساد.",
      "إدارة أسرار خارج كود وسجلات وصور، وتدويرها دون إعادة بناء.",
      "تحقق حدود شامل: حجم ونوع ومعنى وصلاحية ملكية مورد.",
      "تشفير قياسي حديث وفحص ثغرات اعتماديات بـ`govulncheck` في `CI`.",
    ],
    objectivesEn: [
      "Structured slog logging with levels, fields, and request ID without secrets.",
      "Load configuration from environment with early validation and fast failure on missing or invalid values.",
      "Manage secrets outside code, logs, and images, rotating them without rebuild.",
      "Comprehensive boundary validation: size, type, meaning, and resource-ownership authorization.",
      "Modern standard cryptography and dependency vulnerability scanning with govulncheck in CI.",
    ],
    explanationAr: [
      "تسجيل منظم بـ`log/slog` يخرج حقولًا مفتاحًا وقيمة أو `JSON` تبحث فيه الأنظمة وتجمع، بدل جمل نصية حرة لا تُستعلم. مستويات بمعنى: `Debug` تطوير، و`Info` أحداث تشغيل طبيعية، و`Warn` تدهور يستحق انتباهًا، و`Error` فشل يحتاج تصرفًا؛ تسجيل كل شيء خطأ يغرق الإشارة. معرّف طلب ينتشر بسياق ويربط سطور طلب واحد عبر طبقات، وحقول ثابتة كخدمة وإصدار وبيئة. قاعدة حديدية: لا أسرار ولا كلمات مرور ولا رموز ولا بيانات شخصية حساسة في سجل أبدًا، ولو مقنعة جزئيًا؛ سجلات تُنسخ وتُحفظ وتتسرب.",
      "إعدادات من بيئة التشغيل لا كود: منفذ ومهلات وعناوين تابعة وحدود، تُحمّل عند بدء وتُتحقق فورًا فيفشل إقلاع فاسد بصوت عالٍ بدل عمل نصف مهيأ. أسرار من مدير أسرار أو بيئة محمية، لا ملف في مستودع ولا قيمة افتراضية إنتاجية في كود، وتدويرها بتغيير بيئة وإعادة تشغيل لا إعادة بناء صورة. صورة حاوية تحمل سرًا طبقة قابلة للاستخراج لكل من يصلها؛ الأسرار وقت تشغيل فقط. وافصل إعدادات بيئات تطوير وإنتاج بقيم لا بفروع كود متناثرة تختبر مسارًا وتنشر آخر.",
      "أمان حدود طبقات: حجم ونوع وشكل عند فك، ومعنى عند تحقق، ومصادقة هوية، وتفويض ملكية مورد بعينه داخل منطق عمل، وحد معدل ضد إغراق، ومهلات ضد تعليق. كل طبقة تفترض فشل ما قبلها. تشفير من مكتبة قياسية: `crypto/tls` بتهيئة حديثة، وتجزئة كلمات مرور بخوارزمية بطيئة مخصصة من حزم معروفة لا `SHA` سريع، وعشوائية أمنية بـ`crypto/rand` لا `math/rand`، ومقارنة رموز بزمن ثابت `subtle.ConstantTimeCompare`. لا تخترع تشفيرًا أبدًا؛ اخترع منتجك فوق أدوات مجربة.",
      "اعتماديات سطح هجوم: كل حزمة خارجية كود يعمل بصلاحياتك، فقلّلها وراجعها وثبّت إصداراتها بمجموع تحقق في `go.sum`، وافحص ثغراتها بـ`govulncheck` في `CI` وعند كل تحديث، فهو يربط الثغرة بكود تستدعيه فعلًا لا مجرد وجود حزمة. حدّث `Go` نفسها دوريًا لإصلاحات أمان، وافحص صورة حاوية وثنائيًا قبل نشر. مراقبة بلا أمان تسرب، وأمان بلا مراقبة أعمى؛ الطبقتان معًا تشغيل ناضج.",
    ],
    explanationEn: [
      "Structured logging with log/slog emits key-value fields or JSON that systems search and aggregate, instead of free-text sentences that cannot be queried. Levels with meaning: Debug for development, Info for normal operational events, Warn for degradation deserving attention, Error for failure needing action; logging everything as error drowns the signal. A request ID propagates via context tying one request's lines across layers, with fixed fields like service, version, and environment. Iron rule: no secrets, passwords, tokens, or sensitive personal data in a log ever, even partially masked; logs get copied, retained, and leaked.",
      "Configuration from the runtime environment, not code: port, timeouts, downstream addresses, and limits, loaded at startup and validated immediately so corrupt boot fails loudly instead of half-configured operation. Secrets from a secret manager or protected environment, never a repository file or production default in code, rotated by environment change and restart, not image rebuild. A container image carrying a secret is an extractable layer for anyone reaching it; secrets at runtime only. Separate development and production configuration by values, not scattered code branches testing one path and deploying another.",
      "Boundary security in layers: size, type, and shape at decoding; meaning at validation; identity authentication; per-resource ownership authorization inside business logic; rate limiting against flooding; timeouts against hanging. Each layer assumes the previous may fail. Cryptography from the standard library: crypto/tls with modern configuration, password hashing with a dedicated slow algorithm from known packages not fast SHA, secure randomness via crypto/rand not math/rand, and constant-time token comparison via subtle.ConstantTimeCompare. Never invent cryptography; invent your product atop battle-tested tools.",
      "Dependencies are attack surface: every external package is code running with your privileges, so minimize, review, and pin them with checksums in go.sum, scanning vulnerabilities with govulncheck in CI and at every update; it ties a vulnerability to code you actually call, not mere package presence. Update Go itself periodically for security fixes, and scan container image and binary before deploy. Observability without security leaks; security without observability is blind; both together are mature operations.",
    ],
    sections: [
      {
        title: {
          ar: "تسجيل منظم بمعرّف طلب وحقول آمنة",
          en: "Structured logging with request ID and safe fields",
        },
        paragraphs: {
          ar: [
            "مسجل `slog` بصيغة `JSON` وحقول خدمة ثابتة، وسطر طلب بمعرّف وطريقة ومسار وحالة وزمن، بلا أي سر أو جسم طلب. نظام تجميع يبحث بالمعرّف فيعيد قصة طلب كاملة عبر طبقات. لاحظ مستوى `Info` لحدث طبيعي و`Error` لفشل يحتاج تصرفًا، لا كل شيء خطأ.",
            "لا تسجل ترويسات مصادقة ولا أجسامًا كاملة ولا بيانات شخصية؛ سجل معرّفات وأحجامًا وحالات تكفي تحقيقًا دون تحويل سجلاتك لقاعدة بيانات حساسة ثانية.",
          ],
          en: [
            "An slog logger in JSON format with fixed service fields, and a request line with ID, method, path, status, and duration, with no secret or request body. An aggregation system searches by ID reconstructing a full request story across layers. Note Info for a normal event and Error for failure needing action, not everything as error.",
            "Never log authentication headers, full bodies, or personal data; log identifiers, sizes, and statuses sufficient for investigation without turning logs into a second sensitive database.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"log/slog"
	"os"
	"time"
)

type ctxKey string

const requestIDKey ctxKey = "request_id"

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{Level: slog.LevelInfo}))
	logger = logger.With("service", "sanad-api", "version", "1.0.0")
	ctx := context.WithValue(context.Background(), requestIDKey, "req-123")
	requestID, _ := ctx.Value(requestIDKey).(string)
	start := time.Now()
	logger.InfoContext(ctx, "request completed",
		"request_id", requestID,
		"method", "GET",
		"path", "/users/1",
		"status", 200,
		"duration_ms", time.Since(start).Milliseconds(),
	)
	logger.ErrorContext(ctx, "downstream failed",
		"request_id", requestID,
		"dependency", "database",
		"error_kind", "timeout",
	)
}`,
          explanation: {
            ar: "سطرا `JSON` منظمان بحقول ثابتة ومعرّف طلب ومستويين بمعنى، بلا سر أو جسم أو بيانات حساسة.",
            en: "Two structured JSON lines with fixed fields, request ID, and meaningful levels, with no secret, body, or sensitive data.",
          },
          expectedOutput:
            "Two JSON log lines: request completed at INFO with status 200, downstream failed at ERROR with error_kind timeout, both carrying request_id req-123.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا أسرار في سجل أبدًا ولو مقنعة",
            en: "Security note: no secrets in logs ever, even masked",
          },
          body: {
            ar: "رمز مقنع جزئيًا ما زال معلومة، وسجلات تُحفظ وتُنسخ لأنظمة كثيرة؛ سجل معرّفًا وحالة فقط، وعالج السر نفسه في حدوده الضيقة لا في كل سطر.",
            en: "A partially masked token is still information, and logs are retained and copied to many systems; log only identifier and status, handling the secret itself within its narrow boundary.",
          },
        },
      },
      {
        title: {
          ar: "إعدادات بيئة بتحقق مبكر وفشل سريع",
          en: "Environment configuration with early validation and fast failure",
        },
        paragraphs: {
          ar: [
            "تحميل إعدادات من بيئة بتحقق فوري: منفذ صالح، وعنوان قاعدة مطلوب، ومهلة موجبة، وفشل إقلاع واضح عند نقص بدل عمل نصف مهيأ ينهار عند أول طلب. سر يُقرأ ولا يُطبع أبدًا، ويظهر في الخرج وجوده فقط لا قيمته. هذا عقد تشغيل يجعل نشرًا فاسدًا يفشل عند بدء لا عند عميل.",
            "قيم افتراضية آمنة لتطوير محلي فقط، ولا افتراضي إنتاجي لسر أو عنوان حساس؛ غياب إعداد إنتاجي يجب أن يصرخ لا أن يخمن.",
          ],
          en: [
            "Loading configuration from environment with immediate validation: valid port, required database address, positive timeout, and clear boot failure on missing values instead of half-configured operation crashing at first request. A secret is read and never printed; output shows only its presence, not its value. This operational contract makes a bad deploy fail at startup, not at a client.",
            "Safe defaults for local development only, and no production default for a secret or sensitive address; missing production configuration must scream, not guess.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
	"os"
	"strconv"
	"time"
)

type Config struct {
	Port     int
	DBAddr   string
	Secret   string
	Timeout  time.Duration
}

func loadConfig(getenv func(string) string) (Config, error) {
	portText := getenv("PORT")
	if portText == "" {
		portText = "8080"
	}
	port, err := strconv.Atoi(portText)
	if err != nil || port < 1 || port > 65535 {
		return Config{}, errors.New("invalid PORT")
	}
	dbAddr := getenv("DB_ADDR")
	if dbAddr == "" {
		return Config{}, errors.New("DB_ADDR required")
	}
	secret := getenv("API_SECRET")
	if len(secret) < 16 {
		return Config{}, errors.New("API_SECRET required, at least 16 chars")
	}
	return Config{Port: port, DBAddr: dbAddr, Secret: secret, Timeout: 10 * time.Second}, nil
}

func main() {
	env := map[string]string{
		"PORT": "9090", "DB_ADDR": "db.internal:5432",
		"API_SECRET": "a-very-long-secret-value",
	}
	cfg, err := loadConfig(func(k string) string { return env[k] })
	fmt.Println("config err:", err)
	fmt.Printf("port=%d db=%s secretPresent=%v timeout=%s\\n",
		cfg.Port, cfg.DBAddr, cfg.Secret != "", cfg.Timeout)
	_, err = loadConfig(func(k string) string { return os.Getenv(k) })
	fmt.Println("missing env rejected:", err != nil, err)
}`,
          explanation: {
            ar: "إعدادات كاملة تُقبل وسر لا يُطبع، وبيئة ناقصة تُرفض عند إقلاع برسالة واضحة لا انهيار لاحق.",
            en: "Complete configuration accepted with secret never printed; missing environment rejected at boot with a clear message, not a later crash.",
          },
          expectedOutput:
            "config err: <nil>; port=9090 db=db.internal:5432 secretPresent=true timeout=10s; missing env rejected: true with a required-variable error.",
        },
        table: {
          title: {
            ar: "جدول قرار: طبقات أمان ومراقبة",
            en: "Decision table: security and observability layers",
          },
          headers: {
            ar: ["الطبقة", "الأداة", "تحمي أو تكشف", "احذر"],
            en: ["Layer", "Tool", "Protects or reveals", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "تسجيل منظم",
                "`slog` بحقول ومعرّف طلب",
                "قصة طلب قابلة لبحث",
                "أسرار أو أجسام في سطر",
              ],
              cellsEn: [
                "Structured logging",
                "slog with fields and request ID",
                "Searchable request story",
                "Secrets or bodies in a line",
              ],
            },
            {
              cellsAr: [
                "إعدادات وأسرار",
                "بيئة ومدير أسرار",
                "تدوير بلا إعادة بناء",
                "سر في كود أو صورة أو سجل",
              ],
              cellsEn: [
                "Config and secrets",
                "Environment and secret manager",
                "Rotation without rebuild",
                "Secret in code, image, or log",
              ],
            },
            {
              cellsAr: [
                "حدود إدخال",
                "حجم وفك صارم وتحقق معنى",
                "حقن واستنزاف وفساد معنى",
                "شكل صالح بلا صلاحية ملكية",
              ],
              cellsEn: [
                "Input boundaries",
                "Size, strict decode, meaning validation",
                "Injection, exhaustion, meaning corruption",
                "Valid shape without ownership authorization",
              ],
            },
            {
              cellsAr: [
                "تشفير",
                "مكتبة قياسية حديثة",
                "سرية وسلامة مجربة",
                "اختراع ذاتي أو عشوائية ضعيفة",
              ],
              cellsEn: [
                "Cryptography",
                "Modern standard library",
                "Battle-tested confidentiality and integrity",
                "Self-invention or weak randomness",
              ],
            },
            {
              cellsAr: [
                "اعتماديات",
                "`govulncheck` في `CI`",
                "ثغرات كود تستدعيه فعلًا",
                "فحص نادر عند إصدار فقط",
              ],
              cellsEn: [
                "Dependencies",
                "govulncheck in CI",
                "Vulnerabilities in code you actually call",
                "Rare scanning only at release",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فشل إقلاع صريح خير من عمل نصف مهيأ",
            en: "Warning: explicit boot failure beats half-configured operation",
          },
          body: {
            ar: "خدمة تقلع بلا سر أو عنوان قاعدة ثم تنهار عند أول طلب تخفي عيب نشر حتى يراه عميل؛ تحقق مبكر يجعل الفشل عند نشر حيث يُصلح فورًا.",
            en: "A service booting without secret or database address then crashing at first request hides a deploy defect until a client sees it; early validation makes failure happen at deploy where it is fixed at once.",
          },
        },
      },
      {
        title: {
          ar: "عشوائية أمنية ومقارنة ثابتة الزمن لرموز",
          en: "Secure randomness and constant-time token comparison",
        },
        paragraphs: {
          ar: [
            "توليد رمز جلسة بـ`crypto/rand` ومقارنته بزمن ثابت حتى لا يسرّب زمن الرد عدد الأحرف الصحيحة لمهاجم يقيس. عشوائية `math/rand` قابلة تنبؤ فلا تصلح رموزًا أو مفاتيح أبدًا. هذه تفاصيل صغيرة في كود قصير تفرق بين أمان حقيقي وشكل أمان.",
            "كلمات مرور لا تُجزأ بـ`SHA` سريع؛ خوارزمية بطيئة مخصصة بملح من حزمة معروفة، ولا تُخزن ولا تُسجل خامًا في أي طبقة.",
          ],
          en: [
            "Generating a session token with crypto/rand and comparing it in constant time so response timing does not leak correct-character count to a measuring attacker. math/rand randomness is predictable and never suits tokens or keys. These small details in short code separate real security from security's appearance.",
            "Passwords are never hashed with fast SHA; a dedicated slow salted algorithm from a known package, never stored or logged raw in any layer.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"crypto/rand"
	"crypto/subtle"
	"encoding/hex"
	"fmt"
)

func newToken() (string, error) {
	buf := make([]byte, 32)
	if _, err := rand.Read(buf); err != nil {
		return "", err
	}
	return hex.EncodeToString(buf), nil
}

func tokenMatches(given, expected string) bool {
	if len(given) != len(expected) {
		return false
	}
	return subtle.ConstantTimeCompare([]byte(given), []byte(expected)) == 1
}

func main() {
	token, err := newToken()
	fmt.Println("token length:", len(token), "err:", err)
	fmt.Println("correct token matches:", tokenMatches(token, token))
	fmt.Println("wrong token matches:", tokenMatches("0000", token))
}`,
          explanation: {
            ar: "رمز 32 بايتًا عشوائيًا أمنيًا بطول سداسي عشري مضاعف، ومقارنة ثابتة الزمن تقبل الصحيح وترفض الخاطئ.",
            en: "A 32-byte cryptographically random token with doubled hex length; constant-time comparison accepts the correct and rejects the wrong.",
          },
          expectedOutput:
            "token length: 64 err: <nil>; correct token matches: true; wrong token matches: false.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص ثغرات اعتماديات في كل تغيير",
            en: "Tip: scan dependency vulnerabilities on every change",
          },
          body: {
            ar: "`govulncheck` في `CI` يربط ثغرة بكود تستدعيه فعلًا فيقلل ضجيجًا كاذبًا؛ شغّله عند تحديث اعتماديات ودوريًا لأن ثغرات تُكتشف في كود لم يتغير.",
            en: "govulncheck in CI ties a vulnerability to code you actually call, reducing false noise; run it on dependency updates and periodically because vulnerabilities are discovered in unchanged code.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: تسجيل كل شيء بمستوى خطأ فيغرق الإشارة الحقيقية",
          en: "Trap: logging everything at error level drowning the real signal",
        },
        body: {
          ar: "مستويات بلا معنى تجعل مناوبًا يتجاهل سجلاتك كلها. حدث طبيعي `Info`، وتدهور `Warn`، وفشل يحتاج تصرفًا `Error` فقط.",
          en: "Meaningless levels make an on-call engineer ignore all your logs. Normal events Info, degradation Warn, failure needing action Error only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: سر افتراضي في كود أو صورة حاوية قابلة استخراج",
          en: "Trap: a default secret in code or an extractable container image",
        },
        body: {
          ar: "افتراضي إنتاجي يصل لكل نسخة، وصورة تحمل سرًا طبقة يقرأها من يصلها. أسرار وقت تشغيل من بيئة محمية أو مدير أسرار فقط.",
          en: "A production default reaches every copy, and an image carrying a secret is a layer readable by whoever reaches it. Runtime secrets from protected environment or secret manager only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: عشوائية ضعيفة لرموز أو تجزئة سريعة لكلمات مرور",
          en: "Security trap: weak randomness for tokens or fast hashing for passwords",
        },
        body: {
          ar: "`math/rand` متنبأ به و`SHA` سريع يكسر بقوة غاشمة؛ `crypto/rand` لرموز وخوارزمية بطيئة مخصصة لكلمات مرور من حزم مجربة.",
          en: "math/rand is predictable and fast SHA breaks by brute force; crypto/rand for tokens and a dedicated slow algorithm for passwords from battle-tested packages.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مسجل طلب بمعرّف وحقول آمنة ووسيط",
          en: "Exercise 1: a request logger with ID, safe fields, and middleware",
        },
        prompt: {
          ar: "اكتب وسيطًا يولّد معرّف طلب عشوائيًا أمنيًا قصيرًا، ويضعه في سياق وترويسة استجابة، ويسجل منظمًا طريقة ومسارًا وحالة وزمنًا بلا ترويسات مصادقة، واختبره بطلبين.",
          en: "Write middleware generating a short secure-random request ID, placing it in context and a response header, logging method, path, status, and duration structured without authentication headers; test with two requests.",
        },
        requirements: {
          ar: [
            "معرّف من `crypto/rand` لا عدّاد متنبأ به وحده.",
            "حالة ملتقطة بمغلّف استجابة وتسجيل منظم بحقول.",
            "لا سر ولا ترويسة مصادقة في أي سطر سجل.",
          ],
          en: [
            "ID from crypto/rand, not a predictable counter alone.",
            "Status captured by a response wrapper and structured field logging.",
            "No secret or authentication header in any log line.",
          ],
        },
        hint: {
          ar: "مغلّف حالة من درس الوسطاء نفسه، ومعرّف يمر بسياق وترويسة حتى يربطه عميل بسجل خادم عند شكوى.",
          en: "The same status wrapper from the middleware lesson; ID via context and header so a client can tie it to a server log when complaining.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"time"
)

type ctxKey string

const requestIDKey ctxKey = "request_id"

type statusWriter struct {
	http.ResponseWriter
	status int
}

func (s *statusWriter) WriteHeader(code int) {
	s.status = code
	s.ResponseWriter.WriteHeader(code)
}

func requestLogger(logger *slog.Logger, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		buf := make([]byte, 8)
		_, _ = rand.Read(buf)
		id := hex.EncodeToString(buf)
		ctx := context.WithValue(r.Context(), requestIDKey, id)
		w.Header().Set("X-Request-ID", id)
		start := time.Now()
		sw := &statusWriter{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(sw, r.WithContext(ctx))
		logger.Info("request completed",
			"request_id", id,
			"method", r.Method,
			"path", r.URL.Path,
			"status", sw.status,
			"duration_ms", time.Since(start).Milliseconds(),
		)
	})
}

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	handler := requestLogger(logger, http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "ok")
	}))
	for i := 0; i < 2; i++ {
		req := httptest.NewRequest(http.MethodGet, "/health", nil)
		req.Header.Set("Authorization", "Bearer should-never-log")
		rec := httptest.NewRecorder()
		handler.ServeHTTP(rec, req)
		fmt.Println("status:", rec.Code, "request id present:", rec.Header().Get("X-Request-ID") != "")
	}
}`,
          explanation: {
            ar: "طلبان بمعرّفين عشوائيين وترويسة ربط وسجل منظم نظيف رغم ترويسة مصادقة حاضرة في الطلب.",
            en: "Two requests with random IDs, a correlation header, and clean structured logs despite an authentication header present in the request.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحميل إعدادات صارم بلا تسريب سر",
          en: "Exercise 2: strict configuration loading without secret leakage",
        },
        prompt: {
          ar: "اكتب محمّل إعدادات من خريطة بيئة وهمية يتحقق من منفذ ومهلة وعنوان وسر طويل، ويرجع أخطاء واضحة لكل نقص، ويطبع ملخصًا آمنًا لا يحوي قيمة السر أبدًا.",
          en: "Write a configuration loader from a fake environment map validating port, timeout, address, and long secret, returning clear errors per deficiency and printing a safe summary never containing the secret value.",
        },
        requirements: {
          ar: [
            "تحقق كل حقل عند تحميل وفشل سريع بأول خطأ واضح.",
            "ملخص آمن يظهر وجود سر لا قيمته.",
            "حالات: كامل، ومنفذ فاسد، وسر قصير، وعنوان غائب.",
          ],
          en: [
            "Validate every field at load with fast failure on the first clear error.",
            "Safe summary showing secret presence, not its value.",
            "Cases: complete, invalid port, short secret, missing address.",
          ],
        },
        hint: {
          ar: "دالة تحميل تستقبل قارئ بيئة كوسيط فتُختبر بخريطة وهمية بلا لمس بيئة عملية حقيقية.",
          en: "A loader taking an environment reader as argument tests with a fake map without touching the real process environment.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"errors"
	"fmt"
	"strconv"
	"time"
)

type Config struct {
	Port    int
	Addr    string
	Secret  string
	Timeout time.Duration
}

func load(env map[string]string) (Config, error) {
	port, err := strconv.Atoi(env["PORT"])
	if err != nil || port < 1 || port > 65535 {
		return Config{}, errors.New("invalid PORT")
	}
	if env["ADDR"] == "" {
		return Config{}, errors.New("ADDR required")
	}
	if len(env["SECRET"]) < 16 {
		return Config{}, errors.New("SECRET too short")
	}
	timeout, err := time.ParseDuration(env["TIMEOUT"])
	if err != nil || timeout <= 0 {
		return Config{}, errors.New("invalid TIMEOUT")
	}
	return Config{Port: port, Addr: env["ADDR"], Secret: env["SECRET"], Timeout: timeout}, nil
}

func main() {
	base := map[string]string{
		"PORT": "8080", "ADDR": "api.internal",
		"SECRET": "0123456789abcdef-long", "TIMEOUT": "5s",
	}
	cfg, err := load(base)
	fmt.Printf("ok err=%v port=%d addr=%s secretPresent=%v timeout=%s\\n",
		err, cfg.Port, cfg.Addr, cfg.Secret != "", cfg.Timeout)
	for name, mutate := range map[string]func(map[string]string){
		"bad port":     func(m map[string]string) { m["PORT"] = "abc" },
		"short secret": func(m map[string]string) { m["SECRET"] = "short" },
		"missing addr": func(m map[string]string) { delete(m, "ADDR") },
	} {
		env := map[string]string{}
		for k, v := range base {
			env[k] = v
		}
		mutate(env)
		_, err := load(env)
		fmt.Println(name, "rejected:", err)
	}
}`,
          explanation: {
            ar: "إعداد كامل قُبل بملخص آمن، وكل نقص رُفض عند تحميل برسالة واضحة قبل أي تشغيل.",
            en: "Complete configuration accepted with a safe summary; every deficiency rejected at load with a clear message before any operation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسجيل منظم بحقول ومعرّف طلب ومستويات بمعنى، وبلا أسرار أبدًا.",
      "إعدادات بيئة بتحقق مبكر وفشل إقلاع صريح، وأسرار وقت تشغيل فقط.",
      "أمان حدود طبقات: شكل ومعنى ومصادقة وتفويض ملكية وحدود ومهلات.",
      "تشفير قياسي حديث وعشوائية أمنية ومقارنة ثابتة، لا اختراع ذاتي.",
      "اعتماديات قليلة مثبتة مفحوصة ثغرات بـ`govulncheck` في `CI`.",
    ],
    takeawaysEn: [
      "Structured logging with fields, request ID, and meaningful levels, never with secrets.",
      "Environment configuration with early validation and explicit boot failure; runtime-only secrets.",
      "Layered boundary security: shape, meaning, authentication, ownership authorization, limits, and timeouts.",
      "Modern standard cryptography, secure randomness, and constant-time comparison; no self-invention.",
      "Few pinned dependencies vulnerability-scanned with govulncheck in CI.",
    ],
    glossary: [
      {
        term: "Structured Logging",
        definition: {
          ar: "تسجيل حقول مفتاح وقيمة قابلة بحث وتجميع بدل جمل نصية حرة.",
          en: "Logging key-value fields searchable and aggregatable instead of free-text sentences.",
        },
      },
      {
        term: "Request ID",
        definition: {
          ar: "معرّف يربط سطور طلب واحد عبر طبقات ويرجع للعميل لربط شكوى بسجل.",
          en: "An identifier tying one request's lines across layers, returned to the client to tie a complaint to a log.",
        },
      },
      {
        term: "Secret Management",
        definition: {
          ar: "حفظ أسرار خارج كود وصور وسجلات وتدويرها ببيئة تشغيل محمية.",
          en: "Keeping secrets outside code, images, and logs, rotating via protected runtime environment.",
        },
      },
      {
        term: "Constant-Time Compare",
        definition: {
          ar: "مقارنة رموز بزمن لا يعتمد على موضع اختلاف حتى لا يتسرب بقياس زمن.",
          en: "Comparing tokens in time independent of difference position so nothing leaks via timing measurement.",
        },
      },
      {
        term: "govulncheck",
        definition: {
          ar: "أداة فحص ثغرات اعتماديات تربط ثغرة بكود تستدعيه فعلًا في مشروعك.",
          en: "A dependency vulnerability scanner tying a vulnerability to code your project actually calls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-observability-security-demo.js
// Simulates structured logging and strict config loading.
function log(level, msg, fields) {
  console.log(JSON.stringify({ level, msg, ...fields }));
}
log("INFO", "request completed", { request_id: "req-123", method: "GET", path: "/users/1", status: 200 });
log("ERROR", "downstream failed", { request_id: "req-123", dependency: "database", error_kind: "timeout" });
function loadConfig(env) {
  const port = Number(env.PORT || "8080");
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error("invalid PORT");
  if (!env.DB_ADDR) throw new Error("DB_ADDR required");
  if (!env.API_SECRET || env.API_SECRET.length < 16) throw new Error("API_SECRET required");
  return { port, db: env.DB_ADDR, secretPresent: true };
}
console.log(loadConfig({ PORT: "9090", DB_ADDR: "db.internal:5432", API_SECRET: "a-very-long-secret" }));
console.log("no secrets in logs, code, or images ever");`,
    quiz: [
      {
        questionAr:
          "سجلات خدمة تحوي رموز مصادقة كاملة لتسهيل تحقيق، وتُنسخ لأنظمة تجميع كثيرة. ما الحكم؟",
        questionEn:
          "Service logs contain full authentication tokens to ease investigation, copied to many aggregation systems. Judgment?",
        optionsAr: [
          "مقبول ما دامت أنظمة التجميع داخلية اليوم",
          "قنّع نصف الرمز فقط فيصبح آمنًا تمامًا",
          "تسريب أسرار محظور؛ سجل معرّف طلب وحالة فقط وعالج سرًا في حدوده الضيقة",
          "سجل الرمز مشفرًا بمفتاح في الكود نفسه",
        ],
        optionsEn: [
          "Acceptable while aggregation systems are internal today",
          "Mask half the token and it becomes fully safe",
          "Forbidden secret leakage; log only request ID and status, handling the secret within its narrow boundary",
          "Log the token encrypted with a key in the code itself",
        ],
        answer: 2,
        explanationAr:
          "سجلات تُحفظ وتُنسخ وتتسرب؛ سر فيها ينتشر بلا سيطرة، ومعرّف وحالة يكفيان تحقيقًا آمنًا.",
        explanationEn:
          "Logs are retained, copied, and leaked; a secret in them spreads uncontrolled, while ID and status suffice for safe investigation.",
      },
      {
        questionAr:
          "خدمة تقلع بنجاح ظاهري بلا عنوان قاعدة ثم تنهار عند أول طلب عميل. ما العقد المنتهك؟",
        questionEn:
          "A service apparently boots without a database address then crashes at the first client request. What contract is broken?",
        optionsAr: [
          "تحقق إعدادات مبكر وفشل إقلاع صريح عند نقص أو فساد",
          "زيادة مهلة طلب العميل حتى تصل القاعدة",
          "إعادة محاولة اتصال قاعدة بلا حد عند كل طلب",
          "إخفاء انهيار الإقلاع بحالة نجاح فارغة",
        ],
        optionsEn: [
          "Early configuration validation and explicit boot failure on missing or invalid values",
          "Increasing client request timeout until the database arrives",
          "Unbounded database connection retry per request",
          "Hiding boot crash behind an empty success status",
        ],
        answer: 0,
        explanationAr:
          "عيب نشر يجب أن يفشل عند نشر حيث يُصلح، لا عند عميل حيث يصبح حادثًا؛ تحقق مبكر يحقق ذلك.",
        explanationEn:
          "A deploy defect must fail at deploy where it is fixed, not at a client where it becomes an incident; early validation achieves that.",
      },
      {
        questionAr:
          "رموز جلسة تولّد بعشوائية `math/rand` وتقارن بمساواة عادية. ما خطران؟",
        questionEn:
          "Session tokens are generated with math/rand randomness and compared with ordinary equality. What two dangers?",
        optionsAr: [
          "رموز طويلة أكثر من اللازم وخرج بطيء",
          "عشوائية متنبأ بها ومقارنة تسرّب بزمنها؛ `crypto/rand` ومقارنة ثابتة الزمن",
          "ترميز سداسي عشري يضاعف الطول بلا فائدة",
          "تخزين رموز في ذاكرة بدل قاعدة بيانات",
        ],
        optionsEn: [
          "Overly long tokens and slow output",
          "Predictable randomness and timing-leaking comparison; crypto/rand and constant-time comparison",
          "Hex encoding doubling length uselessly",
          "Storing tokens in memory instead of a database",
        ],
        answer: 1,
        explanationAr:
          "تنبؤ بعشوائية وتسريب زمني يكسرا سرية رمز رغم طوله؛ أدوات قياسية أمنية مصممة لهذين الخطرين بالذات.",
        explanationEn:
          "Randomness prediction and timing leakage break token secrecy despite length; standard secure tools are designed for exactly these dangers.",
      },
      {
        questionAr:
          "اعتماديات كثيرة غير مفحوصة ثغرات منذ إصدار قبل سنة. ما البوابة الناقصة؟",
        questionEn:
          "Many dependencies have not been vulnerability-scanned since a release a year ago. Missing gate?",
        optionsAr: [
          "تحديث كل اعتماديات لأحدث إصدار بلا مراجعة أو اختبار",
          "حذف ملف مجموعات تحقق لتسهيل تحديث صامت",
          "نسخ كود اعتماديات داخل مشروع لإخفائها عن فحص",
          "`govulncheck` في `CI` وعند تحديث ودوريًا، مع تقليل اعتماديات وتثبيت إصدارات",
        ],
        optionsEn: [
          "Updating all dependencies to latest without review or testing",
          "Deleting the checksum file to ease silent updates",
          "Copying dependency code into the project to hide it from scanning",
          "govulncheck in CI, on updates, and periodically, with minimized pinned dependencies",
        ],
        answer: 3,
        explanationAr:
          "ثغرات تُكتشف في كود لم يتغير؛ فحص دوري مربوط بكود مستدعى فعلًا يجعل إصلاحًا قرارًا واعيًا لا مفاجأة حادث.",
        explanationEn:
          "Vulnerabilities are discovered in unchanged code; periodic scanning tied to actually-called code makes fixing a conscious decision, not an incident surprise.",
      },
    ],
  },
  {
    slug: "go-deployment",
    titleAr:
      "النشر في `Go`: ثنائي ثابت وترجمة متقاطعة، وصورة حاوية صغيرة، و`CI` ببوابات جودة، وإصدارات دلالية",
    titleEn:
      "Deployment in Go: static binary and cross-compilation, a small container image, CI with quality gates, and semantic releases",
    summaryAr:
      "نشر `Go` ثمرة تصميمها: ثنائي تنفيذي واحد ثابت يترجم متقاطعًا لأي نظام ومعالج بمتغيري بيئة، ويعمل في صورة حاوية شبه فارغة بلا منصة مثبّتة، فيصغر سطح هجوم وسرعة إقلاع ونشر. خط `CI` ببوابات — تنسيق وفحص واختبار وسباق وثغرات وبناء — يمنع كودًا فاسدًا من الوصول لإنتاج، وإصدارات دلالية وسجل تغييرات يجعلان ترقية وتراجعًا قرارات واعية. نتعلم بناء ثنائي مُصغّر بمعلومات إصدار، وصورة متعددة المراحل، وبوابات جودة آلية، وخطة تراجع قبل أول نشر لا بعده.",
    summaryEn:
      "Go deployment is its design's fruit: one static executable cross-compiling to any OS and CPU with two environment variables, running in a near-empty container image with no installed platform, shrinking attack surface and speeding startup and deployment. A CI pipeline with gates—format, vet, test, race, vulnerabilities, build—keeps broken code from production, and semantic releases with a changelog make upgrade and rollback conscious decisions. We learn building a stripped binary with version information, a multi-stage image, automated quality gates, and a rollback plan before first deploy, not after.",
    duration: "65 دقيقة",
    source: "https://go.dev/doc/install/source",
    prerequisitesAr: [
      "درس الأدوات والوحدات: بناء واعتماديات ومساحات عمل.",
      "درس المراقبة والأمان: إعدادات بيئة وأسرار وقت تشغيل.",
      "فهم حاوية وصورة وخط `CI` من سياق نشر عام.",
    ],
    prerequisitesEn: [
      "The toolchain and modules lesson: building, dependencies, and workspaces.",
      "The observability and security lesson: environment configuration and runtime secrets.",
      "Understanding containers, images, and CI pipelines from general deployment context.",
    ],
    objectivesAr: [
      "بناء ثنائي ثابت مُصغّر بمعلومات إصدار مضمنة وقت بناء.",
      "ترجمة متقاطعة لأنظمة ومعالجات متعددة بمتغيري بيئة.",
      "صورة حاوية متعددة المراحل صغيرة بمستخدم غير جذري وبلا أسرار.",
      "خط `CI` ببوابات تنسيق وفحص واختبار وسباق وثغرات وبناء.",
      "إصدار دلالي وسجل تغييرات وخطة تراجع موثقة قبل نشر.",
    ],
    objectivesEn: [
      "Build a stripped static binary with version information embedded at build time.",
      "Cross-compile for multiple operating systems and CPUs with two environment variables.",
      "A small multi-stage container image with non-root user and no secrets.",
      "A CI pipeline with format, vet, test, race, vulnerability, and build gates.",
      "Semantic release, changelog, and a documented rollback plan before deploying.",
    ],
    explanationAr: [
      "ثنائي `Go` يحمل وقت تشغيله ومكتبته، وبناء `CGO_ENABLED=0` يجعله ثابتًا بلا اعتماد مكتبات نظام، فيعمل على خادم عارٍ أو صورة فارغة. أعلام `-ldflags='-s -w'` تصغّره بحذف رموز تصحيح، وحقن إصدار بمتغير بناء يجعل ثنائيًا يعرف نسخته عند تشخيص. ترجمة متقاطعة `GOOS` و`GOARCH` تنتج ثنائيات لينكس وويندوز و`macOS` ومعالجات `amd64` و`arm64` من جهاز واحد، بلا آلات افتراضية ولا سلاسل أدوات متقاطعة معقدة. تحقق دائمًا بتشغيل ثنائي هدف أو اختباره في بيئته، فترجمة ناجحة لا تعني سلوكًا صحيحًا على منصة أخرى.",
      "صورة حاوية متعددة المراحل: مرحلة بناء بصورة `Go` كاملة تترجم وتختبر، ومرحلة تشغيل بصورة ضئيلة — `scratch` فارغة أو `distroless` بشهادات ومنطقة زمنية — تحمل ثنائيًا فقط ومستخدمًا غير جذري. سطح هجوم صغير: لا صدفة ولا أدوات ولا مكتبات زائدة يستغلها مهاجم، وحجم صغير نشرًا سريعًا. أسرار لا تدخل صورة أبدًا بل بيئة تشغيل، وملفات إعدادات غير حساسة فقط. صورة `scratch` تحتاج شهادات جذور `CA` لاتصالات `TLS` خارجية تُنسخ صراحة، ونسيانها عطل إنتاجي كلاسيكي يظهر عند أول اتصال آمن.",
      "بوابات `CI` بترتيب سريع لفاشل مبكر: تنسيق `gofmt` وفحص `go vet`، واختبارات مع سباق وتغطية منطق حرج، وفحص ثغرات `govulncheck`، وبناء ثنائي وصورة. بوابة تُتخطى عند ضغط ليست بوابة؛ اجعلها سريعة حتى لا تُغرى بتجاوزها. ذاكرة مؤقتة لوحدات وبناء تسرّع خطًا دون إخفاء فشل. نشر تدريجي بفحص صحة ومراقبة أخطاء وزمن استجابة، وتراجع بضغطة لإصدار سابق معروف جيد؛ خطة تراجع تُكتب وتُجرَّب قبل أول نشر إنتاجي لا تُخترع أثناء حادث.",
      "إصدارات دلالية (`SemVer`) عقد توافق: رئيسي لكسر، وفرعي لميزة متوافقة، وتصحيحي لإصلاح، وسجل تغييرات يشرح أثرًا على مستخدم لا قائمة التزامات خام. وسم `Git` وإصدار بثنائيات منصات ومجاميع تحقق يجعلان توزيع أداة موثوقًا قابل تحقق. مكتبة منشورة تلتزم توافق واجهتها العامة؛ كسرها بلا رئيسي جديد خيانة مستهلكين. وثّق ترقية وتراجعًا وهجرات بيانات عكسية أو غير عكسية بصراحة قبل نشر يمس بيانات إنتاج.",
    ],
    explanationEn: [
      "A Go binary carries its runtime and library, and building with CGO_ENABLED=0 makes it static without system library dependence, running on a bare server or empty image. Flags -ldflags='-s -w' strip it by removing debug symbols, and injecting version via a build variable makes a binary know its version when diagnosing. Cross-compilation with GOOS and GOARCH produces Linux, Windows, and macOS binaries for amd64 and arm64 from one machine, with no virtual machines or complex cross toolchains. Always verify by running or testing a target binary in its environment; successful compilation does not mean correct behavior on another platform.",
      "A multi-stage container image: a build stage with a full Go image compiling and testing, and a runtime stage with a tiny image—empty scratch or distroless with certificates and timezone—carrying only the binary and a non-root user. Small attack surface: no shell, tools, or extra libraries for an attacker, and small size for fast deployment. Secrets never enter an image, only runtime environment, and only non-sensitive config files. A scratch image needs CA root certificates for external TLS connections copied explicitly; forgetting them is a classic production failure appearing at the first secure connection.",
      "CI gates ordered fast-to-fail-early: gofmt formatting and go vet, tests with race and critical-logic coverage, govulncheck vulnerability scanning, and binary and image builds. A gate skipped under pressure is no gate; make it fast so nobody is tempted to bypass it. Module and build caching speeds the pipeline without hiding failure. Gradual deployment with health checks and error/latency monitoring, and one-click rollback to a known-good previous release; a rollback plan is written and rehearsed before first production deploy, not invented during an incident.",
      "Semantic versioning (SemVer) is a compatibility contract: major for breaking, minor for compatible features, patch for fixes, with a changelog explaining user impact, not a raw commit list. A Git tag and release with platform binaries and checksums make tool distribution trustworthy and verifiable. A published library honors its public interface compatibility; breaking it without a new major betrays consumers. Document upgrade, rollback, and reversible or irreversible data migrations honestly before a deploy touching production data.",
    ],
    sections: [
      {
        title: {
          ar: "بناء ثنائي ثابت وترجمة متقاطعة وإصدار مضمن",
          en: "Building a static binary, cross-compiling, and embedded version",
        },
        paragraphs: {
          ar: [
            "أوامر بناء لثلاث منصات من مصدر واحد، وثنائي يعرف إصداره المحقون وقت بناء فيطبعه عند طلب. في مشروع حقيقي متغير إصدار يملؤه خط نشر من وسم `Git`، فيربط تشخيص إنتاج بنسخة كود دقيقة. لاحظ تعطيل `CGO` لثبات كامل ما لم تحتج مكتبة نظام بعينها بقرار واعٍ.",
            "اختبر ثنائي هدف على منصته أو محاكاتها؛ فروق مسارات وشهادات وإشارات نظام لا تظهر في ترجمة ناجحة على جهاز تطوير.",
          ],
          en: [
            "Build commands for three platforms from one source, and a binary knowing its build-time injected version printing it on request. In a real project a version variable is filled by the deploy pipeline from a Git tag, tying production diagnosis to an exact code version. Note disabling CGO for full staticness unless you consciously need a specific system library.",
            "Test a target binary on its platform or emulation; path, certificate, and OS signal differences never appear in successful compilation on a development machine.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

// version is injected at build time:
// go build -ldflags "-s -w -X main.version=v1.2.0" -o app .
var version = "dev"

func main() {
	fmt.Println("sanad-api version:", version)
	fmt.Println("cross-compile examples:")
	fmt.Println("  CGO_ENABLED=0 GOOS=linux   GOARCH=amd64 go build -o app-linux .")
	fmt.Println("  CGO_ENABLED=0 GOOS=linux   GOARCH=arm64 go build -o app-arm64 .")
	fmt.Println("  CGO_ENABLED=0 GOOS=windows GOARCH=amd64 go build -o app.exe .")
	fmt.Println("  CGO_ENABLED=0 GOOS=darwin  GOARCH=arm64 go build -o app-mac .")
}`,
          explanation: {
            ar: "متغير إصدار يُحقن وقت بناء، وأوامر ترجمة متقاطعة لأربع منصات من مصدر واحد بثنائي ثابت.",
            en: "A version variable injected at build time, and cross-compilation commands for four platforms from one source as static binaries.",
          },
          expectedOutput:
            "sanad-api version: dev; then four cross-compile example command lines.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: ثنائي يعرف إصداره يختصر تشخيص إنتاج",
            en: "Note: a binary knowing its version shortens production diagnosis",
          },
          body: {
            ar: "حقن إصدار ووسم بناء يجعلان سؤال «أي نسخة تعمل؟» إجابة أمر واحد، لا تخمينًا من زمن نشر وذاكرة فريق أثناء حادث.",
            en: "Injecting version and build tag makes 'which version is running?' a one-command answer, not guessing from deploy time and team memory during an incident.",
          },
        },
      },
      {
        title: {
          ar: "صورة حاوية متعددة المراحل صغيرة وآمنة",
          en: "A small, safe multi-stage container image",
        },
        paragraphs: {
          ar: [
            "ملف حاوية بمرحلتي بناء وتشغيل: أولى كاملة تترجم وتختبر، وثانية ضئيلة بثنائي ومستخدم غير جذري وشهادات. حجم نهائي ميغابايتات قليلة وسطح هجوم شبه معدوم. لاحظ نسخ وحدات واعتماديات أولًا لاستفادة ذاكرة طبقات، وبناء بلا شبكة زائدة، ولا سر في أي طبقة.",
            "مستخدم جذري داخل حاوية صلاحية زائدة عند اختراق؛ غير جذري وملفات للقراءة فقط وحدود موارد طبقات دفاع رخيصة لا تتركها لاحقًا.",
          ],
          en: [
            "A container file with build and runtime stages: the first full, compiling and testing; the second tiny with binary, non-root user, and certificates. Final size a few megabytes and near-zero attack surface. Note copying modules and dependencies first for layer-cache benefit, building without excess network, and no secret in any layer.",
            "A root user inside a container is excess privilege on compromise; non-root, read-only files, and resource limits are cheap defense layers not to leave for later.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet: `# syntax=docker/dockerfile:1
FROM golang:1.23 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux go build -ldflags="-s -w" -o /app .

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /app /app
EXPOSE 8080
USER nonroot:nonroot
ENTRYPOINT ["/app"]`,
          explanation: {
            ar: "مرحلة بناء كاملة ومرحلة تشغيل ضئيلة غير جذرية بثنائي فقط، وذاكرة طبقات للاعتماديات وبلا أي سر في صورة.",
            en: "A full build stage and tiny non-root runtime stage with binary only, layer caching for dependencies, and no secret in the image.",
          },
          expectedOutput:
            "A Dockerfile producing a small distroless image running /app as nonroot on port 8080.",
        },
        table: {
          title: {
            ar: "جدول قرار: بوابات نشر إنتاجي",
            en: "Decision table: production deployment gates",
          },
          headers: {
            ar: ["البوابة", "الأداة", "تمنع", "احذر"],
            en: ["Gate", "Tool", "Prevents", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "تنسيق وفحص",
                "`gofmt` و`go vet`",
                "أسلوب فوضوي وأخطاء مشبوهة",
                "بوابة بطيئة تُتخطى تحت ضغط",
              ],
              cellsEn: [
                "Format and vet",
                "gofmt and go vet",
                "Chaotic style and suspicious errors",
                "Slow gate skipped under pressure",
              ],
            },
            {
              cellsAr: [
                "اختبار وسباق",
                "`go test -race`",
                "انحدار سلوك وتزامن غير آمن",
                "اختبارات متذبذبة تفقد ثقة بوابة",
              ],
              cellsEn: [
                "Test and race",
                "go test -race",
                "Behavior regression and unsafe concurrency",
                "Flaky tests destroying gate trust",
              ],
            },
            {
              cellsAr: [
                "ثغرات اعتماديات",
                "`govulncheck`",
                "ثغرة كود مستدعى فعلًا",
                "فحص إصدار فقط لا دوري",
              ],
              cellsEn: [
                "Dependency vulnerabilities",
                "govulncheck",
                "Vulnerability in actually-called code",
                "Release-only, not periodic, scanning",
              ],
            },
            {
              cellsAr: [
                "بناء وصورة",
                "ثنائي ثابت وصورة ضئيلة",
                "نشر لا يعمل أو سطح هجوم كبير",
                "سر داخل طبقة صورة",
              ],
              cellsEn: [
                "Build and image",
                "Static binary and tiny image",
                "Non-working deploy or large attack surface",
                "Secret inside an image layer",
              ],
            },
            {
              cellsAr: [
                "نشر وتراجع",
                "تدريجي وفحص صحة وتراجع مجرّب",
                "قطع عملاء وحادث بلا مخرج",
                "خطة تراجع مخترعة أثناء حادث",
              ],
              cellsEn: [
                "Deploy and rollback",
                "Gradual, health checks, rehearsed rollback",
                "Cutting clients and incident with no exit",
                "Rollback plan invented during an incident",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: صورة فارغة بلا شهادات تكسر `TLS` خارجيًا",
            en: "Warning: an empty image without certificates breaks external TLS",
          },
          body: {
            ar: "ثنائي في `scratch` يتصل بخدمة `HTTPS` يحتاج شهادات جذور `CA` منسوخة صراحة أو صورة `distroless` تحملها؛ نسيانها عطل يظهر عند أول اتصال آمن إنتاجي.",
            en: "A binary in scratch connecting to an HTTPS service needs CA root certificates copied explicitly or a distroless image carrying them; forgetting is a failure appearing at the first production secure connection.",
          },
        },
      },
      {
        title: {
          ar: "خط `CI` ببوابات سريعة ونشر تدريجي وتراجع",
          en: "A CI pipeline with fast gates, gradual deployment, and rollback",
        },
        paragraphs: {
          ar: [
            "خط أنابيب بمراحل مرتبة سرعة وفشلًا مبكرًا، وذاكرة مؤقتة وحدات، ونشر لا يبدأ إلا بعد خضرة كل بوابة. في مشروع حقيقي هذا ملف إجراءات على منصة استضافة كود، لكن المبدأ مستقل عن منصة: كل تغيير يمر بالبوابات نفسها بلا استثناء بشري تحت ضغط. بوابة متذبذبة تصلح أو تحذف؛ بوابة يتجاهلها فريق أسوأ من غيابها لأنها تمنح وهم حماية.",
            "تراجع مجرّب بضغطة لإصدار سابق وهجرات بيانات عكسية أو متوافقة خلفيًا يجعلان نشرًا جريئًا آمنًا؛ بلا تراجع كل نشر مقامرة ببيانات عملاء.",
          ],
          en: [
            "A pipeline with stages ordered by speed and early failure, module caching, and deployment starting only after every gate is green. In a real project this is an actions file on a code-hosting platform, but the principle is platform-independent: every change passes the same gates with no human exception under pressure. A flaky gate gets fixed or removed; a gate the team ignores is worse than its absence because it grants a protection illusion.",
            "Rehearsed one-click rollback to a previous release and reversible or backward-compatible data migrations make bold deployment safe; without rollback every deploy gambles with client data.",
          ],
        },
        code: {
          language: "yaml",
          snippet: `name: ci
on: [push, pull_request]
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-go@v5
        with:
          go-version: "1.23"
          cache: true
      - name: Format check
        run: test -z "$(gofmt -l .)"
      - name: Vet
        run: go vet ./...
      - name: Test with race detector
        run: go test -race ./...
      - name: Vulnerability scan
        run: go run golang.org/x/vuln/cmd/govulncheck@latest ./...
      - name: Build static binary
        run: CGO_ENABLED=0 go build -ldflags="-s -w" -o app .`,
          explanation: {
            ar: "بوابات تنسيق وفحص واختبار سباق وثغرات وبناء بترتيب فشل مبكر، وذاكرة مؤقتة تسرّع دون إخفاء فشل.",
            en: "Format, vet, race-test, vulnerability, and build gates in early-failure order, with caching speeding without hiding failure.",
          },
          expectedOutput:
            "A CI workflow definition running five quality gates on every push and pull request.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجعل بوابات سريعة حتى لا تُتخطى",
            en: "Tip: make gates fast so they are never skipped",
          },
          body: {
            ar: "خط ينتهي في دقائق قليلة يُحترم تحت ضغط؛ خط بطيء متذبذب يُتجاوز باستثناءات حتى تصبح البوابة ديكورًا. سرعة وموثوقية بوابة جزء من أمانها.",
            en: "A pipeline finishing in a few minutes is respected under pressure; a slow flaky one gets bypassed with exceptions until the gate is decoration. Gate speed and reliability are part of its security.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: سر داخل صورة حاوية أو ملف إعدادات ملتزم بمستودع",
          en: "Trap: a secret inside a container image or config file committed to a repository",
        },
        body: {
          ar: "طبقات صورة وملفات مستودع تُنسخ وتُستخرج بلا سيطرة؛ أسرار وقت تشغيل من بيئة محمية أو مدير أسرار، وتدوير فوري عند أي تسرب مكتشف.",
          en: "Image layers and repository files get copied and extracted uncontrolled; runtime secrets from protected environment or secret manager, immediate rotation on any discovered leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: نشر بلا تراجع مجرّب أو هجرة بيانات غير عكسية صامتة",
          en: "Trap: deploying without rehearsed rollback or with a silently irreversible data migration",
        },
        body: {
          ar: "حادث نشر بلا مخرج يطيل توقفًا ويهدد بيانات؛ جرّب تراجعًا قبل إنتاج ووثّق عكسية كل هجرة بصراحة في خطة نشر.",
          en: "A deploy incident without an exit prolongs downtime and threatens data; rehearse rollback before production and document every migration's reversibility honestly in the deploy plan.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: حاوية جذرية بصورة ضخمة وأدوات زائدة سطح هجوم",
          en: "Security trap: a root container with a huge image and excess tools as attack surface",
        },
        body: {
          ar: "صدفة وأدوات وصلاحية جذرية هدايا لمهاجم اخترق عملية؛ صورة ضئيلة غير جذرية بثنائي فقط وحدود موارد دفاع أساسي رخيص.",
          en: "Shell, tools, and root privilege are gifts to an attacker who compromised a process; a tiny non-root binary-only image with resource limits is cheap core defense.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سكربت بناء منصات بمجاميع تحقق وإصدار",
          en: "Exercise 1: a platform build script with checksums and version",
        },
        prompt: {
          ar: "اكتب برنامج `Go` يطبع أوامر بناء ثنائيات أربع منصات بإصدار محقون وأمر مجموع تحقق لكل ثنائي، واشرح في تعليقات كيف يتحقق مستخدم من سلامة تنزيله.",
          en: "Write a Go program printing build commands for four platform binaries with injected version and a checksum command per binary, explaining in comments how a user verifies download integrity.",
        },
        requirements: {
          ar: [
            "منصات لينكس وويندوز و`macOS` بمعالجات مناسبة وثنائي ثابت.",
            "إصدار واحد متسق محقون في كل بناء بأعلام رابط.",
            "مجموع تحقق لكل ثنائي وشرح تحقق مستخدم قبل تشغيل.",
          ],
          en: [
            "Linux, Windows, and macOS platforms with fitting CPUs and static binaries.",
            "One consistent version injected into every build via linker flags.",
            "A checksum per binary and user verification explanation before running.",
          ],
        },
        hint: {
          ar: "جدول منصات بحلقة يولّد أوامر متسقة بدل نسخ يدوي يخطئ منصة أو إصدارًا.",
          en: "A platform table with a loop generates consistent commands instead of manual copying erring on a platform or version.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

// Users verify downloads by comparing sha256sum output with the
// published checksum file before running any binary.
func main() {
	version := "v1.2.0"
	platforms := []struct{ goos, goarch, out string }{
		{"linux", "amd64", "app-linux-amd64"},
		{"linux", "arm64", "app-linux-arm64"},
		{"windows", "amd64", "app-windows-amd64.exe"},
		{"darwin", "arm64", "app-darwin-arm64"},
	}
	for _, p := range platforms {
		fmt.Printf("CGO_ENABLED=0 GOOS=%s GOARCH=%s go build -ldflags \\"-s -w -X main.version=%s\\" -o %s .\\n",
			p.goos, p.goarch, version, p.out)
		fmt.Printf("sha256sum %s >> checksums.txt\\n", p.out)
	}
}`,
          explanation: {
            ar: "أربع منصات بإصدار واحد متسق ومجموع تحقق لكل ثنائي يتحقق به مستخدم قبل تشغيل تنزيله.",
            en: "Four platforms with one consistent version and a checksum per binary for users to verify before running downloads.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قائمة تحقق نشر وتراجع ببرنامج موثق",
          en: "Exercise 2: a deployment and rollback checklist as a documented program",
        },
        prompt: {
          ar: "اكتب برنامجًا يطبع قائمة تحقق نشر مرتبة: بوابات جودة، ونسخة احتياطية، ونشر تدريجي، وفحص صحة ومراقبة، وشرط تراجع صريح، مع حالة كل بند وحكم جاهزية نهائي.",
          en: "Write a program printing an ordered deployment checklist: quality gates, backup, gradual deployment, health and monitoring checks, and an explicit rollback condition, with each item's status and a final readiness verdict.",
        },
        requirements: {
          ar: [
            "بنود مرتبة من بوابات قبل نشر إلى مراقبة بعده وتراجع.",
            "شرط تراجع قابل قياس لا شعور عام بالقلق.",
            "حكم جاهزية يفشل عند أي بند حرج غير منجز.",
          ],
          en: [
            "Items ordered from pre-deploy gates to post-deploy monitoring and rollback.",
            "A measurable rollback condition, not a general feeling of worry.",
            "A readiness verdict failing on any unfinished critical item.",
          ],
        },
        hint: {
          ar: "تراكيب بنود بحقل حرج ومنجز، وحكم نهائي يجمع حرجًا غير منجز فيسميه صراحة.",
          en: "Item structs with critical and done fields; a final verdict collecting unfinished critical items and naming them explicitly.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

type Check struct {
	Name     string
	Critical bool
	Done     bool
}

func main() {
	checks := []Check{
		{"format, vet, race tests, govulncheck green", true, true},
		{"database backup verified restorable", true, true},
		{"gradual rollout with health checks", true, true},
		{"error rate and latency dashboards watched", true, false},
		{"rollback rehearsed: revert if error rate > 2% for 5 minutes", true, true},
		{"changelog and version tag published", false, true},
	}
	ready := true
	for _, c := range checks {
		mark := "done"
		if !c.Done {
			mark = "PENDING"
			if c.Critical {
				ready = false
			}
		}
		fmt.Printf("[%s] %s\\n", mark, c.Name)
	}
	fmt.Println("ready to deploy:", ready)
}`,
          explanation: {
            ar: "بند مراقبة حرج غير منجز جعل حكم الجاهزية رفضًا صريحًا رغم بقية بنود منجزة، وشرط تراجع قابل قياس.",
            en: "An unfinished critical monitoring item made the readiness verdict an explicit refusal despite other items done, with a measurable rollback condition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثنائي ثابت واحد وترجمة متقاطعة بمتغيرين نشر بسيط بطبيعته.",
      "صورة ضئيلة غير جذرية بثنائي فقط سطح هجوم صغير ونشر سريع.",
      "بوابات `CI` سريعة موثوقة تنسيقًا وفحصًا وسباقًا وثغرات وبناءً.",
      "أسرار وقت تشغيل فقط، لا كود ولا صورة ولا سجل أبدًا.",
      "إصدار دلالي وتراجع مجرّب وهجرات موثقة قبل أول نشر إنتاجي.",
    ],
    takeawaysEn: [
      "One static binary and two-variable cross-compilation make deployment naturally simple.",
      "A tiny non-root binary-only image gives small attack surface and fast deployment.",
      "Fast reliable CI gates: format, vet, race, vulnerabilities, and build.",
      "Runtime-only secrets, never code, image, or log.",
      "Semantic releases, rehearsed rollback, and documented migrations before first production deploy.",
    ],
    glossary: [
      {
        term: "Static Binary",
        definition: {
          ar: "ثنائي تنفيذي واحد يحمل وقت تشغيل ومكتبة بلا اعتماد منصة مثبّتة.",
          en: "A single executable carrying runtime and library with no installed-platform dependence.",
        },
      },
      {
        term: "Cross-Compilation",
        definition: {
          ar: "بناء ثنائيات أنظمة ومعالجات أخرى من جهاز واحد بمتغيري `GOOS` و`GOARCH`.",
          en: "Building binaries for other operating systems and CPUs from one machine via GOOS and GOARCH.",
        },
      },
      {
        term: "Multi-Stage Image",
        definition: {
          ar: "صورة حاوية بمرحلة بناء كاملة ومرحلة تشغيل ضئيلة بثنائي فقط.",
          en: "A container image with a full build stage and tiny runtime stage carrying binary only.",
        },
      },
      {
        term: "Quality Gate",
        definition: {
          ar: "فحص آلي يجب خضرته قبل دمج أو نشر، سريع موثوق حتى لا يُتخطى.",
          en: "An automated check that must be green before merge or deploy, fast and reliable so never skipped.",
        },
      },
      {
        term: "Semantic Versioning",
        definition: {
          ar: "عقد إصدار رئيسي كاسر وفرعي متوافق وتصحيحي إصلاحي بسجل تغييرات.",
          en: "A versioning contract: breaking major, compatible minor, fix patch, with a changelog.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-deployment-demo.js
// Simulates cross-compilation commands and deployment gates.
const version = "v1.2.0";
for (const [goos, goarch, out] of [
  ["linux", "amd64", "app-linux-amd64"],
  ["linux", "arm64", "app-linux-arm64"],
  ["windows", "amd64", "app-windows-amd64.exe"],
  ["darwin", "arm64", "app-darwin-arm64"],
]) {
  console.log("CGO_ENABLED=0 GOOS=" + goos + " GOARCH=" + goarch +
    ' go build -ldflags "-s -w -X main.version=' + version + '" -o ' + out + " .");
}
for (const gate of ["gofmt", "go vet", "go test -race", "govulncheck", "static build"]) {
  console.log("gate green:", gate);
}
console.log("tiny non-root image, runtime secrets only, rehearsed rollback");`,
    quiz: [
      {
        questionAr:
          "صورة حاوية تحمل سر قاعدة بيانات في طبقة بناء لتسهيل نشر. ما الخطر والإصلاح؟",
        questionEn:
          "A container image carries a database secret in a build layer to ease deployment. Danger and fix?",
        optionsAr: [
          "حذف سر من طبقة أخيرة فقط يمحوه من كل طبقات",
          "طبقة قابلة استخراج لكل من يصل صورة؛ سر وقت تشغيل من بيئة محمية وتدوير فوري",
          "تشفير سر داخل صورة بمفتاح في صورة نفسها",
          "تسمية صورة خاصة وحدها حماية كافية للسر",
        ],
        optionsEn: [
          "Deleting the secret from the final layer erases it from all layers",
          "An extractable layer for anyone reaching the image; runtime secret from protected environment and immediate rotation",
          "Encrypting the secret inside the image with a key in the same image",
          "Naming the image private alone is sufficient secret protection",
        ],
        answer: 1,
        explanationAr:
          "طبقات صور تُنسخ وتُستخرج بلا سيطرة؛ أسرار لا تدخل صورة أبدًا، وتسرب مكتشف يدور فورًا.",
        explanationEn:
          "Image layers get copied and extracted uncontrolled; secrets never enter an image, and a discovered leak rotates immediately.",
      },
      {
        questionAr:
          "بوابة `CI` بطيئة متذبذبة يتجاوزها فريق باستثناءات حتى صارت ديكورًا. ما الإصلاح الجذري؟",
        questionEn:
          "A slow flaky CI gate is bypassed by the team with exceptions until it became decoration. Root fix?",
        optionsAr: [
          "أضف بوابات أكثر فوق متذبذبة لتعويضها",
          "اجعل تجاوز بوابة بموافقة مدير فقط دائمًا",
          "شغّل بوابة عند إصدار فقط حتى لا تعيق يوميًا",
          "اجعلها سريعة وموثوقة وأصلح تذبذبًا أو احذف بوابة، بلا استثناءات معتادة",
        ],
        optionsEn: [
          "Add more gates atop the flaky one to compensate",
          "Make gate bypass always require manager approval only",
          "Run the gate only at release so it never blocks daily work",
          "Make it fast and reliable, fix flakiness or remove the gate, with no habitual exceptions",
        ],
        answer: 3,
        explanationAr:
          "بوابة تُتخطى تمنح وهم حماية أخطر من غيابها؛ سرعة وموثوقية جزء من أمان بوابة لا رفاهية.",
        explanationEn:
          "A skipped gate grants a protection illusion more dangerous than absence; gate speed and reliability are part of its security.",
      },
      {
        questionAr:
          "ثنائي في صورة فارغة يفشل اتصال `HTTPS` خارجي بشهادة غير موثوقة رغم نجاحه محليًا. ما الناقص؟",
        questionEn:
          "A binary in an empty image fails external HTTPS with untrusted certificate despite local success. What is missing?",
        optionsAr: [
          "شهادات جذور `CA` منسوخة صراحة أو صورة `distroless` تحملها",
          "تعطيل تحقق شهادة `TLS` في كود إنتاجي",
          "زيادة مهلة اتصال حتى تُقبل شهادة",
          "ترجمة ثنائي بمعالج مختلف لمنصة هدف",
        ],
        optionsEn: [
          "CA root certificates copied explicitly or a distroless image carrying them",
          "Disabling TLS certificate verification in production code",
          "Increasing connection timeout until the certificate is accepted",
          "Compiling the binary with a different CPU for the target platform",
        ],
        answer: 0,
        explanationAr:
          "صورة فارغة بلا شهادات جذور لا تستطيع التحقق من خوادم آمنة؛ نسخ شهادات أو صورة تحملها إصلاح، وتعطيل تحقق ثغرة.",
        explanationEn:
          "An empty image without root certificates cannot verify secure servers; copying certificates or an image carrying them is the fix, disabling verification is a vulnerability.",
      },
      {
        questionAr:
          "نشر يمس بيانات إنتاج بهجرة غير عكسية وبلا تراجع مجرّب. ما الحكم قبل إطلاق؟",
        questionEn:
          "A deploy touches production data with an irreversible migration and no rehearsed rollback. Judgment before launch?",
        optionsAr: [
          "إطلاق خارج ساعات عمل وحده يكفي حماية بيانات",
          "مراقبة أخطاء بعد نشر تعوض غياب تراجع",
          "لا إطلاق؛ نسخة احتياطية مجربة استعادة وتراجع موثق وهجرة متوافقة أو عكسية أولًا",
          "إصدار رئيسي جديد يجعل هجرة آمنة تلقائيًا",
        ],
        optionsEn: [
          "Launching outside working hours alone sufficiently protects data",
          "Post-deploy error monitoring compensates for absent rollback",
          "No launch; verified-restorable backup, documented rollback, and compatible or reversible migration first",
          "A new major version makes the migration automatically safe",
        ],
        answer: 2,
        explanationAr:
          "بيانات إنتاج لا تُقامر بها؛ استعادة مجربة وتراجع موثق شرطا نشر يمسها، لا تحسينات بعد حادث.",
        explanationEn:
          "Production data is never gambled with; verified restore and documented rollback are conditions of a deploy touching it, not post-incident improvements.",
      },
    ],
  },
  {
    slug: "go-capstone-project",
    titleAr:
      "المشروع الختامي: خدمة `API` إنتاجية كاملة بمعايير قبول وسلّم تقييم 100 نقطة",
    titleEn:
      "Capstone project: a complete production API service with acceptance criteria and a 100-point rubric",
    summaryAr:
      "المشروع الختامي يجمع الكورس كله في خدمة `API` إنتاجية: مهام أو موارد بمستخدمين ومصادقة وتفويض ملكية، ومعالجات `HTTP` حديثة ووسطاء، وبيانات `JSON` صارمة ومستودع قاعدة بمعاملات، وتزامن وسياق ومهلات، وتسجيل منظم وأمان حدود، واختبارات جدولية وسباق وضبابي، وصورة حاوية صغيرة وخط `CI` ونشر تدريجي بتراجع. معايير قبول قابلة للقياس وسلّم 100 نقطة موزع على صحة وأمان وتزامن واختبار ومراقبة ونشر وتوثيق يحددان إنجازًا مهنيًا قابلًا لعرض في معرض أعمال ومقابلة.",
    summaryEn:
      "The capstone combines the whole course into a production API service: tasks or resources with users, authentication and ownership authorization, modern HTTP handlers and middleware, strict JSON data and a transactional database repository, concurrency with context and deadlines, structured logging and boundary security, table, race, and fuzz tests, a small container image, CI pipeline, and gradual deployment with rollback. Measurable acceptance criteria and a 100-point rubric distributed across correctness, security, concurrency, testing, observability, deployment, and documentation define professional completion presentable in a portfolio and interview.",
    duration: "240 دقيقة",
    source: "https://go.dev/doc/effective_go",
    prerequisitesAr: [
      "وحدات الكورس الثلاث ومشروعا وحدتين بمعايير قبولهما.",
      "قدرة على بناء وتشغيل خدمة `Go` محليًا وصورة حاوية أو ثنائي.",
      "اختيار مجال خدمة يهمك: مهام أو حجوزات أو مخزون أو روابط قصيرة.",
    ],
    prerequisitesEn: [
      "The course's three units and both unit projects with their acceptance criteria.",
      "Ability to build and run a Go service locally and a container image or binary.",
      "Choosing a service domain you care about: tasks, bookings, inventory, or short links.",
    ],
    objectivesAr: [
      "تصميم خدمة بطبقات نظيفة: معالجات وخدمة مجال ومستودع وحدود واضحة.",
      "تنفيذ مصادقة وتفويض ملكية وتحقق حدود وأخطاء آمنة كاملة.",
      "تزامن وسياق ومهلات وتسجيل منظم بمعرّف طلب في كل مسار.",
      "اختبارات جدولية وسباق وضبابي وقياس مسار ساخن ببوابات `CI`.",
      "نشر بصورة صغيرة وتراجع مجرّب وتوثيق معايير وسلّم 100 نقطة.",
    ],
    objectivesEn: [
      "Design a service with clean layers: handlers, domain service, repository, and clear boundaries.",
      "Implement authentication, ownership authorization, boundary validation, and safe errors completely.",
      "Concurrency, context, deadlines, and structured logging with request ID on every path.",
      "Table, race, and fuzz tests plus hot-path benchmarking with CI gates.",
      "Deploy with a small image, rehearsed rollback, and documented criteria and 100-point rubric.",
    ],
    explanationAr: [
      "اختر مجالًا واحدًا ضيقًا وأتقنه: خدمة مهام بمستخدمين، أو حجوزات بموارد ومواعيد، أو مخزون بحركات، أو روابط قصيرة بإحصاءات. نطاق ضيق كامل الطبقات خير من نطاق واسع نصف منجز في كل طبقة. بنية طبقات: معالجات حدود `HTTP` تفك وتحقق وتترجم أخطاء، وخدمة مجال بقواعد وصلاحية ملكية، ومستودع تخزين بمعاملات وترجمة أخطاء، وإعدادات بيئة وتسجيل منظم يخترق الكل بمعرّف طلب. واجهات صغيرة عند مستهلكين، وحقن تبعيات صريح في `main` بلا إطار حقن سحري.",
      "معايير قبول قابلة للقياس: (1) تسجيل ودخول ومصادقة ترفض بلا رمز، وتفويض يمنع وصول مستخدم لمورد غيره بحالة صحيحة. (2) إنشاء وقراءة وتحديث وحذف بتحقق حدود وأخطاء آمنة و`JSON` صارم. (3) عملية متعددة الخطوات بمعاملة ذرية تتراجع عند فشل. (4) مهلات وإلغاء سياق وحد معدل وإيقاف رشيق مثبتة باختبار أو تجربة موثقة. (5) اختبارات جدولية وسباق نظيف وضبابي محلل وقياس مسار ساخن في `CI` خضراء. (6) صورة صغيرة غير جذرية ونشر تدريجي وتراجع مجرّب وتوثيق تشغيل كامل.",
      "سلّم 100 نقطة: صحة وظيفية وطبقات 25، وأمان حدود ومصادقة وتفويض وأسرار 20، وتزامن وسياق ومهلات وسباق نظيف 15، واختبارات جدولية وضبابي وقياس 15، ومراقبة تسجيل منظم وصحة ومقاييس 10، ونشر صورة و`CI` وتراجع 10، وتوثيق ومعرض عرض 5. درجة بلا دليل خرج أو اختبار أو تجربة موثقة ادعاء؛ كل بند يرتبط بملف أو أمر أو خرج يتحقق منه مراجع. قيّم نفسك بصدق قبل عرض، وأصلح أدنى بند أولًا لا أجمل واجهة.",
      "عرض معرض أعمال: ملف `README` بمشكلة وحل وبنية ورسم طبقات، وأوامر تشغيل واختبار ونشر في دقائق، ومثال طلبات بخرجها، وقرارات تصميم ومقايضات موثقة، وحدود معروفة وخطوات تالية. مقابلة تقنية تسأل لماذا لا ماذا فقط؛ مشروع تستطيع شرح كل قرار فيه بمعيار وقياس أقوى من مشروع أكبر لا تعرف لماذا يعمل. هذا ختام كورس وبداية محفظة مهندس `Go` خلفيات وأنظمة سحابية.",
    ],
    explanationEn: [
      "Choose one narrow domain and master it: a task service with users, bookings with resources and times, inventory with movements, or short links with statistics. A narrow scope complete in every layer beats a wide scope half-done in each. Layered structure: HTTP boundary handlers decoding, validating, and translating errors; a domain service with rules and ownership authorization; a storage repository with transactions and error translation; environment configuration and structured logging threading through all with request ID. Small consumer-side interfaces and explicit dependency wiring in main with no magical injection framework.",
      "Measurable acceptance criteria: (1) registration, login, and authentication rejecting without a token, and authorization preventing a user reaching another's resource with correct status. (2) Create, read, update, and delete with boundary validation, safe errors, and strict JSON. (3) A multi-step operation in an atomic transaction rolling back on failure. (4) Deadlines, context cancellation, rate limiting, and graceful shutdown proven by test or documented experiment. (5) Table tests, clean race, parser fuzzing, and hot-path benchmark green in CI. (6) A small non-root image, gradual deployment, rehearsed rollback, and complete operations documentation.",
      "The 100-point rubric: functional correctness and layering 25, boundary security, authentication, authorization, and secrets 20, concurrency, context, deadlines, and race-clean 15, table, fuzz, and benchmark tests 15, observability with structured logging, health, and metrics 10, deployment image, CI, and rollback 10, documentation and portfolio presentation 5. A score without output, test, or documented experiment evidence is a claim; every item links to a file, command, or output a reviewer can verify. Grade yourself honestly before presenting, fixing the lowest item first, not the prettiest interface.",
      "Portfolio presentation: a README with problem, solution, architecture and layer diagram, run/test/deploy commands in minutes, sample requests with output, documented design decisions and trade-offs, known limits and next steps. A technical interview asks why, not only what; a project whose every decision you can explain by criterion and measurement is stronger than a larger project you do not know why it works. This is the course's end and the beginning of a Go backend and cloud-systems engineer's portfolio.",
    ],
    sections: [
      {
        title: {
          ar: "هيكل خدمة بطبقات وحقن تبعيات صريح في `main`",
          en: "Service skeleton with layers and explicit dependency wiring in main",
        },
        paragraphs: {
          ar: [
            "`main` رقيقة تحمّل إعدادات، وتنشئ مستودعًا وخدمة ومعالجات ووسطاء وخادمًا بمهلات، وتوقف رشيقًا بإشارة. كل طبقة تعتمد واجهة صغيرة من الطبقة التالية، فتُختبر بوهميات وتُستبدل بلا لمس غيرها. هذا الهيكل مصغر خدمة ختامية كاملة؛ املأ كل طبقة بمنطق مجالك المختار.",
            "حقن صريح في `main` يري كل تبعية بعينك؛ إطار حقن سحري يخفي رسمًا يجب أن تفهمه عند أول عطل إقلاع أو اختبار.",
          ],
          en: [
            "A thin main loads configuration, creates repository, service, handlers, middleware, and a server with timeouts, shutting down gracefully on signal. Each layer depends on a small interface from the next, testing with fakes and replacing without touching others. This skeleton is a miniature complete capstone service; fill each layer with your chosen domain's logic.",
            "Explicit wiring in main shows every dependency to your eye; a magical injection framework hides a graph you must understand at the first boot or test failure.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"context"
	"fmt"
	"net/http"
	"time"
)

type Task struct {
	ID      int    \`json:"id"\`
	OwnerID int    \`json:"owner_id"\`
	Title   string \`json:"title"\`
	Done    bool   \`json:"done"\`
}

type TaskStore interface {
	Create(ctx context.Context, task Task) (Task, error)
}

type MemoryStore struct{ next int }

func (s *MemoryStore) Create(ctx context.Context, task Task) (Task, error) {
	if err := ctx.Err(); err != nil {
		return Task{}, err
	}
	s.next++
	task.ID = s.next
	return task, nil
}

type TaskService struct{ store TaskStore }

func (s TaskService) CreateTask(ctx context.Context, ownerID int, title string) (Task, error) {
	if title == "" {
		return Task{}, fmt.Errorf("title required")
	}
	return s.store.Create(ctx, Task{OwnerID: ownerID, Title: title})
}

func main() {
	service := TaskService{store: &MemoryStore{}}
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		fmt.Fprintln(w, \`{"status":"ok"}\`)
	})
	server := &http.Server{
		Addr: "127.0.0.1:0", Handler: mux,
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       10 * time.Second,
		WriteTimeout:      10 * time.Second,
		IdleTimeout:       60 * time.Second,
	}
	task, err := service.CreateTask(context.Background(), 7, "ship capstone")
	fmt.Println("created:", task, "err:", err)
	fmt.Println("server configured:", server.Addr, "handler ready:", server.Handler != nil)
}`,
          explanation: {
            ar: "طبقات مستودع وخدمة ومعالج وخادم مهيأ بحقن صريح، ومهمة منشأة عبر خدمة مجال بتحقق عنوان.",
            en: "Repository, service, handler, and configured server layers with explicit wiring; a task created through the domain service with title validation.",
          },
          expectedOutput:
            "created: {1 7 ship capstone false} err: <nil>; server configured: 127.0.0.1:0 handler ready: true.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نطاق ضيق كامل خير من واسع نصف منجز",
            en: "Note: narrow complete scope beats wide half-done",
          },
          body: {
            ar: "مجال واحد بكل طبقات إنتاجية يثبت هندسة؛ خمسة مجالات بلا أمان أو اختبار أو نشر تثبت حماسًا فقط. اختر ضيقًا وأتقن عمقًا.",
            en: "One domain with every production layer proves engineering; five domains without security, testing, or deployment prove only enthusiasm. Choose narrow and master depth.",
          },
        },
      },
      {
        title: {
          ar: "تفويض ملكية وأخطاء آمنة عند حدود خدمة",
          en: "Ownership authorization and safe errors at service boundaries",
        },
        paragraphs: {
          ar: [
            "خدمة تتحقق أن طالب مورد مالكه قبل إرجاعه، وترجع خطأ مجال يترجم لحالة `404` أو `403` بقرار موثق لا يكشف وجود مورد غيره عند حساسية. مصادقة تثبت هوية، وتفويض يقرر وصولًا لمورد بعينه؛ خلطهما ثغرة وصول أفقية كلاسيكية يختبرها معيار قبول صريح بمستخدمين اثنين.",
            "اختبر تفويضًا بمستخدم مالك وآخر غريب وبلا مصادقة ثلاث حالات دائمًا؛ حالة غريب وحدها تكشف ثغرة لا تراها حالات نجاح.",
          ],
          en: [
            "A service verifies a resource requester is its owner before returning it, returning a domain error translated to 404 or 403 by documented decision not revealing another's resource existence when sensitive. Authentication proves identity; authorization decides access to a specific resource; mixing them is a classic horizontal-access vulnerability tested by an explicit acceptance criterion with two users.",
            "Always test authorization with owner, stranger, and unauthenticated cases; the stranger case alone reveals a vulnerability success cases never see.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import (
	"errors"
	"fmt"
)

var (
	ErrNotFound  = errors.New("not found")
	ErrForbidden = errors.New("forbidden")
)

type Task struct {
	ID      int
	OwnerID int
	Title   string
}

func getOwnedTask(tasks map[int]Task, requesterID, taskID int) (Task, error) {
	task, ok := tasks[taskID]
	if !ok {
		return Task{}, ErrNotFound
	}
	if task.OwnerID != requesterID {
		return Task{}, ErrForbidden
	}
	return task, nil
}

func statusFor(err error) int {
	if err == nil {
		return 200
	}
	switch {
	case errors.Is(err, ErrNotFound):
		return 404
	case errors.Is(err, ErrForbidden):
		return 403
	default:
		return 500
	}
}

func main() {
	tasks := map[int]Task{1: {ID: 1, OwnerID: 7, Title: "private task"}}
	for _, requester := range []int{7, 8} {
		task, err := getOwnedTask(tasks, requester, 1)
		fmt.Printf("requester=%d task=%q status=%d err=%v\\n",
			requester, task.Title, statusFor(err), err)
	}
	_, err := getOwnedTask(tasks, 7, 99)
	fmt.Println("missing status:", statusFor(err))
}`,
          explanation: {
            ar: "مالك يصل، وغريب يُرفض بتفويض، وغائب بحالة مختلفة، وأخطاء مجال تترجم لحالات بلا تسريب تفاصيل.",
            en: "Owner reaches, stranger is authorization-rejected, absent gets a different status, and domain errors translate to statuses without leaking details.",
          },
          expectedOutput:
            'requester=7 task="private task" status=200 err=<nil>; requester=8 task="" status=403 err=forbidden; missing status: 404.',
        },
        table: {
          title: {
            ar: "جدول قرار: سلّم تقييم المشروع الختامي 100 نقطة",
            en: "Decision table: capstone 100-point rubric",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل إنجاز", "فشل شائع"],
            en: ["Item", "Points", "Completion evidence", "Common failure"],
          },
          rows: [
            {
              cellsAr: [
                "صحة وظيفية وطبقات",
                "25",
                "معايير قبول وطلبات موثقة بخرج",
                "منطق عمل في معالجات `HTTP`",
              ],
              cellsEn: [
                "Functional correctness and layering",
                "25",
                "Acceptance criteria and documented requests with output",
                "Business logic in HTTP handlers",
              ],
            },
            {
              cellsAr: [
                "أمان حدود ومصادقة وتفويض",
                "20",
                "اختبارات مالك وغريب وبلا رمز",
                "مصادقة بلا تفويض ملكية",
              ],
              cellsEn: [
                "Boundary security, auth, authorization",
                "20",
                "Owner, stranger, and no-token tests",
                "Authentication without ownership authorization",
              ],
            },
            {
              cellsAr: [
                "تزامن وسياق ومهلات",
                "15",
                "سباق نظيف وإلغاء ومهلة مثبتان",
                "عمال بلا حد أو تسريب إلغاء",
              ],
              cellsEn: [
                "Concurrency, context, deadlines",
                "15",
                "Clean race and proven cancellation/deadline",
                "Unbounded workers or cancellation leak",
              ],
            },
            {
              cellsAr: [
                "اختبارات وقياس",
                "15",
                "جدولي وضبابي وقياس في `CI`",
                "تغطية نجاح فقط بلا فشل",
              ],
              cellsEn: [
                "Tests and benchmarking",
                "15",
                "Table, fuzz, and benchmark in CI",
                "Success-only coverage without failure",
              ],
            },
            {
              cellsAr: [
                "مراقبة ونشر وتوثيق",
                "25",
                "سجل منظم وصورة وتراجع و`README`",
                "نشر بلا تراجع أو توثيق تشغيل",
              ],
              cellsEn: [
                "Observability, deployment, documentation",
                "25",
                "Structured log, image, rollback, README",
                "Deploy without rollback or operations docs",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: درجة بلا دليل قابل تحقق ادعاء",
            en: "Warning: a score without verifiable evidence is a claim",
          },
          body: {
            ar: "كل بند سلّم يرتبط بملف أو أمر أو خرج أو اختبار يراه مراجع؛ تقييم ذاتي صادق بدليل أقوى من درجة كاملة بلا إثبات عند عرض ومقابلة.",
            en: "Every rubric item links to a file, command, output, or test a reviewer can see; honest self-grading with evidence is stronger than a perfect score without proof in presentation and interview.",
          },
        },
      },
      {
        title: {
          ar: "عرض وتوثيق وتشغيل في دقائق لمراجع جديد",
          en: "Presentation, documentation, and running in minutes for a new reviewer",
        },
        paragraphs: {
          ar: [
            "توثيق ختامي يجيب مراجعًا جديدًا في دقائق: مشكلة وحل وبنية، وتشغيل واختبار ونشر بأوامر منسوخة، ومثال طلبات بخرج، وقرارات ومقايضات، وحدود معروفة وتالٍ. برنامج يطبع ملخص تسليم منظمًا يحاكي قائمة عرض؛ في مشروعك هذا ملف `README` وأدلة مرتبطة ببنود سلّم. مراجع لا يستطيع تشغيل مشروعك لن يقيّم عمقه مهما كان.",
            "اذكر حدودًا معروفة بصدق: ما لم يُنفذ، وما ينهار عند حجم، وما يحتاج إعادة تصميم؛ صدق حدود علامة نضج هندسي لا ضعف عرض.",
          ],
          en: [
            "Capstone documentation answers a new reviewer in minutes: problem, solution, architecture, run/test/deploy copyable commands, sample requests with output, decisions and trade-offs, known limits and next steps. A program printing a structured delivery summary simulates a presentation checklist; in your project this is a README and evidence linked to rubric items. A reviewer who cannot run your project will never evaluate its depth, however great.",
            "State known limits honestly: what is unimplemented, what breaks at scale, what needs redesign; honest limits are a sign of engineering maturity, not presentation weakness.",
          ],
        },
        code: {
          language: "go",
          snippet: `package main

import "fmt"

func main() {
	sections := []struct {
		title string
		proof string
	}{
		{"Problem and scope", "one narrow domain, complete layers"},
		{"Run in minutes", "go run . / docker build / go test -race ./..."},
		{"Acceptance criteria", "auth, ownership, transaction, deadline, rollback"},
		{"Rubric evidence", "files, commands, and outputs per 100-point item"},
		{"Decisions and trade-offs", "stdlib router, bounded pool, collect-all errors"},
		{"Known limits and next", "single instance, no refresh tokens, add metrics"},
	}
	for i, s := range sections {
		fmt.Printf("%d. %s: %s\\n", i+1, s.title, s.proof)
	}
	fmt.Println("capstone ready for portfolio and interview")
}`,
          explanation: {
            ar: "ملخص تسليم بستة أقسام عرض وحدود معروفة صادقة، يحاكي توثيق مشروع ختامي قابل مراجعة في دقائق.",
            en: "A delivery summary with six presentation sections and honest known limits, simulating capstone documentation reviewable in minutes.",
          },
          expectedOutput:
            "Six numbered sections from problem and scope to known limits; final capstone ready line.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اشرح لماذا قبل ماذا في كل قرار",
            en: "Tip: explain why before what in every decision",
          },
          body: {
            ar: "مقابلة وعرض يسألان عن معيار قرار ومقايضته وقياسه؛ مشروع تستطيع تبرير كل طبقة فيه أقوى من أكبر مشروع غامض القرارات.",
            en: "Interviews and presentations ask for decision criteria, trade-offs, and measurement; a project whose every layer you can justify is stronger than a larger project with mysterious decisions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: نطاق واسع نصف منجز في كل طبقة إنتاجية",
          en: "Trap: wide scope half-done in every production layer",
        },
        body: {
          ar: "ميزات كثيرة بلا أمان أو اختبار أو نشر لا تثبت هندسة؛ ضيّق مجالًا وأكمل طبقاته كلها بمعايير قبول وسلّم موثق.",
          en: "Many features without security, testing, or deployment prove no engineering; narrow the domain and complete all its layers with acceptance criteria and a documented rubric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مصادقة بلا تفويض ملكية فيصل مستخدم لمورد غيره",
          en: "Trap: authentication without ownership authorization letting a user reach another's resource",
        },
        body: {
          ar: "هوية مثبتة لا تعني حق وصول لكل مورد؛ اختبر مالكًا وغريبًا وبلا رمز دائمًا ووثّق حالة رفض لا تكشف وجودًا حساسًا.",
          en: "Proven identity does not mean access rights to every resource; always test owner, stranger, and no-token, documenting a rejection status that does not reveal sensitive existence.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: أسرار وبيانات حقيقية في توثيق وعرض معرض أعمال",
          en: "Security trap: real secrets and data in documentation and portfolio presentation",
        },
        body: {
          ar: "لقطات وخرج أمثلة بأسرار أو بيانات أشخاص تسرب دائم عند نشر مشروع؛ بيانات مصنعة وأسرار وهمية واضحة ومراجعة قبل أي عرض عام.",
          en: "Screenshots and sample output with secrets or personal data leak permanently on project publication; fabricated data, clearly fake secrets, and review before any public presentation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: خطة قبول وسلّم ذاتي بمجال مختار",
          en: "Exercise 1: an acceptance plan and self-rubric for a chosen domain",
        },
        prompt: {
          ar: "اختر مجال خدمتك واكتب برنامجًا يطبع معايير قبول قابلة قياس لستة بنود وسلّم نقاط بمجموع 100 ودليل تحقق لكل بند، مع حكم جاهزية يفشل عند بند حرج ناقص.",
          en: "Choose your service domain and write a program printing measurable acceptance criteria for six items and a point rubric totaling 100 with verification evidence per item, plus a readiness verdict failing on any missing critical item.",
        },
        requirements: {
          ar: [
            "مجموع نقاط يساوي 100 حسابيًا في خرج البرنامج نفسه.",
            "كل معيار قابل قياس بخرج أو اختبار أو تجربة موثقة.",
            "دليل تحقق مسمى لكل بند سلّم لا ادعاء عام.",
          ],
          en: [
            "Point total equals 100 arithmetically in the program's own output.",
            "Every criterion measurable by output, test, or documented experiment.",
            "Named verification evidence per rubric item, not a general claim.",
          ],
        },
        hint: {
          ar: "تراكيب بنود بنقاط ودليل وحالة، وجمع نقاط وحكم جاهزية محسوبان في البرنامج لا مكتوبان يدويًا.",
          en: "Item structs with points, evidence, and status; point total and readiness verdict computed in the program, not hand-written.",
        },
        solution: {
          language: "go",
          code: `package main

import "fmt"

type Item struct {
	Name     string
	Points   int
	Evidence string
	Done     bool
}

func main() {
	items := []Item{
		{"correctness and layers", 25, "acceptance requests with output", true},
		{"security and authorization", 20, "owner/stranger/no-token tests", true},
		{"concurrency and deadlines", 15, "race-clean and cancellation proof", true},
		{"tests and benchmark", 15, "table, fuzz, benchmark in CI", false},
		{"observability", 10, "structured logs with request ID", true},
		{"deployment and docs", 15, "small image, rollback, README", true},
	}
	total := 0
	earned := 0
	for _, item := range items {
		total += item.Points
		if item.Done {
			earned += item.Points
		}
		fmt.Printf("%s: %d pts, evidence=%s, done=%v\\n", item.Name, item.Points, item.Evidence, item.Done)
	}
	fmt.Printf("rubric total=%d earned=%d ready=%v\\n", total, earned, earned == total)
}`,
          explanation: {
            ar: "سلّم مجموع مئة محسوبًا وبند اختبار ناقص جعل جاهزية رفضًا صادقًا رغم بقية بنود منجزة.",
            en: "A rubric totaling one hundred computed, with a missing test item making readiness an honest refusal despite other items done.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شريحة رأسية كاملة من طلب لاستجابة",
          en: "Exercise 2: a complete vertical slice from request to response",
        },
        prompt: {
          ar: "نفّذ شريحة رأسية واحدة كاملة: معالج إنشاء مورد بمصادقة رمز وتفويض وتحقق حدود وخدمة مجال ومستودع ذاكرة وتسجيل منظم، واختبرها بطلبات ناجح وبلا رمز وبيانات فاسدة.",
          en: "Implement one complete vertical slice: a create-resource handler with token authentication, authorization, boundary validation, domain service, memory repository, and structured logging; test it with successful, no-token, and invalid-data requests.",
        },
        requirements: {
          ar: [
            "طبقات معالج وخدمة ومستودع منفصلة بواجهة صغيرة.",
            "مصادقة قبل منطق عمل وتحقق حدود قبل إنشاء.",
            "ثلاث حالات خرج: إنشاء ناجح ورفض مصادقة ورفض تحقق.",
          ],
          en: [
            "Handler, service, and repository layers separated by a small interface.",
            "Authentication before business logic and boundary validation before creation.",
            "Three output cases: successful creation, authentication rejection, validation rejection.",
          ],
        },
        hint: {
          ar: "شريحة رأسية ضيقة كاملة الطبقات تثبت بنية خدمة كلها قبل توسيع ميزات أفقيًا.",
          en: "A narrow vertical slice complete in layers proves the whole service architecture before expanding features horizontally.",
        },
        solution: {
          language: "go",
          code: `package main

import (
	"context"
	"encoding/json"
	"fmt"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"os"
	"strings"
)

type Task struct {
	ID      int    \`json:"id"\`
	OwnerID int    \`json:"owner_id"\`
	Title   string \`json:"title"\`
}

type Store interface {
	Create(ctx context.Context, task Task) (Task, error)
}

type MemoryStore struct{ next int }

func (s *MemoryStore) Create(ctx context.Context, task Task) (Task, error) {
	s.next++
	task.ID = s.next
	return task, nil
}

func main() {
	logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))
	store := &MemoryStore{}
	handler := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Header.Get("X-Token") != "demo-token" {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
		defer r.Body.Close()
		var input struct {
			Title string \`json:"title"\`
		}
		dec := json.NewDecoder(r.Body)
		dec.DisallowUnknownFields()
		if err := dec.Decode(&input); err != nil || strings.TrimSpace(input.Title) == "" {
			http.Error(w, "invalid task", http.StatusBadRequest)
			return
		}
		task, err := store.Create(r.Context(), Task{OwnerID: 7, Title: input.Title})
		if err != nil {
			http.Error(w, "internal error", http.StatusInternalServerError)
			return
		}
		logger.Info("task created", "task_id", task.ID, "owner_id", task.OwnerID)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusCreated)
		_ = json.NewEncoder(w).Encode(task)
	})
	for _, tc := range []struct{ token, body string }{
		{"demo-token", \`{"title":"ship capstone"}\`},
		{"", \`{"title":"ship capstone"}\`},
		{"demo-token", \`{"title":""}\`},
	} {
		req := httptest.NewRequest(http.MethodPost, "/tasks", strings.NewReader(tc.body))
		if tc.token != "" {
			req.Header.Set("X-Token", tc.token)
		}
		rec := httptest.NewRecorder()
		handler.ServeHTTP(rec, req)
		fmt.Println("status:", rec.Code, strings.TrimSpace(rec.Body.String()))
	}
}`,
          explanation: {
            ar: "شريحة رأسية كاملة: مصادقة وتحقق صارم وخدمة تخزين وتسجيل منظم، بنجاح ورفضين صحيحين.",
            en: "A complete vertical slice: authentication, strict validation, storage service, and structured logging, with success and two correct rejections.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي نطاق ضيق كامل طبقات إنتاجية بمعايير قبول قابلة قياس.",
      "سلّم 100 نقطة بدليل تحقق لكل بند، وتقييم ذاتي صادق بأدنى بند أولًا.",
      "أمان مصادقة وتفويض ملكية وحدود وأسرار لا تقبل مساومة عرض.",
      "تزامن واختبار ومراقبة ونشر وتراجع أدلة هندسة لا ميزات إضافية.",
      "توثيق تشغيل وقرارات وحدود معروفة يحول مشروعًا لمحفظة مهندس.",
    ],
    takeawaysEn: [
      "A capstone of narrow scope with complete production layers and measurable acceptance criteria.",
      "A 100-point rubric with verification evidence per item; honest self-grading fixing the lowest first.",
      "Authentication, ownership authorization, boundary, and secret security admit no presentation compromise.",
      "Concurrency, testing, observability, deployment, and rollback are engineering evidence, not extra features.",
      "Operations, decisions, and known-limits documentation turns a project into an engineer's portfolio.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس كاملة في منتج واحد بمعايير قبول وسلّم.",
          en: "A final project combining a course's full skills in one product with acceptance criteria and a rubric.",
        },
      },
      {
        term: "Vertical Slice",
        definition: {
          ar: "شريحة ضيقة كاملة عبر كل طبقات نظام من طلب لاستجابة تثبت بنية كاملة.",
          en: "A narrow slice complete through every system layer from request to response, proving full architecture.",
        },
      },
      {
        term: "Acceptance Criteria",
        definition: {
          ar: "شروط قابلة قياس تحدد إنجاز مشروع وكيف يتحقق مراجع من كل شرط.",
          en: "Measurable conditions defining project completion and how a reviewer verifies each.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم نقاط موزعة على بنود جودة بدليل تحقق لكل بند ومجموع معلن.",
          en: "A point scale distributed over quality items with verification evidence per item and a declared total.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "عرض مشروع بتوثيق تشغيل وقرارات وحدود يثبت هندسة لمراجع ومقابلة.",
          en: "Project presentation with operations documentation, decisions, and limits proving engineering to reviewer and interview.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// go-capstone-project-demo.js
// Simulates rubric scoring with evidence per item.
const items = [
  ["correctness and layers", 25, true],
  ["security and authorization", 20, true],
  ["concurrency and deadlines", 15, true],
  ["tests and benchmark", 15, false],
  ["observability", 10, true],
  ["deployment and docs", 15, true],
];
let total = 0, earned = 0;
for (const [name, points, done] of items) {
  total += points;
  if (done) earned += points;
  console.log(name + ": " + points + " pts done=" + done);
}
console.log("rubric total=" + total + " earned=" + earned + " ready=" + (earned === total));
console.log("narrow scope, complete layers, honest evidence");`,
    quiz: [
      {
        questionAr:
          "مشروع ختامي واسع الميزات بلا تفويض ملكية أو اختبار سباق أو تراجع نشر. ما الحكم بسلّم؟",
        questionEn:
          "A capstone wide in features without ownership authorization, race testing, or deployment rollback. Rubric judgment?",
        optionsAr: [
          "نطاق واسع نصف منجز؛ ضيّق مجالًا وأكمل طبقات أمان وتزامن ونشر بمعايير ودليل",
          "ميزات كثيرة تعوض غياب أمان واختبار ونشر",
          "واجهة جميلة ترفع درجة مشروع مهما نقص عمقه",
          "توثيق طويل وحده يثبت إنجاز طبقات غير منفذة",
        ],
        optionsEn: [
          "Wide half-done scope; narrow the domain and complete security, concurrency, and deployment layers with criteria and evidence",
          "Many features compensate for absent security, testing, and deployment",
          "A beautiful interface raises a project score however shallow",
          "Long documentation alone proves unimplemented layers complete",
        ],
        answer: 0,
        explanationAr:
          "سلّم يكافئ عمقًا كاملًا بدليل لا اتساعًا سطحيًا؛ أمان وتزامن ونشر بنود هندسة لا زينة اختيارية.",
        explanationEn:
          "The rubric rewards complete depth with evidence, not surface breadth; security, concurrency, and deployment are engineering items, not optional decoration.",
      },
      {
        questionAr:
          "مستخدم مصادق يصل لمورد مستخدم آخر بتغيير معرّف في مسار. ما الثغرة والاختبار الكاشف؟",
        questionEn:
          "An authenticated user reaches another user's resource by changing an ID in the path. Vulnerability and revealing test?",
        optionsAr: [
          "مصادقة ضعيفة تحتاج كلمة مرور أطول فقط",
          "معرّفات متسلسلة يجب إخفاؤها وحدها تكفي حماية",
          "تفويض ملكية غائب؛ اختبار مالك وغريب وبلا رمز ثلاث حالات دائمًا",
          "حد معدل طلبات يمنع تغيير معرّفات مسار",
        ],
        optionsEn: [
          "Weak authentication needing only a longer password",
          "Sequential IDs must be hidden and that alone suffices as protection",
          "Missing ownership authorization; always test owner, stranger, and no-token three cases",
          "Rate limiting prevents changing path IDs",
        ],
        answer: 2,
        explanationAr:
          "هوية مثبتة لا تمنح حق كل مورد؛ تفويض ملكية داخل منطق عمل واختبار غريب يكشفان ويمنعان وصولًا أفقيًا.",
        explanationEn:
          "Proven identity grants no right to every resource; ownership authorization in business logic and a stranger test reveal and prevent horizontal access.",
      },
      {
        questionAr:
          "تقييم ذاتي كامل نقاط بلا ملف أو أمر أو خرج يتحقق منه مراجع. ما قيمته المهنية؟",
        questionEn:
          "A perfect self-score with no file, command, or output a reviewer can verify. Professional value?",
        optionsAr: [
          "ثقة ذاتية عالية تثبت جودة مشروع وحدها",
          "درجة كاملة تلغي حاجة معايير قبول قابلة قياس",
          "توثيق نية مستقبلية يعادل تنفيذًا منجزًا",
          "ادعاء لا دليل؛ كل بند سلّم يرتبط بدليل تحقق مسمى قابل إعادة تشغيل",
        ],
        optionsEn: [
          "High self-confidence alone proves project quality",
          "A perfect score removes the need for measurable acceptance criteria",
          "Documented future intent equals completed implementation",
          "A claim, not evidence; every rubric item links to named, rerunnable verification evidence",
        ],
        answer: 3,
        explanationAr:
          "هندسة قابلة مراجعة بدليل؛ صدق تقييم وروابط تحقق أقوى في عرض ومقابلة من درجة كاملة غامضة.",
        explanationEn:
          "Reviewable engineering rests on evidence; honest grading with verification links is stronger in presentation and interview than a mysterious perfect score.",
      },
      {
        questionAr:
          "مراجع جديد لا يستطيع تشغيل مشروع ختامي من توثيقه في دقائق فيتخلى عن تقييم عمقه. ما الناقص؟",
        questionEn:
          "A new reviewer cannot run a capstone from its documentation in minutes and abandons evaluating its depth. What is missing?",
        optionsAr: [
          "ميزات إضافية تجعل مشروعًا يستحق عناء تشغيل غامض",
          "توثيق تشغيل واختبار ونشر بأوامر منسوخة ومثال طلبات وقرارات وحدود معروفة",
          "فيديو طويل وحده يغني عن أوامر تشغيل مكتوبة",
          "إخفاء حدود معروفة حتى يبدو مشروع كاملًا",
        ],
        optionsEn: [
          "Extra features making the project worth ambiguous running effort",
          "Run, test, and deploy documentation with copyable commands, sample requests, decisions, and known limits",
          "A long video alone replacing written run commands",
          "Hiding known limits so the project looks complete",
        ],
        answer: 1,
        explanationAr:
          "قابلية تشغيل مراجع بوابة تقييم أولى؛ توثيق عملي وحدود صادقة يحولان كودًا لمحفظة مهندس قابلة حكم.",
        explanationEn:
          "Reviewer runnability is the first evaluation gate; practical documentation and honest limits turn code into a judgeable engineer portfolio.",
      },
    ],
  },
];
