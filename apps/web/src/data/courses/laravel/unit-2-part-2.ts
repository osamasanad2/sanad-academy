import type { CourseLesson } from "@/data/course-types";

export const laravelUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "laravel-cache-scheduling-rate-limiting",
    titleAr: "الكاش والجدولة وتحديد المعدل: سرعة مقاسة وحماية من الإغراق",
    titleEn:
      "Cache, scheduling, and rate limiting: measured speed and flood protection",
    summaryAr:
      "الكاش في `Laravel` واجهة موحدة لمخازن (`file`/`database`/`Redis`) بأنماط تذكّر وإبطال ووسوم وأقفال ذرية، يسرّع قراءات متكررة بثمن تعقيد إبطال يجب تصميمه. تحديد المعدل (`Rate Limiting`) يحمي دخولًا و`API` وعمليات حساسة بحدود مرنة. نبني هنا كاش قائمة مدونة بإبطال عند النشر، وكاش استعلامات ثقيلة، وأقفال منع سباق، ومحددات معدل مخصصة، وقواعد ذهبية: قِس قبل الكاش وأبطل بوعي.",
    summaryEn:
      "Cache in Laravel is a unified interface to stores (file/database/Redis) with remember, invalidation, tags, and atomic locks, speeding repeated reads at the price of invalidation complexity that must be designed. Rate limiting protects login, API, and sensitive operations with flexible limits. Here we build blog list caching invalidated on publish, heavy-query caching, race-preventing locks, custom rate limiters, and golden rules: measure before caching, invalidate consciously.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/cache",
    prerequisitesAr: [
      "طوابير وأحداث الدرس السابق لإبطال كاش عند نشر.",
      "قياس استعلامات وبطء صفحة قبل تحسين.",
      "`Redis` فكرة مخزن ذاكرة سريع مشترك.",
    ],
    prerequisitesEn: [
      "Queues and events from the previous lesson for cache invalidation on publish.",
      "Measuring queries and page slowness before optimizing.",
      "Redis as a fast shared memory store idea.",
    ],
    objectivesAr: [
      "أنماط `remember` وإبطال ووسوم كاش بتصميم واعٍ.",
      "اختيار مخزن كاش: ملف وقاعدة و`Redis` حسب بيئة وحجم.",
      "أقفال ذرية لمنع سباق توليد وتكرار عمليات.",
      "محددات معدل مخصصة لدخول و`API` وعمليات حساسة.",
      "قياس أثر كاش وتجنب كاش بيانات حساسة أو سريعة التغير.",
    ],
    objectivesEn: [
      "remember patterns, invalidation, and cache tags by conscious design.",
      "Choose a cache store: file, database, Redis by environment and scale.",
      "Atomic locks preventing generation races and duplicate operations.",
      "Custom rate limiters for login, API, and sensitive operations.",
      "Measure cache impact and avoid caching sensitive or fast-changing data.",
    ],
    explanationAr: [
      "الكاش مقايضة: سرعة قراءة مقابل خطر قدم بيانات وتعقيد إبطال. نمط `Cache::remember(key, ttl, fn)` يجلب أو يولّد ويخزن، ومفتاح واضح بمعنى وإصدار، ومهلة (`TTL`) تناسب تغير البيانات. قاعدة ذهبية: كاش ما قِست بطأه وتكرر قراءته، لا كل استعلام احتياطًا؛ كاش بلا قياس تعقيد بلا دليل، وكاش بلا إبطال مصمم خطأ بيانات ينتظر.",
      "المخازن: `file` لبداية خادم واحد، و`database` بسيط مشترك، و`Redis` إنتاجًا متعدد خوادم بسرعة ووسوم وأقفال قوية. وسوم كاش (`Cache::tags`) تجمع مفاتيح مجموعة (مقالات) فتُبطل دفعة عند نشر، مدعومة في `Redis`/`Memcached` لا ملف/قاعدة. إبطال عند كتابة (`write-through invalidation`) أدق من مهلة طويلة لقوائم تتغير بنشر، ومهلة قصيرة شبكة أمان خلفه.",
      "الأقفال الذرية (`Cache::lock`) تمنع سباقات: ألف طلب يكتشف كاشًا منتهيًا فيولّدون كلهم استعلامًا ثقيلًا (`Cache Stampede`)، أو عمليتا دفع متزامنتان لطلب واحد. قفل بمفتاح ومهلة وتحرير آمن بمالك، أو `remember` مع قفل توليد. لا تقفل بلا مهلة فتموت عملية وتمسك القفل للأبد، ولا تستخدم قفلًا بديلًا عن معاملة قاعدة بيانات لسلامة مالية.",
      "تحديد المعدل حماية مرنة: محددات مسماة في مزوّد (`RateLimiter::for`) بحدود لكل مستخدم أو `IP` أو مفتاح مركب، واستجابة `429` بترويسات إعادة محاولة. دخول و`API` وإعادة تعيين كلمة مرور وبحث ثقيل حدود مختلفة حسب حساسية وكلفة. حد ضيق يطرد مستخدمين شرعيين خلف `NAT` مشترك، وحد واسع لا يحمي؛ قِس حركة حقيقية واضبط.",
    ],
    explanationEn: [
      "Cache is a trade: read speed against stale-data risk and invalidation complexity. Cache::remember(key, ttl, fn) fetches or generates and stores, with a clear meaningful versioned key and a TTL fitting data change. Golden rule: cache what you measured slow and repeatedly read, not every query just in case; cache without measurement is complexity without evidence, cache without designed invalidation is a data bug waiting.",
      "Stores: file for a single-server start, database simple and shared, Redis for multi-server production with speed, tags, and strong locks. Cache tags (Cache::tags) group a set's keys (posts) invalidated together on publish, supported on Redis/Memcached not file/database. Invalidation on write is more precise than a long TTL for lists changing on publish, with a short TTL as safety net behind it.",
      "Atomic locks (Cache::lock) prevent races: a thousand requests discover expired cache and all generate a heavy query (cache stampede), or two concurrent payments for one order. A lock with key, timeout, and owner-safe release, or remember with generation locking. Never lock without a timeout lest a dying process hold it forever, and never use a lock instead of a database transaction for financial integrity.",
      "Rate limiting is flexible protection: named limiters in a provider (RateLimiter::for) with limits per user, IP, or composite key, and 429 responses with retry headers. Login, API, password reset, and heavy search get different limits by sensitivity and cost. Too tight expels legitimate users behind shared NAT; too loose does not protect; measure real traffic and tune.",
    ],
    sections: [
      {
        title: {
          ar: "كاش قائمة بإبطال حدثي",
          en: "List cache with event invalidation",
        },
        paragraphs: {
          ar: [
            "قائمة أحدث مقالات مخزنة بوسم، ومستمع حدث نشر يبطل الوسم، ومهلة قصيرة شبكة أمان. بيانات حساسة أو شخصية لا تدخل كاشًا مشتركًا أبدًا.",
            "مفتاح بإصدار يتيح تغيير شكل بيانات مخزنة بنشر شيفرة دون مسح يدوي شامل.",
          ],
          en: [
            "Latest-قائمة منشورات stored tagged, a publish-event listener invalidates the tag, short TTL as safety net. Sensitive or personal data never enters shared cache.",
            "A versioned key lets cached data shape change on deploy without manual full flush.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\nuse Illuminate\\Support\\Facades\\Cache;\n\n$posts = Cache::tags(['posts'])->remember(\n    'posts.latest.v1', now()->addMinutes(10),\n    fn () => Post::published()->with('author')->latest('published_at')->take(10)->get()\n);\n\n// مستمع على PostPublished / PostUpdated / PostDeleted:\nCache::tags(['posts'])->flush();",
          explanation: {
            ar: "مثال عملي: كاش قائمة بإبطال حدثي",
            en: "Practical example: List cache with event invalidation",
          },
          expectedOutput:
            "Thousands of list reads served from Redis; publish invalidates instantly",
        },
        table: {
          title: {
            ar: "قرار: كاش أم لا، وبأي إبطال؟",
            en: "Decision: cache or not, with what invalidation?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة مقالات منشورة تقرأ آلافًا وتتغير بنشر",
                "كاش بوسوم وإبطال عند نشر",
                "قراءة كثيفة وتغير حدثي واضح",
              ],
              cellsEn: [
                "Published list read thousands, changes on publish",
                "Tagged cache invalidated on publish",
                "Heavy reads, clear event change",
              ],
            },
            {
              cellsAr: [
                "رصيد حساب مستخدم لحظي",
                "لا كاش أو مهلة ثوانٍ بحذر",
                "قدم بيانات مالية خطر ثقة",
              ],
              cellsEn: [
                "Real-time user account balance",
                "No cache or cautious seconds TTL",
                "Stale financial data risks trust",
              ],
            },
            {
              cellsAr: [
                "إعدادات موقع نادرًا تتغير",
                "كاش طويل بإبطال عند حفظ إعداد",
                "قراءة دائمة وتغير نادر معلن",
              ],
              cellsEn: [
                "Site settings rarely changing",
                "Long cache invalidated on settings save",
                "Constant reads, rare declared change",
              ],
            },
            {
              cellsAr: [
                "استعلام سريع مفهرس أصلًا",
                "لا كاش",
                "تعقيد بلا بطء مقاس",
              ],
              cellsEn: [
                "Already fast indexed query",
                "No cache",
                "Complexity without measured slowness",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كاش مشترك وبيانات شخصية لا يجتمعان",
            en: "Warning: shared cache and personal data never mix",
          },
          body: {
            ar: "صفحة مستخدم مخزنة بمفتاح عام تتسرب لغيره؛ مفتاح بمستخدم أو لا كاش للشخصي الحساس.",
            en: "A user page cached under a general key leaks to others; per-user keys or no cache for sensitive personal data.",
          },
        },
      },
      {
        title: {
          ar: "قفل ضد تدافع توليد",
          en: "A lock against generation stampede",
        },
        paragraphs: {
          ar: [
            "عند انتهاء كاش ثقيل، طلب واحد يولّد وبقية تنتظر أو تعرض قديمًا قصيرًا، بدل ألف استعلام متزامن ينهك قاعدة البيانات.",
            "قفل بمهلة وتحرير بمالك؛ عملية ميتة لا تمسك قفلًا للأبد.",
          ],
          en: [
            "When heavy cache expires, one request generates while others wait or briefly serve stale, instead of a thousand concurrent queries crushing the database.",
            "A lock with timeout and owner release; a dead process never holds it forever.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n$lock = Cache::lock('generate:report:daily', 30);\n\nif ($lock->acquire()) {\n    try {\n        $report = $generator->build(); // ثقيل، مرة\n        Cache::put('report:daily', $report, now()->addHour());\n    } finally {\n        $lock->release();\n    }\n}",
          explanation: {
            ar: "مثال عملي: قفل ضد تدافع توليد",
            en: "Practical example: A lock against generation stampede",
          },
          expectedOutput: "One generator under load; others reuse the result",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مهلة قصيرة خلف إبطال حدثي",
            en: "Tip: short TTL behind event invalidation",
          },
          body: {
            ar: "إن فات إبطال لسبب ما، مهلة دقائق تحد قدم البيانات بدل بقائها للأبد.",
            en: "If an invalidation is missed somehow, a minutes TTL bounds staleness instead of forever.",
          },
        },
      },
      {
        title: { ar: "محددات معدل مخصصة", en: "Custom rate limiters" },
        paragraphs: {
          ar: [
            "حدود مختلفة لحساسية مختلفة: دخول ضيق لكل بريد و`IP`، و`API` أوسع لكل مستخدم، وبحث ثقيل بكلفة.",
            "استجابة `429` بترويسات تخبر عميلًا متى يعيد، فيتصرف برمجيًا لا تخمينًا.",
          ],
          en: [
            "Different limits for different sensitivity: tight login per email and IP, wider API per user, heavy search by cost.",
            "429 responses with headers tell clients when to retry, acting programmatically not guessing.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// AppServiceProvider::boot()\nuse Illuminate\\Cache\\RateLimiting\\Limit;\nuse Illuminate\\Support\\Facades\\RateLimiter;\n\nRateLimiter::for('api', fn (Request $request) =>\n    Limit::perMinute(60)->by($request->user()?->id ?: $request->ip()));\n\nRateLimiter::for('login', fn (Request $request) =>\n    Limit::perMinute(5)->by($request->input('email').'|'.$request->ip()));\n\n// routes: ->middleware('throttle:api') / 'throttle:login'",
          explanation: {
            ar: "مثال عملي: محددات معدل مخصصة",
            en: "Practical example: Custom rate limiters",
          },
          expectedOutput:
            "Abuse gets 429 with Retry-After; normal users unaffected",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `Redis` مخزن إنتاج متعدد خوادم",
            en: "Note: Redis is the multi-server production store",
          },
          body: {
            ar: "كاش ملف على خوادم متعددة يعني نسخًا متناقضة وإبطالًا لا يصل الجميع؛ مخزن مشترك عند التعدد.",
            en: "File cache on multiple servers means contradictory copies and invalidation not reaching all; a shared store when scaling out.",
          },
        },
      },
      {
        title: {
          ar: "قِس قبل أن تُخزّن: تجربة زمن الاستجابة قبل الكاش وبعده",
          en: "Measure before you cache: response-time experiment before and after",
        },
        paragraphs: {
          ar: [
            "الكاش بلا قياس تخمين. خذ صفحة قائمة المقالات وقِس زمنها عشر مرات بأداة بسيطة مثل curl مع توقيت، وسجّل المتوسط. فعّل الكاش على القائمة وأعد القياس؛ سترى هبوطًا واضحًا في الطلبات التالية للأول لأن الاستعلام والتحميل المسبق لا يتكرران. الآن انشر مقالًا جديدًا وافتح القائمة فورًا: إن ظهر المقال فالإبطال الحدثي يعمل، وإن لم يظهر إلا بعد دقائق فأنت تعتمد على انتهاء المهلة فقط، وهذا هو الفرق بين كاش مصمم وكاش مرتجَل. سجّل الأرقام الثلاثة في توثيقك: قبل، بعد، وزمن ظهور الجديد؛ هذه هي لغة الأداء المهنية.",
            "وتحديد المعدل يُختبر بالهجوم على نفسك: أرسل ست محاولات دخول خاطئة متتالية لنفس البريد وستجد المحاولة السادسة تُرفض بـ429 مع ترويسة تخبرك متى تعيد المحاولة، بينما مستخدم آخر من عنوان مختلف يدخل طبيعيًا لأن الحد مربوط بالبريد والعنوان معًا لا بالعنوان وحده، فلا يُعاقب مكتب كامل خلف عنوان مشترك بسبب شخص واحد. تذكّر القاعدة العملية: حدّ ضيق لما هو حساس ومكلف كالدخول وإعادة التعيين، وحدّ أوسع لقراءة API العادية، وكل حدّ يُضبط من حركة حقيقية مقاسة لا من رقم يعجبك.",
          ],
          en: [
            "Caching without measurement is guessing. Take the post list page and time it ten times with a simple tool such as curl timing, and record the average. Enable caching on the list and measure again; you will see a clear drop on requests after the first because the query and eager loading no longer repeat. Now publish a new post and open the list immediately: if the post appears, event-based invalidation works; if it appears only after minutes, you are relying on TTL expiry alone, and that is the difference between designed caching and improvised caching. Record the three numbers in your documentation: before, after, and time for the new post to appear; that is the professional language of performance.",
            "Rate limiting is tested by attacking yourself: send six consecutive failed logins for the same email and the sixth is refused with 429 plus a header telling you when to retry, while another user from a different address logs in normally because the limit is keyed by email plus address, not address alone, so a whole office behind a shared address is not punished for one person. Remember the practical rule: a tight limit for what is sensitive and costly like login and password reset, a wider limit for ordinary API reads, and every limit tuned from measured real traffic, not a number you happen to like.",
          ],
        },
        code: {
          language: "bash",
          snippet: "# time the list page 5 times (seconds, total)\nfor i in 1 2 3 4 5; do curl -s -o /dev/null -w \"%{time_total}\\n\" http://localhost:8000/posts; done\n# attack your own login: 6 wrong attempts, same email\nfor i in 1 2 3 4 5 6; do curl -s -o /dev/null -w \"%{http_code}\\n\" -X POST \\\n  -d \"email=a@b.c&password=wrong\" http://localhost:8000/login; done",
          explanation: {
            ar: "القياس المتكرر قبل الكاش وبعده يعطي دليلًا رقميًا، ومحاولات الدخول المتتالية تثبت أن الحد يعمل على البريد والعنوان معًا ويرد بـ429 عند التجاوز.",
            en: "Repeated timing before and after caching gives numeric proof, and consecutive login attempts prove the limit keys on email plus address and answers 429 when exceeded.",
          },
          expectedOutput: "before cache: ~0.18s each request\nafter cache: first 0.18s, then ~0.02s\nlogin attempts: 302 302 302 302 302 429",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش بلا قياس ولا إبطال مصمم",
          en: "Mistake: cache without measurement or designed invalidation",
        },
        body: {
          ar: "تعقيد وقدم بيانات بلا دليل بطء؛ قِس أولًا وصمم إبطالًا قبل أول مفتاح.",
          en: "Complexity and staleness without slowness evidence; measure first and design invalidation before the first key.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: بيانات شخصية في كاش مشترك",
          en: "Mistake: personal data in shared cache",
        },
        body: {
          ar: "صفحة أو قائمة خاصة بمفتاح عام تتسرب لغير صاحبها؛ مفتاح بمستخدم أو لا كاش.",
          en: "A private page or list under a general key leaks to non-owners; per-user key or no cache.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفل بلا مهلة",
          en: "Mistake: a lock without timeout",
        },
        body: {
          ar: "عملية ميتة تمسك قفلًا فيتجمد ما خلفه؛ مهلة وتحرير بمالك دائمًا.",
          en: "A dead process holds a lock freezing what is behind it; timeout and owner release always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كاش إعدادات موقع",
          en: "Exercise: site-settings cache",
        },
        prompt: {
          ar: "خزّن إعدادات موقع طويلًا وأبطل عند حفظها من لوحة إدارة، بمفتاح إصدار.",
          en: "Cache site settings long and invalidate on admin save, with a versioned key.",
        },
        requirements: {
          ar: [
            "قراءة إعداد بلا استعلام في كل طلب.",
            "حفظ إعداد يظهر فورًا بلا انتظار مهلة.",
          ],
          en: [
            "Settings read without a query per request.",
            "Saved settings appear instantly without waiting for TTL.",
          ],
        },
        hint: {
          ar: "نموذج إعداد يبطل كاشه في حدث حفظه.",
          en: "The settings model invalidates its cache on save event.",
        },
        solution: {
          language: "php",
          code: "<?php\nfinal class SiteSettings\n{\n    public static function all(): array\n    {\n        return Cache::rememberForever('settings.v1',\n            fn () => Setting::pluck('value', 'key')->all());\n    }\n\n    public static function flush(): void\n    {\n        Cache::forget('settings.v1');\n    }\n}",
          explanation: {
            ar: "إعدادات فورية قراءة وحفظًا بلا استعلامات متكررة.",
            en: "Instant settings reads and saves without repeated queries.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محدد معدل بحث ثقيل",
          en: "Exercise: a heavy-search rate limiter",
        },
        prompt: {
          ar: "عرّف محددًا لبحث ثقيل لكل مستخدم و`IP`، واختبر تجاوزه فتظهر `429` بترويسة إعادة.",
          en: "Define a limiter for heavy search per user and IP; test exceeding it for a 429 with retry header.",
        },
        requirements: {
          ar: [
            "حد يناسب كلفة بحث لا حد `API` العام.",
            "مستخدم شرعي طبيعي لا يصطدم به.",
          ],
          en: [
            "A limit fitting search cost, not the general API limit.",
            "A normal legitimate user never hits it.",
          ],
        },
        hint: {
          ar: "مفتاح مركب مستخدم و`IP` يمنع تجاوزًا بتبديل حسابات.",
          en: "A composite user+IP key prevents bypass by account switching.",
        },
        solution: {
          language: "php",
          code: "<?php\nRateLimiter::for('search', fn (Request $request) =>\n    Limit::perMinute(20)->by(($request->user()?->id ?? 'guest').'|'.$request->ip()));\n\n// Route::get('/search', SearchController::class)->middleware('throttle:search');",
          explanation: {
            ar: "حماية كلفة بحث من إغراق دون عقاب طبيعي.",
            en: "Search cost protected from flooding without punishing normal use.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كاش مقايضة سرعة وقدم بيانات؛ قِس وصمم إبطالًا أولًا.",
      "وسوم وإبطال حدثي لقوائم، ومهلة قصيرة شبكة أمان.",
      "بيانات شخصية حساسة لا تدخل كاشًا مشتركًا أبدًا.",
      "أقفال ذرية بمهلة تمنع تدافع توليد وسباقات.",
      "محددات معدل بحساسية وكلفة، و`429` بترويسات واضحة.",
    ],
    takeawaysEn: [
      "Cache trades speed for staleness; measure and design invalidation first.",
      "Tags and event invalidation for lists, short TTL as safety net.",
      "Sensitive personal data never enters shared cache.",
      "Atomic locks with timeout prevent generation stampedes and races.",
      "Rate limiters by sensitivity and cost, 429 with clear headers.",
    ],
    glossary: [
      {
        term: "Cache Store",
        definition: {
          ar: "مخزن كاش: ملف أو قاعدة أو `Redis` مشترك.",
          en: "A cache store: file, database, or shared Redis.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "مهلة حياة قيمة مخزنة قبل انتهائها وإعادة توليدها.",
          en: "Time to live of a cached value before expiry and regeneration.",
        },
      },
      {
        term: "Cache Tags",
        definition: {
          ar: "وسوم تجمع مفاتيح مجموعة لإبطالها دفعة واحدة.",
          en: "Tags grouping a set's keys to invalidate them together.",
        },
      },
      {
        term: "Cache Stampede",
        definition: {
          ar: "تدافع طلبات تولّد كاشًا منتهيًا ثقيلًا متزامنة.",
          en: "Requests stampeding to regenerate expired heavy cache concurrently.",
        },
      },
      {
        term: "Atomic Lock",
        definition: {
          ar: "قفل يمنع تنفيذ متزامن لعملية واحدة بمفتاح ومهلة.",
          en: "A lock preventing concurrent execution of one operation, with key and timeout.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: ذاكرة remember بـTTL وإبطال.\nfinal class MiniCache\n{\n    private array $store = [];\n    public function remember(string $key, int $ttl, callable $generate): mixed\n    {\n        if (isset($this->store[$key]) && $this->store[$key][1] > time()) {\n            echo \"hit  {$key}\\n\";\n            return $this->store[$key][0];\n        }\n        echo \"miss {$key} (generating)\\n\";\n        $value = $generate();\n        $this->store[$key] = [$value, time() + $ttl];\n        return $value;\n    }\n    public function forget(string $key): void\n    {\n        unset($this->store[$key]);\n        echo \"invalidated {$key}\\n\";\n    }\n}\n\n$cache = new MiniCache();\n$load = fn(): array => ['Hello Laravel', 'Eloquent Basics'];\nprint_r($cache->remember('posts.latest', 600, $load));\nprint_r($cache->remember('posts.latest', 600, $load));\n$cache->forget('posts.latest'); // منشور نُشر\nprint_r($cache->remember('posts.latest', 600, $load));",
    quiz: [
      {
        questionAr:
          "قائمة مقالات مخزنة لا تظهر فيها مقالات جديدة لساعات. الخلل التصميمي؟",
        questionEn:
          "A cached قائمة منشورات shows no new posts for hours. The design flaw?",
        optionsAr: [
          "قاعدة بيانات بطيئة",
          "قالب قديم",
          "ترقيم ناقص",
          "كاش بلا إبطال عند نشر ومهلة طويلة",
        ],
        optionsEn: [
          "Slow database",
          "Old template",
          "Missing pagination",
          "Cache without publish invalidation and a long TTL",
        ],
        answer: 3,
        explanationAr: "إبطال حدثي عند كتابة ومهلة أمان قصيرة.",
        explanationEn: "Event invalidation on write with a short safety TTL.",
      },
      {
        questionAr:
          "صفحة حساب مستخدم مخزنة بمفتاح عام ظهرت لمستخدم آخر. الثغرة؟",
        questionEn:
          "A user account page cached under a general key appeared to another user. The hole?",
        optionsAr: [
          "بيانات شخصية في كاش مشترك بمفتاح لا يميز مستخدمًا",
          "كاش سريع جدًا",
          "جلسة طويلة",
          "وسوم كاش",
        ],
        optionsEn: [
          "Personal data in shared cache under a key not distinguishing users",
          "Cache too fast",
          "Long session",
          "Cache tags",
        ],
        answer: 0,
        explanationAr: "شخصي بمفتاح مستخدم أو لا كاش أبدًا.",
        explanationEn: "Personal data per-user key or no cache ever.",
      },
      {
        questionAr:
          "انتهاء كاش تقرير ثقيل أطلق ألف توليد متزامن أنهك القاعدة. العلاج؟",
        questionEn:
          "Heavy report cache expiry launched a thousand concurrent generations crushing the database. The cure?",
        optionsAr: [
          "مهلة أطول فقط دائمًا",
          "قفل توليد ذري بمهلة أو عرض قديم قصير",
          "حذف التقرير",
          "مزيد خوادم بلا قفل",
        ],
        optionsEn: [
          "Always only a longer TTL",
          "Atomic generation lock with timeout or brief stale serving",
          "Delete the report",
          "More servers without a lock",
        ],
        answer: 1,
        explanationAr: "تدافع كاش يعالج بقفل توليد لا بقوة عمياء.",
        explanationEn:
          "Cache stampede is cured by a generation lock, not blind power.",
      },
      {
        questionAr:
          "بحث ثقيل يُغرق بطلبات آلية ومستخدمون شرعيون يتأثرون. ضبط متوازن؟",
        questionEn:
          "Heavy search is flooded by automated requests and legitimate users suffer. A balanced control?",
        optionsAr: [
          "إغلاق البحث للجميع",
          "كاش نتائج بحث شخصية مشتركًا",
          "محدد معدل بحث بمفتاح مستخدم و`IP` و`429` بترويسات",
          "تجاهل الإغراق",
        ],
        optionsEn: [
          "Close search for everyone",
          "Shared cache of personal search results",
          "A search rate limiter keyed by user and IP with 429 headers",
          "Ignore the flood",
        ],
        answer: 2,
        explanationAr: "حد بكلفة وحساسية يحمي دون عقاب طبيعي.",
        explanationEn:
          "A limit by cost and sensitivity protects without punishing normal use.",
      },
    ],
  },
  {
    slug: "laravel-storage-uploads-media",
    titleAr:
      "التخزين ورفع الملفات والوسائط: أقراص آمنة وصور معالجة وروابط مؤقتة",
    titleEn:
      "Storage, uploads, and media: safe disks, processed images, and temporary URLs",
    summaryAr:
      "نظام ملفات `Laravel` أقراص (`Disks`) موحدة: محلي عام وخاص و`S3` سحابي بواجهة واحدة، ورفع ملفات بتحقق صارم وتسمية آمنة، وروابط مؤقتة موقّعة لملفات خاصة، ومعالجة صور بمهمات خلفية. نبني هنا صور غلاف مقالات ومرفقات خاصة: تحقق نوع وحجم، وتخزين خارج جذر ويب للخاص، وروابط مؤقتة، وحذف ملفات عند حذف نموذج، وحماية من رفع ملف تنفيذي متنكر.",
    summaryEn:
      "Laravel's filesystem is unified disks: local public and private and cloud S3 behind one interface, file uploads with strict validation and safe naming, temporary signed URLs for private files, and image processing in background jobs. Here we build post cover images and private attachments: type and size validation, private storage outside the web root, temporary URLs, file cleanup on model deletion, and protection against disguised executable uploads.",
    duration: "85 دقيقة",
    source: "https://laravel.com/docs/11.x/filesystem",
    prerequisitesAr: [
      "تحقق نماذج وملفات من درس التحقق.",
      "مهام طابور لمعالجة صور خلفية.",
      "جذر ويب `public/` وحده قابل وصول متصفح.",
    ],
    prerequisitesEn: [
      "Form and file validation from the validation lesson.",
      "Queued jobs for background image processing.",
      "Only public/ web root is browser-reachable.",
    ],
    objectivesAr: [
      "أقراص تخزين محلية وسحابية بواجهة موحدة وإعداد بيئة.",
      "رفع ملفات بتحقق نوع وحجم وتسمية عشوائية آمنة.",
      "ملفات خاصة بروابط مؤقتة موقّعة وتخويل مالك.",
      "معالجة صور بأحجام ومهمة خلفية وحالة مرئية.",
      "تنظيف ملفات عند حذف نموذج ومنع يتامى تخزين.",
    ],
    objectivesEn: [
      "Local and cloud storage disks behind one interface and environment config.",
      "Upload files with type/size validation and safe random naming.",
      "Private files with temporary signed URLs and owner authorization.",
      "Image processing with sizes, a background job, and visible state.",
      "Clean files on model deletion and prevent storage orphans.",
    ],
    explanationAr: [
      "قرص (`Disk`) تجريد موقع تخزين: `public` لملفات يصلها متصفح عبر رابط رمزي `storage:link`، و`local` خاص خارج جذر ويب، و`s3` سحابي إنتاجي يتوسع وينجو من موت خادم. واجهة واحدة (`Storage::disk(...)->put/get/url`) تجعل انتقال محلي لسحابي تغيير إعداد بيئة لا شيفرة. قاعدة: عام ما قصدت نشره فقط، وخاص افتراضيًا لكل مرفق مستخدم.",
      "رفع ملف مدخل عدائي: تحقق امتداد ونوع محتوى حقيقي (`mimes`/`image`) وحجم أقصى، واسم تخزين عشوائي مولّد لا اسم مستخدم قد يحمل مسارًا أو تنفيذًا، ولا تنفيذ أبدًا من مجلد رفع. ملف تنفيذي متنكر صورة يرفضه فحص نوع، ولو خُزن لا يعمل خارج جذر ويب أو بلا صلاحية تنفيذ. اسم أصلي للعرض فقط في قاعدة البيانات إن لزم.",
      "ملف خاص يُقدّم بتخويل مالك ثم رابط مؤقت موقّع (`temporaryUrl` على `S3` أو مسار موقّع محلي) ينتهي بدقائق، فلا رابط دائم قابل تخمين أو مشاركة أبدية. تنزيل عبر متحكم يفحص سياسة ثم يبث ملفًا أو يعيد توجيه لرابط مؤقت. سجل وصول ملفات حساسة تدقيقًا.",
      "معالجة صور — أحجام مصغرة وضغط وتحويل `WebP` ونزع بيانات وصفية موقع — مهمة طابور خلفية بحالة معالجة مرئية، لا داخل طلب رفع. حذف نموذج يحذف ملفاته بحدث نموذج أو مهمة تنظيف، وإلا يتامى تخزين تتراكم كلفة وتسربًا. نسخ احتياطي يشمل ملفات لا قاعدة فقط، واختبار استعادة يشملهما.",
    ],
    explanationEn: [
      "A disk abstracts a storage location: public for browser-reachable files via the storage:link symlink, local private outside the web root, and s3 cloud production scaling and surviving server death. One interface (Storage::disk(...)->put/get/url) makes local-to-cloud a config change, not code. The rule: public only what you intend to publish; private by default for every user attachment.",
      "A file upload is hostile input: validate extension and real content type (mimes/image) and max size, store under a generated random name not a user name possibly carrying a path or executable, and never execute from an upload folder. An executable disguised as an image is rejected by type checks, and even if stored never runs outside the web root or without execute permission. The original name is for display only in the database if needed.",
      "A private file is served after owner authorization via a temporary signed URL (temporaryUrl on S3 or a signed local route) expiring in minutes—no permanent guessable or eternally shareable link. Download through a controller checking policy, then streaming the file or redirecting to a temporary URL. Log sensitive file access for audit.",
      "Image processing—thumbnail sizes, compression, WebP conversion, stripping location metadata—is a background queued job with visible processing state, not inside the upload request. Deleting a model deletes its files via a model event or cleanup job, else storage orphans accumulate cost and leakage. Backups include files not just database, and restore tests cover both.",
    ],
    sections: [
      {
        title: { ar: "رفع صورة غلاف آمن", en: "Safe cover-image upload" },
        paragraphs: {
          ar: [
            "تحقق صورة وحجم، وتخزين باسم عشوائي على قرص عام، ومسار فقط في قاعدة البيانات. اسم مستخدم الأصلي لا يلمس نظام ملفات.",
            "معالجة أحجام مهمة خلفية بعد حفظ، وحالة معالجة يعرضها قالب حتى تجهز.",
          ],
          en: [
            "Image and size validation, storage under a random name on the public disk, path only in the database. The user's original name never touches the filesystem.",
            "Size processing is a background job after save, with processing state the template shows until ready.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// قواعد StorePostRequest:\n'cover' => ['nullable', 'image', 'mimes:jpg,png,webp', 'max:4096'],\n\n// Controller:\nif ($request->hasFile('cover')) {\n    $path = $request->file('cover')->store('covers', 'public');\n    $post->update(['cover_path' => $path, 'cover_status' => 'processing']);\n    ProcessCoverImage::dispatch($post->id)->afterCommit();\n}\n\n// View: <img src=\"{{ Storage::disk('public')->url($post->cover_path) }}\">",
          explanation: {
            ar: "مثال عملي: رفع صورة غلاف آمن",
            en: "Practical example: Safe cover-image upload",
          },
          expectedOutput:
            "Cover stored with random name; sizes processing in background",
        },
        table: {
          title: {
            ar: "قرار: أي قرص لهذا الملف؟",
            en: "Decision: which disk for this file?",
          },
          headers: {
            ar: ["الحالة", "الحكم", "السبب"],
            en: ["Situation", "Verdict", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صورة غلاف مقال منشور",
                "قرص `public` أو `S3` عام",
                "قصد نشر ووصول متصفح مباشر",
              ],
              cellsEn: [
                "Published post cover image",
                "public disk or public S3",
                "Intended publication, direct browser access",
              ],
            },
            {
              cellsAr: [
                "مرفق عقد مستخدم خاص",
                "قرص خاص وروابط مؤقتة",
                "تخويل مالك وانتهاء رابط",
              ],
              cellsEn: [
                "Private user contract attachment",
                "Private disk and temporary URLs",
                "Owner authorization and link expiry",
              ],
            },
            {
              cellsAr: [
                "إنتاج متعدد خوادم وملفات كثيرة",
                "`S3` سحابي",
                "توسع وبقاء بلا قرص خادم واحد",
              ],
              cellsEn: [
                "Multi-server production, many files",
                "Cloud S3",
                "Scale and survival without one server disk",
              ],
            },
            {
              cellsAr: [
                "ملف مؤقت معالجة",
                "قرص محلي مؤقت بتنظيف مجدول",
                "عمر قصير وحذف مضمون",
              ],
              cellsEn: [
                "Temporary processing file",
                "Local temp disk with scheduled cleanup",
                "Short life and guaranteed deletion",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان: لا تنفيذ من مجلد رفع أبدًا",
            en: "Security: never execute from an upload folder",
          },
          body: {
            ar: "تحقق نوع وتسمية عشوائية وخارج جذر ويب أو بلا صلاحية تنفيذ؛ ثلاث طبقات ضد ملف متنكر.",
            en: "Type validation, random naming, and outside web root or no execute permission—three layers against a disguised file.",
          },
        },
      },
      {
        title: {
          ar: "مرفق خاص برابط مؤقت وتخويل",
          en: "Private attachment with temporary URL and authorization",
        },
        paragraphs: {
          ar: [
            "متحكم تنزيل يفحص سياسة ملكية ثم يعيد رابطًا مؤقتًا موقّعًا دقائق، فلا رابط دائم يشارك أو يخمّن.",
            "على قرص محلي خاص مسار موقّع يبث ملفًا بعد تخويل، وعلى `S3` رابط مؤقت مباشر يخفف خادمك.",
          ],
          en: [
            "A download controller checks ownership policy then returns a minutes-long temporary signed URL—no permanent link to share or guess.",
            "On a private local disk a signed route streams after authorization; on S3 a direct temporary URL offloads your server.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\npublic function download(Request $request, Attachment $attachment): RedirectResponse\n{\n    $this->authorize('view', $attachment); // مالك فقط\n\n    $url = Storage::disk('s3')->temporaryUrl(\n        $attachment->path, now()->addMinutes(5)\n    );\n\n    return redirect()->away($url);\n}",
          explanation: {
            ar: "مثال عملي: مرفق خاص برابط مؤقت وتخويل",
            en: "Practical example: Private attachment with temporary URL and authorization",
          },
          expectedOutput:
            "Owner gets a 5-minute link; stranger gets 403; expired link dies",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رابط مؤقت قابل مشاركة حتى انتهائه",
            en: "Warning: a temporary link is shareable until expiry",
          },
          body: {
            ar: "مهلة قصيرة قدر الإمكان وملفات شديدة حساسية ببث عبر متحكم وتسجيل وصول.",
            en: "As short a TTL as possible; highly sensitive files stream via controller with access logging.",
          },
        },
      },
      {
        title: {
          ar: "تنظيف ملفات عند حذف نموذج",
          en: "Cleaning files on model deletion",
        },
        paragraphs: {
          ar: [
            "حدث حذف نموذج يحذف ملفاته من قرصها، أو مهمة تنظيف عند حذف ناعم نهائي. يتامى تخزين كلفة وتسرب بيانات محذوفة ظاهريًا.",
            "استبدال صورة يحذف قديمة بعد نجاح جديدة، لا قبلها فلا فراغ عند فشل.",
          ],
          en: [
            "A model deletion event removes its files from their disk, or a cleanup job on force delete. Storage orphans are cost and leakage of supposedly deleted data.",
            "Replacing an image deletes the old after the new succeeds, not before—no gap on failure.",
          ],
        },
        code: {
          language: "php",
          snippet:
            "<?php\n// نموذج Post:\nprotected static function booted(): void\n{\n    static::forceDeleted(function (Post $post) {\n        if ($post->cover_path) {\n            Storage::disk('public')->delete($post->cover_path);\n        }\n    });\n}",
          explanation: {
            ar: "مثال عملي: تنظيف ملفات عند حذف نموذج",
            en: "Practical example: Cleaning files on model deletion",
          },
          expectedOutput: "Force-deleting a post removes its cover; no orphans",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مسار في قاعدة، ملف على قرص",
            en: "Tip: path in database, file on disk",
          },
          body: {
            ar: "لا تخزن ملفات ثنائية في قاعدة بيانات تطبيق ويب عادة؛ مسار وبيانات وصفية فقط، والملف على قرص مصمم له.",
            en: "Do not store binaries in a web app database usually; path and metadata only, the file on a disk designed for it.",
          },
        },
      },
      {
        title: {
          ar: "اختبر الرفع كمهاجم: ملف متنكّر واسم خبيث ورابط منتهٍ",
          en: "Test uploads as an attacker: disguised file, malicious name, expired link",
        },
        paragraphs: {
          ar: [
            "رفع الملفات أخطر مدخل في أي تطبيق، فاختبره كمهاجم قبل أن يفعل غيرك. التجربة الأولى: خذ ملفًا نصيًا وغيّر امتداده إلى jpg ثم ارفعه كصورة غلاف؛ يجب أن يُرفض لأن قاعدة image تفحص محتوى الملف الحقيقي لا اسمه. التجربة الثانية: ارفع صورة حقيقية لكن باسم مثل ../../shell.php.jpg؛ يجب أن تُحفظ باسم عشوائي مولّد من Laravel داخل مجلد الأغطية، فلا يلمس اسمك نظام الملفات ولا يستطيع الصعود لمجلدات أخرى. التجربة الثالثة: افتح رابط مرفق خاص وأنت مسجل كمالكه فيعمل، ثم انسخه لنافذة خاصة بلا تسجيل فيُرفض، ثم انتظر انتهاء الدقائق الخمس وأعد فتحه فيموت الرابط؛ ثلاث طبقات: تخويل، توقيع، انتهاء.",
            "ولاحظ ما يحدث خلف الكواليس عند رفع غلاف كبير: الطلب يرد بسرعة وحالة الصورة processing، لأن توليد الأحجام المصغرة والتحويل إلى WebP ونزع بيانات الموقع الوصفية تجري في مهمة خلفية لا تُبقي المستخدم منتظرًا. حدّث الصفحة بعد ثوانٍ فتجد الحالة جاهزة والأحجام موجودة. وإن حذفت المقال حذفًا نهائيًا اختفى ملف الغلاف معه فلا يتامى تتراكم. هذه السلوكيات الأربعة — رفض المتنكّر، تسمية عشوائية، رابط مؤقت، معالجة خلفية مع تنظيف — هي قائمة قبولك العملية لهذا الدرس، نفّذها وسجّل نتائجها.",
          ],
          en: [
            "File upload is the most dangerous input in any application, so test it as an attacker before someone else does. First experiment: take a text file, rename its extension to jpg, and upload it as a cover image; it must be rejected because the image rule inspects the file's real content, not its name. Second: upload a real image named something like ../../shell.php.jpg; it must be stored under a random Laravel-generated name inside the covers folder, so your name never touches the filesystem and cannot climb to other directories. Third: open a private attachment link logged in as its owner and it works, paste it into a private window logged out and it is refused, then wait for the five minutes to expire and reopen it and the link is dead; three layers: authorization, signature, expiry.",
            "Notice what happens behind the scenes with a large cover: the request returns quickly with image status processing, because generating thumbnails, converting to WebP, and stripping location metadata run in a background job that does not keep the user waiting. Refresh after a few seconds and the status is ready with sizes present. And if you force-delete the post, its cover file disappears with it, so no orphans accumulate. These four behaviors — rejecting disguises, random naming, temporary links, background processing with cleanup — are your practical acceptance checklist for this lesson; run them and record the results.",
          ],
        },
        code: {
          language: "bash",
          snippet: "# 1) disguised file: text renamed to .jpg\ncp notes.txt fake.jpg   # upload as cover -> validation error\n# 2) real image, hostile name -> stored random, e.g. covers/9f3k...jpg\n# 3) private attachment: owner 302 to signed URL, guest 403,\n#    same URL after 5 minutes -> expired / 403\nphp artisan queue:work --queue=media --once  # process one cover job",
          explanation: {
            ar: "ثلاث تجارب هجومية تثبت طبقات الحماية: فحص المحتوى لا الاسم، تسمية عشوائية تمنع اجتياز المسار، ورابط موقّع مؤقت يموت بانتهائه، والمعالجة تجري خلفيًا.",
            en: "Three attack experiments prove the protection layers: content inspection not names, random naming preventing path traversal, a signed temporary link that dies on expiry, and processing running in the background.",
          },
          expectedOutput: "fake.jpg upload -> \"The cover must be an image.\"\n../../shell.php.jpg -> stored as covers/<random>.jpg\nowner link works; guest 403; after 5 min link expired",
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: ملف خاص على قرص عام برابط مخمّن",
          en: "Mistake: a private file on a public disk with a guessable link",
        },
        body: {
          ar: "أي شخص يصل مرفق غيره؛ قرص خاص وتخويل ورابط مؤقت موقّع.",
          en: "Anyone reaches another's attachment; private disk, authorization, temporary signed URL.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: اسم ملف مستخدم كما هو على قرص",
          en: "Mistake: a user filename as-is on disk",
        },
        body: {
          ar: "مسار ملغوم أو تنفيذي متنكر أو تصادم أسماء؛ اسم عشوائي مولّد وتحقق نوع.",
          en: "A crafted path, disguised executable, or name collision; generated random name and type validation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجة صور ثقيلة داخل طلب رفع",
          en: "Mistake: heavy image processing inside the upload request",
        },
        body: {
          ar: "رافع ينتظر وعامل يحجز؛ مهمة خلفية بحالة معالجة مرئية.",
          en: "The uploader waits and a worker blocks; a background job with visible processing state.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مرفقات مقال خاصة",
          en: "Exercise: private post attachments",
        },
        prompt: {
          ar: "أضف مرفقات خاصة لمقال: رفع متحقق، وقرص خاص، وتنزيل بتخويل مالك ورابط مؤقت.",
          en: "Add private attachments to a post: validated upload, private disk, download with owner authorization and temporary URL.",
        },
        requirements: {
          ar: ["غريب يحاول تنزيلًا فيُرفض `403`.", "رابط منتهٍ لا يعمل."],
          en: [
            "A stranger attempting download is denied 403.",
            "An expired link does not work.",
          ],
        },
        hint: {
          ar: "سياسة مرفق تفحص مالك مقاله أو رافعه.",
          en: "An attachment policy checks its post owner or uploader.",
        },
        solution: {
          language: "php",
          code: "<?php\n$path = $request->file('attachment')->store('attachments', 'local');\n$attachment = $post->attachments()->create([\n    'path' => $path,\n    'original_name' => $request->file('attachment')->getClientOriginalName(),\n    'mime' => $request->file('attachment')->getMimeType(),\n    'size' => $request->file('attachment')->getSize(),\n]);",
          explanation: {
            ar: "مرفقات خاصة محمية بتخويل وانتهاء رابط.",
            en: "Private attachments protected by authorization and link expiry.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنظيف يتامى مجدول",
          en: "Exercise: scheduled orphan cleanup",
        },
        prompt: {
          ar: "اكتب أمرًا مجدولًا يقارن مسارات قاعدة بملفات قرص ويبلغ عن يتامى قبل حذفها بمهلة أمان.",
          en: "Write a scheduled command comparing database paths with disk files, reporting orphans before deleting them after a safety grace period.",
        },
        requirements: {
          ar: [
            "تقرير أولًا، حذف بعد مهلة وتأكيد.",
            "لا يحذف ملفًا حديثًا قيد معالجة.",
          ],
          en: [
            "Report first; delete after grace and confirmation.",
            "Never deletes a recent file being processed.",
          ],
        },
        hint: {
          ar: "مهلة أيام تحمي ملفًا رُفع ولم يُربط بعد بمعاملة جارية.",
          en: "A days-long grace protects a just-uploaded file not yet linked by an in-flight transaction.",
        },
        solution: {
          language: "bash",
          code: "php artisan make:command PruneOrphanFiles\n# Schedule::command('files:prune-orphans')->weekly();",
          explanation: {
            ar: "تخزين نظيف بلا حذف متهور.",
            en: "Clean storage without reckless deletion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أقراص موحدة: عام للنشر، خاص افتراضيًا لمرفقات مستخدم، سحابي للإنتاج المتوسع.",
      "رفع عدائي: تحقق نوع وحجم واسم عشوائي ولا تنفيذ أبدًا.",
      "خاص بتخويل مالك ورابط مؤقت موقّع قصير المهلة.",
      "معالجة وسائط مهمة خلفية بحالة مرئية.",
      "حذف نموذج ينظف ملفاته؛ يتامى كلفة وتسرب.",
    ],
    takeawaysEn: [
      "Unified disks: public for publishing, private by default for user attachments, cloud for scaling production.",
      "Uploads are hostile: type/size validation, random names, never execute.",
      "Private means owner authorization and a short temporary signed URL.",
      "Media processing is a background job with visible state.",
      "Model deletion cleans its files; orphans are cost and leakage.",
    ],
    glossary: [
      {
        term: "Disk",
        definition: {
          ar: "تجريد موقع تخزين بواجهة موحدة محليًا وسحابيًا.",
          en: "A storage-location abstraction with one interface, local and cloud.",
        },
      },
      {
        term: "Temporary URL",
        definition: {
          ar: "رابط موقّع منتهٍ لملف خاص بعد تخويل.",
          en: "A signed expiring URL for a private file after authorization.",
        },
      },
      {
        term: "Storage Orphan",
        definition: {
          ar: "ملف بلا سجل قاعدة بعد حذف نموذجه.",
          en: "A file with no database record after its model was deleted.",
        },
      },
      {
        term: "MIME Validation",
        definition: {
          ar: "فحص نوع محتوى ملف حقيقي لا امتداده فقط.",
          en: "Checking a file's real content type, not just its extension.",
        },
      },
      {
        term: "Signed Route",
        definition: {
          ar: "مسار بتوقيع ومهلة يرفض تعديلًا وانتهاء.",
          en: "A route with signature and expiry rejecting tampering and expiry.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: تسمية رفع آمنة + URL موقّع مؤقت.\nfunction safeStoredName(string $original, string $mime): ?string\n{\n    $allowed = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];\n    if (!isset($allowed[$mime])) {\n        return null; // تنفيذي متنكر مرفوض بنوع حقيقي\n    }\n    return bin2hex(random_bytes(16)) . '.' . $allowed[$mime];\n}\n\nfunction temporaryUrl(string $path, int $expiresAt, string $key): string\n{\n    $signature = hash_hmac('sha256', \"{$path}|{$expiresAt}\", $key);\n    return \"/files/{$path}?expires={$expiresAt}&signature={$signature}\";\n}\n\nvar_dump(safeStoredName('cover.jpg', 'image/jpeg') !== null);\nvar_dump(safeStoredName('shell.jpg', 'application/x-php'));\necho temporaryUrl('attachments/42.pdf', time() + 300, 'app-key'), PHP_EOL;",
    quiz: [
      {
        questionAr:
          "مرفق عقد خاص على قرص عام برابط `/storage/contracts/42.pdf` وصل إليه غريب. الخلل؟",
        questionEn:
          "A private contract attachment on a public disk at /storage/contracts/42.pdf was reached by a stranger. The flaw?",
        optionsAr: [
          "ملف خاص يحتاج قرصًا خاصًا وتخويلًا ورابطًا مؤقتًا",
          "اسم ملف طويل فقط",
          "كاش متصفح",
          "ترقيم ناقص",
        ],
        optionsEn: [
          "A private file needs a private disk, authorization, and a temporary URL",
          "Only a long filename",
          "Browser cache",
          "Missing pagination",
        ],
        answer: 0,
        explanationAr: "عام يعني منشور لمن يعرف الرابط.",
        explanationEn: "Public means published to whoever knows the link.",
      },
      {
        questionAr:
          "ملف `shell.php` أعيد تسميته `photo.jpg` ورُفع. طبقات الدفاع؟",
        questionEn:
          "A shell.php renamed photo.jpg was uploaded. The defense layers?",
        optionsAr: [
          "قبول امتداد فقط",
          "فحص نوع محتوى حقيقي واسم عشوائي ولا تنفيذ من رفع",
          "حفظ باسم مستخدم في `public`",
          "ثقة بمتصفح",
        ],
        optionsEn: [
          "Accept extension only",
          "Real content-type check, random name, never execute from uploads",
          "Store under user name in public",
          "Trust the browser",
        ],
        answer: 1,
        explanationAr: "تحقق وتسمية وموقع تنفيذ ثلاث طبقات.",
        explanationEn:
          "Validation, naming, and execution location are three layers.",
      },
      {
        questionAr: "معالجة صور غلاف بأحجام تجعل رفعًا ينتظر عشر ثوانٍ. العلاج؟",
        questionEn:
          "Cover size processing makes uploads wait ten seconds. The cure?",
        optionsAr: [
          "تصغير كل صور يدويًا قبل رفع",
          "منع صور كبيرة نهائيًا فقط",
          "مهمة طابور خلفية بحالة معالجة مرئية",
          "مزيد عمال `FPM` متزامنين",
        ],
        optionsEn: [
          "Manually shrink all images before upload",
          "Only ban large images entirely",
          "A background queued job with visible processing state",
          "More synchronous FPM workers",
        ],
        answer: 2,
        explanationAr: "حساب ثقيل خارج طلب الرفع.",
        explanationEn: "Heavy compute outside the upload request.",
      },
      {
        questionAr:
          "حذفت مقالات كثيرة وبقيت صورها تملأ قرصًا وتظهر بروابط قديمة. الوقاية؟",
        questionEn:
          "Many posts were deleted and their images fill the disk, appearing at old links. Prevention?",
        optionsAr: [
          "قرص أكبر فقط",
          "إخفاء روابط",
          "نسخ صور لقاعدة بيانات",
          "حذف ملفات عند حذف نموذج وتنظيف يتامى مجدول",
        ],
        optionsEn: [
          "Only a bigger disk",
          "Hide links",
          "Copy images into the database",
          "Delete files on model deletion and scheduled orphan cleanup",
        ],
        answer: 3,
        explanationAr: "دورة حياة ملف تتبع نموذجه كاملة.",
        explanationEn: "A file's lifecycle follows its model completely.",
      },
    ],
  },
  {
    slug: "laravel-unit-2-project",
    titleAr: "مشروع الوحدة الثانية: منصة محتوى بمصادقة و`API` وطوابير وإشعارات",
    titleEn:
      "Unit 2 project: a content platform with auth, API, queues, and notifications",
    summaryAr:
      "مشروع الوحدة الثانية يحوّل مدونة الأساسيات إلى منصة محتوى حقيقية: تسجيل ودخول وتأكيد بريد، وسياسات ملكية وبوابة إدارة، و`API` برموز `Sanctum` وموارد وعقد ثابت، وطوابير إشعارات ومعالجة صور، وكاش قوائم بإبطال حدثي، ومرفقات خاصة بروابط مؤقتة، وتحديد معدل حماية. معايير قبول صريحة وبوابة وحدة 60% قبل إنتاج الوحدة الثالثة: اختبار وأداء وأمان ونشر.",
    summaryEn:
      "The unit 2 project turns the foundations blog into a real content platform: registration, login, and email verification, ownership policies and an admin gate, an API with Sanctum tokens, resources, and a stable contract, notification and image-processing queues, list cache with event invalidation, private attachments with temporary URLs, and protective rate limiting. Explicit acceptance criteria and a 60% unit gate before unit three production: testing, performance, security, and deployment.",
    duration: "150 دقيقة",
    source: "https://laravel.com/docs/11.x",
    prerequisitesAr: [
      "دروس الوحدة الثانية الستة ومشروع مدونة الوحدة الأولى.",
      "عامل طابور محلي و`Mailpit` أو سجل بريد تطوير.",
      "عميل `API` للاختبار: `curl` أو أداة واجهات.",
    ],
    prerequisitesEn: [
      "Unit 2's six lessons and the unit 1 blog project.",
      "A local queue worker and Mailpit or log mail driver.",
      "An API test client: curl or an API tool.",
    ],
    objectivesAr: [
      "مصادقة كاملة بتأكيد بريد وحماية كتابة وسياسات ملكية.",
      "`API v1` برموز قدرات وموارد وأخطاء موحدة وتحديد معدل.",
      "طوابير إشعارات وصور بعامل مراقب ومهام آمنة إعادة تنفيذ.",
      "كاش قوائم بإبطال حدثي ومرفقات خاصة بروابط مؤقتة.",
      "معايير قبول مفحوصة وبوابة 60% وتوثيق منصة.",
    ],
    objectivesEn: [
      "Complete auth with email verification, protected writing, and ownership policies.",
      "API v1 with ability tokens, resources, unified errors, and rate limiting.",
      "Notification and image queues with a supervised worker and idempotent jobs.",
      "List cache with event invalidation and private attachments with temporary URLs.",
      "Checked acceptance criteria, 60% gate, and platform documentation.",
    ],
    explanationAr: [
      "المنصة تجمع طبقات الوحدة في منتج واحد متماسك لا تمارين منفصلة: مستخدم يسجل ويؤكد بريده، يكتب مقالًا بغلاف يعالج خلفيًا، ينشر فيُشعر متابعوه بطابور ويُبطل كاش قائمة، ويقرأ عبر ويب و`API` بعقدين متسقين وصلاحيات واحدة. كل طبقة تحمي الأخرى: مصادقة تعرف، وسياسة تخوّل، وقدرة رمز تقيد، وتحديد معدل يحمي، وطابور يفصل بطيئًا.",
      "معايير قبول قابلة فحص آلي ويدوي: غريب لا يكتب، ومالك يعدّل مقالاته فقط، ومدير يدخل لوحة، ورمز قراءة لا يكتب `API`، ونشر يرد فورًا وإشعار يصل خلفيًا، وقائمة مخزنة تتجدد عند نشر، ومرفق خاص لا يصله غريب ورابطه ينتهي. كل معيار اختبار في الوحدة الثالثة يصبح آليًا؛ هنا تحقق يدوي موثّق بلقطات وسجل أوامر.",
      "أخطاء تكامل شائعة تراقبها: عامل طابور غير مشغّل فلا إشعارات، وكاش لا يُبطل فقدم، وسياسة ويب لا تسري `API` فتسرب، ورمز بلا قدرة فيكتب قارئ. مشروع متكامل يكشف فواصل طبقات لا تظهر في دروس منفصلة؛ سجل كل عطل تكامل وإصلاحه في توثيقك، فهو تعلم مهني حقيقي.",
      "توثيق منصة يشمل تشغيلًا كاملًا: ويب وعامل طابور وجدولة وبريد تطوير وبذور، وعقد `API` بأمثلة `curl`، وقرارات أمان وحدود صريحة. بوابة 60% قبل وحدة إنتاج تختبر وتنشر هذا كله؛ لا تبنِ اختبارًا على منصة غير مكتملة القبول.",
    ],
    explanationEn: [
      "The platform gathers the unit's layers into one coherent product, not separate exercises: a user registers and verifies email, writes a post with a cover processed in background, publishes so followers are notified via queue and list cache invalidates, and reads via web and API with consistent contracts and one permission law. Each layer protects the others: auth identifies, policy authorizes, token ability constrains, rate limiting protects, queue separates the slow.",
      "Acceptance criteria checkable manually and automatically: a guest cannot write, an owner edits only their posts, an admin enters the panel, a read token cannot write the API, publishing replies instantly and notification arrives in background, a cached list refreshes on publish, and a private attachment is unreachable by strangers with an expiring link. Each criterion becomes an automated test in unit three; here, documented manual verification with screenshots and command logs.",
      "Common integration faults to watch: queue worker not running so no notifications, cache not invalidated so staleness, web policy not applying to API so leakage, token without ability so a reader writes. An integrated project exposes layer seams invisible in separate lessons; log each integration fault and fix in your documentation—real professional learning.",
      "Platform documentation includes full running: web, queue worker, scheduler, dev mail, and seeders, the API contract with curl examples, security decisions, and explicit limits. The 60% gate before a production unit tests and deploys all this; do not build tests on a platform with incomplete acceptance.",
    ],
    sections: [
      {
        title: {
          ar: "خريطة منصة بطبقات حماية",
          en: "A platform map with protection layers",
        },
        paragraphs: {
          ar: [
            "ارسم تدفق نشر واحد عبر طبقات: مصادقة وسياسة وتحقق وحفظ وحدث وطابور وكاش وإشعار. كل طبقة مسؤولية واحدة وفحص واحد.",
            "نفس قانون صلاحيات يسري ويبًا و`API`؛ عقدان عرض مختلفان وقانون واحد.",
          ],
          en: [
            "Draw one publish flow across layers: auth, policy, validation, save, event, queue, cache, notification. Each layer one responsibility and one check.",
            "The same permission law applies to web and API; two presentation contracts, one law.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# شغّل منصة كاملة محليًا:\nphp artisan serve\nphp artisan queue:work --queue=high,default,media\nphp artisan schedule:work\nnpm run dev\n# Mailpit for dev mail; seed demo users/posts/tags",
          explanation: {
            ar: "مثال عملي: خريطة منصة بطبقات حماية",
            en: "Practical example: A platform map with protection layers",
          },
          expectedOutput:
            "Web + worker + scheduler + assets + dev mail all running",
        },
        table: {
          title: {
            ar: "معايير قبول مشروع الوحدة الثانية",
            en: "Unit 2 project acceptance criteria",
          },
          headers: {
            ar: ["المعيار", "الحكم", "الدليل"],
            en: ["Criterion", "Verdict", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "غريب لا يكتب ومالك يعدّل مقالاته فقط",
                "إلزامي",
                "محاولات غريب وغير مالك ترفض `403`/دخول",
              ],
              cellsEn: [
                "Guest cannot write; owner edits only own posts",
                "Required",
                "Guest and non-owner attempts denied 403/login",
              ],
            },
            {
              cellsAr: [
                "رمز قراءة لا يكتب `API`",
                "إلزامي",
                "طلب كتابة برمز قراءة يرد `403`",
              ],
              cellsEn: [
                "Read token cannot write the API",
                "Required",
                "Write request with read token returns 403",
              ],
            },
            {
              cellsAr: [
                "نشر فوري وإشعار خلفي وكاش يتجدد",
                "إلزامي",
                "زمن نشر قصير وإشعار واصل وقائمة محدثة",
              ],
              cellsEn: [
                "Instant publish, background notification, refreshed cache",
                "Required",
                "Short publish time, delivered notification, updated list",
              ],
            },
            {
              cellsAr: [
                "مرفق خاص برابط مؤقت منتهٍ",
                "إلزامي",
                "غريب مرفوض ورابط منتهٍ ميت",
              ],
              cellsEn: [
                "Private attachment with expiring temporary link",
                "Required",
                "Stranger denied, expired link dead",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قائمة تشغيل محلية موثقة",
            en: "Tip: a documented local run checklist",
          },
          body: {
            ar: "منصة بلا عامل طابور تبدو مكسورة إشعارات؛ وثّق كل عملية تشغيل في `README` بترتيبها.",
            en: "A platform without a queue worker looks notification-broken; document every run process in the README in order.",
          },
        },
      },
      {
        title: {
          ar: "فحص قبول يدوي منهجي",
          en: "Systematic manual acceptance checking",
        },
        paragraphs: {
          ar: [
            "نفّذ كل معيار قبول كسيناريو: فاعل وخطوات ونتيجة متوقعة ودليل. غريب ومالك وغير مالك ومدير ورمز قراءة خمسة فاعلين يغطون قانون حماية.",
            "سجل أعطال تكامل وإصلاحها؛ صمت الفحص لا يعني سلامة.",
          ],
          en: [
            "Execute each acceptance criterion as a scenario: actor, steps, expected result, evidence. Guest, owner, non-owner, admin, and read token are five actors covering the protection law.",
            "Log integration faults and fixes; silent checking does not mean soundness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# فحوص قبول موضعية\ncurl -s http://localhost:8000/api/v1/posts | head -c 400\ncurl -s -o /dev/null -w "%{http_code}\\n" -X POST \\\n  -H "Authorization: Bearer READ_TOKEN" -H "Accept: application/json" \\\n  http://localhost:8000/api/v1/posts # توقع 403\nphp artisan queue:failed              # توقع فارغًا\nphp artisan route:list --path=api     # contract map',
          explanation: {
            ar: "مثال عملي: فحص قبول يدوي منهجي",
            en: "Practical example: Systematic manual acceptance checking",
          },
          expectedOutput:
            "403 for read token, no failed jobs, API contract listed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قبول بلا دليل ادعاء",
            en: "Warning: acceptance without evidence is a claim",
          },
          body: {
            ar: "لقطة وسجل أمر ونتيجة متوقعة لكل معيار؛ ذاكرة «جربتها واشتغلت» لا تصمد مراجعة.",
            en: "Screenshot, command log, and expected result per criterion; 'I tried it, it worked' memory does not survive review.",
          },
        },
      },
      {
        title: {
          ar: "توثيق عقد `API` وقرارات أمان",
          en: "Documenting the API contract and security decisions",
        },
        paragraphs: {
          ar: [
            "أمثلة `curl` دخول وقراءة وكتابة وأخطاء، وقدرات رموز وانتهاء، وحدود معدل، في `README` أو `OpenAPI`.",
            "قرارات أمان مكتوبة: سياسات وقدرات وكاش خاص وروابط مؤقتة وحدود معلنة.",
          ],
          en: [
            "Curl examples for login, read, write, and errors, token abilities and expiry, and rate limits, in README or OpenAPI.",
            "Written security decisions: policies, abilities, private cache, temporary URLs, declared limits.",
          ],
        },
        code: {
          language: "markdown",
          snippet:
            "## API v1\nPOST /api/v1/login {email, password, device_name} -> {token}\nGET  /api/v1/posts -> paginated PostResource collection\nPOST /api/v1/posts (Bearer, ability posts:write, owner policy) -> 201\nErrors: 401 unauthenticated, 403 forbidden/ability, 422 validation, 429 rate limit",
          explanation: {
            ar: "مثال عملي: توثيق عقد `API` وقرارات أمان",
            en: "Practical example: Documenting the API contract and security decisions",
          },
          expectedOutput: "A client developer integrates from docs alone",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة الوحدة قبل الإنتاج",
            en: "Note: the unit gate before production",
          },
          body: {
            ar: "اختبار ونشر الوحدة الثالثة يبنيان على منصة مقبولة؛ اجتز 60% وراجع أعطال تكاملك.",
            en: "Unit three testing and deployment build on an accepted platform; pass 60% and review integration faults.",
          },
        },
      },
      {
        title: {
          ar: "رحلة نشر واحدة عبر الطبقات كلها، خطوة بخطوة",
          en: "One publish journey through every layer, step by step",
        },
        paragraphs: {
          ar: [
            "لفهم المنصة لا تقرأ ملفاتها، بل تتبّع مقالًا واحدًا من لحظة ضغط «نشر». يصل الطلب فيمر بوسيط المصادقة فيُعرف المستخدم، ثم طلب النموذج يتحقق من الحقول ويخوّل أن هذا المستخدم يملك حق الإنشاء، ثم يُحفظ المقال في قاعدة البيانات، ويُطلق حدث النشر. هنا تنقسم الرحلة: الرد يعود للمستخدم فورًا برسالة نجاح، بينما في الخلفية تلتقط مهمة طابور الحدث فترسل إشعارات للمتابعين، ويُبطل وسم كاش القائمة فتظهر المقالة في الصفحة الرئيسية بلا انتظار انتهاء مهلة. كل طبقة فعلت شيئًا واحدًا، ولو تعطلت طبقة لعرفت أين تنظر.",
            "الآن اكسر الرحلة عمدًا في ثلاث نقاط وسجّل ما تراه: أوقف عامل الطابور وانشر، ستجد المقال منشورًا لكن لا إشعارات، ومهمة تنتظر في الطابور تظهر عند إعادة تشغيل العامل، وهذا يعلّمك أن الطابور ذاكرة لا سحر. عطّل إبطال الكاش وانشر، ستختفي المقالة من القائمة حتى تنتهي المهلة، فتفهم لماذا الإبطال الحدثي واجب. وحاول التعديل بحساب غير المالك عبر API لا عبر الويب، يجب أن يصلك 403 لأن السياسة واحدة للعقدين. من مرّ بهذه الكسور الثلاثة وأصلحها يملك منصة، ومن لم يرها يملك عرضًا تجريبيًا هشًا.",
          ],
          en: [
            "To understand the platform, do not read its files; trace one post from the moment 'publish' is pressed. The request arrives, passes authentication middleware so the user is known, then the form request validates fields and authorizes that this user may create, then the post is saved, and the publish event fires. Here the journey splits: the response returns to the user immediately with a success message, while in the background a queue job catches the event and sends follower notifications, and the list cache tag is invalidated so the post appears on the home page without waiting for TTL expiry. Each layer did one thing, and if a layer breaks you know where to look.",
            "Now break the journey deliberately at three points and record what you see: stop the queue worker and publish; the post is published but no notifications arrive, and a job waits in the queue and runs when the worker restarts, teaching you the queue is memory, not magic. Disable cache invalidation and publish; the post is missing from the list until TTL expiry, so you understand why event invalidation is mandatory. And try editing as a non-owner through the API rather than the web; you must get 403 because the policy is one for both contracts. Whoever passed these three breakages and fixed them owns a platform; whoever never saw them owns a fragile demo.",
          ],
        },
        code: {
          language: "bash",
          snippet: "# terminal 1: web          terminal 2: worker\nphp artisan serve\nphp artisan queue:work --queue=high,default,media\n# publish a post, then inspect:\nphp artisan queue:failed        # expect: none\n# stop worker, publish again, then:\nphp artisan queue:work --once   # the waiting job runs now",
          explanation: {
            ar: "تشغيل الخادم والعامل معًا يكمل رحلة النشر، وإيقاف العامل يثبت أن المهمة تنتظر في الطابور ولا تضيع، وتشغيله مرة واحدة ينفذها أمامك.",
            en: "Running server and worker together completes the publish journey, stopping the worker proves the job waits in the queue without being lost, and running it once executes it in front of you.",
          },
          expectedOutput: "publish -> instant success response; notification arrives seconds later\nworker stopped + publish -> post live, job waiting, no notification\nqueue:work --once -> job processed, notification sent",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقات تعمل منفصلة وتنكسر متكاملة",
          en: "Mistake: layers working separately, breaking integrated",
        },
        body: {
          ar: "عامل غير مشغّل وكاش قدم وسياسة لا تسري `API`؛ فحص قبول بسيناريوهات فاعلين يكشف الفواصل.",
          en: "Worker not running, stale cache, policy not applying to API; actor-scenario acceptance exposes seams.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: قانون صلاحيات مختلف ويبًا و`API`",
          en: "Mistake: different permission law on web and API",
        },
        body: {
          ar: "تسرب عبر العقد الأضعف؛ سياسة وقدرة واحدة تسري على الاثنين.",
          en: "Leakage through the weaker contract; one policy and ability law applies to both.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توثيق تشغيل ناقص عمليات",
          en: "Mistake: run documentation missing processes",
        },
        body: {
          ar: "منصة بلا عامل وجدولة وبريد تبدو مكسورة؛ قائمة تشغيل كاملة بترتيب.",
          en: "A platform without worker, scheduler, and mail looks broken; a complete ordered run list.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سيناريوهات قبول خمسة فاعلين",
          en: "Exercise: five-actor acceptance scenarios",
        },
        prompt: {
          ar: "نفّذ ووثّق سيناريو لكل فاعل: غريب ومالك وغير مالك ومدير ورمز قراءة، بنتيجة ودليل.",
          en: "Execute and document a scenario per actor: guest, owner, non-owner, admin, read token, with result and evidence.",
        },
        requirements: {
          ar: [
            "كل سيناريو خطوات ونتيجة متوقعة ودليل.",
            "عطل تكامل واحد على الأقل مسجل ومصلح أو نفي موثّق.",
          ],
          en: [
            "Each scenario: steps, expected result, evidence.",
            "At least one integration fault logged and fixed, or documented absence.",
          ],
        },
        hint: {
          ar: "جدول فاعل/فعل/متوقع/فعلي يختصر الفحص كله.",
          en: "An actor/action/expected/actual table summarizes the whole check.",
        },
        solution: {
          language: "markdown",
          code: "| Actor | Action | Expected | Actual |\n| Guest | POST /posts | login redirect | |\n| Owner | PUT own post | 302 success | |\n| Non-owner | PUT other's post | 403 | |\n| Admin | GET /admin | 200 | |\n| Read token | POST /api/v1/posts | 403 | |",
          explanation: {
            ar: "قانون حماية مفحوص بفاعليه كلهم.",
            en: "Protection law checked by all its actors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عقد `API` بأمثلة حية",
          en: "Exercise: API contract with live examples",
        },
        prompt: {
          ar: "وثّق دخولًا وقراءة وكتابة وخطأ تحقق وحد معدل بأمثلة `curl` منفذة فعلًا ومخرجاتها.",
          en: "Document login, read, write, validation error, and rate limit with actually executed curl examples and outputs.",
        },
        requirements: {
          ar: [
            "مخرجات حقيقية من منصتك لا متخيلة.",
            "قدرات وانتهاء رموز معلنة.",
          ],
          en: [
            "Real outputs from your platform, not imagined.",
            "Token abilities and expiry declared.",
          ],
        },
        hint: {
          ar: "نفّذ كل مثال وانسخ مخرجه؛ توثيق غير منفذ يكذب بسرعة.",
          en: "Execute each example and copy its output; unexecuted docs lie quickly.",
        },
        solution: {
          language: "bash",
          code: 'curl -s -X POST http://localhost:8000/api/v1/login \\\n  -H "Accept: application/json" \\\n  -d "email=demo@example.com&password=secret&device_name=cli"\n# -> {"token":"1|..."} (shown once, stored hashed)',
          explanation: {
            ar: "عقد يدمج منه مطوّر عميل دون سؤالك.",
            en: "A contract a client developer integrates from without asking you.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منصة واحدة بقانون صلاحيات واحد ويبًا و`API`.",
      "قبول بسيناريوهات فاعلين ودليل لا ادعاء.",
      "عامل طابور وكاش وسياسة فواصل تكامل تُفحص صراحة.",
      "توثيق تشغيل وعقد وأمان جزء من المنصة.",
      "بوابة 60% قبل اختبار ونشر إنتاجي.",
    ],
    takeawaysEn: [
      "One platform, one permission law across web and API.",
      "Acceptance by actor scenarios with evidence, not claims.",
      "Worker, cache, and policy are integration seams checked explicitly.",
      "Run, contract, and security documentation are part of the platform.",
      "The 60% gate before production testing and deployment.",
    ],
    glossary: [
      {
        term: "Integration Seam",
        definition: {
          ar: "فاصل طبقات تظهر أعطاله عند تكامل لا في دروس منفصلة.",
          en: "A layer boundary whose faults appear on integration, not separate lessons.",
        },
      },
      {
        term: "Acceptance Scenario",
        definition: {
          ar: "فاعل وخطوات ونتيجة متوقعة ودليل لفحص معيار.",
          en: "Actor, steps, expected result, and evidence checking a criterion.",
        },
      },
      {
        term: "Protection Law",
        definition: {
          ar: "قانون صلاحيات واحد يسري على كل عقود العرض.",
          en: "One permission law applying across all presentation contracts.",
        },
      },
      {
        term: "Run Checklist",
        definition: {
          ar: "قائمة عمليات تشغيل منصة كاملة بترتيبها.",
          en: "A complete ordered list of platform run processes.",
        },
      },
      {
        term: "API Contract",
        definition: {
          ar: "عقد `JSON` موثّق بأمثلة وأخطاء وقدرات وحدود.",
          en: "A documented JSON contract with examples, errors, abilities, and limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "<?php\ndeclare(strict_types=1);\n\n// مصغر PHP نقي: مصفوفة قبول خمسة فاعلين.\nfunction can(array $actor, string $action, ?array $post = null): string\n{\n    if ($action === 'write-api' && ($actor['token'] ?? null) === 'read') {\n        return '403 ability';\n    }\n    if ($actor['role'] === 'guest') {\n        return 'login redirect';\n    }\n    if ($actor['role'] === 'admin') {\n        return 'allow';\n    }\n    if ($action === 'update' && $post && $actor['id'] !== $post['author_id']) {\n        return '403 policy';\n    }\n    return 'allow';\n}\n\n$post = ['author_id' => 1];\n$actors = [\n    'guest' => ['id' => 0, 'role' => 'guest'],\n    'owner' => ['id' => 1, 'role' => 'user'],\n    'non-owner' => ['id' => 2, 'role' => 'user'],\n    'admin' => ['id' => 3, 'role' => 'admin'],\n    'read-token' => ['id' => 1, 'role' => 'user', 'token' => 'read'],\n];\nforeach ($actors as $name => $actor) {\n    echo $name, ' update: ', can($actor, 'update', $post),\n        ' | write-api: ', can($actor, 'write-api', $post), PHP_EOL;\n}",
    quiz: [
      {
        questionAr:
          "إشعارات نشر لا تصل رغم صحة شيفرة مهمة وإشعار. أول فحص تكامل؟",
        questionEn:
          "Publish notifications never arrive despite correct job and notification code. First integration check?",
        optionsAr: [
          "لون بريد",
          "عامل طابور حي ومراقب ومهام فاشلة",
          "اسم حدث",
          "حجم قائمة",
        ],
        optionsEn: [
          "Mail color",
          "A live supervised queue worker and failed jobs",
          "Event name",
          "List size",
        ],
        answer: 1,
        explanationAr: "بلا عامل لا تنفيذ خلفي مهما صحت الشيفرة.",
        explanationEn:
          "Without a worker no background execution however correct the code.",
      },
      {
        questionAr:
          "غير مالك ممنوع تعديل ويبًا لكنه عدّل عبر `API`. الخلل البنيوي؟",
        questionEn:
          "A non-owner is denied editing on web but edited via API. The structural flaw?",
        optionsAr: [
          "رمز طويل",
          "كاش قائمة",
          "قانون صلاحيات لا يسري على عقدي العرض معًا",
          "ترقيم `API`",
        ],
        optionsEn: [
          "Long token",
          "List cache",
          "Permission law not applying across both presentation contracts",
          "API pagination",
        ],
        answer: 2,
        explanationAr: "سياسة واحدة تحمي ويبًا و`API` معًا.",
        explanationEn: "One policy protects web and API together.",
      },
      {
        questionAr: "قبول مشروع بلا سيناريوهات ودليل. الحكم المهني؟",
        questionEn:
          "Project acceptance without scenarios and evidence. The professional verdict?",
        optionsAr: [
          "يكفي إن اشتغل مرة",
          "الدليل للعملاء فقط",
          "لقطات تغني عن فحص",
          "ادعاء لا قبول؛ فاعلون وخطوات ومتوقع ودليل",
        ],
        optionsEn: [
          "Enough if it worked once",
          "Evidence only for clients",
          "Screenshots replace checking",
          "A claim, not acceptance; actors, steps, expected, evidence",
        ],
        answer: 3,
        explanationAr: "القبول المفحوص الموثّق معيار مهنية.",
        explanationEn:
          "Checked documented acceptance is the professionalism standard.",
      },
      {
        questionAr:
          "نشر يرد فورًا وإشعار يصل بعد ثوانٍ وقائمة تتجدد. أي طبقات عملت؟",
        questionEn:
          "Publishing replies instantly, notification arrives seconds later, list refreshes. Which layers worked?",
        optionsAr: [
          "طابور خلفي وإبطال كاش حدثي مع طلب قصير",
          "كاش بلا إبطال",
          "إرسال متزامن سريع صدفة",
          "بلا طبقات",
        ],
        optionsEn: [
          "Background queue and event cache invalidation with a short request",
          "Cache without invalidation",
          "Synchronous sending fast by luck",
          "No layers",
        ],
        answer: 0,
        explanationAr: "تكامل طبقات الوحدة كما صُمم.",
        explanationEn: "Unit layers integrating as designed.",
      },
    ],
  },
];
