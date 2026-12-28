import type { CourseLesson } from "@/data/course-types";

export const nodejsUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "nodejs-redis-caching-rate-limiting",
    titleAr: "التخزين المؤقت وتحديد المعدل بـ`Redis`",
    titleEn: "Caching and rate limiting with Redis",
    summaryAr:
      "تصميم طبقة تخزين مؤقت وتحديد معدل إنتاجية في Node.js 22 باستخدام `Redis`: تطبيق نمط `Cache-Aside` مع إبطال صريح عند الكتابة، تصميم أسماء مفاتيح مُهيكلة مع مدة صلاحية (`TTL`) إلزامية وعزل صارم لبيانات المستخدمين لمنع تسربها، كبح تدافع الطلبات (`Cache Stampede`) عبر دمج الطلبات المتزامنة (`Single-Flight`) والـJitter والأقفال الموزعة، وتنفيذ محدد معدل ذري بـ`Lua` يدعم النافذة الثابتة والمتحركة ويعيد ترويسات `Retry-After` القياسية.",
    summaryEn:
      "Architecting production caching and rate-limiting layers in Node.js 22 with Redis: implementing the cache-aside pattern with explicit write invalidation, designing namespaced keys with mandatory TTLs and strict per-user isolation, mitigating cache stampedes with single-flight coalescing, jittered TTLs, and distributed locks, and building atomic Lua-scripted fixed-window and sliding-window rate limiters with standard `Retry-After` headers.",
    duration: "125 دقيقة",
    source: "https://redis.io/docs/latest/develop/clients/nodejs/",
    prerequisitesAr: [
      "فهم دورة طلبات HTTP في Node.js 22 وتصميم نقاط نهاية REST مع أكواد الحالة (`200` و`429` و`503`).",
      "إلمام بأساسيات قواعد البيانات العلائقية (`PostgreSQL`) ومشكلات زمن الاستجابة تحت الحمل المرتفع.",
      "إتقان `async`/`await` و`AbortSignal.timeout()` وكتابة الأنواع في TypeScript الصارم (`strict`).",
    ],
    prerequisitesEn: [
      "Solid grasp of Node.js 22 HTTP request lifecycles and REST status codes (`200`, `429`, `503`).",
      "Familiarity with relational database queries (`PostgreSQL`) and latency bottlenecks under high read concurrency.",
      "Fluency with `async`/`await`, `AbortSignal.timeout()`, and strict TypeScript typing.",
    ],
    objectivesAr: [
      "تطبيق نمط التخزين المؤقت `Cache-Aside` مع تسلسل آمن للبيانات، ومهل صلاحية (`TTL`) صريحة، وإبطال فوري عند التعديل أو الحذف.",
      "تصميم استراتيجية تسمية مفاتيح (`Key Namespacing`) تعزل بيانات كل مستأجر ومستخدم بدقة وتمنع خلط البيانات الخاصة (`Cross-User Leakage`).",
      "حماية قاعدة البيانات من ظاهرة تدافع الكاش (`Cache Stampede`) باستخدام دمج الطلبات المتزامنة (`Single-Flight`) وإضافة التشتيت العشوائي (`TTL Jitter`) والأقفال الموزعة.",
      "تنفيذ محدد معدل (`Rate Limiter`) ذري في Redis باستخدام نصوص `Lua` لنموذجي النافذة الثابتة (`Fixed Window`) والنافذة المتحركة (`Sliding Window`) دون سباقات تزامن.",
      "تأمين نشر Redis بتقييده على الواجهة المحلية `127.0.0.1` أو شبكة خاصة مع تفعيل المصادقة (`ACL`/`requirepass`) ومنع تسميم الكاش.",
    ],
    objectivesEn: [
      "Implement the `Cache-Aside` pattern with explicit TTLs, safe JSON serialization, and deterministic invalidation on mutations.",
      "Design tenant- and user-scoped key namespaces that strictly isolate private records against cross-user cache leaks.",
      "Mitigate thundering-herd cache stampedes using in-process single-flight coalescing, randomized TTL jitter, and Redis distributed locks.",
      "Build atomic fixed-window and sliding-window rate limiters using Redis Lua scripts (`EVAL`) that eliminate `INCR`/`EXPIRE` race conditions.",
      "Harden Redis deployments by binding to `127.0.0.1` or a private subnet with authentication/ACLs and defending against cache poisoning.",
    ],
    explanationAr: [
      "عندما تنمو تطبيقات Node.js من مئات الطلبات إلى عشرات الآلاف في الثانية، تصبح قراءة السجلات المتكررة من `PostgreSQL` — مثل ملفات المستخدمين وإعدادات الدورات وقوائم الأسعار — عنق الزجاجة الأول في زمن الاستجابة (`p95`/`p99 Latency`) واستهلاك المعالج. يُعدّ **`Redis`** مخزن بنى بيانات في الذاكرة (`In-Memory Data Store`) يعمل بأحادية خيط تنفيذ للأوامر وبزمن استجابة أقل من مللي ثانية داخل الشبكة المحلية، مما يجعله الطبقة المثالية لاثنين من أهم أنماط الخوادم الإنتاجية: **التخزين المؤقت (`Caching`)** لتخفيف العبء عن قاعدة البيانات، و**تحديد المعدل (`Rate Limiting`)** لحماية نقاط النهاية من إساءة الاستخدام وهجمات القوة الغاشمة.",
      "النمط الأكثر شيوعًا ومرونةً في خوادم Node.js هو **نمط الكاش الجانبي (`Cache-Aside` أو `Lazy Loading`)**: يبحث التطبيق أولًا في Redis باستخدام مفتاح مُهيكل يتضمن الإصدار والمستأجر والمورد (مثل `sanad:v2:course:nodejs-101`). عند الإصابة (`Cache Hit`) تُعاد القيمة فورًا دون ملامسة قاعدة البيانات، وعند الإخفاق (`Cache Miss`) يقرأ التطبيق من PostgreSQL، ثم يكتب النتيجة في Redis مع **مدة صلاحية صريحة (`TTL`)** — فلا يجب أبدًا تخزين مفاتيح كاش بلا انتهاء صلاحية لأن ذلك يقود حتمًا إلى امتلاء الذاكرة وبقاء بيانات قديمة إلى الأبد. وعند أي عملية تعديل (`UPDATE`/`DELETE`)، يُبطل التطبيق المفتاح المعني فورًا أو يحدّثه للحفاظ على الاتساق.",
      "لكن إدخال التخزين المؤقت يكشف فئتين من التحديات الموزعة الخطيرة: الأولى هي **تدافع الكاش (`Cache Stampede` أو `Thundering Herd`)**، حيث تنتهي صلاحية مفتاح شديد الطلب في لحظة واحدة فتندفع مئات الطلبات المتزامنة نحو PostgreSQL لإعادة حساب النتيجة نفسها دفعةً واحدة. نكبح هذه الظاهرة بثلاث تقنيات متكاملة: دمج الطلبات داخل العملية (`Single-Flight Coalescing`) بحيث ينفّذ طلب واحد الاستعلام وتنتظر البقية وعده، وإضافة **تشتيت زمني عشوائي (`TTL Jitter`)** لتفريق لحظات انتهاء الصلاحية، واستخدام قفل موزع خفيف (`SET lockKey token NX PX`) عند تعدد نسخ الخادم. والتحدي الثاني هو **العزل الأمني للمفاتيح**: فإغفال تضمين معرّف المستخدم أو المستأجر أو الدور داخل المفتاح قد يعرض بيانات خاصة لمستخدم آخر في كارثة خصوصية صامتة.",
      "أما في **تحديد المعدل (`Rate Limiting`)**، فإن تنفيذ أوامر Redis بشكل منفصل من Node.js — مثل استدعاء `INCR` متبوعًا بـ`EXPIRE` — يعاني من سباق تزامن (`Race Condition`): إذا انقطع الاتصال أو سقطت عملية Node.js بين الأمرين، يبقى العداد بلا `TTL` ويُحظر العميل إلى الأبد! كما أن نافذة زمنية ثابتة (`Fixed Window`) تسمح باندفاع مزدوج (`Boundary Burst`) عند حافة الدقيقة. لذلك يعتمد المهندسون على **نصوص `Lua` المدمجة في Redis** عبر `EVAL`/`EVALSHA` لأن Redis ينفّذ السكربت كعملية **ذرية (`Atomic`)** لا يتخللها أي أمر آخر، مما يمكّننا من تطبيق **النافذة المتحركة (`Sliding Window`)** بدقة وإرجاع الترويسات القياسية `X-RateLimit-Remaining` و`Retry-After` مع رمز الحالة `429 Too Many Requests`.",
    ],
    explanationEn: [
      "As a Node.js service scales from hundreds to tens of thousands of requests per second, repetitive reads against `PostgreSQL`—such as user profiles, course catalogs, and feature flags—rapidly saturate database CPU and inflate `p95`/`p99` latency. **`Redis`**, an in-memory data structure store executing commands sequentially with sub-millisecond local latency, serves as the canonical backbone for two foundational backend capabilities: **caching** to absorb read traffic and **rate limiting** to shield endpoints against abuse, scraping, and brute-force attacks.",
      "The workhorse caching architecture in Node.js services is the **Cache-Aside (`Lazy Loading`) pattern**: the application queries Redis first using a versioned, namespaced key (for example, `sanad:v2:course:nodejs-101`). On a **cache hit**, the deserialized payload returns immediately without touching PostgreSQL. On a **cache miss**, the service queries PostgreSQL, stores the result in Redis with an **explicit Time-To-Live (`TTL`)**—never creating unbounded cache keys that cause eviction storms or perpetual staleness—and explicitly invalidates affected keys whenever writes or deletes commit.",
      "Introducing a shared cache also surfaces two classic distributed-systems hazards. First is the **Cache Stampede (Thundering Herd)**: when a hot key expires, hundreds of concurrent requests miss simultaneously and hammer PostgreSQL with identical expensive queries. Engineers defeat stampedes by combining **in-process single-flight promise coalescing**, **randomized TTL jitter** to stagger expirations, and lightweight **distributed locks** (`SET key token NX PX`) across horizontally scaled replicas. Second is **cache-key isolation**: omitting the authenticated `tenantId`, `userId`, or permission scope from a private key causes cross-user data leakage—one of the severest web privacy failures.",
      "For **rate limiting**, issuing separate Redis commands from Node.js—such as `INCR` followed by `EXPIRE`—introduces a subtle **race condition**: if the process crashes or disconnects between the two round trips, the key persists forever without a TTL and permanently locks out the caller. Moreover, naive **Fixed-Window** counters permit a 2x burst right across the minute boundary. Production Node.js backends therefore execute **Redis Lua scripts** (`EVAL`/`EVALSHA`) atomically on the server, implementing accurate **Sliding-Window** or weighted counters in a single network round trip and returning standard `429 Too Many Requests` responses with `Retry-After` headers.",
    ],
    sections: [
      {
        title: {
          ar: "نمط `Cache-Aside` وهيكلة المفاتيح والعزل الصارم لبيانات المستخدمين",
          en: "Cache-Aside pattern, key namespacing, and strict user-data isolation",
        },
        paragraphs: {
          ar: [
            "يبدأ التخزين المؤقت السليم بعقد صارم لتسمية المفاتيح (`Key Naming Convention`) على النحو `{service}:{schemaVersion}:{visibility}:{scopeId}:{resource}:{id}`. تضمين رقم الإصدار (`v1`, `v2`) يتيح ترقية بنية الكائن دون الحاجة لمسح Redis بالكامل (`FLUSHDB`)، وتضمين نطاق الخصوصية (`public` مقابل `private:tenant:{t}:user:{u}`) يجعل من المستحيل هيكليًا أن يقرأ مستخدمٌ سجلًا مخزّنًا لمستخدم آخر.",
            "احرص كذلك على أمرين عمليين: الأول هو **التخزين المؤقت السلبي (`Negative Caching`)** بـTTL قصير جدًا (مثل 15–30 ثانية) لقيمة sentinel محددة عندما لا يوجد السجل في قاعدة البيانات، لمنع المهاجمين من إغراق PostgreSQL باستعلامات عن معرّفات غير موجودة (`Cache Penetration`). والثاني هو التعامل المرن مع تعطل Redis (`Fail-Open` للكاش): إذا انتهت مهلة Redis عبر `AbortSignal.timeout()` أو سقط الاتصال، سجل العطل وارجع لقراءة قاعدة البيانات بدل إسقاط الطلب.",
          ],
          en: [
            "Reliable caching begins with a deterministic key schema such as `{service}:{schemaVersion}:{visibility}:{scopeId}:{resource}:{id}`. Embedding a schema version (`v1`, `v2`) lets you deploy breaking payload changes safely without flushing the entire Redis cluster, while explicitly encoding `public` versus `private:tenant:{tenantId}:user:{userId}` makes cross-user collisions structurally impossible.",
            "Two additional production practices prevent cascading failures: **negative caching** stores a compact sentinel with a short TTL (15–30 seconds) when a record does not exist in PostgreSQL, blocking cache-penetration attacks that probe random IDs; and **fail-open fallback** treats Redis timeouts or outages as cache misses for non-security read paths so your API degrades smoothly rather than returning `500` errors.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// cache-aside-service.ts (Node.js 22 ESM + TypeScript)
export interface RedisLike {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, options: { EX: number }): Promise<string | null>;
  del(key: string): Promise<number>;
}

export interface UserProfile {
  tenantId: string;
  userId: string;
  role: "student" | "instructor";
  displayName: string;
}

const NOT_FOUND_SENTINEL = "__SANAD_NULL__";

// Strict key builder: tenantId, userId, and role are mandatory for private data
export function buildPrivateProfileKey(
  tenantId: string,
  userId: string,
  role: UserProfile["role"],
): string {
  // Reject control characters or wildcard separators in key segments
  for (const part of [tenantId, userId]) {
    if (!/^[a-zA-Z0-9_-]{1,64}$/.test(part)) {
      throw new Error(\`Invalid cache key segment: \${part}\`);
    }
  }
  return \`sanad:v2:private:tenant:\${tenantId}:user:\${userId}:role:\${role}:profile\`;
}

export class ProfileRepository {
  constructor(
    private readonly redis: RedisLike,
    private readonly loadFromDb: (
      tenantId: string,
      userId: string,
    ) => Promise<UserProfile | null>,
    private readonly updateInDb: (profile: UserProfile) => Promise<void>,
  ) {}

  async getProfile(
    tenantId: string,
    userId: string,
    role: UserProfile["role"],
  ): Promise<UserProfile | null> {
    const key = buildPrivateProfileKey(tenantId, userId, role);

    // 1) Try Redis first; fail-open to DB if Redis is temporarily unavailable
    try {
      const cached = await this.redis.get(key);
      if (cached === NOT_FOUND_SENTINEL) return null;
      if (cached !== null) {
        return JSON.parse(cached) as UserProfile;
      }
    } catch (err) {
      console.warn("[cache] Redis read failed; falling back to DB:", err);
    }

    // 2) Cache miss -> query primary database
    const profile = await this.loadFromDb(tenantId, userId);

    // 3) Populate cache with explicit TTL (short TTL for negative cache)
    const ttlSeconds = profile ? 300 : 20;
    const payload = profile ? JSON.stringify(profile) : NOT_FOUND_SENTINEL;
    try {
      await this.redis.set(key, payload, { EX: ttlSeconds });
    } catch (err) {
      console.warn("[cache] Redis write failed:", err);
    }

    return profile;
  }

  async updateProfile(profile: UserProfile): Promise<void> {
    // Write to source of truth first, then invalidate cache explicitly
    await this.updateInDb(profile);
    const key = buildPrivateProfileKey(
      profile.tenantId,
      profile.userId,
      profile.role,
    );
    await this.redis.del(key);
  }
}`,
          explanation: {
            ar: "يبني `buildPrivateProfileKey` مفتاحًا معزولًا بالمستأجر ومعرّف المستخدم والدور بعد التحقق من خلوّ المقاطع من محارف خطرة مثل `:` أو `*`. يلتقط `getProfile` أخطاء Redis للرجوع الآمن لقاعدة البيانات، ويستخدم قيمة sentinel بـTTL قدره 20 ثانية لمنع اختراق الكاش، بينما تكتب `updateProfile` في قاعدة البيانات أولًا ثم تحذف المفتاح.",
            en: "`buildPrivateProfileKey` validates every identifier segment and embeds `tenantId`, `userId`, and `role` so private records can never collide. `getProfile` fails open on Redis errors, applies a 20-second negative-cache sentinel, and `updateProfile` commits to PostgreSQL before explicitly deleting the stale key.",
          },
          expectedOutput: `Cache key: sanad:v2:private:tenant:t_01:user:u_42:role:student:profile
1st read  -> DB query executed -> cached for 300s
2nd read  -> Redis HIT (0 DB queries)
Update    -> DB updated -> DEL key -> next read refreshes fresh state`,
        },
        table: {
          title: {
            ar: "مقارنة استراتيجيات التخزين المؤقت الشائعة في خوادم Node.js",
            en: "Comparing common caching strategies in Node.js backends",
          },
          headers: {
            ar: ["الاستراتيجية", "آلية القراءة والكتابة", "الميزة الأساسية", "المخاطرة وكيفية ضبطها"],
            en: ["Strategy", "Read / write flow", "Primary strength", "Primary risk & mitigation"],
          },
          rows: [
            {
              cellsAr: [
                "`Cache-Aside` (الأكثر شيوعًا)",
                "التطبيق يقرأ من Redis؛ عند الإخفاق يقرأ من DB ويكتب في Redis مع TTL، ويحذف المفتاح عند التعديل",
                "تحكّم كامل، مرونة عند تعطل Redis، وتخزين البيانات المطلوبة فعليًا فقط",
                "تدافع الكاش عند انتهاء TTL — يُعالج بـ`Single-Flight` + `Jitter`",
              ],
              cellsEn: [
                "`Cache-Aside` (most common)",
                "App reads Redis; on miss loads DB and writes Redis with TTL; deletes key on write",
                "Full control, resilient fail-open on Redis outage, caches only hot data",
                "Cache stampede on expiration — mitigate with single-flight + jitter",
              ],
            },
            {
              cellsAr: [
                "`Write-Through`",
                "كل عملية كتابة تحدّث قاعدة البيانات والكاش معًا قبل إرجاع الرد",
                "اتساق عالٍ وبيانات حديثة فورًا بعد الكتابة",
                "ارتفاع زمن الكتابة وتخزين بيانات قد لا تُقرأ أبدًا — حدّد TTL مناسبًا",
              ],
              cellsEn: [
                "`Write-Through`",
                "Every write updates both the database and cache synchronously",
                "Strong read-after-write freshness with minimal cache misses",
                "Higher write latency and cold-key bloat — always set explicit TTLs",
              ],
            },
            {
              cellsAr: [
                "`Read-Through`",
                "طبقة كاش وسيطة تجلب البيانات من DB تلقائيًا عند الإخفاق نيابة عن التطبيق",
                "تبسيط شيفرة الاستعلامات في طبقة الأعمال",
                "إخفاء أخطاء الشبكة أو زمن الجلب — أضف قياسات `Hit Ratio` ومهلًا صارمة",
              ],
              cellsEn: [
                "`Read-Through`",
                "Cache proxy/library fetches from DB automatically on misses",
                "Cleaner business logic with centralized loader code",
                "Can hide upstream latency spikes — instrument hit ratio and deadlines",
              ],
            },
            {
              cellsAr: [
                "`Write-Behind` (غير متزامن)",
                "الكتابة في Redis فورًا ثم ترحيلها إلى DB لاحقًا عبر عامل خلفي",
                "سرعة كتابة فائقة وتجميع دفعات (`Batching`) لعدادات المشاهدات",
                "خطر فقدان البيانات عند سقوط Redis — لا تستخدمه للبيانات المالية أبدًا",
              ],
              cellsEn: [
                "`Write-Behind` (write-back)",
                "Writes hit Redis immediately and flush asynchronously to DB",
                "Ultra-low write latency and batched writes for analytics/counters",
                "Data loss risk if Redis crashes — never use for financial or critical state",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "كبح تدافع الكاش (`Cache Stampede`) بـ`Single-Flight` و`TTL Jitter`",
          en: "Mitigating Cache Stampedes with Single-Flight coalescing and TTL Jitter",
        },
        paragraphs: {
          ar: [
            "تخيل صفحة كتالوج الدورات الرئيسية التي تستقبل 800 طلب في الثانية، والمخزّنة في Redis بـ`TTL = 60` ثانية. في اللحظة التي ينتهي فيها الـTTL، ستواجه مئات الطلبات المتزامنة `Cache Miss` في المللي ثانية نفسها، وتطلق كلها الاستعلام التجميعي الثقيل ذاته على PostgreSQL، مما قد يرفع زمن الاستجابة من 8ms إلى 15 ثانية أو يُسقط قاعدة البيانات بالكامل. هذه هي ظاهرة **تدافع الكاش (`Cache Stampede` / `Thundering Herd`)**.",
            "للقضاء على التدافع نجمع بين آليتين عمليتين: أولًا **دمج الطلبات داخل العملية (`Single-Flight Coalescing`)** عبر `Map<string, Promise<T>>` يحفظ الوعد الجاري لكل مفتاح بحيث يطلق الطلب الأول فقط الاستعلام الفعلي بينما تنتظر الـ799 طلبًا الأخرى نتيجة الوعد نفسه ثم يُحذف المدخل في `finally`. ثانيًا **تشتيت مدة الصلاحية (`TTL Jitter`)** بإضافة نسبة عشوائية (`±15%`) إلى الـTTL حتى لا تنتهي مئات المفاتيح المرتبطة في الثانية ذاتها. وفي الأنظمة متعددة العقد، نضيف فوقهما قفلًا موزعًا قصير الأمد (`SET lockKey token NX PX 3000`) يضمن أن نسخة خادم واحدة فقط تعيد بناء الكاش.",
          ],
          en: [
            "Imagine a high-traffic course catalog endpoint receiving 800 requests/second backed by a Redis key with a fixed `60s` TTL. The exact millisecond that key expires, hundreds of concurrent requests simultaneously observe a cache miss and launch the same expensive PostgreSQL aggregation, spiking latency from 8ms to 15 seconds or exhausting the connection pool. This failure mode is a **Cache Stampede (Thundering Herd)**.",
            "Production Node.js services combine two lightweight defenses: **in-process single-flight coalescing** tracks active loader promises in a `Map<string, Promise<T>>` so only the first miss queries PostgreSQL while all concurrent callers await the same promise (cleaned up in `finally`); and **TTL jitter** adds `±15%` randomization to expiration times so cohorts of keys never expire in lockstep. Across multiple Node.js instances, pairing this with a short Redis distributed lock (`SET lockKey token NX PX 3000`) ensures only one node rebuilds a hot key.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// single-flight-cache.ts
import { randomInt } from "node:crypto";

export interface StampedeRedis {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, options: { EX: number }): Promise<string | null>;
}

// Add +/- jitterRatio randomization to prevent synchronized key expirations
export function computeJitteredTtl(baseSeconds: number, jitterRatio = 0.15): number {
  const spread = Math.max(1, Math.floor(baseSeconds * jitterRatio));
  const offset = randomInt(-spread, spread + 1);
  return Math.max(5, baseSeconds + offset);
}

export class SingleFlightCache {
  private readonly inFlight = new Map<string, Promise<unknown>>();

  constructor(private readonly redis: StampedeRedis) {}

  async getOrLoad<T>(
    key: string,
    baseTtlSeconds: number,
    loader: () => Promise<T>,
  ): Promise<T> {
    // 1) Fast path: Redis hit
    const cached = await this.redis.get(key);
    if (cached !== null) {
      return JSON.parse(cached) as T;
    }

    // 2) Coalesce concurrent misses for the exact same key inside this process
    const existing = this.inFlight.get(key) as Promise<T> | undefined;
    if (existing) {
      return existing;
    }

    const loadPromise = (async () => {
      const freshValue = await loader();
      const ttl = computeJitteredTtl(baseTtlSeconds);
      await this.redis.set(key, JSON.stringify(freshValue), { EX: ttl });
      return freshValue;
    })();

    this.inFlight.set(key, loadPromise);

    try {
      return await loadPromise;
    } finally {
      // Always release the in-flight entry on success OR failure
      this.inFlight.delete(key);
    }
  }
}`,
          explanation: {
            ar: "يمنع `SingleFlightCache` تكرار استدعاء `loader()` عندما تتزامن عشرات الطلبات على مفتاح منتهي الصلاحية، ويضمن تفكيك `inFlight` داخل `finally` حتى لا يبقى وعد مرفوض عالقًا للأبد، بينما يفرّق `computeJitteredTtl` أوقات انتهاء المفاتيح باستخدام `randomInt`.",
            en: "`SingleFlightCache` deduplicates concurrent `loader()` calls for the same expired key, guarantees cleanup in `finally` so failed promises are never cached forever, and applies `computeJitteredTtl` so key expirations stagger evenly over time.",
          },
          expectedOutput: `50 concurrent misses on "sanad:v2:public:catalog:home"
-> loader() invoked: 1 time (49 callers coalesced)
-> Stored in Redis with jittered TTL: 57s (base 60s +/- 15%)`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احذر مشاركة المراجع القابلة للتعديل في `Single-Flight`",
            en: "Tip: Avoid mutating shared objects returned by `Single-Flight`",
          },
          body: {
            ar: "لأن الطلبات المدمجة تستلم النتيجة نفسها من الوعد المشترك، يجب أن تُعامل الكائنات المُعادة بوصفها للقراءة فقط (`Readonly<T>`) أو تُنسخ عبر `structuredClone()` قبل تعديلها في أي معالج، حتى لا يغيّر طلبٌ بيانات طلب آخر.",
            en: "Because coalesced callers receive the exact same resolved object reference, treat cached values as `Readonly<T>` or clone them via `structuredClone()` before mutating so one request cannot corrupt another.",
          },
        },
      },
      {
        title: {
          ar: "تحديد المعدل الذري في Redis: النافذة الثابتة والمتحركة بـ`Lua`",
          en: "Atomic rate limiting in Redis: Fixed-Window and Sliding-Window with Lua",
        },
        paragraphs: {
          ar: [
            "يهدف **تحديد المعدل (`Rate Limiting`)** إلى فرض سقف لعدد الطلبات المسموح بها لكل هوية (عنوان IP لنقاط النهاية العامة، أو `userId`/`apiKey` لنقاط النهاية المصادَق عليها) خلال نافذة زمنية محددة. أبسط خوارزمية هي **النافذة الثابتة (`Fixed Window`)**، لكنها تسمح باندفاع مزدوج عند الحدود (مثلاً 100 طلب في الثانية 0:59 و100 طلب أخرى في الثانية 1:00 = 200 طلب في ثانيتين).",
            "تعالج خوارزمية **النافذة المتحركة (`Sliding Window Log` أو `Sliding Window Counter`)** هذه الثغرة بدقة عبر استخدام مجموعة مرتّبة (`Sorted Set` / `ZSET`) في Redis؛ حيث يُخزَّن كل طلب بدرجة (`Score`) تمثل الطابع الزمني بالمللي ثانية. وبكتابة الخطوات الأربع (حذف الطوابع الأقدم من `now - windowMs`، عدّ العناصر المتبقية بـ`ZCARD`، إضافة الطلب الحالي عند السماح بـ`ZADD`، وضبط `PEXPIRE`) داخل **سكربت `Lua` واحد** ينفّذ عبر `EVAL`، يضمن Redis تنفيذها ذريًا بلا أي سباق تزامن وبرحلة شبكة واحدة فقط.",
          ],
          en: [
            "**Rate limiting** caps how many requests a given principal (client IP for public auth endpoints, or `userId`/`apiKey` for authenticated APIs) may execute within a time window. A naive **Fixed Window** counter is fast and compact, yet it suffers from **boundary bursts**—allowing 100 requests at `0:59` and another 100 at `1:00`, effectively doubling peak load across a 2-second boundary.",
            "A **Sliding-Window Log** backed by a Redis Sorted Set (`ZSET`) eliminates boundary bursts by scoring each request with its millisecond timestamp. Executing all four steps—pruning entries older than `now - windowMs` (`ZREMRANGEBYSCORE`), counting active entries (`ZCARD`), conditionally recording the current request (`ZADD`), and refreshing `PEXPIRE`—inside a single **atomic Redis Lua script (`EVAL`)** guarantees race-free enforcement in one network round trip.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// sliding-window-rate-limiter.ts
import { randomUUID } from "node:crypto";

export interface RedisEvalClient {
  eval(
    script: string,
    options: { keys: string[]; arguments: string[] },
  ): Promise<[number, number, number]>;
}

export interface RateLimitDecision {
  allowed: boolean;
  limit: number;
  remaining: number;
  retryAfterSeconds: number;
}

// Atomic Lua script: removes expired timestamps, checks quota, records member, sets PEXPIRE
export const SLIDING_WINDOW_LUA = \`
local key = KEYS[1]
local nowMs = tonumber(ARGV[1])
local windowMs = tonumber(ARGV[2])
local maxRequests = tonumber(ARGV[3])
local member = ARGV[4]

redis.call("ZREMRANGEBYSCORE", key, 0, nowMs - windowMs)
local currentCount = redis.call("ZCARD", key)

if currentCount >= maxRequests then
  local oldest = redis.call("ZRANGE", key, 0, 0, "WITHSCORES")
  local oldestScore = tonumber(oldest[2]) or nowMs
  local retryAfterMs = math.max(1, (oldestScore + windowMs) - nowMs)
  return {0, 0, retryAfterMs}
end

redis.call("ZADD", key, nowMs, member)
redis.call("PEXPIRE", key, windowMs)
local remaining = maxRequests - (currentCount + 1)
return {1, remaining, 0}
\`;

export class RedisSlidingWindowLimiter {
  constructor(private readonly redis: RedisEvalClient) {}

  async check(
    scope: "auth-login" | "api-read",
    principalId: string,
    limit: number,
    windowMs: number,
  ): Promise<RateLimitDecision> {
    const key = \`sanad:rl:sw:\${scope}:\${principalId}\`;
    const nowMs = Date.now();
    // Unique member prevents colliding ZSET members within the same millisecond
    const member = \`\${nowMs}:\${randomUUID()}\`;

    const [allowedFlag, remaining, retryAfterMs] = await this.redis.eval(
      SLIDING_WINDOW_LUA,
      {
        keys: [key],
        arguments: [String(nowMs), String(windowMs), String(limit), member],
      },
    );

    return {
      allowed: allowedFlag === 1,
      limit,
      remaining,
      retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
    };
  }
}`,
          explanation: {
            ar: "ينفّذ سكربت Lua كل عمليات النافذة المتحركة ذريًا داخل Redis: يحذف الطلبات المنتهية، يتحقق من الحد الأقصى، ويعيد عند الرفض الزمن الدقيق المتبقي لانتهاء أقدم طلب (`retryAfterMs`) لحساب ترويسة `Retry-After`، بينما يضيف عند السماح عضوًا فريدًا ويُحدّث `PEXPIRE`.",
            en: "The Lua script executes the entire sliding-window transition atomically inside Redis: pruning expired entries, enforcing `maxRequests`, computing exact `retryAfterMs` from the oldest active timestamp on denial, and updating `PEXPIRE` on admission.",
          },
          expectedOutput: `Request #1..#5 within 60s -> allowed: true, remaining: 4..0
Request #6 within 60s     -> allowed: false, remaining: 0, retryAfterSeconds: 48
HTTP Response             -> 429 Too Many Requests + Retry-After: 48`,
        },
      },
      {
        title: {
          ar: "ربط ترويسات `429` القياسية وأمن نشر Redis وعزل البيانات",
          en: "Standard `429` headers, Redis deployment hardening, and cache-poisoning defense",
        },
        paragraphs: {
          ar: [
            "عندما يرفض محدد المعدل طلبًا، يجب إرجاع رمز الحالة **`429 Too Many Requests`** مصحوبًا بترويسات واضحة تساعد العملاء الشرعيين على التراجع بأدب دون إعادة المحاولة العشوائية: `Retry-After` بالثواني، و`X-RateLimit-Limit`، و`X-RateLimit-Remaining`. واحذر من الثقة العمياء بترويسة `X-Forwarded-For` لتحديد عنوان IP العميل؛ فالمهاجم يستطيع تزويرها في كل طلب لتجاوز التحديد ما لم يقرأ الخادم العنوان فقط من عدد محدد من الوكلاء الموثوقين (`Trusted Proxies`).",
            "على مستوى البنية التحتية والأمن، يُعدّ Redis خادمًا فائق السرعة صُمم للعمل داخل شبكة داخلية موثوقة لا على الإنترنت العام. قد يؤدي تعريض المنفذ `6379` على `0.0.0.0` بدون مصادقة إلى قراءة جميع الجلسات والبيانات المخزّنة مؤقتًا أو حقن قيم مسمومة في الكاش (`Cache Poisoning`). لذا اربط Redis دائمًا بـ`127.0.0.1` أو شبكة VPC معزولة، وفعّل المصادقة عبر Redis ACLs وكلمة مرور قوية من متغيرات البيئة مع تشفير TLS في الإنتاج، وتجنب تخزين ترويسات غير موثوقة (مثل `Host` أو `X-Forwarded-Host`) داخل مفاتيح الكاش أو محتواه.",
          ],
          en: [
            "When a request exceeds its quota, respond with **`429 Too Many Requests`** and explicit client guidance headers: `Retry-After` (in seconds), `X-RateLimit-Limit`, and `X-RateLimit-Remaining`. Never blindly trust client-supplied `X-Forwarded-For` headers when keying IP rate limiters—an attacker can forge a fresh IP on every request unless your server strips untrusted hops and only trusts explicitly configured reverse proxies.",
            "From an infrastructure security standpoint, Redis is designed for private networks, never the public internet. Leaving port `6379` bound to `0.0.0.0` without authentication exposes session tokens and cached PII to instant exfiltration or **cache poisoning**. Always bind Redis to `127.0.0.1` or a private subnet, enforce strong ACL credentials from environment variables (`process.env.REDIS_URL`) over TLS in production, and never build cache keys or responses from unvalidated headers such as `Host` or `X-Forwarded-Host`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// rate-limit-http-guard.ts
import type { IncomingMessage, ServerResponse } from "node:http";
import type { RedisSlidingWindowLimiter } from "./sliding-window-rate-limiter.js";

const TRUSTED_PROXY_IPS = new Set(["127.0.0.1", "::1", "10.0.0.2"]);

// Derive client IP safely: honor X-Forwarded-For ONLY when direct peer is a trusted proxy
export function resolveClientIp(req: IncomingMessage): string {
  const peerIp = req.socket.remoteAddress ?? "unknown";
  if (!TRUSTED_PROXY_IPS.has(peerIp)) {
    return peerIp;
  }
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim().length > 0) {
    // Take the rightmost untrusted hop added by the trusted proxy
    const hops = forwarded.split(",").map((ip) => ip.trim()).filter(Boolean);
    return hops.at(-1) ?? peerIp;
  }
  return peerIp;
}

export async function enforceLoginRateLimit(
  req: IncomingMessage,
  res: ServerResponse,
  limiter: RedisSlidingWindowLimiter,
): Promise<boolean> {
  const clientIp = resolveClientIp(req);
  const decision = await limiter.check("auth-login", clientIp, 5, 60_000);

  res.setHeader("X-RateLimit-Limit", String(decision.limit));
  res.setHeader("X-RateLimit-Remaining", String(decision.remaining));

  if (!decision.allowed) {
    res.setHeader("Retry-After", String(decision.retryAfterSeconds));
    res.writeHead(429, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        error: "too_many_requests",
        retryAfterSeconds: decision.retryAfterSeconds,
      }),
    );
    return false;
  }

  return true;
}`,
          explanation: {
            ar: "تحمي `resolveClientIp` محدد المعدل من تزوير `X-Forwarded-For` عبر فحص عنوان الوكيل المباشر مقابل `TRUSTED_PROXY_IPS`، وتضبط `enforceLoginRateLimit` ترويسات المعدل وتعيد `429` مع `Retry-After` عند تجاوز الحصة.",
            en: "`resolveClientIp` prevents `X-Forwarded-For` spoofing by only consulting the header when the direct TCP peer is in `TRUSTED_PROXY_IPS`, while `enforceLoginRateLimit` attaches standard rate-limit headers and returns `429` with `Retry-After` when throttled.",
          },
          expectedOutput: `Direct client spoofing X-Forwarded-For: 1.2.3.4 -> ignored; keyed by real peer IP
Trusted proxy 10.0.0.2 -> extracts real client IP -> enforces 5 req/min -> HTTP 429 on 6th attempt`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: عزل مفاتيح البيانات الخاصة وحماية Redis على `127.0.0.1`",
            en: "Security: Strict PII cache-key isolation and binding Redis to `127.0.0.1` with auth",
          },
          body: {
            ar: "لا تخزّن أبدًا استجابات تحتوي على بيانات تعريف شخصية (`PII`) أو صلاحيات تحت مفتاح عام مثل `api:dashboard`؛ بل اربط المفتاح دائمًا بمعرّف المستأجر والمستخدم والدور، وامنَع مفاتيح الكاش من الاعتماد على ترويسات غير موثوقة تفتح باب **تسميم الكاش (`Cache Poisoning`)**. وعلى مستوى الخادم، اربط Redis بـ`127.0.0.1` (أو شبكة خاصة معزولة) مع تفعيل المصادقة القوية (`ACL` / `requirepass`) وTLS، ولا تضع كلمة مرور Redis في الشيفرة المصدرية أبدًا بل اقرأها من متغيرات البيئة.",
            en: "Never cache responses containing PII or role-scoped data under a shared key such as `api:dashboard`: always scope keys by `tenantId`, `userId`, and role, and exclude untrusted request headers to prevent **cache poisoning**. At the infrastructure layer, bind Redis strictly to `127.0.0.1` (or an isolated private VPC) with ACL authentication and TLS enabled, loading credentials exclusively from environment variables.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "استدعاء `INCR` و`EXPIRE` كأمرين منفصلين بدل سكربت `Lua` ذري",
          en: "Calling `INCR` and `EXPIRE` as two separate commands instead of an atomic Lua script",
        },
        body: {
          ar: "إذا سقطت عملية Node.js أو انقطعت الشبكة بعد `INCR` وقبل `EXPIRE`، يبقى مفتاح محدد المعدل في Redis بلا TTL إلى الأبد، مما يسبب حظرًا دائمًا للمستخدم أو تسربًا لا نهائيًا في ذاكرة Redis. نفّذ دائمًا التحديث وضبط المهلة داخل سكربت `Lua` واحد.",
          en: "If Node.js crashes or drops the socket between `INCR` and `EXPIRE`, the rate-limit key persists in Redis forever with no TTL—permanently locking out a user or leaking Redis memory. Always execute counter updates and expiration inside one atomic Lua script.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخزين مفاتيح كاش بدون `TTL` صريح أو استخدام `KEYS *` في الإنتاج",
          en: "Writing cache keys without an explicit `TTL` or running `KEYS *` in production",
        },
        body: {
          ar: "المفاتيح التي لا تملك TTL تبقى في الذاكرة حتى إخلائها عشوائيًا أو امتلاء Redis، كما أن تشغيل الأمر `KEYS *` لمسح مفاتيح مجموعة ما يُجمّد خادم Redis أحادي الخيط ويُعطّل كل التطبيقات المتصلة به. استخدم `TTL` صريحًا دائمًا واستبدل `KEYS` بالأمر التدريجي `SCAN` أو بإصدار المفتاح (`v2`).",
          en: "Keys without explicit TTLs linger indefinitely and cause unpredictable evictions, while calling `KEYS *` to invalidate prefixes blocks Redis's single command thread and stalls every connected service. Always set explicit TTLs and use `SCAN` or versioned key prefixes instead of `KEYS`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء دالة تخزين مؤقت معزول بـ`Cache-Aside` و`TTL Jitter`",
          en: "Implement an isolated `Cache-Aside` helper with `TTL Jitter`",
        },
        prompt: {
          ar: "اكتب دالة `getScopedCached<T>(redis, ctx, resource, baseTtlSec, loader)` تبني مفتاحًا معزولًا بـ`tenantId` و`userId`، وتتحقق من صحة المقاطع، وتطبق `Cache-Aside` مع تشتيت `±10%` لـTTL وتراجع آمن (`Fail-Open`) إلى `loader()` إذا فشل Redis.",
          en: "Implement `getScopedCached<T>(redis, ctx, resource, baseTtlSec, loader)` that builds a `tenantId`+`userId` scoped key, validates key segments, applies `Cache-Aside` with `±10%` TTL jitter, and fails open to `loader()` if Redis throws.",
        },
        requirements: {
          ar: [
            "التحقق بتعبير نمطي من أن `tenantId` و`userId` و`resource` لا تحتوي على `:` أو `*` أو مسافات.",
            "قراءة المفتاح من Redis وإرجاع القيمة المفكّكة عند الإصابة.",
            "عند الإخفاق أو خطأ Redis، استدعاء `loader()` ثم محاولة الحفظ في Redis بـTTL مشتّت `±10%` دون إسقاط الطلب إذا فشل الحفظ.",
          ],
          en: [
            "Validate `tenantId`, `userId`, and `resource` against an allowlist regex rejecting `:`, `*`, and whitespace.",
            "Return the parsed cached object on a Redis hit.",
            "On miss or Redis read error, call `loader()`, write back with `±10%` jittered TTL, and swallow write errors after logging.",
          ],
        },
        hint: {
          ar: "استخدم `randomInt` من `node:crypto` لحساب الإزاحة العشوائية، وغلّف كل استدعاء لـ`redis.get` و`redis.set` بكتلة `try/catch` مستقلة.",
          en: "Use `randomInt` from `node:crypto` for bounded jitter, and wrap `redis.get` and `redis.set` in independent `try/catch` blocks.",
        },
        solution: {
          language: "typescript",
          code: `import { randomInt } from "node:crypto";

export interface ScopedContext {
  tenantId: string;
  userId: string;
}

export interface MinimalRedis {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, opts: { EX: number }): Promise<string | null>;
}

const SAFE_SEGMENT = /^[a-zA-Z0-9_-]{1,64}$/;

export async function getScopedCached<T>(
  redis: MinimalRedis,
  ctx: ScopedContext,
  resource: string,
  baseTtlSec: number,
  loader: () => Promise<T>,
): Promise<T> {
  for (const segment of [ctx.tenantId, ctx.userId, resource]) {
    if (!SAFE_SEGMENT.test(segment)) {
      throw new Error(\`Unsafe cache key segment: \${segment}\`);
    }
  }

  const key = \`sanad:v1:private:\${ctx.tenantId}:\${ctx.userId}:\${resource}\`;

  try {
    const raw = await redis.get(key);
    if (raw !== null) {
      return JSON.parse(raw) as T;
    }
  } catch (err) {
    console.warn("[cache] Read error, falling back to loader:", err);
  }

  const value = await loader();
  const delta = Math.max(1, Math.floor(baseTtlSec * 0.1));
  const jitteredTtl = Math.max(5, baseTtlSec + randomInt(-delta, delta + 1));

  try {
    await redis.set(key, JSON.stringify(value), { EX: jitteredTtl });
  } catch (err) {
    console.warn("[cache] Write error ignored:", err);
  }

  return value;
}`,
          explanation: {
            ar: "تحققنا من أمان كل مقطع قبل بناء المفتاح المعزول، وعزلنا أخطاء قراءة وكتابة Redis حتى لا تُعطّل الخدمة، وطبقنا تشتيتًا عشوائيًا `±10%` على مدة الصلاحية.",
            en: "Every key segment is validated against an allowlist regex, Redis read/write failures degrade gracefully to `loader()`, and `randomInt` staggers TTL expiration by `±10%`.",
          },
        },
      },
      {
        title: {
          ar: "محدد معدل ذري بالنافذة الثابتة (`Fixed Window Lua Script`)",
          en: "Build an atomic Fixed-Window rate limiter Lua script and TypeScript wrapper",
        },
        prompt: {
          ar: "اكتب سكربت `Lua` ذريًا وغلاف TypeScript `checkFixedWindow(redis, key, limit, windowSec)` يستخدم `INCR` و`EXPIRE` (عندما تصبح القيمة 1 فقط) و`TTL` لإرجاع `{ allowed, remaining, retryAfterSeconds }` بدون أي سباق تزامن.",
          en: "Write an atomic Redis Lua script and TypeScript wrapper `checkFixedWindow(redis, key, limit, windowSec)` that combines `INCR`, conditional `EXPIRE` on count `1`, and `TTL` to return `{ allowed, remaining, retryAfterSeconds }` race-free.",
        },
        requirements: {
          ar: [
            "ضبط `EXPIRE` داخل سكربت Lua فقط عندما يكون العداد يساوي 1 (أو إذا كان `TTL` سالبًا كحماية إضافية).",
            "إرجاع `{ allowed: true, remaining, retryAfterSeconds: 0 }` عند عدم تجاوز الحد.",
            "إرجاع `{ allowed: false, remaining: 0, retryAfterSeconds: ttl }` عند تجاوز `limit`.",
          ],
          en: [
            "Invoke `EXPIRE` inside Lua when the incremented counter equals `1` (or if `TTL` is `< 0` as a safety guard).",
            "Return `{ allowed: true, remaining, retryAfterSeconds: 0 }` while within quota.",
            "Return `{ allowed: false, remaining: 0, retryAfterSeconds: ttl }` once `limit` is exceeded.",
          ],
        },
        hint: {
          ar: "داخل Lua، استدعِ `local count = redis.call('INCR', key)` ثم `local ttl = redis.call('TTL', key)`؛ وإذا كان `count == 1 or ttl < 0` استدعِ `EXPIRE` واضبط `ttl = windowSec`.",
          en: "In Lua, call `local count = redis.call('INCR', key)` then check `local ttl = redis.call('TTL', key)`; if `count == 1 or ttl < 0`, call `EXPIRE` and set `ttl = windowSec`.",
        },
        solution: {
          language: "typescript",
          code: `export interface FixedWindowEvalClient {
  eval(
    script: string,
    opts: { keys: string[]; arguments: string[] },
  ): Promise<[number, number, number]>;
}

export const FIXED_WINDOW_LUA = \`
local key = KEYS[1]
local limit = tonumber(ARGV[1])
local windowSec = tonumber(ARGV[2])

local count = redis.call("INCR", key)
local ttl = redis.call("TTL", key)
if count == 1 or ttl < 0 then
  redis.call("EXPIRE", key, windowSec)
  ttl = windowSec
end

if count > limit then
  return {0, 0, math.max(1, ttl)}
end

return {1, limit - count, 0}
\`;

export async function checkFixedWindow(
  redis: FixedWindowEvalClient,
  key: string,
  limit: number,
  windowSec: number,
): Promise<{ allowed: boolean; remaining: number; retryAfterSeconds: number }> {
  const [allowed, remaining, retryAfterSeconds] = await redis.eval(
    FIXED_WINDOW_LUA,
    {
      keys: [key],
      arguments: [String(limit), String(windowSec)],
    },
  );
  return {
    allowed: allowed === 1,
    remaining,
    retryAfterSeconds,
  };
}`,
          explanation: {
            ar: "يضمن الفحص المزدوج `count == 1 or ttl < 0` داخل Lua ألا يبقى أي مفتاح بلا TTL، ويعيد السكربت قرار السماح والرصيد المتبقي وزمن الانتظار في رحلة شبكة واحدة.",
            en: "The `count == 1 or ttl < 0` guard inside Lua guarantees no key is ever left immortal without a TTL, returning admission status, remaining quota, and retry delay atomically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم نمط `Cache-Aside` مع `TTL` صريح وتشتيت عشوائي (`TTL Jitter`) وإبطال واضح بعد نجاح التعديل في قاعدة البيانات.",
      "اعزل جميع مفاتيح البيانات الخاصة بتضمين `tenantId` و`userId` والدور مع التحقق من خلوّ المقاطع من المحارف الخاصة لمنع تسرب البيانات بين المستخدمين.",
      "اكبح تدافع الكاش (`Cache Stampede`) بدمج الطلبات المتزامنة (`Single-Flight`) داخل العملية مع الأقفال الموزعة للبيانات عالية الطلب.",
      "نفّذ محددات المعدل عبر نصوص `Lua` ذرية في Redis لتجنب سباقات `INCR`/`EXPIRE`، وفضّل النافذة المتحركة (`Sliding Window`) لمنع اندفاعات الحدود.",
      "اربط Redis بـ`127.0.0.1` أو شبكة خاصة معزولة مع مصادقة ACL وTLS، ولا تثق بترويسة `X-Forwarded-For` إلا من وكلاء موثوقين صراحةً.",
    ],
    takeawaysEn: [
      "Apply `Cache-Aside` with explicit jittered TTLs and deterministic cache deletion after database writes commit.",
      "Scope every private cache key by `tenantId`, `userId`, and role—validating all key segments to prevent cross-user leakage.",
      "Defeat cache stampedes by combining in-process `Single-Flight` promise coalescing with randomized TTLs and distributed locks.",
      "Execute rate limiters inside atomic Redis Lua scripts to eliminate `INCR`/`EXPIRE` races, preferring sliding windows to prevent boundary bursts.",
      "Bind Redis strictly to `127.0.0.1` or a private subnet with ACL authentication and TLS, and only honor `X-Forwarded-For` from explicitly trusted proxies.",
    ],
    glossary: [
      {
        term: "Cache-Aside (Lazy Loading)",
        definition: {
          ar: "نمط تخزين مؤقت يقرأ فيه التطبيق من الكاش أولًا، وعند الإخفاق يجلب البيانات من قاعدة البيانات ويحفظها في الكاش مع TTL صريح.",
          en: "A caching pattern where the application checks the cache first, loads from the database on misses, populates the cache with a TTL, and invalidates on writes.",
        },
      },
      {
        term: "Cache Stampede (Thundering Herd)",
        definition: {
          ar: "اندفاع مئات الطلبات المتزامنة نحو قاعدة البيانات فور انتهاء صلاحية مفتاح كاش شديد الطلب لإعادة بنائه في الوقت نفسه.",
          en: "A concurrency surge where many requests miss an expired hot key simultaneously and hammer the origin database with duplicate queries.",
        },
      },
      {
        term: "Single-Flight Coalescing",
        definition: {
          ar: "تقنية لدمج الطلبات المتزامنة على المفتاح ذاته داخل العملية بحيث ينفّذ طلب واحد الاستعلام وتتقاسم بقية الطلبات وعده.",
          en: "An in-process deduplication technique where concurrent misses for the same key share a single in-flight loader promise.",
        },
      },
      {
        term: "Sliding-Window Rate Limiter",
        definition: {
          ar: "خوارزمية تحديد معدل تحسب الطلبات خلال آخر نافذة زمنية متحركة (مثل آخر 60 ثانية بالضبط) لمنع الاندفاع المزدوج عند حدود الدقائق.",
          en: "A rate-limiting algorithm that tracks requests across a rolling time interval (such as the exact last 60 seconds), eliminating fixed-window boundary bursts.",
        },
      },
      {
        term: "Cache Poisoning",
        definition: {
          ar: "ثغرة أمنية يحقن فيها المهاجم مدخلات أو ترويسات غير موثوقة لتخزين استجابة خبيثة أو خاطئة في الكاش وتقديمها لمستخدمين آخرين.",
          en: "A vulnerability where an attacker exploits unkeyed or untrusted inputs to store a malicious or wrong response in a shared cache served to other users.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-cache-and-ratelimit-demo.mjs (Node.js 22 LTS ESM)
// Self-contained simulation of Redis Cache-Aside + Single-Flight + Sliding Window
import { randomInt, randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

class InMemoryRedisSim {
  #strings = new Map();
  #zsets = new Map();

  async get(key) {
    const entry = this.#strings.get(key);
    if (!entry) return null;
    if (Date.now() >= entry.expiresAt) {
      this.#strings.delete(key);
      return null;
    }
    return entry.value;
  }

  async set(key, value, { EX }) {
    this.#strings.set(key, { value, expiresAt: Date.now() + EX * 1000 });
    return "OK";
  }

  // Mirrors the exact atomic Sliding-Window Lua script logic
  async slidingWindowCheck(key, limit, windowMs) {
    const now = Date.now();
    const list = (this.#zsets.get(key) ?? []).filter((item) => item.score > now - windowMs);
    if (list.length >= limit) {
      const retryAfterMs = Math.max(1, list[0].score + windowMs - now);
      this.#zsets.set(key, list);
      return { allowed: false, remaining: 0, retryAfterSeconds: Math.ceil(retryAfterMs / 1000) };
    }
    list.push({ score: now, member: \`\${now}:\${randomUUID()}\` });
    this.#zsets.set(key, list);
    return { allowed: true, remaining: limit - list.length, retryAfterSeconds: 0 };
  }
}

const redis = new InMemoryRedisSim();
const inFlight = new Map();
let dbReads = 0;

async function getUserCourseProgress(tenantId, userId) {
  const key = \`sanad:v2:private:\${tenantId}:\${userId}:progress\`;
  const hit = await redis.get(key);
  if (hit) return JSON.parse(hit);

  if (inFlight.has(key)) return inFlight.get(key);

  const promise = (async () => {
    dbReads += 1;
    await delay(40); // Simulated PostgreSQL query
    const record = { tenantId, userId, completedLessons: 12 };
    const ttl = 60 + randomInt(-6, 7); // 60s +/- 10% jitter
    await redis.set(key, JSON.stringify(record), { EX: ttl });
    return record;
  })();

  inFlight.set(key, promise);
  try {
    return await promise;
  } finally {
    inFlight.delete(key);
  }
}

// 1) 10 concurrent misses for the same user -> coalesced into 1 DB query
const batch = await Promise.all(
  Array.from({ length: 10 }, () => getUserCourseProgress("academy_1", "u_99")),
);
console.log("Coalesced results:", batch.length, "| Total DB reads:", dbReads);

// 2) Sliding-window rate limiter: 3 requests per 10 seconds
for (let attempt = 1; attempt <= 4; attempt += 1) {
  const decision = await redis.slidingWindowCheck("sanad:rl:sw:login:198.51.100.7", 3, 10_000);
  console.log(\`Attempt #\${attempt}:\`, decision);
}`,
    quiz: [
      {
        questionAr:
          "لماذا يُعدّ تنفيذ `INCR` متبوعًا بـ`EXPIRE` كأمرين منفصلين من Node.js خطأً هندسيًا في محدد المعدل؟",
        questionEn:
          "Why is issuing `INCR` followed by `EXPIRE` as two separate Redis calls from Node.js a bug in a rate limiter?",
        optionsAr: [
          "لأن Redis لا يدعم الأمر `EXPIRE` على المفاتيح الرقمية.",
          "لأن تعطل العملية أو انقطاع الاتصال بين الأمرين يترك المفتاح بلا `TTL` إلى الأبد، ما قد يحظر العميل دائمًا.",
          "لأن `INCR` يمسح قيمة `TTL` الموجودة تلقائيًا في كل مرة.",
          "لأن `EXPIRE` يعمل فقط مع النصوص التي تتجاوز 1 كيلوبايت.",
        ],
        optionsEn: [
          "Because Redis does not support `EXPIRE` on integer keys.",
          "Because a crash or network drop between the two calls leaves the key without a TTL forever, permanently locking out the client.",
          "Because `INCR` automatically clears an existing TTL on every call.",
          "Because `EXPIRE` only applies to strings larger than 1 KB.",
        ],
        answer: 1,
        explanationAr:
          "الفصل بين `INCR` و`EXPIRE` يخلق سباق تزامن عند فشل الاتصال بينهما؛ بينما يضمن سكربت `Lua` الذري تنفيذ الزيادة وضبط `TTL` كوحدة واحدة لا تتجزأ.",
        explanationEn:
          "Splitting `INCR` and `EXPIRE` creates a crash window that leaves keys immortal; an atomic Redis Lua script executes both steps as a single indivisible operation.",
      },
      {
        questionAr:
          "ما الطريقة الصحيحة لمنع تسرب بيانات مستخدم خاص إلى مستخدم آخر عبر Redis؟",
        questionEn:
          "What is the correct way to prevent private user data stored in Redis from being served to another user?",
        optionsAr: [
          "استخدام مفتاح عام مثل `profile:current` مع `TTL` قصير مدته 5 ثوانٍ.",
          "تضمين معرّف المستأجر ومعرّف المستخدم ونطاق الصلاحية في مفتاح الكاش بعد التحقق من صحة المقاطع.",
          "تخزين البيانات بصيغة Base64 بدل JSON دون تغيير اسم المفتاح.",
          "تعطيل التحديث التلقائي للكاش عند تعديل الملف الشخصي.",
        ],
        optionsEn: [
          "Use a generic key like `profile:current` with a short 5-second TTL.",
          "Scope the cache key with validated `tenantId`, `userId`, and role/permission segments.",
          "Encode payloads in Base64 instead of JSON while keeping a shared key.",
          "Disable cache invalidation on profile updates.",
        ],
        answer: 1,
        explanationAr:
          "العزل الصارم لمفتاح الكاش بتضمين هوية المستأجر والمستخدم والدور هو الضمان الهيكلي الوحيد لعدم تقاطع بيانات المستخدمين في الكاش المشترك.",
        explanationEn:
          "Embedding validated tenant, user, and role scopes directly into the cache key structurally prevents cross-user data collisions.",
      },
      {
        questionAr:
          "كيف تساعد تقنيتا `Single-Flight Coalescing` و`TTL Jitter` في حماية PostgreSQL؟",
        questionEn:
          "How do `Single-Flight Coalescing` and `TTL Jitter` protect PostgreSQL?",
        optionsAr: [
          "تُشفّران استعلامات SQL قبل إرسالها إلى قاعدة البيانات.",
          "تدمج الأولى الطلبات المتزامنة على المفتاح المنتهي في استعلام واحد، وتُفرّق الثانية أوقات انتهاء المفاتيح لكبح تدافع الكاش (`Cache Stampede`).",
          "تحوّلان كل عمليات الكتابة إلى عمليات قراءة فقط.",
          "تُلغيان الحاجة إلى أي مدة صلاحية (`TTL`) في Redis.",
        ],
        optionsEn: [
          "They encrypt SQL queries before sending them to PostgreSQL.",
          "Single-flight merges concurrent misses for an expired key into one DB query, while TTL jitter staggers expiration timestamps to prevent cache stampedes.",
          "They convert database writes into read-only transactions.",
          "They eliminate the need to configure any TTL in Redis.",
        ],
        answer: 1,
        explanationAr:
          "يدمج `Single-Flight` الطلبات المتزامنة في وعد واحد، بينما يمنع `TTL Jitter` انتهاء مجموعة كبيرة من المفاتيح في الثانية ذاتها.",
        explanationEn:
          "Single-flight deduplicates concurrent misses into a single upstream query, and TTL jitter spreads expirations so hot keys do not expire simultaneously.",
      },
      {
        questionAr:
          "أي إجراء أمني يُعدّ إلزاميًا عند تشغيل Redis لخدمة تطبيق Node.js إنتاجي؟",
        questionEn:
          "Which security control is mandatory when deploying Redis for a production Node.js backend?",
        optionsAr: [
          "ربط Redis على `0.0.0.0:6379` دون كلمة مرور لتسهيل التصحيح عن بُعد.",
          "تشغيل الأمر `KEYS *` في كل طلب للتحقق من عدم وجود مفاتيح زائدة.",
          "ربط Redis بـ`127.0.0.1` أو شبكة خاصة معزولة مع تفعيل المصادقة (`ACL`/`requirepass`) وتشفير TLS.",
          "بناء مفتاح الكاش مباشرةً من ترويسة `X-Forwarded-Host` القادمة من المتصفح.",
        ],
        optionsEn: [
          "Bind Redis to `0.0.0.0:6379` without authentication for easy remote debugging.",
          "Run `KEYS *` on every request to audit unexpected keys.",
          "Bind Redis to `127.0.0.1` or an isolated private network with ACL authentication and TLS.",
          "Build cache keys directly from raw client `X-Forwarded-Host` headers.",
        ],
        answer: 2,
        explanationAr:
          "تعريض Redis للإنترنت دون مصادقة يعرّض جميع الجلسات والبيانات للسرقة أو التسميم، كما أن الثقة بترويسات العميل في مفاتيح الكاش تفتح ثغرة `Cache Poisoning`.",
        explanationEn:
          "Exposing Redis publicly without authentication risks full data compromise and cache poisoning; always bind it privately with ACL auth and TLS.",
      },
    ],
  },
  {
    slug: "nodejs-background-jobs-queues",
    titleAr: "المهام الخلفية والطوابير والإعادة الآمنة",
    titleEn: "Background jobs, queues, and idempotent retries",
    summaryAr:
      "فصل الأعمال البطيئة وغير الموثوقة (إرسال البريد، توليد ملفات PDF، واستدعاء Webhooks) عن دورة طلب HTTP في Node.js 22 عبر طوابير المهام الخلفية: الرد الفوري بـ`202 Accepted`، تصميم سياسات إعادة المحاولة بالتراجع الأسي والتشتيت العشوائي (`Exponential Backoff + Jitter`)، عزل الرسائل المسمومة في طابور الرسائل الميتة (`Dead-Letter Queue`)، ضمان عدم تكرار الآثار الجانبية بمفاتيح التكافؤ (`Idempotency Keys`)، وتنفيذ إغلاق رشيق للعمال (`Graceful Worker Shutdown`).",
    summaryEn:
      "Decoupling slow and failure-prone work (email delivery, PDF generation, outbound webhooks) from HTTP request lifecycles in Node.js 22 with background job queues: responding immediately with `202 Accepted`, engineering exponential backoff with full jitter retries, isolating poison pills into Dead-Letter Queues (DLQ), preventing duplicate side effects under at-least-once delivery via idempotency keys, and implementing graceful worker shutdown on `SIGTERM`/`SIGINT`.",
    duration: "120 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/process.html#signal-events",
    prerequisitesAr: [
      "فهم المعالجة غير المتزامنة في Node.js 22 و`AbortSignal` و`Promise`.",
      "إلمام بأساسيات Redis وPostgreSQL وبناء واجهات HTTP REST.",
      "فهم الفرق بين أخطاء الشبكة المؤقتة (`5xx`/`Timeout`) وأخطاء التحقق الدائمة (`4xx`).",
    ],
    prerequisitesEn: [
      "Comfort with Node.js 22 async patterns, `AbortSignal`, and Promises.",
      "Foundational familiarity with Redis, PostgreSQL, and REST API design.",
      "Understanding the difference between transient failures (`5xx`/timeouts) and permanent validation failures (`4xx`).",
    ],
    objectivesAr: [
      "فصل المهام البطيئة (البريد، تقارير PDF، Webhooks) عن طلب HTTP وإرجاع `202 Accepted` مع معرّف متابعة المهمة.",
      "تطبيق خوارزمية إعادة المحاولة بالتراجع الأسي والتشتيت الكامل (`Exponential Backoff + Full Jitter`) مع التمييز الصارم بين الأخطاء القابلة للإعادة والأخطاء الدائمة.",
      "تصميم طابور الرسائل الميتة (`Dead-Letter Queue / DLQ`) لالتقاط المهام التي استنفدت محاولاتها وتحليلها وإعادة تشغيلها بأمان.",
      "تطبيق مفاتيح التكافؤ (`Idempotency Keys`) لمنع تكرار الآثار الجانبية (مثل الخصم المزدوج أو إرسال بريدين) في أنظمة التسليم `At-Least-Once`.",
      "بناء إغلاق رشيق (`Graceful Shutdown`) لعملية العامل الخلفي عند استلام `SIGTERM` أو `SIGINT` دون بتر المهام قيد التنفيذ، مع منع تسرب الأسرار في حمولات الطابور.",
    ],
    objectivesEn: [
      "Decouple slow email, PDF, and webhook workflows from HTTP handlers by enqueuing jobs and returning `202 Accepted`.",
      "Implement exponential backoff with full jitter while classifying transient retryable failures separately from permanent errors.",
      "Design Dead-Letter Queues (DLQ) to quarantine exhausted poison-pill jobs for inspection and controlled replay.",
      "Enforce idempotency keys so at-least-once queue delivery never triggers duplicate charges, emails, or webhook dispatches.",
      "Implement graceful worker shutdown on `SIGTERM`/`SIGINT` while ensuring raw secrets and credentials are never stored in job payloads or DLQs.",
    ],
    explanationAr: [
      "عندما يضغط الطالب على «إصدار شهادة إتمام الدورة» أو يُتمّ عملية تسجيل تتطلب إرسال بريد ترحيبي وتوليد ملف PDF وإشعار نظام خارجي عبر Webhook، فإن تنفيذ كل هذه الخطوات متزامنًا داخل معالج HTTP يخلق تجربة بطيئة وهشّة: أي تأخير لثوانٍ في مزوّد البريد سيجعل المتصفح ينتظر بلا داعٍ أو ينقطع الاتصال، وقد يُسقط تعطل مزوّد خارجي واحد طلب التسجيل بأكمله. الحل المعماري المعتمد في الخوادم الإنتاجية هو **فصل المهام الخلفية عبر طوابير المهام (`Background Job Queues`)**: يحفظ مسار HTTP البيانات الأساسية في PostgreSQL، ثم يضع رسالة مهمة خفيفة في الطابور (مثل Redis Streams / BullMQ أو جدول Transactional Outbox) ويرد فورًا برمز **`202 Accepted`**، بينما تتولى عمليات **عمال خلفية مستقلة (`Worker Processes`)** تنفيذ العمل البطيء بمعدل متحكم فيه (`Concurrency Limit`).",
      "في الأنظمة الموزعة لا تُعدّ الأعطال استثناءً بل حالة يومية: قد يرجع مزوّد البريد `429` أو `503` لثوانٍ أو تنقطع شبكة Webhook مؤقتًا. إعادة المحاولة الفورية بلا تأخير (`Tight Retry Loop`) تُفاقم العطل وتُغرق الخدمة المصابة؛ لذا نعتمد **التراجع الأسي مع التشتيت الكامل (`Exponential Backoff + Full Jitter`)** لحساب فترة الانتظار قبل كل محاولة (`random(0, min(cap, base * 2^attempt))`)، مع التمييز الصريح بين **الأخطاء المؤقتة (`Retryable`)** و**الأخطاء الدائمة (`Non-Retryable`)** مثل عنوان بريد غير صالح (`400`) لا جدوى من إعادته. وعندما تستنفد مهمةٌ حدّ المحاولات الأقصى (مثل 5 محاولات)، تُنقل تلقائيًا إلى **طابور الرسائل الميتة (`Dead-Letter Queue / DLQ`)** حتى لا تسدّ الطابور الرئيسي وتبقى متاحة للفحص والتنبيه وإعادة التشغيل بعد إصلاح السبب.",
      "القاعدة الذهبية في هندسة الطوابير هي أن معظم الطوابير الإنتاجية توفر ضمان **التسليم مرة واحدة على الأقل (`At-Least-Once Delivery`)** لا مرة واحدة بالضبط: قد يُنهي العامل إرسال البريد أو استدعاء بوابة الدفع ثم ينقطع الاتصال قبل إرسال إقرار الإتمام (`ACK`) إلى الوسيط، فيُعيد الوسيط تسليم المهمة ذاتها لعامل آخر! لمنع حدوث آثار جانبية مزدوجة (خصم مرتين أو إرسال فاتورتين)، نُصمم كل معالج مهمة ليكون **متكافئًا (`Idempotent`)** عبر **مفتاح تكافؤ فريد (`Idempotency Key`)** مثل `invoice-email:order_9842` يُسجَّل ذريًا بقيد فريد في قاعدة البيانات أو Redis قبل تنفيذ الأثر الخارجي.",
      "أخيرًا، يمرّ كل عامل خلفي في بيئات الحاويات وKubernetes بعمليات نشر متكررة ترسل إشارتَي **`SIGTERM` و`SIGINT`**. إذا توقفت عملية العامل فورًا في منتصف توليد ملف PDF أو تحديث سجل، تبقى الموارد معلّقة والأقفال عالقة وتُفقد حالة المهمة. يفرض **الإغلاق الرشيق (`Graceful Worker Shutdown`)** ثلاث خطوات حتمية: إيقاف سحب أي مهام جديدة فور استلام الإشارة، وإمهال المهام قيد التنفيذ (`In-Flight Jobs`) وقتًا محددًا للاكتمال النظيف عبر `Promise.allSettled` و`AbortSignal.timeout()`، ثم إغلاق اتصالات Redis وPostgreSQL قبل الخروج برمز `0`.",
    ],
    explanationEn: [
      "When a student requests a course completion certificate or completes enrollment—triggering welcome emails, PDF rendering, and outbound webhooks—running those steps inline inside an HTTP handler makes your API slow and fragile. A 10-second hiccup in an email provider stalls client connections and can fail the entire enrollment request. The production architecture is **asynchronous decoupling via Background Job Queues**: the HTTP handler commits the core state to PostgreSQL, enqueues a compact job descriptor (in Redis/BullMQ or a transactional outbox), and returns **`202 Accepted`** immediately while dedicated **worker processes** execute slow I/O with bounded concurrency.",
      "In distributed systems, transient failures are routine: upstream webhook endpoints time out or return `429`/`503`. Immediate tight-loop retries amplify outages into retry storms. Reliable workers apply **Exponential Backoff with Full Jitter** (`random(0, min(cap, base * 2^attempt))`), strictly separate **retryable transient errors** from **permanent errors** (such as HTTP `400` malformed payloads that should fail immediately), and route exhausted jobs into a **Dead-Letter Queue (DLQ)** so poison pills never clog active workers and operators can inspect, alert on, and replay them safely.",
      "A fundamental distributed-systems law is that practical queues deliver **At-Least-Once**, not magically once: a worker may finish sending an email or charging a card and crash milliseconds before acknowledging (`ACK`) the job to the broker, causing another worker to run the exact same job again. Every side-effecting handler must therefore be **idempotent**, guarded by a deterministic **Idempotency Key** (for example, `cert-email:enrollment_7741`) persisted atomically via a unique constraint or Redis lock so replays short-circuit cleanly without duplicating side effects.",
      "Finally, containerized workers receive **`SIGTERM`** and **`SIGINT`** during rolling deployments and autoscaling. Killing the process abruptly mid-job corrupts temporary files, leaves locks dangling, and forces unnecessary retries. **Graceful Worker Shutdown** halts polling for new jobs immediately upon signal receipt, drains active **in-flight jobs** up to a hard shutdown budget (`AbortSignal.timeout`), releases database and Redis pools cleanly, and exits with status `0`.",
    ],
    sections: [
      {
        title: {
          ar: "فصل المهام البطيئة عن HTTP بنمط `202 Accepted` وحمولات خفيفة وآمنة",
          en: "Decoupling slow work from HTTP with `202 Accepted` and lean, safe payloads",
        },
        paragraphs: {
          ar: [
            "اجعل حمولة المهمة (`Job Payload`) صغيرة ومحددة بوضوح: مرّر المعرّفات (`enrollmentId`, `templateVersion`) ومفتاح التكافؤ (`idempotencyKey`) ومعرّف التتبّع (`correlationId`)، ودع العامل يجلب أحدث حالة للسجل من قاعدة البيانات وقت التنفيذ. هذا النهج يقلل استهلاك ذاكرة الطابور، ويمنع معالجة بيانات أصبحت قديمة أثناء انتظار المهمة في الطابور، والأهم أنه يجنّبك تخزين بيانات حساسة أو أسرار داخل الطابور.",
            "يرد مسار HTTP فور نجاح إدراج المهمة بالرمز **`202 Accepted`** مع ترويسة `Location` تشير إلى نقطة فحص حالة المهمة (`/api/v1/jobs/{jobId}`)، ما يمنح الواجهة الأمامية تغذية راجعة فورية ويجعل زمن استجابة API ثابتًا وسريعًا تحت الضغط.",
          ],
          en: [
            "Keep job payloads compact and reference-based: pass immutable IDs (`enrollmentId`, `templateVersion`), a deterministic `idempotencyKey`, and a `correlationId`, letting the worker load fresh domain state from PostgreSQL at execution time. Thin payloads minimize broker memory, prevent stale-snapshot bugs while a job sits queued, and ensure sensitive secrets never enter queue storage.",
            "Once enqueued, the HTTP handler returns **`202 Accepted`** with a `Location` header pointing to a job-status endpoint (`/api/v1/jobs/{jobId}`), keeping API tail latency predictable regardless of downstream email or PDF rendering speed.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// enqueue-certificate-job.ts (Node.js 22 ESM + TypeScript)
import { randomUUID } from "node:crypto";
import type { ServerResponse } from "node:http";

export interface CertificateJobPayload {
  jobId: string;
  type: "certificate.issue";
  enrollmentId: string;
  idempotencyKey: string;
  correlationId: string;
  enqueuedAt: string;
}

export interface JobQueueProducer {
  enqueue(queueName: string, job: CertificateJobPayload): Promise<void>;
}

export async function handleIssueCertificateRequest(
  enrollmentId: string,
  correlationId: string,
  producer: JobQueueProducer,
  res: ServerResponse,
): Promise<void> {
  const jobId = randomUUID();
  const payload: CertificateJobPayload = {
    jobId,
    type: "certificate.issue",
    enrollmentId,
    // Deterministic key ties side effect to the business entity, not the HTTP retry
    idempotencyKey: \`certificate.issue:\${enrollmentId}\`,
    correlationId,
    enqueuedAt: new Date().toISOString(),
  };

  await producer.enqueue("certificates", payload);

  res.writeHead(202, {
    "Content-Type": "application/json; charset=utf-8",
    Location: \`/api/v1/jobs/\${jobId}\`,
  });
  res.end(
    JSON.stringify({
      status: "accepted",
      jobId,
      statusUrl: \`/api/v1/jobs/\${jobId}\`,
    }),
  );
}`,
          explanation: {
            ar: "لا يضع المعالج سوى معرّف التسجيل `enrollmentId` ومفتاح التكافؤ الحتمي `certificate.issue:${enrollmentId}` في الطابور (دون أي رموز مصادقة أو بيانات سرية)، ثم يرد فورًا بـ`202 Accepted` ورابط متابعة الحالة.",
            en: "The handler enqueues only `enrollmentId` and a deterministic `idempotencyKey` (zero credentials or raw PII), then responds immediately with `202 Accepted` and a polling `Location` header.",
          },
          expectedOutput: `HTTP/1.1 202 Accepted
Location: /api/v1/jobs/7f3c9a12-...
{"status":"accepted","jobId":"7f3c9a12-...","statusUrl":"/api/v1/jobs/7f3c9a12-..."}`,
        },
      },
      {
        title: {
          ar: "التراجع الأسي والتشتيت الكامل (`Exponential Backoff + Full Jitter`) وطابور الرسائل الميتة (`DLQ`)",
          en: "Exponential Backoff with Full Jitter and Dead-Letter Queues (DLQ)",
        },
        paragraphs: {
          ar: [
            "إذا فشل استدعاء Webhook لـ1000 مهمة في اللحظة نفسها بسبب انقطاع شبكة مدته 10 ثوانٍ، واستخدمت كلها تراجعًا أسيًا ثابتًا بدون عشوائية (`1s`, `2s`, `4s`, `8s`)، فستنهض الـ1000 مهمة كلها في الثانية ذاتها وتُعيد إسقاط الخادم المستهدف في موجة متزامنة (`Retry Storm`). تُحل هذه المشكلة بـ**التشتيت الكامل (`Full Jitter`)**: نختار مهلة عشوائية منتظمة بين `0` و`min(capMs, baseMs * 2^attempt)`، مما يوزّع المحاولات بسلاسة على الزمن.",
            "كما يجب تصنيف الأخطاء صراحةً داخل العامل: خطأ `NonRetryableJobError` (مثل `400 Bad Request` أو سجل محذوف نهائيًا) يُنقل فورًا إلى **طابور الرسائل الميتة (`DLQ`)** دون إضاعة 5 محاولات، بينما تُعاد محاولة الأخطاء العابرة (`503`, `429`, `TimeoutError`) حتى بلوغ `maxAttempts` قبل نقلها إلى `DLQ` مع حفظ سبب الفشل وعدد المحاولات (بعد تنقية أي بيانات حساسة) لإرسال تنبيه للفريق.",
          ],
          en: [
            "If 1,000 webhook jobs fail simultaneously during a 10-second upstream hiccup and every worker uses deterministic backoff (`1s`, `2s`, `4s`, `8s`), all 1,000 jobs wake up in lockstep and trigger a cascading **retry storm**. **Full Jitter** breaks synchronization by picking a uniform random delay in `[0, min(capMs, baseMs * 2^attempt)]`, smoothing traffic back onto the recovering dependency.",
            "Workers must also distinguish error classes explicitly: a `NonRetryableJobError` (such as HTTP `400` schema mismatch or permanently deleted target) routes straight to the **Dead-Letter Queue (DLQ)** without wasting retries, whereas transient errors (`503`, `429`, `TimeoutError`) retry up to `maxAttempts` before moving to the DLQ with sanitized failure diagnostics and alerting.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// retry-and-dlq-policy.ts
import { randomInt } from "node:crypto";

export class NonRetryableJobError extends Error {
  readonly retryable = false;
  constructor(message: string) {
    super(message);
    this.name = "NonRetryableJobError";
  }
}

export interface RetryPolicy {
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
}

// Full Jitter: uniform random integer in [0, min(maxDelayMs, baseDelayMs * 2^(attempt-1))]
export function computeFullJitterDelayMs(
  attempt: number,
  policy: RetryPolicy,
): number {
  const safeAttempt = Math.max(1, attempt);
  const exponential = policy.baseDelayMs * 2 ** (safeAttempt - 1);
  const ceiling = Math.min(policy.maxDelayMs, exponential);
  return randomInt(0, Math.max(1, Math.floor(ceiling)) + 1);
}

export type FailureDisposition =
  | { action: "retry"; delayMs: number; nextAttempt: number }
  | { action: "dead-letter"; reason: string };

export function decideJobFailureAction(
  err: unknown,
  currentAttempt: number,
  policy: RetryPolicy,
): FailureDisposition {
  const message = err instanceof Error ? err.message : String(err);

  if (err instanceof NonRetryableJobError) {
    return { action: "dead-letter", reason: \`permanent_error: \${message}\` };
  }

  if (currentAttempt >= policy.maxAttempts) {
    return {
      action: "dead-letter",
      reason: \`max_attempts_exhausted (\${currentAttempt}): \${message}\`,
    };
  }

  return {
    action: "retry",
    nextAttempt: currentAttempt + 1,
    delayMs: computeFullJitterDelayMs(currentAttempt, policy),
  };
}`,
          explanation: {
            ar: "تحسب `computeFullJitterDelayMs` تأخيرًا عشوائيًا مقيدًا بسقف `maxDelayMs` لمنع عواصف إعادة المحاولة، بينما تقرر `decideJobFailureAction` فورًا إرسال الأخطاء الدائمة أو المستنفدة إلى الـ`DLQ` بدلاً من إهدار موارد العمال.",
            en: "`computeFullJitterDelayMs` spreads retry timestamps uniformly under a capped exponential ceiling, while `decideJobFailureAction` routes permanent or exhausted failures directly to the DLQ.",
          },
          expectedOutput: `Attempt 1 transient 503 -> retry in 640ms (ceiling 1000ms)
Attempt 2 transient 503 -> retry in 1410ms (ceiling 2000ms)
Attempt 5 transient 503 -> dead-letter (max_attempts_exhausted)
Attempt 1 HTTP 400      -> dead-letter immediately (permanent_error)`,
        },
        table: {
          title: {
            ar: "تصنيف أخطاء المهام الخلفية وقرار المعالجة السليم",
            en: "Classifying background job errors and failure dispositions",
          },
          headers: {
            ar: ["نوع الخطأ", "أمثلة شائعة", "إعادة المحاولة؟", "الإجراء الإنتاجي"],
            en: ["Error class", "Common examples", "Retry?", "Production action"],
          },
          rows: [
            {
              cellsAr: [
                "عابر / شبكي (`Transient`)",
                "`502`/`503`/`504`، `TimeoutError`، `ECONNRESET`",
                "نعم",
                "إعادة مجدولة بـ`Exponential Backoff + Full Jitter` حتى `maxAttempts`",
              ],
              cellsEn: [
                "Transient / network",
                "`502`/`503`/`504`, `TimeoutError`, `ECONNRESET`",
                "Yes",
                "Schedule retry with `Exponential Backoff + Full Jitter` up to `maxAttempts`",
              ],
            },
            {
              cellsAr: [
                "تحديد معدل خارجي (`Rate Limited`)",
                "استجابة `429 Too Many Requests` من مزوّد البريد أو Webhook",
                "نعم",
                "احترام ترويسة `Retry-After` إن وُجدت، وإلا استخدام التراجع الأسي مع Jitter",
              ],
              cellsEn: [
                "Upstream throttled",
                "`429 Too Many Requests` from email/webhook provider",
                "Yes",
                "Honor `Retry-After` header if present; otherwise apply jittered backoff",
              ],
            },
            {
              cellsAr: [
                "دائم / تحقق (`Permanent`)",
                "`400 Bad Request`، بريد غير صالح، سجل محذوف، خطأ نوع JSON",
                "لا",
                "نقل فوري إلى `DLQ` مع سبب منقّى وتسجيل تنبيه",
              ],
              cellsEn: [
                "Permanent / validation",
                "`400 Bad Request`, invalid email syntax, deleted record, schema mismatch",
                "No",
                "Route immediately to `DLQ` with sanitized reason and alert",
              ],
            },
            {
              cellsAr: [
                "مسموم / استنفد المحاولات (`Poison Pill`)",
                "مهمة تفشل 5 مرات متتالية أو تسبب استثناءً برمجيًا متكررًا",
                "لا (بعد السقف)",
                "عزل في `DLQ` مع حد أقصى لإعادة التشغيل اليدوي (`Replay`) بعد التصحيح",
              ],
              cellsEn: [
                "Poison pill / exhausted",
                "Job failing across all `maxAttempts` or triggering unhandled bug",
                "No (after cap)",
                "Quarantine in `DLQ` for root-cause fix and bounded manual replay",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ضمان التكافؤ (`Idempotency Keys`) لمنع الآثار الجانبية المزدوجة",
          en: "Enforcing Idempotency Keys to prevent duplicate side effects",
        },
        paragraphs: {
          ar: [
            "تخيل أن عامل إرسال الفواتير يستلم المهمة `invoice.send:inv_501`، ويرسل البريد بنجاح عبر مزوّد SMTP، لكنه ينهار قبل إرسال `ACK` للطابور. بعد 30 ثانية تنتهي مهلة الرؤية (`Visibility Timeout`) ويسلّم الطابور المهمة نفسها لعامل ثانٍ. بدون حماية التكافؤ، سيتلقى العميل الفاتورة مرتين — وفي أنظمة الدفع قد يُخصم المبلغ مرتين!",
            "لحل ذلك نطبق **مخزن تكافؤ ذريًا (`Idempotency Store`)** يمر عبر ثلاث حالات واضحة: `in_progress` (يُحجز ذريًا عبر `INSERT ... ON CONFLICT DO NOTHING` في PostgreSQL أو `SET key value NX EX` في Redis)، ثم `completed` مع حفظ ملخص النتيجة عند النجاح، أو تحرير القفل عند فشل عابر يسمح بالمحاولة التالية. وعند استدعاء مزوّد خارجي (مثل بوابات الدفع أو Webhooks)، نمرّر `Idempotency-Key` ذاته في الترويسة ليطبّق الطرف الآخر الحماية نفسها.",
          ],
          en: [
            "Suppose a billing worker dequeues `invoice.send:inv_501`, sends the email via SMTP, and crashes right before acknowledging the job. Thirty seconds later, the queue's visibility timeout expires and redelivers the same message to a second worker. Without idempotency protection, the customer receives duplicate emails—or in payment flows, gets double-charged.",
            "The remedy is an **atomic Idempotency Store** transitioning through explicit states: `in_progress` (acquired atomically via a PostgreSQL `UNIQUE` insert or Redis `SET NX EX`), `completed` (persisting the compact outcome so any future redelivery short-circuits safely), or releasing the lease if a retryable error occurred before the external side effect committed. Whenever calling downstream APIs that support it, forward the same `Idempotency-Key` header end-to-end.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// idempotent-executor.ts
export type IdempotencyRecord =
  | { status: "in_progress"; leasedUntilMs: number }
  | { status: "completed"; resultSummary: string };

export interface IdempotencyStore {
  // Atomically acquires lease if absent or expired; returns existing record otherwise
  acquire(key: string, leaseMs: number): Promise<{ acquired: true } | { acquired: false; existing: IdempotencyRecord }>;
  markCompleted(key: string, resultSummary: string): Promise<void>;
  release(key: string): Promise<void>;
}

export async function runIdempotently(
  store: IdempotencyStore,
  idempotencyKey: string,
  leaseMs: number,
  effect: () => Promise<string>,
): Promise<{ status: "executed" | "duplicate_skipped" | "in_progress"; summary?: string }> {
  const claim = await store.acquire(idempotencyKey, leaseMs);

  if (!claim.acquired) {
    if (claim.existing.status === "completed") {
      return { status: "duplicate_skipped", summary: claim.existing.resultSummary };
    }
    // Another worker currently holds an active lease -> defer cleanly
    return { status: "in_progress" };
  }

  try {
    const summary = await effect();
    await store.markCompleted(idempotencyKey, summary);
    return { status: "executed", summary };
  } catch (err) {
    // Release lease so a later backoff retry can re-attempt safely
    await store.release(idempotencyKey);
    throw err;
  }
}`,
          explanation: {
            ar: "تحجز `runIdempotently` المفتاح ذريًا قبل تشغيل الأثر الجانبي: إذا سبق إتمامه تتخطى التنفيذ بأمان (`duplicate_skipped`)، وإذا كان عامل آخر يعالجه حاليًا تتجنب التداخل، وإذا فشل الأثر تُحرّر القفل ليتمكن التراجع الأسي من إعادة المحاولة لاحقًا.",
            en: "`runIdempotently` atomically claims the idempotency key before invoking `effect()`: already-completed deliveries short-circuit as `duplicate_skipped`, concurrent leases avoid overlap, and failures release the lease for scheduled retries.",
          },
          expectedOutput: `1st delivery (key="certificate.issue:enr_42") -> executed ("pdf_sent:msg_991")
2nd redelivery (same key)                     -> duplicate_skipped ("pdf_sent:msg_991")`,
        },
      },
      {
        title: {
          ar: "الإغلاق الرشيق للعمال (`Graceful Worker Shutdown`) وأمن حمولات الطابور",
          en: "Graceful worker shutdown and securing queue/DLQ payloads",
        },
        paragraphs: {
          ar: [
            "عند نشر إصدار جديد من تطبيق Node.js، يُرسل نظام التشغيل أو Docker/Kubernetes إشارة **`SIGTERM`** (أو `SIGINT` محليًا عبر `Ctrl+C`) ويمنح العملية فترة سماح (`Grace Period` مثل 15–30 ثانية) قبل إنهاء العملية قسرًا بـ`SIGKILL`. يجب على العامل الخلفي الاستجابة لإشارة الإغلاق بتعيين علم الإيقاف (`shuttingDown = true`) لمنع سحب مهام جديدة، وتتبع كل المهام النشطة في `Set<Promise<void>>` وانتظار اكتمالها ضمن مهلة محددة قبل إغلاق اتصالات قاعدة البيانات وRedis.",
            "من منظور الأمن السيبراني، غالبًا ما تبقى رسائل الطابور وطابور الرسائل الميتة (`DLQ`) مخزنة لساعات أو أيام في Redis أو PostgreSQL وتظهر في لوحات مراقبة التشغيل والسجلات. لذلك يُحظر تمامًا وضع كلمات المرور الخام أو رموز إعادة تعيين كلمة المرور أو رموز جلسات OAuth أو أرقام البطاقات داخل حمولة المهمة. مرّر فقط معرّفات غير حساسة، وولّد الرموز المؤقتة عند لحظة التنفيذ أو اقرأ بيانات الاعتماد المشفرة من مخزن أسرار الخادم.",
          ],
          en: [
            "During rolling deploys, Docker and Kubernetes send **`SIGTERM`** (or `SIGINT` locally) and grant a finite grace window (typically 15–30 seconds) before force-killing with `SIGKILL`. A production worker registers signal handlers that flip `shuttingDown = true` to stop polling new jobs, tracks every in-flight task inside a `Set<Promise<void>>`, waits for them to settle within a strict shutdown timeout, and closes database and Redis pools before exiting cleanly.",
            "From a security perspective, queue payloads and Dead-Letter Queues are durable operational artifacts often inspected by engineers, dashboards, and log pipelines days later. Never place raw passwords, password-reset secrets, OAuth refresh tokens, API keys, or payment PAN/CVV numbers inside job payloads or DLQ records. Store opaque entity references instead, and sanitize exception metadata before persisting DLQ failure reasons.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// graceful-worker.ts
import { setTimeout as delay } from "node:timers/promises";

export interface WorkerJob {
  id: string;
  run: (signal: AbortSignal) => Promise<void>;
}

export class GracefulWorker {
  private shuttingDown = false;
  private readonly inFlight = new Set<Promise<void>>();
  private readonly stopController = new AbortController();

  constructor(private readonly maxConcurrency: number) {}

  get canAcceptMore(): boolean {
    return !this.shuttingDown && this.inFlight.size < this.maxConcurrency;
  }

  dispatch(job: WorkerJob): boolean {
    if (!this.canAcceptMore) return false;

    const task = (async () => {
      try {
        await job.run(this.stopController.signal);
        console.log(\`[worker] completed job \${job.id}\`);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error(\`[worker] job \${job.id} failed: \${msg}\`);
      }
    })();

    this.inFlight.add(task);
    void task.finally(() => {
      this.inFlight.delete(task);
    });
    return true;
  }

  async shutdown(gracePeriodMs: number, closePools: () => Promise<void>): Promise<void> {
    if (this.shuttingDown) return;
    this.shuttingDown = true;
    console.log(\`[worker] draining \${this.inFlight.size} in-flight jobs...\`);

    // Wait for in-flight jobs or expire after gracePeriodMs
    const drainAll = Promise.allSettled([...this.inFlight]);
    const outcome = await Promise.race([
      drainAll.then(() => "drained" as const),
      delay(gracePeriodMs).then(() => "timed_out" as const),
    ]);

    if (outcome === "timed_out") {
      // Signal remaining long jobs to abort cooperatively before pool close
      this.stopController.abort(new Error("Worker shutdown grace period expired"));
      await Promise.allSettled([...this.inFlight]);
    }

    await closePools();
    console.log(\`[worker] shutdown complete (\${outcome})\`);
  }
}`,
          explanation: {
            ar: "يتابع `GracefulWorker` كل مهمة قيد التنفيذ في `inFlight` ويحترم سقف التزامن `maxConcurrency`. عند استدعاء `shutdown()` يوقف استقبال مهام جديدة، ينتظر تصفية المهام الجارية خلال `gracePeriodMs`، ويرسل إشارة `AbortController` إذا تجاوزت المهلة ثم يغلق اتصالات الموارد بسلام.",
            en: "`GracefulWorker` tracks active tasks in `inFlight` under `maxConcurrency`. On `shutdown()`, it refuses new jobs, drains active work up to `gracePeriodMs`, cooperatively aborts stragglers if needed, and cleanly closes downstream pools.",
          },
          expectedOutput: `[worker] draining 2 in-flight jobs...
[worker] completed job pdf-101
[worker] completed job email-102
[worker] shutdown complete (drained)`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تخزّن أبدًا كلمات المرور أو الرموز السرية داخل حمولات الطابور أو `DLQ`",
            en: "Security: Never store raw passwords, tokens, or secrets in job payloads or DLQs",
          },
          body: {
            ar: "تُحفظ حمولات المهام ورسائل `DLQ` في الذاكرة والقرص وتُعرض في أدوات المراقبة وتُسجَّل عند حدوث الأعطال؛ لذا فإن تمرير كلمة مرور خام أو رمز JWT أو مفتاح API أو رمز إعادة تعيين غير مُجزّأ داخل حمولة مهمة البريد أو Webhook يؤدي إلى تسرب فوري للأسرار. مرّر فقط معرّف السجل (مثل `resetRequestId`)، واقرأ السر المشفر أو أنشئ رمزًا قصير العمر داخل العامل عند لحظة التنفيذ فقط، ونقِّ رسائل الخطأ قبل حفظها في `DLQ`.",
            en: "Queue messages and DLQ entries persist on disk, appear in operational dashboards, and surface in error alerts. Placing raw passwords, JWTs, OAuth tokens, API keys, or sensitive PII inside email or webhook job payloads causes severe credential leakage. Store only opaque record IDs (e.g., `resetRequestId`), retrieve secrets from the runtime secret store at execution time, and scrub authorization headers or tokens from error messages before writing to the DLQ.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "افتراض أن الطابور ينفّذ كل مهمة «مرة واحدة بالضبط» وإهمال `Idempotency Key`",
          en: "Assuming queues guarantee exactly-once execution and omitting idempotency keys",
        },
        body: {
          ar: "انقطاع الشبكة أو إعادة تشغيل العامل بعد تنفيذ الأثر الجانبي وقبل `ACK` سيعيد تسليم المهمة حتمًا. بدون `Idempotency Key` محفوظ ذريًا، قد ترسل للعملاء عشرات الإشعارات المكررة أو تُنشئ معاملات مالية مزدوجة.",
          en: "A worker crash or socket drop after executing an external side effect but before `ACK` guarantees redelivery. Without an atomically persisted `Idempotency Key`, retries can send duplicate invoices or double-charge users.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة المحاولة الفورية غير المحدودة (`Unbounded Retries`) بدون `DLQ`",
          en: "Running unbounded tight-loop retries without backoff, jitter, or a DLQ",
        },
        body: {
          ar: "مهمة تالفة واحدة (`Poison Pill`) تُعاد محاولتها بلا حد أقصى أو بدون تراجع أسي ستستهلك كل عمال الطابور وتُسبب حجب خدمة ذاتيًا (`Self-Inflicted DoS`) وتُغرق السجلات بملايين الأخطاء. التزم دائمًا بسقف `maxAttempts` وتراجع أسي مع Jitter وطابور `DLQ`.",
          en: "A single poison-pill job retried indefinitely without capped exponential backoff saturates worker concurrency, causes a self-inflicted DoS against upstream services, and floods log storage. Always enforce `maxAttempts`, jittered backoff, and a DLQ.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء منفّذ مهام خلفي مع إعادة محاولة بـ`Full Jitter` وتحويل إلى `DLQ`",
          en: "Build a background job runner with `Full Jitter` retries and `DLQ` routing",
        },
        prompt: {
          ar: "اكتب دالة `executeWithRetryAndDlq(job, handler, dlq, options)` تشغّل `handler(job)` حتى `maxAttempts`، وتتوقف فورًا وتنقل المهمة إلى `dlq` إذا كان الخطأ من نوع `NonRetryableJobError` أو بعد استنفاد المحاولات، مع انتظار تراجع أسي مشتّت بين المحاولات باستخدام `setTimeout` من `node:timers/promises` ودعم `AbortSignal`.",
          en: "Implement `executeWithRetryAndDlq(job, handler, dlq, options)` that invokes `handler(job)` up to `maxAttempts`, routes immediately to `dlq` on `NonRetryableJobError` or once attempts are exhausted, and awaits full-jitter exponential backoff via `node:timers/promises` honoring an optional `AbortSignal`.",
        },
        requirements: {
          ar: [
            "التوقف الفوري دون إعادة محاولة عند رمي `NonRetryableJobError` ونقل المهمة مع السبب إلى `dlq`.",
            "استخدام تراجع أسي مع `Full Jitter` (`randomInt(0, ceiling + 1)`) بين المحاولات القابلة للإعادة.",
            "تمرير `signal` إلى `delay(ms, undefined, { signal })` حتى لا يعيق الانتظار الإغلاق الرشيق للعامل.",
          ],
          en: [
            "Stop retrying immediately on `NonRetryableJobError` and push the sanitized record to `dlq`.",
            "Apply capped exponential backoff with full jitter (`randomInt(0, ceiling + 1)`) between retryable attempts.",
            "Pass `signal` into `delay(ms, undefined, { signal })` so worker shutdown can interrupt sleeping retries cleanly.",
          ],
        },
        hint: {
          ar: "لا تستدعِ `delay()` بعد المحاولة الأخيرة؛ انقل المهمة مباشرةً إلى `dlq` عند بلوغ `attempt === maxAttempts`.",
          en: "Skip `delay()` after the final attempt—move the job directly into `dlq` as soon as `attempt === maxAttempts`.",
        },
        solution: {
          language: "typescript",
          code: `import { randomInt } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

export class NonRetryableJobError extends Error {}

export interface DeadLetterEntry<T> {
  job: T;
  attempts: number;
  reason: string;
  failedAt: string;
}

export async function executeWithRetryAndDlq<T>(
  job: T,
  handler: (job: T, attempt: number) => Promise<void>,
  dlq: DeadLetterEntry<T>[],
  options: {
    maxAttempts: number;
    baseDelayMs: number;
    maxDelayMs: number;
    signal?: AbortSignal;
  },
): Promise<"succeeded" | "dead_lettered"> {
  for (let attempt = 1; attempt <= options.maxAttempts; attempt += 1) {
    try {
      await handler(job, attempt);
      return "succeeded";
    } catch (err) {
      const reason = err instanceof Error ? err.message : String(err);
      const isPermanent = err instanceof NonRetryableJobError;

      if (isPermanent || attempt === options.maxAttempts) {
        dlq.push({
          job,
          attempts: attempt,
          reason,
          failedAt: new Date().toISOString(),
        });
        return "dead_lettered";
      }

      const exp = options.baseDelayMs * 2 ** (attempt - 1);
      const ceiling = Math.min(options.maxDelayMs, exp);
      const waitMs = randomInt(0, Math.max(1, Math.floor(ceiling)) + 1);
      await delay(waitMs, undefined, { signal: options.signal });
    }
  }
  return "dead_lettered";
}`,
          explanation: {
            ar: "تُنهي الحلقة فورًا عند النجاح أو الخطأ الدائم أو استنفاد المحاولات، وتنتظر بتأخير عشوائي قابل للإلغاء بـ`AbortSignal` بين المحاولات المؤقتة قبل عزل المهمة في `dlq`.",
            en: "The loop exits immediately on success, permanent error, or attempt exhaustion, sleeping with an `AbortSignal`-aware full-jitter delay between transient retries before quarantining into `dlq`.",
          },
        },
      },
      {
        title: {
          ar: "تصميم مخزن تكافؤ (`Idempotency Store`) بـ`TTL` يضمن تنفيذ Webhook مرة واحدة",
          en: "Build a TTL-bounded Idempotency Store ensuring single webhook delivery",
        },
        prompt: {
          ar: "اكتب فئة `InMemoryIdempotencyStore` تنفّذ `acquire(key, leaseMs)` و`markCompleted(key, summary)` و`release(key)` بحيث تسمح باستئناف القفل تلقائيًا إذا انتهت مدة `leaseMs` دون اكتمال (محاكاةً لانهيار عامل)، لكنها تمنع دائمًا إعادة التنفيذ بعد `markCompleted`.",
          en: "Implement `InMemoryIdempotencyStore` with `acquire(key, leaseMs)`, `markCompleted(key, summary)`, and `release(key)` so expired `in_progress` leases can be reclaimed after a worker crash while `completed` keys always short-circuit redeliveries.",
        },
        requirements: {
          ar: [
            "إذا كان المفتاح في حالة `completed`، تُعيد `acquire()` `{ acquired: false, existing }` دائمًا.",
            "إذا كان المفتاح في حالة `in_progress` ولم تنتهِ `leasedUntilMs`، ترفض `acquire()` الحجز لمنع التنفيذ المتوازي.",
            "إذا انتهت `leasedUntilMs` (عامل منهار)، تسمح `acquire()` لعامل جديد بأخذ القفل وإعادة المحاولة.",
          ],
          en: [
            "If the key is `completed`, `acquire()` always returns `{ acquired: false, existing }`.",
            "If the key is `in_progress` and `now < leasedUntilMs`, `acquire()` denies overlap.",
            "If `now >= leasedUntilMs` (crashed worker), `acquire()` grants a fresh lease so recovery succeeds.",
          ],
        },
        hint: {
          ar: "قارن `Date.now() < existing.leasedUntilMs` للتحقق مما إذا كان القفل لا يزال نشطًا.",
          en: "Check `Date.now() < existing.leasedUntilMs` to distinguish an active lease from an expired crashed-worker lease.",
        },
        solution: {
          language: "typescript",
          code: `export type LeaseRecord =
  | { status: "in_progress"; leasedUntilMs: number }
  | { status: "completed"; summary: string };

export class InMemoryIdempotencyStore {
  private readonly records = new Map<string, LeaseRecord>();

  async acquire(
    key: string,
    leaseMs: number,
  ): Promise<{ acquired: true } | { acquired: false; existing: LeaseRecord }> {
    const now = Date.now();
    const existing = this.records.get(key);

    if (existing) {
      if (existing.status === "completed") {
        return { acquired: false, existing };
      }
      if (now < existing.leasedUntilMs) {
        return { acquired: false, existing };
      }
    }

    this.records.set(key, { status: "in_progress", leasedUntilMs: now + leaseMs });
    return { acquired: true };
  }

  async markCompleted(key: string, summary: string): Promise<void> {
    this.records.set(key, { status: "completed", summary });
  }

  async release(key: string): Promise<void> {
    const existing = this.records.get(key);
    if (existing?.status === "in_progress") {
      this.records.delete(key);
    }
  }
}`,
          explanation: {
            ar: "تحمي `release` السجلات المكتملة من الحذف بالخطأ، وتتيح انتهاء `leasedUntilMs` استعادة المهام التي توقف عاملها فجأة دون السماح بالتنفيذ المتوازي أو تكرار المهام المكتملة.",
            en: "`release` never removes a `completed` record, active leases block concurrent execution, and expired leases recover gracefully from crashed workers without duplicating completed side effects.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افصل الأعمال البطيئة (البريد، PDF، Webhooks) عن دورة طلب HTTP عبر طابور مهام وردّ فورًا بـ`202 Accepted`.",
      "استخدم `Exponential Backoff + Full Jitter` للأخطاء العابرة فقط، ووجّه الأخطاء الدائمة والمهام المستنفدة فورًا إلى `Dead-Letter Queue`.",
      "احمِ كل مهمة ذات أثر جانبي بـ`Idempotency Key` ذري لأن طوابير الإنتاج تعمل بضمان التسليم `At-Least-Once`.",
      "نفّذ إغلاقًا رشيقًا (`Graceful Shutdown`) للعمال عند `SIGTERM`/`SIGINT` بإيقاف السحب وتصفية المهام الجارية قبل إغلاق الاتصالات.",
      "لا تضع كلمات مرور أو رموزًا سرية داخل حمولات الطابور أو `DLQ`؛ استخدم معرّفات غير حساسة ونقِّ رسائل الأخطاء دائمًا.",
    ],
    takeawaysEn: [
      "Decouple slow email, PDF, and webhook tasks from HTTP handlers via background queues and respond immediately with `202 Accepted`.",
      "Apply `Exponential Backoff + Full Jitter` exclusively to transient failures, routing permanent and exhausted jobs into a `Dead-Letter Queue`.",
      "Guard every side-effecting worker handler with an atomic `Idempotency Key` to stay safe under `At-Least-Once` delivery.",
      "Handle `SIGTERM`/`SIGINT` gracefully in workers: stop dequeuing, drain in-flight jobs within a hard timeout, then close DB/Redis pools.",
      "Never store raw passwords, tokens, or secrets inside job payloads or DLQs; pass opaque entity IDs and scrub error diagnostics.",
    ],
    glossary: [
      {
        term: "Exponential Backoff with Full Jitter",
        definition: {
          ar: "خوارزمية إعادة محاولة تضاعف سقف الانتظار أسيًا مع كل فشل وتختار قيمة عشوائية تحته لمنع عواصف إعادة المحاولة المتزامنة.",
          en: "A retry scheduling strategy that doubles the delay cap on each failure and samples a uniform random delay below it to prevent retry storms.",
        },
      },
      {
        term: "Dead-Letter Queue (DLQ)",
        definition: {
          ar: "طابور جانبي مخصص لعزل المهام التي فشلت بخطأ دائم أو استنفدت الحد الأقصى للمحاولات لفحصها وإعادة تشغيلها لاحقًا بأمان.",
          en: "A quarantine queue storing jobs that failed permanently or exhausted retries so they do not block active workers and can be audited or replayed.",
        },
      },
      {
        term: "Idempotency Key",
        definition: {
          ar: "معرّف حتمي فريد يُربط بعملية ذات أثر جانبي لضمان عدم تكرار تنفيذ الأثر عند إعادة تسليم الرسالة أو إعادة محاولة الطلب.",
          en: "A deterministic unique identifier attached to a side-effecting operation so redeliveries or retries execute the effect at most once.",
        },
      },
      {
        term: "At-Least-Once Delivery",
        definition: {
          ar: "ضمان تسليم في أنظمة الطوابير يكفل وصول الرسالة للعمال مرة واحدة على الأقل مع احتمالية تسليمها أكثر من مرة عند الأعطال.",
          en: "A queue delivery semantic guaranteeing no acknowledged message is lost, at the trade-off that crashes can trigger duplicate deliveries.",
        },
      },
      {
        term: "Graceful Worker Shutdown",
        definition: {
          ar: "إجراء إيقاف منظم للعمال عند `SIGTERM`/`SIGINT` يوقف سحب المهام الجديدة وينتظر اكتمال المهام قيد التنفيذ قبل إغلاق الاتصالات.",
          en: "An orderly termination sequence on `SIGTERM`/`SIGINT` that halts polling, drains in-flight jobs within a timeout, and closes resource pools cleanly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-worker-queue-demo.mjs (Node.js 22 LTS ESM)
import { randomInt } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

class NonRetryableError extends Error {}

const completedIdempotencyKeys = new Map();
const dlq = [];

async function processWebhookJob(job, attempt) {
  // 1) Idempotency guard against at-least-once redelivery
  if (completedIdempotencyKeys.has(job.idempotencyKey)) {
    console.log(\`[skip] Duplicate delivery skipped for \${job.idempotencyKey}\`);
    return;
  }

  // 2) Simulate transient 503 on attempt 1, permanent 400 on bad payload
  if (job.kind === "invalid_payload") {
    throw new NonRetryableError("HTTP 400: missing recipient endpoint");
  }
  if (job.kind === "flaky_webhook" && attempt < 2) {
    throw new Error("HTTP 503: upstream gateway temporarily unavailable");
  }

  await delay(30);
  completedIdempotencyKeys.set(job.idempotencyKey, \`delivered@\${new Date().toISOString()}\`);
  console.log(\`[ok] Delivered \${job.idempotencyKey} on attempt #\${attempt}\`);
}

async function runJob(job, maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      await processWebhookJob(job, attempt);
      return;
    } catch (err) {
      if (err instanceof NonRetryableError || attempt === maxAttempts) {
        dlq.push({ jobId: job.id, attempts: attempt, reason: err.message });
        console.warn(\`[dlq] Quarantined \${job.id}: \${err.message}\`);
        return;
      }
      const ceiling = Math.min(500, 50 * 2 ** (attempt - 1));
      const backoffMs = randomInt(0, ceiling + 1);
      console.log(\`[retry] \${job.id} attempt #\${attempt} failed; retrying in \${backoffMs}ms\`);
      await delay(backoffMs);
    }
  }
}

const jobs = [
  { id: "job-1", kind: "flaky_webhook", idempotencyKey: "wh:order_100" },
  { id: "job-1-dup", kind: "flaky_webhook", idempotencyKey: "wh:order_100" },
  { id: "job-2", kind: "invalid_payload", idempotencyKey: "wh:order_101" },
];

for (const job of jobs) {
  await runJob(job);
}

console.log("Dead-Letter Queue count:", dlq.length, dlq);`,
    quiz: [
      {
        questionAr:
          "لماذا يُضاف التشتيت العشوائي (`Full Jitter`) إلى التراجع الأسي (`Exponential Backoff`) عند إعادة محاولة المهام الفاشلة؟",
        questionEn:
          "Why is `Full Jitter` added to `Exponential Backoff` when retrying failed background jobs?",
        optionsAr: [
          "لزيادة حجم حمولة الرسالة داخل الطابور.",
          "لتفريق لحظات استيقاظ المهام الفاشلة ومنع موجات إعادة المحاولة المتزامنة (`Retry Storms`) على الخدمة المتعافية.",
          "لتحويل الأخطاء الدائمة (`400`) إلى أخطاء مؤقتة.",
          "لإلغاء الحاجة إلى طابور الرسائل الميتة (`DLQ`).",
        ],
        optionsEn: [
          "To pad message payload sizes inside the queue.",
          "To desynchronize retry timestamps and prevent thundering retry storms against a recovering downstream service.",
          "To convert permanent `400` validation errors into transient failures.",
          "To eliminate the need for a Dead-Letter Queue (DLQ).",
        ],
        answer: 1,
        explanationAr:
          "التراجع الأسي دون عشوائية يجعل مئات المهام التي فشلت معًا تستيقظ في الثانية ذاتها؛ بينما يوزّع `Full Jitter` المحاولات عشوائيًا ليسمح للخدمة بالتعافي.",
        explanationEn:
          "Deterministic exponential backoff causes cohorts of failed jobs to retry in lockstep; full jitter spreads retries smoothly over time.",
      },
      {
        questionAr:
          "ماذا يجب أن يفعل العامل الخلفي عند استلام خطأ تحقق دائم مثل `400 Bad Request` من خدمة خارجية؟",
        questionEn:
          "How should a background worker handle a permanent validation error such as `400 Bad Request`?",
        optionsAr: [
          "إعادة المحاولة 100 مرة بفارق 10 مللي ثانية حتى ينجح الطلب.",
          "تجاهل الخطأ وإرجاع حالة نجاح حتى لا يتعطل الطابور.",
          "إيقاف إعادة المحاولة فورًا ونقل المهمة مع سبب فشل منقّى إلى طابور الرسائل الميتة (`DLQ`).",
          "إعادة تشغيل عملية Node.js بالكامل فورًا.",
        ],
        optionsEn: [
          "Retry 100 times with a 10ms interval until it succeeds.",
          "Swallow the error and mark the job succeeded to keep the queue moving.",
          "Stop retrying immediately and route the job with a sanitized failure reason to the Dead-Letter Queue (DLQ).",
          "Crash and restart the Node.js worker process immediately.",
        ],
        answer: 2,
        explanationAr:
          "الأخطاء الدائمة لن تُصلح نفسها بإعادة المحاولة؛ عزلها فورًا في `DLQ` يحافظ على قدرة العمال ويسمح بتشخيص الخلل وإصلاحه.",
        explanationEn:
          "Permanent errors will never succeed on retry; routing them straight to the DLQ preserves worker capacity and enables root-cause inspection.",
      },
      {
        questionAr:
          "ما الدور الأساسي لـ`Idempotency Key` في عامل خلفي يستهلك مهامًا بضمان `At-Least-Once`؟",
        questionEn:
          "What is the primary role of an `Idempotency Key` in a worker consuming from an `At-Least-Once` queue?",
        optionsAr: [
          "تشفير اتصال الشبكة بين Node.js وخادم Redis.",
          "منع تكرار الأثر الجانبي (مثل إرسال بريدين أو خصم مالي مزدوج) إذا أُعيد تسليم المهمة نفسها مرة أخرى.",
          "ضغط ملفات PDF لتقليل حجمها قبل الرفع.",
          "ترتيب المهام أبجديًا داخل الطابور.",
        ],
        optionsEn: [
          "Encrypting the network socket between Node.js and Redis.",
          "Preventing duplicate side effects (such as double charges or duplicate emails) when the broker redelivers the same job.",
          "Compressing PDF attachments before upload.",
          "Sorting queued jobs alphabetically.",
        ],
        answer: 1,
        explanationAr:
          "في أنظمة `At-Least-Once` قد تتكرر الرسالة عند انقطاع الاتصال قبل `ACK`؛ ويضمن مفتاح التكافؤ المحفوظ ذريًا تنفيذ الأثر الجانبي مرة واحدة فقط.",
        explanationEn:
          "Under at-least-once delivery, crashes before `ACK` cause redeliveries; an atomically tracked idempotency key ensures the external side effect executes at most once.",
      },
      {
        questionAr:
          "ما الخطأ الأمني الجسيم عند تصميم حمولة مهمة إرسال بريد «إعادة تعيين كلمة المرور»؟",
        questionEn:
          "Which of the following is a critical security flaw when designing a password-reset email job payload?",
        optionsAr: [
          "تمرير معرّف طلب إعادة التعيين `resetRequestId` ومعرّف التتبع `correlationId`.",
          "وضع كلمة المرور الجديدة الخام أو رمز الجلسة السري مباشرةً داخل حمولة المهمة التي قد تُخزّن في الطابور أو `DLQ`.",
          "تحديد مهلة تنفيذ `AbortSignal.timeout(5000)` عند استدعاء مزوّد البريد.",
          "إغلاق العامل بشكل رشيق عند استلام `SIGTERM`.",
        ],
        optionsEn: [
          "Passing an opaque `resetRequestId` and `correlationId`.",
          "Embedding raw passwords or secret session tokens directly inside the job payload stored in the queue and DLQ.",
          "Enforcing `AbortSignal.timeout(5000)` on the outbound email provider call.",
          "Draining in-flight jobs gracefully on `SIGTERM`.",
        ],
        answer: 1,
        explanationAr:
          "حمولات الطابور ورسائل `DLQ` تبقى محفوظة وتُفحص في أدوات التشغيل والسجلات؛ لذا يجب عدم تخزين أي كلمات مرور أو رموز سرية خام بداخلها أبدًا.",
        explanationEn:
          "Queue payloads and DLQs persist on disk and appear in operational dashboards; raw passwords, tokens, and secrets must never be stored in them.",
      },
    ],
  },
  {
    slug: "nodejs-backend-security-hardening",
    titleAr: "تحصين خوادم Node.js (`CORS` و`SSRF` و`Prototype Pollution` والـHeaders)",
    titleEn: "Node.js backend security hardening",
    summaryAr:
      "تطبيق الدفاع المتعمق (`Defense-in-Depth`) لتحصين خوادم Node.js 22 الإنتاجية: إعداد قوائم سماح صارمة لـ`CORS` ومنع عكس `Origin` العشوائي مع `credentials: true`، التصدي لهجمات تزوير الطلب من جانب الخادم (`SSRF`) بالتحقق من عناوين URL وحظر نطاقات IP الخاصة والداخلية وبيانات السحابة (`169.254.169.254`) و`DNS Rebinding`، سد ثغرات تلويث النموذج الأولي (`Prototype Pollution`) باستخدام `Object.create(null)` ومفاتيح القائمة البيضاء و`Object.hasOwn()`، وتفعيل ترويسات الأمان القياسية مثل `HSTS` و`CSP` و`X-Content-Type-Options`.",
    summaryEn:
      "Hardening production Node.js 22 backends with defense-in-depth: enforcing strict `CORS` origin allowlists instead of wildcard reflection with `credentials: true`, stopping Server-Side Request Forgery (`SSRF`) via URL validation, DNS resolution checks blocking private/loopback/metadata IP ranges, and redirect controls, eliminating Prototype Pollution using `Object.create(null)`, allowlisted keys, and `Object.hasOwn()`, and shipping hardened HTTP security headers (`HSTS`, `CSP`, `X-Content-Type-Options`, `Referrer-Policy`).",
    duration: "115 دقيقة",
    source: "https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html",
    prerequisitesAr: [
      "فهم دورة طلب واستجابة HTTP في `node:http` والترويسات والكعكات (`Cookies`) والمصادقة.",
      "إلمام بأساسيات الشبكات (IPv4/IPv6 وDNS وعناوين الشبكة المحلية `127.0.0.1` و`10.0.0.0/8`).",
      "فهم سلسلة النماذج الأولية (`Prototype Chain`) في JavaScript وتدقيق المدخلات في TypeScript.",
    ],
    prerequisitesEn: [
      "Solid understanding of `node:http` request/response lifecycles, cookies, and authentication headers.",
      "Basic networking knowledge (IPv4/IPv6, DNS resolution, loopback and RFC 1918 private ranges).",
      "Understanding of JavaScript's prototype chain and strict TypeScript input validation.",
    ],
    objectivesAr: [
      "تهيئة سياسة `CORS` بقائمة سماح صارمة (`Exact Origin Allowlist`) وترويسة `Vary: Origin` وفهم سبب خطورة عكس أي `Origin` مع `Access-Control-Allow-Credentials: true`.",
      "بناء مدقق عناوين `SSRF` يتحقق من البروتوكول `https:` ويحلل DNS عبر `node:dns/promises` ويحظر نطاقات IP الخاصة والداخلية والـLink-Local وبيانات السحابة ويمنع إعادة التوجيه المفتوحة.",
      "منع ثغرة تلويث النموذج الأولي (`Prototype Pollution`) عند دمج JSON أو معالجة الخرائط الديناميكية باستخدام `Object.create(null)` و`Map` والقوائم البيضاء و`Object.hasOwn()`.",
      "تطبيق مجموعة ترويسات الأمان الأساسية في HTTP (`HSTS` و`CSP` و`X-Content-Type-Options` و`Referrer-Policy` و`Cross-Origin-Resource-Policy`) وإزالة الترويسات الكاشفة للهوية.",
      "دمج هذه الضوابط الأربعة في طبقة حماية متكاملة (`Defense-in-Depth`) قابلة للاختبار الآلي في خوادم Node.js 22.",
    ],
    objectivesEn: [
      "Configure strict exact-match `CORS` allowlists with `Vary: Origin` and explain why reflecting arbitrary origins with `Access-Control-Allow-Credentials: true` breaks Same-Origin Policy.",
      "Build an SSRF-safe outbound fetcher that validates `https:` URLs, resolves DNS via `node:dns/promises`, blocks private/loopback/link-local/metadata IPv4 and IPv6 addresses, and rejects unvalidated redirects.",
      "Eliminate Prototype Pollution in deep merges and dynamic lookups using `Object.create(null)`, `Map`, explicit key allowlists, `Object.hasOwn()`, and `--disable-proto=throw`.",
      "Set production HTTP security headers (`HSTS`, `CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `COOP`/`CORP`) while suppressing fingerprinting headers.",
      "Combine CORS, SSRF guards, prototype-pollution hygiene, and security headers into a cohesive, testable Node.js 22 defense-in-depth middleware layer.",
    ],
    explanationAr: [
      "تقع كثير من الاختراقات الكبرى في خوادم الويب ليس بسبب كسر التشفير، بل بسبب أربع فئات من أخطاء التهيئة والتصميم المعماري في طبقة HTTP ومعالجة المدخلات: **إعدادات `CORS` المتساهلة**، و**تزوير الطلب من جانب الخادم (`SSRF`)**، و**تلويث النموذج الأولي (`Prototype Pollution`)**، و**غياب ترويسات الأمان القياسية**. يتطلب تأمين خادم Node.js 22 إنتاجي تطبيق مبدأ **الدفاع المتعمق (`Defense-in-Depth`)** بحيث يقف كل ضابط حاجزًا مستقلًا يمنع تصعيد أي خطأ إلى اختراق كامل.",
      "في طبقة **`CORS` (مشاركة الموارد عبر الأصول)**، يحمي المتصفح المستخدمين افتراضيًا بسياسة الأصل الواحد (`Same-Origin Policy`). عندما يحتاج تطبيق الواجهة الأمامية إلى إرسال كعكات الجلسة أو ترويسات الاعتماد (`credentials: \"include\"`)، يمنع المتصفح استخدام القيمة العمومية `Access-Control-Allow-Origin: *` مع `Access-Control-Allow-Credentials: true`. لكن الخطأ الكارثي الشائع هو أن يلتف المطور حول ذلك بـ**عكس ترويسة `req.headers.origin` كما هي** أو بفحص ناقص مثل `origin.includes(\"sanad.edu\")` (الذي يتجاوزه النطاق الخبيث `https://sanad.edu.evil.example`). القاعدة الصارمة هي المطابقة التامة مقابل قائمة بيضاء صريحة (`Set<string>`) مع إرسال `Vary: Origin` دائمًا.",
      "أما هجوم **`SSRF` (Server-Side Request Forgery)** فيقع حين يقبل الخادم رابطًا من المستخدم — مثل رابط صورة شخصية أو Webhook أو معاينة صفحة — ثم يستدعيه بـ`fetch()`. إذا لم يتحقق الخادم من الوجهة، يستطيع المهاجم تمرير `http://127.0.0.1:6379/` لمهاجمة Redis المحلي أو `http://169.254.169.254/latest/meta-data/` لسرقة مفاتيح السحابة المؤقتة! لذلك يجب التحقق من البروتوكول (`https:` فقط)، وحل اسم النطاق عبر `dns.lookup(..., { all: true })` وحظر جميع عناوين IPv4 وIPv6 الخاصة والداخلية (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `::1`, `fc00::/7`, `fe80::/10`, و`::ffff:127.0.0.1`)، ومنع إعادة التوجيه غير المفحوصة (`redirect: \"error\"` أو فحص كل قفزة)، وحظر هجمات `DNS Rebinding`.",
      "وعلى مستوى لغة JavaScript نفسها، تسمح ثغرة **`Prototype Pollution`** للمهاجم بحقن مفاتيح مثل `__proto__` أو `constructor` أو `prototype` داخل حمولة JSON عند دمج الكائنات التكراري (`Deep Merge`) أو تعيين الخصائص الديناميكية `target[key] = value`، مما يغيّر `Object.prototype` لكل كائن في العملية وقد يؤدي إلى تجاوز فحوص الصلاحيات (`if (user.isAdmin)`) أو تنفيذ شيفرة عن بُعد (`RCE`). نصدّ هذه الثغرة بتجنب الكائنات العادية كخرائط مفاتيح (استخدام `Map` أو `Object.create(null)`)، ورفض المفاتيح المحجوزة صراحةً، واستخدام `Object.hasOwn()`، وتمرير الخيار `--disable-proto=throw` عند تشغيل Node.js 22، مع إرفاق ترويسات الأمان القياسية (`HSTS`, `CSP`, `nosniff`, `Referrer-Policy`) في كل استجابة.",
    ],
    explanationEn: [
      "Major Node.js backend breaches rarely stem from broken cryptography; they overwhelmingly arise from four HTTP and input-handling flaws: **permissive `CORS` configurations**, **Server-Side Request Forgery (`SSRF`)**, **JavaScript `Prototype Pollution`**, and **missing HTTP security headers**. Hardening a Node.js 22 service requires **defense-in-depth**, layering independent controls so no single oversight escalates into full compromise.",
      "For **`CORS` (Cross-Origin Resource Sharing)**, browsers enforce Same-Origin Policy by default and reject `Access-Control-Allow-Origin: *` whenever `Access-Control-Allow-Credentials: true` is present. A notorious anti-pattern is working around that rule by **blindly echoing `req.headers.origin`** or checking `origin.includes(\"sanad.edu\")`—which matches `https://sanad.edu.attacker.example` and lets any malicious site read authenticated API responses using the victim's cookies. Always validate origins against an **exact-match allowlist (`Set<string>`)** and emit `Vary: Origin`.",
      "**`SSRF` (Server-Side Request Forgery)** arises whenever your server fetches a user-supplied URL—such as a webhook endpoint, avatar URL, or link preview. Without strict validation, an attacker supplies `http://127.0.0.1:6379` to reach internal Redis or `http://169.254.169.254/latest/meta-data/` to steal cloud IAM credentials. Defense requires enforcing `https:` only, resolving hostnames with `dns.lookup(..., { all: true })` to reject all private, loopback, link-local, and IPv4-mapped IPv6 ranges (`127.0.0.0/8`, `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `169.254.0.0/16`, `::1`, `fc00::/7`, `fe80::/10`, `::ffff:...`), disabling unvalidated redirects (`redirect: \"error\"`), and mitigating DNS rebinding.",
      "At the runtime layer, **`Prototype Pollution`** occurs when untrusted JSON keys like `__proto__`, `constructor`, or `prototype` enter recursive merges or dynamic property writes (`obj[userKey] = value`), mutating `Object.prototype` globally across the Node.js process and potentially bypassing authorization checks (`if (user.isAdmin)`) or escalating to RCE. Defeat it with `Map` or `Object.create(null)` dictionaries, strict allowlisted keys, `Object.hasOwn()`, and Node.js 22's `--disable-proto=throw` flag—paired with hardened HTTP security headers (`HSTS`, `CSP`, `X-Content-Type-Options`, `Referrer-Policy`) on every response.",
    ],
    sections: [
      {
        title: {
          ar: "سياسة `CORS` الصارمة: قائمة سماح مطابقة تمامًا بدل `*` أو عكس `Origin`",
          en: "Strict `CORS`: exact-match origin allowlists instead of `*` or arbitrary reflection",
        },
        paragraphs: {
          ar: [
            "لا تُخطئ بالظن أن `CORS` بديل للمصادقة أو حماية CSRF؛ بل هو آلية تُرشد المتصفح بشأن الأصول المصرح لها بقراءة استجابات واجهتك. في البيئات الإنتاجية التي تستخدم كعكات جلسة محمية بـ`HttpOnly` و`SameSite`، عرّف قائمة السماح من متغيرات البيئة (مثل `https://app.sanad-academy.edu`)، وتحقق منها بـ`Set.has(origin)`، ولا تُرجع ترويسات `Access-Control-Allow-*` أبدًا لأي أصل خارج القائمة.",
            "انتبه أيضًا إلى ترويسة **`Vary: Origin`**؛ فغيابها عند وجود CDN أو ذاكرة تخزين وسيطة قد يتسبب في حفظ استجابة تحمل `Access-Control-Allow-Origin: https://app.sanad-academy.edu` وتقديمها لأصل آخر أو العكس. وعند معالجة طلبات الفحص المسبق (`OPTIONS Preflight`)، قيّد الترويسات والطرق المسموحة بدقة وحدّد `Access-Control-Max-Age` معقولًا (مثل 600 ثانية).",
          ],
          en: [
            "Remember that `CORS` never replaces server-side authentication or CSRF defenses—it instructs browsers which origins may read responses. For APIs using `HttpOnly` session cookies or authorization credentials, load an explicit allowlist of exact origins from environment configuration, check membership with `Set.has(origin)`, and omit `Access-Control-Allow-Origin` entirely for unrecognized origins.",
            "Always set **`Vary: Origin`** so intermediate caches and CDNs partition cached responses by origin instead of leaking one origin's CORS headers to another. On `OPTIONS` preflight requests, restrict `Access-Control-Allow-Methods` and `Access-Control-Allow-Headers` to the minimal required set and cap `Access-Control-Max-Age` (e.g., `600` seconds).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// strict-cors.ts (Node.js 22 ESM + TypeScript)
import type { IncomingMessage, ServerResponse } from "node:http";

const ALLOWED_ORIGINS: ReadonlySet<string> = new Set(
  (process.env.CORS_ALLOWED_ORIGINS ?? "https://app.sanad.example")
    .split(",")
    .map((o) => o.trim())
    .filter((o) => o.startsWith("https://") || o === "http://localhost:3000"),
);

export function applyStrictCors(
  req: IncomingMessage,
  res: ServerResponse,
): "preflight_handled" | "continue" | "rejected" {
  // Always inform caches that CORS headers vary by Origin
  res.setHeader("Vary", "Origin");

  const origin = req.headers.origin;
  if (!origin) {
    // Same-origin or non-browser client; no CORS headers needed
    return "continue";
  }

  // Exact match only: never echo arbitrary Origin or combine "*" with credentials
  if (!ALLOWED_ORIGINS.has(origin)) {
    if (req.method === "OPTIONS") {
      res.writeHead(403, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: "origin_not_allowed" }));
      return "rejected";
    }
    return "continue";
  }

  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, X-CSRF-Token");
    res.setHeader("Access-Control-Max-Age", "600");
    res.writeHead(204);
    res.end();
    return "preflight_handled";
  }

  return "continue";
}`,
          explanation: {
            ar: "يتحقق `applyStrictCors` من المطابقة التامة لـ`Origin` في `ALLOWED_ORIGINS` ويرفض الأصول المجهولة عند `OPTIONS` بـ`403`، ويضبط دائمًا `Vary: Origin` دون استخدام `*` مطلقًا مع `Access-Control-Allow-Credentials: true`.",
            en: "`applyStrictCors` performs exact-match lookup in `ALLOWED_ORIGINS`, always sets `Vary: Origin`, rejects untrusted preflight requests with `403`, and never combines wildcard `*` or arbitrary reflection with `credentials: true`.",
          },
          expectedOutput: `Origin: https://app.sanad.example -> Access-Control-Allow-Origin echoed + Credentials: true
Origin: https://app.sanad.example.evil.com -> Preflight 403 Forbidden (no Allow-Origin header)`,
        },
      },
      {
        title: {
          ar: "صدّ هجمات `SSRF`: فحص الروابط وحظر نطاقات IP الخاصة ومنع إعادة التوجيه",
          en: "SSRF defense: validating outbound URLs, blocking private IP ranges, and controlling redirects",
        },
        paragraphs: {
          ar: [
            "فحص سلسلة النص فقط (مثل `url.startsWith(\"https://\")` و`!url.includes(\"localhost\")`) غير كافٍ أبدًا لصد `SSRF`؛ إذ يستطيع المهاجم تمرير عنوان عشري (`http://2130706433`) أو عنوان IPv6 مختصر (`http://[::ffff:127.0.0.1]`) أو نطاق DNS عام يشير سجله من نوع `A` إلى `169.254.169.254` أو `10.0.0.5`! كما يمكنه تقديم رابط خارجي بريء يُعيد توجيه الخادم (`302 Found`) إلى `http://127.0.0.1:6379/`.",
            "الحل المنهجي يتألف من أربع طبقات: (1) تحليل الرابط عبر `new URL()` والسماح فقط بالبروتوكول `https:` والمنافذ القياسية (`443`) بدون بيانات مصادقة مدمجة (`username`/`password`)؛ (2) حل جميع سجلات DNS عبر `lookup(hostname, { all: true })` من `node:dns/promises` ورفض الطلب إذا كان **أي** عنوان IP عائد يقع في نطاق محظور (Loopback، RFC 1918 الخاص، Link-Local/Metadata، CGNAT `100.64.0.0/10`، أو عناوين IPv6 الخاصة/المحلية والمحوّلة `::ffff:`)؛ (3) تعيين `redirect: \"error\"` في `fetch` (أو إعادة فحص كل رابط في ترويسة `Location` يدويًا)؛ (4) فرض مهلة `AbortSignal.timeout(5000)` والحد الأقصى لحجم الاستجابة، مع عزل الشبكة الصادرة على مستوى جدار الحماية (`Egress Firewall`).",
          ],
          en: [
            "String-based checks like `url.startsWith(\"https://\") && !url.includes(\"localhost\")` are trivially bypassed in `SSRF`: attackers use decimal IPs (`2130706433`), IPv4-mapped IPv6 (`[::ffff:127.0.0.1]`), public domains whose DNS `A` record resolves to `169.254.169.254` or `10.0.0.5`, or benign URLs that return a `302` redirect to `http://127.0.0.1:6379/`.",
            "Robust SSRF defense enforces four invariants: (1) parse with `new URL()`, allowing only `https:`, default port `443`, and empty credentials; (2) resolve every address via `dns.lookup(hostname, { all: true })` and reject the target if **any** resolved IPv4 or IPv6 address falls in loopback, private RFC 1918, link-local/cloud metadata (`169.254.0.0/16`), CGNAT (`100.64.0.0/10`), ULA (`fc00::/7`), or IPv4-mapped IPv6 ranges; (3) disable automatic redirects with `redirect: \"error\"` (or re-validate every hop); and (4) enforce `AbortSignal.timeout()` plus network-level egress firewalling.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// ssrf-guard.ts
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

function isBlockedIpv4(ip: string): boolean {
  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0 || a === 10 || a === 127) return true; // 0.0.0.0/8, 10.0.0.0/8, loopback
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
  if (a === 169 && b === 254) return true;           // Link-local & cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true;  // Private 172.16.0.0/12
  if (a === 192 && b === 168) return true;           // Private 192.168.0.0/16
  if (a >= 224) return true;                         // Multicast & reserved
  return false;
}

export function isBlockedIpAddress(ip: string): boolean {
  const normalized = ip.toLowerCase();
  const version = isIP(normalized);
  if (version === 4) return isBlockedIpv4(normalized);
  if (version === 6) {
    if (normalized === "::" || normalized === "::1") return true;
    // Block IPv4-mapped IPv6 addresses like ::ffff:127.0.0.1 or ::ffff:a9fe:a9fe
    if (normalized.startsWith("::ffff:")) {
      const mapped = normalized.slice("::ffff:".length);
      return isIP(mapped) === 4 ? isBlockedIpv4(mapped) : true;
    }
    // Block Unique Local (fc00::/7) and Link-Local (fe80::/10)
    if (
      normalized.startsWith("fc") ||
      normalized.startsWith("fd") ||
      normalized.startsWith("fe8") ||
      normalized.startsWith("fe9") ||
      normalized.startsWith("fea") ||
      normalized.startsWith("feb")
    ) {
      return true;
    }
    return false;
  }
  return true; // Unknown format -> fail closed
}

export async function assertSafeOutboundUrl(rawUrl: string): Promise<URL> {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== "https:") {
    throw new Error("SSRF blocked: only https:// URLs are permitted");
  }
  if (parsed.username || parsed.password) {
    throw new Error("SSRF blocked: embedded URL credentials are not allowed");
  }
  if (parsed.port && parsed.port !== "443") {
    throw new Error("SSRF blocked: non-standard port rejected");
  }

  const records = await lookup(parsed.hostname, { all: true, verbatim: true });
  if (records.length === 0) {
    throw new Error("SSRF blocked: hostname failed DNS resolution");
  }
  for (const record of records) {
    if (isBlockedIpAddress(record.address)) {
      throw new Error(\`SSRF blocked: resolved to restricted IP (\${record.address})\`);
    }
  }
  return parsed;
}

export async function safeOutboundFetch(rawUrl: string): Promise<Response> {
  const safeUrl = await assertSafeOutboundUrl(rawUrl);
  return fetch(safeUrl, {
    method: "POST",
    redirect: "error", // Prevent open-redirect SSRF bypass to internal hosts
    signal: AbortSignal.timeout(5000),
  });
}`,
          explanation: {
            ar: "تفحص `assertSafeOutboundUrl` البروتوكول والمنفذ وغياب بيانات الاعتماد، ثم تحل DNS عبر `lookup(..., { all: true })` وتتحقق من كل عنوان IPv4 وIPv6 (بما فيه المحوّل `::ffff:`) قبل تمرير الرابط إلى `fetch` مع `redirect: \"error\"` ومهلة 5 ثوانٍ.",
            en: "`assertSafeOutboundUrl` enforces `https:`, port `443`, and empty credentials, resolves all DNS records via `node:dns/promises`, blocks private/loopback/metadata/IPv4-mapped IPv6 targets, and disables automatic redirects with a 5-second timeout.",
          },
          expectedOutput: `https://169.254.169.254/latest/meta-data/ -> Error: SSRF blocked: resolved to restricted IP
http://127.0.0.1:6379/                    -> Error: SSRF blocked: only https:// URLs are permitted
https://hooks.partner.example/events      -> Allowed (public IP, redirect: "error")`,
        },
      },
      {
        title: {
          ar: "منع تلويث النموذج الأولي (`Prototype Pollution`) في معالجة JSON والمدخلات",
          en: "Preventing Prototype Pollution in JSON parsing and dynamic object handling",
        },
        paragraphs: {
          ar: [
            "في JavaScript، يورّث كل كائن حرفي `{}` خصائص `Object.prototype`. عندما يكتب مطوّر دالة دمج عميق (`deepMerge`) أو يعدّل إعدادات مستخدم بتعبير `target[key] = source[key]` على جسم JSON قادم من عميل غير موثوق مثل `{\"__proto__\": {\"isAdmin\": true}}`، فإن الكائنات المشتقة قد ترث خاصية `isAdmin: true` في أرجاء التطبيق كلها! وقد تستغل بعض المكتبات هذا التلويث لتغيير متغيرات البيئة أو خيارات `child_process` وصولًا إلى تنفيذ شيفرة عن بُعد.",
            "تتبع خوادم Node.js 22 المحصّنة أربع قواعد حاسمة للقضاء على الثغرة: (1) استخدم `Map` أو كائنات عديمة النموذج الأولي عبر **`Object.create(null)`** لكل قاموس يعتمد على مفاتيح المستخدم؛ (2) لا تقبل المفاتيح المفتوحة عند تحديث السجلات بل طبّق **قائمة بيضاء صريحة (`Allowlisted Keys`)** مع فحص `Object.hasOwn(source, key)` ورفض `__proto__` و`constructor` و`prototype`؛ (3) أضف دالة `reviver` عند `JSON.parse` لحذف المفاتيح الخطرة؛ (4) شغّل عمليات الإنتاج بالعلم `--disable-proto=throw` لتعطيل الخاصية السحرية `__proto__` على مستوى محرك V8.",
          ],
          en: [
            "In JavaScript, plain object literals `{}` inherit from `Object.prototype`. When a recursive `deepMerge` or dynamic assignment `target[key] = source[key]` processes untrusted JSON such as `{\"__proto__\": {\"isAdmin\": true}}`, the mutation can pollute `Object.prototype` across the entire Node.js process—bypassing authorization checks (`if (user.isAdmin)`) or poisoning options passed to templating engines and child processes.",
            "Hardened Node.js 22 backends neutralize Prototype Pollution with four practices: (1) use `Map` or null-prototype objects via **`Object.create(null)`** for user-keyed dictionaries; (2) enforce an **explicit key allowlist** combined with `Object.hasOwn()` and explicit rejection of `__proto__`, `constructor`, and `prototype`; (3) strip forbidden keys with a `JSON.parse` reviver; and (4) launch production processes with Node.js's `--disable-proto=throw` flag.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// prototype-pollution-defense.ts
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

// 1) Safe JSON parser stripping prototype-polluting keys at the boundary
export function safeJsonParse<T = unknown>(rawJson: string): T {
  return JSON.parse(rawJson, (key, value: unknown) => {
    if (FORBIDDEN_KEYS.has(key)) {
      return undefined; // Drop dangerous keys during deserialization
    }
    return value;
  }) as T;
}

// 2) Allowlisted shallow patch for domain entities (never accept arbitrary keys)
export interface UserPreferences {
  locale: "ar" | "en";
  theme: "light" | "dark";
  emailDigest: boolean;
}

const ALLOWED_PREF_KEYS: ReadonlySet<keyof UserPreferences> = new Set([
  "locale",
  "theme",
  "emailDigest",
]);

export function applyPreferencePatch(
  current: Readonly<UserPreferences>,
  untrustedInput: Record<string, unknown>,
): UserPreferences {
  const next: UserPreferences = { ...current };

  for (const key of ALLOWED_PREF_KEYS) {
    if (!Object.hasOwn(untrustedInput, key)) continue;
    const val = untrustedInput[key];
    if (key === "locale" && (val === "ar" || val === "en")) next.locale = val;
    if (key === "theme" && (val === "light" || val === "dark")) next.theme = val;
    if (key === "emailDigest" && typeof val === "boolean") next.emailDigest = val;
  }

  return next;
}

// 3) Null-prototype dictionary for arbitrary user-supplied tags
export function countTagsSafely(tags: readonly string[]): Record<string, number> {
  const counts: Record<string, number> = Object.create(null) as Record<string, number>;
  for (const tag of tags) {
    if (FORBIDDEN_KEYS.has(tag)) continue;
    counts[tag] = (counts[tag] ?? 0) + 1;
  }
  return counts;
}`,
          explanation: {
            ar: "يحذف `safeJsonParse` المفاتيح الخطرة لحظة التحليل، وتُقيّد `applyPreferencePatch` التحديث بمفاتيح القائمة البيضاء وأنواعها الدقيقة عبر `Object.hasOwn()`، بينما تستخدم `countTagsSafely` كائنًا عديم النموذج الأولي (`Object.create(null)`) فلا يتصادم مفتاح مثل `toString` أو `constructor` مع `Object.prototype`.",
            en: "`safeJsonParse` strips forbidden keys at parse time, `applyPreferencePatch` enforces an explicit key allowlist and runtime types with `Object.hasOwn()`, and `countTagsSafely` uses `Object.create(null)` so user keys like `toString` or `constructor` never collide with `Object.prototype`.",
          },
          expectedOutput: `safeJsonParse('{"locale":"ar","__proto__":{"isAdmin":true}}')
-> { locale: "ar" } (Object.prototype untouched; ({}).isAdmin === undefined)
countTagsSafely(["nodejs", "toString", "__proto__"])
-> [Object: null prototype] { nodejs: 1, toString: 1 }`,
        },
      },
      {
        title: {
          ar: "ترويسات الأمان القياسية في HTTP (`HSTS`, `CSP`, `nosniff`, `Referrer-Policy`)",
          en: "Essential HTTP security headers (`HSTS`, `CSP`, `nosniff`, `Referrer-Policy`)",
        },
        paragraphs: {
          ar: [
            "تُعدّ ترويسات الأمان طبقة الحماية الأخيرة التي تأمر المتصفح بفرض قيود صارمة على كيفية تفسير استجاباتك وعرضها. حتى في واجهات API التي تُعيد JSON فقط، تحمي ترويسة `X-Content-Type-Options: nosniff` من قيام المتصفح بتخمين الاستجابة كـHTML/Script (`MIME Sniffing`)، وتحمي `Strict-Transport-Security` (HSTS) من هجمات التخفيض إلى HTTP، وتمنع `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'` تضمين الاستجابة داخل `<iframe>` أو تنفيذ أي نص برمجي.",
            "كما ينبغي إزالة الترويسات التي تكشف تقنية الخادم وإصداره (مثل `X-Powered-By`) لتقليل المعلومات المتاحة في مرحلة الاستطلاع، وضبط `Referrer-Policy: no-referrer` أو `strict-origin-when-cross-origin` لمنع تسرب مسارات ورموز الاستعلام في ترويسة `Referer`، وإضافة `Cross-Origin-Resource-Policy: same-site` أو `same-origin` للحد من تسرب البيانات عبر هجمات القنوات الجانبية في المتصفح.",
          ],
          en: [
            "HTTP security headers instruct browsers to enforce strict execution and transport boundaries on every response. Even JSON-only APIs benefit directly: `X-Content-Type-Options: nosniff` prevents MIME-sniffing JSON payloads as executable HTML/JS, `Strict-Transport-Security` (HSTS) blocks SSL-stripping downgrades, and `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'` forbids script execution and clickjacking framing.",
            "Alongside setting these headers consistently in a top-level response hook, remove fingerprinting headers such as `X-Powered-By`, set `Referrer-Policy: strict-origin-when-cross-origin` (or `no-referrer`) so sensitive URL paths never leak to third-party origins, and configure `Cross-Origin-Opener-Policy` and `Cross-Origin-Resource-Policy` to isolate browser browsing contexts.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// security-headers.ts
import type { ServerResponse } from "node:http";

export function applyApiSecurityHeaders(
  res: ServerResponse,
  isHttpsProduction: boolean,
): void {
  // Remove framework fingerprinting header if present
  res.removeHeader("X-Powered-By");

  // Prevent browser MIME-type sniffing
  res.setHeader("X-Content-Type-Options", "nosniff");

  // Lock down API responses from script execution and iframe clickjacking
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'none'; frame-ancestors 'none'",
  );
  res.setHeader("X-Frame-Options", "DENY");

  // Prevent leaking sensitive paths/tokens in Referer headers
  res.setHeader("Referrer-Policy", "no-referrer");

  // Isolate cross-origin resource access
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Resource-Policy", "same-site");

  // Enforce HTTPS for 1 year only when serving over TLS in production
  if (isHttpsProduction) {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains",
    );
  }
}`,
          explanation: {
            ar: "تُطبّق `applyApiSecurityHeaders` حزمة ترويسات الأمان القياسية على كل استجابة API، ولا تُرسل `Strict-Transport-Security` إلا في بيئة HTTPS الإنتاجية حتى لا تُقفل التطوير المحلي على `http://localhost`.",
            en: "`applyApiSecurityHeaders` applies hardened headers to every API response, strips `X-Powered-By`, and conditionally enables HSTS only in HTTPS production environments so local `http://localhost` development is never locked out.",
          },
          expectedOutput: `X-Content-Type-Options: nosniff
Content-Security-Policy: default-src 'none'; frame-ancestors 'none'
X-Frame-Options: DENY
Referrer-Policy: no-referrer
Strict-Transport-Security: max-age=31536000; includeSubDomains`,
        },
        table: {
          title: {
            ar: "مرجع ترويسات الأمان الأساسية في خوادم Node.js الإنتاجية",
            en: "Reference of core HTTP security headers for production Node.js backends",
          },
          headers: {
            ar: ["الترويسة", "القيمة الموصى بها لـAPI", "التهديد الذي تصدّه"],
            en: ["Header", "Recommended API value", "Threat mitigated"],
          },
          rows: [
            {
              cellsAr: [
                "`Strict-Transport-Security`",
                "`max-age=31536000; includeSubDomains`",
                "هجمات التخفيض (`SSL Stripping`) واعتراض حركة HTTP غير المشفرة",
              ],
              cellsEn: [
                "`Strict-Transport-Security`",
                "`max-age=31536000; includeSubDomains`",
                "SSL-stripping downgrade attacks and cleartext HTTP interception",
              ],
            },
            {
              cellsAr: [
                "`Content-Security-Policy`",
                "`default-src 'none'; frame-ancestors 'none'`",
                "حقن الشيفرة (`XSS`) واختطاف النقرات (`Clickjacking`) عبر الإطارات",
              ],
              cellsEn: [
                "`Content-Security-Policy`",
                "`default-src 'none'; frame-ancestors 'none'`",
                "Cross-Site Scripting (XSS) execution and iframe clickjacking",
              ],
            },
            {
              cellsAr: [
                "`X-Content-Type-Options`",
                "`nosniff`",
                "تخمين نوع المحتوى (`MIME Sniffing`) وتحويل JSON أو الملفات المرفوعة إلى شيفرة",
              ],
              cellsEn: [
                "`X-Content-Type-Options`",
                "`nosniff`",
                "MIME-type sniffing turning JSON or uploaded assets into executable scripts",
              ],
            },
            {
              cellsAr: [
                "`Referrer-Policy`",
                "`no-referrer` أو `strict-origin-when-cross-origin`",
                "تسرب معرّفات حساسة أو مسارات خاصة داخل ترويسة `Referer` لمواقع خارجية",
              ],
              cellsEn: [
                "`Referrer-Policy`",
                "`no-referrer` or `strict-origin-when-cross-origin`",
                "Leaking sensitive URL paths or tokens via `Referer` headers to third parties",
              ],
            },
            {
              cellsAr: [
                "`Cross-Origin-Resource-Policy`",
                "`same-origin` أو `same-site`",
                "قراءة الموارد عبر أصول غير مصرح لها وهجمات القنوات الجانبية في المتصفح",
              ],
              cellsEn: [
                "`Cross-Origin-Resource-Policy`",
                "`same-origin` or `same-site`",
                "Unauthorized cross-origin resource embedding and browser side-channel leaks",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: الدفاع المتعمق يجمع بين `CORS` و`SSRF` وحماية `Prototype Pollution` والـHeaders",
            en: "Security: Defense-in-depth combines strict CORS, SSRF guards, prototype hygiene, and headers",
          },
          body: {
            ar: "لا يكفي سد ثغرة واحدة وترك الأخرى: فسياسة `CORS` الصارمة لا تمنع `SSRF` إذا قبل الخادم روابط غير مفحوصة، وحماية `SSRF` لا تنقذك إذا سمحت دالة دمج JSON بتلويث `Object.prototype` لتجاوز الصلاحيات. فعّل كل الضوابط الأربعة معًا: قائمة بيضاء مطابقة تمامًا لـ`CORS` مع `Vary: Origin`، وتحقق DNS + حظر نطاقات IP الخاصة + `redirect: \"error\"` لـ`SSRF`، و`Object.create(null)` + قوائم مفاتيح بيضاء + `--disable-proto=throw` ضد `Prototype Pollution`، وترويسات الأمان القياسية على كل استجابة.",
            en: "No single control covers all attack surfaces: strict `CORS` does not stop `SSRF` on outbound fetchers, and SSRF filtering does not prevent `Prototype Pollution` from bypassing authorization. Enforce all four layers together: exact-match `CORS` allowlists with `Vary: Origin`, DNS-validated SSRF IP blocking with `redirect: \"error\"`, null-prototype dictionaries + key allowlists + `--disable-proto=throw`, and hardened HTTP security headers on every response.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "عكس ترويسة `Origin` عشوائيًا أو فحصها بـ`includes()` مع `credentials: true`",
          en: "Reflecting arbitrary `Origin` headers or validating with `includes()` alongside `credentials: true`",
        },
        body: {
          ar: "كتابة `res.setHeader('Access-Control-Allow-Origin', req.headers.origin)` أو `origin.includes('sanad.edu')` مع `Access-Control-Allow-Credentials: true` تهدم سياسة الأصل الواحد تمامًا؛ لأن أي موقع خبيث مثل `https://sanad.edu.attacker.com` يستطيع قراءة بيانات المستخدم المصادَق عليه. استخدم دائمًا `Set.has(origin)` بمطابقة تامة.",
          en: "Echoing `req.headers.origin` or validating via `origin.includes('sanad.edu')` with `Access-Control-Allow-Credentials: true` completely breaks Same-Origin Policy—`https://sanad.edu.attacker.com` passes and can read authenticated user data. Always validate via exact-match `Set.has(origin)`.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "السماح بإعادة التوجيه التلقائي (`redirect: \"follow\"`) في طلبات `fetch` لروابط المستخدمين",
          en: "Leaving `redirect: \"follow\"` enabled when fetching user-supplied URLs",
        },
        body: {
          ar: "حتى لو اجتاز الرابط الأول فحص DNS وكان عنوانًا عامًا سليمًا، يمكن لخادم المهاجم الرد بـ`302 Found` مع `Location: http://169.254.169.254/latest/meta-data/` فيتبع `fetch` التحويل تلقائيًا دون إعادة الفحص! استخدم `redirect: \"error\"` أو أعد فحص كل قفزة يدويًا عبر `redirect: \"manual\"`.",
          en: "Even if the initial URL resolves to a benign public IP, an attacker's server can return `302 Found` pointing to `http://169.254.169.254/latest/meta-data/`, which `fetch` follows blindly by default. Always pass `redirect: \"error\"` or manually validate every redirect hop.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء دالة دمج إعدادات آمنة ضد `Prototype Pollution` (`safePickAndMerge`)",
          en: "Build a Prototype-Pollution-proof configuration merger (`safePickAndMerge`)",
        },
        prompt: {
          ar: "اكتب دالة `safePickAndMerge<T extends Record<string, string | number | boolean>>(base, untrusted, allowedKeys)` تنسخ القيم من `untrusted` إلى كائن جديد فقط إذا كان المفتاح موجودًا في `allowedKeys` وملكًا مباشرًا عبر `Object.hasOwn()`، وترفض `__proto__` و`constructor` و`prototype` وتتحقق من تطابق النوع مع القيمة الافتراضية في `base`.",
          en: "Implement `safePickAndMerge<T extends Record<string, string | number | boolean>>(base, untrusted, allowedKeys)` that returns a new object updating only keys listed in `allowedKeys` and owned via `Object.hasOwn()`, rejecting `__proto__`/`constructor`/`prototype` and enforcing `typeof` parity with `base`.",
        },
        requirements: {
          ar: [
            "عدم تعديل الكائن الأصلي `base` (إرجاع نسخة جديدة).",
            "حظر المفاتيح `__proto__` و`constructor` و`prototype` صراحةً حتى لو مُررت عن طريق الخطأ.",
            "استخدام `Object.hasOwn(untrusted, key)` والتحقق من تطابق `typeof untrusted[key] === typeof base[key]`.",
          ],
          en: [
            "Never mutate `base` in place; return a fresh object.",
            "Explicitly reject `__proto__`, `constructor`, and `prototype` even if mistakenly included.",
            "Use `Object.hasOwn(untrusted, key)` and enforce `typeof untrusted[key] === typeof base[key]`.",
          ],
        },
        hint: {
          ar: "استخدم `const FORBIDDEN = new Set(['__proto__', 'constructor', 'prototype'])` وامرُر على `allowedKeys` فقط بدل المرور على مفاتيح `untrusted`.",
          en: "Iterate over `allowedKeys` rather than `Object.keys(untrusted)`, and check `!FORBIDDEN.has(key)` plus `Object.hasOwn(untrusted, key)`.",
        },
        solution: {
          language: "typescript",
          code: `const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);

export function safePickAndMerge<
  T extends Record<string, string | number | boolean>,
>(
  base: Readonly<T>,
  untrusted: Record<string, unknown>,
  allowedKeys: ReadonlyArray<keyof T & string>,
): T {
  const result: Record<string, string | number | boolean> = { ...base };

  for (const key of allowedKeys) {
    if (FORBIDDEN.has(key)) continue;
    if (!Object.hasOwn(untrusted, key)) continue;

    const incoming = untrusted[key];
    if (typeof incoming === typeof base[key]) {
      result[key] = incoming as string | number | boolean;
    }
  }

  return result as T;
}`,
          explanation: {
            ar: "المرور على `allowedKeys` بدل مفاتيح الدخل غير الموثوق، مقترنًا بـ`FORBIDDEN` و`Object.hasOwn()` وفحص `typeof`، يغلق تمامًا باب تلويث `Object.prototype` أو حقن حقول غير مصرح بها.",
            en: "Iterating strictly over `allowedKeys` with `FORBIDDEN`, `Object.hasOwn()`, and `typeof` validation makes Prototype Pollution and mass-assignment impossible.",
          },
        },
      },
      {
        title: {
          ar: "كتابة فاحص عناوين IPv4/IPv6 لصد `SSRF` وتدقيق قفزات التحويل",
          en: "Write an SSRF redirect-safe fetcher that re-validates every hop",
        },
        prompt: {
          ar: "اكتب دالة `fetchWithSafeRedirects(rawUrl, validateUrl, maxHops = 3)` تستخدم `fetch(url, { redirect: \"manual\", signal: AbortSignal.timeout(4000) })`، وعند استلام رمز إعادة توجيه (`301`/`302`/`303`/`307`/`308`) تحلل ترويسة `Location` نسبيًا للرابط الحالي وتعيد التحقق منها بـ`validateUrl` قبل متابعة القفزة، وترمي خطأً إذا تجاوزت `maxHops`.",
          en: "Implement `fetchWithSafeRedirects(rawUrl, validateUrl, maxHops = 3)` using `fetch(url, { redirect: \"manual\", signal: AbortSignal.timeout(4000) })` that resolves relative `Location` headers on `301`/`302`/`303`/`307`/`308`, re-validates every target through `validateUrl`, and throws if `maxHops` is exceeded.",
        },
        requirements: {
          ar: [
            "التحقق من الرابط الأولي عبر `await validateUrl(currentUrl)` قبل أول استدعاء `fetch`.",
            "استخدام `redirect: \"manual\"` وفحص الرموز `301, 302, 303, 307, 308`.",
            "حل `new URL(locationHeader, currentUrl).toString()` وإعادة تمريره لـ`validateUrl` في كل قفزة بحد أقصى `maxHops`.",
          ],
          en: [
            "Validate the initial URL via `await validateUrl(currentUrl)` before issuing the first `fetch`.",
            "Pass `redirect: \"manual\"` and intercept status codes `301, 302, 303, 307, 308`.",
            "Resolve `new URL(location, currentUrl).toString()` and re-run `validateUrl` on every hop up to `maxHops`.",
          ],
        },
        hint: {
          ar: "تأكد من إلغاء جسم الاستجابة الوسيطة عبر `await res.body?.cancel()` عند متابعة التحويل حتى لا تتسرب مقابس TCP.",
          en: "Call `await res.body?.cancel()` on intermediate redirect responses before following the next hop so TCP sockets are released promptly.",
        },
        solution: {
          language: "typescript",
          code: `const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

export async function fetchWithSafeRedirects(
  rawUrl: string,
  validateUrl: (url: string) => Promise<URL>,
  maxHops = 3,
): Promise<Response> {
  let currentUrl = (await validateUrl(rawUrl)).toString();

  for (let hop = 0; hop <= maxHops; hop += 1) {
    const response = await fetch(currentUrl, {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(4000),
    });

    if (!REDIRECT_STATUSES.has(response.status)) {
      return response;
    }

    const location = response.headers.get("location");
    await response.body?.cancel();

    if (!location) {
      throw new Error("Redirect response missing Location header");
    }
    if (hop === maxHops) {
      throw new Error(\`SSRF guard: exceeded max redirect hops (\${maxHops})\`);
    }

    const nextCandidate = new URL(location, currentUrl).toString();
    currentUrl = (await validateUrl(nextCandidate)).toString();
  }

  throw new Error("Unexpected redirect loop termination");
}`,
          explanation: {
            ar: "تمرّ كل قفزة إعادة توجيه عبر `validateUrl` من جديد قبل إرسال أي طلب، وتُحرر المقابس الوسيطة بـ`response.body?.cancel()` مع سقف صارم لعدد القفزات ومهلة زمنية.",
            en: "Every redirect hop is resolved relative to the current URL and re-validated via `validateUrl` before fetching, releasing intermediate bodies via `cancel()` under strict hop and timeout limits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اضبط `CORS` بقائمة سماح مطابقة تمامًا (`Set.has(origin)`) وترويسة `Vary: Origin`، ولا تعكس `Origin` عشوائيًا أو تجمع `*` مع `credentials: true` أبدًا.",
      "احمِ كل طلب صادر لروابط المستخدمين من `SSRF` بفرض `https:` وحل DNS وحظر نطاقات IP الخاصة والداخلية والـMetadata (`169.254.169.254`) ومنع إعادة التوجيه غير المفحوصة.",
      "اقضِ على `Prototype Pollution` باستخدام `Object.create(null)` أو `Map` وقوائم المفاتيح البيضاء و`Object.hasOwn()` و`JSON.parse` reviver وعلم `--disable-proto=throw`.",
      "أضف ترويسات الأمان القياسية (`HSTS`, `CSP`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `CORP`) وأزل `X-Powered-By` على كل استجابة.",
      "اعتبر كل ضابط جزءًا من دفاع متعمق (`Defense-in-Depth`) مدعومًا باختبارات آلية وجدران حماية على مستوى الشبكة.",
    ],
    takeawaysEn: [
      "Enforce `CORS` via an exact-match allowlist (`Set.has(origin)`) with `Vary: Origin`; never combine `*` or arbitrary origin reflection with `credentials: true`.",
      "Defend outbound user-supplied URLs against `SSRF` by requiring `https:`, resolving DNS to block private/loopback/metadata IP ranges, and disallowing unvalidated redirects.",
      "Eliminate `Prototype Pollution` with `Object.create(null)` or `Map`, explicit allowlisted keys, `Object.hasOwn()`, JSON revivers, and Node.js `--disable-proto=throw`.",
      "Ship hardened HTTP security headers (`HSTS`, `CSP`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `CORP`) and strip `X-Powered-By` on every response.",
      "Layer these controls as defense-in-depth backed by automated security unit tests and network egress restrictions.",
    ],
    glossary: [
      {
        term: "CORS (Cross-Origin Resource Sharing)",
        definition: {
          ar: "آلية ترويسات HTTP تتحكم في الأصول الخارجية التي يسمح لها المتصفح بقراءة استجابات خادمك عبر سياسة الأصل الواحد.",
          en: "An HTTP header mechanism instructing browsers which cross-origin web apps are permitted to read responses from your API.",
        },
      },
      {
        term: "SSRF (Server-Side Request Forgery)",
        definition: {
          ar: "ثغرة يُجبر فيها المهاجم الخادم على إرسال طلبات شبكية إلى موارد داخلية مثل `127.0.0.1` أو خدمة بيانات السحابة `169.254.169.254`.",
          en: "A vulnerability where an attacker tricks a server into making outbound requests to internal services such as `127.0.0.1` or cloud metadata endpoints (`169.254.169.254`).",
        },
      },
      {
        term: "Prototype Pollution",
        definition: {
          ar: "ثغرة في JavaScript يلوّث فيها مدخل غير موثوق (`__proto__` أو `constructor.prototype`) الكائن الأساسي `Object.prototype` فيؤثر على كل الكائنات في العملية.",
          en: "A JavaScript vulnerability where untrusted property keys (`__proto__`, `constructor.prototype`) mutate `Object.prototype` globally across the runtime.",
        },
      },
      {
        term: "DNS Rebinding",
        definition: {
          ar: "تقنية لتجاوز فحص `SSRF` حيث يعيد نطاق المهاجم عنوان IP عامًا عند الفحص الأول ثم يبدّله بـ`127.0.0.1` عند الاتصال الفعلي التالي بـTTL صفري.",
          en: "An SSRF bypass where an attacker's domain resolves to a public IP during validation and immediately switches to an internal IP (`127.0.0.1`) on the actual connection.",
        },
      },
      {
        term: "HSTS (Strict-Transport-Security)",
        definition: {
          ar: "ترويسة أمان HTTP تُلزم المتصفح بالتواصل مع النطاق عبر HTTPS فقط طوال مدة `max-age` لمنع هجمات التخفيض.",
          en: "An HTTP response header commanding browsers to connect exclusively over HTTPS for `max-age` seconds, defeating downgrade attacks.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-security-hardening-demo.mjs (Node.js 22 LTS ESM)
import { isIP } from "node:net";

const ALLOWED_ORIGINS = new Set(["https://app.sanad.example"]);
const FORBIDDEN_PROTO_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function checkCorsOrigin(origin) {
  return typeof origin === "string" && ALLOWED_ORIGINS.has(origin);
}

function isRestrictedIp(ip) {
  const lower = ip.toLowerCase();
  if (isIP(lower) === 4) {
    const [a, b] = lower.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    );
  }
  if (isIP(lower) === 6) {
    return (
      lower === "::1" ||
      lower.startsWith("fc") ||
      lower.startsWith("fd") ||
      lower.startsWith("fe80:") ||
      lower.startsWith("::ffff:")
    );
  }
  return true;
}

function safeParseJson(raw) {
  return JSON.parse(raw, (key, value) =>
    FORBIDDEN_PROTO_KEYS.has(key) ? undefined : value,
  );
}

// 1) CORS exact-match check
console.log("CORS valid origin:", checkCorsOrigin("https://app.sanad.example"));
console.log("CORS spoofed origin:", checkCorsOrigin("https://app.sanad.example.evil.test"));

// 2) SSRF IP filter check
for (const ip of ["93.184.216.34", "127.0.0.1", "169.254.169.254", "::1", "10.0.4.12"]) {
  console.log(\`IP \${ip} restricted:\`, isRestrictedIp(ip));
}

// 3) Prototype pollution resistance
const cleaned = safeParseJson('{"theme":"dark","__proto__":{"isAdmin":true}}');
const dict = Object.assign(Object.create(null), cleaned);
console.log("Parsed safe dict:", dict, "| Polluted Object.prototype?", ({}).isAdmin === true);`,
    quiz: [
      {
        questionAr:
          "لماذا يُعدّ عكس ترويسة `req.headers.origin` كما هي داخل `Access-Control-Allow-Origin` مع `Access-Control-Allow-Credentials: true` ثغرة خطيرة؟",
        questionEn:
          "Why is blindly reflecting `req.headers.origin` into `Access-Control-Allow-Origin` alongside `Access-Control-Allow-Credentials: true` a critical vulnerability?",
        optionsAr: [
          "لأنه يبطئ استجابة الخادم بمقدار 500 مللي ثانية.",
          "لأنه يسمح لأي موقع خارجي خبيث بقراءة استجابات API الخاصة بالمستخدم المصادَق عليه باستخدام كعكات جلسته، ما يهدم سياسة الأصل الواحد.",
          "لأنه يمنع المتصفح من إرسال طلبات `GET`.",
          "لأنه يُعطّل تشفير TLS على مستوى الخادم.",
        ],
        optionsEn: [
          "Because it slows down server response times by 500ms.",
          "Because any malicious website can read authenticated API responses using the victim's cookies, completely bypassing Same-Origin Policy.",
          "Because it blocks browsers from sending `GET` requests.",
          "Because it disables TLS encryption on the server.",
        ],
        answer: 1,
        explanationAr:
          "عكس أي `Origin` مع السماح ببيانات الاعتماد يمنح كل نطاق على الإنترنت صلاحية قراءة استجابات API المصادَق عليها باسم الضحية؛ لذا يجب التحقق بمطابقة تامة ضد قائمة بيضاء محددة.",
        explanationEn:
          "Reflecting arbitrary origins with credentials grants any website on the internet read access to authenticated API responses; always enforce an exact-match origin allowlist.",
      },
      {
        questionAr:
          "لماذا لا يكفي فحص النص `!url.includes('127.0.0.1')` لمنع هجمات `SSRF` في Node.js؟",
        questionEn:
          "Why is checking `!url.includes('127.0.0.1')` insufficient to prevent `SSRF` attacks in Node.js?",
        optionsAr: [
          "لأن الدالة `includes()` لا تعمل في Node.js 22.",
          "لأن المهاجم يستطيع استخدام نطاق DNS عام يشير إلى `127.0.0.1` أو `169.254.169.254` أو صيغ IPv6 مثل `[::ffff:127.0.0.1]` أو إعادة توجيه `302`.",
          "لأن `fetch()` لا يدعم عناوين IPv4 أصلًا.",
          "لأن `SSRF` يؤثر فقط على طلبات المتصفح ولا يحدث في الخادم.",
        ],
        optionsEn: [
          "Because `String.prototype.includes()` is deprecated in Node.js 22.",
          "Because attackers can bypass it using a domain resolving to `127.0.0.1` or `169.254.169.254`, IPv4-mapped IPv6 `[::ffff:127.0.0.1]`, or an HTTP `302` redirect.",
          "Because `fetch()` does not support IPv4 addresses.",
          "Because SSRF only affects browsers and not servers.",
        ],
        answer: 1,
        explanationAr:
          "الدفاع الصحيح ضد `SSRF` يحلل الرابط، ويحل DNS عبر `node:dns/promises` لفحص كل عنوان IP ناتج ضد نطاقات IPv4/IPv6 الخاصة والمحلية وبيانات السحابة، ويمنع إعادة التوجيه غير المفحوصة.",
        explanationEn:
          "Real SSRF protection parses the URL, resolves DNS records to reject all private/loopback/metadata IPv4 and IPv6 addresses, and disables or re-validates redirects.",
      },
      {
        questionAr:
          "أي مزيج مما يلي يوفّر حماية فعّالة ضد ثغرة `Prototype Pollution` عند التعامل مع مدخلات JSON من المستخدم؟",
        questionEn:
          "Which combination effectively defends against `Prototype Pollution` when handling untrusted user JSON?",
        optionsAr: [
          "دمج الكائنات بـ`Object.assign(target, req.body)` دون فحص المفاتيح.",
          "استخدام `Object.create(null)` أو `Map` للقواميس الديناميكية، مع قائمة مفاتيح بيضاء و`Object.hasOwn()` وحذف `__proto__`/`constructor`/`prototype`.",
          "تحويل كل قيم JSON إلى أحرف كبيرة قبل التخزين.",
          "إضافة ترويسة `X-Powered-By: Node.js` في كل استجابة.",
        ],
        optionsEn: [
          "Merging objects via `Object.assign(target, req.body)` without key filtering.",
          "Using `Object.create(null)` or `Map` for dynamic dictionaries, enforcing allowlisted keys with `Object.hasOwn()`, and stripping `__proto__`/`constructor`/`prototype`.",
          "Uppercasing all JSON string values before storage.",
          "Adding an `X-Powered-By: Node.js` response header.",
        ],
        answer: 1,
        explanationAr:
          "تُزيل `Object.create(null)` و`Map` سلسلة النموذج الأولي من القواميس، بينما تمنع القوائم البيضاء وحذف المفاتيح الخطرة تلويث `Object.prototype`.",
        explanationEn:
          "`Object.create(null)` and `Map` remove `Object.prototype` inheritance from dictionaries, while allowlisted keys and stripping forbidden keys prevent prototype mutation.",
      },
      {
        questionAr:
          "ما الغرض من ترويستَي `X-Content-Type-Options: nosniff` و`Content-Security-Policy: default-src 'none'; frame-ancestors 'none'` على استجابات API من نوع JSON؟",
        questionEn:
          "What is the purpose of setting `X-Content-Type-Options: nosniff` and `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'` on JSON API responses?",
        optionsAr: [
          "ضغط استجابة JSON تلقائيًا باستخدام Brotli.",
          "منع المتصفح من تخمين نوع المحتوى وتشغيله كشيفرة (`MIME Sniffing`/`XSS`) ومنع تضمين الاستجابة داخل `<iframe>` (`Clickjacking`).",
          "السماح لأي موقع خارجي بقراءة الاستجابة عبر `CORS`.",
          "تخزين الاستجابة في Redis لمدة عام كامل.",
        ],
        optionsEn: [
          "Automatically compressing JSON payloads with Brotli.",
          "Preventing browser MIME-sniffing/script execution and blocking iframe clickjacking on API endpoints.",
          "Allowing any cross-origin site to read the API response via CORS.",
          "Caching the response in Redis for one year.",
        ],
        answer: 1,
        explanationAr:
          "تمنع `nosniff` المتصفح من تجاهل `Content-Type: application/json` وتفسير الحمولة كـHTML، بينما تمنع سياسة CSP الصارمة تشغيل أي سكربت أو تضمين الاستجابة في إطار خارجي.",
        explanationEn:
          "`nosniff` stops browsers from reinterpreting JSON payloads as HTML/JS, and `default-src 'none'; frame-ancestors 'none'` blocks script execution and clickjacking framing.",
      },
    ],
  },
];
