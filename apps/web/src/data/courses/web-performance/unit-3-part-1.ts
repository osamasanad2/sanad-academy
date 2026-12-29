import type { CourseLesson } from "@/data/course-types";

export const webPerformanceUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "cdn-edge-service-workers",
    titleAr:
      "شبكات توصيل المحتوى وعمال الخدمة (CDN, Edge & Service Workers): قرب وذاكرة متصفح",
    titleEn: "CDN, edge, and service workers: proximity and browser memory",
    summaryAr:
      "CDN شبكة خوادم حافة قريبة من الزوار تخزّن أصولًا ومستندات عامة فتقصّر رحلة الشبكة وTTFB، وعامل خدمة (Service Worker) وكيل برمجي داخل المتصفح يعترض طلبات صفحتك فيخزّن ويقدم دون اتصال ويحدّث في الخلفية. نتعلم استراتيجيات كاش عامل الخدمة، وتحديثه الآمن بلا نسخ عالقة، وحدود ما يدخل حافة مشتركة.",
    summaryEn:
      "A CDN is a network of edge servers near visitors caching public assets and documents, shortening network trips and TTFB, and a service worker is a programmable proxy inside the browser intercepting your page's requests to cache, serve offline, and update in background. We learn service-worker cache strategies, safe updating without stuck versions, and limits of what enters a shared edge.",
    duration: "105 دقائق",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API",
    prerequisitesAr: [
      "درس تخزين HTTP المؤقت وترويساته.",
      "JavaScript وعود وfetch وأحداث.",
    ],
    prerequisitesEn: [
      "HTTP caching and headers lesson.",
      "JavaScript promises, fetch, and events.",
    ],
    objectivesAr: [
      "شرح CDN وحافة: قرب جغرافي وكاش مشترك وتقليل TTFB ورحلات.",
      "تمييز ما يخزّن على حافة مشتركة مما لا يدخلها أبدًا لخصوصية.",
      "بناء عامل خدمة باستراتيجية كاش أولًا للأصول وشبكة أولًا للمستندات.",
      "تحديث عامل خدمة وإصدارات كاش بلا نسخ عالقة أو محتوى قديم دائم.",
      "تقديم تجربة دون اتصال أساسية وصفحة احتياطية محترمة.",
    ],
    objectivesEn: [
      "Explain CDN and edge: geographic proximity, shared cache, reduced TTFB and trips.",
      "Distinguish what caches on a shared edge from what never enters it for privacy.",
      "Build a service worker with cache-first for assets and network-first for documents.",
      "Update a service worker and cache versions without stuck versions or permanent staleness.",
      "Provide a basic offline experience and a respectable fallback page.",
    ],
    explanationAr: [
      "زمن سفر الشبكة فيزياء: طلب من قاهرة إلى خادم في قارة أخرى يدفع رحلات ذهاب وإياب لاتصال وتشفير وطلبات متسلسلة. CDN يضع نسخ أصولك العامة ومستنداتك القابلة على خوادم حافة قريبة من الزوار، فيقصر السفر وينخفض TTFB وتتوزع ذروة الحمل، ويُخزّن الأصل مرة ليخدم كثيرين. ما يدخل الحافة عام قابل للمشاركة؛ ما يختلف بالمستخدم أو حساس لا يدخلها أو يدخل بمفاتيح كاش مدروسة وخصوصية صارمة، وخطأ هنا تسريب على نطاق واسع. إبطال كاش الحافة عند نشر محتوى متغير عملية تشغيلية تخطط: بصمات أصول تلغي الحاجة غالبًا، ومستندات قصيرة العمر تحدّ القدم.",
      "عامل الخدمة سكربت يعمل خلف الصفحة في متصفح المستخدم، يعترض طلبات نطاقه بحدث fetch ويقرر لكل طلب: من الكاش، من الشبكة، أو كليهما بترتيب. استراتيجيات نمطية: كاش أولًا (Cache First) لأصول مبصومة ثابتة، شبكة أولًا (Network First) لمستندات وAPI تريد حداثتها مع احتياطي كاش عند انقطاع، وقديم أثناء إعادة تحقق (Stale While Revalidate) لقوائم عامة. كاش عامل الخدمة منفصل عن كاش HTTP ويدار برمجيًا بأسماء إصدارات؛ تحديثه دورة حياة: نسخة جديدة تنتظر حتى تغلق الصفحات القديمة أو تفعّل فورًا بقرار مدروس، وتنظيف كاشات إصدارات سابقة عند التفعيل حتى لا تتراكم أو تعلق نسخة قديمة.",
      "تجربة دون اتصال أساسية هدف واقعي: هيكل تطبيق وأصوله مخزنة، وصفحة احتياطية واضحة عند طلب غير مخزّن دون شبكة، وبيانات أخيرة معلنة قدمها إن عرضت. عامل خدمة سيئ التحديث أخطر من غيابه: نسخة عالقة تقدم كودًا قديمًا لا يصلحه نشر جديد لأن العامل نفسه يخزّن نفسه؛ لهذا ملف العامل نفسه بترويسات كاش قصيرة أو تحقق دائم، واختبار تحديث من إصدار لإصدار قبل الاعتماد عليه إنتاجيًا.",
    ],
    explanationEn: [
      "Network travel time is physics: a request from Cairo to a server on another continent pays round trips for connection, encryption, and serial requests. A CDN places copies of your public assets and cacheable documents on edge servers near visitors, shortening travel, lowering TTFB, spreading peak load, and caching an asset once to serve many. What enters the edge is public and shareable; what varies by user or is sensitive does not enter, or enters with considered cache keys and strict privacy, and an error here is large-scale leakage. Purging edge cache when changing content is a planned operation: asset fingerprints usually remove the need, and short-lived documents bound staleness.",
      "A service worker is a script running behind the page in the user's browser, intercepting its scope's requests with a fetch event and deciding per request: from cache, from network, or both in order. Typical strategies: cache-first for fingerprinted static assets, network-first for documents and APIs wanting freshness with cache fallback on disconnection, and stale-while-revalidate for public lists. Service-worker cache is separate from HTTP cache and managed programmatically with version names; updating it is a lifecycle: a new version waits until old pages close or activates immediately by considered decision, cleaning previous version caches on activation so they neither accumulate nor stick an old version.",
      "A basic offline experience is a realistic goal: app shell and its assets cached, a clear fallback page for an uncached request without network, and last data labeled with its staleness if shown. A badly updating service worker is more dangerous than none: a stuck version serving old code a new deploy cannot fix because the worker caches itself; hence the worker file itself gets short cache headers or constant revalidation, and version-to-version update testing before relying on it in production.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عامل خدمة صغير باستراتيجيتين خطوة بخطوة",
          en: "Start here: an easy example first — a small service worker with two strategies, step by step",
        },
        paragraphs: {
          ar: [
            "(1) الصفحة تسجل عامل الخدمة مرة واحدة. (2) عند التثبيت يخزّن هيكل التطبيق وأصوله الأساسية في كاش بإصدار مسمى. (3) عند طلب أصل مبصوم: كاش أولًا فيرد فورًا دون شبكة. (4) عند طلب مستند: شبكة أولًا لحداثته، فإن انقطعت الشبكة رد من الكاش أو صفحة احتياطية. (5) عند نشر إصدار جديد يتغير اسم الكاش، وعند التفعيل تحذف الكاشات القديمة. جرّب بقطع الشبكة من DevTools بعد زيارة أولى؛ النتيجة المتوقعة وصفًا هيكل يعمل دون اتصال ومستندات مخزنة تظهر، وطلب غير مخزّن يلقى احتياطيًا واضحًا لا خطأ متصفح خامًا.",
            "لا تخزّن في عامل الخدمة ردودًا خاصة بمستخدم على جهاز مشترك بلا تفكير خصوصية وتسجيل خروج يمسحها.",
          ],
          en: [
            "(1) The page registers the service worker once. (2) On install it caches the app shell and core assets in a version-named cache. (3) On a fingerprinted asset request: cache-first replies immediately without network. (4) On a document request: network-first for freshness, and if network is down, reply from cache or a fallback page. (5) On a new version deploy the cache name changes, and on activation old caches are deleted. Try cutting network in DevTools after a first visit; expected result, described, is a working offline shell, cached documents showing, and an uncached request meeting a clear fallback, not a raw browser error.",
            "Do not cache user-private responses in a service worker on a shared device without privacy thinking and logout clearing them.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// الصفحة: تسجيل العامل\nnavigator.serviceWorker?.register("/sw.js");\n\n// sw.js: كاش أولًا للأصول، شبكة أولًا للمستندات\nconst CACHE = "sanad-v1";\nself.addEventListener("install", (e) => {\n  e.waitUntil(caches.open(CACHE)\n    .then((c) => c.addAll(["/", "/offline.html", "/assets/app.a1b2c3.js"])));\n});\nself.addEventListener("activate", (e) => {\n  e.waitUntil(caches.keys().then((keys) => Promise.all(\n    keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));\n});\nself.addEventListener("fetch", (e) => {\n  const url = new URL(e.request.url);\n  if (url.pathname.startsWith("/assets/")) {\n    e.respondWith(caches.match(e.request)\n      .then((hit) => hit || fetch(e.request)));\n  } else if (e.request.mode === "navigate") {\n    e.respondWith(fetch(e.request)\n      .catch(() => caches.match("/offline.html")));\n  }\n});',
          explanation: {
            ar: "إصدار كاش مسمى وتنظيف قديم عند التفعيل، وكاش أولًا لأصول مبصومة وشبكة أولًا لمستندات مع احتياطي دون اتصال.",
            en: "Version-named cache with old cleanup on activation, cache-first for fingerprinted assets and network-first for documents with offline fallback.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: زيارة متكررة فورية للأصول، وحداثة مستندات مع شبكة، واحتياطي واضح دونها.",
        },
      },
      {
        title: {
          ar: "حافة CDN: ما يدخلها وكيف يبطل وكيف يقاس",
          en: "CDN edge: what enters it, how it purges, and how it is measured",
        },
        paragraphs: {
          ar: [
            "أصول مبصومة وصور وخطوط ومستندات عامة قصيرة العمر مرشحات حافة مثالية. صفحات فيها بيانات مستخدم وAPI خاص خارج الحافة المشتركة أو بسياسات خاصة صارمة ومفاتيح كاش تراعي ما يغير الرد. عند نشر تصحيح محتوى عام مخزّن حافة، إبطال (Purge) موجه للرابط أو وسم، وانتظار انتشار الإبطال، وتوثيق عملية طوارئ؛ بصمات الأصول تجعل إبطالها نادرًا لأن الاسم الجديد لا يحتاج إبطال قديم.",
            "قياس أثر الحافة: TTFB وLCP ميدانيًا حسب جغرافيا الجمهور قبل وبعد، ونسبة إصابة كاش الحافة (Cache Hit Ratio) من تقارير المزود، وشلالات من مواقع اختبار قريبة من جمهورك. إصابة كاش منخفضة تعني مفاتيح مفتتة أو ترويسات تمنع التخزين أو محتوى لا يطلب مرتين.",
          ],
          en: [
            "Fingerprinted assets, images, fonts, and short-lived public documents are ideal edge candidates. Pages with user data and private APIs stay out of shared edge or under strict private policies and cache keys respecting what varies the response. When publishing a correction to edge-cached public content, targeted purge by URL or tag, waiting for purge propagation, and a documented emergency process; asset fingerprints make their purging rare because a new name needs no old purge.",
            "Measuring edge impact: field TTFB and LCP by audience geography before and after, edge cache hit ratio from provider reports, and waterfalls from test locations near your audience. Low cache hit ratio means fragmented keys, headers preventing storage, or content never requested twice.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: مورد واستراتيجية كاشه مكانًا وترتيبًا",
            en: "Decision table: a resource and its cache strategy, place and order",
          },
          headers: {
            ar: ["المورد", "المكان والاستراتيجية", "السبب"],
            en: ["Resource", "Place and strategy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أصل مبصوم ثابت",
                "حافة CDN + عامل خدمة كاش أولًا",
                "لا يتغير باسمه فلا قدم ولا رحلة",
              ],
              cellsEn: [
                "Fingerprinted static asset",
                "CDN edge + service worker cache-first",
                "Never changes under its name: no staleness, no trip",
              ],
            },
            {
              cellsAr: [
                "مستند عام متغير",
                "حافة قصيرة العمر أو شبكة أولًا بعامل",
                "حداثة مع قرب واحتياطي انقطاع",
              ],
              cellsEn: [
                "Changing public document",
                "Short-lived edge or worker network-first",
                "Freshness with proximity and outage fallback",
              ],
            },
            {
              cellsAr: [
                "قائمة عامة بطيئة التغير",
                "قديم أثناء إعادة تحقق",
                "سرعة فورية وحداثة خلفية مقبولة",
              ],
              cellsEn: [
                "Slow-changing public list",
                "Stale-while-revalidate",
                "Immediate speed, acceptable background freshness",
              ],
            },
            {
              cellsAr: [
                "بيانات مستخدم خاصة",
                "خارج حافة مشتركة، حذر بعامل خدمة",
                "خصوصية قبل سرعة دائمًا",
              ],
              cellsEn: [
                "Private user data",
                "Out of shared edge, careful in worker",
                "Privacy before speed, always",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عامل خدمة يخزّن نفسه طويلًا",
          en: "Mistake: a service worker caching itself long",
        },
        body: {
          ar: "نسخة عالقة لا يصلها إصلاح؛ ملف العامل بتحقق دائم واختبار تحديث إصدار لإصدار.",
          en: "A stuck version no fix reaches; worker file with constant revalidation and version-to-version update testing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات خاصة على حافة مشتركة",
          en: "Mistake: private data on a shared edge",
        },
        body: {
          ar: "تسريب واسع النطاق؛ ما يختلف بالمستخدم خارج الكاش المشترك.",
          en: "Large-scale leakage; what varies by user stays out of shared cache.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كاش عامل بلا تنظيف إصدارات",
          en: "Mistake: worker cache without version cleanup",
        },
        body: {
          ar: "كاشات قديمة تتراكم وتقدم نسخًا عالقة؛ اسم إصدار وحذف قديم عند تفعيل.",
          en: "Old caches accumulate and serve stuck versions; version name and old deletion on activation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استراتيجيات كاش لتطبيق أخبار",
          en: "Exercise: cache strategies for a news app",
        },
        prompt: {
          ar: "تطبيق أخبار: هيكل وأصول مبصومة، مقالات عامة، قائمة عناوين تتغير كل دقائق، صفحة حساب خاصة. عيّن لكل منها مكان كاش واستراتيجية وبرر.",
          en: "News app: shell and fingerprinted assets, public articles, headline list changing every few minutes, private account page. Assign each a cache place and strategy and justify.",
        },
        requirements: {
          ar: [
            "استراتيجية لكل نوع من الأربعة.",
            "حماية صريحة لصفحة الحساب الخاصة.",
          ],
          en: [
            "A strategy for each of the four types.",
            "Explicit protection for the private account page.",
          ],
        },
        hint: {
          ar: "هيكل كاش أولًا، مقال شبكة أولًا باحتياطي، عناوين قديم أثناء تحقق، حساب خارج مشترك.",
          en: "Shell cache-first, article network-first with fallback, headlines stale-while-revalidate, account out of shared.",
        },
        solution: {
          language: "text",
          code: "Shell/assets: CDN edge + worker cache-first (fingerprinted)\nArticles: network-first, cache fallback offline\nHeadlines: stale-while-revalidate, short freshness window\nAccount: no shared edge, no worker cache of private data;\nclear any private cache on logout",
          explanation: {
            ar: "كل نوع بموازنة حداثته وخصوصيته: ثبات يخزّن، وحداثة تتحقق، وخاص يحمى.",
            en: "Each type by its freshness/privacy balance: stable cached, fresh validated, private protected.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة تحديث عامل خدمة آمنة",
          en: "Exercise: a safe service-worker update plan",
        },
        prompt: {
          ar: "اكتب خطة نشر إصدار عامل خدمة جديد: تسمية كاش، تفعيل، تنظيف قديم، ترويسات ملف العامل، واختبار تحديث قبل إنتاج.",
          en: "Write a plan to deploy a new service-worker version: cache naming, activation, old cleanup, worker-file headers, and pre-production update testing.",
        },
        requirements: {
          ar: [
            "تنظيف كاشات سابقة عند التفعيل.",
            "اختبار من إصدار قديم لجديد فعليًا.",
          ],
          en: [
            "Previous cache cleanup on activation.",
            "Actual old-to-new version update test.",
          ],
        },
        hint: {
          ar: "ملف عامل بلا كاش طويل، واسم كاش بإصدار، وزيارة بإصدار قديم ثم نشر جديد ومراقبة.",
          en: "Worker file without long cache, versioned cache name, visit on old version then deploy new and observe.",
        },
        solution: {
          language: "text",
          code: "1) sw.js headers: no-cache (always revalidate worker file)\n2) New cache name sanad-v2; install precaches new shell\n3) Activate: delete caches != sanad-v2\n4) Test: visit with v1, deploy v2, reload, verify new shell\n   and no stale assets; test offline fallback too\n5) Rollback plan: redeploy previous worker file version",
          explanation: {
            ar: "خطة تحديث تمنع نسخة عالقة وتختبر الانتقال فعليًا قبل اعتماد الإنتاج.",
            en: "An update plan preventing stuck versions and actually testing the transition before production reliance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CDN قرب جغرافي وكاش مشترك للعام فقط يقلل TTFB ورحلات.",
      "عامل خدمة وكيل متصفح باستراتيجيات كاش أولًا وشبكة أولًا وقديم أثناء تحقق.",
      "إصدارات كاش مسماة وتنظيف قديم وملف عامل يتحقق دائمًا ضد نسخ عالقة.",
      "خاص بالمستخدم خارج حافة مشتركة وحذر شديد في عامل خدمة.",
      "قِس أثر الحافة بـTTFB وLCP جغرافيًا ونسبة إصابة كاش.",
    ],
    takeawaysEn: [
      "CDN is geographic proximity and shared cache for public content only, reducing TTFB and trips.",
      "A service worker is a browser proxy with cache-first, network-first, and stale-while-revalidate strategies.",
      "Version-named caches, old cleanup, and always-revalidated worker file against stuck versions.",
      "User-private content stays out of shared edge and is handled very carefully in a worker.",
      "Measure edge impact with geographic TTFB/LCP and cache hit ratio.",
    ],
    glossary: [
      {
        term: "CDN",
        definition: {
          ar: "شبكة خوادم حافة قريبة تخزّن محتوى عامًا وتقدمه.",
          en: "Network of nearby edge servers caching and serving public content.",
        },
      },
      {
        term: "الحافة (Edge)",
        definition: {
          ar: "خادم توصيل قريب جغرافيًا من الزائر.",
          en: "Delivery server geographically near the visitor.",
        },
      },
      {
        term: "عامل الخدمة (Service Worker)",
        definition: {
          ar: "سكربت خلف الصفحة يعترض طلباتها ويخزّن ويقدم دون اتصال.",
          en: "Script behind the page intercepting its requests, caching, and serving offline.",
        },
      },
      {
        term: "كاش أولًا (Cache First)",
        definition: {
          ar: "استراتيجية رد من الكاش قبل الشبكة للأصول الثابتة.",
          en: "Strategy replying from cache before network for static assets.",
        },
      },
      {
        term: "نسبة إصابة الكاش (Cache Hit Ratio)",
        definition: {
          ar: "نسبة طلبات قدمها الكاش دون خادم أصل.",
          en: "Share of requests served by cache without origin server.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'navigator.serviceWorker?.register("/sw.js");\n// sw.js: أصول كاش أولًا، مستندات شبكة أولًا باحتياطي دون اتصال',
    quiz: [
      {
        questionAr: "ما يدخل كاش حافة CDN مشترك بأمان؟",
        questionEn: "What safely enters a shared CDN edge cache?",
        optionsAr: [
          "صفحة حساب مستخدم",
          "رد API خاص بأرصدة",
          "أصول مبصومة ومستندات عامة قصيرة العمر",
          "كل شيء بلا تمييز",
        ],
        optionsEn: [
          "A user's account page",
          "A private balance API response",
          "Fingerprinted assets and short-lived public documents",
          "Everything indiscriminately",
        ],
        answer: 2,
        explanationAr: "مشترك يعني نسخة للجميع؛ العام فقط يستحقها.",
        explanationEn:
          "Shared means one copy for all; only public content earns it.",
      },
      {
        questionAr: "استراتيجية عامل خدمة لمستند يريد حداثة مع احتياطي انقطاع؟",
        questionEn:
          "Service-worker strategy for a document wanting freshness with outage fallback?",
        optionsAr: [
          "كاش أولًا دائمًا",
          "لا كاش أبدًا",
          "حذف المستند",
          "شبكة أولًا ثم كاش عند الانقطاع",
        ],
        optionsEn: [
          "Cache-first always",
          "No cache ever",
          "Delete the document",
          "Network-first, then cache on disconnection",
        ],
        answer: 3,
        explanationAr: "حداثة مع شبكة وبقاء مع انقطاعها موازنة المستندات.",
        explanationEn:
          "Freshness with network and survival without it is the document balance.",
      },
      {
        questionAr: "عامل خدمة عالق بنسخة قديمة لا يصلها نشر جديد سببه المرجح؟",
        questionEn:
          "A service worker stuck on an old version no new deploy reaches: likely cause?",
        optionsAr: [
          "ملف العامل نفسه مخزّن طويلًا أو كاشات قديمة بلا تنظيف إصدارات",
          "CDN سريع",
          "صور صغيرة",
          "خط عربي",
        ],
        optionsEn: [
          "The worker file itself long-cached or old caches without version cleanup",
          "Fast CDN",
          "Small images",
          "Arabic font",
        ],
        answer: 0,
        explanationAr: "تحديث العامل دورة حياة تخطط وتختبر إصدارًا لإصدار.",
        explanationEn:
          "Worker updating is a lifecycle to plan and test version to version.",
      },
      {
        questionAr: "نسبة إصابة كاش حافة منخفضة جدًا تعني غالبًا؟",
        questionEn: "A very low edge cache hit ratio usually means?",
        optionsAr: [
          "حافة ممتازة",
          "مفاتيح مفتتة أو ترويسات تمنع تخزينًا أو محتوى لا يطلب مرتين",
          "جمهور سعيد حتمًا",
          "TTFB صفر",
        ],
        optionsEn: [
          "Excellent edge",
          "Fragmented keys, headers preventing storage, or content never requested twice",
          "Necessarily happy audience",
          "Zero TTFB",
        ],
        answer: 1,
        explanationAr:
          "إصابة منخفضة كاش لا يعمل لصالحك؛ شخّص مفاتيح وترويسات وطلبًا.",
        explanationEn:
          "Low hit ratio is cache not working for you; diagnose keys, headers, and demand.",
      },
    ],
  },
  {
    slug: "compression-http2-http3",
    titleAr:
      "الضغط وبروتوكولات HTTP/2 وHTTP/3 (Compression & HTTP/2–3): بايتات أقل ورحلات أذكى",
    titleEn: "Compression and HTTP/2–3: fewer bytes and smarter trips",
    summaryAr:
      "ضغط نصوص Brotli وgzip يقلل بايتات HTML وCSS وJavaScript وJSON المنقولة، وHTTP/2 يجمع طلبات كثيرة على اتصال واحد بضغط ترويسات وأولويات، وHTTP/3 فوق QUIC يقلل كلفة فقد حزم وبدء اتصال. نتعلم ما يضغط وما لا يضغط، وموازنة مستوى ضغط مقابل معالج، ولماذا تتغير نصائح تجميع الملفات بين البروتوكولات.",
    summaryEn:
      "Brotli and gzip text compression reduce transferred HTML, CSS, JavaScript, and JSON bytes, HTTP/2 multiplexes many requests over one connection with header compression and prioritization, and HTTP/3 over QUIC reduces packet-loss and connection-startup cost. We learn what compresses and what does not, compression-level versus CPU balance, and why file-bundling advice changes across protocols.",
    duration: "95 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression",
    prerequisitesAr: [
      "دروس الشلال وCDN وكاش HTTP.",
      "أساسيات HTTP وTCP وTLS من الشبكات.",
    ],
    prerequisitesEn: [
      "Waterfall, CDN, and HTTP cache lessons.",
      "HTTP, TCP, and TLS basics from networking.",
    ],
    objectivesAr: [
      "تفعيل ضغط Brotli أو gzip لنصوص وقياس حجم منقول قبل وبعد.",
      "تمييز ما يضغط جيدًا مما مضغوط أصلًا كصور ووسائط حديثة.",
      "شرح تعدد إرسال HTTP/2 وضغط ترويساته وأولوياته مقابل HTTP/1.1.",
      "شرح HTTP/3 وQUIC: بدء أسرع وفقد حزمة لا يحجب تيارات أخرى.",
      "موازنة مستوى ضغط ومعالج وضغط مسبق لأصول ثابتة مقابل ديناميكي.",
    ],
    objectivesEn: [
      "Enable Brotli or gzip compression for text and measure transferred size before and after.",
      "Distinguish what compresses well from already-compressed modern images and media.",
      "Explain HTTP/2 multiplexing, header compression, and prioritization versus HTTP/1.1.",
      "Explain HTTP/3 and QUIC: faster startup and packet loss not blocking other streams.",
      "Balance compression level and CPU, precompressed static assets versus dynamic compression.",
    ],
    explanationAr: [
      "نصوص الويب — HTML وCSS وJavaScript وJSON وSVG — مليئة تكرارًا يضغطه Brotli وgzip إلى جزء من حجمه المنقول، فيقل زمن نقل خاصة على شبكات بطيئة، بكلفة معالج ضغط على خادم وفك على متصفح. صور وفيديو حديثة مضغوطة أصلًا فإعادة ضغطها هدر معالج بلا مكسب يذكر. أصول ثابتة تضغط مسبقًا مرة عند البناء بأعلى مستوى معقول وتقدم جاهزة، وردود ديناميكية تضغط أثناء الطلب بمستوى متوازن حتى لا يأكل الضغط زمن خادم يرفع TTFB. تحقق دائمًا بترويسة Content-Encoding وحجم منقول في الشلال لا بافتراض تفعيل.",
      "HTTP/1.1 كان يحد طلبات متوازية لكل اتصال فيفتح المتصفح اتصالات متعددة وينتظر طلبات خلف بعضها، فنصح عصرها بتجميع ملفات وتقليل طلبات بأي ثمن. HTTP/2 يجمع تيارات طلبات كثيرة على اتصال واحد (Multiplexing) ويضغط الترويسات المتكررة ويدعم أولويات موارد، فيخف ضغط التجميع القسري وتصبح حزم مقسمة بوعي وكاش دقيق أجدى. لكن اتصالًا واحدًا فوق TCP يعني فقد حزمة واحدة قد يحجب تيارات كثيرة حتى يعاد إرسالها — حجب رأس خط على مستوى نقل.",
      "HTTP/3 يعمل فوق QUIC على UDP: تيارات مستقلة ففقد حزمة يحجب تيارها فقط لا الباقي، وبدء اتصال وتشفير مدمجان أسرع رحلات، وهجرة اتصال عند تبدل شبكة جوال من Wi-Fi لبيانات دون إعادة بدء كاملة. مكسبه أوضح على شبكات متقلبة وبعيدة وجوال متنقل — جمهور كثير من المواقع. تفعيله غالبًا عبر CDN أو خادم حديث مع إعلان Alt-Svc، ويقاس أثره ميدانيًا حسب جغرافيا وشبكة جمهورك لا بوعود عامة. البروتوكول الأحدث لا يصلح حزمة ضخمة أو خادمًا بطيئًا؛ طبقات تكمل بعضها.",
    ],
    explanationEn: [
      "Web text — HTML, CSS, JavaScript, JSON, SVG — is full of repetition Brotli and gzip compress to a fraction of transferred size, cutting transfer time especially on slow networks, at server compression and browser decompression CPU cost. Modern images and video are already compressed, so recompressing them wastes CPU with negligible gain. Static assets precompress once at build at a high reasonable level and serve ready; dynamic responses compress on the fly at a balanced level so compression does not eat server time raising TTFB. Always verify with the Content-Encoding header and transferred size in the waterfall, not by assuming enablement.",
      "HTTP/1.1 limited parallel requests per connection, so browsers opened multiple connections and requests queued behind each other, and its era advised bundling files and reducing requests at any cost. HTTP/2 multiplexes many request streams over one connection, compresses repeated headers, and supports resource prioritization, easing forced bundling pressure and making deliberately split bundles with precise cache more worthwhile. But one connection over TCP means one lost packet can block many streams until retransmitted — transport-level head-of-line blocking.",
      "HTTP/3 runs over QUIC on UDP: independent streams so a lost packet blocks only its stream, not the rest, integrated connection and encryption startup in fewer trips, and connection migration when a phone switches from Wi-Fi to data without full restart. Its gain is clearest on variable, distant, mobile networks — much of many sites' audience. Enabling it is usually via CDN or a modern server with Alt-Svc advertisement, and its impact is measured in the field by your audience's geography and network, not general promises. A newer protocol does not fix a huge bundle or slow server; layers complement each other.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — التحقق من ضغط وبروتوكول موقعك خطوة بخطوة",
          en: "Start here: an easy example first — verify your site's compression and protocol, step by step",
        },
        paragraphs: {
          ar: [
            "(1) افتح Network وحدّث صفحة موقعك واختر مستند HTML وملف CSS وJavaScript. (2) في ترويسات الرد ابحث Content-Encoding: br تعني Brotli وgzip تعني gzip وغيابها نص غير مضغوط. (3) قارن حجم منقول وحجم مورد في أعمدة الشلال؛ فرق كبير يعني ضغطًا يعمل. (4) عمود Protocol يري h2 أو h3 أو http/1.1 لكل طلب. (5) صورة WebP بلا Content-Encoding طبيعية لأنها مضغوطة بتنسيقها. النتيجة المتوقعة وصفًا: نصوص مضغوطة بفرق حجم واضح وبروتوكول حديث، أو اكتشاف نص غير مضغوط إصلاحه فوري عالي الأثر.",
            "مثال حسابي موسوم كمثال: ملف JavaScript خام 300 كيلوبايت ينضغط إلى 90 كيلوبايت منقولًا؛ على اتصال فعّال 1.6 ميغابت/ثانية زمن نقله وحده من نحو 1.5 ثانية إلى نحو 0.45 ثانية في هذا المثال. تحليل وتنفيذ 300 كيلوبايت على معالج الجوال باقيان؛ الضغط يعالج شبكة لا معالجًا.",
          ],
          en: [
            "(1) Open Network, reload your site, select the HTML document and CSS and JavaScript files. (2) In response headers find Content-Encoding: br means Brotli, gzip means gzip, absence means uncompressed text. (3) Compare transferred size and resource size in waterfall columns; a large difference means compression working. (4) The Protocol column shows h2, h3, or http/1.1 per request. (5) A WebP image without Content-Encoding is normal because its format is compressed. Expected result, described: compressed text with clear size difference and a modern protocol, or discovering uncompressed text whose fix is immediate and high-impact.",
            "An arithmetic example, labeled as such: a raw 300 KB JavaScript file compressing to 90 KB transferred; on an effective 1.6 Mbps connection its transfer time alone goes from about 1.5 seconds to about 0.45 seconds in this example. Parsing and executing 300 KB on the phone CPU remain; compression treats network, not CPU.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# تحقق من ضغط وبروتوكول موقعك أنت من سطر الأوامر\ncurl -sI -H "Accept-Encoding: br, gzip" https://your-own-site.example/ \\\n  | grep -iE "content-encoding|content-type|cache-control"\n# ابحث عن: content-encoding: br أو gzip للنصوص',
          explanation: {
            ar: "طلب ترويسات بعرض ترميزات ضغط مقبولة؛ رد نصي بلا Content-Encoding فرصة إصلاح فورية.",
            en: "A headers request offering accepted compression encodings; a text response without Content-Encoding is an immediate fix opportunity.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: سطر content-encoding بقيمة br أو gzip لردود نصية.",
        },
      },
      {
        title: {
          ar: "تجميع ملفات عبر بروتوكولات وضغط مسبق مقابل ديناميكي",
          en: "Bundling across protocols and precompression versus dynamic",
        },
        paragraphs: {
          ar: [
            "في HTTP/1.1 تجميع كل شيء ملفًا واحدًا قلل طلبات واتصالات، لكنه قتل كاشًا دقيقًا: تغيير سطر يبطل حزمة ضخمة كلها. مع HTTP/2 و3 تعدد إرسال يخف كلفة طلبات، فيصبح تقسيم مسار ومكون وكاش مبصوم دقيق أجدى من تجميع قسري واحد، دون تفتيت مفرط يضاعف اكتشافات وأولويات متنافسة. نصيحة بروتوكول قديم لا تطبق عمياء على حديث.",
            "أصول ثابتة تضغط مسبقًا عند البناء بأعلى مستوى Brotli معقول وتقدم من حافة كاش، فتدفع كلفة ضغط مرة واحدة. ردود ديناميكية شخصية تضغط أثناء الطلب بمستوى متوازن، ورد صغير جدًا قد لا يستحق ضغطًا. وانتبه لضغط ردود حساسة بأسرار مع مدخلات مهاجم في سياقات معينة تاريخيًا؛ إعدادات خادم حديثة واعية أمنيًا تراجع عند ضغط محتوى سري.",
          ],
          en: [
            "In HTTP/1.1 bundling everything into one file reduced requests and connections but killed precise cache: changing one line invalidated the whole huge bundle. With HTTP/2 and 3 multiplexing easing request cost, route and component splitting with precise fingerprinted cache becomes more worthwhile than one forced bundle, without excessive fragmentation multiplying discoveries and competing priorities. Old-protocol advice is not applied blindly to a modern one.",
            "Static assets precompress at build at the highest reasonable Brotli level and serve from edge cache, paying compression cost once. Personal dynamic responses compress on the fly at a balanced level, and a very small response may not deserve compression. Mind compressing sensitive secret-bearing responses with attacker input in certain historical contexts; modern security-aware server settings are reviewed when compressing secret content.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: مورد وضغطه وبروتوكوله",
            en: "Decision table: a resource, its compression, and protocol",
          },
          headers: {
            ar: ["المورد", "الضغط", "ملاحظة"],
            en: ["Resource", "Compression", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "HTML وCSS وJavaScript وJSON",
                "Brotli أو gzip دائمًا",
                "نص متكرر ينضغط بقوة",
              ],
              cellsEn: [
                "HTML, CSS, JavaScript, JSON",
                "Brotli or gzip always",
                "Repetitive text compresses strongly",
              ],
            },
            {
              cellsAr: [
                "صور WebP وAVIF وفيديو",
                "لا ضغط نقل إضافي",
                "مضغوطة بتنسيقها أصلًا",
              ],
              cellsEn: [
                "WebP/AVIF images and video",
                "No extra transfer compression",
                "Already compressed by format",
              ],
            },
            {
              cellsAr: [
                "أصل ثابت مبصوم",
                "ضغط مسبق عالي عند بناء + حافة",
                "كلفة مرة واحدة ومكسب كل زائر",
              ],
              cellsEn: [
                "Fingerprinted static asset",
                "High precompression at build + edge",
                "Cost once, gain every visitor",
              ],
            },
            {
              cellsAr: [
                "رد ديناميكي شخصي",
                "ضغط متوازن أثناء طلب بحذر أمني",
                "لا يرفع TTFB بمعالج ضغط مفرط",
              ],
              cellsEn: [
                "Personal dynamic response",
                "Balanced on-the-fly with security care",
                "Must not raise TTFB with excessive compression CPU",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نصوص غير مضغوطة في إنتاج",
          en: "Mistake: uncompressed text in production",
        },
        body: {
          ar: "HTML وCSS وJavaScript بلا Brotli أو gzip إهدار شبكة فوري الإصلاح؛ تحقق بترويسة وحجم منقول.",
          en: "HTML, CSS, and JavaScript without Brotli or gzip is immediately fixable network waste; verify by header and transferred size.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضغط صور مضغوطة أصلًا",
          en: "Mistake: compressing already-compressed images",
        },
        body: {
          ar: "هدر معالج بلا مكسب؛ تنسيق صورة حديث هو ضغطها.",
          en: "CPU waste with no gain; a modern image format is its compression.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع قسري واحد بعقلية HTTP/1.1",
          en: "Mistake: one forced bundle with HTTP/1.1 mentality",
        },
        body: {
          ar: "يقتل كاشًا دقيقًا وتقسيم مسار؛ بروتوكولات حديثة تكافئ تقسيمًا واعيًا.",
          en: "It kills precise cache and route splitting; modern protocols reward considered splitting.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق ضغط وبروتوكول",
          en: "Exercise: compression and protocol audit",
        },
        prompt: {
          ar: "دقق صفحة تملكها: لكل من مستند وCSS وJavaScript وصورة وAPI JSON سجل Content-Encoding وحجمًا منقولًا مقابل خام وبروتوكولًا، وحدد إصلاحًا واحدًا عالي الأثر إن وجد.",
          en: "Audit a page you own: for document, CSS, JavaScript, image, and JSON API record Content-Encoding, transferred versus raw size, and protocol, and name one high-impact fix if any.",
        },
        requirements: {
          ar: [
            "جدول خمسة موارد بترويسات وأحجام.",
            "تمييز صورة مضغوطة بتنسيقها عن نص غير مضغوط.",
          ],
          en: [
            "Table of five resources with headers and sizes.",
            "Distinguish format-compressed image from uncompressed text.",
          ],
        },
        hint: {
          ar: "Network بأعمدة حجم وبروتوكول، وترويسات رد لكل مورد.",
          en: "Network with size and protocol columns, and response headers per resource.",
        },
        solution: {
          language: "bash",
          code: 'curl -sI -H "Accept-Encoding: br, gzip" https://your-own-site.example/\ncurl -sI -H "Accept-Encoding: br, gzip" https://your-own-site.example/assets/app.js\n# سجل لكل مورد: content-encoding وحجم منقول وبروتوكول من Network\n# نص بلا ترميز = إصلاح فوري؛ صورة WebP بلا ترميز = طبيعي',
          explanation: {
            ar: "تدقيق بترويسات وأحجام وبروتوكول يسمي إصلاح ضغط عالي الأثر أو يؤكد سلامته بدليل.",
            en: "An audit by headers, sizes, and protocol naming a high-impact compression fix or confirming health with evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حساب توفير نقل توضيحي",
          en: "Exercise: illustrative transfer saving math",
        },
        prompt: {
          ar: "حزمة خام 450 كيلوبايت تنضغط Brotli إلى 120 كيلوبايت. احسب توفير بايتات وزمن نقل تقريبي على 3 ميغابت/ثانية، ووسّم كمثال حسابي واذكر ما لا يتغير.",
          en: "A raw 450 KB bundle compresses with Brotli to 120 KB. Compute byte saving and approximate transfer time on 3 Mbps, label it an arithmetic example, and state what does not change.",
        },
        requirements: {
          ar: [
            "حساب توفير وزمن قبل وبعد.",
            "ذكر بقاء كلفة تحليل وتنفيذ الخام.",
          ],
          en: [
            "Saving and before/after time calculation.",
            "Note raw parse and execution cost remains.",
          ],
        },
        hint: {
          ar: "فرق 330 كيلوبايت × 8 ÷ 3 ميغابت.",
          en: "Difference 330 KB × 8 ÷ 3 Mbps.",
        },
        solution: {
          language: "python",
          code: 'raw, comp, speed = 450, 120, 3  # KB, KB, Mbps - illustrative\nfor label, kb in [("raw", raw), ("brotli", comp)]:\n    print(label, f"{kb*8/1000/speed:.2f}s transfer")\nprint(f"saved {raw-comp} KB transferred")\n# unchanged: parse/execute cost of 450 KB on device CPU',
          explanation: {
            ar: "توفير نقل كبير في هذا المثال الحسابي، وكلفة معالج تحليل الخام باقية تحتاج تقسيمًا وهزًا.",
            en: "Large transfer saving in this arithmetic example, with raw parse CPU cost remaining, needing splitting and shaking.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نصوص تضغط Brotli أو gzip دائمًا؛ صور حديثة مضغوطة بتنسيقها.",
      "تحقق بترويسة Content-Encoding وحجم منقول لا بافتراض تفعيل.",
      "HTTP/2 تعدد إرسال وترويسات مضغوطة يخففان تجميعًا قسريًا قديمًا.",
      "HTTP/3 فوق QUIC تيارات مستقلة وبدء أسرع لشبكات متقلبة وجوال.",
      "ضغط يعالج شبكة لا معالج تحليل؛ حزمة أصغر وتقسيم يعالجان المعالج.",
    ],
    takeawaysEn: [
      "Text always compresses with Brotli or gzip; modern images are compressed by format.",
      "Verify by Content-Encoding header and transferred size, not assumed enablement.",
      "HTTP/2 multiplexing and compressed headers ease old forced bundling.",
      "HTTP/3 over QUIC: independent streams and faster startup for variable mobile networks.",
      "Compression treats network, not parse CPU; smaller bundles and splitting treat CPU.",
    ],
    glossary: [
      {
        term: "Brotli وgzip",
        definition: {
          ar: "خوارزميتا ضغط نصوص نقلًا في HTTP.",
          en: "Text transfer compression algorithms in HTTP.",
        },
      },
      {
        term: "تعدد الإرسال (Multiplexing)",
        definition: {
          ar: "تيارات طلبات كثيرة على اتصال واحد في HTTP/2 و3.",
          en: "Many request streams over one connection in HTTP/2 and 3.",
        },
      },
      {
        term: "QUIC",
        definition: {
          ar: "نقل UDP مشفر أساس HTTP/3 بتيارات مستقلة.",
          en: "Encrypted UDP transport underlying HTTP/3 with independent streams.",
        },
      },
      {
        term: "حجب رأس الخط (Head-of-line blocking)",
        definition: {
          ar: "فقد أو بطء أول يحجب ما خلفه في اتصال أو تيار.",
          en: "Loss or slowness at the head blocking what follows in a connection or stream.",
        },
      },
      {
        term: "الضغط المسبق (Precompression)",
        definition: {
          ar: "ضغط أصل ثابت مرة عند بناء وتقديمه جاهزًا.",
          en: "Compressing a static asset once at build and serving it ready.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# نصوص مضغوطة وبروتوكول حديث يتحقق منهما بترويسة وشلال\ncurl -sI -H "Accept-Encoding: br, gzip" https://your-own-site.example/',
    quiz: [
      {
        questionAr: "أي مورد لا يستحق ضغط نقل إضافيًا غالبًا؟",
        questionEn:
          "Which resource usually does not deserve extra transfer compression?",
        optionsAr: [
          "ملف JavaScript نصي",
          "رد JSON",
          "مستند HTML",
          "صورة WebP أو فيديو مضغوط بتنسيقه",
        ],
        optionsEn: [
          "Text JavaScript file",
          "JSON response",
          "HTML document",
          "WebP image or format-compressed video",
        ],
        answer: 3,
        explanationAr:
          "مضغوط أصلًا إعادة ضغطه هدر معالج؛ النص متكرر فينضغط بقوة.",
        explanationEn:
          "Already compressed, recompressing wastes CPU; repetitive text compresses strongly.",
      },
      {
        questionAr: "مكسب HTTP/2 الأساسي مقابل HTTP/1.1؟",
        questionEn: "HTTP/2's core gain over HTTP/1.1?",
        optionsAr: [
          "تيارات طلبات متعددة على اتصال واحد وترويسات مضغوطة وأولويات",
          "إلغاء الشبكة",
          "صور أصغر تلقائيًا",
          "كاش بلا ترويسات",
        ],
        optionsEn: [
          "Many request streams on one connection, compressed headers, and prioritization",
          "Eliminating the network",
          "Automatically smaller images",
          "Cache without headers",
        ],
        answer: 0,
        explanationAr: "تعدد إرسال يخف انتظار طلبات خلف بعضها واتصالات متعددة.",
        explanationEn:
          "Multiplexing eases requests queuing behind each other and multiple connections.",
      },
      {
        questionAr: "فقد حزمة في HTTP/3 فوق QUIC أثره مقارنة بـHTTP/2 فوق TCP؟",
        questionEn: "Packet loss in HTTP/3 over QUIC versus HTTP/2 over TCP?",
        optionsAr: [
          "يحجب كل شيء دائمًا",
          "يحجب تيارها فقط لا كل التيارات على الاتصال",
          "لا فقد في UDP",
          "يلغي التشفير",
        ],
        optionsEn: [
          "Always blocks everything",
          "Blocks only its stream, not all streams on the connection",
          "No loss in UDP",
          "Cancels encryption",
        ],
        answer: 1,
        explanationAr: "تيارات QUIC مستقلة فلا حجب رأس خط نقلًا لكل الطلبات.",
        explanationEn:
          "QUIC streams are independent, so no transport head-of-line blocking for all requests.",
      },
      {
        questionAr: "ضغط حزمة JavaScript بقوة يعالج ماذا ويبقي ماذا؟",
        questionEn:
          "Strongly compressing a JavaScript bundle treats what and leaves what?",
        optionsAr: [
          "يعالج كل شيء",
          "يبقي نقلًا ويعالج معالجًا",
          "يعالج زمن نقل شبكة ويبقي تحليل وتنفيذ خام على معالج جهاز",
          "يلغي الحاجة لكاش",
        ],
        optionsEn: [
          "Treats everything",
          "Leaves transfer, treats CPU",
          "Treats network transfer time, leaves raw parse and execution on device CPU",
          "Removes cache need",
        ],
        answer: 2,
        explanationAr:
          "بايتات منقولة أقل لا تعني كودًا أقل ينفذ؛ تقسيم وهز للمعالج.",
        explanationEn:
          "Fewer transferred bytes does not mean less code executing; splitting and shaking for CPU.",
      },
    ],
  },
  {
    slug: "api-database-latency-n-plus-one",
    titleAr:
      "أداء API وقاعدة بيانات (API & Database Latency): N+1 وفهارس وتجميع اتصالات",
    titleEn: "API and database latency: N+1, indexes, and connection pooling",
    summaryAr:
      "بطء واجهة يظهر TTFB بطيئًا وLCP متأخرًا ومهام انتظار، وسببه غالبًا خادمي: استعلامات N+1 تنفجر بعدد الصفوف، وفهارس غائبة تمسح جداول كاملة، وتجميع اتصالات ضعيف يخنق تزامنًا، وحمولات API ضخمة تنقل ما لا يعرض. ندرس من زاوية زمن استجابة محسوس: قياس مرحلة خادم، وتشخيص استعلام، وإصلاح بفهرس وتحميل مسبق وتصفح واختيار حقول.",
    summaryEn:
      "Interface slowness appears as slow TTFB, late LCP, and waiting tasks, usually server-caused: N+1 queries exploding with row count, missing indexes scanning whole tables, weak connection pooling choking concurrency, and huge API payloads transferring what never displays. We study from felt response-time angle: measuring the server phase, diagnosing a query, and fixing with indexes, eager loading, pagination, and field selection.",
    duration: "105 دقائق",
    source: "https://www.postgresql.org/docs/current/using-explain.html",
    prerequisitesAr: [
      "دروس TTFB وتفكيك LCP وكاش HTTP.",
      "SQL أساسي وAPI من كورساتهما يفيدان كثيرًا.",
    ],
    prerequisitesEn: [
      "TTFB, LCP decomposition, and HTTP cache lessons.",
      "Basic SQL and API from their courses help greatly.",
    ],
    objectivesAr: [
      "قياس زمن خادم API وتفكيكه: تطبيق وقاعدة وشبكة وانتظار تجميع.",
      "تشخيص N+1 بعدد استعلامات ينمو مع صفوف وإصلاحه بتحميل مسبق أو تجميع.",
      "قراءة خطة تنفيذ استعلام وتحديد مسح كامل يعالجه فهرس مناسب.",
      "ضبط تجميع اتصالات قاعدة بموازنة تزامن وحدود قاعدة ومهلات.",
      "تقليل حمولة API بتصفح واختيار حقول وضغط وكاش عام آمن.",
    ],
    objectivesEn: [
      "Measure API server time and decompose it: app, database, network, pool waiting.",
      "Diagnose N+1 by query count growing with rows and fix with eager loading or batching.",
      "Read a query execution plan and identify a full scan an appropriate index treats.",
      "Tune database connection pooling balancing concurrency, database limits, and timeouts.",
      "Reduce API payload with pagination, field selection, compression, and safe public cache.",
    ],
    explanationAr: [
      "زمن استجابة API سلسلة: شبكة وصول، انتظار عامل تطبيق حر، منطق تطبيق، استعلامات قاعدة وانتظار اتصال من تجميع، تسلسل رد ونقله. قياس من متصفح وحده يرى مجموعًا؛ سجلات خادم وتتبع موزع وتوقيت قاعدة يفككونه. أعراض مرشدة: TTFB بطيء ثابت غالبًا عمل خادم أو قاعدة، وبطء ينمو مع حجم بيانات غالبًا استعلام أو N+1، وبطء تحت حمل فقط غالبًا تجميع اتصالات أو حدود موارد، وبطء جغرافي غالبًا بعد وكاش حافة. شخّص بمرحلة قبل إصلاح طبقة خاطئة.",
      "N+1 نمط قاتل صامت: استعلام يجلب قائمة طلبات، ثم لكل طلب استعلام عميله، فعشرون طلبًا واحد وعشرون استعلامًا ومئتا طلب مئتان وواحد، وكل رحلة قاعدة زمن شبكة ومعالجة. علاجه تحميل مسبق بعلاقات مجمعة (Eager Loading) أو استعلام ربط واحد أو تجميع مفاتيح في استعلام IN واحد، وقياسه بعدد استعلامات لكل طلب API في سجلات تطوير واختبار يمنع عودته. وفهرس غائب على عمود بحث أو ربط يجعل قاعدة تمسح جدولًا كاملًا لكل استعلام؛ خطة تنفيذ EXPLAIN تري مسحًا متسلسلًا مقابل مسح فهرس، وفهرس مناسب على أعمدة تصفية وترتيب وربط شائعة يحول مسحًا ضخمًا لوصول مباشر، بكلفة كتابة ومساحة توازن.",
      "تجميع اتصالات (Connection Pooling) يعيد استعمال اتصالات قاعدة مفتوحة بدل فتح اتصال جديد مكلف لكل طلب، لكن تجميعًا صغيرًا يخنق تزامنًا فينتظر طلبات اتصالًا حرًا، وكبيرًا مفرطًا يخنق قاعدة نفسها بعمليات متنافسة. ضبطه بقياس تزامن حقيقي وحدود قاعدة ومهلات انتظار واضحة تفشل سريعًا بدل تعليق صامت. وحمولة API: تصفح قوائم بدل آلاف صفوف، واختيار حقول معروضة فقط، وضغط JSON، وكاش عام لقوائم بطيئة التغير؛ بايتات لا تعرض لا تنقل ولا تحلل.",
    ],
    explanationEn: [
      "API response time is a chain: network arrival, waiting for a free app worker, app logic, database queries and pool connection waiting, response serialization and transfer. Browser-only measurement sees a sum; server logs, distributed tracing, and database timing decompose it. Guiding symptoms: constantly slow TTFB is usually server or database work, slowness growing with data size is usually a query or N+1, slowness only under load is usually connection pooling or resource limits, and geographic slowness is usually distance and edge cache. Diagnose by phase before fixing the wrong layer.",
      "N+1 is a silent killer pattern: one query fetching an order list, then per order a query for its customer, so twenty orders mean twenty-one queries and two hundred mean two hundred and one, each database trip costing network and processing time. Its cure is eager loading with batched relations, one join query, or batching keys into one IN query, measured by queries per API request in development logs and a test preventing its return. A missing index on a search or join column makes the database scan a whole table per query; an EXPLAIN execution plan shows sequential scan versus index scan, and an appropriate index on common filter, sort, and join columns turns a huge scan into direct access, at write and space cost to balance.",
      "Connection pooling reuses open database connections instead of opening an expensive new one per request, but a small pool chokes concurrency as requests wait for a free connection, and an excessive one chokes the database itself with competing operations. Tune it by real concurrency measurement, database limits, and clear wait timeouts failing fast instead of silent hanging. API payload: paginate lists instead of thousands of rows, select only displayed fields, compress JSON, and publicly cache slow-changing lists; bytes never displayed are never transferred or parsed.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — رؤية N+1 وإصلاحه خطوة بخطوة",
          en: "Start here: an easy example first — seeing N+1 and fixing it, step by step",
        },
        paragraphs: {
          ar: [
            "(1) نقطة API تعرض طلبات مع اسم عميل كل طلب. (2) كود ساذج يجلب الطلبات باستعلام، ثم داخل حلقة يجلب عميل كل طلب باستعلام منفصل. (3) سجل استعلامات تطوير يري العدد ينمو مع عدد الطلبات: هذا N+1 بعينه. (4) إصلاح بتحميل مسبق علاقة العميل مجمعة أو ربط واحد، فيثبت عدد الاستعلامات مهما كبرت القائمة. (5) قِس زمن API وعدد استعلاماته قبل وبعد بنفس بيانات وسياق. النتيجة المتوقعة وصفًا: استعلامات قليلة ثابتة وزمن استجابة لا ينفجر مع حجم قائمة.",
            "مثال حسابي موسوم كمثال: مئة طلب وكل استعلام عميل رحلة 2 مللي ثانية تقريبًا يعني نحو 200 مللي ثانية رحلات وحدها في هذا المثال، قبل منطق ونقل؛ تجميعها استعلامًا واحدًا يلغي معظم الرحلات.",
          ],
          en: [
            "(1) An API endpoint shows orders with each order's customer name. (2) Naive code fetches orders in one query, then inside a loop fetches each order's customer in a separate query. (3) A development query log shows count growing with order count: that is N+1 itself. (4) Fix with batched eager loading of the customer relation or one join, so query count stays fixed however large the list. (5) Measure API time and query count before and after with same data and context. Expected result, described: few fixed queries and response time not exploding with list size.",
            "An arithmetic example, labeled as such: one hundred orders with each customer query a roughly 2ms trip means about 200ms of trips alone in this example, before logic and transfer; batching into one query removes most trips.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- قبل: استعلام طلبات ثم استعلام عميل لكل طلب (N+1)\n-- SELECT * FROM orders LIMIT 100;\n-- ثم مئة مرة: SELECT * FROM customers WHERE id = ?;\n\n-- بعد: ربط واحد يجلب الطلب واسم عميليه معًا\nSELECT o.id, o.total, c.name AS customer_name\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nORDER BY o.created_at DESC\nLIMIT 100;",
          explanation: {
            ar: "ربط واحد أو تحميل مسبق مجمع يثبت عدد الاستعلامات بدل نموها مع كل صف في القائمة.",
            en: "One join or batched eager loading fixes query count instead of growing with every list row.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: استعلام واحد لقائمة وعميلها، وزمن لا ينفجر مع عدد الصفوف.",
        },
      },
      {
        title: {
          ar: "فهرس وخطة تنفيذ وتجميع اتصالات وحمولة",
          en: "Index, execution plan, connection pooling, and payload",
        },
        paragraphs: {
          ar: [
            "استعلام بحث بعمود بلا فهرس على جدول كبير يمسح كل صف؛ EXPLAIN يري مسحًا متسلسلًا وكلفة مقدرة، وفهرس على عمود تصفية وترتيب شائعين يحوله لمسح فهرس وصول مباشر. فهارس ليست مجانية: كل فهرس يبطئ كتابة ويأكل مساحة، ففهرس لأعمدة استعلامات حقيقية متكررة لا كل عمود. وقِس خطة وزمنًا قبل وبعد ببيانات حجم واقعي؛ جدول صغير تجريبي يخفي مسحًا يقتل إنتاجًا.",
            "تجميع اتصالات يضبط بقياس: طلبات تنتظر اتصالًا حرًا تحت حمل تعني تجميعًا صغيرًا أو استعلامات بطيئة تحجز اتصالات طويلًا؛ إصلاح الاستعلام البطيء يحرر التجميع قبل تكبيره. وحمولة قائمة تصفح بحد معقول واختيار حقول معروضة وضغط JSON وكاش عام لقائمة بطيئة التغير؛ كل بايت لا يعرض كلفة شبكة وتحليل بلا قيمة.",
          ],
          en: [
            "A search query on an unindexed column over a large table scans every row; EXPLAIN shows a sequential scan and estimated cost, and an index on common filter and sort columns turns it into direct index access. Indexes are not free: each slows writes and eats space, so index columns of real repeated queries, not every column. Measure plan and time before and after with realistic data volume; a small trial table hides a scan that kills production.",
            "Connection pooling is tuned by measurement: requests waiting for a free connection under load mean a small pool or slow queries holding connections long; fixing the slow query frees the pool before enlarging it. List payload paginates at a reasonable limit, selects displayed fields, compresses JSON, and publicly caches slow-changing lists; every undisplayed byte is network and parse cost without value.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: عرض بطء API وسببه المرجح وإصلاحه",
            en: "Decision table: API slowness symptom, likely cause, and fix",
          },
          headers: {
            ar: ["العرض", "السبب المرجح", "الإصلاح"],
            en: ["Symptom", "Likely cause", "Fix"],
          },
          rows: [
            {
              cellsAr: [
                "بطء ينمو مع عدد صفوف قائمة",
                "N+1 استعلام لكل صف",
                "تحميل مسبق مجمع أو ربط واحد",
              ],
              cellsEn: [
                "Slowness growing with list rows",
                "N+1 query per row",
                "Batched eager loading or one join",
              ],
            },
            {
              cellsAr: [
                "بحث بطيء على جدول كبير",
                "فهرس غائب ومسح كامل",
                "EXPLAIN ثم فهرس أعمدة تصفية وترتيب",
              ],
              cellsEn: [
                "Slow search on large table",
                "Missing index, full scan",
                "EXPLAIN, then index filter/sort columns",
              ],
            },
            {
              cellsAr: [
                "بطء تحت حمل فقط",
                "تجميع اتصالات أو حدود موارد",
                "قياس انتظار تجميع وإصلاح استعلامات حاجزة",
              ],
              cellsEn: [
                "Slowness only under load",
                "Connection pooling or resource limits",
                "Measure pool waiting, fix holding queries",
              ],
            },
            {
              cellsAr: [
                "رد JSON ضخم لقائمة",
                "بلا تصفح وحقول زائدة",
                "تصفح واختيار حقول وضغط وكاش عام",
              ],
              cellsEn: [
                "Huge JSON list response",
                "No pagination, excess fields",
                "Pagination, field selection, compression, public cache",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكبير تجميع اتصالات قبل إصلاح استعلام بطيء",
          en: "Mistake: enlarging the pool before fixing a slow query",
        },
        body: {
          ar: "اتصالات أكثر لاستعلامات بطيئة تخنق قاعدة أكثر؛ حرر الاتصالات بتسريع عملها أولًا.",
          en: "More connections for slow queries choke the database more; free connections by speeding their work first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرس كل عمود",
          en: "Mistake: indexing every column",
        },
        body: {
          ar: "فهارس زائدة تبطئ كتابة وتأكل مساحة بلا قراءة تستفيد؛ فهرس لاستعلامات حقيقية متكررة.",
          en: "Excess indexes slow writes and eat space with no reading benefit; index real repeated queries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس API ببيانات تجريبية صغيرة",
          en: "Mistake: measuring API on tiny trial data",
        },
        body: {
          ar: "مسح وN+1 يختبئان في جدول صغير وينفجران إنتاجيًا؛ قِس بحجم واقعي.",
          en: "Scans and N+1 hide in a small table and explode in production; measure at realistic volume.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص N+1 من سجل استعلامات",
          en: "Exercise: diagnose N+1 from a query log",
        },
        prompt: {
          ar: "سجل تمرين: طلب API واحد نفذ 61 استعلامًا لقائمة 60 منتجًا مع فئة كل منتج. شخّص واكتب إصلاحين وقياس تحقق بعدد استعلامات وزمن.",
          en: "Exercise log: one API request ran 61 queries for a 60-product list with each product's category. Diagnose, write two fixes, and a verification measurement by query count and time.",
        },
        requirements: {
          ar: [
            "تسمية النمط وعلاقة العدد بالصفوف.",
            "تحقق بعدد استعلامات ثابت بعد إصلاح.",
          ],
          en: [
            "Name the pattern and count-to-rows relation.",
            "Verify fixed query count after the fix.",
          ],
        },
        hint: {
          ar: "واحد زائد ستين هو توقيع N+1؛ تحميل مسبق فئات أو ربط.",
          en: "One plus sixty is N+1's signature; eager-load categories or join.",
        },
        solution: {
          language: "sql",
          code: "-- إصلاح بربط واحد بدل استعلام فئة لكل منتج\nSELECT p.id, p.name, c.name AS category_name\nFROM products p\nJOIN categories c ON c.id = p.category_id\nLIMIT 60;\n-- تحقق: عدد استعلامات الطلب يثبت قليلًا مهما كبرت القائمة",
          explanation: {
            ar: "تشخيص بتوقيع العدد وإصلاح يثبت الاستعلامات وتحقق بعدد وزمن بنفس بيانات.",
            en: "Diagnosis by count signature, a fix fixing query count, and verification by count and time on same data.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة فهرس وحمولة لقائمة بحث",
          en: "Exercise: index and payload plan for a search list",
        },
        prompt: {
          ar: "بحث منتجات بفئة وسعر وترتيب أحدث، ورد يعيد كل الحقول وآلاف الصفوف. اكتب خطة فهرس وتصفح وحقول وضغط وكاش عام آمن.",
          en: "Product search by category and price sorted newest, response returning all fields and thousands of rows. Write an index, pagination, fields, compression, and safe public cache plan.",
        },
        requirements: {
          ar: [
            "فهرس مركب يطابق تصفية وترتيب الاستعلام.",
            "تصفح وحقول معروضة فقط وكاش عام مبرر.",
          ],
          en: [
            "Composite index matching query filter and sort.",
            "Pagination, displayed fields only, justified public cache.",
          ],
        },
        hint: {
          ar: "فئة ثم سعر ثم تاريخ إنشاء حسب استعلام فعلي وEXPLAIN يتحقق.",
          en: "Category, then price, then creation date per actual query, verified by EXPLAIN.",
        },
        solution: {
          language: "sql",
          code: "CREATE INDEX idx_products_cat_price_created\n  ON products (category_id, price, created_at DESC);\n-- API: LIMIT 24 مع مؤشر تصفح، حقول معروضة فقط،\n-- ضغط JSON، وكاش عام قصير لقائمة بطيئة التغير",
          explanation: {
            ar: "فهرس يطابق استعلامًا حقيقيًا وحمولة مصفحة مختصرة مضغوطة؛ EXPLAIN وزمن قبل وبعد يتحققان.",
            en: "An index matching a real query and a paginated, trimmed, compressed payload; EXPLAIN and before/after time verify.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فكّك زمن API: شبكة وانتظار ومنطق وقاعدة وتجميع ونقل.",
      "N+1 استعلام لكل صف؛ تحميل مسبق مجمع أو ربط يثبت العدد.",
      "EXPLAIN يري مسحًا كاملًا يعالجه فهرس استعلامات حقيقية لا كل عمود.",
      "تجميع اتصالات يوازن تزامنًا وحدود قاعدة، واستعلام بطيء يصلح قبل تكبيره.",
      "تصفح وحقول معروضة وضغط وكاش عام آمن يقلل حمولة لا تعرض.",
    ],
    takeawaysEn: [
      "Decompose API time: network, waiting, logic, database, pooling, transfer.",
      "N+1 is a query per row; batched eager loading or a join fixes the count.",
      "EXPLAIN shows a full scan treated by indexing real queries, not every column.",
      "Connection pooling balances concurrency and database limits; slow queries are fixed before enlarging it.",
      "Pagination, displayed fields, compression, and safe public cache reduce undisplayed payload.",
    ],
    glossary: [
      {
        term: "N+1",
        definition: {
          ar: "استعلام قائمة ثم استعلام لكل صف فيها.",
          en: "One list query then a query per row in it.",
        },
      },
      {
        term: "التحميل المسبق (Eager loading)",
        definition: {
          ar: "جلب علاقات مجمعة مقدمًا بدل استعلام لكل صف.",
          en: "Fetching relations batched upfront instead of a query per row.",
        },
      },
      {
        term: "الفهرس (Index)",
        definition: {
          ar: "بنية وصول مباشر لصفوف بأعمدة تصفية وترتيب.",
          en: "Direct-access structure to rows by filter and sort columns.",
        },
      },
      {
        term: "تجميع الاتصالات (Connection pooling)",
        definition: {
          ar: "إعادة استعمال اتصالات قاعدة مفتوحة لطلبات متزامنة.",
          en: "Reusing open database connections for concurrent requests.",
        },
      },
      {
        term: "EXPLAIN",
        definition: {
          ar: "أمر يعرض خطة تنفيذ استعلام وكلفتها المقدرة.",
          en: "Command showing a query execution plan and estimated cost.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "SELECT o.id, o.total, c.name AS customer_name\nFROM orders o JOIN customers c ON c.id = o.customer_id\nORDER BY o.created_at DESC LIMIT 100;",
    quiz: [
      {
        questionAr: "طلب API لقائمة 80 عنصرًا نفذ 81 استعلامًا. التشخيص؟",
        questionEn:
          "An API request for an 80-item list ran 81 queries. Diagnosis?",
        optionsAr: [
          "N+1: استعلام قائمة واستعلام لكل عنصر",
          "كاش ممتاز",
          "فهرس زائد",
          "ضغط مفرط",
        ],
        optionsEn: [
          "N+1: one list query and a query per item",
          "Excellent cache",
          "Excess index",
          "Excessive compression",
        ],
        answer: 0,
        explanationAr: "توقيع العدد واحد زائد صفوف هو N+1 الكلاسيكي.",
        explanationEn: "The one-plus-rows count signature is classic N+1.",
      },
      {
        questionAr:
          "بحث بطيء وEXPLAIN يري مسحًا متسلسلًا على جدول كبير بعمود تصفية. إصلاح مرجح؟",
        questionEn:
          "Slow search and EXPLAIN shows sequential scan on a large table by filter column. Likely fix?",
        optionsAr: [
          "حذف الجدول",
          "فهرس على أعمدة تصفية وترتيب الاستعلام الحقيقي",
          "تكبير تجميع اتصالات فقط",
          "ضغط JSON أكثر",
        ],
        optionsEn: [
          "Delete the table",
          "Index on the real query's filter and sort columns",
          "Only enlarge connection pool",
          "Compress JSON more",
        ],
        answer: 1,
        explanationAr: "مسح كامل لبحث متكرر يعالجه وصول فهرس مباشر.",
        explanationEn:
          "A full scan for repeated search is treated by direct index access.",
      },
      {
        questionAr:
          "بطء API تحت حمل فقط وطلبات تنتظر اتصال قاعدة حرًا. أول تحقيق؟",
        questionEn:
          "API slowness only under load with requests waiting for a free database connection. First investigation?",
        optionsAr: [
          "لون زر الواجهة",
          "خط الويب",
          "تجميع اتصالات واستعلامات بطيئة تحجز اتصالات طويلًا",
          "صورة بطل",
        ],
        optionsEn: [
          "Interface button color",
          "Web font",
          "Connection pooling and slow queries holding connections long",
          "Hero image",
        ],
        answer: 2,
        explanationAr:
          "انتظار تجميع عرض تزامن؛ إصلاح حاجز الاتصال قبل تكبير التجميع.",
        explanationEn:
          "Pool waiting is a concurrency symptom; fix connection holders before enlarging the pool.",
      },
      {
        questionAr:
          "رد قائمة آلاف صفوف وكل حقولها لعرض عشرين بطاقة. إصلاح حمولة؟",
        questionEn:
          "A list response of thousands of rows and all fields to show twenty cards. Payload fix?",
        optionsAr: [
          "إرسال أكثر احتياطًا",
          "حذف التصفح",
          "تكبير JSON",
          "تصفح وحقول معروضة فقط وضغط وكاش عام آمن إن بطيئة التغير",
        ],
        optionsEn: [
          "Send more just in case",
          "Delete pagination",
          "Enlarge JSON",
          "Pagination, displayed fields only, compression, and safe public cache if slow-changing",
        ],
        answer: 3,
        explanationAr: "بايتات لا تعرض كلفة شبكة وتحليل بلا قيمة للمستخدم.",
        explanationEn:
          "Undisplayed bytes are network and parse cost without user value.",
      },
    ],
  },
  {
    slug: "load-testing-k6",
    titleAr:
      "اختبار الحمل بـk6 (Load Testing with k6): مستخدمون افتراضيون وعتبات وقراءة نتائج",
    titleEn:
      "Load testing with k6: virtual users, thresholds, and reading results",
    summaryAr:
      "أداء تحت مستخدم واحد لا يضمن أداء تحت ذروة حمل؛ k6 أداة اختبار حمل بسكربتات JavaScript تحاكي مستخدمين افتراضيين متزامنين بمراحل تصاعد، وتقيس زمن استجابة بنسب مئوية وأخطاء وإنتاجية، بعتبات نجاح وفشل آلية. نتعلم كتابة سيناريو واقعي، وقراءة p95 وp99 ومعدل خطأ، وتصريح وأمان اختبار حمل لا يتحول لهجوم.",
    summaryEn:
      "Performance under one user does not guarantee performance under peak load; k6 is a load-testing tool with JavaScript scripts simulating concurrent virtual users in ramp stages, measuring response time percentiles, errors, and throughput, with automated pass/fail thresholds. We learn writing a realistic scenario, reading p95 and p99 and error rate, and authorization and safety so load testing never becomes an attack.",
    duration: "105 دقائق",
    source: "https://grafana.com/docs/k6/latest/",
    prerequisitesAr: [
      "درس أداء API وقاعدة بيانات ونسب مئوية.",
      "JavaScript أساسي وHTTP طلبات وردود.",
    ],
    prerequisitesEn: [
      "API/database performance and percentiles lessons.",
      "Basic JavaScript and HTTP requests/responses.",
    ],
    objectivesAr: [
      "كتابة سكربت k6 بسيناريو واقعي ومستخدمين افتراضيين ومراحل تصاعد.",
      "تعريف عتبات نجاح: p95 زمن استجابة ومعدل خطأ وإنتاجية مستهدفة.",
      "قراءة نتائج k6: نسب مئوية وطلبات بالثانية وأخطاء ونقطة انكسار.",
      "تمييز اختبار حمل وذروة وإجهاد ونقع وهدف كل منها.",
      "تصريح وأمان وبيئة اختبار حمل لا تؤذي إنتاجًا أو غيرك.",
    ],
    objectivesEn: [
      "Write a k6 script with a realistic scenario, virtual users, and ramp stages.",
      "Define success thresholds: p95 response time, error rate, and target throughput.",
      "Read k6 results: percentiles, requests per second, errors, and breaking point.",
      "Distinguish load, spike, stress, and soak tests and each one's goal.",
      "Authorization, safety, and a load-test environment harming neither production nor others.",
    ],
    explanationAr: [
      "مستخدم افتراضي (VU) في k6 خيط سيناريو يكرر رحلة مستخدم: فتح صفحة منتج، بحث، إضافة سلة، دفع تجريبي، مع توقفات تفكير واقعية بين خطوات. مراحل تصاعد ترفع مستخدمين تدريجيًا لهدف ذروة متوقع ثم تثبت ثم تنزل، فيرى النظام نموًا لا صدمة مصطنعة وحدها. سيناريو واقعي بمزيج صفحات وبيانات متنوعة وكاش واقعي؛ ضرب رابط واحد بلا توقف يقيس شيئًا واحدًا ضيقًا قد لا يشبه جمهورك. اختبر بيئة تشبه إنتاجًا حجمًا وبيانات، أو إنتاجًا بتصريح صريح ونافذة آمنة ومراقبة وإيقاف فوري.",
      "عتبات (Thresholds) تحكم آليًا: p95 زمن استجابة تحت حد، ومعدل خطأ تحت نسبة، وفحوص محتوى ناجحة؛ تجاوزها يفشل اختبارًا ويصلح بوابة نشر. اقرأ نسبًا مئوية لا متوسطًا: p95 يعني 95% طلبات أسرع منه وذيل أبطأ ظاهر، وp99 يكشف أسوأ تجربة متكررة. إنتاجية طلبات بالثانية مع زمن وخطأ معًا: إنتاجية عالية بأخطاء كثيرة فشل لا نجاح. نقطة انكسار حيث ينهار زمن أو خطأ مع تصاعد حمل هي سعة نظامك الحقيقية وهدف تخطيط توسع.",
      "أنواع اختبار بأهداف مختلفة: حمل (Load) ذروة متوقعة للتحقق من عتبات، وذروة مفاجئة (Spike) قفزة سريعة لمرونة توسع، وإجهاد (Stress) فوق متوقع لاكتشاف انكسار وتدهور رشيق، ونقع (Soak) حمل معتدل طويل لتسرب ذاكرة واتصالات وتدهور زمني. لا تبدأ بإجهاد إنتاج؛ ابدأ حملًا واقعيًا في بيئة آمنة، وراقب خادمًا وقاعدة وتجميع اتصالات أثناءه، فالنتيجة بلا مراقبة موارد رقم بلا سبب.",
    ],
    explanationEn: [
      "A virtual user (VU) in k6 is a scenario thread repeating a user journey: open product page, search, add to cart, trial checkout, with realistic think-time pauses between steps. Ramp stages raise users gradually to an expected peak target, hold, then descend, so the system sees growth, not only artificial shock. A realistic scenario mixes pages, varied data, and realistic cache; hammering one URL without pause measures one narrow thing possibly unlike your audience. Test an environment resembling production in size and data, or production with explicit authorization, a safe window, monitoring, and immediate stop.",
      "Thresholds judge automatically: p95 response time under a limit, error rate under a ratio, content checks passing; exceeding them fails the test and suits a release gate. Read percentiles, not averages: p95 means 95% of requests faster than it with a visible slower tail, and p99 reveals the worst recurring experience. Throughput in requests per second is read with time and errors together: high throughput with many errors is failure, not success. The breaking point where time or errors collapse as load ramps is your system's real capacity and expansion-planning target.",
      "Test types with different goals: load at expected peak verifying thresholds, spike as a sudden jump for scaling elasticity, stress beyond expected to discover breaking and graceful degradation, and soak as long moderate load for memory and connection leaks and time degradation. Do not start by stressing production; start with realistic load in a safe environment, monitoring server, database, and connection pooling during it, because a result without resource monitoring is a number without a cause.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سكربت k6 صغير بعتبات خطوة بخطوة",
          en: "Start here: an easy example first — a small k6 script with thresholds, step by step",
        },
        paragraphs: {
          ar: [
            "(1) ثبّت k6 واكتب سكربتًا يطلب صفحة منتج في بيئة اختبار تملكها. (2) مراحل تصاعد: مستخدمون يرتفعون تدريجيًا لهدف صغير ثم يثبتون ثم ينزلون. (3) فحوص محتوى تتأكد ردًا ناجحًا ونصًا متوقعًا. (4) عتبات: p95 تحت حد تختاره من هدفك ومعدل خطأ تحت نسبة صغيرة. (5) شغّل وراقب ملخصًا: نسب مئوية وطلبات بالثانية وفحوص وعتبات ناجحة أو فاشلة. النتيجة المتوقعة وصفًا: تقرير حكم آلي بعتباتك على بيئتك أنت؛ أرقامه لا تعمم على إنتاج مختلف الحجم والبيانات.",
            "ابدأ صغيرًا جدًا أول تشغيل للتحقق من سكربت وتصريح ومراقبة، ثم اصعد بمراحل؛ قفزة حمل أولى على بيئة غير مستعدة درس مؤلم لا قياس.",
          ],
          en: [
            "(1) Install k6 and write a script requesting a product page in a test environment you own. (2) Ramp stages: users rise gradually to a small target, hold, then descend. (3) Content checks verify a successful response and expected text. (4) Thresholds: p95 under a limit you choose from your goal and error rate under a small ratio. (5) Run and watch the summary: percentiles, requests per second, checks, and passing or failing thresholds. Expected result, described: an automated verdict report by your thresholds on your environment; its numbers do not generalize to differently sized production data.",
            "Start very small on the first run to verify script, authorization, and monitoring, then ramp in stages; a first load jump on an unprepared environment is a painful lesson, not a measurement.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'import http from "k6/http";\nimport { check, sleep } from "k6";\n\nexport const options = {\n  stages: [\n    { duration: "30s", target: 20 },  // تصاعد تدريجي\n    { duration: "1m", target: 20 },   // ثبات ذروة اختبار صغيرة\n    { duration: "30s", target: 0 },   // نزول\n  ],\n  thresholds: {\n    http_req_duration: ["p(95)<800"],\n    http_req_failed: ["rate<0.01"],\n  },\n};\n\nexport default function () {\n  const res = http.get("https://staging.your-own-site.example/product");\n  check(res, { "status 200": (r) => r.status === 200 });\n  sleep(1); // توقف تفكير واقعي بين خطوات\n}',
          explanation: {
            ar: "مراحل تصاعد وعتبات p95 وخطأ وفحص محتوى وتوقف تفكير؛ بيئة اختبار تملكها فقط وبتصريح.",
            en: "Ramp stages, p95 and error thresholds, content check, and think time; only a test environment you own, with authorization.",
          },
          expectedOutput:
            "النتيجة المتوقعة وصفًا: ملخص k6 بنسب مئوية وطلبات بالثانية وحكم عتبات ناجح أو فاشل.",
        },
      },
      {
        title: {
          ar: "قراءة نتائج ونقطة انكسار ومراقبة موارد أثناء حمل",
          en: "Reading results, breaking point, and resource monitoring during load",
        },
        paragraphs: {
          ar: [
            "اقرأ بترتيب: عتبات ناجحة أم فاشلة، p95 وp99 لا متوسط وحده، معدل خطأ وأنواعه، إنتاجية محققة مقابل هدف، وفحوص محتوى. ثم اربط بمراقبة موارد أثناء الاختبار: معالج وذاكرة تطبيق، استعلامات قاعدة بطيئة وتجميع اتصالات منتظر، وكاش حافة إصابة. زمن ينفجر مع معالج مشبع غير زمن ينفجر مع انتظار تجميع؛ علاج كل منهما مختلف تمامًا.",
            "نقطة انكسار تكتشف بتصاعد إجهاد في بيئة آمنة حتى يتدهور زمن أو خطأ بحدة؛ سعة آمنة دونها بهامش، وتدهور رشيق عند تجاوزها — صفوف انتظار وردود سريعة واضحة — أفضل من انهيار كامل. وثّق سيناريو وبيانات وبيئة ونتائج؛ اختبار حمل بلا توثيق لا يقارن بعد توسع.",
          ],
          en: [
            "Read in order: thresholds passing or failing, p95 and p99 not average alone, error rate and types, achieved throughput versus target, and content checks. Then tie to resource monitoring during the test: app CPU and memory, slow database queries and waiting connection pool, edge cache hit. Time exploding with saturated CPU differs from time exploding with pool waiting; each cure is completely different.",
            "The breaking point is discovered by stress ramping in a safe environment until time or errors degrade sharply; safe capacity sits below it with margin, and graceful degradation beyond it — queues and clear fast responses — beats total collapse. Document scenario, data, environment, and results; an undocumented load test cannot be compared after scaling.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: نوع اختبار حمل وهدفه وخطره",
            en: "Decision table: load test type, its goal, and risk",
          },
          headers: {
            ar: ["النوع", "الهدف", "الحذر"],
            en: ["Type", "Goal", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "حمل Load",
                "ذروة متوقعة وعتبات ناجحة",
                "بيئة تشبه إنتاجًا أو تصريح ونافذة آمنة",
              ],
              cellsEn: [
                "Load",
                "Expected peak, thresholds passing",
                "Production-like environment or authorization and safe window",
              ],
            },
            {
              cellsAr: [
                "ذروة Spike",
                "قفزة مفاجئة ومرونة توسع",
                "مراقبة وإيقاف فوري عند خطر",
              ],
              cellsEn: [
                "Spike",
                "Sudden jump, scaling elasticity",
                "Monitoring and immediate stop on danger",
              ],
            },
            {
              cellsAr: [
                "إجهاد Stress",
                "اكتشاف انكسار وتدهور رشيق",
                "بيئة آمنة لا إنتاج بلا تصريح صريح",
              ],
              cellsEn: [
                "Stress",
                "Discover breaking and graceful degradation",
                "Safe environment, not production without explicit authorization",
              ],
            },
            {
              cellsAr: [
                "نقع Soak",
                "تسرب ذاكرة واتصالات عبر زمن طويل",
                "مراقبة اتجاه موارد لا لحظة واحدة",
              ],
              cellsEn: [
                "Soak",
                "Memory and connection leaks over long time",
                "Monitor resource trend, not one moment",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبار حمل بلا تصريح على إنتاج أو غيرك",
          en: "Mistake: load testing production or others without authorization",
        },
        body: {
          ar: "حمل غير مصرح قد يؤذي خدمة ويشبه هجومًا؛ بيئة تملكها أو تصريح صريح ونافذة آمنة ومراقبة.",
          en: "Unauthorized load can harm a service and resembles an attack; an environment you own or explicit authorization, safe window, and monitoring.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط زمن بلا نسب مئوية وخطأ",
          en: "Mistake: average time without percentiles and errors",
        },
        body: {
          ar: "متوسط يخفي ذيلًا بطيئًا وأخطاء؛ p95 وp99 ومعدل خطأ مع إنتاجية حكم كامل.",
          en: "Average hides a slow tail and errors; p95, p99, and error rate with throughput are the full verdict.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سيناريو رابط واحد بلا توقف تفكير",
          en: "Mistake: one-URL scenario without think time",
        },
        body: {
          ar: "لا يشبه جمهورًا حقيقيًا؛ رحلة بمزيج صفحات وبيانات وتوقفات واقعية.",
          en: "It does not resemble a real audience; a journey with page mix, data, and realistic pauses.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سيناريو رحلة متجر بعتبات",
          en: "Exercise: store journey scenario with thresholds",
        },
        prompt: {
          ar: "اكتب سكربت k6 لرحلة: قائمة منتجات ثم منتج ثم بحث، بمراحل تصاعد صغيرة وعتبات p95 وخطأ وفحوص وتوقفات تفكير، على بيئة اختبار تملكها.",
          en: "Write a k6 script for a journey: product list, then product, then search, with small ramp stages, p95 and error thresholds, checks, and think times, on a test environment you own.",
        },
        requirements: {
          ar: [
            "ثلاث خطوات رحلة بفحص لكل خطوة.",
            "عتبات p95 وخطأ معلنة في خيارات.",
          ],
          en: [
            "Three journey steps with a check per step.",
            "Declared p95 and error thresholds in options.",
          ],
        },
        hint: {
          ar: "مجموعات أو خطوات متتابعة في دالة واحدة وتوقف ثانية بينها.",
          en: "Sequential steps in one function with a second pause between them.",
        },
        solution: {
          language: "javascript",
          code: 'import http from "k6/http";\nimport { check, sleep } from "k6";\nexport const options = {\n  stages: [{ duration: "30s", target: 10 },\n           { duration: "1m", target: 10 },\n           { duration: "30s", target: 0 }],\n  thresholds: { http_req_duration: ["p(95)<900"],\n                http_req_failed: ["rate<0.01"] },\n};\nconst BASE = "https://staging.your-own-site.example";\nexport default function () {\n  check(http.get(`${BASE}/products`), { list: (r) => r.status === 200 });\n  sleep(1);\n  check(http.get(`${BASE}/product/1`), { product: (r) => r.status === 200 });\n  sleep(1);\n  check(http.get(`${BASE}/search?q=book`), { search: (r) => r.status === 200 });\n  sleep(1);\n}',
          explanation: {
            ar: "رحلة واقعية صغيرة بعتبات وفحوص وتوقفات، قابلة للتصاعد بعد تحقق أول تشغيل آمن.",
            en: "A small realistic journey with thresholds, checks, and pauses, rampable after verifying a safe first run.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قراءة نتيجة معطاة وحكم",
          en: "Exercise: read a given result and judge",
        },
        prompt: {
          ar: "نتيجة تمرين معطاة: p50 ‏220 مللي ثانية، p95 ‏1400، p99 ‏3200، خطأ 4%، إنتاجية هدفها تحقق. احكم بعتبتي p95 تحت 800 وخطأ تحت 1% وفسّر لماذا المتوسط أو p50 وحده مضلل.",
          en: "Given exercise result: p50 220ms, p95 1400, p99 3200, errors 4%, throughput target met. Judge against p95 under 800 and error under 1% thresholds and explain why average or p50 alone misleads.",
        },
        requirements: {
          ar: ["حكم فشل صريح بعتبتين.", "تفسير ذيل بطيء وأخطاء رغم p50 جيد."],
          en: [
            "Explicit fail verdict by both thresholds.",
            "Explain slow tail and errors despite good p50.",
          ],
        },
        hint: {
          ar: "نصف طلبات سريع لا ينقذ ربعًا بطيئًا وأخطاء فوق عتبة.",
          en: "Half of requests fast does not rescue a slow quarter and above-threshold errors.",
        },
        solution: {
          language: "text",
          code: "Verdict: FAIL both thresholds (p95 1400 > 800, errors 4% > 1%).\np50 220ms only says the median request is fine; p95/p99 show\nthe slowest tail users actually suffer, and 4% errors mean\nroughly 1 in 25 requests failed. Throughput met does not\nrescue time and error failure. Next: correlate resource\nmonitoring (CPU, DB pool, slow queries) at peak stage.",
          explanation: {
            ar: "حكم بعتبات ونسب ذيل وخطأ لا بوسيط مريح؛ خطوة تالية ربط بمراقبة موارد ذروة.",
            en: "Judgment by thresholds, tail percentiles, and errors, not a comforting median; next step correlates peak resource monitoring.",
          },
        },
      },
    ],
    takeawaysAr: [
      "k6 سيناريو رحلة بمستخدمين افتراضيين ومراحل تصاعد وتوقفات تفكير.",
      "عتبات p95 وخطأ تحكم آليًا وتصلح بوابة نشر.",
      "اقرأ نسب ذيل وخطأ وإنتاجية معًا لا متوسطًا وحده.",
      "حمل وذروة وإجهاد ونقع أهداف مختلفة لا اختبار واحد لكل شيء.",
      "تصريح وبيئة آمنة ومراقبة وإيقاف فوري شروط اختبار حمل مسؤول.",
    ],
    takeawaysEn: [
      "k6 is a journey scenario with virtual users, ramp stages, and think times.",
      "p95 and error thresholds judge automatically and suit a release gate.",
      "Read tail percentiles, errors, and throughput together, not average alone.",
      "Load, spike, stress, and soak are different goals, not one test for everything.",
      "Authorization, safe environment, monitoring, and immediate stop are responsible load-test conditions.",
    ],
    glossary: [
      {
        term: "المستخدم الافتراضي (VU)",
        definition: {
          ar: "خيط سيناريو يحاكي رحلة مستخدم متكررة في k6.",
          en: "Scenario thread simulating a repeated user journey in k6.",
        },
      },
      {
        term: "العتبة (Threshold)",
        definition: {
          ar: "حد نجاح آلي كp95 زمن أو معدل خطأ.",
          en: "Automated success limit like p95 time or error rate.",
        },
      },
      {
        term: "الإنتاجية (Throughput)",
        definition: {
          ar: "طلبات منجزة بالثانية تحت حمل.",
          en: "Requests completed per second under load.",
        },
      },
      {
        term: "نقطة الانكسار (Breaking point)",
        definition: {
          ar: "حمل عنده ينهار زمن أو خطأ بحدة.",
          en: "Load at which time or errors collapse sharply.",
        },
      },
      {
        term: "اختبار النقع (Soak test)",
        definition: {
          ar: "حمل معتدل طويل لكشف تسرب وتدهور زمني.",
          en: "Long moderate load revealing leaks and time degradation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'export const options = {\n  stages: [{ duration: "30s", target: 20 },\n           { duration: "1m", target: 20 },\n           { duration: "30s", target: 0 }],\n  thresholds: { http_req_duration: ["p(95)<800"],\n                http_req_failed: ["rate<0.01"] },\n};',
    quiz: [
      {
        questionAr: "p50 ممتاز وp95 فوق العتبة وخطأ 4%. حكم اختبار حمل؟",
        questionEn:
          "Excellent p50, p95 above threshold, 4% errors. Load-test verdict?",
        optionsAr: [
          "ناجح بفضل p50",
          "فاشل؛ ذيل بطيء وأخطاء فوق عتبة رغم وسيط مريح",
          "ناجح إن تحققت إنتاجية",
          "لا حكم ممكن",
        ],
        optionsEn: [
          "Pass thanks to p50",
          "Fail; slow tail and above-threshold errors despite a comforting median",
          "Pass if throughput met",
          "No verdict possible",
        ],
        answer: 1,
        explanationAr: "عتبات ذيل وخطأ هي الحكم لا وسيط وحده.",
        explanationEn:
          "Tail and error thresholds are the verdict, not median alone.",
      },
      {
        questionAr: "اختبار نقع هدفه المميز؟",
        questionEn: "Soak test's distinctive goal?",
        optionsAr: [
          "قفزة مفاجئة",
          "انكسار فوري",
          "تسرب ذاكرة واتصالات وتدهور عبر حمل معتدل طويل",
          "درجة Lighthouse",
        ],
        optionsEn: [
          "Sudden jump",
          "Immediate breaking",
          "Memory and connection leaks and degradation over long moderate load",
          "Lighthouse score",
        ],
        answer: 2,
        explanationAr: "زمن طويل يكشف تدهورًا لا تراه ذروة قصيرة.",
        explanationEn:
          "Long duration reveals degradation a short peak never sees.",
      },
      {
        questionAr: "شرط مسؤول قبل اختبار حمل إنتاج؟",
        questionEn: "Responsible condition before production load testing?",
        optionsAr: [
          "حماس فريق فقط",
          "إخفاء الاختبار",
          "أقصى حمل فورًا",
          "تصريح صريح ونافذة آمنة ومراقبة وإيقاف فوري",
        ],
        optionsEn: [
          "Team enthusiasm only",
          "Hiding the test",
          "Maximum load immediately",
          "Explicit authorization, safe window, monitoring, and immediate stop",
        ],
        answer: 3,
        explanationAr: "حمل غير مصرح قد يؤذي خدمة ويشبه هجومًا.",
        explanationEn:
          "Unauthorized load can harm a service and resembles an attack.",
      },
      {
        questionAr: "سيناريو واقعي في k6 يتميز بـ…",
        questionEn: "A realistic k6 scenario features…",
        optionsAr: [
          "رحلة صفحات بمزيج وبيانات متنوعة وتوقفات تفكير ومراحل تصاعد",
          "رابط واحد بلا توقف",
          "بلا فحوص محتوى",
          "بلا عتبات",
        ],
        optionsEn: [
          "Page journey with mix, varied data, think times, and ramp stages",
          "One URL without pause",
          "No content checks",
          "No thresholds",
        ],
        answer: 0,
        explanationAr:
          "محاكاة جمهور لا ضرب رابط؛ واقعية السيناريو صدق النتيجة.",
        explanationEn:
          "Simulating an audience, not hammering a URL; scenario realism is result honesty.",
      },
    ],
  },
];
