import type { CourseLesson } from "@/data/course-types";

export const nodejsUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "nodejs-rest-apis-validation-errors",
    titleAr: "تصميم واجهات REST والتحقق من المدخلات والأخطاء المنظّمة",
    titleEn: "Designing REST APIs, request validation, and structured errors",
    summaryAr:
      "بناء واجهات REST احترافية في Node.js 22 LTS وTypeScript عبر فصل الطبقات المعمارية (Controller وService وRepository)، وفرض التحقق الصارم من المدخلات وترويسة `Content-Type` وسقوف الترقيم (Pagination Caps)، وتصميم عقد أخطاء موحد `ErrorResponse` يحمل `code` و`message` و`field_errors` دون تسريب تتبع المكدس (Stack Traces) أو تفاصيل قاعدة البيانات الداخلية.",
    summaryEn:
      "Architecting production REST APIs in Node.js 22 LTS and TypeScript with strict layered boundaries (Controller, Service, Repository), rigorous server-side input validation, `Content-Type` enforcement, bounded pagination caps, and a unified `ErrorResponse` contract (`code`, `message`, `field_errors`) that never leaks raw stack traces or database internals.",
    duration: "120 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/http.html",
    prerequisitesAr: [
      "إتقان بناء خوادم HTTP الأساسية باستخدام `node:http` وفهم تدفقات الطلبات والردود وحدود حجم الجسم.",
      "إلمام بـ TypeScript بالوضع الصارم (`strict`) وتصميم الأنواع (DTOs) والتعامل مع الأخطاء غير المتزامنة.",
    ],
    prerequisitesEn: [
      "Solid familiarity with `node:http` servers, request/response streams, and payload size limits.",
      "Comfort with TypeScript in `strict` mode, typed DTO design, and asynchronous error handling.",
    ],
    objectivesAr: [
      "تطبيق الفصل المعماري بين طبقة التحكم (`Controller`) وطبقة منطق الأعمال (`Service`) وطبقة الوصول للبيانات (`Repository`).",
      "فرض التحقق الصارم من مدخلات الطلبات على الخادم بما يشمل `Content-Type` وحدود الحجم وسقوف الترقيم (`limit`/`offset`).",
      "تصميم استجابة أخطاء منظّمة وموثّقة (`ErrorResponse`) تحتوي على `code` و`message` و`field_errors` ومعرّف تتبع `request_id`.",
      "بناء آلية مركزية لترجمة أخطاء المجال (Domain Errors) إلى رموز حالة HTTP دقيقة ومنع تسرب تفاصيل التنفيذ الداخلي.",
      "التحصين ضد هجمات التعيين الجماعي (Mass Assignment) واستنزاف الموارد عبر مدخلات غير مقيدة.",
    ],
    objectivesEn: [
      "Enforce clean architectural separation across Controller, Service, and Repository layers.",
      "Validate all untrusted HTTP inputs server-side, including strict `Content-Type` checks, payload caps, and bounded pagination limits.",
      "Design a consistent, contract-backed `ErrorResponse` schema carrying `code`, `message`, `field_errors`, and a `request_id` correlation identifier.",
      "Centralize error mapping from domain exceptions to accurate HTTP status codes while redacting internal diagnostics.",
      "Prevent mass-assignment vulnerabilities and resource-exhaustion attacks caused by unbounded query parameters.",
    ],
    explanationAr: [
      "ينهار كثير من تطبيقات الواجهات البرمجية بمجرد نمو عدد المسارات لأن الشيفرة تخلط بين قراءة HTTP، وقواعد الأعمال، واستعلامات قاعدة البيانات داخل دالة معالج واحدة. لحل هذه المعضلة، تعتمد الهندسة الخلفية الرصينة على **البنية الطبقية (Layered Architecture)** بثلاث حدود صريحة: تتولى طبقة **التحكم (`Controller`)** تفاصيل بروتوكول HTTP فقط (استخراج المعاملات، التحقق من `Content-Type`، قراءة الجسم وتطبيع المدخلات، وكتابة رمز الحالة والترويسات)، بينما تحتضن طبقة **الخدمات (`Service`)** قواعد الأعمال والتحقق من الصلاحيات وتنسيق المعاملات دون أي اعتماد على `IncomingMessage` أو `ServerResponse`، وتقتصر طبقة **المستودع (`Repository`)** على التفاعل مع قاعدة البيانات وإرجاع كائنات مجال نظيفة.",
      "في واجهات REST الإنتاجية، يجب التعامل مع كل بايت قادم من العميل — سواء في المسار أو معاملات الاستعلام (`query`) أو الترويسات أو جسم JSON — على أنه **مدخل غير موثوق**. يبدأ التحقق الصارم بفحص ترويسة `Content-Type` للطلبات الحاملة لبيانات (ورفض غير `application/json` برمز `415 Unsupported Media Type`)، وفرض سقف أقصى لحجم الجسم (`413 Payload Too Large`)، ثم تفكيك المدخلات عبر محقق صريح يتحقق من الأنواع والأطوال والنطاقات ويرفض الحقول غير المصرح بها. وبالمثل، يجب وضع سقف صارم للترقيم (`limit` محصور مثلًا بين `1` و`50`) حتى لا يتمكن مستخدم واحد من طلب `limit=1000000` وإسقاط الذاكرة أو قاعدة البيانات.",
      "أما إدارة الأخطاء فهي جزء أصيل من عقد الـ API وليست تفصيلًا ثانويًا. فبدلًا من إرجاع نصوص عشوائية أو رموز `500` غامضة، يوفّر الخادم بنية خطأ موحدة **`ErrorResponse`** تتضمن: حقل `code` ثابتًا وقابلًا للمعالجة البرمجية (مثل `VALIDATION_ERROR` أو `COURSE_NOT_FOUND` أو `CONFLICT`)، وحقل `message` آمنًا ومفهومًا، وحقل `field_errors` اختياريًا يربط كل حقل مخالف برسالة واضحة للواجهة، ومعرّف `request_id` لربط شكوى العميل بالسجل الداخلي الكامل في الخادم.",
      "من القواعد الأمنية غير القابلة للتفاوض أن **لا يُسرّب الخادم أبدًا تتبع المكدس (`error.stack`) أو رسائل قاعدة البيانات الخام** (مثل أسماء الجداول أو قيود `UNIQUE` في PostgreSQL) أو مسارات الملفات إلى العميل. تلك التفاصيل تُسجَّل داخليًا بصورة منظّمة ومُنقّاة مع `request_id` لتحقيق التشخيص السريع، بينما يتلقى العميل عند حدوث عطل غير متوقع رمز `500` مع رسالة عامة ثابتة، مما يجمع بين تجربة مطور ممتازة وعزل أمني كامل للبنية الداخلية.",
    ],
    explanationEn: [
      "Many backend APIs degrade rapidly as endpoints grow because route handlers tangle HTTP transport parsing, business invariants, and SQL queries inside a single function. Disciplined backend engineering enforces a **three-layer boundary**: the **Controller** translates HTTP primitives (method, URL parameters, `Content-Type`, bounded body parsing, and HTTP status codes); the **Service** enforces domain rules, authorization invariants, and transactional workflows with zero coupling to `IncomingMessage` or `ServerResponse`; and the **Repository** encapsulates persistence queries and returns clean domain records.",
      "Every byte crossing the HTTP boundary—path segments, query parameters, headers, and JSON payloads—must be treated as **untrusted input**. Rigorous request validation starts at the transport edge by enforcing `Content-Type: application/json` on JSON mutations (`415 Unsupported Media Type`) and capping payload byte length (`413 Payload Too Large`), followed by schema-level validation of types, lengths, formats, and ranges. Equally critical are **pagination caps** (for example clamping `limit` to `1..50` and requiring non-negative `offset` or opaque cursors) so a single query like `?limit=9999999` cannot exhaust Node.js memory or PostgreSQL I/O.",
      "Error responses are a first-class part of your OpenAPI contract. Rather than returning ad-hoc strings or inconsistent shapes, every failure serializes to a deterministic **`ErrorResponse`** envelope: a stable machine-readable `code` (such as `VALIDATION_ERROR`, `RESOURCE_NOT_FOUND`, or `CONFLICT`), a safe human-readable `message`, an optional `field_errors` map pinpointing invalid fields for form rendering, and a `request_id` correlation token linking the response to private server logs.",
      "As a non-negotiable security invariant, an API must **never leak raw stack traces (`error.stack`), filesystem paths, or raw database error text** (such as PostgreSQL constraint names or SQL fragments) in HTTP responses. Unexpected failures are logged privately in structured form with the `request_id` while the client receives a sanitized `500 INTERNAL_ERROR` envelope—preserving debuggability for operators without handing attackers an architectural blueprint.",
    ],
    sections: [
      {
        title: {
          ar: "البنية الطبقية: حدود `Controller` و`Service` و`Repository`",
          en: "Layered architecture: strict Controller, Service, and Repository boundaries",
        },
        paragraphs: {
          ar: [
            "الفائدة الجوهرية من فصل الطبقات هي قابلية الاختبار والعزل: يمكنك اختبار منطق إنشاء دورة جديدة في `CourseService` باستخدام مستودع وهمي في الذاكرة خلال أجزاء من الملّي ثانية دون تشغيل خادم HTTP أو قاعدة بيانات فعلية. كما أن استبدال إطار عمل HTTP أو محرك قاعدة البيانات لاحقًا يظل محصورًا في طبقة واحدة فقط.",
            "لاحظ اتجاه التبعيات الصارم: يعتمد `Controller` على `Service`، ويعتمد `Service` على واجهة `Repository` مجردة (Dependency Inversion)، ولا يجوز أبدًا للـ `Repository` أو الـ `Service` استيراد كائنات `node:http` أو قراءة ترويسات HTTP مباشرةً.",
          ],
          en: [
            "The primary payoff of strict layering is isolation and testability: `CourseService` business rules can be unit-tested in milliseconds against an in-memory fake repository without spinning up an HTTP socket or PostgreSQL instance. Likewise, changing your HTTP adapter or persistence driver remains localized to one layer.",
            "Dependency direction flows strictly downward: `Controller` depends on `Service`, and `Service` depends on a narrow `Repository` interface (Dependency Inversion). Neither `Service` nor `Repository` should ever import `node:http` types or inspect raw HTTP headers.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Strict layered boundaries: Domain types -> Repository interface -> Service
export interface CourseRecord {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly level: "beginner" | "intermediate" | "advanced";
  readonly createdAt: string;
}

export interface CreateCourseDto {
  readonly slug: string;
  readonly title: string;
  readonly level: "beginner" | "intermediate" | "advanced";
}

export interface CourseRepository {
  findBySlug(slug: string): Promise<CourseRecord | null>;
  insert(input: CreateCourseDto): Promise<CourseRecord>;
  list(limit: number, offset: number): Promise<readonly CourseRecord[]>;
}

export class ConflictError extends Error {
  readonly statusCode = 409;
  readonly code = "CONFLICT";
  constructor(message: string) {
    super(message);
    this.name = "ConflictError";
  }
}

export class CourseService {
  constructor(private readonly repo: CourseRepository) {}

  async createCourse(dto: CreateCourseDto): Promise<CourseRecord> {
    const existing = await this.repo.findBySlug(dto.slug);
    if (existing) {
      // Domain exception: Service never writes HTTP responses directly
      throw new ConflictError("A course with this slug already exists.");
    }
    return this.repo.insert(dto);
  }

  async listCourses(limit: number, offset: number): Promise<readonly CourseRecord[]> {
    return this.repo.list(limit, offset);
  }
}`,
          explanation: {
            ar: "تعزل هذه الوحدة طبقة `CourseService` تمامًا عن تفاصيل HTTP وSQL؛ فهي تتلقى `CreateCourseDto` مُتحققًا منه مسبقًا، وتتحقق من قاعدة عدم تكرار الـ `slug`، وترمي خطأ مجال `ConflictError` تتولى طبقة التحكم تحويله لاحقًا إلى استجابة HTTP `409`.",
            en: "`CourseService` stays completely decoupled from HTTP and SQL: it receives a pre-validated `CreateCourseDto`, enforces the unique-slug domain invariant, and throws a typed `ConflictError` that the HTTP controller layer translates into a `409` response.",
          },
          expectedOutput:
            "CourseService enforces business invariants cleanly with zero dependency on node:http or SQL drivers.",
        },
        table: {
          title: {
            ar: "حدود المسؤوليات بين طبقات واجهة REST الثلاث",
            en: "Responsibility boundaries across the three REST API layers",
          },
          headers: {
            ar: ["الطبقة", "المسؤوليات المسموحة", "ما يُمنع فيها تمامًا"],
            en: ["Layer", "Allowed responsibilities", "Strictly forbidden"],
          },
          rows: [
            {
              cellsAr: [
                "`Controller` (طبقة النقل)",
                "فحص `Content-Type`، قراءة الجسم المحدود، استدعاء المدقق، تمرير DTO للـ Service، كتابة رمز الحالة وJSON",
                "كتابة استعلامات SQL أو تضمين قواعد تسعير/صلاحيات معقدة",
              ],
              cellsEn: [
                "`Controller` (Transport)",
                "Check `Content-Type`, read bounded body, run validator, pass DTO to Service, serialize HTTP status & JSON",
                "Executing SQL queries or embedding domain/authorization invariants",
              ],
            },
            {
              cellsAr: [
                "`Service` (منطق الأعمال)",
                "تطبيق قواعد المجال، فحص الصلاحيات، تنسيق المعاملات، رمي أخطاء مجال محددة (`ConflictError`, `NotFoundError`)",
                "استيراد `IncomingMessage` / `ServerResponse` أو كتابة ترويسات HTTP",
              ],
              cellsEn: [
                "`Service` (Domain logic)",
                "Enforce business rules, check permissions, coordinate transactions, throw typed domain errors",
                "Importing `IncomingMessage`/`ServerResponse` or crafting HTTP headers",
              ],
            },
            {
              cellsAr: [
                "`Repository` (الوصول للبيانات)",
                "تنفيذ الاستعلامات المُعامَلة (`$1, $2`)، تحويل الصفوف إلى كائنات مجال، ترجمة أخطاء القاعدة لأخطاء مجال",
                "تسريب كائنات خطأ المحرك الخام (`pg` Error) أو تطبيق سياسات HTTP",
              ],
              cellsEn: [
                "`Repository` (Persistence)",
                "Run parameterized queries (`$1, $2`), map DB rows to domain records, translate DB constraint errors",
                "Leaking raw DB driver errors upward or coupling to HTTP status codes",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التحقق الصارم من المدخلات و`Content-Type` وسقوف الترقيم",
          en: "Strict input validation, `Content-Type` enforcement, and pagination caps",
        },
        paragraphs: {
          ar: [
            "لا تعتمد أبدًا على تحقق الواجهة الأمامية وحده؛ فالمهاجم يستطيع إرسال أي طلب مباشر عبر `curl` أو سكربت مخصص. قبل قراءة جسم JSON، يجب التحقق من أن ترويسة `content-type` تبدأ بـ `application/json` (مع تجاهل معامل `; charset=utf-8`) وإرجاع `415 Unsupported Media Type` عند المخالفة، كما يجب عدّ البايتات الواردة وإلغاء القراءة فور تجاوز الحد الأقصى المسموح (مثل `64 KiB`) لتفادي استهلاك الذاكرة.",
            "عند التحقق من الحقول، استخدم نهج **القائمة البيضاء (Allow-list Extraction)** فتستخرج الحقول المتوقعة فقط وتتحقق من نوعها وطولها ونطاقها، وتجمع جميع الأخطاء في كائن `field_errors` لتعود للمستخدم دفعةً واحدة بدلًا من إيقافه عند أول حقل فقط. وبالمثل، يجب تقييد معاملات الترقيم `limit` و`offset` ضمن حدود عليا ودنيا صريحة.",
          ],
          en: [
            "Never rely on frontend validation; attackers send arbitrary payloads directly with `curl` or custom scripts. Before parsing a JSON body, verify that the `content-type` media type is `application/json` (returning `415 Unsupported Media Type` otherwise) and enforce a strict byte ceiling (for example `64 KiB`, returning `413 Payload Too Large`) while streaming chunks.",
            "Validate fields using **explicit allow-list extraction**: pick only declared properties, verify runtime types, lengths, and allowed enum values, and accumulate all failures into a `field_errors` map so clients receive comprehensive feedback in one round trip. Equally important, bound `limit` and `offset` strictly so list endpoints remain predictable under adversarial traffic.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import type { IncomingMessage } from "node:http";

export type FieldErrors = Record<string, string[]>;

export class ValidationError extends Error {
  readonly statusCode = 400;
  readonly code = "VALIDATION_ERROR";
  constructor(
    message: string,
    public readonly fieldErrors: FieldErrors,
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

export class HttpTransportError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "HttpTransportError";
  }
}

const MAX_BODY_BYTES = 64 * 1024;
const ALLOWED_LEVELS = new Set(["beginner", "intermediate", "advanced"]);
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function readStrictJsonBody(req: IncomingMessage): Promise<unknown> {
  const mediaType = (req.headers["content-type"] ?? "").split(";")[0]?.trim().toLowerCase();
  if (mediaType !== "application/json") {
    throw new HttpTransportError(
      415,
      "UNSUPPORTED_MEDIA_TYPE",
      "Content-Type header must be application/json.",
    );
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = typeof chunk === "string" ? Buffer.from(chunk) : (chunk as Buffer);
    totalBytes += buf.byteLength;
    if (totalBytes > MAX_BODY_BYTES) {
      throw new HttpTransportError(413, "PAYLOAD_TOO_LARGE", "Request body exceeds 64 KiB limit.");
    }
    chunks.push(buf);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
  } catch {
    throw new ValidationError("Malformed JSON payload.", { body: ["Invalid JSON syntax."] });
  }
}

export function validateCreateCourseInput(raw: unknown): {
  slug: string;
  title: string;
  level: "beginner" | "intermediate" | "advanced";
} {
  if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
    throw new ValidationError("Request body must be a JSON object.", {
      body: ["Expected an object."],
    });
  }

  const input = raw as Record<string, unknown>;
  const errors: FieldErrors = {};

  const slug = typeof input.slug === "string" ? input.slug.trim() : "";
  if (slug.length < 3 || slug.length > 64 || !SLUG_REGEX.test(slug)) {
    errors.slug = ["Must be 3-64 lowercase alphanumeric characters separated by single hyphens."];
  }

  const title = typeof input.title === "string" ? input.title.trim() : "";
  if (title.length < 4 || title.length > 120) {
    errors.title = ["Must be between 4 and 120 characters."];
  }

  const level = typeof input.level === "string" ? input.level : "";
  if (!ALLOWED_LEVELS.has(level)) {
    errors.level = ["Must be one of: beginner, intermediate, advanced."];
  }

  if (Object.keys(errors).length > 0) {
    throw new ValidationError("One or more input fields are invalid.", errors);
  }

  // Explicit allow-list return blocks mass-assignment of unexpected fields like isAdmin
  return {
    slug,
    title,
    level: level as "beginner" | "intermediate" | "advanced",
  };
}

export function parsePaginationQuery(searchParams: URLSearchParams): {
  limit: number;
  offset: number;
} {
  const errors: FieldErrors = {};
  const rawLimit = searchParams.get("limit");
  const rawOffset = searchParams.get("offset");

  const limit = rawLimit === null ? 20 : Number(rawLimit);
  const offset = rawOffset === null ? 0 : Number(rawOffset);

  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    errors.limit = ["Must be an integer between 1 and 50."];
  }
  if (!Number.isInteger(offset) || offset < 0 || offset > 10_000) {
    errors.offset = ["Must be an integer between 0 and 10000."];
  }

  if (Object.keys(errors).length > 0) {
    throw new ValidationError("Invalid pagination parameters.", errors);
  }
  return { limit, offset };
}`,
          explanation: {
            ar: "يفرض المثال فحص `Content-Type` وسقف 64 كيلوبايت أثناء البث قبل استدعاء `JSON.parse`، ثم يُرجع كائن DTO منتقى بصراحة لمنع Mass Assignment، ويقيّد الترقيم ضمن `limit` بين `1` و`50` و`offset` حتى `10000`.",
            en: "Enforces `Content-Type` and a streaming 64 KiB cap before `JSON.parse`, returns an explicitly allow-listed DTO (blocking mass assignment), and clamps pagination to `limit` in `1..50` and `offset` up to `10000`.",
          },
          expectedOutput:
            "Rejects non-JSON with 415, oversized bodies with 413, bad fields with 400 + field_errors, and unbounded limit values.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "استخدم `Cursor Pagination` للجداول الضخمة بدل `OFFSET` الكبير",
            en: "Prefer cursor pagination over large `OFFSET` scans on big tables",
          },
          body: {
            ar: "وضع سقف أعلى لـ `offset` (مثل 10,000) يحمي قاعدة البيانات من عمليات الفرز والتخطي البطيئة (`OFFSET 500000`)؛ وللجداول التي تحتوي على مئات الآلاف من الصفوف انتقل إلى الترقيم بالمؤشر (Keyset / Cursor Pagination) المعتمد على `(created_at, id)` المفهرس لتحقيق أداء ثابت \\(O(\\log n)\\).",
            en: "Capping `offset` protects PostgreSQL from expensive discard scans (`OFFSET 500000`). For large datasets, switch to indexed keyset/cursor pagination on `(created_at, id)` for consistent logarithmic performance.",
          },
        },
      },
      {
        title: {
          ar: "تصميم عقد الأخطاء المنظّم `ErrorResponse` والترجمة المركزية",
          en: "Designing the structured `ErrorResponse` contract and centralized error mapping",
        },
        paragraphs: {
          ar: [
            "يعتمد استقرار الواجهة الأمامية وتكاملات العملاء على ثبات شكل استجابة الخطأ عبر جميع المسارات. عند تعريف نوع `ErrorResponse` في عقد OpenAPI، يصبح كل مستهلك للـ API قادرًا على قراءة `code` لاتخاذ إجراء برمجي دقيق (مثل إعادة التوجيه عند `UNAUTHORIZED` أو تمييز الحقول في النموذج عبر `field_errors` عند `VALIDATION_ERROR`).",
            "يجب أن تمر كل الأخطاء عبر دالة ترجمة مركزية واحدة (`mapErrorToResponse`) في طبقة التحكم. هذه الدالة تميّز بين **الأخطاء التشغيلية المتوقعة** (التي ترث من صنف أساس `AppError` وتُعاد برسالتها الآمنة ورمز حالتها الدقيق) وبين **الأعطال البرمجية غير المتوقعة** (مثل `TypeError` أو انقطاع اتصال القاعدة) التي تُترجم حتميًا إلى `500 INTERNAL_ERROR` برسالة عامة محايدة.",
          ],
          en: [
            "Frontend clients and API integrators depend on a predictable failure envelope across every route. When `ErrorResponse` is specified in your OpenAPI contract, consumers reliably branch on `code` (redirecting on `UNAUTHORIZED`, highlighting inputs via `field_errors` on `VALIDATION_ERROR`, or retrying with backoff on `RATE_LIMITED`).",
            "Route every thrown exception through a single centralized mapper (`mapErrorToResponse`) at the HTTP edge. It separates **expected operational errors** (explicit subclasses of `AppError` with safe messages and exact HTTP status codes) from **unexpected programming or infrastructure faults** (such as `TypeError` or DB socket disconnects), converting the latter deterministically into a sanitized `500 INTERNAL_ERROR`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `export interface ErrorResponse {
  readonly code: string;
  readonly message: string;
  readonly request_id: string;
  readonly field_errors?: Record<string, string[]>;
}

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly fieldErrors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Requested resource was not found.") {
    super(404, "RESOURCE_NOT_FOUND", message);
  }
}

export interface MappedHttpError {
  readonly statusCode: number;
  readonly body: ErrorResponse;
  readonly shouldLogStack: boolean;
}

export function mapErrorToHttpResponse(err: unknown, requestId: string): MappedHttpError {
  if (err instanceof AppError) {
    return {
      statusCode: err.statusCode,
      body: {
        code: err.code,
        message: err.message,
        request_id: requestId,
        ...(err.fieldErrors ? { field_errors: err.fieldErrors } : {}),
      },
      shouldLogStack: err.statusCode >= 500,
    };
  }

  // Never forward raw Error.message, err.stack, or DB driver properties to HTTP clients
  return {
    statusCode: 500,
    body: {
      code: "INTERNAL_ERROR",
      message: "An unexpected internal error occurred. Reference the request_id when reporting.",
      request_id: requestId,
    },
    shouldLogStack: true,
  };
}`,
          explanation: {
            ar: "تحوّل `mapErrorToHttpResponse` أي خطأ تشغيلي معرّف عبر `AppError` إلى استجابة متوافقة مع العقد، بينما تُحجب تفاصيل أي خطأ غير معروف خلف `500 INTERNAL_ERROR` مع إرجاع `request_id` فقط للعميل وإعلام المسجّل الداخلي بضرورة حفظ التفاصيل.",
            en: "`mapErrorToHttpResponse` serializes known `AppError` instances cleanly against the contract while collapsing all unknown exceptions into `500 INTERNAL_ERROR` with only a `request_id` for support correlation.",
          },
          expectedOutput:
            "Known AppError -> exact statusCode + code + optional field_errors; Unknown Error -> 500 INTERNAL_ERROR (no stack leak).",
        },
        table: {
          title: {
            ar: "خريطة رموز حالة HTTP ورموز الأخطاء المنظّمة في واجهات REST",
            en: "HTTP status code and structured error code mapping for REST APIs",
          },
          headers: {
            ar: ["رمز HTTP", "قيمة `code` المقترحة", "متى يُستخدم", "هل يُعاد `field_errors`؟"],
            en: ["HTTP Status", "Recommended `code`", "When to return", "Includes `field_errors`?"],
          },
          rows: [
            {
              cellsAr: ["`400` / `422`", "`VALIDATION_ERROR`", "فشل التحقق من بنية الحقول أو نطاقاتها أو قواعدها", "نعم — خريطة بكل حقل مخالف"],
              cellsEn: ["`400` / `422`", "`VALIDATION_ERROR`", "Input fields fail type, format, or range validation", "Yes — map of invalid fields"],
            },
            {
              cellsAr: ["`401` / `403`", "`UNAUTHORIZED` / `FORBIDDEN`", "غياب مصادقة صالحة (`401`) أو عدم كفاية الصلاحية (`403`)", "لا"],
              cellsEn: ["`401` / `403`", "`UNAUTHORIZED` / `FORBIDDEN`", "Missing/invalid authentication (`401`) or insufficient permission (`403`)", "No"],
            },
            {
              cellsAr: ["`404` / `409`", "`RESOURCE_NOT_FOUND` / `CONFLICT`", "المورد غير موجود (`404`) أو تعارض فريد/حالة (`409`)", "اختياري في `409`"],
              cellsEn: ["`404` / `409`", "`RESOURCE_NOT_FOUND` / `CONFLICT`", "Resource absent (`404`) or uniqueness/state conflict (`409`)", "Optional on `409`"],
            },
            {
              cellsAr: ["`413` / `415`", "`PAYLOAD_TOO_LARGE` / `UNSUPPORTED_MEDIA_TYPE`", "تجاوز حجم الجسم المسموح أو ترويسة `Content-Type` غير صحيحة", "لا"],
              cellsEn: ["`413` / `415`", "`PAYLOAD_TOO_LARGE` / `UNSUPPORTED_MEDIA_TYPE`", "Body exceeds byte cap or invalid `Content-Type` media type", "No"],
            },
            {
              cellsAr: ["`500`", "`INTERNAL_ERROR`", "خطأ غير متوقع في الخادم أو البنية التحتية (مُنقّى تمامًا)", "لا — يُرفق `request_id` فقط"],
              cellsEn: ["`500`", "`INTERNAL_ERROR`", "Unexpected runtime or infrastructure failure (fully redacted)", "No — attach `request_id` only"],
            },
          ],
        },
      },
      {
        title: {
          ar: "حجب تتبع المكدس وتفاصيل قاعدة البيانات والتسجيل الآمن في طبقة التحكم",
          en: "Redacting stack traces, DB internals, and safe structured logging at the HTTP edge",
        },
        paragraphs: {
          ar: [
            "عندما يفشل استعلام PostgreSQL بقيد فريد مثل `23505` (duplicate key)، تحتوي رسالة السائق الخام على اسم القيد والجدول والقيمة المتكررة مثل `Key (email)=(alice@example.com) already exists`. إعادة هذه الرسالة مباشرةً للعميل تكشف أسماء الجداول والأعمدة وقد تتيح استكشاف وجود حسابات أخرى (Account Enumeration). الصحيح هو أن تلتقط طبقة `Repository` رمز خطأ القاعدة (`23505`) وتُحوّله إلى `ConflictError` برسالة مجال عامة ومضبوطة.",
            "على مستوى طبقة التحكم، يجب إرفاق ترويسة `X-Request-Id` (تولّد عبر `crypto.randomUUID()` على الخادم) وترويسة `X-Content-Type-Options: nosniff` مع كل استجابة JSON، وتسجيل تفاصيل العطل غير المتوقع في سجل منظم (`stderr`) يحوي `request_id` و`method` و`path` دون تضمين ترويسات `Authorization` أو `Cookie` أو كلمات المرور.",
          ],
          en: [
            "When a PostgreSQL insert violates a unique constraint (`23505`), the raw driver error exposes table names, constraint names, and even offending values such as `Key (email)=(alice@example.com) already exists`. Forwarding that string leaks internal schema topology and can enable account enumeration. Instead, the `Repository` catches error code `23505` and translates it into a domain `ConflictError` with a carefully scoped message.",
            "At the HTTP edge, stamp every response with a server-generated `X-Request-Id` (`crypto.randomUUID()`) and `X-Content-Type-Options: nosniff`. For unexpected `500` faults, emit a structured diagnostic entry to server logs containing `request_id`, `method`, `path`, and internal error details—explicitly stripping `Authorization`, `Cookie`, and credential fields—while sending only the redacted `ErrorResponse` over the wire.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { randomUUID } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { mapErrorToHttpResponse } from "./errors.js";

export function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: unknown,
  requestId: string,
): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
    "x-request-id": requestId,
    "x-content-type-options": "nosniff",
    "cache-control": "no-store",
  });
  res.end(body);
}

export async function runController(
  req: IncomingMessage,
  res: ServerResponse,
  handler: (requestId: string) => Promise<void>,
): Promise<void> {
  const requestId = randomUUID();
  try {
    await handler(requestId);
  } catch (err: unknown) {
    const mapped = mapErrorToHttpResponse(err, requestId);

    if (mapped.shouldLogStack) {
      // Structured server-side log only; never include Cookie/Authorization headers
      console.error(
        JSON.stringify({
          level: "error",
          request_id: requestId,
          method: req.method,
          path: (req.url ?? "/").split("?")[0],
          errorName: err instanceof Error ? err.name : "UnknownError",
          errorMessage: err instanceof Error ? err.message : String(err),
        }),
      );
    }

    if (!res.headersSent) {
      sendJson(res, mapped.statusCode, mapped.body, requestId);
    }
  }
}`,
          explanation: {
            ar: "يوفّر الغلاف `runController` معرّف طلب فريدًا وترويسات أمان قياسية، ويعترض أي استثناء غير معالج ليُرسل للعميل جسم `ErrorResponse` منظّمًا ومُنقّى بينما يكتب السجل التشخيصي في الخادم فقط.",
            en: "`runController` attaches a server-generated `requestId` and defensive JSON headers, catches every thrown error, writes structured diagnostics strictly to server logs, and sends a redacted `ErrorResponse` to the client.",
          },
          expectedOutput:
            "Every response carries X-Request-Id and X-Content-Type-Options: nosniff; uncaught failures return sanitized 500 JSON.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان حدود الـ API: التحقق الصارم ومنع تسريب تتبع المكدس وتفاصيل القاعدة",
            en: "API boundary security: strict input validation and stack-trace/DB redaction",
          },
          body: {
            ar: "لا تثق أبدًا بأي حقل في جسم الطلب أو معاملات الاستعلام: فرض `Content-Type: application/json`، وتقييد حجم الجسم، واستخراج الحقول عبر قائمة بيضاء يمنع Mass Assignment وحجب الخدمة. وفي مسار الأخطاء، يُمنع منعًا باتًا إرسال `err.stack` أو نص استعلام SQL أو اسم قيد قاعدة البيانات إلى العميل حتى لو أرسل ترويسة debug — احتفظ بتلك المعلومات داخل سجلات الخادم المحمية واربُطها بـ `request_id` فقط.",
            en: "Treat every HTTP parameter and JSON key as hostile: enforce `Content-Type: application/json`, cap body size and pagination limits, and extract allow-listed DTO fields to defeat mass assignment and DoS. On errors, never return `err.stack`, SQL fragments, or DB constraint names to clients—even behind query flags—keep full diagnostics in protected server logs keyed by `request_id`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تمرير `req.body` مباشرةً إلى قاعدة البيانات (ثغرة Mass Assignment)",
          en: "Spreading raw `req.body` directly into persistence writes (Mass Assignment)",
        },
        body: {
          ar: "عندما تمرّر الكائن المُحلّل من JSON مباشرةً إلى دالة الإدراج أو التحديث (مثل `{ ...body }`)، يمكن للمهاجم حقن حقول غير متوقعة مثل `role: \"admin\"` أو `isVerified: true` لتصعيد صلاحياته. استخرج الحقول المصرّح بها صراحةً داخل دالة تحقق مُقنّنة قبل وصولها إلى طبقة `Service`.",
          en: "Passing raw parsed JSON objects straight into inserts or updates (`{ ...body }`) lets attackers inject unintended fields such as `role: \"admin\"` or `isVerified: true`. Always construct an explicit allow-listed DTO in your validation layer before calling the Service.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إرجاع `err.message` أو `err.stack` الخام من كتلة `catch` في استجابات HTTP",
          en: "Returning raw `err.message` or `err.stack` from a `catch` block in HTTP responses",
        },
        body: {
          ar: "كتابة `res.end(JSON.stringify({ error: err.message, stack: err.stack }))` تكشف بنية المجلدات وإصدارات المكتبات وأسماء جداول PostgreSQL وقيودها لأي مهاجم. ترجم فقط أخطاء `AppError` المعتمدة إلى رسائل عامة محكومة، واسقط كل ما سواها إلى `500 INTERNAL_ERROR`.",
          en: "Writing `res.end(JSON.stringify({ error: err.message, stack: err.stack }))` exposes internal directory paths, library versions, and PostgreSQL schema details to attackers. Serialize only curated `AppError` responses and collapse all unknown errors to `500 INTERNAL_ERROR`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء مدقق معاملات الترقيم والفرز بقائمة بيضاء صارمة",
          en: "Exercise 1: Building a strict allow-listed pagination and sorting query validator",
        },
        prompt: {
          ar: "اكتب دالة `parseCoursesQuery(url: URL)` بـ TypeScript تتحقق من معاملات `limit` (بين 1 و50، افتراضي 20)، و`offset` (بين 0 و5000، افتراضي 0)، و`sort` (القيم المسموحة فقط: `created_at` أو `title`)، و`order` (`asc` أو `desc`). عند وجود أي مخالفة ارمِ `ValidationError` يحمل `field_errors` بكل الحقول المخالفة معًا.",
          en: "Write a TypeScript function `parseCoursesQuery(url: URL)` that validates `limit` (1..50, default 20), `offset` (0..5000, default 0), `sort` (allow-listed to `created_at` or `title`), and `order` (`asc` or `desc`). On any violation, throw a `ValidationError` containing a `field_errors` map collecting all invalid fields at once.",
        },
        requirements: {
          ar: [
            "اجمع جميع أخطاء الحقول في كائن `field_errors` واحد قبل رمي الاستثناء.",
            "ارفض الأعداد العشرية والسالبة والنصوص غير الرقمية في `limit` و`offset`.",
            "استخدم مجموعة قائمة بيضاء ثابتة (`Set`) لـ `sort` و`order` لمنع أي قيمة غير معروفة.",
          ],
          en: [
            "Collect every field violation into one `field_errors` map before throwing.",
            "Reject floats, negative numbers, and non-numeric strings for `limit` and `offset`.",
            "Use explicit allow-list sets for `sort` and `order` to block unknown values.",
          ],
        },
        hint: {
          ar: "استخدم `Number.isInteger(Number(raw))` بعد التأكد من أن النص غير فارغ، وخزّن القيم المسموحة في `ReadonlySet<string>` لتقييد الأنواع بأمان.",
          en: "Check that the raw query string is non-empty before `Number(raw)` and `Number.isInteger(...)`, and validate `sort`/`order` against `ReadonlySet<string>` allow-lists.",
        },
        solution: {
          language: "typescript",
          code: `export type SortField = "created_at" | "title";
export type SortOrder = "asc" | "desc";

export interface CoursesQuery {
  readonly limit: number;
  readonly offset: number;
  readonly sort: SortField;
  readonly order: SortOrder;
}

export class QueryValidationError extends Error {
  readonly statusCode = 400;
  readonly code = "VALIDATION_ERROR";
  constructor(public readonly fieldErrors: Record<string, string[]>) {
    super("Invalid query parameters.");
    this.name = "QueryValidationError";
  }
}

const ALLOWED_SORTS: ReadonlySet<string> = new Set(["created_at", "title"]);
const ALLOWED_ORDERS: ReadonlySet<string> = new Set(["asc", "desc"]);

export function parseCoursesQuery(url: URL): CoursesQuery {
  const errors: Record<string, string[]> = {};
  const params = url.searchParams;

  const rawLimit = params.get("limit");
  const limit = rawLimit === null ? 20 : rawLimit.trim() === "" ? Number.NaN : Number(rawLimit);
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    errors.limit = ["limit must be an integer between 1 and 50."];
  }

  const rawOffset = params.get("offset");
  const offset = rawOffset === null ? 0 : rawOffset.trim() === "" ? Number.NaN : Number(rawOffset);
  if (!Number.isInteger(offset) || offset < 0 || offset > 5000) {
    errors.offset = ["offset must be an integer between 0 and 5000."];
  }

  const sort = params.get("sort") ?? "created_at";
  if (!ALLOWED_SORTS.has(sort)) {
    errors.sort = ["sort must be either 'created_at' or 'title'."];
  }

  const order = params.get("order") ?? "desc";
  if (!ALLOWED_ORDERS.has(order)) {
    errors.order = ["order must be either 'asc' or 'desc'."];
  }

  if (Object.keys(errors).length > 0) {
    throw new QueryValidationError(errors);
  }

  return {
    limit,
    offset,
    sort: sort as SortField,
    order: order as SortOrder,
  };
}`,
          explanation: {
            ar: "تفحص الدالة جميع المعاملات الأربعة وتجمع كل الأخطاء دفعة واحدة دون تمرير أي نص خام إلى طبقة قاعدة البيانات، وتحمي من `Number(\"\") === 0` عبر التحقق الصريح من النص الفارغ.",
            en: "Validates all four query parameters in one pass, guards against the JavaScript gotcha where `Number(\"\")` evaluates to `0`, and returns strictly typed allow-listed fields.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مترجم أخطاء مركزي يخفي تفاصيل PostgreSQL وتتبع المكدس",
          en: "Exercise 2: Centralized error mapper that redacts PostgreSQL internals and stack traces",
        },
        prompt: {
          ar: "اكتب دالة `toSafeErrorResponse(err: unknown, requestId: string)` تحوّل أخطاء `AppError` (مثل `400` و`404` و`409`) إلى كائن `{ statusCode, body }` يطابق `ErrorResponse`، بينما تحوّل أي خطأ غير معروف — حتى لو احتوى على `code: \"23505\"` أو `detail` من قاعدة البيانات — إلى استجابة `500 INTERNAL_ERROR` خالية تمامًا من التفاصيل الداخلية، ثم تحقّق من سلوكها بـ `node:assert/strict`.",
          en: "Write `toSafeErrorResponse(err: unknown, requestId: string)` converting `AppError` instances (`400`, `404`, `409`) into `{ statusCode, body }` matching `ErrorResponse`, while redacting any unexpected error—including raw database objects containing `detail` or stack traces—into a sanitized `500 INTERNAL_ERROR`. Verify both cases using `node:assert/strict`.",
        },
        requirements: {
          ar: [
            "لا يُسمح بظهور `err.stack` أو `detail` أو رسالة الخطأ الداخلي في جسم الاستجابة عند خطأ `500`.",
            "أدرج `field_errors` فقط عند وجودها في خطأ التحقق.",
            "أثبت بالاختبار أن رسالة DB الخام غير موجودة في JSON الناتج.",
          ],
          en: [
            "Ensure `err.stack`, raw `detail`, and internal error messages never appear in `500` responses.",
            "Include `field_errors` only when present on validation errors.",
            "Assert with `node:assert/strict` that serialized JSON contains no leaked database text.",
          ],
        },
        hint: {
          ar: "افحص `err instanceof DomainError` أولًا؛ وأي قيمة أخرى — سواء كانت `Error` عاديًا أو كائن خطأ من مكتبة خارجية — تُعامل كعطل داخلي غير متوقع.",
          en: "Branch strictly on `err instanceof DomainError`; every other thrown value—standard `Error` or third-party DB error object—falls through to the static `500 INTERNAL_ERROR` response.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";

export class DomainError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly fieldErrors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = "DomainError";
  }
}

export function toSafeErrorResponse(err: unknown, requestId: string) {
  if (err instanceof DomainError) {
    return {
      statusCode: err.statusCode,
      body: {
        code: err.code,
        message: err.message,
        request_id: requestId,
        ...(err.fieldErrors ? { field_errors: err.fieldErrors } : {}),
      },
    };
  }

  return {
    statusCode: 500,
    body: {
      code: "INTERNAL_ERROR",
      message: "Internal server error.",
      request_id: requestId,
    },
  };
}

// Verify operational validation error
const validationRes = toSafeErrorResponse(
  new DomainError(400, "VALIDATION_ERROR", "Invalid input.", { title: ["Too short."] }),
  "req-101",
);
assert.equal(validationRes.statusCode, 400);
assert.deepEqual(validationRes.body.field_errors, { title: ["Too short."] });

// Verify raw DB error is completely redacted
const simulatedDbError = Object.assign(new Error('relation "users_secret" does not exist'), {
  code: "42P01",
  detail: "internal schema info",
});
const redactedRes = toSafeErrorResponse(simulatedDbError, "req-102");
const serialized = JSON.stringify(redactedRes.body);
assert.equal(redactedRes.statusCode, 500);
assert.equal(redactedRes.body.code, "INTERNAL_ERROR");
assert.equal(serialized.includes("users_secret"), false);
assert.equal(serialized.includes("stack"), false);
console.log("Error redaction assertions passed.");`,
          explanation: {
            ar: "يُثبت الاختبار أن أخطاء `DomainError` تُرجع حقول العقد المتوقعة بدقة، بينما يُمنع تسرّب اسم الجدول الداخلي أو تتبع المكدس في الاستجابة النهائية عند الأخطاء غير المتوقعة.",
            en: "The assertions verify both contract fidelity for `DomainError` and complete redaction of internal table names and stack traces when an unexpected DB error occurs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افصل واجهات REST إلى ثلاث طبقات واضحة: `Controller` للنقل، و`Service` لمنطق الأعمال، و`Repository` للوصول للبيانات.",
      "تحقّق دائمًا على الخادم من `Content-Type` وسقف حجم الجسم وسقوف الترقيم (`limit`/`offset`) قبل استدعاء منطق الأعمال.",
      "استخرج الحقول المصرّح بها فقط بقائمة بيضاء لتكوين DTOs نظيفة ومنع ثغرات التعيين الجماعي (Mass Assignment).",
      "وحّد جميع الإخفاقات تحت عقد `ErrorResponse` يحمل `code` و`message` و`request_id` و`field_errors` اختياريًا.",
      "لا تُسرّب أبدًا `error.stack` أو رسائل قاعدة البيانات الخام إلى العملاء؛ سجّلها داخليًا فقط واربُطها بـ `request_id`.",
    ],
    takeawaysEn: [
      "Separate REST backends into three strict layers: `Controller` (HTTP transport), `Service` (domain rules), and `Repository` (persistence).",
      "Validate `Content-Type`, streaming payload size caps, and bounded pagination limits (`limit`/`offset`) server-side on every request.",
      "Construct allow-listed DTOs explicitly to eliminate mass-assignment vulnerabilities.",
      "Standardize every failure behind a contract-backed `ErrorResponse` carrying `code`, `message`, `request_id`, and optional `field_errors`.",
      "Never leak raw `error.stack` or database internals over HTTP; log diagnostics privately keyed by `request_id`.",
    ],
    glossary: [
      {
        term: "Layered Architecture (Controller / Service / Repository)",
        definition: {
          ar: "نمط معماري يفصل معالجة بروتوكول HTTP عن منطق الأعمال وعن استعلامات التخزين لضمان قابلية الاختبار والعزل.",
          en: "An architectural pattern separating HTTP transport handling, domain business logic, and data persistence into distinct layers.",
        },
      },
      {
        term: "DTO (Data Transfer Object)",
        definition: {
          ar: "كائن بيانات مُحدّد البنية ومُتحقق منه يُستخدم لتمرير الحقول المصرّح بها فقط بين طبقات التطبيق دون تسريب حقول داخلية.",
          en: "A strictly typed, validated data structure carrying only explicitly allowed fields across application boundaries.",
        },
      },
      {
        term: "ErrorResponse Contract",
        definition: {
          ar: "بنية JSON موحدة وموثّقة في OpenAPI للأخطاء تضم رمزًا ثابتًا (`code`) ورسالة آمنة (`message`) و`field_errors` ومعرّف تتبع (`request_id`).",
          en: "A consistent OpenAPI-documented JSON error envelope containing a stable `code`, safe `message`, optional `field_errors`, and `request_id`.",
        },
      },
      {
        term: "Mass Assignment",
        definition: {
          ar: "ثغرة تحدث عند نسخ حقول جسم الطلب مباشرةً إلى نموذج البيانات مما يسمح للمهاجم بتعديل خصائص حساسة مثل الصلاحيات.",
          en: "A vulnerability caused by binding untrusted request payload properties directly onto internal models or database writes.",
        },
      },
      {
        term: "Pagination Cap",
        definition: {
          ar: "حد أعلى صارم لعدد السجلات المسموح بإرجاعها في طلب واحد (مثل 50 سجلًا) لمنع استنزاف الذاكرة وقاعدة البيانات.",
          en: "A server-enforced upper bound on page size (e.g., max 50 items per request) preventing memory and database exhaustion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — Layered REST handler with strict validation & structured ErrorResponse
import { randomUUID } from "node:crypto";

interface ErrorResponse {
  readonly code: string;
  readonly message: string;
  readonly request_id: string;
  readonly field_errors?: Record<string, string[]>;
}

class AppError extends Error {
  constructor(
    readonly statusCode: number,
    readonly code: string,
    message: string,
    readonly fieldErrors?: Record<string, string[]>,
  ) {
    super(message);
  }
}

interface Course {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
}

class InMemoryCourseRepository {
  private readonly rows = new Map<string, Course>();

  async findBySlug(slug: string): Promise<Course | null> {
    return this.rows.get(slug) ?? null;
  }

  async insert(slug: string, title: string): Promise<Course> {
    const record: Course = { id: randomUUID(), slug, title };
    this.rows.set(slug, record);
    return record;
  }
}

class CourseService {
  constructor(private readonly repo: InMemoryCourseRepository) {}

  async create(slug: string, title: string): Promise<Course> {
    if (await this.repo.findBySlug(slug)) {
      throw new AppError(409, "CONFLICT", "Course slug already exists.");
    }
    return this.repo.insert(slug, title);
  }
}

function validateInput(contentType: string, payload: unknown): { slug: string; title: string } {
  if (contentType.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    throw new AppError(415, "UNSUPPORTED_MEDIA_TYPE", "Content-Type must be application/json.");
  }
  if (typeof payload !== "object" || payload === null) {
    throw new AppError(400, "VALIDATION_ERROR", "Body must be a JSON object.", {
      body: ["Expected JSON object."],
    });
  }
  const data = payload as Record<string, unknown>;
  const errors: Record<string, string[]> = {};
  const slug = typeof data.slug === "string" ? data.slug.trim() : "";
  const title = typeof data.title === "string" ? data.title.trim() : "";

  if (!/^[a-z0-9-]{3,50}$/.test(slug)) {
    errors.slug = ["Use 3-50 lowercase letters, digits, or hyphens."];
  }
  if (title.length < 4 || title.length > 100) {
    errors.title = ["Title must be 4-100 characters."];
  }
  if (Object.keys(errors).length > 0) {
    throw new AppError(400, "VALIDATION_ERROR", "Invalid request fields.", errors);
  }
  return { slug, title };
}

async function handleCreateCourse(
  service: CourseService,
  contentType: string,
  payload: unknown,
): Promise<{ status: number; body: Course | ErrorResponse }> {
  const requestId = randomUUID();
  try {
    const dto = validateInput(contentType, payload);
    const created = await service.create(dto.slug, dto.title);
    return { status: 201, body: created };
  } catch (err: unknown) {
    if (err instanceof AppError) {
      return {
        status: err.statusCode,
        body: {
          code: err.code,
          message: err.message,
          request_id: requestId,
          ...(err.fieldErrors ? { field_errors: err.fieldErrors } : {}),
        },
      };
    }
    return {
      status: 500,
      body: { code: "INTERNAL_ERROR", message: "Internal server error.", request_id: requestId },
    };
  }
}

const service = new CourseService(new InMemoryCourseRepository());
console.log("Valid:", await handleCreateCourse(service, "application/json", { slug: "node-apis", title: "REST APIs in Node 22" }));
console.log("Duplicate:", await handleCreateCourse(service, "application/json", { slug: "node-apis", title: "REST APIs in Node 22" }));
console.log("Invalid:", await handleCreateCourse(service, "application/json", { slug: "NO!", title: "Hi" }));
console.log("Wrong media:", await handleCreateCourse(service, "text/plain", "raw"));`,
    quiz: [
      {
        questionAr:
          "في البنية الطبقية (`Controller` / `Service` / `Repository`)، أي طبقة يجب أن تتحقق من ترويسة `Content-Type` ورمز حالة HTTP وتُرجع استجابة JSON؟",
        questionEn:
          "In a layered architecture (`Controller` / `Service` / `Repository`), which layer is responsible for checking `Content-Type`, status codes, and serializing JSON responses?",
        optionsAr: [
          "طبقة `Repository` لأنها الأقرب للبيانات",
          "طبقة `Controller` فقط لإبقاء `Service` و`Repository` معزولَين عن بروتوكول HTTP",
          "طبقة `Service` مباشرةً باستخدام `ServerResponse`",
          "قاعدة البيانات عبر دوال مخزنة",
        ],
        optionsEn: [
          "The `Repository` layer because it is closest to the data",
          "The `Controller` layer exclusively, keeping `Service` and `Repository` decoupled from HTTP transport",
          "The `Service` layer directly via `ServerResponse`",
          "The database through stored procedures",
        ],
        answer: 1,
        explanationAr:
          "تتولى طبقة `Controller` وحدها تفاصيل HTTP (الترويسات، رموز الحالة، التسلسل)، مما يبقي `Service` و`Repository` مستقلين وقابلين للاختبار دون شبكة.",
        explanationEn:
          "Only the `Controller` handles HTTP transport details (headers, status codes, serialization), keeping `Service` and `Repository` transport-agnostic and easily testable.",
      },
      {
        questionAr:
          "ما رمز حالة HTTP الأنسب عندما يرسل العميل جسمًا نصيًا بـ `Content-Type: text/plain` إلى نقطة نهاية تقبل `application/json` فقط؟",
        questionEn:
          "Which HTTP status code is most appropriate when a client sends `Content-Type: text/plain` to a mutating endpoint that accepts only `application/json`?",
        optionsAr: [
          "`415 Unsupported Media Type`",
          "`200 OK` مع حقل `error` داخلي",
          "`404 Not Found`",
          "`502 Bad Gateway`",
        ],
        optionsEn: [
          "`415 Unsupported Media Type`",
          "`200 OK` with an embedded `error` field",
          "`404 Not Found`",
          "`502 Bad Gateway`",
        ],
        answer: 0,
        explanationAr:
          "يُخصَّص رمز `415 Unsupported Media Type` لرفض الطلبات التي تحمل نوع وسائط (`Content-Type`) غير مدعوم من قِبل نقطة النهاية قبل محاولة تحليل الجسم.",
        explanationEn:
          "`415 Unsupported Media Type` specifically signals that the payload's `Content-Type` is rejected by the endpoint prior to parsing.",
      },
      {
        questionAr:
          "ما السلوك الصحيح عندما يحدث استثناء غير متوقع من سائق قاعدة البيانات أثناء معالجة طلب REST؟",
        questionEn:
          "What is the correct behavior when an unexpected database driver exception occurs while handling a REST request?",
        optionsAr: [
          "إرجاع `err.stack` واسم القيد في PostgreSQL لتسريع إصلاح الخطأ من الواجهة",
          "تسجيل التفاصيل التشخيصية داخليًا مع `request_id` وإرجاع استجابة `500 INTERNAL_ERROR` منظّمة ومُنقّاة للعميل",
          "إعادة المحاولة في حلقة لانهائية حتى ينجح الطلب",
          "إرجاع رمز `204 No Content` لإخفاء الفشل",
        ],
        optionsEn: [
          "Return `err.stack` and the PostgreSQL constraint name so the frontend can debug faster",
          "Log full diagnostics privately with a `request_id` and return a sanitized `500 INTERNAL_ERROR` envelope to the client",
          "Retry in an infinite loop until the request succeeds",
          "Return `204 No Content` to hide the failure",
        ],
        answer: 1,
        explanationAr:
          "تسريب تتبع المكدس أو تفاصيل قاعدة البيانات يمنح المهاجمين معلومات حساسة عن البنية الداخلية؛ يجب حجبها تمامًا في الاستجابة والاحتفاظ بها في السجلات الخاصة مربوطةً بـ `request_id`.",
        explanationEn:
          "Leaking stack traces or DB internals exposes schema and runtime details to attackers; keep full diagnostics in private server logs keyed by `request_id` and return a sanitized `500 INTERNAL_ERROR`.",
      },
      {
        questionAr:
          "لماذا يُعد فرض سقف أعلى لمعامل الترقيم `limit` (مثل حد أقصى `50`) على الخادم ضرورة هندسية وأمنية؟",
        questionEn:
          "Why is enforcing a strict server-side upper bound on pagination `limit` (such as max `50`) both an engineering and security necessity?",
        optionsAr: [
          "لأن JSON لا يستطيع تمثيل أكثر من 50 عنصرًا في المصفوفة",
          "لأن المتصفحات ترفض استجابات HTTP التي تزيد عن 50 سطرًا",
          "لمنع العميل من طلب ملايين الصفوف دفعةً واحدة مما يستنزف الذاكرة وقاعدة البيانات ويسبب حجب خدمة (DoS)",
          "لأن PostgreSQL لا يدعم عبارة `LIMIT` بقيم أكبر من 50",
        ],
        optionsEn: [
          "Because JSON arrays cannot hold more than 50 elements",
          "Because browsers drop HTTP responses longer than 50 lines",
          "To prevent clients from requesting millions of rows at once, which exhausts memory and DB resources (DoS)",
          "Because PostgreSQL syntax rejects `LIMIT` values above 50",
        ],
        answer: 2,
        explanationAr:
          "دون سقف أعلى على الخادم، يكفي طلب واحد مثل `?limit=5000000` لإشباع ذاكرة Node.js وإرهاق قاعدة البيانات وتجميد الخدمة لبقية المستخدمين.",
        explanationEn:
          "Without a server-side cap, a single request like `?limit=5000000` can exhaust Node.js heap memory, saturate database I/O, and cause Denial of Service.",
      },
    ],
  },
  {
    slug: "nodejs-postgresql-pools-transactions",
    titleAr: "قواعد البيانات PostgreSQL وتجمع الاتصالات والمعاملات",
    titleEn: "PostgreSQL, connection pools, and ACID transactions",
    summaryAr:
      "هندسة طبقة البيانات مع PostgreSQL في Node.js 22 LTS: ضبط أحجام ومُهَل تجمّع الاتصالات (Connection Pools) وإغلاقه اللطيف، وكتابة الاستعلامات المُعامَلة (`$1, $2`) لمنع حقن SQL نهائيًا، وإدارة معاملات ACID (`BEGIN`/`COMMIT`/`ROLLBACK`) مع ضمان تحرير الاتصال عبر `client.release()` داخل `finally`، وتنظيم ترحيلات المخطط (Migrations) وحفظ بيانات الاتصال حصريًا في متغيرات البيئة.",
    summaryEn:
      "Engineering a resilient PostgreSQL persistence layer in Node.js 22 LTS: tuning connection pool sizes, timeouts, and graceful shutdown; writing parameterized `$1, $2` queries to eliminate SQL injection; executing ACID transactions (`BEGIN`/`COMMIT`/`ROLLBACK`) with guaranteed `client.release()` inside `finally`; managing forward-only schema migrations; and storing database credentials exclusively in environment variables.",
    duration: "115 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/net.html",
    prerequisitesAr: [
      "معرفة أساسيات لغة SQL (`SELECT`، `INSERT`، `UPDATE`، الفهارس، والمفاتيح الخارجية).",
      "فهم البرمجة غير المتزامنة بـ `async/await` وفصل طبقة `Repository` عن `Service`.",
    ],
    prerequisitesEn: [
      "Foundational SQL knowledge (`SELECT`, `INSERT`, `UPDATE`, indexes, and foreign keys).",
      "Solid understanding of `async/await` error handling and `Service`/`Repository` separation.",
    ],
    objectivesAr: [
      "تفسير سبب استخدام تجمّع الاتصالات (Connection Pool) وضبط `max` و`connectionTimeoutMillis` و`idleTimeoutMillis` و`statement_timeout`.",
      "القضاء على ثغرات حقن SQL (SQL Injection) باستخدام الاستعلامات المُعامَلة (`$1, $2`) وقوائم السماح البيضاء للمُعرِّفات الديناميكية.",
      "تنفيذ معاملات ACID (`BEGIN` / `COMMIT` / `ROLLBACK`) على اتصال واحد مخصص مع ضمان استدعاء `client.release()` داخل `finally`.",
      "تطبيق ترحيلات المخطط الأمامية المُرقّمة (Forward-Only Migrations) بتغييرات آمنة لا توقف الإنتاج.",
      "حفظ بيانات اعتماد PostgreSQL ومفاتيح TLS حصريًا في متغيرات البيئة دون تضمينها في الشيفرة أو Git أو السجلات.",
    ],
    objectivesEn: [
      "Explain why connection pools are essential for PostgreSQL and tune `max`, `connectionTimeoutMillis`, `idleTimeoutMillis`, and `statement_timeout`.",
      "Eliminate SQL injection using parameterized `$1, $2` queries and strict allow-lists for dynamic identifiers such as `ORDER BY`.",
      "Execute ACID transactions (`BEGIN`/`COMMIT`/`ROLLBACK`) on a single checked-out `PoolClient` with guaranteed `client.release()` in `finally`.",
      "Design repeatable, versioned forward-only schema migrations safe for zero-downtime deployments.",
      "Keep PostgreSQL credentials strictly in environment variables and TLS configuration—never in source code, Git, or logs.",
    ],
    explanationAr: [
      "تعتمد **PostgreSQL** على نموذج العملية المنفصلة لكل اتصال (Process-per-Connection) حيث يُخصِّص الخادم عملية نظام تشغيل وذاكرة عمل خاصة لكل اتصال TCP مفتوح. لذلك فإن فتح اتصال جديد وإغلاقه مع كل طلب HTTP يُهدر عشرات الملّي ثوانٍ في مصافحة TCP وTLS والمصادقة ويستنزف حد `max_connections` سريعًا. لحل ذلك، تُنشئ تطبيقات Node.js **تجمّع اتصالات (`Connection Pool`)** واحدًا مشتركًا طوال عمر العملية؛ يحتفظ التجمّع بعدد مضبوط من الاتصالات الجاهزة ويعيرها مؤقتًا للطلبات المتزامنة ثم يستعيدها لإعادة الاستخدام.",
      "أخطر ثغرة في طبقة قواعد البيانات هي **حقن SQL (SQL Injection)** التي تنشأ عند دمج مدخلات المستخدم نصيًا داخل عبارة SQL (مثل قوالب النصوص ``SELECT ... WHERE email = '${email}'``). الحل الجذري هو الاعتماد الحصري على **الاستعلامات المُعامَلة (Parameterized Queries)** بصيغة PostgreSQL الموضعية (`$1, $2, ...`)؛ إذ يرسل البروتوكول الموسّع في PostgreSQL نص القالب البرمجي منفصلًا عن قيم المعاملات، فتُعامل مدخلات المستخدم دائمًا كبيانات خام يستحيل تحويلها إلى شيفرة SQL تنفيذية.",
      "عندما تتطلب عملية أعمال واحدة تنفيذ عدة كتابات يجب أن تنجح كلها معًا أو تُلغى كلها معًا — مثل تسجيل طالب في مقعد محدود وخصم الرصيد أو تسجيل فاتورة — نستخدم **معاملة ACID** عبر `BEGIN` ثم العمليات ثم `COMMIT` عند النجاح أو `ROLLBACK` عند أي خطأ. وهنا قاعدة معمارية حاسمة في Node.js: يجب سحب **عميل واحد مخصص** عبر `const client = await pool.connect()` لتنفيذ كل عبارات المعاملة على الاتصال نفسه، ثم **إرجاعه حتميًا عبر `client.release()` داخل كتلة `finally`** حتى لا يتسرب الاتصال ويشلّ التجمّع بأكمله.",
      "أخيرًا، لا تُدار بنية الجداول في الأنظمة الاحترافية بتعديلات يدوية عشوائية؛ بل عبر **ترحيلات مخطط مُرقّمة (Versioned Schema Migrations)** محفوظة في مستودع الشيفرة وتُطبَّق بترتيب حتمي وتُسجَّل في جدول تتبّع مثل `schema_migrations`. وبالتوازي، تبقى سلسلة الاتصال `DATABASE_URL` وكلمات مرور القاعدة حصريًا في متغيرات البيئة (مع `.env.example` فقط في Git)، وتُحجب تمامًا من السجلات ورسائل الخطأ.",
    ],
    explanationEn: [
      "**PostgreSQL** uses a process-per-connection architecture: every open TCP connection spawns a dedicated backend OS process consuming several megabytes of RAM. Opening and tearing down a fresh connection per HTTP request wastes milliseconds on TCP/TLS handshakes and rapidly exhausts `max_connections`. Production Node.js services therefore initialize a single shared **connection pool** at startup, maintaining a bounded set of warm connections borrowed briefly per query and returned for reuse.",
      "The single most dangerous persistence flaw is **SQL Injection**, introduced whenever untrusted input is concatenated or interpolated into SQL strings. The structural defense is universal use of PostgreSQL **parameterized queries (`$1, $2, ...`)**: under PostgreSQL's extended query protocol (`Parse`/`Bind`/`Execute`), SQL syntax and bound parameter values travel in separate protocol messages, making it impossible for user data to alter query structure.",
      "Whenever a business workflow requires multiple writes to succeed or fail atomically—such as enrolling a student while decrementing remaining seats or transferring funds—wrap the steps in an **ACID transaction** (`BEGIN`, work statements, `COMMIT`, and `ROLLBACK` on failure). A critical Node.js rule governs pooled transactions: you MUST check out one dedicated `PoolClient` via `await pool.connect()` so every statement runs on the same backend session, and you MUST call **`client.release()` inside a `finally` block** so exceptions never leak connections and deadlock the pool.",
      "Schema evolution must never rely on ad-hoc manual `ALTER TABLE` commands in production. Teams track **versioned, forward-only SQL migrations** in version control and record applied versions in a `schema_migrations` table. Simultaneously, database credentials (`DATABASE_URL`) live strictly in environment variables (only `.env.example` belongs in Git), enforced over verified TLS connections, and are never printed in logs.",
    ],
    sections: [
      {
        title: {
          ar: "ضبط تجمّع الاتصالات (`Pool`) والمُهَل والإغلاق اللطيف",
          en: "Connection pool sizing, timeouts, and graceful shutdown",
        },
        paragraphs: {
          ar: [
            "من الأخطاء الشائعة رفع قيمة `max` في تجمّع الاتصالات إلى أرقام ضخمة (مثل 200 لكل نسخة Node.js) ظنًا أنها تزيد السرعة. في الواقع، إذا شغّلت 4 نسخ من الخدمة بـ `max: 50` فستحتاج 200 اتصال متزامن، مما يسبب تزاحمًا حادًا على أنوية المعالج وأقفال PostgreSQL. القاعدة العملية هي إبقاء `max` معتدلًا لكل عملية (مثلًا `10` إلى `20` بحسب عدد الأنوية وعدد النسخ، أو استخدام مُجمّع خارجي مثل PgBouncer عند التوسع الكبير).",
            "كما يجب دائمًا ضبط ثلاث مُهَل دفاعية: `connectionTimeoutMillis` حتى لا ينتظر الطلب إلى الأبد إذا امتلأ التجمّع، و`idleTimeoutMillis` لإغلاق الاتصالات الخاملة، و`statement_timeout` على مستوى PostgreSQL لإيقاف أي استعلام شارد يحجز الموارد. ولا تنسَ تسجيل مستمع الحدث `pool.on(\"error\", ...)` لأن خطأ اتصال خامل دون مستمع يُسقط عملية Node.js بالكامل.",
          ],
          en: [
            "Setting `pool.max` to an arbitrarily huge number (like 200 per Node.js instance) counterintuitively degrades throughput: four service replicas with `max: 50` open 200 backend processes, causing severe CPU context switching and lock contention inside PostgreSQL. Keep per-instance `max` modest (typically `10–20` sized to total replicas and DB CPU cores, or place PgBouncer in front at high replica counts).",
            "Always configure three defensive timeouts: `connectionTimeoutMillis` to fail fast when the pool is saturated, `idleTimeoutMillis` to reclaim idle sockets, and PostgreSQL's `statement_timeout` to abort runaway queries. Attach a `pool.on(\"error\", ...)` listener as well—an unhandled error event on an idle pooled socket crashes the Node.js process.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Strict environment-driven PostgreSQL Pool configuration (using pg-compatible types)
export interface PoolConfig {
  readonly connectionString: string;
  readonly max: number;
  readonly idleTimeoutMillis: number;
  readonly connectionTimeoutMillis: number;
  readonly statement_timeout: number;
  readonly ssl?: { readonly rejectUnauthorized: boolean };
}

export function buildPgPoolConfig(env: NodeJS.ProcessEnv = process.env): PoolConfig {
  const connectionString = env.DATABASE_URL;
  if (!connectionString || !connectionString.startsWith("postgres")) {
    // Fail fast at startup without ever logging the secret value
    throw new Error("Missing or invalid DATABASE_URL environment variable.");
  }

  const parsedMax = Number(env.DB_POOL_MAX ?? "12");
  if (!Number.isInteger(parsedMax) || parsedMax < 2 || parsedMax > 50) {
    throw new RangeError("DB_POOL_MAX must be an integer between 2 and 50.");
  }

  const isProd = env.NODE_ENV === "production";

  return {
    connectionString,
    max: parsedMax,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 5_000,
    statement_timeout: 10_000,
    ...(isProd ? { ssl: { rejectUnauthorized: true } } : {}),
  };
}

export interface ManagedPool {
  on(event: "error", listener: (err: Error) => void): void;
  end(): Promise<void>;
}

export function registerPoolLifecycle(pool: ManagedPool): void {
  pool.on("error", (err) => {
    // Never crash the process on an idle backend disconnect; log safely
    console.error(JSON.stringify({ level: "error", event: "pg_idle_client_error", message: err.message }));
  });

  const shutdown = async (signal: string) => {
    console.info(JSON.stringify({ level: "info", event: "pg_pool_closing", signal }));
    await pool.end();
  };

  process.once("SIGTERM", () => void shutdown("SIGTERM"));
  process.once("SIGINT", () => void shutdown("SIGINT"));
}`,
          explanation: {
            ar: "تقرأ الدالة `buildPgPoolConfig` سلسلة الاتصال حصريًا من `process.env.DATABASE_URL` وتتحقق من حدود `DB_POOL_MAX` وتفرض TLS مُتحققًا منه في الإنتاج (`rejectUnauthorized: true`)، بينما يضمن `registerPoolLifecycle` التقاط أخطاء الاتصالات الخاملة وإغلاق التجمّع بلطف عند إشارة `SIGTERM`.",
            en: "`buildPgPoolConfig` loads credentials strictly from `process.env.DATABASE_URL`, validates `DB_POOL_MAX`, and enforces verified TLS in production, while `registerPoolLifecycle` handles idle socket errors and drains the pool cleanly on `SIGTERM`/`SIGINT`.",
          },
          expectedOutput:
            "Startup validates DATABASE_URL and pool bounds; production enables strict TLS; SIGTERM drains active connections cleanly.",
        },
        table: {
          title: {
            ar: "أهم إعدادات تجمّع اتصالات PostgreSQL في الإنتاج",
            en: "Key PostgreSQL connection pool parameters for production",
          },
          headers: {
            ar: ["الإعداد", "قيمة ابتدائية موصى بها", "الخطر عند إهماله"],
            en: ["Setting", "Recommended baseline", "Failure mode if omitted"],
          },
          rows: [
            {
              cellsAr: ["`max`", "`10`–`20` لكل نسخة تطبيق", "استنزاف `max_connections` في القاعدة أو اختناق الطلبات"],
              cellsEn: ["`max`", "`10`–`20` per app replica", "Exhausting PostgreSQL `max_connections` or starving concurrency"],
            },
            {
              cellsAr: ["`connectionTimeoutMillis`", "`5000` ملّي ثانية", "تراكم الطلبات المعلّقة بلا نهاية عند امتلاء التجمّع"],
              cellsEn: ["`connectionTimeoutMillis`", "`5000` ms", "Requests hang indefinitely when all connections are busy"],
            },
            {
              cellsAr: ["`idleTimeoutMillis`", "`30000` ملّي ثانية", "بقاء اتصالات مهجورة تستهلك ذاكرة خادم PostgreSQL"],
              cellsEn: ["`idleTimeoutMillis`", "`30000` ms", "Idle backend processes linger and consume DB RAM"],
            },
            {
              cellsAr: ["`statement_timeout`", "`10000` ملّي ثانية", "استعلام بطيء واحد يحجز اتصالًا وأقفالًا لدقائق طويلة"],
              cellsEn: ["`statement_timeout`", "`10000` ms", "A single runaway query holds a connection and locks for minutes"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الاستعلامات المُعامَلة (`$1, $2`) ومنع حقن SQL نهائيًا",
          en: "Parameterized queries (`$1, $2`) and structural SQL injection defense",
        },
        paragraphs: {
          ar: [
            "في سائق PostgreSQL (مثل `pg`)، تُكتب جميع القيم المتغيرة باستخدام المعاملات الموضعية `$1`, `$2`, `$3` وتُمرّر القيم في مصفوفة منفصلة. حتى لو أرسل المهاجم نصًا مثل `' OR '1'='1'; DROP TABLE users; --`، فلن يُفسَّر أبدًا كأمر SQL بل سيُقارن حرفيًا كقيمة نصية عادية ضد العمود المطلوب.",
            "ومع ذلك، يوجد استثناء يجب الانتباه إليه: **لا يمكن تمرير أسماء الأعمدة أو الجداول أو اتجاه الفرز (`ASC`/`DESC`) عبر `$1`** في SQL. لذلك عندما يختار المستخدم حقل الفرز في واجهة الـ API، يجب ترجمته عبر خريطة قائمة بيضاء ثابتة (`Record<SortKey, string>`) تحوي النصوص الثابتة المعتمدة فقط، ورفض أي قيمة أخرى قبل بناء الاستعلام.",
          ],
          en: [
            "With PostgreSQL drivers such as `pg`, every dynamic data value uses positional placeholders (`$1`, `$2`, `$3`) passed in a separate values array. Even if an attacker submits `' OR '1'='1'; DROP TABLE users; --`, PostgreSQL binds it strictly as a literal string value—never parsing it as SQL syntax.",
            "One crucial nuance applies to dynamic identifiers: **SQL placeholders (`$1`) cannot represent column names, table names, or `ASC`/`DESC` keywords**. Whenever a query supports user-selected sorting, map the validated input through a static allow-list dictionary containing hardcoded SQL fragments and reject everything else.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `export interface QueryResult<T> {
  readonly rows: readonly T[];
  readonly rowCount: number;
}

export interface QueryExecutor {
  query<T = Record<string, unknown>>(text: string, params?: readonly unknown[]): Promise<QueryResult<T>>;
}

export interface StudentRow {
  readonly id: string;
  readonly email: string;
  readonly full_name: string;
  readonly created_at: string;
}

// Static allow-list for dynamic ORDER BY (identifiers cannot use $1 placeholders)
const SORT_SQL_MAP = {
  created_at_desc: "created_at DESC, id DESC",
  created_at_asc: "created_at ASC, id ASC",
  name_asc: "full_name ASC, id ASC",
} as const;

export type StudentSortKey = keyof typeof SORT_SQL_MAP;

export class StudentRepository {
  constructor(private readonly db: QueryExecutor) {}

  async findByEmail(email: string): Promise<StudentRow | null> {
    // NEVER do: \`SELECT * FROM students WHERE email = '\${email}'\` (SQL Injection!)
    const sql = \`
      SELECT id, email, full_name, created_at
      FROM students
      WHERE email = $1
      LIMIT 1
    \`;
    const result = await this.db.query<StudentRow>(sql, [email.trim().toLowerCase()]);
    return result.rows[0] ?? null;
  }

  async searchByTrack(
    trackId: string,
    sortKey: StudentSortKey,
    limit: number,
    offset: number,
  ): Promise<readonly StudentRow[]> {
    const orderClause = SORT_SQL_MAP[sortKey];
    if (!orderClause) {
      throw new Error("Unsupported sort key.");
    }

    const sql = \`
      SELECT id, email, full_name, created_at
      FROM students
      WHERE track_id = $1 AND archived_at IS NULL
      ORDER BY \${orderClause}
      LIMIT $2 OFFSET $3
    \`;
    const result = await this.db.query<StudentRow>(sql, [trackId, limit, offset]);
    return result.rows;
  }
}`,
          explanation: {
            ar: "يستخدم `StudentRepository` معاملات `$1` و`$2` و`$3` لجميع قيم البيانات، ويقيّد عبارة `ORDER BY` بقائمة بيضاء ثابتة (`SORT_SQL_MAP`) بحيث يستحيل وصول أي نص من المستخدم مباشرةً إلى هيكل عبارة SQL.",
            en: "`StudentRepository` binds all values through `$1`, `$2`, and `$3` while restricting dynamic `ORDER BY` clauses to hardcoded entries in `SORT_SQL_MAP`, ensuring user input never enters SQL grammar.",
          },
          expectedOutput:
            "Parameterized queries bind all user data safely; dynamic ORDER BY only selects hardcoded allow-listed clauses.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "الدفاع ضد حقن SQL ومبدأ أقل صلاحية لقاعدة البيانات",
            en: "SQL injection defense and least-privilege database roles",
          },
          body: {
            ar: "اجعل الاستعلامات المُعامَلة (`$1, $2`) قاعدةً صارمة بلا استثناء في جميع المستودعات، ولا تستخدم دمج النصوص مع مدخلات المستخدم أبدًا. أضف طبقة دفاع ثانية عبر تشغيل التطبيق بحساب PostgreSQL محدود الصلاحيات يملك `SELECT`/`INSERT`/`UPDATE`/`DELETE` على الجداول التشغيلية فقط (دون صلاحية `SUPERUSER` أو `DROP TABLE` أو تعديل المخطط، والتي تُحصر في مستخدم الترحيلات المنفصل).",
            en: "Enforce parameterized `$1, $2` queries across every repository with zero exceptions and allow-list any dynamic column/sort fragment. Layer defense-in-depth by running the app under a least-privilege PostgreSQL role granted only runtime DML (`SELECT`/`INSERT`/`UPDATE`/`DELETE`), reserving DDL privileges exclusively for the separate migration role.",
          },
        },
      },
      {
        title: {
          ar: "معاملات ACID (`BEGIN` / `COMMIT` / `ROLLBACK`) وضمان `client.release()`",
          en: "ACID transactions (`BEGIN` / `COMMIT` / `ROLLBACK`) with guaranteed `client.release()`",
        },
        paragraphs: {
          ar: [
            "تضمن معاملات **ACID** (الذرية Atomicity، والاتساق Consistency، والعزل Isolation، والديمومة Durability) عدم ترك قاعدة البيانات في حالة نصف مكتملة. فمثلًا عند تسجيل طالب في دفعة تدريبية ذات مقاعد محدودة، يجب قفل صف الدفعة بـ `SELECT ... FOR UPDATE` للتحقق من توفر مقعد دون سباق تزامن (Race Condition)، ثم إنقاص المقاعد المتاحة، ثم إدراج سجل التسجيل — كلها داخل معاملة واحدة.",
            "احذر من خطأ قاتل شائع في Node.js: استدعاء `await pool.query(\"BEGIN\")` متبوعًا بـ `await pool.query(\"UPDATE ...\")` لا يعمل! لأن `pool.query()` قد يختار اتصالًا مختلفًا لكل استدعاء. الطريقة الوحيدة الصحيحة هي حجز عميل واحد بـ `const client = await pool.connect()`، وتشغيل كل الاستعلامات عبر `client.query(...)`، وتغليف الكتلة بـ `try / catch / finally` لضمان تنفيذ `ROLLBACK` عند أي خطأ وتنفيذ **`client.release()` دائمًا في `finally`**.",
          ],
          en: [
            "**ACID** transactions (Atomicity, Consistency, Isolation, Durability) guarantee the database never observes half-applied writes. When enrolling a student into a limited-capacity cohort, lock the cohort row with `SELECT ... FOR UPDATE` to prevent concurrent overbooking race conditions, decrement available seats, and insert the enrollment row inside one atomic unit.",
            "Avoid a classic Node.js pool bug: calling `await pool.query(\"BEGIN\")` followed by `await pool.query(\"UPDATE ...\")` is broken because `pool.query()` dispatches each statement to an arbitrary pooled connection. Always check out a dedicated client via `const client = await pool.connect()`, run every statement on `client.query(...)`, issue `ROLLBACK` in `catch`, and **unconditionally call `client.release()` in `finally`**.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `export interface PoolClientLike extends QueryExecutor {
  release(destroy?: boolean): void;
}

export interface PoolLike extends QueryExecutor {
  connect(): Promise<PoolClientLike>;
}

export async function withTransaction<T>(
  pool: PoolLike,
  work: (client: PoolClientLike) => Promise<T>,
): Promise<T> {
  const client = await pool.connect();
  let shouldDestroy = false;

  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (err: unknown) {
    try {
      await client.query("ROLLBACK");
    } catch {
      // If ROLLBACK itself fails, socket state is unknown -> destroy instead of reusing
      shouldDestroy = true;
    }
    throw err;
  } finally {
    // Guaranteed cleanup on every success or error path so the pool never leaks
    client.release(shouldDestroy);
  }
}

export async function enrollStudentInCohort(
  pool: PoolLike,
  cohortId: string,
  studentId: string,
): Promise<{ enrollmentId: string }> {
  return withTransaction(pool, async (client) => {
    // Row-level lock prevents two concurrent requests from taking the last seat
    const cohort = await client.query<{ seats_left: number }>(
      "SELECT seats_left FROM cohorts WHERE id = $1 FOR UPDATE",
      [cohortId],
    );
    const row = cohort.rows[0];
    if (!row || row.seats_left <= 0) {
      throw new Error("NO_SEATS_AVAILABLE");
    }

    await client.query(
      "UPDATE cohorts SET seats_left = seats_left - 1 WHERE id = $1",
      [cohortId],
    );

    const inserted = await client.query<{ id: string }>(
      "INSERT INTO enrollments (cohort_id, student_id) VALUES ($1, $2) RETURNING id",
      [cohortId, studentId],
    );

    const enrollment = inserted.rows[0];
    if (!enrollment) {
      throw new Error("ENROLLMENT_INSERT_FAILED");
    }
    return { enrollmentId: enrollment.id };
  });
}`,
          explanation: {
            ar: "يوفّر المساعد `withTransaction` نمطًا آمنًا وقابلًا لإعادة الاستخدام: يحجز اتصالًا واحدًا، وينفّذ `BEGIN` و`COMMIT` و`ROLLBACK`، بل ويمرّر `destroy = true` إلى `client.release(true)` إذا فشل `ROLLBACK` نفسه حتى لا يعود اتصال بحالة غير معروفة إلى التجمّع.",
            en: "`withTransaction` encapsulates safe checkout, `BEGIN`, `COMMIT`, and `ROLLBACK`, passing `destroy = true` to `client.release(true)` if `ROLLBACK` itself fails so a tainted socket is discarded rather than returned to the pool.",
          },
          expectedOutput:
            "On success: BEGIN -> FOR UPDATE -> UPDATE -> INSERT -> COMMIT -> client.release(false). On error: ROLLBACK -> client.release().",
        },
      },
      {
        title: {
          ar: "ترحيلات المخطط (Schema Migrations) وأمن بيانات الاتصال",
          en: "Schema migrations and strict database credential hygiene",
        },
        paragraphs: {
          ar: [
            "تتطوّر مخططات قواعد البيانات باستمرار عبر عمر التطبيق. ولضمان تطابق بيئات التطوير والاختبار والإنتاج، تُكتب التعديلات في ملفات SQL مرقّمة ومتتالية (`0001_init.sql`, `0002_add_enrollments.sql`) وتُنفّذ كل ترحيلة مرة واحدة فقط بعد التحقق من جدول `schema_migrations`. ومن مزايا PostgreSQL الكبرى أنها تدعم **DDL المعاملاتي (Transactional DDL)**، ما يعني أن فشل سطر في منتصف ملف الترحيل يتراجع تلقائيًا عن كامل تغييرات المخطط في ذلك الملف.",
            "على صعيد التغييرات دون توقف (Zero-Downtime)، تجنّب حذف عمود أو إعادة تسميته مباشرةً بينما لا تزال النسخة القديمة من التطبيق تقرأ منه؛ اتبع نمط **التوسيع ثم التقليص (Expand-and-Contract)**: أضف العمود الجديد أولًا، ثم انشر التطبيق ليكتب في كليهما، ثم انقل البيانات، وأخيرًا احذف العمود القديم في إصدار لاحق. ولا تحفظ أبدًا `DATABASE_URL` في ملفات الشيفرة أو صور Docker؛ احقنها فقط وقت التشغيل عبر متغيرات البيئة.",
          ],
          en: [
            "Database schemas evolve continuously alongside application code. To keep development, staging, and production identical, author numbered SQL migration files (`0001_init.sql`, `0002_add_enrollments.sql`) and record applied filenames and SHA-256 checksums in a `schema_migrations` table. PostgreSQL notably supports **transactional DDL**, so an error mid-migration rolls back partial table or index changes cleanly.",
            "For zero-downtime deployments, never drop or rename a live column in a single step while older app instances still query it. Follow **expand-and-contract**: add the new column, deploy dual-write code, backfill data, switch reads, and drop the old column in a later release. Keep `DATABASE_URL` strictly in runtime environment variables or a secret manager—never baked into Git commits or Docker images.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { createHash } from "node:crypto";
import { withTransaction, type PoolLike } from "./tx.js";

export interface MigrationFile {
  readonly id: string;
  readonly sql: string;
}

export async function runForwardMigrations(
  pool: PoolLike,
  migrations: readonly MigrationFile[],
): Promise<readonly string[]> {
  await pool.query(\`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id TEXT PRIMARY KEY,
      checksum TEXT NOT NULL,
      applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  \`);

  const existing = await pool.query<{ id: string; checksum: string }>(
    "SELECT id, checksum FROM schema_migrations ORDER BY id ASC",
  );
  const appliedMap = new Map(existing.rows.map((r) => [r.id, r.checksum]));
  const newlyApplied: string[] = [];

  for (const migration of migrations) {
    const checksum = createHash("sha256").update(migration.sql).digest("hex");
    const recorded = appliedMap.get(migration.id);

    if (recorded) {
      if (recorded !== checksum) {
        throw new Error(\`Migration checksum mismatch for \${migration.id}: never edit applied migrations.\`);
      }
      continue;
    }

    await withTransaction(pool, async (client) => {
      await client.query(migration.sql);
      await client.query(
        "INSERT INTO schema_migrations (id, checksum) VALUES ($1, $2)",
        [migration.id, checksum],
      );
    });
    newlyApplied.push(migration.id);
  }

  return newlyApplied;
}`,
          explanation: {
            ar: "يتحقق مشغّل الترحيلات من جدول `schema_migrations` وبصمة SHA-256 لكل ملف لضمان عدم تعديل أي ترحيل مطبّق سابقًا، ويُنفّذ كل ترحيل جديد داخل معاملة ACID مستقلة عبر `withTransaction`.",
            en: "The runner creates `schema_migrations`, verifies SHA-256 checksums so historical migrations cannot drift silently, and applies each pending migration inside its own ACID transaction.",
          },
          expectedOutput:
            "Applies pending migrations once in order; throws immediately if an already-applied migration was mutated.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "أنشئ الفهارس على الجداول الضخمة باستخدام `CREATE INDEX CONCURRENTLY`",
            en: "Build indexes on large live tables with `CREATE INDEX CONCURRENTLY`",
          },
          body: {
            ar: "إنشاء فهرس عادي (`CREATE INDEX`) يفرض قفلًا يمنع الكتابات (`INSERT`/`UPDATE`/`DELETE`) طوال فترة بناء الفهرس. على الجداول الكبيرة في الإنتاج استخدم `CREATE INDEX CONCURRENTLY` (خارج كتلة معاملة `BEGIN`/`COMMIT`) حتى يستمر التطبيق في استقبال الكتابات دون توقف.",
            en: "Standard `CREATE INDEX` acquires a lock blocking concurrent writes (`INSERT`/`UPDATE`/`DELETE`) until finished. On large production tables, use `CREATE INDEX CONCURRENTLY` (executed outside a `BEGIN`/`COMMIT` block) to avoid write downtime.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تنفيذ `BEGIN` و`COMMIT` عبر `pool.query()` بدل اتصال محجوز بـ `pool.connect()`",
          en: "Running `BEGIN` and `COMMIT` via `pool.query()` instead of a dedicated `pool.connect()` client",
        },
        body: {
          ar: "كل استدعاء لـ `pool.query()` قد يُرسل إلى اتصال مختلف داخل التجمّع، فتُنفّذ `BEGIN` على الاتصال #1 و`UPDATE` على الاتصال #2 (خارج المعاملة!) و`COMMIT` على الاتصال #3. احجز دائمًا عميلًا واحدًا بـ `await pool.connect()` لكل معاملة متعددة العبارات.",
          en: "Each `pool.query()` call may dispatch to a different socket in the pool—running `BEGIN` on connection #1, `UPDATE` on connection #2 (outside the transaction!), and `COMMIT` on connection #3. Always check out one `PoolClient` via `pool.connect()` for multi-statement transactions.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "نسيان `client.release()` عند حدوث خطأ أو تسريب `DATABASE_URL` في السجلات",
          en: "Leaking pooled clients on exceptions or logging `DATABASE_URL` on startup failures",
        },
        body: {
          ar: "عدم استدعاء `client.release()` داخل `finally` يؤدي بعد بضعة أخطاء إلى استنفاد جميع اتصالات التجمّع وتعليق الخادم بالكامل. وبالمثل، طباعة `DATABASE_URL` في رسائل الخطأ عند فشل الاتصال تُسرّب اسم المستخدم وكلمة مرور قاعدة البيانات مباشرةً إلى منصات السجلات.",
          en: "Omitting `client.release()` in `finally` quickly leaks every connection in `pool.max`, stalling all future requests. Likewise, logging `DATABASE_URL` when connection setup fails leaks the database username and password directly into log aggregators.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ مساعد معاملات يدعم مستوى العزل ويضمن تحرير الاتصال",
          en: "Exercise 1: Implementing a transaction helper with isolation levels and guaranteed release",
        },
        prompt: {
          ar: "اكتب دالة `runInTransaction<T>(pool, isolation, fn)` تقبل مستوى عزل محددًا من قائمة بيضاء (`READ COMMITTED` أو `REPEATABLE READ` أو `SERIALIZABLE`)، وتبدأ المعاملة بـ `BEGIN ISOLATION LEVEL ...`، وتنفّذ `COMMIT` عند النجاح و`ROLLBACK` عند الخطأ، وتضمن استدعاء `client.release()` دائمًا داخل `finally`، مع اختبار حالتي النجاح والتراجع باستخدام `node:assert/strict`.",
          en: "Write `runInTransaction<T>(pool, isolation, fn)` accepting an allow-listed isolation level (`READ COMMITTED`, `REPEATABLE READ`, or `SERIALIZABLE`), executing `BEGIN ISOLATION LEVEL ...`, committing on success, rolling back on error, and guaranteeing `client.release()` in `finally`. Test both commit and rollback paths with `node:assert/strict`.",
        },
        requirements: {
          ar: [
            "استخدم قائمة بيضاء ثابتة لمستويات العزل (لا تدمج نصًا غير متحقق منه في عبارة `BEGIN`).",
            "أثبت بالاختبار أن `client.release()` يُستدعى في كلٍ من مسار النجاح ومسار الاستثناء.",
            "أعد رمي الخطأ الأصلي بعد تنفيذ `ROLLBACK` دون ابتلاعه.",
          ],
          en: [
            "Restrict isolation levels via a hardcoded allow-list map.",
            "Prove via assertions that `client.release()` runs on both commit and rollback paths.",
            "Rethrow the original error after `ROLLBACK` instead of swallowing it.",
          ],
        },
        hint: {
          ar: "أنشئ كائن `FakePool` بسيطًا في الاختبار يسجل العبارات المنفّذة في مصفوفة `statements` ويزيد عدّاد `releaseCount` داخل `release()`.",
          en: "Create a lightweight `FakePool` in your test that pushes executed SQL statements into an array and increments `releaseCount` inside `release()`.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";

const ISOLATION_SQL = {
  read_committed: "BEGIN ISOLATION LEVEL READ COMMITTED",
  repeatable_read: "BEGIN ISOLATION LEVEL REPEATABLE READ",
  serializable: "BEGIN ISOLATION LEVEL SERIALIZABLE",
} as const;

export type IsolationLevel = keyof typeof ISOLATION_SQL;

export interface TxClient {
  query(sql: string, params?: readonly unknown[]): Promise<unknown>;
  release(destroy?: boolean): void;
}

export interface TxPool {
  connect(): Promise<TxClient>;
}

export async function runInTransaction<T>(
  pool: TxPool,
  isolation: IsolationLevel,
  fn: (client: TxClient) => Promise<T>,
): Promise<T> {
  const beginSql = ISOLATION_SQL[isolation];
  const client = await pool.connect();
  let destroy = false;

  try {
    await client.query(beginSql);
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err: unknown) {
    try {
      await client.query("ROLLBACK");
    } catch {
      destroy = true;
    }
    throw err;
  } finally {
    client.release(destroy);
  }
}

// Self-contained verification harness
const executed: string[] = [];
let releaseCount = 0;
const fakePool: TxPool = {
  async connect() {
    return {
      async query(sql: string) {
        executed.push(sql);
      },
      release() {
        releaseCount += 1;
      },
    };
  },
};

const value = await runInTransaction(fakePool, "serializable", async (c) => {
  await c.query("UPDATE wallets SET balance = balance - $1 WHERE id = $2", [50, "w1"]);
  return "ok";
});
assert.equal(value, "ok");
assert.equal(releaseCount, 1);

await assert.rejects(
  runInTransaction(fakePool, "read_committed", async () => {
    throw new Error("insufficient_funds");
  }),
  /insufficient_funds/,
);
assert.equal(releaseCount, 2);
assert.deepEqual(executed, [
  "BEGIN ISOLATION LEVEL SERIALIZABLE",
  "UPDATE wallets SET balance = balance - $1 WHERE id = $2",
  "COMMIT",
  "BEGIN ISOLATION LEVEL READ COMMITTED",
  "ROLLBACK",
]);
console.log("Transaction commit/rollback/release tests passed.");`,
          explanation: {
            ar: "يتحقق الاختبار من تسلسل العبارات الكامل في مساري النجاح والفشل ومن أن `releaseCount` يرتفع في كلتا الحالتين دون تسريب أي اتصال.",
            en: "Verifies exact SQL sequencing across both commit and rollback paths and guarantees `client.release()` runs every time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بناء باني استعلام مُعامَل آمن للتصفية الاختيارية (`$1, $2, ...`)",
          en: "Exercise 2: Building a safe parameterized query builder for optional filters (`$1, $2, ...`)",
        },
        prompt: {
          ar: "اكتب دالة `buildCourseFilterQuery(filters)` تقبل مرشّحات اختيارية `{ level?, search?, limit, offset }` وتُنتج كائن `{ text, params }` يستخدم ترقيم معاملات PostgreSQL الصحيح (`$1`, `$2`, ...) مع التحقق الصارم من القيم دون أي دمج نصي لمدخلات المستخدم.",
          en: "Write `buildCourseFilterQuery(filters)` accepting optional `{ level?, search?, limit, offset }` and returning `{ text, params }` with dynamically numbered PostgreSQL placeholders (`$1`, `$2`, ...) and zero string interpolation of user input.",
        },
        requirements: {
          ar: [
            "لا تُضمّن أي قيمة من `filters` داخل النص `text`؛ ضعها جميعًا في مصفوفة `params`.",
            "احسب فهرس كل معامل (`$1`, `$2`...) ديناميكيًا استنادًا إلى `params.push(...)`.",
            "طبّق سقف `limit` بين `1` و`50` و`offset >= 0`.",
          ],
          en: [
            "Never interpolate any value from `filters` into `text`; push every value into `params`.",
            "Compute placeholder indices dynamically from `params.push(...)`.",
            "Enforce `limit` within `1..50` and `offset >= 0`.",
          ],
        },
        hint: {
          ar: "استخدم `const idx = params.push(value)` ثم أضف شرطًا مثل ``level = $${idx}`` إلى مصفوفة `clauses`؛ وهكذا يظل الترقيم متطابقًا دائمًا مع مصفوفة `params`.",
          en: "Use `const idx = params.push(value)` and append ``level = $${idx}`` to a `clauses` array so placeholder numbers always match `params` positions.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";

export interface CourseFilterInput {
  readonly level?: "beginner" | "intermediate" | "advanced";
  readonly search?: string;
  readonly limit: number;
  readonly offset: number;
}

export function buildCourseFilterQuery(filters: CourseFilterInput): {
  text: string;
  params: readonly unknown[];
} {
  if (!Number.isInteger(filters.limit) || filters.limit < 1 || filters.limit > 50) {
    throw new RangeError("limit must be between 1 and 50");
  }
  if (!Number.isInteger(filters.offset) || filters.offset < 0) {
    throw new RangeError("offset must be a non-negative integer");
  }

  const clauses: string[] = ["deleted_at IS NULL"];
  const params: unknown[] = [];

  if (filters.level) {
    const idx = params.push(filters.level);
    clauses.push(\`level = $\${idx}\`);
  }

  if (filters.search && filters.search.trim().length > 0) {
    const idx = params.push(\`%\${filters.search.trim()}%\`);
    clauses.push(\`title ILIKE $\${idx}\`);
  }

  const limitIdx = params.push(filters.limit);
  const offsetIdx = params.push(filters.offset);

  const text = [
    "SELECT id, slug, title, level",
    "FROM courses",
    \`WHERE \${clauses.join(" AND ")}\`,
    "ORDER BY created_at DESC",
    \`LIMIT $\${limitIdx} OFFSET $\${offsetIdx}\`,
  ].join(" ");

  return { text, params };
}

const built = buildCourseFilterQuery({
  level: "advanced",
  search: "'; DROP TABLE courses; --",
  limit: 20,
  offset: 0,
});
assert.equal(built.text.includes("DROP TABLE"), false);
assert.deepEqual(built.params, ["advanced", "%'; DROP TABLE courses; --%", 20, 0]);
console.log("Safe parameterized query:", built.text);`,
          explanation: {
            ar: "حتى عندما يحتوي `search` على محاولة حقن SQL صريحة، يبقى النص المُنتَج نظيفًا تمامًا ويحمل فقط `$1, $2, $3, $4` بينما تُمرّر القيمة كمعامل بيانات آمن.",
            en: "Even with an explicit SQL injection payload in `search`, the generated SQL contains only `$1..$4` placeholders and passes the hostile string safely in `params`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم تجمّع اتصالات (`Pool`) واحدًا مشتركًا لكل عملية Node.js مع ضبط `max` و`connectionTimeoutMillis` و`idleTimeoutMillis` و`statement_timeout`.",
      "اعتمد حصريًا على الاستعلامات المُعامَلة (`$1, $2`) لقيم البيانات، وعلى قوائم السماح البيضاء الثابتة للمُعرِّفات الديناميكية مثل `ORDER BY`.",
      "نفّذ معاملات ACID (`BEGIN`/`COMMIT`/`ROLLBACK`) على عميل واحد محجوز بـ `pool.connect()` وحرّره حتميًا عبر `client.release()` داخل `finally`.",
      "أدِر تغييرات المخطط بترحيلات SQL مرقّمة وأمامية مع التحقق من البصمات واتباع نمط التوسيع ثم التقليص دون توقف.",
      "احفظ `DATABASE_URL` وبيانات الاعتماد حصريًا في متغيرات البيئة ولا تُطبعها في السجلات أو تُضفها إلى Git أبدًا.",
    ],
    takeawaysEn: [
      "Share one connection `Pool` per Node.js process with tuned `max`, `connectionTimeoutMillis`, `idleTimeoutMillis`, and `statement_timeout`.",
      "Use parameterized `$1, $2` queries for all values and static allow-list maps for dynamic SQL identifiers like `ORDER BY`.",
      "Run ACID transactions (`BEGIN`/`COMMIT`/`ROLLBACK`) on a dedicated `pool.connect()` client and always call `client.release()` inside `finally`.",
      "Track schema changes via numbered forward-only SQL migrations with checksum verification and expand-and-contract rollouts.",
      "Store `DATABASE_URL` strictly in environment variables (only `.env.example` in Git) and never log connection strings.",
    ],
    glossary: [
      {
        term: "Connection Pool",
        definition: {
          ar: "مخزن مُدار من اتصالات PostgreSQL المفتوحة والمُعاد استخدامها لتفادي كلفة إنشاء اتصال TCP/TLS لكل طلب HTTP.",
          en: "A managed cache of reusable PostgreSQL connections that amortizes TCP/TLS handshake cost and caps concurrent backend processes.",
        },
      },
      {
        term: "Parameterized Query ($1, $2)",
        definition: {
          ar: "استعلام يفصل هيكل SQL عن قيم البيانات عبر البروتوكول الموسّع لقاعدة البيانات مما يمنع حقن SQL جذريًا.",
          en: "A query sending SQL syntax separately from bound parameter values (`$1, $2`), structurally preventing SQL injection.",
        },
      },
      {
        term: "ACID Transaction",
        definition: {
          ar: "وحدة عمل تضمن الذرية والاتساق والعزل والديمومة بحيث تُطبَّق كل العمليات معًا (`COMMIT`) أو تُلغى كلها (`ROLLBACK`).",
          en: "An atomic, consistent, isolated, and durable unit of database work that either commits completely or rolls back cleanly.",
        },
      },
      {
        term: "SELECT ... FOR UPDATE",
        definition: {
          ar: "عبارة SQL تقفل الصفوف المحددة داخل المعاملة حتى انتهائها لمنع سباقات التزامن عند تحديث الرصيد أو المقاعد.",
          en: "A row-level lock clause inside a transaction that serializes concurrent modifications to the same record.",
        },
      },
      {
        term: "Schema Migration",
        definition: {
          ar: "ملف تعديل SQL مُرقّم وحتمي يُحدّث بنية قاعدة البيانات بصورة قابلة للتكرار والتتبع عبر جميع البيئات.",
          en: "A versioned, deterministic SQL script that evolves database structure reproducibly across environments.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — Transactional PostgreSQL Pool pattern with guaranteed client.release()
interface RowMap {
  readonly [column: string]: unknown;
}

interface PoolClient {
  query<T = RowMap>(sql: string, params?: readonly unknown[]): Promise<{ rows: T[] }>;
  release(destroy?: boolean): void;
}

interface Pool {
  connect(): Promise<PoolClient>;
}

async function withTransaction<T>(pool: Pool, fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  let destroy = false;
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err: unknown) {
    try {
      await client.query("ROLLBACK");
    } catch {
      destroy = true;
    }
    throw err;
  } finally {
    client.release(destroy);
  }
}

// Simulated in-memory PostgreSQL pool demonstrating atomicity and release cleanup
let seatsLeft = 1;
const enrollments: Array<{ cohortId: string; studentId: string }> = [];
let activeCheckedOut = 0;

const demoPool: Pool = {
  async connect() {
    activeCheckedOut += 1;
    let snapshotSeats = seatsLeft;
    let snapshotCount = enrollments.length;

    return {
      async query<T = RowMap>(sql: string, params: readonly unknown[] = []): Promise<{ rows: T[] }> {
        if (sql === "BEGIN") {
          snapshotSeats = seatsLeft;
          snapshotCount = enrollments.length;
          return { rows: [] };
        }
        if (sql === "ROLLBACK") {
          seatsLeft = snapshotSeats;
          enrollments.length = snapshotCount;
          return { rows: [] };
        }
        if (sql === "COMMIT") {
          return { rows: [] };
        }
        if (sql.startsWith("SELECT seats_left")) {
          return { rows: [{ seats_left: seatsLeft } as T] };
        }
        if (sql.startsWith("UPDATE cohorts")) {
          seatsLeft -= 1;
          return { rows: [] };
        }
        if (sql.startsWith("INSERT INTO enrollments")) {
          const [cohortId, studentId] = params as [string, string];
          if (studentId === "fail-student") {
            throw new Error("Simulated constraint failure");
          }
          enrollments.push({ cohortId, studentId });
          return { rows: [] };
        }
        return { rows: [] };
      },
      release() {
        activeCheckedOut -= 1;
      },
    };
  },
};

async function enroll(cohortId: string, studentId: string): Promise<void> {
  await withTransaction(demoPool, async (client) => {
    const { rows } = await client.query<{ seats_left: number }>(
      "SELECT seats_left FROM cohorts WHERE id = $1 FOR UPDATE",
      [cohortId],
    );
    if ((rows[0]?.seats_left ?? 0) <= 0) {
      throw new Error("Cohort full");
    }
    await client.query("UPDATE cohorts SET seats_left = seats_left - 1 WHERE id = $1", [cohortId]);
    await client.query("INSERT INTO enrollments (cohort_id, student_id) VALUES ($1, $2)", [
      cohortId,
      studentId,
    ]);
  });
}

try {
  await enroll("cohort-22", "fail-student");
} catch (e) {
  console.log("Rolled back failed enrollment:", (e as Error).message, { seatsLeft, activeCheckedOut });
}

await enroll("cohort-22", "student-01");
console.log("Committed valid enrollment:", { seatsLeft, enrollments, activeCheckedOut });`,
    quiz: [
      {
        questionAr:
          "لماذا يُعد تنفيذ `BEGIN` و`UPDATE` و`COMMIT` عبر `pool.query()` مباشرةً خطأً معماريًا خطيرًا؟",
        questionEn:
          "Why is executing `BEGIN`, `UPDATE`, and `COMMIT` directly through `pool.query()` a critical architectural bug?",
        optionsAr: [
          "لأن `pool.query()` لا يدعم معاملات `$1` و`$2`",
          "لأن كل استدعاء لـ `pool.query()` قد يُنفَّذ على اتصال مختلف في التجمّع، مما يكسر حدود المعاملة والذرية",
          "لأن PostgreSQL لا يسمح بالمعاملات عبر TCP",
          "لأن `pool.query()` يعمل بصورة متزامنة ويحجب V8",
        ],
        optionsEn: [
          "Because `pool.query()` does not support `$1` and `$2` placeholders",
          "Because each `pool.query()` call can run on a different pooled connection, breaking transaction isolation and atomicity",
          "Because PostgreSQL disables transactions over TCP sockets",
          "Because `pool.query()` runs synchronously and blocks V8",
        ],
        answer: 1,
        explanationAr:
          "ترتبط المعاملة بجلسة اتصال PostgreSQL واحدة؛ لذلك يجب حجز عميل واحد بـ `await pool.connect()` لتنفيذ كل عبارات المعاملة عليه، ثم تحريره في `finally`.",
        explanationEn:
          "A PostgreSQL transaction belongs to a single backend connection; you must check out a dedicated client via `await pool.connect()` and release it in `finally`.",
      },
      {
        questionAr:
          "كيف تمنع حقن SQL عند السماح للمستخدم باختيار عمود الفرز (`ORDER BY`) في نقطة نهاية بحث؟",
        questionEn:
          "How should you prevent SQL injection when allowing API clients to choose a dynamic `ORDER BY` sort column?",
        optionsAr: [
          "بتمرير اسم العمود في معامل `$1` مثل `ORDER BY $1`",
          "بحذف علامات التنصيص المفردة `'` فقط عبر `.replaceAll(\"'\", \"\")`",
          "بترجمة قيمة الفرز عبر خريطة قائمة بيضاء ثابتة تحتوي فقط على عبارات الفرز المسموحة ورفض أي قيمة أخرى",
          "بتشفير اسم العمود بـ Base64 قبل دمجه في الاستعلام",
        ],
        optionsEn: [
          "Pass the column name as a `$1` parameter (`ORDER BY $1`)",
          "Strip single quotes using `.replaceAll(\"'\", \"\")`",
          "Map the validated sort key through a static hardcoded allow-list dictionary and reject unknown keys",
          "Base64-encode the column name before interpolating it",
        ],
        answer: 2,
        explanationAr:
          "لا تقبل معاملات `$1` أسماء الأعمدة في SQL، كما أن استبدال الأحرف يدويًا هشّ؛ الحل الآمن هو قائمة بيضاء ثابتة تحوّل المفاتيح المعتمدة إلى نصوص SQL مكتوبة مسبقًا.",
        explanationEn:
          "`$1` placeholders cannot bind SQL identifiers, and ad-hoc escaping is brittle; a static allow-list mapping validated keys to hardcoded SQL fragments is completely safe.",
      },
      {
        questionAr:
          "ماذا يحدث إذا نسي المطوّر استدعاء `client.release()` داخل كتلة `finally` بعد فشل استعلام داخل معاملة؟",
        questionEn:
          "What happens if a developer forgets to call `client.release()` inside a `finally` block when a transaction query throws?",
        optionsAr: [
          "يُغلق Node.js قاعدة البيانات تلقائيًا ويعيد تشغيلها",
          "يتسرب الاتصال المحجوز ولا يعود للتجمّع، ومع تكرار الأخطاء يمتلئ `pool.max` وتتوقف جميع الطلبات اللاحقة",
          "يتحول الاتصال تلقائيًا إلى وضع القراءة فقط",
          "لا يحدث أي أثر لأن جامع القمامة في V8 يُعيد الاتصال فورًا",
        ],
        optionsEn: [
          "Node.js automatically restarts PostgreSQL",
          "The checked-out client leaks permanently until `pool.max` is exhausted and all subsequent requests hang or time out",
          "The connection silently switches to read-only mode",
          "Nothing happens because V8 garbage collection immediately returns it to the pool",
        ],
        answer: 1,
        explanationAr:
          "يبقى الاتصال محجوزًا في التجمّع إلى أن يُستدعى `client.release()` صراحةً؛ وتراكم التسريبات يشلّ التطبيق بالكامل.",
        explanationEn:
          "A checked-out `PoolClient` stays reserved until `client.release()` is called; leaking clients quickly exhausts the pool and stalls the service.",
      },
      {
        questionAr:
          "أين يجب حفظ سلسلة الاتصال `DATABASE_URL` وكلمة مرور PostgreSQL في مشروع Node.js؟",
        questionEn:
          "Where should `DATABASE_URL` and PostgreSQL credentials be stored in a Node.js project?",
        optionsAr: [
          "داخل ملف `config.ts` مُلتزَم في Git لتسهيل النشر",
          "في متغيرات البيئة (ومدير أسرار في الإنتاج) مع حفظ `.env.example` فقط في Git دون أي أسرار حقيقية",
          "في ترويسات استجابة HTTP ليتحقق منها العميل",
          "داخل تعليق في ملف الترحيل الأول `0001_init.sql`",
        ],
        optionsEn: [
          "Hardcoded inside `config.ts` committed to Git for easy deployment",
          "Exclusively in runtime environment variables (or a secret manager), committing only `.env.example` with placeholders to Git",
          "Inside HTTP response headers for client verification",
          "Inside a comment in `0001_init.sql`",
        ],
        answer: 1,
        explanationAr:
          "حفظ بيانات الاعتماد في Git أو الشيفرة يُعرّض قاعدة البيانات للاختراق الفوري؛ تُحقن الأسرار عبر متغيرات البيئة فقط ولا يُحفظ في المستودع إلا `.env.example`.",
        explanationEn:
          "Committing credentials to Git exposes the database permanently; inject secrets exclusively via runtime environment variables and commit only `.env.example`.",
      },
    ],
  },
  {
    slug: "nodejs-authentication-sessions-cookies",
    titleAr: "المصادقة والجلسات وHttpOnly وCSRF",
    titleEn: "Authentication, sessions, HttpOnly cookies, and CSRF defense",
    summaryAr:
      "بناء نظام مصادقة وجلسات آمن في Node.js 22 LTS: تجزئة كلمات المرور باستخدام `crypto.scrypt` مع ملح عشوائي فريد لكل مستخدم ومقارنة ثابتة الزمن بـ `timingSafeEqual`، وتدوير معرّف الجلسة عند تسجيل الدخول لإحباط تثبيت الجلسة (Session Fixation)، وتحصين ملفات تعريف الارتباط بسمات `HttpOnly` و`Secure` و`SameSite=Lax` وبادئة `__Host-`، وحماية الطلبات المُغيِّرة للحالة ضد `CSRF` وتحديد معدل محاولات الدخول (Rate Limiting).",
    summaryEn:
      "Engineering secure authentication and session management in Node.js 22 LTS: password hashing with `node:crypto` `scrypt`, per-user random salts, and `timingSafeEqual`; mandatory session ID rotation on login to defeat session fixation; hardening cookies with `HttpOnly`, `Secure`, `SameSite=Lax`, and the `__Host-` prefix; CSRF validation on mutating routes; and brute-force login rate limiting.",
    duration: "115 دقيقة",
    source:
      "https://nodejs.org/docs/latest-v22.x/api/crypto.html#cryptoscryptpassword-salt-keylen-options-callback",
    prerequisitesAr: [
      "فهم دورة طلبات HTTP والترويسات (`Cookie`، `Set-Cookie`، `Origin`) وتصميم واجهات REST.",
      "إلمام بقواعد البيانات وتخزين السجلات في PostgreSQL وأساسيات `node:crypto`.",
    ],
    prerequisitesEn: [
      "Understanding of HTTP request/response lifecycles, headers (`Cookie`, `Set-Cookie`, `Origin`), and REST API design.",
      "Familiarity with PostgreSQL persistence and asynchronous `node:crypto` workflows.",
    ],
    objectivesAr: [
      "تجزئة كلمات المرور والتحقق منها بأمان باستخدام `crypto.scrypt` غير المتزامن مع ملح عشوائي 16 بايت لكل مستخدم و`crypto.timingSafeEqual`.",
      "تنفيذ جلسات خادمية (Server-Side Sessions) وتطبيق تدوير معرّف الجلسة (Session ID Rotation) فور تسجيل الدخول لمنع هجمات Session Fixation.",
      "ضبط سمات كوكي الجلسة (`__Host-`، `HttpOnly`، `Secure`، `SameSite=Lax`، `Path=/`، `Max-Age`) وفهم التهديد الذي يصدّه كل علم.",
      "حماية جميع الطلبات المُغيِّرة للحالة (`POST`/`PUT`/`PATCH`/`DELETE`) ضد هجمات `CSRF` بالتحقق من `Origin` ورمز CSRF المربوط بالجلسة.",
      "تطبيق تحديد معدل محاولات تسجيل الدخول (Login Rate Limiting) للحد من القوة الغاشمة وحشو بيانات الاعتماد دون تسريب وجود الحسابات.",
    ],
    objectivesEn: [
      "Hash and verify user passwords safely using asynchronous `crypto.scrypt`, unique 16-byte per-user salts, and constant-time `crypto.timingSafeEqual`.",
      "Implement server-side sessions with immediate session ID rotation on authentication to defeat session fixation.",
      "Configure hardened session cookie attributes (`__Host-`, `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`, `Max-Age`) and map each flag to the attack it mitigates.",
      "Protect all state-changing endpoints (`POST`/`PUT`/`PATCH`/`DELETE`) against CSRF using `Origin` checks and session-bound synchronizer tokens.",
      "Enforce login rate limiting against brute-force and credential-stuffing attacks while preventing account enumeration.",
    ],
    explanationAr: [
      "تُعد المصادقة خط الدفاع الأول عن بيانات المستخدمين، وتبدأ بقاعدة ذهبية لا استثناء لها: **لا تُخزّن كلمات المرور أبدًا بنص واضح، ولا بتجزئة سريعة مثل `SHA-256` أو `MD5`**. صُممت خوارزميات التجزئة السريعة لتعمل بمليارات المرات في الثانية، ما يمكّن المهاجم الذي يحصل على نسخة من الجدول من كسر ملايين الكلمات بالبطاقات الرسومية (GPUs) خلال دقائق. بدلًا من ذلك، يوفّر Node.js 22 داخل `node:crypto` دالة اشتقاق المفاتيح المُكلِفة للذاكرة **`scrypt`**؛ وعند دمجها مع **ملح عشوائي فريد (Random Salt)** بطول 16 بايت على الأقل لكل مستخدم ومقارنة النتيجة بـ **`crypto.timingSafeEqual`**، تصبح جداول القوس قزح (Rainbow Tables) وهجمات التوقيت عديمة الفائدة.",
      "بعد التحقق من الهوية، تُنشئ التطبيقات الويب المحصّنة **جلسة خادمية (Server-Side Session)** تُخزَّن في PostgreSQL أو Redis ويُرسل إلى المتصفح معرّف عشوائي مُبهَم عالي العشوائية (`256 بت` عبر `randomBytes(32)`) داخل ملف تعريف ارتباط (`Cookie`). تمتاز الجلسات الخادمية بالقدرة الفورية على الإبطال (Instant Revocation) عند تسجيل الخروج أو تغيير كلمة المرور أو رصد اختراق. والأهم أمنيًا هو **تدوير معرّف الجلسة فور تسجيل الدخول (Session ID Rotation)**: حذف أي معرّف جلسة سابق وإصدار معرّف جديد كليًا لإغلاق ثغرة **تثبيت الجلسة (Session Fixation)**.",
      "لحماية معرّف الجلسة داخل المتصفح، لا يُخزَّن أبدًا في `localStorage` لأن أي ثغرة XSS بسيطة تستطيع قراءته وسرقته فورًا. بدلًا من ذلك يُرسل عبر ترويسة `Set-Cookie` محصّنة بأربعة أقفال متكاملة: **`HttpOnly`** لمنع JavaScript من قراءته، و**`Secure`** لقصر إرساله على قنوات HTTPS المشفّرة، و**`SameSite=Lax`** لمنع إرفاقه تلقائيًا في الطلبات العابرة للمواقع المُغيِّرة للحالة، وبادئة **`__Host-`** مع `Path=/` ودون `Domain` لمنع حقن الكوكيز من نطاقات فرعية مخترقة.",
      "ولأن المتصفح يرفق ملفات تعريف الارتباط تلقائيًا مع الطلبات الموجهة للنطاق، يجب إقران الكوكيز بدفاع صريح ضد **تزوير الطلبات العابرة للمواقع (`CSRF`)** على كل مسار مُغيِّر للحالة (`POST` و`PUT` و`PATCH` و`DELETE`) عبر التحقق من ترويسة `Origin` ومطابقة رمز CSRF خاص بالجلسة (`X-CSRF-Token`) باستخدام `timingSafeEqual`. وتكتمل المنظومة بتطبيق **تحديد معدل محاولات الدخول (`Rate Limiting`)** على مسار تسجيل الدخول مع رسالة خطأ موحدة (`Invalid credentials`) لصد القوة الغاشمة ومنع كشف وجود البريد الإلكتروني.",
    ],
    explanationEn: [
      "Authentication begins with an inviolable rule: **never store passwords in plaintext or with fast cryptographic hashes like `SHA-256` or `MD5`**. Fast hashes evaluate billions of guesses per second on commodity GPUs, allowing an attacker with a leaked table to crack weak passwords in minutes. Node.js 22 ships the memory-hard key derivation function **`scrypt`** inside `node:crypto`: paired with a unique **16-byte random salt per user** and constant-time comparison via **`crypto.timingSafeEqual`**, it neutralizes rainbow tables, identical-password detection, and timing side-channels.",
      "Once credentials verify, hardened web applications issue a **server-side session** persisted in PostgreSQL or Redis and send only an opaque 256-bit random session identifier (`randomBytes(32)`) to the browser. Server-side sessions support instant revocation on logout, password reset, or compromise. Crucially, your login handler must perform **session ID rotation**: destroy any pre-authentication session identifier and mint a fresh ID upon privilege elevation to close **session fixation**.",
      "Never store session secrets in `localStorage`, where any XSS payload can exfiltrate them trivially via JavaScript. Deliver session IDs in a hardened `Set-Cookie` header carrying four interlocking defenses: **`HttpOnly`** (inaccessible to `document.cookie`), **`Secure`** (HTTPS-only transport), **`SameSite=Lax`** (blocks cross-site credentialed POST/subrequests while preserving top-level GET links), and the **`__Host-`** cookie prefix with `Path=/` and no `Domain` attribute (preventing subdomain cookie tossing).",
      "Because browsers attach cookies automatically, pair cookie authentication with explicit **Cross-Site Request Forgery (`CSRF`)** validation on every state-changing method (`POST`, `PUT`, `PATCH`, `DELETE`): validate the `Origin` header against an allow-list and verify a session-bound `X-CSRF-Token` using `timingSafeEqual`. Finally, protect the login endpoint with **rate limiting** (per IP and per account) and uniform authentication failure messages to thwart brute-force and account-enumeration attacks.",
    ],
    sections: [
      {
        title: {
          ar: "تجزئة كلمات المرور بـ `crypto.scrypt` وملح فريد و`timingSafeEqual`",
          en: "Password hashing with `crypto.scrypt`, per-user salts, and `timingSafeEqual`",
        },
        paragraphs: {
          ar: [
            "يُنفَّذ `crypto.scrypt` غير المتزامن داخل مجمع خيوط `libuv` في Node.js 22، مما يمنع حجب حلقة الأحداث أثناء تسجيل الدخول (بخلاف `scryptSync` الذي يجمّد الخيط الرئيسي). يُخزَّن الناتج بصيغة موثّقة ذاتيًا تتضمن الخوارزمية والمعاملات (`N`, `r`, `p`) والملح العشوائي والمفتاح المشتق، حتى تتمكن من رفع كلفة التجزئة مستقبلًا دون كسر كلمات مرور المستخدمين القدامى.",
            "لاحظ تفصيلًا أمنيًا بالغ الأهمية عند التحقق من الدخول: إذا كان البريد الإلكتروني غير مسجّل في قاعدة البيانات، شغّل `scrypt` مقابل قيمة وهمية ثابتة قبل إرجاع الخطأ الموحّد حتى لا يستطيع المهاجم قياس فرق زمن الاستجابة لمعرفة أي عناوين البريد الإلكتروني تملك حسابًا في النظام.",
          ],
          en: [
            "Asynchronous `crypto.scrypt` runs on the `libuv` worker threadpool in Node.js 22, keeping the main V8 Event Loop responsive (unlike `scryptSync`, which blocks concurrent users). Encode the stored hash in a self-describing format (`scrypt$N$r$p$saltHex$derivedHex`) so you can safely upgrade cost parameters over time without invalidating existing accounts.",
            "Pay special attention to login timing uniformity: when a submitted email does not exist, still execute one dummy `scrypt` derivation before returning the generic authentication error so response-time differentials cannot reveal whether an email address is registered.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

const SCRYPT_N = 16_384;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const KEY_LEN = 64;

function deriveScryptKey(
  password: string,
  salt: Buffer,
  options: { N: number; r: number; p: number },
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, KEY_LEN, options, (err, derivedKey) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(derivedKey);
    });
  });
}

export async function hashPassword(plainPassword: string): Promise<string> {
  if (plainPassword.length < 10 || plainPassword.length > 128) {
    throw new RangeError("Password must be between 10 and 128 characters.");
  }
  // Unique 128-bit CSPRNG salt per user defeats rainbow tables
  const salt = randomBytes(16);
  const derived = await deriveScryptKey(plainPassword, salt, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
  });
  return \`scrypt$\${SCRYPT_N}$\${SCRYPT_R}$\${SCRYPT_P}$\${salt.toString("hex")}$\${derived.toString("hex")}\`;
}

export async function verifyPassword(plainPassword: string, storedRecord: string): Promise<boolean> {
  const parts = storedRecord.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") {
    return false;
  }

  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  const salt = Buffer.from(parts[4] ?? "", "hex");
  const expected = Buffer.from(parts[5] ?? "", "hex");

  if (!Number.isInteger(N) || !Number.isInteger(r) || !Number.isInteger(p) || salt.length < 16) {
    return false;
  }

  const actual = await deriveScryptKey(plainPassword, salt, { N, r, p });
  // timingSafeEqual requires equal byte lengths; check lengths first
  if (actual.byteLength !== expected.byteLength) {
    return false;
  }
  return timingSafeEqual(actual, expected);
}`,
          explanation: {
            ar: "تولّد `hashPassword` ملحًا عشوائيًا من 16 بايت لكل كلمة مرور وتستخدم `scrypt` غير المتزامن على مجمع خيوط `libuv`، بينما تقارن `verifyPassword` المخازن الثنائية بـ `timingSafeEqual` بعد التحقق من تساوي الأطوال لمنع هجمات التوقيت.",
            en: "`hashPassword` creates a fresh 16-byte random salt per password using async `scrypt` on the `libuv` pool, while `verifyPassword` compares raw derived buffers via `timingSafeEqual` after verifying identical lengths.",
          },
          expectedOutput:
            "Two hashes of the same password differ due to unique salts; verifyPassword returns true only for the exact match.",
        },
      },
      {
        title: {
          ar: "إدارة الجلسات الخادمية وتدوير معرّف الجلسة ضد تثبيت الجلسة",
          en: "Server-side sessions and session ID rotation against session fixation",
        },
        paragraphs: {
          ar: [
            "في هجوم **تثبيت الجلسة (Session Fixation)**، يزرع المهاجم معرّف جلسة يعرفه مسبقًا في متصفح الضحية قبل تسجيل الدخول، فإذا أبقى الخادم على المعرّف نفسه بعد نجاح المصادقة، يصبح المهاجم مالكًا للجلسة المُصادَق عليها! الحل الحتمي هو **تدوير معرّف الجلسة (Session Rotation)** في كل تغيير لمستوى الامتياز (تسجيل الدخول، تفعيل المصادقة الثنائية، تغيير كلمة المرور): نُتلف الجلسة القديمة فورًا ونولّد معرّفًا جديدًا بـ 32 بايت من `randomBytes(32)` مع رمز CSRF جديد مربوط بها.",
            "تحسين أمني إضافي موصى به في الأنظمة الحساسة هو تخزين **تجزئة SHA-256 لمعرّف الجلسة** داخل قاعدة البيانات بدل المعرّف الخام نفسه، بحيث لا يتمكن أي شخص يحصل على قراءة لجدول الجلسات من انتحال الجلسات النشطة مباشرةً.",
          ],
          en: [
            "In a **session fixation** attack, an adversary plants a known session ID in the victim's browser prior to login; if the server keeps that same ID after authentication succeeds, the attacker hijacks the newly elevated session. The mandatory defense is **session ID rotation** on every privilege boundary (login, MFA elevation, password change): delete any prior session record and mint a brand-new 256-bit `randomBytes(32)` session ID along with a fresh bound CSRF token.",
            "As defense-in-depth, persist the **SHA-256 digest of the session ID** in PostgreSQL/Redis rather than the raw cookie token so read-only database compromise cannot immediately hijack live sessions.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { createHash, randomBytes } from "node:crypto";

export interface SessionRecord {
  readonly tokenHash: string;
  readonly userId: string;
  readonly csrfToken: string;
  readonly createdAtMs: number;
  readonly expiresAtMs: number;
}

function hashSessionToken(rawToken: string): string {
  return createHash("sha256").update(rawToken).digest("hex");
}

export class SessionManager {
  private readonly store = new Map<string, SessionRecord>();
  private readonly ttlMs: number;

  constructor(ttlMs = 8 * 60 * 60 * 1000) {
    this.ttlMs = ttlMs;
  }

  /**
   * Rotates session ID on login: destroys any pre-auth session token first
   * to eliminate session fixation, then issues a fresh 256-bit token + CSRF token.
   */
  rotateOnLogin(previousRawToken: string | undefined, userId: string): {
    rawSessionToken: string;
    csrfToken: string;
    expiresAtMs: number;
  } {
    if (previousRawToken) {
      this.store.delete(hashSessionToken(previousRawToken));
    }

    const rawSessionToken = randomBytes(32).toString("base64url");
    const csrfToken = randomBytes(32).toString("base64url");
    const now = Date.now();
    const expiresAtMs = now + this.ttlMs;

    const tokenHash = hashSessionToken(rawSessionToken);
    this.store.set(tokenHash, {
      tokenHash,
      userId,
      csrfToken,
      createdAtMs: now,
      expiresAtMs,
    });

    return { rawSessionToken, csrfToken, expiresAtMs };
  }

  getActiveSession(rawSessionToken: string): SessionRecord | null {
    const tokenHash = hashSessionToken(rawSessionToken);
    const record = this.store.get(tokenHash);
    if (!record) {
      return null;
    }
    if (Date.now() > record.expiresAtMs) {
      this.store.delete(tokenHash);
      return null;
    }
    return record;
  }

  revoke(rawSessionToken: string): void {
    this.store.delete(hashSessionToken(rawSessionToken));
  }
}`,
          explanation: {
            ar: "يحذف `rotateOnLogin` أي جلسة سابقة فور المصادقة، ويولّد معرّف جلسة جديدًا بطول 256 بت ورمز CSRF مستقلًا، ولا يخزّن في المتجر إلا تجزئة SHA-256 لمعرّف الجلسة.",
            en: "`rotateOnLogin` invalidates any pre-login session immediately, mints a fresh 256-bit session ID plus bound CSRF token, and stores only the SHA-256 hash of the session token server-side.",
          },
          expectedOutput:
            "Old pre-auth token becomes invalid immediately; new opaque session token and CSRF token are issued.",
        },
      },
      {
        title: {
          ar: "تحصين كوكيز الجلسة: `HttpOnly` و`Secure` و`SameSite=Lax` وبادئة `__Host-`",
          en: "Hardening session cookies: `HttpOnly`, `Secure`, `SameSite=Lax`, and `__Host-`",
        },
        paragraphs: {
          ar: [
            "يؤدي كل علم في ترويسة `Set-Cookie` دورًا دفاعيًا محددًا داخل المتصفح. يمنع `HttpOnly` شيفرات JavaScript من قراءة الجلسة حتى لو وقعت ثغرة XSS؛ ويمنع `Secure` إرسال الكوكي عبر اتصالات HTTP غير المشفرة؛ ويحجب `SameSite=Lax` إرسال الكوكي في طلبات `POST`/`PUT`/`DELETE` القادمة من مواقع خارجية مع الإبقاء على عمل الروابط التشعبية العادية (`GET`) القادمة من الخارج بسلاسة.",
            "تُضيف بادئة الاسم **`__Host-`** (مثل `__Host-sid`) طبقة ضمان يفرضها المتصفح نفسه: يرفض المتصفح قبول الكوكي ما لم يكن مقرونًا بـ `Secure` و`Path=/` ودون تحديد سمة `Domain`، مما يمنع نطاقًا فرعيًا مخترقًا (`blog.example.com`) من زرع كوكي مزيف لنطاق التطبيق الرئيسي (`app.example.com`).",
          ],
          en: [
            "Each `Set-Cookie` attribute enforces an independent browser boundary. `HttpOnly` hides the cookie from JavaScript (`document.cookie`) during XSS; `Secure` forbids cleartext HTTP transmission; and `SameSite=Lax` blocks cross-site state-changing POST/fetch requests from carrying the cookie while preserving normal top-level GET navigation.",
            "Naming the cookie with the **`__Host-` prefix** (such as `__Host-sid`) activates browser-enforced invariants: the cookie is rejected unless `Secure` is set, `Path=/` is specified, and `Domain` is omitted—blocking compromised sibling subdomains from tossing forged cookies onto your application origin.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `export const SESSION_COOKIE_NAME = "__Host-sid";

export function serializeSessionCookie(
  rawSessionToken: string,
  maxAgeSeconds: number,
  isProduction = true,
): string {
  if (!/^[A-Za-z0-9_-]{32,128}$/.test(rawSessionToken)) {
    throw new Error("Invalid session token encoding.");
  }

  // In local HTTP-only dev without TLS, __Host- requires HTTPS; always enforce in production
  const cookieName = isProduction ? SESSION_COOKIE_NAME : "sid";
  const attributes = [
    \`\${cookieName}=\${rawSessionToken}\`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    \`Max-Age=\${Math.max(0, Math.floor(maxAgeSeconds))}\`,
  ];

  if (isProduction) {
    attributes.push("Secure");
  }

  return attributes.join("; ");
}

export function serializeClearSessionCookie(isProduction = true): string {
  const cookieName = isProduction ? SESSION_COOKIE_NAME : "sid";
  const attributes = [
    \`\${cookieName}=\`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    "Max-Age=0",
  ];
  if (isProduction) {
    attributes.push("Secure");
  }
  return attributes.join("; ");
}`,
          explanation: {
            ar: "تُنشئ الدالة ترويسة `Set-Cookie` محصّنة بالكامل في الإنتاج (`__Host-sid=...; Path=/; HttpOnly; SameSite=Lax; Max-Age=...; Secure`) وتتحقق من صيغة الرمز لمنع حقن ترويسات HTTP (CRLF Injection).",
            en: "Builds a production-hardened `Set-Cookie` header (`__Host-sid=...; Path=/; HttpOnly; SameSite=Lax; Max-Age=...; Secure`) and validates token characters to prevent header injection.",
          },
          expectedOutput:
            "__Host-sid=<token>; Path=/; HttpOnly; SameSite=Lax; Max-Age=28800; Secure",
        },
        table: {
          title: {
            ar: "سمات كوكي الجلسة والتهديد الأمني الذي يصدّه كل علم",
            en: "Session cookie flags and the exact threat each attribute mitigates",
          },
          headers: {
            ar: ["السمة / العلم", "السلوك داخل المتصفح", "الهجوم الذي يُحبطه"],
            en: ["Attribute / Flag", "Browser enforcement behavior", "Threat mitigated"],
          },
          rows: [
            {
              cellsAr: ["`HttpOnly`", "يمنع `document.cookie` من قراءة أو تعديل الكوكي", "سرقة الجلسة عبر ثغرات البرمجة عبر المواقع (XSS)"],
              cellsEn: ["`HttpOnly`", "Blocks `document.cookie` JavaScript access", "Session theft via Cross-Site Scripting (XSS)"],
            },
            {
              cellsAr: ["`Secure`", "يمنع إرسال الكوكي إلا عبر اتصالات HTTPS مشفرة", "التنصت على الشبكة (MITM / Cleartext Sniffing)"],
              cellsEn: ["`Secure`", "Transmits cookie exclusively over HTTPS", "Network eavesdropping and MITM downgrade"],
            },
            {
              cellsAr: ["`SameSite=Lax`", "يمنع إرفاق الكوكي في طلبات `POST`/fetch العابرة للمواقع", "غالبية هجمات تزوير الطلبات العابرة للمواقع (CSRF)"],
              cellsEn: ["`SameSite=Lax`", "Withholds cookie on cross-site POST/subrequests", "Most Cross-Site Request Forgery (CSRF) vectors"],
            },
            {
              cellsAr: ["بادئة `__Host-` + `Path=/`", "يُلزم المتصفح بـ `Secure` و`Path=/` وغياب `Domain`", "حقن الكوكيز من نطاقات فرعية مخترقة (Cookie Tossing)"],
              cellsEn: ["`__Host-` prefix + `Path=/`", "Requires `Secure`, `Path=/`, and host-only scope", "Subdomain cookie tossing and fixation"],
            },
          ],
        },
      },
      {
        title: {
          ar: "التحقق من `CSRF` في الطلبات المُغيِّرة وتحديد معدل محاولات الدخول",
          en: "CSRF validation on mutating requests and login rate limiting",
        },
        paragraphs: {
          ar: [
            "لا تكتفِ بـ `SameSite=Lax` وحدها كخط دفاع وحيد ضد `CSRF`؛ فالدفاع متعدد الطبقات يفرض على كل طلب مُغيِّر للحالة (`POST`، `PUT`، `PATCH`، `DELETE`) تحققَين متكاملَين: أولًا مطابقة ترويسة `Origin` مع قائمة النطاقات الموثوقة (Allowed Origins)، وثانيًا التحقق من ترويسة مخصصة مثل `X-CSRF-Token` مقابل رمز الـ CSRF المخزّن في سجل الجلسة باستخدام `crypto.timingSafeEqual`. ولأن المهاجم من موقع خارجي لا يستطيع قراءة رمز CSRF أو إضافة ترويسات مخصصة في نماذج HTML العابرة للمواقع، يُغلق الهجوم بالكامل.",
            "وعلى مسار تسجيل الدخول نفسه، طبّق **محدّد معدل (Rate Limiter)** ثنائي المفتاح (حسب عنوان IP وحسب البريد الإلكتروني المُطبّع) بحد صارم مثل 5 محاولات فاشلة خلال 15 دقيقة، مع إرجاع `429 Too Many Requests` وترويسة `Retry-After`، وتصفير عدّاد الحساب عند الدخول الناجح. وفي بيئات متعددة النسخ يُخزَّن عدّاد المعدل في Redis لضمان تشاركه عبر كل الخوادم.",
          ],
          en: [
            "Do not treat `SameSite=Lax` as your sole CSRF barrier; defense-in-depth protects every state-changing method (`POST`, `PUT`, `PATCH`, `DELETE`) with two checks: verify the `Origin` header matches an allow-listed trusted origin, and validate a custom header (`X-CSRF-Token`) against the session's bound CSRF secret using `crypto.timingSafeEqual`. Because cross-site HTML forms cannot read your CSRF token or set custom headers without CORS preflight approval, CSRF attacks fail outright.",
            "Protect the login endpoint with a dual-key **rate limiter** (keyed by normalized account identifier and client IP, such as 5 failed attempts per 15 minutes), responding with `429 Too Many Requests` and a `Retry-After` header. In multi-replica deployments, back rate-limit counters with Redis so attackers cannot distribute guesses across instances.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { timingSafeEqual } from "node:crypto";

const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export function verifyCsrfProtection(params: {
  method: string;
  originHeader: string | undefined;
  csrfHeader: string | undefined;
  expectedSessionCsrf: string;
  allowedOrigins: ReadonlySet<string>;
}): boolean {
  if (SAFE_METHODS.has(params.method.toUpperCase())) {
    return true;
  }

  // 1. Strict Origin allow-list verification
  if (!params.originHeader || !params.allowedOrigins.has(params.originHeader)) {
    return false;
  }

  // 2. Constant-time comparison of session-bound synchronizer token
  if (!params.csrfHeader) {
    return false;
  }
  const providedBuf = Buffer.from(params.csrfHeader, "utf8");
  const expectedBuf = Buffer.from(params.expectedSessionCsrf, "utf8");
  if (providedBuf.byteLength !== expectedBuf.byteLength) {
    return false;
  }
  return timingSafeEqual(providedBuf, expectedBuf);
}

export class SlidingWindowRateLimiter {
  private readonly attempts = new Map<string, number[]>();

  constructor(
    private readonly maxAttempts: number,
    private readonly windowMs: number,
  ) {}

  check(key: string, nowMs = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const cutoff = nowMs - this.windowMs;
    const recent = (this.attempts.get(key) ?? []).filter((ts) => ts > cutoff);

    if (recent.length >= this.maxAttempts) {
      this.attempts.set(key, recent);
      const oldest = recent[0] ?? nowMs;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + this.windowMs - nowMs) / 1000));
      return { allowed: false, retryAfterSec };
    }

    recent.push(nowMs);
    this.attempts.set(key, recent);
    return { allowed: true, retryAfterSec: 0 };
  }

  reset(key: string): void {
    this.attempts.delete(key);
  }
}`,
          explanation: {
            ar: "يجمع `verifyCsrfProtection` بين فحص `Origin` والمقارنة ثابتة الزمن لرمز `X-CSRF-Token` لكل الطرق المُغيِّرة، بينما يحد `SlidingWindowRateLimiter` من محاولات الدخول المتكررة ويحسب قيمة `Retry-After` بدقة.",
            en: "`verifyCsrfProtection` layers strict `Origin` allow-listing with constant-time `X-CSRF-Token` validation on every mutating request, while `SlidingWindowRateLimiter` bounds login attempts and computes exact `Retry-After` durations.",
          },
          expectedOutput:
            "Cross-site or mismatched CSRF tokens return false; 6th rapid login attempt returns { allowed: false, retryAfterSec > 0 }.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تثبيت الجلسة و`CSRF` وحماية مسار الدخول",
            en: "Session fixation, CSRF, and login-endpoint hardening",
          },
          body: {
            ar: "احرص دائمًا على أربع ركائز لا تنفصل: (1) دوّر معرّف الجلسة فور تسجيل الدخول وتغيير كلمة المرور لإحباط Session Fixation، (2) لا تخزّن معرّفات الجلسة في `localStorage` بل في كوكي `HttpOnly` و`Secure` و`SameSite=Lax`، (3) تحقّق من `Origin` ورمز `X-CSRF-Token` بـ `timingSafeEqual` على كل طلب `POST`/`PUT`/`PATCH`/`DELETE`، و(4) لا تسجّل كلمات المرور أو قيم الكوكيز في logs أبدًا.",
            en: "Enforce four inseparable pillars: (1) rotate session IDs immediately on login and password change to prevent session fixation; (2) keep session tokens in `HttpOnly`, `Secure`, `SameSite=Lax` cookies—never `localStorage`; (3) validate `Origin` and `X-CSRF-Token` via `timingSafeEqual` on every mutating method; and (4) never log passwords, session IDs, or `Cookie` headers.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "الإبقاء على معرّف الجلسة القديم بعد تسجيل الدخول (ثغرة Session Fixation)",
          en: "Reusing the pre-login session ID after authentication (Session Fixation)",
        },
        body: {
          ar: "إذا أنشأ الخادم جلسة للزائر قبل الدخول ثم ربط المعرّف نفسه بحساب المستخدم بعد نجاح المصادقة، يمكن لمهاجم ثبّت ذلك المعرّف مسبقًا السيطرة على الحساب فورًا. دمّر الجلسة القديمة وأصدر معرّفًا عشوائيًا جديدًا في كل عملية تسجيل دخول.",
          en: "Attaching a user ID to an existing pre-authentication session cookie lets an attacker who planted that ID beforehand immediately hijack the authenticated session. Destroy the old session and issue a brand-new random ID on every login.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `scryptSync` على المسار الساخن أو المقارنة بـ `===` لرموز الجلسة وCSRF",
          en: "Calling `scryptSync` on HTTP request paths or comparing tokens with `===`",
        },
        body: {
          ar: "استدعاء `scryptSync` داخل معالج تسجيل الدخول يجمّد خيط V8 الرئيسي لعشرات الملّي ثوانٍ لكل محاولة، مما يمكّن المهاجم من إسقاط الخادم بطلبات دخول متزامنة قليلة. استخدم دائمًا `scrypt` غير المتزامن، واستخدم `crypto.timingSafeEqual` بدل `===` لمقارنة الرموز والتجزئات.",
          en: "Running `scryptSync` inside a login handler freezes the single V8 thread for tens of milliseconds per request, making login flooding an instant Event-Loop DoS. Always use async `scrypt` and compare derived digests and CSRF tokens with `crypto.timingSafeEqual`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنفيذ تجزئة كلمة المرور والتحقق ثابت الزمن بـ `node:crypto`",
          en: "Exercise 1: Implementing `scrypt` password hashing and constant-time verification",
        },
        prompt: {
          ar: "اكتب دالتين غير متزامنتين `hashUserPassword(password)` و`verifyUserPassword(password, stored)` باستخدام `scrypt` و`randomBytes(16)` و`timingSafeEqual` من `node:crypto`، ثم أثبت بـ `node:assert/strict` أن: تجزئة الكلمة نفسها مرتين تُنتج قيمتين مختلفتين، وأن الكلمة الصحيحة تُرجع `true`، وأن الكلمة الخاطئة والسلسلة التالفة تُرجعان `false`.",
          en: "Implement async `hashUserPassword(password)` and `verifyUserPassword(password, stored)` using `scrypt`, `randomBytes(16)`, and `timingSafeEqual` from `node:crypto`. Assert with `node:assert/strict` that hashing the same password twice yields distinct records, valid passwords return `true`, and wrong passwords or malformed hashes return `false`.",
        },
        requirements: {
          ar: [
            "استخدم `scrypt` غير المتزامن (ليس `scryptSync`) مع ملح 16 بايت عشوائي لكل استدعاء.",
            "تحقّق من تساوي طول المخزنين المؤقتين قبل استدعاء `timingSafeEqual`.",
            "تجنّب رمي استثناءات غير مضبوطة عند تمرير سجل تجزئة تالف؛ أرجع `false`.",
          ],
          en: [
            "Use async `scrypt` (not `scryptSync`) with a fresh 16-byte salt per call.",
            "Verify equal buffer byte lengths before calling `timingSafeEqual`.",
            "Return `false` cleanly on malformed stored hash strings.",
          ],
        },
        hint: {
          ar: "غلّف `scrypt` في `Promise<Buffer>` أو استخدم `util.promisify(scrypt)` مع خيار `{ N: 16384, r: 8, p: 1 }`، وخزّن التنسيق `scrypt$<saltHex>$<keyHex>`.",
          en: "Wrap `scrypt` in `new Promise<Buffer>(...)` with `{ N: 16384, r: 8, p: 1 }` and store `scrypt$<saltHex>$<keyHex>`.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";
import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

function scryptAsync(password: string, salt: Buffer, keyLen: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, keyLen, { N: 16_384, r: 8, p: 1 }, (err, key) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(key);
    });
  });
}

export async function hashUserPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const derived = await scryptAsync(password, salt, 64);
  return \`scrypt$\${salt.toString("hex")}$\${derived.toString("hex")}\`;
}

export async function verifyUserPassword(password: string, stored: string): Promise<boolean> {
  const [algo, saltHex, keyHex] = stored.split("$");
  if (algo !== "scrypt" || !saltHex || !keyHex) {
    return false;
  }
  const salt = Buffer.from(saltHex, "hex");
  const expected = Buffer.from(keyHex, "hex");
  if (salt.byteLength !== 16 || expected.byteLength !== 64) {
    return false;
  }
  const actual = await scryptAsync(password, salt, 64);
  return actual.byteLength === expected.byteLength && timingSafeEqual(actual, expected);
}

const h1 = await hashUserPassword("Correct-Horse-Battery-22!");
const h2 = await hashUserPassword("Correct-Horse-Battery-22!");
assert.notEqual(h1, h2);
assert.equal(await verifyUserPassword("Correct-Horse-Battery-22!", h1), true);
assert.equal(await verifyUserPassword("Wrong-Password-22!", h1), false);
assert.equal(await verifyUserPassword("anything", "corrupted-record"), false);
console.log("scrypt password hashing & verification assertions passed.");`,
          explanation: {
            ar: "يثبت الاختبار اختلاف التجزئة بفضل الملح العشوائي الفريد، وصحة المقارنة ثابتة الزمن، والتعامل الآمن مع السجلات التالفة دون تسريب أخطاء.",
            en: "Confirms unique per-user salting, constant-time verification, and graceful handling of malformed hash records.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حارس CSRF متكامل يجمع `Origin` و`X-CSRF-Token`",
          en: "Exercise 2: Layered CSRF guard combining `Origin` allow-listing and `X-CSRF-Token`",
        },
        prompt: {
          ar: "اكتب دالة `assertCsrfValid(reqMeta, sessionCsrf, allowedOrigins)` تسمح للطلبات الآمنة (`GET`/`HEAD`/`OPTIONS`) وتتحقق في الطلبات المُغيِّرة (`POST`/`PUT`/`PATCH`/`DELETE`) من تطابق `Origin` مع `allowedOrigins` وتطابق `X-CSRF-Token` مع `sessionCsrf` بـ `timingSafeEqual`، وترمي خطأ `CSRF_FORBIDDEN` عند أي إخفاق. اختبر أربع حالات مختلفة بـ `node:assert/strict`.",
          en: "Write `assertCsrfValid(reqMeta, sessionCsrf, allowedOrigins)` allowing safe methods (`GET`/`HEAD`/`OPTIONS`) while requiring both an allow-listed `Origin` and constant-time matching `X-CSRF-Token` for `POST`/`PUT`/`PATCH`/`DELETE`, throwing `CSRF_FORBIDDEN` on failure. Test four distinct cases with `node:assert/strict`.",
        },
        requirements: {
          ar: [
            "اسمح بطلبات `GET` و`HEAD` و`OPTIONS` دون اشتراط رمز CSRF.",
            "ارفض الطلب المُغيِّر إذا غاب `Origin` أو كان من موقع غير مدرج في `allowedOrigins`.",
            "قارن الرموز باستخدام `crypto.timingSafeEqual` مع فحص طول المخزن المؤقت أولًا.",
          ],
          en: [
            "Permit `GET`, `HEAD`, and `OPTIONS` without requiring a CSRF header.",
            "Reject mutating requests when `Origin` is missing or untrusted.",
            "Compare tokens using `crypto.timingSafeEqual` with a prior byte-length check.",
          ],
        },
        hint: {
          ar: "استخدم `Buffer.from(token, \"utf8\")` لكل من الرمز المرسل والمتوقع، وتأكد من عدم قبول رمز فارغ.",
          en: "Convert both provided and expected tokens via `Buffer.from(token, \"utf8\")` and reject empty tokens immediately.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";
import { randomBytes, timingSafeEqual } from "node:crypto";

const SAFE_HTTP_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export function assertCsrfValid(
  reqMeta: { method: string; origin?: string; csrfHeader?: string },
  sessionCsrf: string,
  allowedOrigins: ReadonlySet<string>,
): void {
  if (SAFE_HTTP_METHODS.has(reqMeta.method.toUpperCase())) {
    return;
  }

  if (!reqMeta.origin || !allowedOrigins.has(reqMeta.origin)) {
    throw new Error("CSRF_FORBIDDEN: untrusted origin");
  }

  if (!reqMeta.csrfHeader || !sessionCsrf) {
    throw new Error("CSRF_FORBIDDEN: missing csrf token");
  }

  const a = Buffer.from(reqMeta.csrfHeader, "utf8");
  const b = Buffer.from(sessionCsrf, "utf8");
  if (a.byteLength !== b.byteLength || !timingSafeEqual(a, b)) {
    throw new Error("CSRF_FORBIDDEN: token mismatch");
  }
}

const allowed = new Set(["https://academy.example.com"]);
const token = randomBytes(32).toString("base64url");

assert.doesNotThrow(() => assertCsrfValid({ method: "GET" }, token, allowed));
assert.doesNotThrow(() =>
  assertCsrfValid(
    { method: "POST", origin: "https://academy.example.com", csrfHeader: token },
    token,
    allowed,
  ),
);
assert.throws(
  () =>
    assertCsrfValid(
      { method: "POST", origin: "https://evil.example.net", csrfHeader: token },
      token,
      allowed,
    ),
  /CSRF_FORBIDDEN/,
);
assert.throws(
  () =>
    assertCsrfValid(
      { method: "DELETE", origin: "https://academy.example.com", csrfHeader: "wrong" },
      token,
      allowed,
    ),
  /CSRF_FORBIDDEN/,
);
console.log("All 4 CSRF guard assertions passed.");`,
          explanation: {
            ar: "يغطي الاختبار السماح بـ `GET`، وقبول `POST` الموثوق، ورفض `Origin` خبيث حتى لو عرف الرمز، ورفض `DELETE` برمز غير مطابق.",
            en: "Tests safe `GET` passthrough, valid `POST`, rejected foreign `Origin`, and rejected mismatched CSRF token on `DELETE`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جزّئ كلمات المرور دائمًا بـ `crypto.scrypt` غير المتزامن مع ملح عشوائي 16 بايت لكل مستخدم وقارن الناتج بـ `crypto.timingSafeEqual`.",
      "دوّر معرّف الجلسة فور تسجيل الدخول وتغيير كلمة المرور لإحباط هجمات تثبيت الجلسة (Session Fixation)، وخزّن تجزئة المعرّف في الخادم.",
      "لا تحفظ الجلسات في `localStorage`؛ استخدم كوكي `__Host-sid` بسمات `HttpOnly` و`Secure` و`SameSite=Lax` و`Path=/`.",
      "احمِ كل مسار مُغيِّر للحالة (`POST`/`PUT`/`PATCH`/`DELETE`) بالتحقق من `Origin` ورمز `X-CSRF-Token` المربوط بالجلسة.",
      "طبّق تحديد معدل محاولات الدخول (`429 Too Many Requests`) ووحّد رسالة فشل المصادقة لمنع القوة الغاشمة وكشف الحسابات.",
    ],
    takeawaysEn: [
      "Hash passwords with async `crypto.scrypt` and a unique 16-byte random salt per user, verifying with `crypto.timingSafeEqual`.",
      "Rotate session IDs immediately on login and privilege changes to defeat session fixation, storing only the token hash server-side.",
      "Never store session secrets in `localStorage`; issue `__Host-sid` cookies with `HttpOnly`, `Secure`, `SameSite=Lax`, and `Path=/`.",
      "Defend every mutating route (`POST`/`PUT`/`PATCH`/`DELETE`) against CSRF using strict `Origin` checks and a session-bound `X-CSRF-Token`.",
      "Enforce login rate limiting (`429 Too Many Requests`) with uniform failure messages to block brute-force and account enumeration.",
    ],
    glossary: [
      {
        term: "scrypt",
        definition: {
          ar: "دالة اشتقاق مفاتيح مُكلِفة للذاكرة والمعالج مدمجة في `node:crypto` ومصممة لمقاومة كسر كلمات المرور عبر GPU وASIC.",
          en: "A memory-hard key derivation function built into `node:crypto`, engineered to resist GPU/ASIC password cracking.",
        },
      },
      {
        term: "Session Fixation",
        definition: {
          ar: "هجوم يفرض فيه المهاجم معرّف جلسة معروفًا على الضحية قبل تسجيل الدخول ثم يستولي على الجلسة إذا لم يقم الخادم بتدوير المعرّف.",
          en: "An attack where an adversary sets a known session ID before login and hijacks the account if the server fails to rotate the ID.",
        },
      },
      {
        term: "HttpOnly & __Host- Cookie",
        definition: {
          ar: "ضوابط متصفح تمنع JavaScript من قراءة الكوكي (`HttpOnly`) وتفرض HTTPS و`Path=/` ونطاق المضيف فقط (`__Host-`).",
          en: "Browser cookie defenses blocking JavaScript access (`HttpOnly`) and enforcing HTTPS, `Path=/`, and host-only scope (`__Host-`).",
        },
      },
      {
        term: "CSRF (Cross-Site Request Forgery)",
        definition: {
          ar: "هجوم يستغل إرسال المتصفح التلقائي للكوكيز لتنفيذ إجراءات غير مصرح بها من موقع خارجي نيابةً عن المستخدم المسجّل.",
          en: "An attack abusing automatic browser cookie attachment to trigger unauthorized state-changing requests from a third-party site.",
        },
      },
      {
        term: "Constant-Time Comparison (timingSafeEqual)",
        definition: {
          ar: "مقارنة مخزنين مؤقتين في زمن ثابت بغض النظر عن موضع أول بايت مختلف لإغلاق هجمات التوقيت الجانبية.",
          en: "Comparing two equal-length buffers in fixed time regardless of mismatch position to prevent timing side-channel leaks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — End-to-end scrypt auth, session rotation, hardened cookies, and CSRF check
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";

function scryptAsync(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, { N: 16_384, r: 8, p: 1 }, (err, key) =>
      err ? reject(err) : resolve(key),
    );
  });
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const key = await scryptAsync(password, salt);
  return \`scrypt$\${salt.toString("hex")}$\${key.toString("hex")}\`;
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [, saltHex, keyHex] = stored.split("$");
  if (!saltHex || !keyHex) return false;
  const derived = await scryptAsync(password, Buffer.from(saltHex, "hex"));
  const expected = Buffer.from(keyHex, "hex");
  return derived.byteLength === expected.byteLength && timingSafeEqual(derived, expected);
}

const sessions = new Map<string, { userId: string; csrfToken: string }>();
const digest = (raw: string) => createHash("sha256").update(raw).digest("hex");

// 1. Register & verify password
const storedHash = await hashPassword("Sanad-Academy-2026!");
const passwordOk = await verifyPassword("Sanad-Academy-2026!", storedHash);

// 2. Rotate pre-login session ID to defeat session fixation
const preLoginToken = randomBytes(32).toString("base64url");
sessions.set(digest(preLoginToken), { userId: "anonymous", csrfToken: "old" });

if (!passwordOk) throw new Error("Invalid credentials");
sessions.delete(digest(preLoginToken));

const newSessionToken = randomBytes(32).toString("base64url");
const csrfToken = randomBytes(32).toString("base64url");
sessions.set(digest(newSessionToken), { userId: "user-42", csrfToken });

// 3. Emit hardened Set-Cookie header (never log raw session tokens in real production logs)
const setCookie = \`__Host-sid=<redacted>; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=28800\`;

// 4. Verify CSRF on mutating POST
const session = sessions.get(digest(newSessionToken));
const csrfValid =
  session !== undefined &&
  timingSafeEqual(Buffer.from(csrfToken), Buffer.from(session.csrfToken));

console.log({
  passwordOk,
  oldSessionInvalidated: !sessions.has(digest(preLoginToken)),
  setCookieFormat: setCookie,
  csrfValid,
});`,
    quiz: [
      {
        questionAr:
          "لماذا يُمنع استخدام `SHA-256` العادي لتخزين كلمات مرور المستخدمين، ويُستخدم بدلًا منه `crypto.scrypt` مع ملح فريد لكل مستخدم؟",
        questionEn:
          "Why is plain `SHA-256` unsuitable for storing user passwords compared to `crypto.scrypt` with a unique per-user salt?",
        optionsAr: [
          "لأن `SHA-256` قابل للعكس رياضيًا بسهولة عبر دالة `decrypt`",
          "لأن `SHA-256` سريع جدًا على بطاقات GPU مما يسهّل كسر الكلمات بالقوة الغاشمة، بينما `scrypt` مُكلِف للذاكرة والملح يمنع جداول القوس قزح",
          "لأن `SHA-256` غير متوفر في `node:crypto`",
          "لأن `scrypt` يُنتج نصًا أقصر يمكن تخزينه في المتصفح",
        ],
        optionsEn: [
          "Because `SHA-256` is mathematically reversible via a `decrypt` function",
          "Because `SHA-256` is extremely fast on GPUs enabling rapid brute-force cracking, whereas `scrypt` is memory-hard and per-user salts defeat rainbow tables",
          "Because `SHA-256` is unavailable in `node:crypto`",
          "Because `scrypt` produces shorter strings suitable for browser storage",
        ],
        answer: 1,
        explanationAr:
          "صُمم `SHA-256` للسرعة القصوى في التحقق من سلامة الملفات لا لكلمات المرور؛ أما `scrypt` فيفرض كلفة عالية في الذاكرة والمعالج لكل محاولة، والملح العشوائي الفريد يمنع مطابقة الكلمات المتشابهة أو الجداول المحسوبة مسبقًا.",
        explanationEn:
          "`SHA-256` optimizes for maximum hashing speed, making offline GPU cracking trivial; `scrypt` enforces memory-hard cost per guess, and unique per-user salts neutralize rainbow tables.",
      },
      {
        questionAr:
          "ما الغرض الأمني المباشر من تدوير معرّف الجلسة (Session ID Rotation) فور نجاح تسجيل الدخول؟",
        questionEn:
          "What is the direct security purpose of rotating the session ID immediately upon successful login?",
        optionsAr: [
          "تقليل حجم استجابة JSON بنسبة 50%",
          "إحباط هجوم تثبيت الجلسة (Session Fixation) بحيث لا يستطيع المهاجم استغلال معرّف جلسة زرعه قبل المصادقة",
          "تفعيل ضغط gzip على ترويسات HTTP",
          "السماح بقراءة الكوكي عبر `document.cookie`",
        ],
        optionsEn: [
          "Shrinking JSON response sizes by 50%",
          "Defeating session fixation so an attacker cannot hijack a session ID planted prior to authentication",
          "Enabling gzip compression on HTTP headers",
          "Allowing `document.cookie` to read the session token",
        ],
        answer: 1,
        explanationAr:
          "حذف الجلسة السابقة وتوليد معرّف عشوائي جديد لحظة تسجيل الدخول يُبطل أي معرّف جلسة قد يكون المهاجم قد ثبّته مسبقًا في متصفح الضحية.",
        explanationEn:
          "Invalidating the pre-login session ID and minting a fresh random ID ensures any session token pre-planted by an attacker becomes useless after login.",
      },
      {
        questionAr:
          "أي مجموعة سمات كوكي توفر الحماية الصحيحة ضد سرقة XSS والتنصت على الشبكة وتثبيت النطاقات الفرعية؟",
        questionEn:
          "Which combination of cookie attributes protects against XSS token theft, cleartext sniffing, and subdomain cookie tossing?",
        optionsAr: [
          "تخزين الرمز في `localStorage` مع ترويسة `X-Token`",
          "`__Host-sid` مع `HttpOnly` و`Secure` و`SameSite=Lax` و`Path=/` (دون `Domain`)",
          "`sid` مع `Domain=.example.com` و`SameSite=None` دون `HttpOnly`",
          "`sid` مع `Max-Age=99999999` دون `Secure`",
        ],
        optionsEn: [
          "Storing the session token in `localStorage` and sending `X-Token`",
          "`__Host-sid` with `HttpOnly`, `Secure`, `SameSite=Lax`, and `Path=/` (no `Domain`)",
          "`sid` with `Domain=.example.com` and `SameSite=None` without `HttpOnly`",
          "`sid` with `Max-Age=99999999` and no `Secure` flag",
        ],
        answer: 1,
        explanationAr:
          "`HttpOnly` يمنع JavaScript من قراءة الكوكي، و`Secure` يلزمه بـ HTTPS، و`SameSite=Lax` يحد من CSRF، وبادئة `__Host-` مع `Path=/` ودون `Domain` تمنع النطاقات الفرعية من حقن كوكيز مزيفة.",
        explanationEn:
          "`HttpOnly` blocks JS reads, `Secure` enforces HTTPS, `SameSite=Lax` mitigates cross-site CSRF, and the `__Host-` prefix with `Path=/` and no `Domain` blocks subdomain cookie tossing.",
      },
      {
        questionAr:
          "كيف ينبغي حماية مسارات `POST` و`PUT` و`DELETE` المُصادَق عليها بالكوكيز ضد هجمات `CSRF`؟",
        questionEn:
          "How should cookie-authenticated `POST`, `PUT`, and `DELETE` endpoints be protected against CSRF?",
        optionsAr: [
          "بالاعتماد على ترويسة `User-Agent` فقط",
          "بالتحقق من ترويسة `Origin` ضد قائمة النطاقات الموثوقة ومطابقة رمز `X-CSRF-Token` المربوط بالجلسة باستخدام `timingSafeEqual`",
          "بتحويل جميع عمليات التعديل والحذف إلى طلبات `GET`",
          "بتعطيل `HttpOnly` حتى يتحقق الخادم من `document.cookie`",
        ],
        optionsEn: [
          "By inspecting the `User-Agent` header alone",
          "By validating the `Origin` header against trusted origins and verifying a session-bound `X-CSRF-Token` using `timingSafeEqual`",
          "By moving all mutations and deletes onto `GET` endpoints",
          "By disabling `HttpOnly` so the server can read `document.cookie`",
        ],
        answer: 1,
        explanationAr:
          "التحقق المزدوج من `Origin` ورمز CSRF المربوط بالجلسة عبر مقارنة ثابتة الزمن يشكّل دفاعًا متينًا بجانب `SameSite=Lax`، في حين أن تنفيذ تعديلات عبر `GET` يضاعف خطر CSRF.",
        explanationEn:
          "Combining strict `Origin` allow-listing with constant-time verification of a session-bound `X-CSRF-Token` layers strong CSRF defense alongside `SameSite=Lax`.",
      },
    ],
  },
  {
    slug: "nodejs-crypto-hashing-secrets",
    titleAr: "التشفير في node:crypto والتوقيع والرموز الآمنة",
    titleEn: "Cryptography in node:crypto, HMAC signing, and secret management",
    summaryAr:
      "استخدام واجهات `node:crypto` القياسية في Node.js 22 LTS بصورة آمنة: التوليد العشوائي المشفّر (`randomBytes` و`randomInt` و`randomUUID`) مقابل `Math.random()`، وتوقيع والتحقق من الـ Webhooks عبر `HMAC-SHA256` مع حماية ضد إعادة التشغيل ومقارنة ثابتة الزمن بـ `timingSafeEqual`، والتشفير المُصادَق عليه `AES-256-GCM` بمتجهات ابتدائية (`IV`) فريدة وبيانات مصادقة إضافية (`AAD`)، وتدوير المفاتيح ومنع اختراع التشفير المخصص أو تسجيل الأسرار.",
    summaryEn:
      "Applying standard `node:crypto` primitives safely in Node.js 22 LTS: cryptographically secure randomness (`randomBytes`, `randomInt`, `randomUUID`) versus `Math.random()`; `HMAC-SHA256` webhook signing and replay-resistant verification with `timingSafeEqual`; authenticated encryption with `AES-256-GCM`, unique 96-bit IVs, and `AAD`; and disciplined key rotation without rolling custom cryptography or logging secrets.",
    duration: "115 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/crypto.html",
    prerequisitesAr: [
      "إلمام بنظام الوحدات ESM وبادئة `node:` والتعامل مع `Buffer` والترميزات (`hex`, `base64url`, `utf8`).",
      "فهم أساسيات المصادقة وملفات البيئة (`process.env`) وبناء واجهات HTTP.",
    ],
    prerequisitesEn: [
      "Comfort with Node.js ESM (`node:` built-in specifiers), `Buffer`, and encodings (`hex`, `base64url`, `utf8`).",
      "Understanding of backend authentication, `process.env` configuration, and HTTP webhook receivers.",
    ],
    objectivesAr: [
      "التمييز الدقيق بين العشوائية غير المشفّرة (`Math.random()`) ومولّد الأعداد العشوائية المشفّر CSPRNG (`randomBytes`، `randomInt`، `randomUUID`).",
      "توقيع رسائل الـ Webhooks والتحقق من أصالتها وسلامتها باستخدام `HMAC-SHA256` ونافذة زمنية لمنع هجمات الإعادة (Replay) ومقارنة `timingSafeEqual`.",
      "تنفيذ التشفير المُصادَق عليه (AEAD) عبر `AES-256-GCM` مع توليد `IV` عشوائي فريد بطول 12 بايت وربط `AAD` والتحقق من `AuthTag`.",
      "تطبيق تدوير المفاتيح عبر معرّفات الإصدار (`v1`, `v2`) دون فقدان القدرة على فك تشفير السجلات القديمة.",
      "الالتزام التام بقاعدة عدم اختراع خوارزميات تشفير مخصصة وعدم تسريب أي مفاتيح أو أسرار في الشيفرة أو السجلات.",
    ],
    objectivesEn: [
      "Distinguish non-cryptographic `Math.random()` from OS-backed CSPRNG primitives (`randomBytes`, `randomInt`, `randomUUID`).",
      "Sign and verify webhooks using `HMAC-SHA256` over raw request bytes with replay-window timestamp checks and `timingSafeEqual`.",
      "Implement Authenticated Encryption with Associated Data (`AES-256-GCM`) using unique 12-byte IVs, `AAD` binding, and `AuthTag` validation.",
      "Support zero-downtime key rotation using versioned key rings (`v1`, `v2`).",
      "Uphold core cryptographic hygiene: never roll custom crypto, never commit keys to Git, and scrub secrets from all logs.",
    ],
    explanationAr: [
      "يوفّر Node.js 22 LTS وحدة **`node:crypto`** المبنية فوق مكتبة OpenSSL القياسية والمُدقَّقة عالميًا، مما يمنحك جميع اللبنات التشفيرية الموثوقة دون الحاجة لتبعيات خارجية مشبوهة أو كتابة خوارزميات مخصصة. وأول لبنة في أي نظام آمن هي **العشوائية التشفيرية الحقيقية (CSPRNG)**: فدالة `Math.random()` مصممة للمحاكاة السريعة فقط وتعتمد في محرك V8 على خوارزمية `xorshift128+` القابلة للتنبؤ إذا رصد المهاجم بضع مخرجات متتالية؛ ولذلك يُحظَر استخدامها نهائيًا لرموز إعادة تعيين كلمة المرور أو مفاتيح API أو الـ IVs، ويجب استبدالها بـ `crypto.randomBytes` أو `crypto.randomInt` أو `crypto.randomUUID` المستمدة من مصدر الإنتروبيا في نواة نظام التشغيل.",
      "عند استقبال إشعارات خارجية (Webhooks) من بوابات الدفع أو خدمات Git، كيف تتأكد أن الطلب صدر فعلًا من الخدمة الموثوقة ولم يُعبَث بحمولته أثناء النقل؟ هنا نستخدم رمز مصادقة الرسالة **`HMAC-SHA256`** بمفتاح سري مشترك على البايتات الخام لجسم الطلب (`rawBody`) مسبوقًا بالطابع الزمني (`${timestamp}.${rawBody}`). يضمن الـ HMAC سلامة الرسالة ومصدرها ويحمي من هجمات تمديد الطول (Length-Extension Attacks)، وتمنع النافذة الزمنية (مثل 5 دقائق) هجمات إعادة الإرسال (Replay Attacks)، وتغلق المقارنة عبر **`crypto.timingSafeEqual`** أي تسرب زمني.",
      "أما عندما تحتاج لتشفير بيانات حساسة قابلة للاسترجاع في قاعدة البيانات (مثل مفاتيح OAuth أو أسرار التكامل للعملاء)، فإن التشفير غير المُصادَق عليه (مثل `AES-ECB` أو `AES-CBC` وحده) يظل عرضة لتعديل النص المشفر وهجمات Oracle. المعيار الحديث هو **التشفير المُصادَق عليه مع بيانات مرتبطة (AEAD)** عبر **`AES-256-GCM`**. يوفر هذا الوضع السرية والسلامة معًا بفضل وسم المصادقة (`AuthTag`)، كما يتيح ربط سياق السجل عبر **`AAD`** (مثل معرّف المستخدم أو اسم الحقل) لمنع نقل النص المشفر من صف إلى آخر. والشرط الذهبي المطلق لـ GCM هو **عدم إعادة استخدام المتجه الابتدائي (`IV` بطول 12 بايت) مع المفتاح نفسه مطلقًا**.",
      "وأخيرًا، فإن أقوى خوارزمية تشفير في العالم تنهار فورًا إذا أُسيئت إدارة مفاتيحها. وفق مبدأ كيركهوفس (Kerckhoffs's Principle)، يجب ألا تخترع تشفيرًا مخصصًا أبدًا (لا XOR ولا Base64 ولا خلط أحرف). تُحمَّل مفاتيح HMAC وAES من متغيرات البيئة أو مدير أسرار (KMS/Vault)، وتُوسَم كل حمولة مشفرة برقم إصدار المفتاح (`v1`, `v2`) لتمكين **تدوير المفاتيح** دون توقف، وتُنقَّى السجلات والتقارير من أي سر أو توقيع أو رمز قبل كتابتها.",
    ],
    explanationEn: [
      "Node.js 22 LTS exposes **`node:crypto`**, backed by the globally audited OpenSSL library, delivering battle-tested cryptographic primitives with zero external packages. Every security mechanism starts with **cryptographically secure randomness (CSPRNG)**: V8's `Math.random()` uses a fast non-cryptographic PRNG (`xorshift128+`) whose state can be inferred from a handful of observed outputs. Never use `Math.random()` for tokens, reset links, OTPs, or IVs—always use `crypto.randomBytes`, `crypto.randomInt`, or `crypto.randomUUID` sourced from OS kernel entropy.",
      "When your backend receives webhooks from payment processors or external platforms, you must prove both authenticity and integrity before acting. Compute an **`HMAC-SHA256`** digest over the exact raw request bytes (`rawBody`) prefixed with a timestamp (`${timestamp}.${rawBody}`). HMAC defeats length-extension attacks inherent to naive `SHA-256(secret + msg)`, a strict timestamp window (for example ±300 seconds) blocks replay attacks, and **`crypto.timingSafeEqual`** eliminates signature timing side-channels.",
      "When encrypting sensitive data that must later be decrypted (such as customer OAuth refresh tokens or integration secrets at rest), unauthenticated modes (`AES-ECB` or bare `AES-CBC`) allow ciphertext tampering and padding-oracle attacks. The modern standard is **Authenticated Encryption with Associated Data (AEAD)** via **`AES-256-GCM`**, providing confidentiality and integrity simultaneously via an authentication tag (`AuthTag`) plus context binding through **`AAD`** (preventing ciphertext swapping between users or columns). Its non-negotiable invariant: **never reuse a 12-byte (96-bit) IV/nonce with the same key**.",
      "Even mathematically sound ciphers fail when key management is sloppy. Never invent custom encryption or obfuscation schemes. Load HMAC and AES keys strictly from runtime environment variables or a KMS/Vault, tag encrypted records with a key version (`v1`, `v2`) to enable seamless **key rotation**, and sanitize structured logs so keys, tokens, and decrypted secrets are never emitted.",
    ],
    sections: [
      {
        title: {
          ar: "العشوائية التشفيرية: `randomBytes` و`randomInt` و`randomUUID` مقابل `Math.random()`",
          en: "Cryptographic randomness: `randomBytes`, `randomInt`, and `randomUUID` vs `Math.random()`",
        },
        paragraphs: {
          ar: [
            "يقع كثير من المبتدئين في خطأ توليد رموز التحقق أو روابط استعادة كلمة المرور عبر `Math.random().toString(36)`؛ وهو خطأ حرج لأن مخرجات `Math.random()` مترابطة رياضيًا ويمكن التنبؤ بالقيم التالية منها. كذلك عند توليد أرقام تحقق قصيرة (OTP من 6 أرقام)، لا تستخدم باقي القسمة `buf.readUInt32BE() % 1_000_000` لأنه يخلق انحيازًا إحصائيًا (Modulo Bias)؛ بل استخدم `crypto.randomInt(100_000, 1_000_000)` المدمجة في Node.js والمُصممة لتكون خالية من الانحياز.",
            "للرموز المُبهمة مثل مفاتيح API وروابط التفعيل ومعرّفات الجلسات، يُعد `randomBytes(32).toString(\"base64url\")` (256 بت من الإنتروبيا) معيارًا صناعيًا آمنًا ومناسبًا للروابط وترويسات HTTP دون أحرف `+` أو `/` أو `=`.",
          ],
          en: [
            "Generating password-reset links or API tokens with `Math.random().toString(36)` is a severe vulnerability because `Math.random()` outputs are predictable. Similarly, generating numeric OTP codes via naive modulo arithmetic (`uint32 % 1_000_000`) introduces modulo bias; use Node.js's built-in `crypto.randomInt(min, max)` instead, which performs rejection sampling for uniform distribution.",
            "For opaque bearer tokens, verification links, and session IDs, `randomBytes(32).toString(\"base64url\")` delivers 256 bits of CSPRNG entropy in a compact URL-safe encoding with no `+`, `/`, or `=` padding.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { randomBytes, randomInt, randomUUID } from "node:crypto";

/**
 * Generates an opaque, URL-safe token with 256 bits of cryptographic entropy.
 */
export function generateOpaqueToken(byteLength = 32): string {
  if (!Number.isInteger(byteLength) || byteLength < 16) {
    throw new RangeError("Security tokens require at least 16 bytes (128 bits) of entropy.");
  }
  return randomBytes(byteLength).toString("base64url");
}

/**
 * Generates an unbiased 6-digit numeric verification code using CSPRNG rejection sampling.
 */
export function generateNumericOtp(): string {
  return String(randomInt(0, 1_000_000)).padStart(6, "0");
}

/**
 * Generates a standard RFC 4122 v4 UUID for request/entity correlation IDs.
 */
export function generateCorrelationId(): string {
  return randomUUID();
}

console.log({
  tokenLength: generateOpaqueToken().length,
  otpSampleFormat: /^\\d{6}$/.test(generateNumericOtp()),
  correlationId: generateCorrelationId(),
});`,
          explanation: {
            ar: "يوضح المثال الاختيار الدقيق لكل أداة CSPRNG في `node:crypto`: `randomBytes(32)` للرموز السرية عالية الإنتروبيا، و`randomInt` لرموز OTP دون انحياز، و`randomUUID` لمعرّفات التتبع والموارد.",
            en: "Demonstrates choosing the right `node:crypto` CSPRNG primitive for each job: `randomBytes(32)` for high-entropy secrets, `randomInt` for unbiased numeric codes, and `randomUUID` for correlation IDs.",
          },
          expectedOutput:
            "{ tokenLength: 43, otpSampleFormat: true, correlationId: '<uuid-v4>' }",
        },
        table: {
          title: {
            ar: "مقارنة مولدات العشوائية في JavaScript وNode.js 22",
            en: "Comparing randomness primitives in JavaScript and Node.js 22",
          },
          headers: {
            ar: ["الدالة", "آمن تشفيريًا (CSPRNG)؟", "الاستخدام الصحيح"],
            en: ["Function", "Cryptographically secure?", "Approved use cases"],
          },
          rows: [
            {
              cellsAr: ["`Math.random()`", "لا (قابل للتنبؤ)", "الرسوميات، الترتيب العشوائي غير الأمني، عينات الاختبار غير الحساسة فقط"],
              cellsEn: ["`Math.random()`", "No (predictable PRNG)", "Animations, non-security jitter, and non-sensitive UI effects only"],
            },
            {
              cellsAr: ["`crypto.randomBytes(32)`", "نعم (إنتروبيا النواة)", "معرّفات الجلسات، رموز CSRF، مفاتيح API، أملاح التجزئة، و`IV`"],
              cellsEn: ["`crypto.randomBytes(32)`", "Yes (OS kernel CSPRNG)", "Session IDs, CSRF tokens, API keys, password salts, and IVs"],
            },
            {
              cellsAr: ["`crypto.randomInt(min, max)`", "نعم (دون Modulo Bias)", "رموز التحقق الرقمية (OTP) والاختيار العشوائي الأمني"],
              cellsEn: ["`crypto.randomInt(min, max)`", "Yes (bias-free CSPRNG)", "Numeric OTP codes and security-sensitive random selection"],
            },
            {
              cellsAr: ["`crypto.randomUUID()`", "نعم (UUID v4)", "معرّفات الكيانات وطلبات التتبع `request_id`"],
              cellsEn: ["`crypto.randomUUID()`", "Yes (RFC 4122 v4)", "Entity identifiers and `request_id` correlation tokens"],
            },
          ],
        },
      },
      {
        title: {
          ar: "توقيع والتحقق من Webhooks عبر `HMAC-SHA256` و`timingSafeEqual`",
          en: "Signing and verifying webhooks with `HMAC-SHA256` and `timingSafeEqual`",
        },
        paragraphs: {
          ar: [
            "عند التحقق من توقيع Webhook وارد، يجب حساب `HMAC-SHA256` على **البايتات الخام لجسم الطلب (`Buffer`)** كما وصلت من الشبكة، وليس بعد `JSON.parse` ثم `JSON.stringify`؛ لأن أي اختلاف بسيط في المسافات أو ترتيب المفاتيح يُغيّر البصمة ويُفشل التحقق. كما يجب تضمين الطابع الزمني `timestamp` داخل النص الموقّع (`${timestamp}.${rawBody}`) وفحص ألا يتجاوز الفارق الزمني 5 دقائق لإحباط هجمات إعادة الإرسال (Replay Attacks).",
            "قارن التوقيع المتوقع والتوقيع القادم في الترويسة عبر `crypto.timingSafeEqual` على مخزنين مؤقتين بالترميز الثنائي (`Buffer.from(..., \"hex\")`) بعد التأكد الصريح من تطابق طولهما وصحة تنسيق الـ hex، حتى لا يتسبب طول مختلف في رمي `RangeError` يكشف تفاصيل داخلية.",
          ],
          en: [
            "Webhook verification must compute `HMAC-SHA256` over the **exact raw request bytes (`Buffer`)** read from the socket—never over a re-serialized `JSON.stringify(JSON.parse(body))`, where whitespace or key order changes break the signature. Include the request timestamp inside the signed payload (`${timestamp}.${rawBody}`) and enforce a tight tolerance window (e.g., ±300 seconds) to block replay attacks.",
            "Compare the computed digest and incoming signature header with `crypto.timingSafeEqual` on decoded binary buffers (`Buffer.from(..., \"hex\")`), validating hex format and identical byte lengths first so mismatched inputs return `false` cleanly instead of throwing `RangeError`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { createHmac, timingSafeEqual } from "node:crypto";

const HEX_64_REGEX = /^[0-9a-f]{64}$/i;

export function signWebhook(
  rawBody: Buffer,
  timestampSec: number,
  webhookSecret: string,
): string {
  const hmac = createHmac("sha256", webhookSecret);
  hmac.update(\`\${timestampSec}.\`);
  hmac.update(rawBody);
  return hmac.digest("hex");
}

export function verifyWebhookSignature(params: {
  rawBody: Buffer;
  timestampHeader: string | undefined;
  signatureHeader: string | undefined;
  webhookSecret: string;
  nowSec?: number;
  maxSkewSec?: number;
}): boolean {
  const nowSec = params.nowSec ?? Math.floor(Date.now() / 1000);
  const maxSkewSec = params.maxSkewSec ?? 300;

  if (!params.timestampHeader || !params.signatureHeader) {
    return false;
  }

  const timestampSec = Number(params.timestampHeader);
  if (!Number.isInteger(timestampSec) || Math.abs(nowSec - timestampSec) > maxSkewSec) {
    // Reject missing, malformed, expired, or far-future timestamps (replay defense)
    return false;
  }

  const providedHex = params.signatureHeader.startsWith("sha256=")
    ? params.signatureHeader.slice("sha256=".length)
    : params.signatureHeader;

  if (!HEX_64_REGEX.test(providedHex)) {
    return false;
  }

  const expectedHex = signWebhook(params.rawBody, timestampSec, params.webhookSecret);
  const providedBuf = Buffer.from(providedHex, "hex");
  const expectedBuf = Buffer.from(expectedHex, "hex");

  return (
    providedBuf.byteLength === expectedBuf.byteLength &&
    timingSafeEqual(providedBuf, expectedBuf)
  );
}`,
          explanation: {
            ar: "يوقّع المثال الطابع الزمني والبايتات الخام بـ `HMAC-SHA256`، ويرفض أي طلب خارج نافذة ±300 ثانية أو بترويسة غير صالحة، ثم يجري مقارنة ثابتة الزمن بـ `timingSafeEqual`.",
            en: "Signs `${timestamp}.${rawBody}` with `HMAC-SHA256`, enforces a ±300-second replay window, validates 64-character hex formatting, and verifies the digest in constant time via `timingSafeEqual`.",
          },
          expectedOutput:
            "Valid fresh signature -> true; tampered body, stale timestamp, or altered byte -> false.",
        },
      },
      {
        title: {
          ar: "التشفير المُصادَق عليه `AES-256-GCM` بـ `IV` فريد وبيانات مصادقة `AAD`",
          en: "Authenticated encryption with `AES-256-GCM`, unique IVs, and `AAD`",
        },
        paragraphs: {
          ar: [
            "يستخدم `AES-256-GCM` مفتاحًا سريًا بطول **32 بايت (256 بت)** ومتجهًا ابتدائيًا عشوائيًا فريدًا **`IV` بطول 12 بايت (96 بت)** لكل عملية تشفير منفردة، ويُنتج إلى جانب النص المشفّر وسم مصادقة **`AuthTag` بطول 16 بايت**. عند فك التشفير، إذا تغيّر بت واحد فقط في النص المشفر أو الـ `IV` أو الـ `AuthTag` أو البيانات المصادق عليها `AAD`، تفشل `decipher.final()` فورًا برمي استثناء ولا تُعيد أي نص مفكوك.",
            "يوفّر **`AAD` (Additional Authenticated Data)** حماية معمارية بالغة القيمة: بتمرير سياق السجل (مثل `tenant:42:oauth_token`) في `setAAD(...)`، تضمن أن المهاجم الذي يملك وصولًا للقاعدة لا يستطيع نسخ النص المشفر من سجل مستخدم آخر ولصقه في سجله الخاص، لأن `AAD` لن يتطابق عند فك التشفير.",
          ],
          en: [
            "`AES-256-GCM` takes a **32-byte (256-bit) key** and a fresh **12-byte (96-bit) random IV** per encryption call, emitting both ciphertext and a **16-byte authentication tag (`AuthTag`)**. During decryption, flipping even a single bit in the ciphertext, IV, `AuthTag`, or `AAD` causes `decipher.final()` to throw immediately without returning unauthenticated plaintext.",
            "Binding **`AAD` (Additional Authenticated Data)** such as `user:<id>:field:<name>` via `setAAD(...)` stops ciphertext-transplantation attacks: even if an attacker copies a valid encrypted blob from one user's row into another's, decryption fails because the authenticated context mismatches.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const AES_ALGO = "aes-256-gcm";
const IV_BYTES = 12; // NIST-recommended 96-bit nonce for GCM
const AUTH_TAG_BYTES = 16;

export function encryptAesGcm(
  plaintext: string,
  key: Buffer,
  aadContext: string,
  keyVersion = "v1",
): string {
  if (key.byteLength !== 32) {
    throw new RangeError("AES-256-GCM requires a 32-byte key.");
  }

  // Fresh 96-bit CSPRNG IV on EVERY single encryption (never reuse IV+key!)
  const iv = randomBytes(IV_BYTES);
  const cipher = createCipheriv(AES_ALGO, key, iv, { authTagLength: AUTH_TAG_BYTES });
  cipher.setAAD(Buffer.from(aadContext, "utf8"));

  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return [
    keyVersion,
    iv.toString("base64url"),
    authTag.toString("base64url"),
    ciphertext.toString("base64url"),
  ].join(".");
}

export function decryptAesGcm(
  envelope: string,
  keyRing: Readonly<Record<string, Buffer>>,
  aadContext: string,
): string {
  const parts = envelope.split(".");
  if (parts.length !== 4) {
    throw new Error("Malformed encrypted envelope.");
  }

  const [version, ivB64, tagB64, ctB64] = parts as [string, string, string, string];
  const key = keyRing[version];
  if (!key || key.byteLength !== 32) {
    throw new Error(\`Unknown or invalid encryption key version: \${version}\`);
  }

  const iv = Buffer.from(ivB64, "base64url");
  const authTag = Buffer.from(tagB64, "base64url");
  const ciphertext = Buffer.from(ctB64, "base64url");

  if (iv.byteLength !== IV_BYTES || authTag.byteLength !== AUTH_TAG_BYTES) {
    throw new Error("Invalid IV or AuthTag length.");
  }

  const decipher = createDecipheriv(AES_ALGO, key, iv, { authTagLength: AUTH_TAG_BYTES });
  decipher.setAAD(Buffer.from(aadContext, "utf8"));
  decipher.setAuthTag(authTag);

  // Throws immediately if ciphertext, IV, authTag, or AAD was tampered with
  const plaintext = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return plaintext.toString("utf8");
}`,
          explanation: {
            ar: "يولّد `encryptAesGcm` متجهًا ابتدائيًا فريدًا بطول 12 بايت لكل تشفير، ويربط `aadContext` ويحفظ رقم إصدار المفتاح (`v1`) لتمكين تدوير المفاتيح لاحقًا، بينما يرفض `decryptAesGcm` أي تلاعب ببايت واحد أو تغيير في السياق.",
            en: "`encryptAesGcm` generates a unique 12-byte IV per call, binds `aadContext`, and prefixes the key version (`v1`) for seamless rotation; `decryptAesGcm` rejects any tampered byte or mismatched context.",
          },
          expectedOutput:
            "Round-trips plaintext cleanly; throws 'Unsupported state or unable to authenticate data' on any tampering or wrong AAD.",
        },
      },
      {
        title: {
          ar: "إدارة الأسرار وتدوير المفاتيح ومنع التشفير المخصص وتسريب السجلات",
          en: "Secret management, key rotation, and never rolling custom crypto or logging secrets",
        },
        paragraphs: {
          ar: [
            "في الإنتاج، تتعرض المفاتيح لضرورة التدوير الدوري (Key Rotation) أو الاستبدال الطارئ عند الشك بتسربها. باستخدام **حلقة مفاتيح مُرقّمة (`KeyRing`)** تقرأ `ENCRYPTION_KEY_V1` و`ENCRYPTION_KEY_V2` من متغيرات البيئة (أو KMS)، تشفّر الكتابات الجديدة بالمفتاح النشط (`v2`) بينما تستمر القراءات في فك تشفير السجلات القديمة (`v1`) بسلاسة ريثما تنتهي مهمة إعادة التشفير التدريجية في الخلفية.",
            "أحد أكثر أسباب تسرب الأسرار شيوعًا في الواقع هو **السجلات المفرطة (Over-logging)**: مثل طباعة `process.env` أو `req.headers` أو جسم طلب المصادقة عند حدوث خطأ. لذلك يجب تمرير جميع الكائنات المُسجَّلة عبر طبقة تنقية صريحة (`redactSecrets`) تستبدل أي حقل حساس (`password`, `secret`, `token`, `authorization`, `cookie`, `apiKey`) بالقيمة الثابتة `\"[REDACTED]\"`.",
          ],
          en: [
            "Production keys must rotate periodically and on incident response without downtime. A **versioned `KeyRing`** loaded from environment variables or a KMS (`ENCRYPTION_KEY_V1`, `ENCRYPTION_KEY_V2`) encrypts new writes with the active version (`v2`) while transparently decrypting older `v1` records until a background re-encryption job completes.",
            "One of the most frequent real-world secret leaks is **over-logging**: dumping `process.env`, `req.headers`, or request payloads during error handling. Route every structured log payload through an explicit redaction layer (`redactSecrets`) that replaces sensitive keys (`password`, `secret`, `token`, `authorization`, `cookie`, `apiKey`) with `\"[REDACTED]\"` before serialization.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `const SENSITIVE_KEY_PATTERN =
  /^(password|passphrase|secret|token|authorization|cookie|set-cookie|apikey|api_key|private_key)$/i;

export function redactForLogs(input: Record<string, unknown>): Record<string, unknown> {
  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      sanitized[key] = "[REDACTED]";
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      sanitized[key] = redactForLogs(value as Record<string, unknown>);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

export function loadAesKeyFromEnv(envVarName: string, env: NodeJS.ProcessEnv = process.env): Buffer {
  const rawHex = env[envVarName];
  if (!rawHex || !/^[0-9a-f]{64}$/i.test(rawHex)) {
    // Report the variable NAME only — never echo rawHex in errors or logs
    throw new Error(\`Environment variable \${envVarName} must be a 64-char hex (32-byte) key.\`);
  }
  return Buffer.from(rawHex, "hex");
}`,
          explanation: {
            ar: "تنقّي `redactForLogs` الكائنات المتداخلة من جميع المفاتيح الحساسة قبل طباعتها في السجلات، وتتحقق `loadAesKeyFromEnv` من طول المفتاح (32 بايت بصيغة hex) دون طباعة قيمته أبدًا في رسالة الخطأ.",
            en: "`redactForLogs` recursively strips sensitive properties before logging, and `loadAesKeyFromEnv` validates a 32-byte hex key strictly from `process.env` without ever echoing its value in exceptions.",
          },
          expectedOutput:
            "Sensitive keys serialize as '[REDACTED]'; missing or malformed env keys fail fast naming only the variable.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "المقارنة ثابتة الزمن ومنع اختراع التشفير المخصص وتسريب الأسرار",
            en: "Constant-time verification, never rolling custom crypto, and zero secret logging",
          },
          body: {
            ar: "لا تخترع أبدًا خوارزمية تشفير أو تجزئة أو إخفاء مخصصة (مثل XOR أو Base64 أو عكس السلاسل)؛ اعتمد حصريًا على بدائيات `node:crypto` القياسية (`scrypt`، `HMAC-SHA256`، `AES-256-GCM`، `randomBytes`، `timingSafeEqual`). قارن كل توقيع ورمز سري بـ `timingSafeEqual`، ولّد `IV` عشوائيًا فريدًا لكل تشفير GCM، ولا تحفظ أي مفتاح في Git ولا تطبعه في السجلات مطلقًا.",
            en: "Never roll custom encryption, hashing, or obfuscation (XOR, Base64, or ad-hoc ciphers); rely exclusively on audited `node:crypto` primitives (`scrypt`, `HMAC-SHA256`, `AES-256-GCM`, `randomBytes`, `timingSafeEqual`). Always verify signatures and secrets in constant time, generate a unique 12-byte IV per GCM encryption, and keep every secret out of Git and logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "إعادة استخدام المتجه الابتدائي (`IV`) مع المفتاح نفسه في `AES-256-GCM`",
          en: "Reusing an IV/nonce with the same key in `AES-256-GCM`",
        },
        body: {
          ar: "تثبيت `IV` ثابت أو اشتقاقه بقيمة متكررة في `AES-256-GCM` يُعد كارثة تشفيرية فورية: يكشف ناتج `XOR` بين النصين الأصليين ويسمح للمهاجم باستعادة مفتاح المصادقة الداخلي وتزوير نصوص مشفرة مقبولة. ولّد دائمًا `randomBytes(12)` جديدًا لكل عملية تشفير.",
          en: "Using a static or repeated IV with the same key in `AES-256-GCM` catastrophically breaks security: it exposes the XOR of both plaintexts and lets an attacker recover the GHASH authentication key to forge arbitrary ciphertexts. Always generate a fresh `randomBytes(12)` IV per encryption.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مقارنة توقيعات HMAC بـ `===` أو استدعاء `timingSafeEqual` دون فحص الأطوال",
          en: "Comparing HMAC signatures with `===` or calling `timingSafeEqual` without checking lengths",
        },
        body: {
          ar: "المقارنة النصية بـ `===` تتوقف عند أول حرف مختلف مما يفتح بابًا لهجمات التوقيت، بينما يرمي `timingSafeEqual(a, b)` استثناء `RangeError` إذا اختلف طول `a` عن `b` مما قد يحوّل ترويسة توقيع قصيرة إلى خطأ `500`. تحقّق من تساوي `byteLength` أولًا ثم استدعِ `timingSafeEqual`.",
          en: "String equality (`===`) short-circuits on the first mismatched byte, leaking timing information; conversely, `timingSafeEqual(a, b)` throws a `RangeError` if buffer lengths differ, turning malformed headers into `500` errors. Always check `a.byteLength === b.byteLength` first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مُتحقّق Webhooks محصّن ضد إعادة التشغيل والتوقيت",
          en: "Exercise 1: Replay-resistant, constant-time HMAC-SHA256 webhook verifier",
        },
        prompt: {
          ar: "اكتب دالتين `createSignedWebhookHeaders(rawBody, secret, nowSec)` و`isValidWebhook(rawBody, headers, secret, nowSec)` تستخدمان `HMAC-SHA256` ونافذة زمنية ±300 ثانية و`timingSafeEqual`. أثبت بـ `node:assert/strict` قبول الطلب الصحيح ورفض: (أ) تعديل حرف واحد في الجسم، (ب) طابع زمني قديم منذ 600 ثانية، (ج) توقيع بطول خاطئ دون رمي استثناء.",
          en: "Write `createSignedWebhookHeaders(rawBody, secret, nowSec)` and `isValidWebhook(rawBody, headers, secret, nowSec)` using `HMAC-SHA256`, a ±300-second replay window, and `timingSafeEqual`. Assert with `node:assert/strict` that valid requests pass while (a) 1-byte body tampering, (b) a 600-second-old timestamp, and (c) a short malformed signature all return `false` without throwing.",
        },
        requirements: {
          ar: [
            "احسب التوقيع على `Buffer` الجسم الخام مسبوقًا بالطابع الزمني.",
            "استخدم `crypto.timingSafeEqual` بعد التحقق من صيغة hex وتساوي الطول.",
            "لا ترمِ `RangeError` عند استقبال توقيع بطول غير قياسي؛ أرجع `false`.",
          ],
          en: [
            "Compute HMAC over the raw body `Buffer` prefixed with the timestamp.",
            "Use `crypto.timingSafeEqual` after validating hex encoding and equal byte lengths.",
            "Return `false` cleanly on wrong-length signatures instead of throwing `RangeError`.",
          ],
        },
        hint: {
          ar: "تحقق من `/^[0-9a-f]{64}$/i.test(sig)` قبل `Buffer.from(sig, \"hex\")`؛ وبذلك تضمن أن المخزن المؤقت دائمًا بطول 32 بايت مطابق لمخرج SHA-256.",
          en: "Validate `/^[0-9a-f]{64}$/i.test(sig)` before `Buffer.from(sig, \"hex\")` so the decoded buffer is guaranteed to be 32 bytes.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export function createSignedWebhookHeaders(
  rawBody: Buffer,
  secret: string,
  nowSec = Math.floor(Date.now() / 1000),
): { "x-webhook-timestamp": string; "x-webhook-signature": string } {
  const sig = createHmac("sha256", secret)
    .update(\`\${nowSec}.\`)
    .update(rawBody)
    .digest("hex");
  return {
    "x-webhook-timestamp": String(nowSec),
    "x-webhook-signature": \`sha256=\${sig}\`,
  };
}

export function isValidWebhook(
  rawBody: Buffer,
  headers: { "x-webhook-timestamp"?: string; "x-webhook-signature"?: string },
  secret: string,
  nowSec = Math.floor(Date.now() / 1000),
): boolean {
  const ts = Number(headers["x-webhook-timestamp"]);
  const rawSig = headers["x-webhook-signature"] ?? "";
  if (!Number.isInteger(ts) || Math.abs(nowSec - ts) > 300) {
    return false;
  }
  const hex = rawSig.startsWith("sha256=") ? rawSig.slice(7) : "";
  if (!/^[0-9a-f]{64}$/i.test(hex)) {
    return false;
  }

  const expectedHex = createHmac("sha256", secret)
    .update(\`\${ts}.\`)
    .update(rawBody)
    .digest("hex");

  const a = Buffer.from(hex, "hex");
  const b = Buffer.from(expectedHex, "hex");
  return a.byteLength === b.byteLength && timingSafeEqual(a, b);
}

const secret = randomBytes(32).toString("hex");
const now = 1_760_000_000;
const body = Buffer.from(JSON.stringify({ event: "invoice.paid", amount: 9900 }), "utf8");
const headers = createSignedWebhookHeaders(body, secret, now);

assert.equal(isValidWebhook(body, headers, secret, now + 10), true);
assert.equal(
  isValidWebhook(Buffer.from(JSON.stringify({ event: "invoice.paid", amount: 100 }), "utf8"), headers, secret, now + 10),
  false,
);
assert.equal(isValidWebhook(body, headers, secret, now + 600), false);
assert.equal(
  isValidWebhook(body, { "x-webhook-timestamp": String(now), "x-webhook-signature": "sha256=abc" }, secret, now),
  false,
);
console.log("Webhook HMAC verification assertions passed.");`,
          explanation: {
            ar: "يثبت الاختبار قبول التوقيع الصالح ضمن النافذة الزمنية، ورفض تعديل الحمولة أو إعادة تشغيل طلب قديم أو تمرير توقيع قصير دون رمي استثناءات غير متوقعة.",
            en: "Verifies valid signature acceptance plus rejection of tampered payloads, stale replays, and short malformed signatures without throwing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تشفير الحقول الحساسة بـ `AES-256-GCM` وتدوير المفاتيح و`AAD`",
          en: "Exercise 2: Field-level `AES-256-GCM` encryption with `AAD` binding and key rotation",
        },
        prompt: {
          ar: "اكتب دالتين `sealField(value, aad, activeVersion, keyRing)` و`openField(envelope, aad, keyRing)` تستخدم كل منهما `AES-256-GCM` مع `IV` عشوائي بطول 12 بايت و`AAD`، ثم أثبت بـ `node:assert/strict` أن: (1) التشفير بـ `v1` يُفكّ بنجاح بعد ترقية المفتاح النشط إلى `v2`، (2) تغيير `aad` يُفشل فك التشفير، (3) تعديل بايت واحد في النص المشفر يُفشل فك التشفير.",
          en: "Implement `sealField(value, aad, activeVersion, keyRing)` and `openField(envelope, aad, keyRing)` using `AES-256-GCM`, unique 12-byte IVs, and `AAD`. Assert with `node:assert/strict` that (1) data sealed with `v1` still decrypts after rotating active writes to `v2`, (2) changing `aad` fails decryption, and (3) tampering with ciphertext fails decryption.",
        },
        requirements: {
          ar: [
            "ولّد `IV` بطول 12 بايت عبر `randomBytes(12)` في كل استدعاء لـ `sealField`.",
            "اربط `aad` في كل من التشفير وفك التشفير عبر `setAAD`.",
            "ادعم حلقة مفاتيح (`v1`, `v2`) بحيث يقرأ `openField` إصدار المفتاح من الغلاف.",
          ],
          en: [
            "Generate a fresh 12-byte IV via `randomBytes(12)` on every `sealField` call.",
            "Bind `aad` via `setAAD` on both cipher and decipher.",
            "Support a versioned `keyRing` (`v1`, `v2`) resolved from the envelope prefix.",
          ],
        },
        hint: {
          ar: "لإثبات كشف التلاعب في الاختبار، فكّ ترميز الجزء الأخير من الغلاف (النص المشفّر) بـ `Buffer.from(..., \"base64url\")` واقلب البت الأول بعملية `^= 0x01` ثم أعد ترميزه وتحقق بـ `assert.throws`.",
          en: "To test tamper detection, decode the ciphertext segment, flip a bit (`buf[0] ^= 0x01`), re-encode, and assert `openField` throws.",
        },
        solution: {
          language: "typescript",
          code: `import assert from "node:assert/strict";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

type KeyRing = Readonly<Record<string, Buffer>>;

export function sealField(
  plaintext: string,
  aad: string,
  activeVersion: string,
  keyRing: KeyRing,
): string {
  const key = keyRing[activeVersion];
  if (!key || key.byteLength !== 32) {
    throw new Error("Active AES-256 key missing or invalid length.");
  }
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  cipher.setAAD(Buffer.from(aad, "utf8"));
  const encrypted = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [
    activeVersion,
    iv.toString("base64url"),
    tag.toString("base64url"),
    encrypted.toString("base64url"),
  ].join(".");
}

export function openField(envelope: string, aad: string, keyRing: KeyRing): string {
  const [version, ivB64, tagB64, ctB64] = envelope.split(".");
  if (!version || !ivB64 || !tagB64 || !ctB64) {
    throw new Error("Invalid envelope format.");
  }
  const key = keyRing[version];
  if (!key || key.byteLength !== 32) {
    throw new Error("Key version not found.");
  }
  const decipher = createDecipheriv("aes-256-gcm", key, Buffer.from(ivB64, "base64url"));
  decipher.setAAD(Buffer.from(aad, "utf8"));
  decipher.setAuthTag(Buffer.from(tagB64, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(ctB64, "base64url")),
    decipher.final(),
  ]).toString("utf8");
}

const keyRing: KeyRing = { v1: randomBytes(32), v2: randomBytes(32) };
const sealedV1 = sealField("oauth-refresh-token-demo", "user:7:oauth", "v1", keyRing);
const sealedV2 = sealField("oauth-refresh-token-demo", "user:7:oauth", "v2", keyRing);

assert.equal(openField(sealedV1, "user:7:oauth", keyRing), "oauth-refresh-token-demo");
assert.equal(openField(sealedV2, "user:7:oauth", keyRing), "oauth-refresh-token-demo");

// Mismatched AAD (ciphertext transplanted to another user) must fail
assert.throws(() => openField(sealedV1, "user:99:oauth", keyRing));

// 1-bit ciphertext tamper must fail authentication tag verification
const parts = sealedV1.split(".");
const tamperedCt = Buffer.from(parts[3] ?? "", "base64url");
tamperedCt[0] = (tamperedCt[0] ?? 0) ^ 0x01;
const tamperedEnvelope = [parts[0], parts[1], parts[2], tamperedCt.toString("base64url")].join(".");
assert.throws(() => openField(tamperedEnvelope, "user:7:oauth", keyRing));
console.log("AES-256-GCM key rotation, AAD binding, and tamper detection passed.");`,
          explanation: {
            ar: "يثبت الاختبار نجاح تدوير المفاتيح بين `v1` و`v2`، وإحباط نقل النص المشفر لحساب مستخدم آخر عبر `AAD`، واكتشاف أي تعديل ببت واحد عبر `AuthTag`.",
            en: "Proves seamless `v1`/`v2` key-ring rotation, rejection of cross-user ciphertext transplantation via `AAD`, and immediate authentication failure on single-bit tampering.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `crypto.randomBytes` و`crypto.randomInt` و`crypto.randomUUID` لجميع الأغراض الأمنية، ولا تستخدم `Math.random()` أبدًا للرموز أو الـ IVs.",
      "وقّع رسائل الـ Webhooks بـ `HMAC-SHA256` على البايتات الخام مع طابع زمني محكوم بنافذة إعادة تشغيل وقارن التوقيع بـ `crypto.timingSafeEqual`.",
      "استخدم التشفير المُصادَق عليه `AES-256-GCM` مع متجه ابتدائي `IV` عشوائي فريد بطول 12 بايت في كل تشفير وربط سياق السجل عبر `AAD`.",
      "ادعم تدوير المفاتيح عبر إصدارات المفاتيح (`v1`, `v2`) المحمّلة من متغيرات البيئة أو مدير الأسرار دون حفظ أي مفتاح في Git.",
      "لا تخترع خوارزمية تشفير مخصصة أبدًا، ونقِّ جميع السجلات والتقارير من المفاتيح والرموز وترويسات المصادقة قبل كتابتها.",
    ],
    takeawaysEn: [
      "Use `crypto.randomBytes`, `crypto.randomInt`, and `crypto.randomUUID` for every security purpose—never `Math.random()`.",
      "Authenticate webhooks with `HMAC-SHA256` over raw request bytes plus a bounded timestamp window, verified in constant time via `crypto.timingSafeEqual`.",
      "Encrypt secrets at rest using `AES-256-GCM` with a fresh 12-byte random IV per call and record-scoped `AAD`.",
      "Enable zero-downtime key rotation via versioned key rings (`v1`, `v2`) loaded strictly from environment variables or a KMS.",
      "Never roll custom cryptography, never commit secrets to Git, and redact all keys, tokens, and credentials from logs.",
    ],
    glossary: [
      {
        term: "CSPRNG",
        definition: {
          ar: "مولّد أعداد شبه عشوائية آمن تشفيريًا (`randomBytes`، `randomInt`، `randomUUID`) يستمد الإنتروبيا من نواة نظام التشغيل ولا يمكن التنبؤ بمخرجاته.",
          en: "Cryptographically Secure Pseudo-Random Number Generator (`randomBytes`, `randomInt`, `randomUUID`) backed by OS kernel entropy.",
        },
      },
      {
        term: "HMAC-SHA256",
        definition: {
          ar: "رمز مصادقة رسائل بمفتاح سري يضمن أصالة المرسل وسلامة الحمولة ويقاوم هجمات تمديد الطول.",
          en: "Keyed Hash-based Message Authentication Code proving both sender authenticity and message integrity while resisting length-extension attacks.",
        },
      },
      {
        term: "AES-256-GCM (AEAD)",
        definition: {
          ar: "وضع تشفير مُصادَق عليه مع بيانات مرتبطة يوفر السرية وسلامة البيانات معًا عبر وسم مصادقة (`AuthTag`) ويتطلب `IV` فريدًا لكل عملية.",
          en: "Authenticated Encryption with Associated Data providing simultaneous confidentiality and tamper detection via an `AuthTag` and unique 96-bit IVs.",
        },
      },
      {
        term: "AAD (Additional Authenticated Data)",
        definition: {
          ar: "بيانات سياقية غير مشفّرة (مثل معرّف المستخدم أو اسم الحقل) تدخل في حساب وسم مصادقة GCM لمنع نقل النص المشفر إلى سياق آخر.",
          en: "Unencrypted contextual metadata bound into the GCM authentication tag so ciphertext cannot be transplanted to a different record or user.",
        },
      },
      {
        term: "Key Rotation",
        definition: {
          ar: "استبدال مفاتيح التشفير أو التوقيع دوريًا عبر حلقة مفاتيح مُرقّمة (`v1`, `v2`) لتقليل أثر أي اختراق دون تعطيل النظام.",
          en: "Periodically transitioning to new cryptographic keys via versioned key rings (`v1`, `v2`) to limit exposure without service downtime.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Node.js 22 LTS — CSPRNG tokens, HMAC-SHA256 webhook verification, and AES-256-GCM AEAD
import {
  createCipheriv,
  createDecipheriv,
  createHmac,
  randomBytes,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";

// 1. CSPRNG token & correlation ID (never Math.random())
const apiToken = randomBytes(32).toString("base64url");
const requestId = randomUUID();

// 2. HMAC-SHA256 webhook signing + constant-time verification
const webhookSecret = randomBytes(32).toString("hex");
const rawPayload = Buffer.from(JSON.stringify({ event: "course.enrolled", courseId: "node-22" }));
const ts = Math.floor(Date.now() / 1000);

const signature = createHmac("sha256", webhookSecret)
  .update(\`\${ts}.\`)
  .update(rawPayload)
  .digest("hex");

const recomputed = createHmac("sha256", webhookSecret)
  .update(\`\${ts}.\`)
  .update(rawPayload)
  .digest("hex");

const webhookVerified = timingSafeEqual(
  Buffer.from(signature, "hex"),
  Buffer.from(recomputed, "hex"),
);

// 3. AES-256-GCM authenticated encryption with unique 12-byte IV and AAD
const aesKey = randomBytes(32);
const aad = Buffer.from("user:42:integration_secret", "utf8");
const iv = randomBytes(12);

const cipher = createCipheriv("aes-256-gcm", aesKey, iv);
cipher.setAAD(aad);
const ciphertext = Buffer.concat([cipher.update("example-provider-token", "utf8"), cipher.final()]);
const authTag = cipher.getAuthTag();

const decipher = createDecipheriv("aes-256-gcm", aesKey, iv);
decipher.setAAD(aad);
decipher.setAuthTag(authTag);
const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]).toString("utf8");

console.log({
  requestId,
  tokenEntropyChars: apiToken.length,
  webhookVerified,
  aesGcmRoundTripOk: decrypted === "example-provider-token",
});`,
    quiz: [
      {
        questionAr:
          "لماذا يُحظَر استخدام `Math.random()` لتوليد رموز إعادة تعيين كلمة المرور أو مفاتيح API في Node.js؟",
        questionEn:
          "Why must `Math.random()` never be used to generate password-reset tokens or API keys in Node.js?",
        optionsAr: [
          "لأن `Math.random()` أبطأ من `crypto.randomBytes` بعشر مرات",
          "لأنه مولّد غير مشفّر (`xorshift128+` في V8) يمكن استنتاج حالته والتنبؤ بمخرجاته التالية، بخلاف `crypto.randomBytes` المستمد من إنتروبيا النواة",
          "لأنه يعيد أرقامًا سالبة أحيانًا",
          "لأنه لا يعمل داخل وحدات ESM",
        ],
        optionsEn: [
          "Because `Math.random()` is ten times slower than `crypto.randomBytes`",
          "Because it is a predictable non-cryptographic PRNG (`xorshift128+` in V8) whose future outputs can be inferred, unlike OS-backed `crypto.randomBytes`",
          "Because it occasionally returns negative numbers",
          "Because it is unavailable inside ESM modules",
        ],
        answer: 1,
        explanationAr:
          "`Math.random()` غير مصمم للأمن؛ أي رمز أمني أو `IV` أو مفتاح يجب توليده حصريًا عبر واجهات CSPRNG في `node:crypto` مثل `randomBytes` أو `randomInt`.",
        explanationEn:
          "`Math.random()` is not cryptographically secure; all tokens, salts, and IVs must come from `node:crypto` CSPRNG APIs (`randomBytes`, `randomInt`, `randomUUID`).",
      },
      {
        questionAr:
          "ما الثلاثي الصحيح للتحقق الآمن من طلب Webhook وارد موقّع بـ `HMAC-SHA256`؟",
        questionEn:
          "Which three practices together constitute secure verification of an incoming `HMAC-SHA256` webhook?",
        optionsAr: [
          "تحليل JSON ثم إعادة تحويله بـ `JSON.stringify`، والمقارنة بـ `===`، وتجاهل الطابع الزمني",
          "حساب HMAC على البايتات الخام للجسم (`Buffer`) مع الطابع الزمني، وفحص نافذة زمنية ضد الإعادة (Replay)، والمقارنة بـ `crypto.timingSafeEqual`",
          "تشفير التوقيع بـ Base64 ومقارنته بنص الترويسة",
          "التحقق من عنوان IP المرسل فقط دون فحص التوقيع",
        ],
        optionsEn: [
          "Parse and re-run `JSON.stringify`, compare strings with `===`, and ignore timestamps",
          "Compute HMAC over the raw body `Buffer` plus timestamp, enforce a replay tolerance window, and compare decoded digests with `crypto.timingSafeEqual`",
          "Base64-encode the signature and compare with `includes()`",
          "Trust the source IP address alone without checking the HMAC",
        ],
        answer: 1,
        explanationAr:
          "استخدام البايتات الخام يمنع أخطاء إعادة التسلسل، والنافذة الزمنية تحبط هجمات إعادة الإرسال، و`timingSafeEqual` تغلق ثغرات التوقيت الجانبية.",
        explanationEn:
          "Hashing raw bytes preserves exact payload integrity, checking the timestamp window blocks replays, and `timingSafeEqual` closes timing side-channels.",
      },
      {
        questionAr:
          "ما الشرط التشفيري غير القابل للكسر عند استخدام `AES-256-GCM`، وما دور `AAD` فيه؟",
        questionEn:
          "What is the non-negotiable security invariant of `AES-256-GCM`, and what does `AAD` protect against?",
        optionsAr: [
          "استخدام `IV` ثابت واحد لتسريع التشفير، بينما يُشفّر `AAD` المفتاح السري",
          "توليد `IV` عشوائي فريد (12 بايت) لكل عملية تشفير مع المفتاح نفسه، وربط `AAD` بالسياق لمنع نقل النص المشفر بين سجلات أو مستخدمين مختلفين",
          "ضغط النص بـ `zlib` بدلًا من استخدام `AuthTag`",
          "تخزين مفتاح AES داخل الغلاف المشفر لتسهيل الفك",
        ],
        optionsEn: [
          "Reusing one static IV for speed while `AAD` encrypts the secret key",
          "Generating a unique 12-byte random IV per encryption under the same key, and binding contextual `AAD` so ciphertext cannot be transplanted across records/users",
          "Replacing the `AuthTag` with `zlib` compression",
          "Embedding the AES key inside the encrypted envelope",
        ],
        answer: 1,
        explanationAr:
          "إعادة استخدام `IV` مع المفتاح نفسه في GCM يدمر السرية والمصادقة معًا، كما يربط `AAD` النص المشفّر بسياقه (مثل معرّف المستخدم) لمنع التبديل بين الصفوف.",
        explanationEn:
          "IV reuse under the same GCM key breaks both confidentiality and authenticity; `AAD` binds ciphertext to its owning record/context to stop cross-record swapping.",
      },
      {
        questionAr:
          "أي الممارسات التالية تُعد مخالفة أمنية جسيمة في إدارة الأسرار والتشفير؟",
        questionEn:
          "Which of the following practices is a critical security violation in cryptography and secret management?",
        optionsAr: [
          "تحميل مفتاح `AES-256` من متغير بيئة والتحقق من أن طوله 32 بايت عند الإقلاع",
          "استخدام حلقة مفاتيح مُرقّمة (`v1`, `v2`) لتدوير المفاتيح دون توقف",
          "كتابة دالة تشفير مخصصة بـ XOR وطباعة المفاتيح أو ترويسات `Authorization` في سجلات الأخطاء لتسهيل التصحيح",
          "حفظ ملف `.env.example` بقيم وهمية في مستودع Git",
        ],
        optionsEn: [
          "Loading an `AES-256` key from an environment variable and validating its 32-byte length on startup",
          "Using a versioned key ring (`v1`, `v2`) for zero-downtime key rotation",
          "Rolling a custom XOR cipher and logging secret keys or `Authorization` headers on errors for easier debugging",
          "Committing a placeholder `.env.example` file to Git",
        ],
        answer: 2,
        explanationAr:
          "اختراع التشفير المخصص ينهار أمام أبسط تحليل، وتسجيل الأسرار أو ترويسات المصادقة في السجلات يُسرّب بيانات الاعتماد إلى كل من يطّلع على أنظمة المراقبة.",
        explanationEn:
          "Custom XOR ciphers are trivially broken, and logging secrets or `Authorization` headers leaks credentials across log storage and monitoring tools.",
      },
    ],
  },
];
